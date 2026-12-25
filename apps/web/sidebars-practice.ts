import { existsSync } from "node:fs";
import path from "node:path";
import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";
import bookSidebars from "./sidebars";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// The sidebars of the practice sets (practice/, served at /practice/...; see
// "Practice Sets" in AGENTS.md), made from the book's own sidebars so they
// follow its parts and chapter order: a chapter's practice set has the same
// path under practice/ as the chapter under docs/, and shows in the sidebar
// when its file exists. Each sidebar opens with a link to the section's
// practice page (plugins/practice-pages.ts), labeled like the book's index
// page, so the breadcrumbs' section crumb leads there.

const PRACTICE_DIR = path.join(__dirname, "practice");

type Item = string | { type: string; label?: string; items?: Item[]; [key: string]: unknown };

const NAMES: Record<string, string> = {
  far: "Financial Accounting and Reporting (FAR)",
  aud: "Auditing and Attestation (AUD)",
  reg: "Taxation and Regulation (REG)",
  bar: "Business Analysis and Reporting (BAR)",
  isc: "Information Systems and Controls (ISC)",
  tcp: "Tax Compliance and Planning (TCP)",
};

function hasSet(id: string): boolean {
  return [".mdx", ".md"].some((ext) => existsSync(path.join(PRACTICE_DIR, `${id}${ext}`)));
}

/** The book's items with only the chapters that have a practice set, and
 *  without the parts left empty. */
function keep(items: Item[]): Item[] {
  return items.flatMap((item): Item[] => {
    if (typeof item === "string") return hasSet(item) ? [item] : [];
    if (item.type === "category") {
      const kept = keep(item.items ?? []);
      return kept.length ? [{ ...item, items: kept }] : [];
    }
    return [];
  });
}

const sidebars: SidebarsConfig = {};
for (const [name, items] of Object.entries(bookSidebars)) {
  const section = name.replace(/Sidebar$/, "");
  const kept = keep(items as Item[]);
  if (!kept.length) continue;
  sidebars[name] = [
    { type: "link", label: NAMES[section] ?? section.toUpperCase(), href: `/practice/${section}` },
    ...(kept as SidebarsConfig[string] & unknown[]),
  ] as SidebarsConfig[string];
}

export default sidebars;
