// The queries to try on the home page (SqlPreview.tsx), on the chapters' sample
// databases. plugins/home-content.ts colors them as it builds the site, so that
// the page loads no highlighter, and queries.test.ts runs them, with what the
// reader is asked to try next.

export type HomeQuery = {
  /** What an auditor wants to know. */
  question: string;
  /** The name of its database (src/components/SqlBlock/databases.ts). */
  db: string;
  code: string;
  /** What to change before running it again. Words between backticks are code. */
  next: string;
};

export const QUERIES: HomeQuery[] = [
  {
    question: "Which customers are in Illinois?",
    db: "bear-sales",
    code: `SELECT CustomerName, State
FROM Customers
WHERE State = 'IL'`,
    next: "Change `IL` to `NY`, and run it again.",
  },
  {
    question: "Who owes the most?",
    db: "bear-sales",
    code: `SELECT CustomerName, SUM(Amount) AS Owed
FROM Customers
JOIN Invoices
  ON Invoices.CustomerID = Customers.CustomerID
WHERE Status = 'Open'
GROUP BY CustomerName
ORDER BY Owed DESC`,
    next: "Take out the `WHERE` line, and run it again. Who moves up?",
  },
  {
    question: "Which invoice has no customer?",
    db: "bear-sales",
    code: `SELECT InvoiceID, Invoices.CustomerID, Amount
FROM Invoices
LEFT JOIN Customers
  ON Customers.CustomerID = Invoices.CustomerID
WHERE Customers.CustomerID IS NULL`,
    next: "Take out the last line to see every invoice.",
  },
  {
    question: "Was an invoice paid twice?",
    db: "bear-purchases",
    code: `SELECT VendorID, InvoiceNumber, COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, InvoiceNumber
HAVING COUNT(*) > 1`,
    next: "There is another, typed two ways. In the `GROUP BY` line, write `UPPER(TRIM(InvoiceNumber))`.",
  },
];
