import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./banner.css";
import { CHOICE_KEY, onChoice, type SavedChoice } from "./consent";
import { CHOICE_DAYS, CHOICE_REVISION } from "@cpabear/core/site-data/protocol";

// The banner that asks readers whether the site may collect data about how
// they use it, and the dialog with their choices, from vanilla-cookieconsent
// (consent.ts says when each shows). Allowing and declining take one click
// each, on buttons that look the same, and nothing starts switched on where
// the law asks for consent first. banner.css sets both in the site's colors
// and type. Keep the text in step with the privacy policy.

// In a new tab, so that it does not end a practice session under way.
const POLICY = '<a href="/privacy" target="_blank">Privacy Policy</a>';

/** One of lucide's icons, as HTML: the library takes its labels as HTML, and
 *  draws outside React. */
const icon = (...paths: string[]): string =>
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  paths.map((d) => `<path d="${d}"/>`).join("") +
  "</svg>";
const CHECK = icon("M20 6 9 17l-5-5");
const X = icon("M18 6 6 18", "m6 6 12 12");
const SAVE = icon(
  "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
  "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
  "M7 3v4a1 1 0 0 0 1 1h7",
);

let started = false;

/** `ask` is whether the reader has to be asked first: the switches in the
 *  dialog then start off. */
function start(ask: boolean): void {
  if (started) return;
  started = true;
  // The library's own element, at the start of the page, so the banner comes
  // first for a reader using the keyboard or a screen reader.
  const root = document.createElement("div");
  root.className = "privacy-choices";
  document.body.prepend(root);
  // The library keeps the Tab key inside the banner. The banner does not cover
  // the page, so Tab goes on to the page instead.
  root.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab" && (event.target as Element).closest(".cm")) event.stopPropagation();
    },
    true,
  );

  void CookieConsent.run({
    root,
    mode: ask ? "opt-in" : "opt-out",
    autoShow: ask,
    respectGpc: true,
    revision: CHOICE_REVISION,
    manageScriptTags: false,
    autoClearCookies: false,
    cookie: { name: CHOICE_KEY, useLocalStorage: true, expiresAfterDays: CHOICE_DAYS },
    guiOptions: {
      consentModal: { layout: "box", position: "bottom left", equalWeightButtons: true },
      preferencesModal: { layout: "box", equalWeightButtons: true },
    },
    categories: {
      needed: { enabled: true, readOnly: true },
      improve: { enabled: !ask },
      research: { enabled: !ask },
    },
    onFirstConsent: ({ cookie }) => onChoice(cookie as SavedChoice),
    onChange: ({ cookie }) => onChoice(cookie as SavedChoice),
    language: {
      default: "en",
      translations: {
        en: {
          consentModal: {
            title: "May we learn from how you study?",
            description:
              "With your permission, we collect the pages you study and for how long, your answers " +
              "to practice questions, how you use flashcards and Ask AI, and settings such as the " +
              "text size. We use them to improve CPA Bear and for research. The site works the " +
              `same either way. ${POLICY}`,
            acceptAllBtn: "Allow",
            acceptNecessaryBtn: "Decline",
            showPreferencesBtn: "Choose what to allow",
          },
          preferencesModal: {
            title: "Privacy choices",
            acceptAllBtn: `${CHECK}Allow both`,
            acceptNecessaryBtn: `${X}Decline both`,
            savePreferencesBtn: `${SAVE}Save these choices`,
            closeIconLabel: "Close",
            // Each description is a section of its own: the library folds one
            // that has a switch.
            sections: [
              {
                description:
                  "We collect the pages you study and for how long, your answers to practice " +
                  "questions, the flashcards you turn over, whether you pick or type your questions " +
                  "to Ask AI, and settings such as the text size. You decide what we may use them " +
                  `for, and you can change your mind here at any time. The ${POLICY} says more.`,
              },
              { title: "Improve CPA Bear", linkedCategory: "improve" },
              {
                description:
                  "To find questions and chapters that confuse people, choose better settings to " +
                  "start with, and decide what to work on next.",
              },
              { title: "Research", linkedCategory: "research" },
              {
                description:
                  "To study how people prepare for the CPA exam. What we publish never identifies " +
                  "anyone.",
              },
              { title: "Needed for the site", linkedCategory: "needed" },
              {
                description:
                  "The sign-in cookie, if you have an account, and settings kept in your browser, " +
                  "such as this choice. These are always on.",
              },
            ],
          },
        },
      },
    },
  });
}

/** Asks the reader. */
export function showBanner(): void {
  start(true);
}

/** Opens the dialog with the reader's choices. */
export function showChoices(ask: boolean): void {
  start(ask);
  CookieConsent.showPreferences();
}
