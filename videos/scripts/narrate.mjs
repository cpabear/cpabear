#!/usr/bin/env node
// Generate per-scene narration with ElevenLabs and save word timings.
//
// Usage: node videos/scripts/narrate.mjs <project-dir> [--force]
//
// Reads <project-dir>/script.json and writes, for each scene:
//   assets/narration/<scene-id>.mp3
// plus assets/narration/timings.json with each scene's duration, word timings
// and the times of the cue phrases named in script.json. A scene is only
// regenerated when its text or voice settings change (or with --force), so
// re-running the script does not re-bill unchanged scenes.
//
// Requires ELEVENLABS_API_KEY in the environment.

import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const projectDir = resolve(process.argv[2] ?? ".");
const force = process.argv.includes("--force");
const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("ELEVENLABS_API_KEY is not set.");
  process.exit(1);
}

const script = JSON.parse(readFileSync(join(projectDir, "script.json"), "utf8"));
const outDir = join(projectDir, "assets", "narration");
mkdirSync(outDir, { recursive: true });
const timingsPath = join(outDir, "timings.json");
const previous = existsSync(timingsPath) ? JSON.parse(readFileSync(timingsPath, "utf8")) : { scenes: {} };

const { voiceId, modelId, settings } = script.voice;

function hashOf(scene) {
  return createHash("sha256")
    .update(JSON.stringify({ text: scene.text, voiceId, modelId, settings }))
    .digest("hex")
    .slice(0, 16);
}

// Lowercase, strip punctuation, and split into comparable tokens.
function tokens(text) {
  return text
    .toLowerCase()
    .replace(/[\u2019']/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

// Group ElevenLabs character timings into words.
function wordsFromAlignment(alignment) {
  const chars = alignment.characters;
  const starts = alignment.character_start_times_seconds;
  const ends = alignment.character_end_times_seconds;
  const words = [];
  let current = null;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch)) {
      if (current) words.push(current);
      current = null;
      continue;
    }
    if (!current) current = { text: "", start: starts[i], end: ends[i] };
    current.text += ch;
    current.end = ends[i];
  }
  if (current) words.push(current);
  return words.map((w) => ({ ...w, start: round(w.start), end: round(w.end) }));
}

// Find the first occurrence of a phrase (or the nth, written "phrase#n").
function cueTime(words, phrase) {
  const [text, nth = "1"] = phrase.split("#");
  const want = tokens(text);
  const flat = [];
  words.forEach((w, index) => tokens(w.text).forEach((t) => flat.push({ t, index })));
  let seen = 0;
  for (let i = 0; i + want.length <= flat.length; i++) {
    if (want.every((t, j) => flat[i + j].t === t)) {
      seen++;
      if (seen === Number(nth)) return words[flat[i].index].start;
    }
  }
  return null;
}

function round(n) {
  return Math.round(n * 1000) / 1000;
}

// Two-pass linear loudness normalization (timing is unchanged): the voice sits
// at -16 LUFS with true peaks at or below -1.5 dBTP.
function normalize(file) {
  const tmp = file.replace(/\.mp3$/, ".norm.mp3");
  const target = "I=-16:TP=-1.5:LRA=11";
  // ffmpeg prints the loudnorm measurement on stderr.
  const { stderr } = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-nostats", "-i", file, "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"],
    { encoding: "utf8" },
  );
  const log = stderr;
  const m = JSON.parse(log.slice(log.lastIndexOf("{")));
  const filter =
    `loudnorm=${target}:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}` +
    `:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file, "-af", filter, "-ar", "44100", "-b:a", "192k", tmp]);
  execFileSync("mv", [tmp, file]);
}

// Decoded length, not the container's format duration: MP3 encoder padding makes
// the latter run about 50 ms long, and a clip slot longer than its media trips
// the renderer's clip-fit check.
function durationOf(file) {
  const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-f", "null", "-"], { encoding: "utf8" });
  const times = [...stderr.matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
  if (!times.length) throw new Error(`Could not measure ${file}`);
  const [, h, m, s] = times.at(-1);
  return Math.floor((Number(h) * 3600 + Number(m) * 60 + Number(s)) * 1000) / 1000;
}

async function synthesize(scene, index) {
  const body = {
    text: scene.text,
    model_id: modelId,
    voice_settings: settings,
    previous_text: script.scenes[index - 1]?.text,
    next_text: script.scenes[index + 1]?.text,
  };
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_192`;
  let res = await fetch(url, {
    method: "POST",
    headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 400) {
    // Some models do not accept previous_text / next_text; retry without them.
    delete body.previous_text;
    delete body.next_text;
    res = await fetch(url, {
      method: "POST",
      headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  return res.json();
}

const result = { voice: script.voice, scenes: {} };
for (const [index, scene] of script.scenes.entries()) {
  const hash = hashOf(scene);
  const mp3 = join(outDir, `${scene.id}.mp3`);
  const cached = previous.scenes[scene.id];
  let words;
  let normalized = cached?.normalized ?? false;
  if (!force && cached?.hash === hash && existsSync(mp3)) {
    words = cached.words;
    console.log(`= ${scene.id} (unchanged)`);
  } else {
    const data = await synthesize(scene, index);
    writeFileSync(mp3, Buffer.from(data.audio_base64, "base64"));
    words = wordsFromAlignment(data.alignment);
    normalized = false;
    console.log(`+ ${scene.id} (${words.length} words)`);
  }
  if (!normalized) {
    normalize(mp3);
    normalized = true;
  }
  const cues = {};
  for (const [name, phrase] of Object.entries(scene.cues ?? {})) {
    const t = cueTime(words, phrase);
    if (t === null) console.warn(`  ! cue "${name}" not found: "${phrase}"`);
    cues[name] = t;
  }
  result.scenes[scene.id] = { hash, normalized, duration: durationOf(mp3), cues, words };
}

writeFileSync(timingsPath, JSON.stringify(result, null, 2) + "\n");
const total = Object.values(result.scenes).reduce((s, x) => s + x.duration, 0);
console.log(`Narration: ${total.toFixed(1)} s across ${script.scenes.length} scenes.`);
