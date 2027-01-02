import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory } from "@docusaurus/router";
import { Check, ChevronLeft, ChevronRight, RotateCcw, Trash2 } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import {
  NOTE_MAX,
  VIDEOS_API,
  videoTime,
  type AdminVideo,
  type VideoNote,
  type VideoNoteList,
  type VideoStatus,
} from "@cpabear/core/account/videos";
import { examSection } from "@cpabear/core/sections";
import { request } from "./api";
import { formatDate, Message, plural, Spinner, styles } from "./shared";
import { Bone, rowsOf, Skeleton } from "./Skeletons";
import VideoSlides from "./VideoSlides";
import video from "./videos.module.css";

// One video of /admin/videos: the player, what the admin thinks of it, notes
// at moments in it, and its slides. Typing a note stops the video and keeps the moment
// it stopped at; adding it goes on playing.

const SCRIPTS = "https://github.com/cpabear/cpabear/blob/main/videos/";
const SPEEDS = [1, 1.25, 1.5, 1.75, 2];
const SPEED_KEY = "cpabear-video-speed";
const VOLUME_KEY = "cpabear-video-volume";

export const STATUS_NAMES: Record<VideoStatus, string> = {
  review: "To review",
  changes: "Needs changes",
  approved: "Approved",
};

/** A video's address, with a moment in it to start from. */
export const videoUrl = (id: string, show: VideoStatus | null, at?: number): string =>
  `/admin/videos?video=${id}${show ? `&show=${show}` : ""}${at ? `&t=${at}` : ""}`;

export function Status({ status }: { status: VideoStatus }): React.JSX.Element {
  return (
    <span className={video.status} data-status={status}>
      {status === "approved" ? <Check size={14} aria-hidden /> : null}
      {STATUS_NAMES[status]}
    </span>
  );
}

function savedSpeed(): number {
  try {
    const speed = Number(window.localStorage.getItem(SPEED_KEY));
    return SPEEDS.includes(speed) ? speed : 1;
  } catch {
    return 1;
  }
}

/** Gives a player the volume last set on one. A browser starts each at full
 *  volume, and every video here has a player of its own. */
function restoreVolume(player: HTMLVideoElement): void {
  try {
    const { volume, muted } = JSON.parse(window.localStorage.getItem(VOLUME_KEY) ?? "{}");
    if (typeof volume === "number") player.volume = Math.min(1, Math.max(0, volume));
    player.muted = muted === true;
  } catch {
    // Nothing usable is saved: the player keeps its own.
  }
}

/** Keeps a choice in this browser, for the next video and the next visit. */
function keep(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage is blocked: the choice lasts for this video.
  }
}

