// The databases that the chapters' runnable queries read. A fence names one,
// ```sql db=bear-sales, and every run starts from its tables as they are here
// (see "Runnable SQL" in AGENTS.md). A chapter that shows one of these tables
// shows the same rows.

export type Value = string | number | null;

export type Table = {
  name: string;
  /** Each column as CREATE TABLE has it: its name, then its type and rules. */
  columns: string[];
  rows: Value[][];
};

export type Database = {
  tables: Table[];
  /** Whether SQLite checks foreign keys, which it does only when it is told to. */
  enforced?: boolean;
};

const customers: Table = {
  name: "Customers",
  columns: [
    "CustomerID INTEGER PRIMARY KEY",
    "CustomerName VARCHAR(60)",
    "State CHAR(2)",
    "CreditLimit DECIMAL(12, 2)",
  ],
  rows: [
    [101, "Polar Inc.", "IL", 50000],
    [102, "Grizzly Inc.", "NY", 60000],
    [103, "Panda Industries", "CA", 30000],
    [104, "Kodiak Partners", "IL", 20000],
    [105, "Sun Bear Sporting", "TX", null],
  ],
};

const invoices: Table = {
  name: "Invoices",
  columns: [
    "InvoiceID INTEGER PRIMARY KEY",
    "CustomerID INTEGER REFERENCES Customers (CustomerID)",
    "InvoiceDate DATE",
    "Amount DECIMAL(12, 2)",
    "Status VARCHAR(10)",
  ],
  rows: [
    [5001, 101, "2026-11-03", 12000, "Paid"],
    [5002, 102, "2026-11-15", 45000, "Open"],
    [5003, 101, "2026-12-02", 18000, "Open"],
    [5004, 103, "2026-12-10", 9500, "Disputed"],
    [5005, 102, "2026-12-18", 30000, "Open"],
    [5006, 104, "2026-12-31", 7000, "Open"],
    [5007, 199, "2026-12-20", 4000, "Open"],
    [5008, 103, "2027-01-04", 6000, "Open"],
  ],
};

const products: Table = {
  name: "Products",
  columns: ["ProductID INTEGER PRIMARY KEY", "ProductName VARCHAR(40)", "ListPrice DECIMAL(12, 2)"],
  rows: [
    [201, "Trail Tent", 400],
    [202, "Sleeping Bag", 150],
    [203, "Camp Stove", 80],
  ],
};

const invoiceLines: Table = {
  name: "InvoiceLines",
  columns: [
    "InvoiceID INTEGER",
    "ProductID INTEGER",
    "Quantity INTEGER",
    "UnitPrice DECIMAL(12, 2)",
    "PRIMARY KEY (InvoiceID, ProductID)",
  ],
  rows: [
    [5001, 201, 20, 400],
    [5001, 203, 50, 80],
    [5002, 201, 60, 400],
    [5002, 202, 140, 150],
    [5003, 201, 30, 400],
    [5003, 202, 40, 150],
    [5006, 202, 20, 150],
    [5006, 203, 50, 80],
  ],
};

const vendors: Table = {
  name: "Vendors",
  columns: [
    "VendorID INTEGER PRIMARY KEY",
    "VendorName VARCHAR(60)",
    "Address VARCHAR(60)",
    "TaxID VARCHAR(10)",
  ],
  rows: [
    [301, "Honey Supply LLC", "400 Main St", "12-3456789"],
    [302, "Den Builders", "12 Oak St ", "98-7654321"],
    [303, "Salmon Logistics", "77 River Rd", "4455"],
    [304, "Cub Consulting", "9 Pine Ave", null],
  ],
};

const employees: Table = {
  name: "Employees",
  columns: ["EmployeeID INTEGER PRIMARY KEY", "EmployeeName VARCHAR(60)", "Address VARCHAR(60)"],
  rows: [
    [11, "Morgan Lee", "12 OAK ST"],
    [12, "Avery Kim", "85 Elm St"],
    [13, "Riley Diaz", "9 pine ave"],
  ],
};

const payments: Table = {
  name: "Payments",
  columns: [
    "PaymentID INTEGER PRIMARY KEY",
    "VendorID INTEGER",
    "InvoiceNumber VARCHAR(20)",
    "PaymentDate DATE",
    "Amount DECIMAL(12, 2)",
  ],
  rows: [
    [9001, 301, "H-1001", "2026-10-05", 8200],
    [9002, 302, "552", "2026-10-12", 15000],
    [9003, 301, "H-1002", "2026-10-19", 3100],
    [9004, 302, "552", "2026-11-02", 15000],
    [9005, 303, "SL-77", "2026-11-09", 2400],
    [9006, 301, "h-1001 ", "2026-11-23", 8200],
  ],
};

