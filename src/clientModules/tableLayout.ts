import type { ClientModule } from "@docusaurus/types";

// Marks chapter tables that are no wider than half of their container with
// data-narrow. src/css/custom.css centers tables by default and moves narrow
// ones to the list indent. CSS cannot compare an element's own width with its
// container's, so this runs in the browser and updates whenever a table or its
// container changes size (window resizes, tab switches, reader text size).

const NARROW_RATIO = 0.5;

let observer: ResizeObserver | null = null;

function contentWidth(element: HTMLElement): number {
  const style = getComputedStyle(element);
  return (
    element.clientWidth -
    parseFloat(style.paddingLeft) -
    parseFloat(style.paddingRight)
  );
}

function updateTable(table: HTMLTableElement): void {
  const container = table.parentElement;
  // Tables in a hidden tab have no width yet; the observer runs again when
  // the tab is shown.
  if (!container || table.offsetWidth === 0) return;
  const narrow = table.offsetWidth <= contentWidth(container) * NARROW_RATIO;
  table.toggleAttribute("data-narrow", narrow);
}

function updateAll(tables: HTMLTableElement[]): void {
  tables.forEach(updateTable);
}

/** Lays out the page's tables again. A page whose content arrives after it
 *  opens, such as a practice session, calls this for the new ones. */
export function layoutTables(): void {
  observer?.disconnect();
  const tables = Array.from(
    // Financial statements (src/components/FinancialStatement) are always
    // centered, so they are left out.
    document.querySelectorAll<HTMLTableElement>(".markdown table:not([data-statement])"),
  );
  if (tables.length === 0) return;
  updateAll(tables);
  observer = new ResizeObserver(() => updateAll(tables));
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