export default function VideoReview({
  video: v,
  videos,
  show,
  from,
  backTo,
  onChange,
  onReload,
}: {
  video: AdminVideo;
  /** The whole series, in order. */
  videos: AdminVideo[];
  /** The status the list was narrowed to, which Next keeps to. */
  show: VideoStatus | null;
  /** Seconds into the video to start at. */
  from: number;
  backTo: string;
  onChange: (change: Partial<AdminVideo>) => void;
  onReload: () => Promise<void>;
}): React.JSX.Element {
  const player = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(from);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState<VideoStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<VideoNote[] | null>(null);
  const { code } = examSection(v.section);
  const file = `${VIDEOS_API.files}${v.id}/${v.copy}`;

  useEffect(() => {
    let left = false;
    void request<VideoNoteList>(`${VIDEOS_API.notes}?video=${encodeURIComponent(v.id)}`).then(
      (result) => {
        if (left) return;
        if (result.ok) setNotes(result.data.notes);
        else setError(result.message);
      },
    );
    return () => {
      left = true;
    };
  }, [v.id]);

  // A video opened from the list or from the one before it plays at once. On a
  // page that has just loaded, a browser would not let it.
  const { action } = useHistory();
  useEffect(() => {
    setSpeed(savedSpeed());
    if (player.current) restoreVolume(player.current);
    if (action === "PUSH") void player.current?.play().catch(() => {});
  }, []);
  useEffect(() => {
    if (!player.current) return;
    // The default too, which the player goes back to when it loads.
    player.current.defaultPlaybackRate = speed;
    player.current.playbackRate = speed;
  }, [speed]);

  const pickSpeed = (next: number) => {
    setSpeed(next);
    keep(SPEED_KEY, String(next));
  };

  const goTo = useCallback((seconds: number) => {
    const element = player.current;
    if (!element) return;
    element.currentTime = seconds;
    setTime(seconds);
    element.scrollIntoView({ block: "nearest" });
  }, []);

  const mark = async (status: VideoStatus) => {
    setBusy(status);
    setError(null);
    const result = await request(VIDEOS_API.status, {
      method: "POST",
      body: { id: v.id, copy: v.copy, status },
    });
    setBusy(null);
    if (!result.ok) return setError(result.message);
    const now = Date.now();
    onChange({
      status,
      statusAt: status === "review" ? null : now,
      ...(status === "approved" ? { openNotes: 0 } : {}),
    });
    if (status === "approved") {
      setNotes((prev) => prev && prev.map((n) => ({ ...n, doneAt: n.doneAt ?? now })));
    }
  };

  // Before and after this one in its section, among those the list shows. The
  // one on screen may have just left that list.
  const own = useMemo(() => videos.filter((o) => o.section === v.section), [videos, v.section]);
  const at = own.findIndex((o) => o.id === v.id);
  const fits = (o: AdminVideo) => !show || o.status === show;
  const previous = own.slice(0, at).filter(fits).at(-1);
  const next = own.slice(at + 1).find(fits);

  const open = notes?.filter((n) => n.doneAt === null) ?? [];
  const done = notes?.filter((n) => n.doneAt !== null) ?? [];
  const noteProps = {
    copy: v.copy,
    onGo: goTo,
    onDone: async (note: VideoNote, isDone: boolean) => {
      const result = await request(VIDEOS_API.notes, {
        method: "PATCH",
        body: { id: note.id, done: isDone },
      });
      if (!result.ok) return setError(result.message);
      setNotes(
        (prev) =>
          prev && prev.map((n) => (n.id === note.id ? { ...n, doneAt: isDone ? Date.now() : null } : n)),
      );
      onChange({ openNotes: Math.max(0, open.length + (isDone ? -1 : 1)) });
    },
    onDelete: async (note: VideoNote) => {
      const result = await request(`${VIDEOS_API.notes}?id=${note.id}`, { method: "DELETE" });
      if (!result.ok) return setError(result.message);
      setNotes((prev) => prev && prev.filter((n) => n.id !== note.id));
      if (note.doneAt === null) onChange({ openNotes: Math.max(0, open.length - 1) });
    },
  };

  return (
    <div className={video.stage}>
      <nav className={video.around} aria-label="Videos">
        <Link to={backTo} className={clsx(styles.textButton, video.back)}>
          <ChevronLeft size={15} aria-hidden />
          <span>All {withCodes(code)} videos</span>
        </Link>
        <Step video={previous} show={show} way="Previous" />
        <Step video={next} show={show} way="Next" />
      </nav>

      <h1 className={video.title}>
        <span className={video.titleNumber}>{v.number}</span> {withCodes(v.title)}
      </h1>
      <p className={video.meta}>
        <span>{v.chapter}</span>
        <span>{videoTime(v.seconds)}</span>
        <span>Made {formatDate(v.copiedAt)}</span>
        <Link to={v.page}>Chapter</Link>
        <Link to={`${SCRIPTS}${v.id}/script.md`}>Script</Link>
        <a href={`${file}.mp4?download=1`} download={`${v.id.replace("/", "-")}.mp4`}>
          Download MP4
        </a>
        <a href={`${file}.vtt?download=1`} download={`${v.id.replace("/", "-")}.vtt`}>
          Captions
        </a>
      </p>

      <video
        ref={player}
        className={video.player}
        controls
        playsInline
        preload="metadata"
        src={from ? `${file}.mp4#t=${from}` : `${file}.mp4`}
        aria-label={`${v.number} ${v.title}`}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onSeeked={(event) => setTime(event.currentTarget.currentTime)}
        onRateChange={(event) => {
          const rate = event.currentTarget.playbackRate;
          if (SPEEDS.includes(rate) && rate !== speed) pickSpeed(rate);
        }}
        onVolumeChange={(event) => {
          const { volume, muted } = event.currentTarget;
          keep(VOLUME_KEY, JSON.stringify({ volume, muted }));
        }}
        onError={() => setFailed(true)}
      >
        <track kind="captions" srcLang="en" label="English" src={`${file}.vtt`} />
      </video>
      {failed ? (
        <Message kind="error">
          The video could not be played. A newer copy may have replaced it.{" "}
          <button
            type="button"
            className={clsx(styles.textButton, styles.textButtonLink)}
            onClick={() => {
              setFailed(false);
              void onReload().then(() => player.current?.load());
            }}
          >
            Load it again
          </button>
        </Message>
      ) : null}

      <NewNote
        video={v}
        player={player}
        time={time}
        onAdd={(note) => {
          setNotes((prev) => [...(prev ?? []), note].sort((a, b) => a.at - b.at || a.id - b.id));
          onChange({
            openNotes: open.length + 1,
            ...(v.status === "changes" ? {} : { status: "changes" as const, statusAt: note.createdAt }),
          });
        }}
      />

      <div className={video.controls}>
        <div className={video.speeds} role="group" aria-label="Speed">
          <span className={video.speedLabel}>Speed</span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              className={video.speed}
              aria-pressed={s === speed}
              onClick={() => pickSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className={video.verdict}>
          <span className={video.verdictText}>
            <Status status={v.status} />
            {v.statusAt ? <span className={styles.count}>{formatDate(v.statusAt)}</span> : null}
          </span>
          {v.status !== "review" ? (
            <button
              type="button"
              className={styles.textButton}
              disabled={busy !== null}
              onClick={() => void mark("review")}
            >
              {busy === "review" ? <Spinner /> : <RotateCcw size={13} aria-hidden />}
              Undo
            </button>
          ) : null}
          {v.status === "review" ? (
            <button
              type="button"
              className={styles.button}
              disabled={busy !== null}
              onClick={() => void mark("changes")}
            >
              {busy === "changes" ? <Spinner /> : null}
              Needs changes
            </button>
          ) : null}
          {v.status !== "approved" ? (
            <button
              type="button"
              className={styles.buttonPrimary}
              disabled={busy !== null}
              onClick={() => void mark("approved")}
            >
              {busy === "approved" ? <Spinner /> : <Check size={15} aria-hidden />}
              Approve
            </button>
          ) : null}
        </div>
      </div>
      {error ? <Message kind="error">{error}</Message> : null}

      <section className={video.notes} aria-label="Notes">
        {notes === null ? (
          error ? null : (
            <Skeleton label="Loading the notes">
              <Bone width="60%" />
            </Skeleton>
          )
        ) : (
          <>
            {notes.length === 0 ? (
              <p className={styles.count}>
                No notes yet. <span className={video.keyHint}>Press N to start one.</span>
              </p>
            ) : null}
            <ul className={clsx(styles.list, video.noteList)}>
              {open.map((note) => (
                <Note key={note.id} note={note} {...noteProps} />
              ))}
            </ul>
            {open.length > 0 && v.status !== "approved" ? (
              <p className={styles.count}>
                Approving the video also marks {open.length === 1 ? "this note" : "these notes"} done.
              </p>
            ) : null}
            {done.length > 0 ? (
              <details className={video.done}>
                <summary>{plural(done.length, "note")} done</summary>
                <ul className={styles.list}>
                  {done.map((note) => (
                    <Note key={note.id} note={note} {...noteProps} />
                  ))}
                </ul>
              </details>
            ) : null}
          </>
        )}
      </section>

      <VideoSlides
        video={v}
        file={file}
        show={show}
        time={time}
        onShow={(seconds) => {
          player.current?.pause();
          goTo(seconds);
        }}
        onPlay={(seconds) => {
          goTo(seconds);
          void player.current?.play().catch(() => {});
        }}
      />
    </div>
  );
}

function Step({
  video: to,
  show,
  way,
}: {
  video: AdminVideo | undefined;
  show: VideoStatus | null;
  way: "Previous" | "Next";
}): React.JSX.Element | null {
  if (!to) return null;
  return (
    <Link
      to={videoUrl(to.id, show)}
      className={styles.textButton}
      title={`${to.number} ${to.title}`}
      aria-label={`${way}: ${to.number} ${to.title}`}
    >
      {way === "Previous" ? <ChevronLeft size={15} aria-hidden /> : null}
      {way} {to.number}
      {way === "Next" ? <ChevronRight size={15} aria-hidden /> : null}
    </Link>
  );
}

function NewNote({
  video: v,
  player,
  time,
  onAdd,
}: {
  video: AdminVideo;
  player: React.RefObject<HTMLVideoElement | null>;
  /** Where the video is now. */
  time: number;
  onAdd: (note: VideoNote) => void;
}): React.JSX.Element {
  const [text, setText] = useState("");
  /** The moment the note is about, from its first letter on; before that, it
   *  is wherever the video is. */
  const [kept, setKept] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const wasPlaying = useRef(false);
  const at = kept ?? time;

  // N starts a note from anywhere but another field.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key.toLowerCase() !== "n" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (target.closest("input, textarea, select, [contenteditable], dialog, [role=dialog]")) return;
      event.preventDefault();
      box.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const add = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError(null);
    const result = await request<VideoNote>(VIDEOS_API.notes, {
      method: "POST",
      body: { videoId: v.id, copy: v.copy, at, body: text },
    });
    setBusy(false);
    if (!result.ok) return setError(result.message);
    onAdd(result.data);
    setText("");
    setKept(null);
    if (wasPlaying.current) {
      wasPlaying.current = false;
      box.current?.blur();
      void player.current?.play().catch(() => {});
    }
  };

  return (
    <form
      className={video.newNote}
      onSubmit={(event) => {
        event.preventDefault();
        void add();
      }}
    >
      <div className={video.noteRow}>
        <label className={clsx(styles.count, video.noteAt)} htmlFor="video-note">
          <span className={styles.srOnly}>Note </span>At{" "}
          <span className={video.time}>{videoTime(at)}</span>
        </label>
        <textarea
          ref={box}
          id="video-note"
          className={clsx(styles.input, video.noteBox)}
          rows={1}
          maxLength={NOTE_MAX}
          placeholder="What needs to change here?"
          value={text}
          onFocus={() => {
            const element = player.current;
            if (!element || element.paused) return;
            wasPlaying.current = true;
            element.pause();
          }}
          onChange={(event) => {
            setText(event.target.value);
            if (!event.target.value) setKept(null);
            else if (kept === null) setKept(player.current?.currentTime ?? time);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              void add();
            }
          }}
        />
        <button type="submit" className={styles.button} disabled={busy || !text.trim()}>
          {busy ? <Spinner /> : null}
          Add note
        </button>
      </div>
      {kept !== null && Math.abs(kept - time) >= 1 ? (
        <button
          type="button"
          className={clsx(styles.textButton, styles.textButtonLink, video.moveNote)}
          onClick={() => setKept(time)}
        >
          Move the note to {videoTime(time)}
        </button>
      ) : null}
      {error ? <Message kind="error">{error}</Message> : null}
    </form>
  );
}

