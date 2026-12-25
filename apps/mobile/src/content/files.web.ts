// files.ts for the app in a browser, which is only for working on it: the
// downloads last until the page is reloaded.

const downloads = new Map<string, string>();
const flat = (name: string) => name.replace(/\//g, "-");

export const readDownload = async (name: string): Promise<string | null> =>
  downloads.get(flat(name)) ?? null;

export async function download<T>(url: string, name: string, read: (text: string) => T): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${name}`);
  const text = await response.text();
  const data = read(text);
  downloads.set(flat(name), text);
  return data;
}

export const listDownloads = (start: string): string[] =>
  [...downloads.keys()].filter((name) => name.startsWith(flat(start)));

export const deleteDownload = (name: string): void => void downloads.delete(flat(name));

export const readSettings = (): string | null => localStorage.getItem("settings");
export const writeSettings = (text: string): void => localStorage.setItem("settings", text);
