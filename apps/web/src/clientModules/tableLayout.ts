import type { ClientModule } from "@docusaurus/types";

// Marks chapter tables that are no wider than half of their container with
// data-narrow. src/css/custom.css centers tables by default and moves narrow
// ones to the list indent. Tables that follow one another, with no more than a
// short text between them, share one left edge: the list indent when all of
// them are narrow, or else the text's (data-left). CSS cannot compare an
// element's own width with its container's, so this runs in the browser and
// updates whenever a table or its container changes size (window resizes, tab
// switches, reader text size).

const NARROW_RATIO = 0.5;

/** The longest text, in characters, between two tables that still follow one another. */
const SHORT_TEXT = 240;

let observer: ResizeObserver | null = null;

function contentWidth(element: HTMLElement): number {
  const style = getComputedStyle(element);
  return (
    element.clientWidth -
    parseFloat(style.paddingLeft) -
    parseFloat(style.paddingRight)
  );
}

/** Whether only a label or another short text stands between a table and the next one. */
function followedBy(table: HTMLTableElement, next: HTMLTableElement): boolean {
  let length = 0;
  for (let between = table.nextElementSibling; between; between = between.nextElementSibling) {
    if (between === next) return true;
    if (between.tagName !== "P") return false;
    length += between.textContent?.length ?? 0;
    if (length > SHORT_TEXT) return false;
  }
  return false;
}

/** The tables in page order, those that follow one another together. */
function runsOf(tables: HTMLTableElement[]): HTMLTableElement[][] {
  const runs: HTMLTableElement[][] = [];
  for (const table of tables) {
    const run = runs.at(-1);
    if (run && followedBy(run[run.length - 1], table)) run.push(table);
    else runs.push([table]);
  }
  return runs;
}

function updateRun(run: HTMLTableElement[]): void {
  const container = run[0].parentElement;
  // Tables in a hidden tab have no width yet; the observer runs again when
  // the tab is shown.
  if (!container || run.every((table) => table.offsetWidth === 0)) return;
  const most = contentWidth(container) * NARROW_RATIO;
  const narrow = run.map((table) => table.offsetWidth <= most);
  const left = run.length > 1 && narrow.includes(false);
  run.forEach((table, n) => {
    table.toggleAttribute("data-narrow", narrow[n] && !left);
    table.toggleAttribute("data-left", left);
  });
}

/** Lays out the page's tables again. A page whose content arrives after it
 *  opens, such as a practice session, calls this for the new ones. */
export function layoutTables(): void {
  observer?.disconnect();
  const tables = Array.from(
    // Financial statements (src/components/FinancialStatement) are always
    // centered, and the tables of runnable SQL (src/components/SqlBlock) fill
    // their card, so both are left out.
    document.querySelectorAll<HTMLTableElement>(".markdown table:not([data-statement], [data-sql-block] *)"),
  );
  if (tables.length === 0) return;
  const runs = runsOf(tables);
  const updateAll = (): void => runs.forEach(updateRun);
  updateAll();
  observer = new ResizeObserver(updateAll);
  for (const table of tables) {
    observer.observe(table);
    if (table.parentElement) observer.observe(table.parentElement);
  }
}

const tableLayout: ClientModule = {
  onRouteDidUpdate() {
    layoutTables();
  },
};

export default tableLayout;
