/** Reads what a page finds for the drawings: a lucide icon's module, and a picture's file. It is given what is in them, and opens none itself. */

/** What is inside the svg of a lucide icon, from the text of its module in lucide-react, or the name to look under where the module only passes on another, or null when it cannot be read. */
export const insideOf = (module: string): { inside: string } | { renamed: string } | null => {
  const renamed = /^export \{ default \} from '\.\/([\w-]+)\.mjs'/.exec(module);
  if (renamed) return { renamed: renamed[1] };
  const body = /node: (\[[\s\S]*?\n  \]|\[.*\]),?\n/.exec(module);
  const node = Function(`return ${body ? body[1] : "[]"}`)() as [string, Record<string, string>][];
  if (!node.length) return null;
  return { inside: node.map(([tag, { key: _, ...attributes }]) => `<${tag} ${Object.entries(attributes).map(([name, value]) => `${name}="${value}"`).join(" ")} />`).join("") };
};

/** How wide a WebP picture is for its height, from the start of its file. It is the format of the videos' own pictures. */
export const webpShape = (bytes: Uint8Array): number => {
  const at = (n: number, count: number) => Array.from(bytes.subarray(n, n + count)).reduce((sum, byte, i) => sum + byte * 256 ** i, 0);
  const kind = String.fromCharCode(...bytes.subarray(12, 16));
  if (kind === "VP8X") return (1 + at(24, 3)) / (1 + at(27, 3));
  if (kind === "VP8 ") return (at(26, 2) & 0x3fff) / (at(28, 2) & 0x3fff);
  const bits = at(21, 4); // VP8L
  return (1 + (bits & 0x3fff)) / (1 + ((bits >>> 14) & 0x3fff));
};