function Note({
  note,
  copy,
  onGo,
  onDone,
  onDelete,
}: {
  note: VideoNote;
  /** The copy on screen. */
  copy: string;
  onGo: (seconds: number) => void;
  onDone: (note: VideoNote, done: boolean) => Promise<void>;
  onDelete: (note: VideoNote) => Promise<void>;
}): React.JSX.Element {
  const [busy, setBusy] = useState(false);
  const run = (task: Promise<void>) => {
    setBusy(true);
    void task.finally(() => setBusy(false));
  };
  return (
    <li className={video.note}>
      <button
        type="button"
        className={clsx(styles.textButton, styles.textButtonLink, video.time)}
        aria-label={`Go to ${videoTime(note.at)}`}
        onClick={() => onGo(note.at)}
      >
        {videoTime(note.at)}
      </button>
      <div className={video.noteText}>
        <p>{note.body}</p>
        {note.copy !== copy ? (
          <span className={styles.count}>
            Written {formatDate(note.createdAt)}, about an earlier copy
          </span>
        ) : null}
      </div>
      <span className={video.noteActions}>
        <button
          type="button"
          className={styles.textButton}
          disabled={busy}
          onClick={() => run(onDone(note, note.doneAt === null))}
        >
          {note.doneAt === null ? "Mark done" : "Not done"}
        </button>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Delete the note"
          title="Delete the note"
          disabled={busy}
          onClick={() => run(onDelete(note))}
        >
          <Trash2 size={15} aria-hidden />
        </button>
      </span>
    </li>
  );
}

/** The page while the list of videos loads. */
export function VideoBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the video" className={video.stage}>
      <div className={video.around}>
        <span className={clsx(styles.textButton, video.back)}>
          <Bone width="6rem" />
        </span>
      </div>
      <div className={video.title}>
        <Bone width="20rem" />
      </div>
      <p className={video.meta}>
        {rowsOf(3).map((i) => (
          <Bone key={i} width="5rem" />
        ))}
      </p>
      <div className={clsx(video.player, video.playerBone)} />
    </Skeleton>
  );
}