/** A table without the rows that `drop` picks. */
const without = (table: Table, drop: (row: Value[]) => boolean): Table => ({
  ...table,
  rows: table.rows.filter((row) => !drop(row)),
});

export const DATABASES = {
  /** Bear Co.'s sales, which most of the chapters' queries read. */
  "bear-sales": { tables: [customers, invoices, products, invoiceLines] },
  /** The same, before invoice 5007 to a customer who does not exist got in,
   *  with foreign keys checked. */
  "bear-sales-enforced": {
    tables: [customers, without(invoices, ([id]) => id === 5007), products, invoiceLines],
    enforced: true,
  },
  /** Bear Co.'s vendors, the payments to them, and its employees. */
  "bear-purchases": { tables: [vendors, payments, employees] },
  /** The same vendors with the date each became inactive. */
  "inactive-vendors": {
    tables: [
      {
        name: "Vendors",
        columns: ["VendorID INTEGER PRIMARY KEY", "VendorName VARCHAR(60)", "InactiveDate DATE"],
        rows: [
          [301, "Honey Supply LLC", null],
          [302, "Den Builders", null],
          [303, "Salmon Logistics", "2026-09-30"],
          [304, "Cub Consulting", null],
        ],
      },
      payments,
    ],
  },
  /** Vendors whose tax IDs are missing in three ways. */
  "blank-tax-ids": {
    tables: [
      {
        name: "Vendors",
        columns: ["VendorID INTEGER PRIMARY KEY", "VendorName VARCHAR(60)", "TaxID VARCHAR(10)"],
        rows: [
          [301, "Honey Supply LLC", "12-3456789"],
          [302, "Den Builders", "98-7654321"],
          [303, "Salmon Logistics", "4455"],
          [304, "Cub Consulting", null],
          [305, "Trailhead Printing", ""],
          [306, "Black Bear Catering", "   "],
        ],
      },
    ],
  },
  /** Polar Inc.'s purchasing tables, with the problems that the case finds. */
  "polar-purchasing": {
    tables: [
      {
        name: "Vendors",
        columns: [
          "VendorID INTEGER PRIMARY KEY",
          "VendorName VARCHAR(60) NOT NULL",
          "TaxID CHAR(10)",
          "BankAccount1 VARCHAR(20)",
          "BankAccount2 VARCHAR(20)",
        ],
        rows: [
          [210, "Arctic Paper Co.", "36-1234567", "1001-22", null],
          [220, "Glacier Freight", "36-7654321", "2002-35", null],
          [230, "Tundra Supply", "36-5550001", "3003-41", "4004-58"],
          [240, "Tundra Supply Inc.", "36-5550001", "5005-63", null],
        ],
      },
      {
        name: "PurchaseOrders",
        columns: [
          "PONumber INTEGER",
          "VendorID INTEGER NOT NULL REFERENCES Vendors (VendorID)",
          "PODate DATE NOT NULL",
          "BuyerID INTEGER NOT NULL",
          "BuyerName VARCHAR(40)",
        ],
        rows: [
          [7001, 210, "2026-10-02", 31, "Dana Cole"],
          [7002, 220, "2026-10-09", 32, "Sam Ortiz"],
          [7003, 230, "2026-10-15", 31, "Dana Cole"],
          [7003, 220, "2026-10-16", 32, "Sam Ortiz"],
          [7004, 260, "2026-10-20", 31, "D. Cole"],
          [7005, 240, "2026-10-28", 32, "Sam Ortiz"],
        ],
      },
      {
        name: "POLines",
        columns: [
          "PONumber INTEGER NOT NULL",
          "LineNumber INTEGER NOT NULL",
          "ItemCode VARCHAR(12) NOT NULL",
          "Quantity INTEGER NOT NULL",
          "UnitCost DECIMAL(12, 2) NOT NULL",
          "PRIMARY KEY (PONumber, LineNumber)",
        ],
        rows: [
          [7001, 1, "PAPER-A4", 200, 25],
          [7002, 1, "FREIGHT", 1, 1800],
          [7003, 1, "LABELS", 1000, 0.4],
          [7004, 1, "CONSULT", 40, 300],
          [7005, 1, "BOXES", 4000, 4],
          [7005, 2, "BOXES", -300, 4],
        ],
      },
    ],
  },
  /** Kodiak Partners' orders, two of which have no status. */
  "kodiak-orders": {
    tables: [
      {
        name: "Orders",
        columns: ["OrderID INTEGER PRIMARY KEY", "Status VARCHAR(10)", "Amount DECIMAL(12, 2)"],
        rows: [
          [1, "Open", 2000],
          [2, "Open", 3000],
          [3, "Paid", 2200],
          [4, "Disputed", 800],
          [5, null, 1200],
          [6, null, 2600],
        ],
      },
    ],
  },
  /** Bear Co.'s invoices, with older ones moved to a table of their own. */
  "archived-invoices": {
    tables: [
      invoices,
      {
        ...invoices,
        name: "ArchivedInvoices",
        rows: [
          [4101, 101, "2025-10-14", 11000, "Paid"],
          [4102, 103, "2025-11-20", 8500, "Paid"],
          [4103, 104, "2025-12-29", 6200, "Paid"],
        ],
      },
    ],
  },
  /** Journal entries with descriptions to search. */
  "entry-descriptions": {
    tables: [
      {
        name: "JournalEntries",
        columns: ["EntryID INTEGER PRIMARY KEY", "Description VARCHAR(60)", "Amount DECIMAL(12, 2)"],
        rows: [
          [701, "Record December rent", 9000],
          [702, "Accrual reversal, utilities", 3200],
          [703, "REVERSED duplicate freight bill", 1150],
          [704, "Adjust inventory to count", 4800],
          [705, "Reversing entry, payroll", 21500],
          [706, null, 6000],
        ],
      },
    ],
  },
  /** Lines of journal entries, with credits as negative amounts. */
  "entry-lines": {
    tables: [
      {
        name: "JournalEntries",
        columns: ["JournalID INTEGER", "PostDate DATE", "AccountCode VARCHAR(6)", "Amount DECIMAL(12, 2)"],
        rows: [
          [801, "2026-11-03", "1200", 12000],
          [801, "2026-11-03", "4000", -12000],
          [802, "2026-11-15", "1200", 45000],
          [802, "2026-11-15", "4000", -45000],
          [803, "2026-12-09", "4100", 1500],
          [803, "2026-12-09", "1200", -1500],
          [804, "2026-12-31", "1200", 7000],
          [804, "2026-12-31", "4000", -7000],
        ],
      },
    ],
  },
  /** Two accounts, for a transfer between them. */
  accounts: {
    tables: [
      {
        name: "Accounts",
        columns: ["AccountID CHAR(1) PRIMARY KEY", "Balance DECIMAL(12, 2)"],
        rows: [
          ["A", 20000],
          ["B", 3000],
        ],
      },
    ],
  },
  /** Customers alone, for a table that refers to it, with foreign keys
   *  checked. */
  "customers-only": { tables: [customers], enforced: true },
  /** No tables, for a CREATE TABLE statement, with foreign keys checked. */
  empty: { tables: [], enforced: true },
} satisfies Record<string, Database>;

export type DatabaseName = keyof typeof DATABASES;

export const databaseOf = (name: string): Database | undefined =>
  Object.hasOwn(DATABASES, name) ? DATABASES[name as DatabaseName] : undefined;

/** The names of a table's columns, without its table constraints. */
export const columnNames = ({ columns }: Table): string[] =>
  columns
    .map((column) => column.split(" ")[0])
    .filter((name) => !["PRIMARY", "FOREIGN", "UNIQUE", "CHECK"].includes(name));

const literal = (value: Value): string =>
  value === null ? "NULL" : typeof value === "number" ? String(value) : `'${value.replaceAll("'", "''")}'`;

/** The statements that make a database. */
export const seedOf = ({ tables, enforced = false }: Database): string =>
  [
    "PRAGMA foreign_keys = OFF;",
    ...tables.map(({ name, columns }) => `CREATE TABLE ${name} (${columns.join(", ")});`),
    ...tables
      .filter(({ rows }) => rows.length)
      .map(({ name, rows }) => `INSERT INTO ${name} VALUES ${rows.map((row) => `(${row.map(literal).join(", ")})`).join(", ")};`),
    `PRAGMA foreign_keys = ${enforced ? "ON" : "OFF"};`,
  ].join("\n");
