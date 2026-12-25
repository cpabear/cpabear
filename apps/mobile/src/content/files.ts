import { Directory, File, Paths } from "expo-file-system";

// The app's files. What it downloads goes in the cache, which the phone leaves
// out of its backups and empties only when it runs out of space; the app then
// downloads it again. The reader's settings go with the app's documents.
// files.web.ts stands in for this in a browser.

const downloads = new Directory(Paths.cache, "content");
const settings = new File(Paths.document, "settings.json");

const fileOf = (name: string) => new File(downloads, name.replace(/\//g, "-"));

export async function readDownload(name: string): Promise<string | null> {
  const file = fileOf(name);
  return file.exists ? file.text() : null;
}

export async function writeDownload(name: string, text: string): Promise<void> {
  if (!downloads.exists) downloads.create({ intermediates: true, idempotent: true });
  await fileOf(name).write(text);
}

/** The downloads whose names start with this. */
export function listDownloads(start: string): string[] {
  if (!downloads.exists) return [];
  return downloads
    .list()
    .map((entry) => entry.name)
    .filter((name) => name.startsWith(start.replace(/\//g, "-")));
}

export function deleteDownload(name: string): void {
  const file = fileOf(name);
  if (file.exists) file.delete();
}

export const readSettings = (): string | null => (settings.exists ? settings.textSync() : null);
export const writeSettings = (text: string): void => settings.writeSync(text);
