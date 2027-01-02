// The query to try on the home page (SqlPreview.tsx), on the chapters' sample
// database. plugins/home-content.ts colors it as it builds the site, so that
// the page loads no highlighter, and query.test.ts runs it.

export type HomeQuery = {
  /** The name of its database (src/components/SqlBlock/databases.ts). */
  db: string;
  code: string;
};

export const QUERY: HomeQuery = {
  db: "bear-sales",
  code: `SELECT CustomerName, State
FROM Customers
WHERE State = 'IL'`,
};
