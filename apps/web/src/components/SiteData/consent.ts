import { sendChoice, setAllowed } from "./collect";
import {
  CHOICE_REVISION,
  SITE_DATA_API,
  type Purposes,
  type SiteDataStatus,
} from "@cpabear/core/site-data/protocol";

// Whether the site may collect data about how people use it (collect.ts).
//
// Where the law asks for consent first, as in the European Union and the
// United Kingdom, a banner asks, and nothing is collected until the reader
// allows it. Elsewhere the privacy policy gives notice, and it is collected
// unless the reader turns it off, or their browser sends Global Privacy
// Control. The Worker knows which applies. Anywhere, a Privacy choices button
// (any element with data-privacy-choices, such as the one in the footer)
// opens the same choices.
//
// The banner and the choices are vanilla-cookieconsent's (banner.ts), which
// load only when one of them shows. It keeps the choice in localStorage
// rather than a cookie, and this file reads it from there.

/** Where the library keeps the choice. */
export const CHOICE_KEY = "cpabear-privacy";

/** What the library keeps, as far as this file reads it. */
export type SavedChoice = {
  consentId: string;
  categories: string[];
  revision: number;
  expirationTime: number;
};

function readSaved(): SavedChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? "null") as SavedChoice | null;
    return saved?.consentId && Array.isArray(saved.categories) ? saved : null;
  } catch {
    // Storage blocked: no choice.
    return null;
  }
}

function purposesOf({ categories }: SavedChoice): Purposes {
  return {
    improve: categories.includes("improve"),
    research: categories.includes("research"),
  };
}

let status: Promise<SiteDataStatus | null> | null = null;

/** Whether to ask first here, or null when the Worker does not say, as on the
 *  dev server without it. */
async function asksFirst(): Promise<boolean | null> {
  status ??= fetch(SITE_DATA_API.data)
    .then((response) => (response.ok ? (response.json() as Promise<SiteDataStatus>) : null))
    .catch(() => null);
  return (await status)?.ask ?? null;
}

/** The reader chose, in the banner or in Privacy choices. */
export function onChoice(saved: SavedChoice): void {
  const purposes = purposesOf(saved);
  setAllowed({ basis: "choice", purposes });
  sendChoice({ id: saved.consentId, revision: CHOICE_REVISION, purposes });
}

/** Collects if it may, and asks if it should. */
async function decide(): Promise<void> {
  const saved = readSaved();
  if (saved && saved.revision === CHOICE_REVISION && saved.expirationTime > Date.now()) {
    setAllowed({ basis: "choice", purposes: purposesOf(saved) });
    return;
  }
  const ask = await asksFirst();
  if (ask === null) return;
  if (ask) {
    const { showBanner } = await import("./banner");
    showBanner();
  } else if (saved) {
    // An old choice still holds where nobody has to be asked again.
    setAllowed({ basis: "choice", purposes: purposesOf(saved) });
  } else if (!(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl) {
    setAllowed({ basis: "notice", purposes: { improve: true, research: true } });
  }
}

/** Opens the reader's choices. */
async function openChoices(): Promise<void> {
  const [ask, { showChoices }] = await Promise.all([asksFirst(), import("./banner")]);
  showChoices(ask ?? true);
}

/** Called once, when the site loads. */
export function startSiteData(): void {
  document.addEventListener("click", (event) => {
    if ((event.target as Element | null)?.closest?.("[data-privacy-choices]")) void openChoices();
  });
  // A program driving the browser is not a reader.
  if (navigator.webdriver) return;
  // A choice made in another tab holds here too.
  window.addEventListener("storage", (event) => {
    if (event.key !== CHOICE_KEY) return;
    const saved = readSaved();
    setAllowed(saved && { basis: "choice", purposes: purposesOf(saved) });
  });
  void decide();
}
