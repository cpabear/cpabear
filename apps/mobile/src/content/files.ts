import { Directory, File, Paths } from "expo-file-system";

// The app's files. What it downloads goes in the cache, which the phone leaves
// out of its backups and empties only when it runs out of space; the app then
// downloads it again. The reader's settings go with the app's documents.
// files.web.ts stands in for this in a browser.

const downloads = new Directory(Paths.cache, "content");
const settings = new File(Paths.document, "settings.json");

const fileOf = (name: string) => new File(downloads, name.replace(/\//g, "-"));

/** The text of a download, or null when the phone has none. */
export async function readDownload(name: string): Promise<string | null> {
  const file = fileOf(name);
  return file.exists ? file.text() : null;
}

/** Downloads a file and reads it. It takes its name, and the place of the one
 *  before it, only once it is whole and `read` has not thrown, so a connection
 *  that drops, or a Wi-Fi network's sign-in page, never stands in for it. The
 *  phone gives up when nothing arrives for a while, however long the whole
 *  file takes. */
export async function download<T>(url: string, name: string, read: (text: string) => T): Promise<T> {
  if (!downloads.exists) downloads.create({ intermediates: true, idempotent: true });
  const part = fileOf(`${name}.part`);
  await File.downloadFileAsync(url, part, { idempotent: true });
  const data = read(await part.text());
  await part.move(fileOf(name), { overwrite: true });
  return data;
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
