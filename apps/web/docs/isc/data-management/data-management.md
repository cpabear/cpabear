---
uid: isc-data-management
description: "Data extraction, warehouses and lakes, star and snowflake schemas, and the data life cycle. Free ISC chapter with practice questions."
---

# Data Management

<Picture name="data-kitchen" />

Almost every audit procedure and management decision now starts with a data set: a trial balance exported from the ledger, a list of journal entries pulled with a query, or sales figures combined from three regional systems. If the extraction misses records, or the query filters out the wrong ones, every conclusion built on that data inherits the error. That is why the ISC exam asks CPAs to understand how data is extracted, stored, structured, queried, and combined.

This chapter follows data through its life: how it is extracted, where it is stored, how the data life cycle is controlled, how relational databases are structured, how SQL queries retrieve it, and how data from different sources is integrated. Relational databases and SQL queries each have two chapters of their own ([Relational Databases](./relational-databases.md) and [Normalization and Database Review](./normalization-and-database-review.md); [SQL Queries](./sql-queries.md) and [SQL Joins and Query Review](./sql-joins-and-query-review.md)), so this chapter gives an overview of each. It finishes with a short note on business process models, which also have chapters of their own, [Business Process Models](./business-process-models.md) and [Reconciling and Improving Processes](./reconciling-and-improving-processes.md). The application tasks here are practical: you may be shown a database design or a SQL query and asked whether the result is reliable.

---

## Data Extraction Methods and Techniques {/* #data-extraction-methods-and-techniques */}

**Data extraction** is retrieving data from one or more sources for analysis, reporting, or loading into another system. CPAs meet it in audit data analytics, financial reporting, and system migrations.

| Method | Description | Example |
|---|---|---|
| **Manual export** | A user exports data through the application's reporting or export features | Exporting a trial balance to a spreadsheet |
| **Query-based extraction** | A query, usually in SQL, retrieves specific records from a database | Pulling all journal entries over \$100,000 from the general ledger |
| **API-based extraction** | A program requests data through an application programming interface (API) | Pulling transactions from a SaaS application through its API |
| **ETL (extract, transform, load)** | An automated process extracts data from source systems, transforms it into a consistent format, and loads it into a target such as a data warehouse | A nightly job that loads sales from three regional systems into a central warehouse |

<Picture name="sorter" />

ETL is worth knowing step by step. **Extract** pulls the data from the sources. **Transform** cleans, validates, standardizes, and deduplicates it. **Load** writes it to the target. A weakness at any step, such as a transform step that never checks record counts against the source, makes the loaded data unreliable.

Extractions also differ in how much they pull each time. A **full extraction** copies every record, which is simple and complete but slow for large tables. An **incremental extraction** pulls only the records added or changed since the last run, identified by a timestamp or by **change data capture**, which reads the database's own log of changes. Incremental runs are faster, but a record changed without updating its timestamp can be missed, so a periodic full extraction, or a comparison of record counts and totals with the source, is a useful check.

However data is extracted, check it before relying on it. Compare the extract's record count and control totals (total debits and credits, say, or a hash total of document numbers) with the same figures produced independently from the source, such as the general ledger's totals for the period, and confirm the parameters the extraction used: the period, the entities, and any filters. An auditor who neither ran the extraction nor watched it run needs this evidence before using the data, because a file can look complete and still be missing a whole batch of records.

<MultipleChoice id="MCQ-ISC-00115">

A full extraction of Panda Industries' 300-million-row sales table takes 9 hours, but the nightly window to load its data warehouse is 3 hours. All changes update the LastModified timestamp except those made by a monthly pricing script. Which of the following extraction approaches best meets the window without missing changed rows?

- A full extraction of the whole table every night
  > A full extraction is complete, but at 9 hours it cannot fit the 3-hour window.
- A manual export of the table through the ERP's reports
  > A manual export of 300 million rows is slow and uncontrolled, and it is still a full extraction.
- [o] An incremental extraction that uses change data capture
  > Change data capture reads the database's own log of changes, so it picks up every changed row, the script's included, while pulling only what changed.
- An incremental extraction of rows by their LastModified timestamp
  > This is fast, but it misses every row the pricing script changes, because the script leaves the timestamp alone.

A full extraction copies everything, which is simple and complete but too slow for a table this size. An incremental extraction pulls only new and changed records, but one that relies on a timestamp misses any change that skips the timestamp, as the pricing script does. Change data capture identifies changes from the database's own change log, so it is both incremental and complete. A periodic comparison of record counts and totals with the source remains a useful check.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00116">

Bear Co.'s IT staff send the external auditor a spreadsheet of all Year 2 journal entries, produced by a query the auditor did not see run. The file holds 48,210 lines, and every line has an entry number, date, account, and amount. Which of the following procedures gives the auditor the best evidence that the file is complete?

- Confirm that no entry number in the file is blank or repeated
  > This tests the file's internal consistency. A file missing a whole batch of entries could still have no blank or repeated numbers.
- [o] Agree the file's debit and credit totals to the ledger's Year 2 totals
  > Control totals from the file, compared with the same totals produced independently from the general ledger, show whether entries are missing, whatever the query did.
- Obtain a written statement from IT that the query selected every entry
  > A written statement is still inquiry. It does not show what the query actually returned.
- Sort the file by date and confirm that each month of Year 2 appears
  > Every month could appear while entries within a month, or a whole journal source, are missing.

Before relying on extracted data, the auditor compares record counts and control totals from the file with figures produced independently from the source, here the general ledger's total debits and credits for Year 2, and confirms the parameters the query used. Agreement shows that no group of entries is missing; checks of the file against itself and inquiry of the people who produced it cannot show that. Seeing the query, or watching it run, would add further evidence.

</MultipleChoice>

### ETL and ELT {/* #etl-and-elt */}

<Picture name="warehouse" />

ETL is not the only order the three steps can come in. In **ELT (extract, load, transform)**, raw data is extracted from the sources and loaded unchanged into the target, usually a cloud data warehouse or a data lake, and then transformed there, using the target's own processing power. The raw data stays in the target beside the cleaned version.

| | ETL | ELT |
|---|---|---|
| Where data is transformed | In a separate staging area, before loading | Inside the target, after loading |
| What the target holds | Transformed data only | Raw data and transformed data |
| Changing a transformation later | Usually means extracting again from the sources | Rerun it on the raw data already loaded |
| Typical target | A traditional data warehouse | A cloud data warehouse or a data lake |

ELT suits large, varied data and analysts who want to try new transformations without going back to the sources, and it is how a data lake works: store first, structure when the data is used. Its control risk is the mirror image of its flexibility. Raw data, with its duplicates and errors, sits in the target before anyone validates it, so the target needs a clear separation between raw tables and validated ones, restricted access to the raw data, and a rule that reports draw only on the validated tables. Record counts and control totals still apply, now to each transformation run inside the target.

<Picture name="raw-data-lake" />

**Example:** Polar Inc. loads raw ERP and CRM data into its cloud warehouse each night and transforms it there. When the controller asks for a new grouping of revenue, the analysts rerun the transformation on the raw data already loaded instead of extracting a year of data again.

```drawing
id: FIG-ISC-00028
# ELT cleans the data after it is loaded
text: Two pipelines from the same ERP and CRM data. In ETL, the data is cleaned in a separate staging area and then loaded, so the warehouse holds clean tables only. In ELT, it is loaded into the cloud warehouse as raw tables and cleaned there, so raw and clean tables sit in the same place.
svg h=600
<text x="0" y="140" font-weight="500">ETL</text><text x="0" y="188" class="ax">Clean, then load</text><rect x="1290" y="0" width="390" height="280" fill="var(--track)" /><text x="1485" y="50" text-anchor="middle" font-weight="500">Warehouse</text><picture name="database" x="480" y="200" width="130" height="130" /><road y="140" from="580" to="840" /><picture name="funnel" x="950" y="200" width="130" height="130" /><road y="140" from="1060" to="1270" /><picture name="spreadsheet" x="1485" y="200" width="130" height="130" /><text x="480" y="246" text-anchor="middle">ERP and CRM</text><text x="950" y="246" text-anchor="middle">Staging area</text><text x="1485" y="246" text-anchor="middle">Clean tables</text>
<text x="0" y="460" font-weight="500">ELT</text><text x="0" y="508" class="ax">Load, then clean</text><rect x="760" y="320" width="920" height="280" fill="var(--track)" /><text x="1220" y="370" text-anchor="middle" font-weight="500">Cloud warehouse</text><picture name="database" x="480" y="520" width="130" height="130" /><road y="460" from="580" to="740" /><picture name="spreadsheet" x="890" y="520" width="130" height="130" /><road y="460" from="980" to="1108" /><picture name="funnel" x="1200" y="520" width="130" height="130" /><road y="460" from="1292" to="1412" /><picture name="spreadsheet" x="1510" y="520" width="130" height="130" /><text x="480" y="566" text-anchor="middle">ERP and CRM</text><text x="890" y="566" text-anchor="middle">Raw tables</text><text x="1510" y="566" text-anchor="middle">Clean tables</text>
[phone]
svg h=800 w=760
<text x="0" y="36" font-weight="500">ETL: clean, then load</text><rect x="510" y="70" width="250" height="290" fill="var(--track)" /><text x="635" y="118" text-anchor="middle" class="sm">Warehouse</text><picture name="database" x="76" y="260" width="112" height="112" /><road y="206" from="146" to="226" /><picture name="funnel" x="304" y="260" width="112" height="112" /><road y="206" from="380" to="492" /><picture name="spreadsheet" x="635" y="260" width="116" height="116" /><text x="76" y="306" text-anchor="middle" class="sm"><tspan x="76">ERP and</tspan><tspan x="76" dy="42">CRM</tspan></text><text x="304" y="306" text-anchor="middle" class="sm"><tspan x="304">Staging</tspan><tspan x="304" dy="42">area</tspan></text><text x="635" y="306" text-anchor="middle" class="sm"><tspan x="635">Clean</tspan><tspan x="635" dy="42">tables</tspan></text>
<text x="0" y="460" font-weight="500">ELT: load, then clean</text><rect x="222" y="494" width="538" height="290" fill="var(--track)" /><text x="491" y="542" text-anchor="middle" class="sm">Cloud warehouse</text><picture name="database" x="76" y="684" width="112" height="112" /><road y="630" from="144" to="208" /><picture name="spreadsheet" x="300" y="684" width="108" height="108" /><road y="630" from="366" to="424" /><picture name="funnel" x="491" y="684" width="108" height="108" /><road y="630" from="556" to="616" /><picture name="spreadsheet" x="684" y="684" width="108" height="108" /><text x="76" y="730" text-anchor="middle" class="sm"><tspan x="76">ERP and</tspan><tspan x="76" dy="42">CRM</tspan></text><text x="300" y="730" text-anchor="middle" class="sm"><tspan x="300">Raw</tspan><tspan x="300" dy="42">tables</tspan></text><text x="684" y="730" text-anchor="middle" class="sm"><tspan x="684">Clean</tspan><tspan x="684" dy="42">tables</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00117">

Each night, Bear Co. loads raw data unchanged into a cloud data warehouse, then cleans and combines it there into reporting tables. It keeps the raw tables for later use. Which approach is Bear using, and which control does it most need, respectively?

- ETL; validation of the data in a staging area before loading
  > The data is loaded unchanged and transformed afterward, inside the warehouse, which is ELT. Validating in a staging area before loading is how ETL works.
- ETL; reports restricted to the validated tables
  > The control fits, but the approach is not ETL. ETL transforms data before loading it, and Bear's team loads first.
- [o] ELT; reports restricted to the validated tables
  > Loading raw data and transforming it inside the target is ELT. Because unvalidated data now sits in the warehouse, reports must use only the validated tables.
- ELT; validation of the data in a staging area before loading
  > The approach is right, but ELT has no staging step before loading: the raw data goes straight into the warehouse, which is why the separation of raw and validated tables matters.

In ELT, data is extracted, loaded raw into the target, and transformed there, using the target's own processing, and the raw data stays available for new transformations. In ETL, data is transformed in a staging area before loading, and only the transformed data reaches the target. Bear's team loads first and transforms later, so it uses ELT. Because unvalidated raw data now sits in the warehouse, the key control is to keep the raw tables apart from the validated reporting tables, restrict access to the raw data, and require reports to use only the validated tables. Record counts and control totals still belong in each transformation.

```drawing
id: FIG-ISC-00337
# Raw and validated tables share one warehouse
text: Raw data is loaded into the cloud data warehouse, where it sits in raw tables that few people may open. It is cleaned there and put in validated reporting tables. Reports read only the reporting tables.
svg h=292 w=1560
<path d="M18 120H202A16 16 0 0 1 218 136V208A16 16 0 0 1 202 224H18A16 16 0 0 1 2 208V136A16 16 0 0 1 18 120Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="110" y="185" text-anchor="middle">Raw data</text>
<path d="M232 172L392 172" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M379.6 163.5L392 172L379.6 180.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="312" y="150" class="ax" text-anchor="middle">Load</text>
<path d="M420 4H1290V288H420Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<text x="446" y="48" class="ax">Cloud data warehouse</text>
<path d="M466 110H714A16 16 0 0 1 730 126V218A16 16 0 0 1 714 234H466A16 16 0 0 1 450 218V126A16 16 0 0 1 466 110Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="590" y="164" text-anchor="middle"><tspan x="590">Raw tables</tspan><tspan x="590" dy="42">Few may open</tspan></text>
<path d="M742 172L952 172" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M939.6 163.5L952 172L939.6 180.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="847" y="150" class="ax" text-anchor="middle">Clean</text>
<path d="M976 110H1244A16 16 0 0 1 1260 126V218A16 16 0 0 1 1244 234H976A16 16 0 0 1 960 218V126A16 16 0 0 1 976 110Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1110" y="164" text-anchor="middle"><tspan x="1110">Reporting tables</tspan><tspan x="1110" dy="42">Validated</tspan></text>
<path d="M1272 172L1392 172" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1379.6 163.5L1392 172L1379.6 180.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1410" y="185" font-weight="500">Reports</text>
[phone]
svg h=396 w=760
<path d="M26 6H254A16 16 0 0 1 270 22V86A16 16 0 0 1 254 102H26A16 16 0 0 1 10 86V22A16 16 0 0 1 26 6Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="140" y="67" text-anchor="middle">Raw data</text>
<path d="M140 110L140 214" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M148.5 201.6L140 214L131.5 201.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="166" y="166" class="ax">Load</text>
<path d="M2 190H758V392H2Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<text x="734" y="374" class="ax" text-anchor="end">Cloud data warehouse</text>
<path d="M41 220H279A16 16 0 0 1 295 236V316A16 16 0 0 1 279 332H41A16 16 0 0 1 25 316V236A16 16 0 0 1 41 220Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="160" y="268" text-anchor="middle"><tspan x="160">Raw tables</tspan><tspan x="160" dy="42">Few may open</tspan></text>
<path d="M304 276L436 276" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M423.6 267.5L436 276L423.6 284.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="370" y="254" class="ax" text-anchor="middle">Clean</text>
<path d="M463 220H721A16 16 0 0 1 737 236V316A16 16 0 0 1 721 332H463A16 16 0 0 1 447 316V236A16 16 0 0 1 463 220Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="592" y="268" text-anchor="middle"><tspan x="592">Reporting tables</tspan><tspan x="592" dy="42">Validated</tspan></text>
<path d="M592 222L592 84" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M583.5 96.4L592 84L600.5 96.4" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="592" y="58" text-anchor="middle" font-weight="500">Reports</text>
```

</MultipleChoice>

---

## Data Storage Types {/* #data-storage-types */}

Organizations store data differently depending on what they need to do with it:

| Storage Type | Description | Typical Use |
|---|---|---|
| **Data warehouse** | A central repository of structured, integrated data from many sources, organized for querying and reporting | Enterprise-wide reporting and analytics on historical data |
| **Data lake** | A large repository that holds raw data in its native format (structured tables, semi-structured files such as web logs, or unstructured documents and images) until it is needed | Storing large, varied data for exploration and machine learning |
| **Data mart** | A subset of a warehouse focused on one function or department | Faster, simpler reporting for finance, sales, or HR |

```mermaid
%% FIG-ISC-00029
graph TD
    A["Source Systems<br/>(ERP, CRM, external data)"] -->|"ETL"| B["Data Warehouse<br/>(Structured, integrated)"]
    B --> C["Data Mart: Finance"]
    B --> D["Data Mart: Sales"]
    B --> E["Data Mart: HR"]
    A -->|"Raw ingestion"| F["Data Lake<br/>(Raw, unstructured)"]
```

**Example:** **Polar Inc.** consolidates data from its ERP system, its customer relationship management (CRM) system, and external market feeds in a data warehouse. The finance team works from a finance **data mart** that holds only the data it needs, so its queries run faster than they would against the whole warehouse.

The key contrast is when structure is imposed. A warehouse applies structure before data is loaded (cleaned, consistent, ready for reliable reporting). A lake stores data first and applies structure only when someone reads it (flexible, but less controlled).

<MultipleChoice id="MCQ-ISC-00118">

Polar Inc.'s data science team wants to keep several years of raw web server logs, scanned customer contracts, and call center recordings so that it can explore them later for machine learning, without deciding now how each will be structured. Which storage type fits this need, and when is structure applied to the data, respectively?

- Data warehouse; before the data is loaded
  > A warehouse cleans and structures data before loading it, which suits reliable reporting but not raw files whose structure is undecided.
- Data mart; before the data is loaded
  > A data mart is a subset of a warehouse for one function, such as finance. It holds structured data, not raw logs and recordings.
- Data lake; before the data is loaded
  > The storage type is right, but a lake keeps data in its native format and applies structure only when someone reads it.
- [o] Data lake; when the data is read
  > A lake holds raw structured, semi-structured, and unstructured data in its native format and imposes structure only when the data is used.

The key contrast is when structure is imposed. A warehouse, and the marts built from it, applies structure before data is loaded, which makes the data consistent and reliable for reporting. A lake stores data first and applies structure when someone reads it, which is flexible enough for varied raw data such as logs, documents, and recordings, at the cost of less control. Polar's team wants raw data kept for later exploration without deciding its structure now, so a data lake fits.

```drawing
id: FIG-ISC-00338
# A lake waits until someone reads the data
text: Two lines of three steps. In a data warehouse, sales figures are structured, then loaded, then read. In a data lake, logs, scans, and recordings are loaded, then kept, and then read and structured at the same time.
svg h=312 w=1640
<text x="0" y="44" font-weight="500">Data warehouse</text>
<text x="0" y="88" class="ax">Sales figures, ready for reports</text>
<path d="M760 32L1480 32" fill="none" stroke="var(--road)" stroke-width="4" />
<circle cx="760" cy="32" r="15" fill="var(--green)" stroke="var(--green)" stroke-width="4" />
<text x="760" y="94" text-anchor="middle" font-weight="500" fill="var(--green-text)">Structure it</text>
<circle cx="1120" cy="32" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="1120" y="94" text-anchor="middle">Load it</text>
<circle cx="1480" cy="32" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="1480" y="94" text-anchor="middle">Read it</text>
<text x="0" y="214" font-weight="500">Data lake</text>
<text x="0" y="258" class="ax">Logs, scans, and recordings</text>
<path d="M760 202L1480 202" fill="none" stroke="var(--road)" stroke-width="4" />
<circle cx="760" cy="202" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="760" y="264" text-anchor="middle">Load it</text>
<circle cx="1120" cy="202" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="1120" y="264" text-anchor="middle">Keep it</text>
<circle cx="1480" cy="202" r="15" fill="var(--green)" stroke="var(--green)" stroke-width="4" />
<text x="1480" y="264" text-anchor="middle" font-weight="500" fill="var(--green-text)"><tspan x="1480">Read it, and</tspan><tspan x="1480" dy="44">structure it</tspan></text>
[phone]
svg h=470 w=760
<text x="0" y="36" font-weight="500">Data warehouse</text>
<text x="0" y="78" class="ax">Sales figures, ready for reports</text>
<path d="M120 120L630 120" fill="none" stroke="var(--road)" stroke-width="4" />
<circle cx="120" cy="120" r="15" fill="var(--green)" stroke="var(--green)" stroke-width="4" />
<text x="120" y="182" text-anchor="middle" font-weight="500" fill="var(--green-text)">Structure it</text>
<circle cx="375" cy="120" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="375" y="182" text-anchor="middle">Load it</text>
<circle cx="630" cy="120" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="630" y="182" text-anchor="middle">Read it</text>
<text x="0" y="272" font-weight="500">Data lake</text>
<text x="0" y="314" class="ax">Logs, scans, and recordings</text>
<path d="M120 356L630 356" fill="none" stroke="var(--road)" stroke-width="4" />
<circle cx="120" cy="356" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="120" y="418" text-anchor="middle">Load it</text>
<circle cx="375" cy="356" r="15" fill="var(--page)" stroke="var(--road)" stroke-width="4" />
<text x="375" y="418" text-anchor="middle">Keep it</text>
<circle cx="630" cy="356" r="15" fill="var(--green)" stroke="var(--green)" stroke-width="4" />
<text x="630" y="418" text-anchor="middle" font-weight="500" fill="var(--green-text)"><tspan x="630">Read it, and</tspan><tspan x="630" dy="44">structure it</tspan></text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00119">

Polar Inc.'s finance team runs its monthly reports against the company's data warehouse, which holds integrated data from the ERP system, the CRM system, and external market feeds. The reports use only general ledger, budget, and cost center data, and they run slowly against the whole warehouse. Which of the following storage options best meets the finance team's need?

- [o] A finance data mart loaded from the warehouse
  > A data mart is a subset of the warehouse focused on one function. It holds only the data finance needs, so its reports run faster and are simpler to write.
- A data lake that holds the finance data in raw form
  > A lake keeps raw data in its native format and applies structure only when the data is read. It suits exploration, not faster, consistent reporting.
- A second warehouse loaded directly from the ERP system
  > A separate warehouse would repeat the ETL work and could disagree with the company's main warehouse. A mart drawn from the warehouse keeps one source.
- A monthly spreadsheet export of the finance data
  > A manual export is slow and uncontrolled, and it creates a copy outside the warehouse's controls. It is not a governed store for reporting.

Organizations choose storage by what they need to do with the data. A warehouse holds structured, integrated data from many sources for enterprise-wide reporting; a lake holds raw data for exploration and machine learning; and a data mart is a subset of the warehouse focused on one function or department, such as finance, sales, or HR. A finance mart gives the team only the data it uses, so its reports run faster, and because it is loaded from the warehouse, its figures agree with the rest of the company's reporting.

</MultipleChoice>

### Operational Databases and Data Warehouses {/* #operational-databases-and-data-warehouses */}

<Picture name="orders-and-archive-halls" />

The storage types above hold data for analysis. The data starts in **operational databases**, the databases behind the ERP, CRM, and other systems that run the business. They are built for **online transaction processing (OLTP)**: many users entering and updating small transactions at the same time, such as one sales order or one payment, quickly and reliably. Their tables are normalized so that each fact is updated in one place. A data warehouse is built for **online analytical processing (OLAP)**: fewer users running large queries that read and summarize millions of rows, often across years.

| | Operational database (OLTP) | Data warehouse (OLAP) |
|---|---|---|
| Purpose | Record and update transactions | Analyze and report |
| Typical work | Many small inserts and updates | Large read-only queries |
| Design | Normalized | Often denormalized, as in a star schema |
| Data | Mostly current, from one system | Historical, integrated from many systems |
| Changes | Constantly, as transactions occur | Loaded in batches; not edited by users |

That is why analysis is moved off the operational database. A query that scans five years of sales competes with the people entering orders for the same database and slows their work, the operational system may keep only recent detail, and its data is not combined with data from the company's other systems.

**Example:** Kodiak Corp.'s analysts ran a monthly margin analysis directly against the ERP database, and order entry slowed sharply each time it ran. Loading the data into the warehouse each night lets them run the analysis there without touching the ERP database.

```drawing
id: FIG-ISC-00030
# A nightly copy keeps the analysis away from the orders
text: Two places for Kodiak Corp.'s data. The ERP database takes in small orders all day. Each night its data is copied to the data warehouse, where the big monthly margin analysis runs without slowing order entry.
svg h=380
<many name="receipt" count="21" across="7" x="60" y="10" size="52" step="80" /><picture name="moon" x="840" y="136" width="130" height="130" /><road y="172" from="680" to="1000" /><picture name="bar-chart" x="1370" y="220" width="214" height="214" /><text x="326" y="304" text-anchor="middle" font-weight="500">ERP database</text><text x="326" y="352" text-anchor="middle" class="ax">Small orders, all day</text><text x="840" y="240" text-anchor="middle">A copy each night</text><text x="1370" y="304" text-anchor="middle" font-weight="500">Data warehouse</text><text x="1370" y="352" text-anchor="middle" class="ax">One big margin analysis</text>
[phone]
svg h=400 w=760
<many name="receipt" count="16" across="4" x="30" y="10" size="44" step="60" /><picture name="moon" x="380" y="94" width="92" height="92" /><road y="122" from="300" to="470" /><picture name="bar-chart" x="620" y="200" width="196" height="196" /><text x="140" y="300" text-anchor="middle" class="sm" font-weight="500">ERP database</text><text x="140" y="342" text-anchor="middle" class="ax sm"><tspan x="140">Small orders,</tspan><tspan x="140" dy="42">all day</tspan></text><text x="380" y="176" text-anchor="middle" class="sm"><tspan x="380">A copy</tspan><tspan x="380" dy="42">each night</tspan></text><text x="620" y="300" text-anchor="middle" class="sm" font-weight="500">Warehouse</text><text x="620" y="342" text-anchor="middle" class="ax sm"><tspan x="620">One big</tspan><tspan x="620" dy="42">analysis</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00120">

Each month, Grizzly Inc.'s analysts want to query all five years of sales in the ERP system's operational database, about 40 million rows, while 200 clerks are entering orders. Which of the following is the main reason to query a data warehouse instead?

- The operational database cannot hold more than a year of data
  > Operational databases can hold years of data, and this one holds all five. Retention is not the problem.
- Operational databases cannot be queried with SQL at all
  > Operational relational databases are queried with SQL every day. The issue is the size of the query, not the language.
- The warehouse's data is more current than the operational data
  > A warehouse loaded in nightly batches is usually less current than the operational database, not more.
- [o] A large query slows the clerks' order entry
  > The operational database is built for many small transactions. A query reading 40 million rows competes with the clerks' order entry and slows it down.

Operational databases are built for online transaction processing: many users making small, quick inserts and updates. Data warehouses are built for online analytical processing: large read-only queries over historical, integrated data, often in a denormalized star schema. A query that reads 40 million rows competes with the clerks' transactions for the same database and slows order entry, so analysis belongs in the warehouse, loaded from the ERP in batches. Operational databases can be queried with SQL and may hold years of data, and a warehouse loaded nightly is usually less current than the operational database.

</MultipleChoice>

---

## Database Schemas {/* #database-schemas */}

<Picture name="star-schema-model" />

A **database schema** is the logical design of a database: which tables exist and how they relate. Data warehouses commonly use one of two designs, both built around a **fact table** that holds the measurements (sales amounts, quantities) and **dimension tables** that describe them (date, product, customer, store).

In a **star schema**, each dimension is a single table joined directly to the fact table, so the diagram looks like a star. This one holds Polar Inc.'s sales:

```mermaid
%% FIG-ISC-00031
graph LR
    D["Date<br/>date_id, year,<br/>quarter, month"] --- F["Sales fact table<br/>date_id, product_id,<br/>customer_id, store_id,<br/>amount, quantity"]
    P["Product<br/>product_id,<br/>name, category"] --- F
    F --- C["Customer<br/>customer_id,<br/>name, region"]
    F --- S["Store<br/>store_id,<br/>name, city"]
```

In a **snowflake schema**, the dimension tables are themselves normalized into sub-tables. The product dimension, for example, might link to a separate category table instead of repeating the category name on every product row.

| Feature | Star Schema | Snowflake Schema |
|---|---|---|
| Dimension tables | Denormalized (some data repeated) | Normalized into sub-tables |
| Structure | Simpler, fewer tables | More tables and joins |
| Query speed | Faster (fewer joins) | Slower (more joins) |
| Storage and redundancy | More redundancy | Less redundancy, more efficient storage |

```drawing
id: FIG-ISC-00032
# In a snowflake, the category is one more join away
text: The path from Polar Inc.'s sales to a product's category. In the star schema, the category is a column of the Product table, so it takes 1 join. In the snowflake schema, it has a Category table of its own, so it takes 2.
svg h=430
<text x="0" y="90" font-weight="500">Star</text><text x="0" y="138" class="ax">1 join</text><rect x="360" y="0" width="340" height="170" fill="var(--track)" /><text x="388" y="52" font-weight="500">Sales</text><text x="388" y="102" fill="var(--quiet)">amount</text><text x="388" y="152" fill="var(--quiet)">quantity</text><path d="M700 43H850" stroke="var(--text)" stroke-width="4" /><rect x="850" y="0" width="340" height="170" fill="var(--track)" /><text x="878" y="52" font-weight="500">Product</text><text x="878" y="102" fill="var(--quiet)">name</text><text x="878" y="152" fill="var(--green-text)">category</text>
<text x="0" y="345" font-weight="500">Snowflake</text><text x="0" y="393" class="ax">2 joins</text><rect x="360" y="255" width="340" height="170" fill="var(--track)" /><text x="388" y="307" font-weight="500">Sales</text><text x="388" y="357" fill="var(--quiet)">amount</text><text x="388" y="407" fill="var(--quiet)">quantity</text><path d="M700 298H850" stroke="var(--text)" stroke-width="4" /><rect x="850" y="255" width="340" height="120" fill="var(--track)" /><text x="878" y="307" font-weight="500">Product</text><text x="878" y="357" fill="var(--quiet)">name</text><path d="M1190 298H1340" stroke="var(--text)" stroke-width="4" /><rect x="1340" y="255" width="340" height="120" fill="var(--track)" /><text x="1368" y="307" font-weight="500">Category</text><text x="1368" y="357" fill="var(--green-text)">category</text>
[phone]
svg h=600 w=760
<text x="0" y="36" font-weight="500">Star: 1 join</text><rect x="0" y="70" width="220" height="170" fill="var(--track)" /><text x="28" y="122" font-weight="500" class="sm">Sales</text><text x="28" y="172" fill="var(--quiet)" class="sm">amount</text><text x="28" y="222" fill="var(--quiet)" class="sm">quantity</text><path d="M220 113H270" stroke="var(--text)" stroke-width="4" /><rect x="270" y="70" width="220" height="170" fill="var(--track)" /><text x="298" y="122" font-weight="500" class="sm">Product</text><text x="298" y="172" fill="var(--quiet)" class="sm">name</text><text x="298" y="222" fill="var(--green-text)" class="sm">category</text>
<text x="0" y="350" font-weight="500">Snowflake: 2 joins</text><rect x="0" y="384" width="220" height="170" fill="var(--track)" /><text x="28" y="436" font-weight="500" class="sm">Sales</text><text x="28" y="486" fill="var(--quiet)" class="sm">amount</text><text x="28" y="536" fill="var(--quiet)" class="sm">quantity</text><path d="M220 427H270" stroke="var(--text)" stroke-width="4" /><rect x="270" y="384" width="220" height="120" fill="var(--track)" /><text x="298" y="436" font-weight="500" class="sm">Product</text><text x="298" y="486" fill="var(--quiet)" class="sm">name</text><path d="M490 427H540" stroke="var(--text)" stroke-width="4" /><rect x="540" y="384" width="220" height="120" fill="var(--track)" /><text x="568" y="436" font-weight="500" class="sm">Category</text><text x="568" y="486" fill="var(--green-text)" class="sm">category</text>
```

<MultipleChoice id="MCQ-ISC-00121">

Polar Inc.'s data warehouse has a sales fact table joined directly to four dimension tables: date, customer, store, and product. The product dimension is a single table that repeats the category name and category manager on every product row. Which schema does the warehouse use, and what is its main advantage over the other common warehouse design, respectively?

- Snowflake schema; less redundant storage
  > Less redundancy is the snowflake schema's advantage, but Polar's product dimension is one denormalized table, so the design is a star schema. A snowflake schema would move the category into a table of its own.
- [o] Star schema; faster queries with fewer joins
  > Each dimension is a single table joined directly to the fact table, and repeating the category on each product row is denormalization. Fewer tables mean fewer joins, so queries run faster.
- Snowflake schema; faster queries with fewer joins
  > A snowflake schema normalizes dimensions into sub-tables, which adds joins and slows queries. Polar's dimensions are not normalized.
- Star schema; less redundant storage
  > The design is a star schema, but repeating the category on every product row adds redundancy rather than reducing it.

Both designs are built around a fact table of measurements and dimension tables that describe them. A star schema keeps each dimension in one denormalized table joined directly to the fact table, so queries need fewer joins and run faster, at the cost of some repeated data. A snowflake schema normalizes the dimensions into sub-tables, such as a separate category table, which reduces redundancy and storage but adds joins. Polar's product dimension repeats the category on every row, so the warehouse uses a star schema. The repetition is acceptable because a controlled ETL process loads the table and users do not edit it.

```drawing
id: FIG-ISC-00339
# The category sits on the product row
text: A star schema. Sales facts is in the middle, and the date, customer, store, and product tables around it are each joined to it directly. The product table holds the category too.
svg h=376 w=1560
<path d="M600 188L150 54" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M600 188L1050 54" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M600 188L150 322" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M600 188L1050 322" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M21 2H279A16 16 0 0 1 295 18V90A16 16 0 0 1 279 106H21A16 16 0 0 1 5 90V18A16 16 0 0 1 21 2Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="150" y="67" text-anchor="middle">Date</text>
<path d="M921 2H1179A16 16 0 0 1 1195 18V90A16 16 0 0 1 1179 106H921A16 16 0 0 1 905 90V18A16 16 0 0 1 921 2Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="1050" y="67" text-anchor="middle">Customer</text>
<path d="M21 270H279A16 16 0 0 1 295 286V358A16 16 0 0 1 279 374H21A16 16 0 0 1 5 358V286A16 16 0 0 1 21 270Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="150" y="335" text-anchor="middle">Store</text>
<path d="M921 270H1179A16 16 0 0 1 1195 286V358A16 16 0 0 1 1179 374H921A16 16 0 0 1 905 358V286A16 16 0 0 1 921 270Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="1050" y="314" text-anchor="middle" font-weight="500"><tspan x="1050">Product, with</tspan><tspan x="1050" dy="42">its category</tspan></text>
<path d="M455 136H745V240H455Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="600" y="201" text-anchor="middle" font-weight="500">Sales facts</text>
<text x="1230" y="174" class="ax">Every table is one</text>
<text x="1230" y="218" class="ax">join from the sales</text>
[phone]
svg h=410 w=760
<path d="M380 204L140 54" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M380 204L620 54" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M380 204L140 354" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M380 204L620 354" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M21 2H259A16 16 0 0 1 275 18V90A16 16 0 0 1 259 106H21A16 16 0 0 1 5 90V18A16 16 0 0 1 21 2Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="140" y="67" text-anchor="middle">Date</text>
<path d="M501 2H739A16 16 0 0 1 755 18V90A16 16 0 0 1 739 106H501A16 16 0 0 1 485 90V18A16 16 0 0 1 501 2Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="620" y="67" text-anchor="middle">Customer</text>
<path d="M21 302H259A16 16 0 0 1 275 318V390A16 16 0 0 1 259 406H21A16 16 0 0 1 5 390V318A16 16 0 0 1 21 302Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="140" y="367" text-anchor="middle">Store</text>
<path d="M501 302H739A16 16 0 0 1 755 318V390A16 16 0 0 1 739 406H501A16 16 0 0 1 485 390V318A16 16 0 0 1 501 302Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="620" y="346" text-anchor="middle" font-weight="500"><tspan x="620">Product, with</tspan><tspan x="620" dy="42">its category</tspan></text>
<path d="M245 152H515V256H245Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="380" y="217" text-anchor="middle" font-weight="500">Sales facts</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00122">

Polar Inc. is designing a star schema for sales analysis. Each sales line records the date, customer, product, and store, along with the quantity sold and the sale amount. Which of the following belongs in the fact table rather than in a dimension table?

- [o] The quantity sold on each sales line
  > Quantity is a measurement of the sale, the kind of number analysts total and average, so it sits in the fact table with the sale amount.
- The region where each customer is located
  > Region describes the customer, so it belongs in the customer dimension, reached by joining on customer_id.
- The category each product is assigned to
  > Category describes the product, so it belongs in the product dimension (or, in a snowflake schema, in a category table of its own).
- The fiscal quarter of each sale's date
  > The quarter describes the date, so it belongs in the date dimension, where each date row carries its year, quarter, and month.

A star schema puts measurements in a fact table and descriptions in dimension tables. The fact table holds one row per sales line, with the numbers to be summed (quantity and amount) and a foreign key to each dimension (date_id, customer_id, product_id, and store_id). The dimension tables hold the attributes used to group and filter those numbers, such as a customer's region, a product's category, and a date's quarter.

</MultipleChoice>

### Splitting a Sale into Facts and Dimensions {/* #splitting-a-sale-into-facts-and-dimensions */}

One question decides where a value belongs: would anyone ever add it up? If so, it is a measurement, and it goes in the fact table. If not, it describes the event, and it goes in a dimension.

**Example:** On March 14, Koala Inc., which sells bikes in 40 stores, sells 2 trail bikes to a customer named Juniper at its Denver store for \$1,200.

| Value | Would you add it up? | Table |
|---|---|---|
| Quantity, 2 | Yes | Sales (fact) |
| Amount, \$1,200 | Yes | Sales (fact) |
| March 14, first quarter | No | Date (dimension) |
| Juniper, in the West | No | Customer (dimension) |
| Trail bike, in the Bikes category | No | Product (dimension) |
| Denver | No | Store (dimension) |

The fact row holds the two numbers and one key for each dimension. Its customer key is 88, for example, and row 88 of the customer table says that the customer is Juniper, in the West region.

Every question is then answered the same way: choose the rows with the dimensions, and add up the facts. Suppose Koala wants its first-quarter sales in the West, and the fact table has these four sales, shown here with the region and the quarter that their keys lead to:

| Customer | Region | Quarter | Amount |
|---|---|---|---:|
| Juniper | West | 1 | \$1,200 |
| Fern | East | 1 | 90 |
| Reed | West | 1 | 600 |
| Reed | West | 2 | 30 |

Two sales are both in the West and in the first quarter, so the answer is \$1,200 + \$600 = **\$1,800**. In SQL, that is a join from the fact table to each dimension the question uses, a `WHERE` on the dimensions' columns, and a `SUM` of the amount.

### The Grain of a Fact Table {/* #the-grain-of-a-fact-table */}

Every fact table has a **grain**: the level of detail that one row represents. Polar Inc.'s sales fact table above has one row per sales line, the finest detail the sales system records. A fact table could instead hold one row per store per day, with each store's daily totals. The grain decides which questions the table can answer. A table can always be summed up to a coarser level (sales lines add up to daily store totals, and daily totals to monthly ones), but it can never be broken down below its grain. A row of daily store totals cannot say which customers bought or which products, because those details were summed away before loading, and the row has no customer or product key to join to a dimension.

<Picture name="coarse-and-fine-sieve" />

So when a data set comes from a warehouse, check its grain against the question. An analysis of sales by customer needs a fact table whose grain includes the customer. A fact table at too coarse a grain cannot answer the question at all, while one at a finer grain than needed is simply summed with `GROUP BY`.

**Example:** Kodiak Corp.'s sales data mart keeps one row per product per month, with the quantity and the sales amount. It can report sales by product or by product category, for any month, quarter, or year, but it cannot report sales by customer or by day. Those need the warehouse's sales line table, or a mart built at a finer grain.

```drawing
id: FIG-ISC-00033
# Months add up to a year but never split into days
text: One year at four levels of detail. Kodiak Corp.'s data mart keeps one row per product per month, so its 12 months add up to 4 quarters and to 1 year. Days are out of reach, because the daily detail was added up before loading.
svg h=470
<text x="0" y="56" font-weight="500">Year</text><rect x="280" y="0" width="1400" height="84" fill="var(--track)" /><text x="0" y="156" font-weight="500">Quarter</text><rect x="280" y="100" width="344" height="84" fill="var(--track)" /><rect x="632" y="100" width="344" height="84" fill="var(--track)" /><rect x="984" y="100" width="344" height="84" fill="var(--track)" /><rect x="1336" y="100" width="344" height="84" fill="var(--track)" /><text x="0" y="256" font-weight="500">Month</text><rect x="280" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="397.3" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="514.7" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="632" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="749.3" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="866.7" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="984" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="1101.3" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="1218.7" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="1336" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="1453.3" y="200" width="109.3" height="84" fill="var(--tint)" /><rect x="1570.7" y="200" width="109.3" height="84" fill="var(--tint)" /><text x="280" y="336" fill="var(--green-text)">Kodiak's table: one row per product per month</text><text x="0" y="438" font-weight="500">Day</text><text x="280" y="438" class="ax">Out of reach: added up before loading</text>
[phone]
svg h=524 w=760
<text x="0" y="56" font-weight="500" class="sm">Year</text><rect x="160" y="0" width="600" height="84" fill="var(--track)" /><text x="0" y="154" font-weight="500" class="sm">Quarter</text><rect x="160" y="98" width="145.5" height="84" fill="var(--track)" /><rect x="311.5" y="98" width="145.5" height="84" fill="var(--track)" /><rect x="463" y="98" width="145.5" height="84" fill="var(--track)" /><rect x="614.5" y="98" width="145.5" height="84" fill="var(--track)" /><text x="0" y="252" font-weight="500" class="sm">Month</text><rect x="160" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="210.5" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="261" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="311.5" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="362" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="412.5" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="463" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="513.5" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="564" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="614.5" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="665" y="196" width="44.5" height="84" fill="var(--tint)" /><rect x="715.5" y="196" width="44.5" height="84" fill="var(--tint)" /><text x="160" y="330" class="sm" fill="var(--green-text)"><tspan x="160">Kodiak's table: one row</tspan><tspan x="160" dy="42">per product per month</tspan></text><text x="0" y="450" font-weight="500" class="sm">Day</text><text x="160" y="450" class="ax sm"><tspan x="160">Out of reach: added up</tspan><tspan x="160" dy="42">before loading</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00123">

Panda Industries' finance data mart has a sales fact table with one row for each product for each month, holding the quantity sold and the sales amount. The fact table is joined to a product dimension, which includes each product's category and brand, and to a date dimension. Which of the following analyses can the mart support?

- Monthly sales by customer and product
  > The rows hold no customer, because sales were summed by product and month before loading. Customer detail would need a finer grain.
- [o] Quarterly sales by product category
  > Products roll up to categories through the product dimension, and months roll up to quarters through the date dimension, so this analysis only sums rows to a coarser level.
- Daily sales by product and brand
  > The rows hold monthly totals, so they cannot be broken down by day. A table can be summed above its grain but never split below it.
- Monthly sales by sales representative
  > No sales representative appears on the rows or in their dimensions. Sales were summed by product and month before loading.

The grain of a fact table, the level of detail each row represents, sets what it can answer. Panda's rows are one product for one month, so the mart can sum up to any coarser level its dimensions describe: products roll up to categories and brands, and months roll up to quarters and years. It cannot go finer: no row carries a customer, a sales representative, or a day, because those details were summed away before loading. Those analyses need a fact table at the grain of the individual sales line.

</MultipleChoice>

---

## The Data Life Cycle {/* #the-data-life-cycle */}

The blueprint defines the **data life cycle** as the span of the use of information, from creation, through active use and storage, to final disposition. Each stage needs its own controls:

| Stage | What Happens | Key Controls |
|---|---|---|
| **Creation or collection** | Data is generated internally or collected from outside sources | Input validation, authorization, data quality checks |
| **Storage** | Data is kept in databases, warehouses, or other repositories | Access controls, encryption, backup and recovery |
| **Active use** | Data is accessed, processed, analyzed, and shared | Access controls, processing integrity controls, audit trails, encryption in transit |
| **Archival** | Data no longer in active use but still required is moved to long-term storage | Retention policies, access controls, retrieval procedures |
| **Disposition** | Data no longer needed is destroyed | Secure deletion or destruction, documentation of destruction, adherence to retention schedules |

Someone has to decide what these controls are and see that they run. That is the job of **data governance**: the policies, roles, and standards that set how data is defined, classified, kept accurate, retained, and destroyed. Each important data set has a **data owner**, usually a business manager accountable for it (the controller for general ledger data, for example), who approves who may access it and how long it is kept. A **data steward** often looks after its definitions and quality day to day. When nobody owns a data set, its life-cycle controls tend to slip.

Disposition is the stage most often neglected. Deleting a file usually removes only the pointer to it, so the data can often be recovered until it is overwritten or the media is destroyed. The [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) chapter covers secure destruction methods.

```drawing
id: FIG-ISC-00034
# Deleting a file leaves its data on the disk
text: A disk drawn three times as a row of blocks. When a file is saved, a pointer leads to the three blocks that hold its data. When it is deleted, only the pointer is gone, and the data can often be recovered. Once the blocks are overwritten, the data is gone too.
svg h=430
<picture name="report" x="217" y="112" width="110" height="110" /><path d="M217 124V174M203 160L217 174L231 160" fill="none" stroke="var(--text)" stroke-width="4" /><rect x="0" y="190" width="54" height="90" fill="var(--track)" /><rect x="62" y="190" width="54" height="90" fill="var(--track)" /><rect x="124" y="190" width="54" height="90" fill="var(--tint)" /><rect x="186" y="190" width="54" height="90" fill="var(--tint)" /><rect x="248" y="190" width="54" height="90" fill="var(--tint)" /><rect x="310" y="190" width="54" height="90" fill="var(--track)" /><rect x="372" y="190" width="54" height="90" fill="var(--track)" /><rect x="434" y="190" width="54" height="90" fill="var(--track)" /><text x="0" y="356" font-weight="500">Saved</text><text x="0" y="404" class="ax">A pointer leads to the data</text>
<rect x="590" y="190" width="54" height="90" fill="var(--track)" /><rect x="652" y="190" width="54" height="90" fill="var(--track)" /><rect x="714" y="190" width="54" height="90" fill="var(--tint)" /><rect x="776" y="190" width="54" height="90" fill="var(--tint)" /><rect x="838" y="190" width="54" height="90" fill="var(--tint)" /><rect x="900" y="190" width="54" height="90" fill="var(--track)" /><rect x="962" y="190" width="54" height="90" fill="var(--track)" /><rect x="1024" y="190" width="54" height="90" fill="var(--track)" /><text x="590" y="356" font-weight="500">Deleted</text><text x="590" y="404" class="ax">Only the pointer is gone</text>
<rect x="1180" y="190" width="54" height="90" fill="var(--track)" /><rect x="1242" y="190" width="54" height="90" fill="var(--track)" /><rect x="1304" y="190" width="54" height="90" fill="var(--track)" /><rect x="1366" y="190" width="54" height="90" fill="var(--track)" /><rect x="1428" y="190" width="54" height="90" fill="var(--track)" /><rect x="1490" y="190" width="54" height="90" fill="var(--track)" /><rect x="1552" y="190" width="54" height="90" fill="var(--track)" /><rect x="1614" y="190" width="54" height="90" fill="var(--track)" /><text x="1180" y="356" font-weight="500">Overwritten</text><text x="1180" y="404" class="ax">Now the data is gone too</text>
[phone]
svg h=746 w=760
<picture name="report" x="332" y="102" width="104" height="104" /><path d="M332 108V146M320 134L332 146L344 134" fill="none" stroke="var(--text)" stroke-width="4" /><rect x="0" y="156" width="88" height="64" fill="var(--track)" /><rect x="96" y="156" width="88" height="64" fill="var(--track)" /><rect x="192" y="156" width="88" height="64" fill="var(--tint)" /><rect x="288" y="156" width="88" height="64" fill="var(--tint)" /><rect x="384" y="156" width="88" height="64" fill="var(--tint)" /><rect x="480" y="156" width="88" height="64" fill="var(--track)" /><rect x="576" y="156" width="88" height="64" fill="var(--track)" /><rect x="672" y="156" width="88" height="64" fill="var(--track)" /><text x="0" y="266" font-weight="500">Saved</text><text x="0" y="312" class="ax">A pointer leads to the data</text>
<rect x="0" y="366" width="88" height="64" fill="var(--track)" /><rect x="96" y="366" width="88" height="64" fill="var(--track)" /><rect x="192" y="366" width="88" height="64" fill="var(--tint)" /><rect x="288" y="366" width="88" height="64" fill="var(--tint)" /><rect x="384" y="366" width="88" height="64" fill="var(--tint)" /><rect x="480" y="366" width="88" height="64" fill="var(--track)" /><rect x="576" y="366" width="88" height="64" fill="var(--track)" /><rect x="672" y="366" width="88" height="64" fill="var(--track)" /><text x="0" y="476" font-weight="500">Deleted</text><text x="0" y="522" class="ax">Only the pointer is gone</text>
<rect x="0" y="566" width="88" height="64" fill="var(--track)" /><rect x="96" y="566" width="88" height="64" fill="var(--track)" /><rect x="192" y="566" width="88" height="64" fill="var(--track)" /><rect x="288" y="566" width="88" height="64" fill="var(--track)" /><rect x="384" y="566" width="88" height="64" fill="var(--track)" /><rect x="480" y="566" width="88" height="64" fill="var(--track)" /><rect x="576" y="566" width="88" height="64" fill="var(--track)" /><rect x="672" y="566" width="88" height="64" fill="var(--track)" /><text x="0" y="676" font-weight="500">Overwritten</text><text x="0" y="722" class="ax">Now the data is gone too</text>
```

<MultipleChoice id="MCQ-ISC-00124">

Grizzly Inc. is setting up data governance for its general ledger data. Under the new policy, one person will be accountable for that data set, including approving who may access it and how long it is kept. Who should fill this role?

- The data steward who maintains the field definitions and quality rules
  > A data steward looks after definitions and data quality day to day, but is not the person accountable for access and retention decisions.
- The database administrator who manages the ledger database
  > The database administrator runs the technology and carries out approved access changes, but the decision about who may see financial data belongs to the business.
- [o] The controller, as the data owner of the general ledger data
  > A data owner is the business manager accountable for a data set, who approves access to it and how long it is kept. For general ledger data, that is usually the controller.
- The internal auditor who tests the access and retention controls
  > Internal audit evaluates the controls independently. Owning the data would put the auditor in the position of auditing its own decisions.

Data governance sets the policies, roles, and standards for how data is defined, classified, kept accurate, retained, and destroyed. Each important data set has a data owner, usually a business manager, who is accountable for it and approves who may access it and how long it is kept; for general ledger data that is usually the controller. A data steward handles definitions and quality day to day, IT staff such as the database administrator carry out the owner's decisions, and internal audit evaluates the controls. When nobody owns a data set, its life-cycle controls tend to slip.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00125">

Bear Co. must keep its sales invoices for seven years to meet tax and legal requirements. Invoices more than two years old are no longer used in day-to-day work, so Bear moves them from its production database to lower-cost long-term storage. Which of the following controls matters most for these invoices at this stage of the data life cycle?

- [o] Retention rules and tested procedures to retrieve the invoices
  > Archived data must be kept as long as required and be retrievable when an auditor or tax authority asks for it, so retention rules and tested retrieval are the key controls.
- Input validation of each invoice's fields as the invoice is created
  > Input validation belongs to creation or collection. The archived invoices were validated when they were first recorded.
- Audit trails recording who changes invoice records during processing
  > Audit trails matter during active use, when records are processed and changed. Archived invoices should not be changing at all.
- Secure destruction of the invoices, with documentation of each step
  > Destruction belongs to disposition, which comes only after the seven-year retention period ends. Destroying the invoices now would break the legal requirement.

The data life cycle runs from creation through storage and active use to archival and disposition, and each stage has its own controls. Archival covers data no longer in active use but still required, so its key controls are retention policies that keep the data for the required period, access controls, and retrieval procedures tested so that the data can actually be produced when needed. Secure deletion comes later, at disposition, once the retention period ends.

</MultipleChoice>

### Archives, Backups, and Legal Holds {/* #archives-backups-and-legal-holds */}

<Picture name="disaster-hot-site" />

Two life-cycle ideas are easy to confuse with their neighbors. The first is the difference between an archive and a backup. A **backup** is a copy of current data, kept so that systems can be restored after data is lost or corrupted. Backups are kept for a short time and then overwritten or expired on a rotation, so they are not a way to keep records for years, and restoring one to find a single old record is slow and uncertain. An **archive** holds the records themselves, moved out of active use into long-term storage for their retention period, indexed so that they can be found and retrieved, and protected from change. A company whose only copies of old records are rotating backups has no archive, however many backups it keeps.

The second is the **legal hold**. A retention schedule says when each class of data is destroyed, but when litigation, a government investigation, or an audit is pending or reasonably anticipated, the company must preserve the relevant data whatever the schedule says. The legal function issues a hold notice that names the data and the people who hold it, and scheduled deletion of that data is suspended until the hold is released. Destroying data under a hold can bring court sanctions for destroying evidence, even if the destruction followed the normal schedule.

**Example:** Bear Co.'s schedule destroys purchasing records seven years after a contract ends. A vendor sues Bear over a contract that ended six years ago, so the general counsel places that vendor's records on hold, and they are kept until the case ends, even though the schedule would have destroyed them next year.

<MultipleChoice id="MCQ-ISC-00126">

Grizzly Inc. must keep journal entry detail for seven years but purges it from its ledger database two years after each year ends. Its only other copies, in nightly backups, are overwritten after 90 days. In Year 6, its auditor requests the Year 2 detail. Which of the following best describes Grizzly's position?

- The Year 2 detail can still be restored from the latest backup
  > The latest backup copies the database as it is now, after the Year 2 detail was purged. Every backup that held it was overwritten long ago.
- Grizzly complies, because a backup is one form of archive
  > A backup is a short-term copy for restoring systems, kept on a rotation. An archive keeps the records themselves for their retention period.
- Grizzly complies, provided its backups are all encrypted
  > Encryption protects the confidentiality of the backups. It does not keep data that the rotation has overwritten.
- [o] The detail is lost, because backups are not an archive
  > The Year 2 detail left the database when it was purged, and the last backup holding it was overwritten 90 days later, years before the seven-year requirement ends.

A backup is a copy of current data for restoring systems after a loss, kept on a short rotation; an archive keeps the records themselves in long-term storage for their retention period, indexed for retrieval and protected from change. Grizzly purged the Year 2 detail from its database at the end of Year 4, and the last backup that held it was overwritten 90 days later, so the detail no longer exists, though the seven-year requirement runs to the end of Year 9. Grizzly needed an archive: before purging, move the detail to long-term storage, keep it for seven years, and test that it can be retrieved.

```drawing
id: FIG-ISC-00340
# The request comes after the last copy is gone
text: A timeline. End of Year 2. End of Year 4: Purged from the ledger. In Year 6: Auditor asks. End of Year 9: Seven years up. A period: In the ledger or a backup. A period: Gone, and still required.
timeline 2..9
- 2 w=300 End of Year 2
- 4 w=330 End of Year 4 ;; Purged from the ledger
- 5.5 w=300 In Year 6 ;; Auditor asks
- 9 w=300 End of Year 9 ;; Seven years up
- span green 2..4.25 In the ledger or a backup
- span gray 4.25..9 __=yellow Gone__, and still required
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00127">

Under Polar Inc.'s retention schedule, a monthly job destroys contracts seven years after they expire. In March, a former customer sues over a contract that expired six years and eleven months earlier, and the general counsel puts it on legal hold. What should happen to the contract in April?

- [o] It is kept until the legal hold is released
  > A legal hold suspends scheduled destruction of the data it covers. The monthly job must skip the contract until the general counsel releases the hold.
- It is deleted in April, as the retention schedule requires
  > The schedule governs routine destruction, but a legal hold overrides it for the data it covers while the lawsuit is pending.
- It is deleted in April unless a court orders it kept
  > The duty to preserve arises once litigation is pending or reasonably anticipated, and the hold puts it into effect. No court order is needed.
- It is kept for seven more years under a new retention period
  > A hold suspends destruction only while it lasts. It does not start a new retention period.

A retention schedule sets when each class of data is destroyed, but a legal hold overrides it for the data it covers. Once litigation is pending or reasonably anticipated, the company must preserve the relevant records, so the general counsel's hold suspends the scheduled deletion of the customer's contract, and the monthly deletion job must skip it, until the hold is released. Deleting the contract on schedule could bring sanctions for destroying evidence. The hold does not start a new retention period: once it is released, the normal schedule applies again, and the contract, by then past its destruction date, can be destroyed.

```drawing
id: FIG-ISC-00341
# The hold outlasts the destruction date
text: A timeline. March: Legal hold. April: Scheduled destruction. Hold released: Now it can go. A period: Kept as long as the hold lasts.
timeline 0..4.4
- 0 w=260 March ;; Legal hold
- 1 w=330 April ;; Scheduled destruction
- 4 w=330 Hold released ;; Now it can go
- span green 0..4 __Kept as long as the hold lasts__
```

</MultipleChoice>

---

## Relational Database Structure {/* #relational-database-structure */}

<Picture name="sql-table-join" />

A **relational database** stores data in **tables** of records (rows) and fields (columns), linked through **primary and foreign keys**. The blueprint asks you to examine a database's structure to see whether it applies data integrity rules (entity, referential, and domain integrity, enforced by constraints), uses a data dictionary that agrees with the schema and the data, and normalizes its data so that each fact is stored in one place. [Relational Databases](./relational-databases.md) teaches the integrity rules and the data dictionary on a sample Bear Co. database, and [Normalization and Database Review](./normalization-and-database-review.md) teaches normalization, then works through the examination of a purchasing database with six planted problems.

<MultipleChoice id="MCQ-ISC-00128">

An auditor examining Bear Co.'s sales database finds two different invoices, for different customers and amounts, both numbered 5003 in the Invoices table, where InvoiceID is meant to identify each invoice. Which of the following does this finding show the database is not applying?

- [o] Entity integrity
  > Entity integrity requires every record to have a primary key value that is unique and never NULL. Two invoices sharing 5003 show that the key is not enforced.
- Referential integrity
  > Referential integrity requires each foreign key, such as an invoice's CustomerID, to match an existing parent record. Nothing suggests either invoice points to a missing customer; the problem is the invoices' own number.
- Domain integrity
  > Domain integrity keeps each value within its field's type, format, and allowed range. 5003 is a valid invoice number; the problem is that it appears twice.
- Normalization to third normal form
  > Normalization stores each fact in one place by putting fields in the right tables. A duplicated key is a failure of the key itself, whatever the table's design.

The blueprint asks whether a database applies three integrity rules, enforced by constraints. Entity integrity: every table has a primary key whose values are unique and never NULL. Referential integrity: every foreign key value matches a record in the parent table. Domain integrity: every value fits its field's type, format, and allowed values. Two invoices numbered 5003 break entity integrity, so a payment applied to invoice 5003 could clear the wrong one. Once one invoice is renumbered, declaring InvoiceID the primary key keeps it from happening again.

</MultipleChoice>

---

## Structured Query Language (SQL) {/* #structured-query-language-sql */}

**Structured Query Language (SQL)** is the standard language for working with relational databases, and the usual way data is extracted from them. A query names the columns to return (`SELECT`), the tables to read (`FROM`, with `JOIN` to combine tables), the rows to keep (`WHERE`), how to group and total them (`GROUP BY` and `HAVING`, with aggregate functions such as `SUM` and `COUNT`), and how to sort the result (`ORDER BY`). String functions such as `UPPER` and `TRIM` clean text so values can be compared.

<Picture name="wrong-net-for-fish" />

The blueprint asks you to examine a standard query and decide whether the data it retrieves is **relevant and complete**. That task has enough traps (inner joins that silently drop unmatched rows, `WHERE` conditions that skip missing values, date ranges that lose the last day of the period) that it has two chapters of its own. [SQL Queries](./sql-queries.md) starts from the beginning, for readers who have never seen a query, and [SQL Joins and Query Review](./sql-joins-and-query-review.md) goes on to queries that read more than one table. Both work through a sample database, with queries you can run.

<MultipleChoice id="MCQ-ISC-00129">

Kodiak Corp.'s Payments table has one row per payment, with VendorID, PaymentDate, and Amount. An auditor's query keeps the Year 2 payments, groups them by VendorID, and totals Amount. In which of the following clauses should the condition that a vendor's total exceed \$100,000 appear?

- `WHERE`
  > `WHERE` filters individual rows before they are grouped, so it can test only single payments. `WHERE Amount > 100000` would keep payments over \$100,000, not vendors whose payments total that much.
- `GROUP BY`
  > `GROUP BY` forms the groups, one per vendor. It names the field to group on and filters nothing.
- [o] `HAVING`
  > `HAVING` filters groups after they are totaled, so `HAVING SUM(Amount) > 100000` keeps only the vendors whose payments total more than \$100,000.
- `ORDER BY`
  > `ORDER BY` sorts the result. Sorting by total would put the largest vendors first but would still list every vendor.

A query names the columns to return (`SELECT`), the tables to read (`FROM`), the rows to keep (`WHERE`), how to group and total them (`GROUP BY` and `HAVING`), and how to sort the result (`ORDER BY`). Here `WHERE` keeps the Year 2 payments, `GROUP BY VendorID` forms one group per vendor, and `HAVING SUM(Amount) > 100000` keeps the groups whose total exceeds \$100,000. The rule of thumb: `WHERE` filters rows, and `HAVING` filters totals.

```drawing
id: FIG-ISC-00342
# The total exists only after the rows are grouped
text: Four steps. WHERE keeps the Year 2 payments out of all payments. GROUP BY makes a total for each vendor. HAVING keeps the totals over $100,000.
svg h=132 w=1600
<path d="M21 14H239A16 16 0 0 1 255 30V110A16 16 0 0 1 239 126H21A16 16 0 0 1 5 110V30A16 16 0 0 1 21 14Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="130" y="83" text-anchor="middle">All payments</text>
<path d="M467 14H685A16 16 0 0 1 701 30V110A16 16 0 0 1 685 126H467A16 16 0 0 1 451 110V30A16 16 0 0 1 467 14Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="576" y="62" text-anchor="middle"><tspan x="576">Year 2</tspan><tspan x="576" dy="42">payments</tspan></text>
<path d="M267 70L437 70" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M424.6 61.5L437 70L424.6 78.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="353" y="46" text-anchor="middle">`WHERE`</text>
<path d="M913 14H1131A16 16 0 0 1 1147 30V110A16 16 0 0 1 1131 126H913A16 16 0 0 1 897 110V30A16 16 0 0 1 913 14Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1022" y="62" text-anchor="middle"><tspan x="1022">A total for</tspan><tspan x="1022" dy="42">each vendor</tspan></text>
<path d="M713 70L883 70" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M870.6 61.5L883 70L870.6 78.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="799" y="46" text-anchor="middle">`GROUP BY`</text>
<path d="M1359 14H1577A16 16 0 0 1 1593 30V110A16 16 0 0 1 1577 126H1359A16 16 0 0 1 1343 110V30A16 16 0 0 1 1359 14Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1468" y="62" text-anchor="middle" font-weight="500"><tspan x="1468">Totals over</tspan><tspan x="1468" dy="42">$100,000</tspan></text>
<path d="M1159 70L1329 70" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1316.6 61.5L1329 70L1316.6 78.5" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="1245" y="46" text-anchor="middle" font-weight="500">`HAVING`</text>
[phone]
svg h=642 w=760
<path d="M21 2H339A16 16 0 0 1 355 18V86A16 16 0 0 1 339 102H21A16 16 0 0 1 5 86V18A16 16 0 0 1 21 2Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="180" y="65" text-anchor="middle">All payments</text>
<path d="M21 180H339A16 16 0 0 1 355 196V264A16 16 0 0 1 339 280H21A16 16 0 0 1 5 264V196A16 16 0 0 1 21 180Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="180" y="243" text-anchor="middle">Year 2 payments</text>
<path d="M180 110L180 170" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M188.5 157.6L180 170L171.5 157.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="214" y="154">`WHERE`</text>
<path d="M21 358H339A16 16 0 0 1 355 374V442A16 16 0 0 1 339 458H21A16 16 0 0 1 5 442V374A16 16 0 0 1 21 358Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="180" y="400" text-anchor="middle"><tspan x="180">A total for</tspan><tspan x="180" dy="42">each vendor</tspan></text>
<path d="M180 288L180 348" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M188.5 335.6L180 348L171.5 335.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="214" y="332">`GROUP BY`</text>
<path d="M21 536H339A16 16 0 0 1 355 552V620A16 16 0 0 1 339 636H21A16 16 0 0 1 5 620V552A16 16 0 0 1 21 536Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="180" y="578" text-anchor="middle" font-weight="500"><tspan x="180">Totals over</tspan><tspan x="180" dy="42">$100,000</tspan></text>
<path d="M180 466L180 526" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M188.5 513.6L180 526L171.5 513.6" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="214" y="510" font-weight="500">`HAVING`</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00130">

Bear Co.'s Customers table has a Region field, which is NULL for 40 customers whose region was never recorded. To list every customer outside the East region, an analyst writes `SELECT * FROM Customers WHERE Region <> 'East'`. What happens to the 40 customers with no region?

- The query fails, because Region contains NULL values
  > NULLs in a field do not cause an error. The query runs and leaves those rows out without warning, which is why the trap is easy to miss.
- They are left out, because NULL is treated as 'East'
  > The rows are left out, but not because NULL equals anything. NULL is not 'East' and is not known to differ from it.
- They are listed, because NULL differs from 'East'
  > This treats NULL as an ordinary value. A comparison with NULL is neither true nor false but unknown, and `WHERE` keeps only rows whose condition is true.
- [o] They are left out, as the comparison is unknown
  > Comparing NULL with 'East' gives unknown, not true, so `WHERE` discards the 40 rows. Adding `OR Region IS NULL` would bring them back.

NULL marks a missing or unknown value. Any comparison with NULL, including `<>`, is neither true nor false but unknown, and `WHERE` keeps only the rows whose condition is true, so the 40 customers drop out of a list meant to cover everyone outside the East. The result looks complete and is not. This is one of the traps the blueprint's relevance and completeness task targets: whenever a filtered field can be empty, ask what the query does with the empty rows, and test for them with `IS NULL`.

```drawing
id: FIG-ISC-00343
# Unknown is not the same as true
text: A table. West, Region <> 'East': True; In the list?: Yes. East, Region <> 'East': False; In the list?: No. NULL, 40 customers, Region <> 'East': Unknown; In the list?: No.
table Region | `Region <> 'East'` | In the list?
- West | True | Yes
- East | False | No
- `NULL`, 40 customers | __Unknown__ | __No__
[phone]
table Region | Not East? | Listed?
- West | True | Yes
- East | False | No
- `NULL` | __Unknown__ | __No__
```

</MultipleChoice>

---

## Data Integration {/* #data-integration */}

**Data integration** combines data from different sources into one consistent view for analysis and decisions. The blueprint asks you to integrate data from different sources to support financial and operational analysis. The work is mostly about resolving differences:

| Challenge | Description |
|---|---|
| **Format differences** | The same data stored differently, such as dates as MM/DD/YYYY in one system and YYYY-MM-DD in another, or amounts in different currencies |
| **Duplicate records** | The same customer or vendor in several systems under different IDs or name spellings |
| **Data quality** | Missing values, errors, and out-of-date records |
| **Timing** | Sources updated on different schedules, so their figures do not agree at a given moment |
| **Meaning** | The same term defined differently, such as "revenue" in the sales system versus the general ledger |

<Picture name="puzzles" />

Integration can be done by **ETL** into a central repository (the most common approach), by **data virtualization** (leaving the data in place and presenting a combined view), by **API integration** (systems exchanging data in real time), or by **manual consolidation** in spreadsheets, which carries the highest risk of error. Whatever the method, reconcile the integrated result back to the sources, for example by comparing record counts and control totals.

**Example:** **Panda Industries** wants 2025 gross margin by customer. Its online store system holds \$3,000,000 of 2025 sales and its ERP system holds \$7,000,000 of wholesale sales, for \$10,000,000 in total, which agrees with revenue in the general ledger. The store has 640 customers and the ERP system has 360, but 40 of them buy through both, so the 1,000 customer records are only 960 customers. The two systems also use different customer IDs and date formats. The analyst takes these steps:

1. **Match the formats.** Convert the store's dates to the ERP format.
2. **Match the customers.** Build a mapping table that links each store customer ID to its ERP customer number, so that each of the 40 shared customers appears once.
3. **Combine the sales.** Stack the two lists with `UNION ALL`. Plain `UNION` would drop one of two sales that look the same (see [Stacking Results with UNION](./sql-joins-and-query-review.md#stacking-results-with-union)).
4. **Check the total.** The combined data must still come to \$10,000,000. Suppose that it comes to \$9,800,000. The missing \$200,000 has to be found before anyone uses the data.
5. **Add the costs.** Bring in product costs from the ERP system, and compute each customer's margin.

```drawing
id: FIG-ISC-00035
# Find the missing $200,000 before using the margins
text: Panda Industries' 2025 sales, twice. In the general ledger they are $10,000,000: $3,000,000 from the online store and $7,000,000 from wholesale. A combined data set of $9,800,000 is $200,000 short, perhaps because an inner join dropped customers left out of the mapping table.
stack max=10000000 General ledger: $10,000,000
- dark 3000000 $3,000,000 ;; Online store
- gray 7000000 $7,000,000 ;; Wholesale
stack max=10000000 A combined data set that falls short
- gray 9800000 $9,800,000 ;; Customers matched
- green 200000 $200,000 ;; Dropped by the join?
```

The mapping table is the first place to look. If the sales were matched to it with an inner join, every store customer with no row in it was dropped, with no warning. A [left join](./sql-joins-and-query-review.md#left-joins-and-finding-unmatched-records) with a test for NULL lists those customers and their sales:

```sql
SELECT s.StoreID, SUM(s.Amount) AS Sales
FROM StoreSales AS s
LEFT JOIN CustomerMap AS m ON s.StoreID = m.StoreID
WHERE m.StoreID IS NULL
GROUP BY s.StoreID
```

| StoreID | Sales |
|---|---:|
| S-2637 | 72000 |
| S-2638 | 55000 |
| S-2639 | 41000 |
| S-2640 | 32000 |

The four customers' sales come to \$200,000, which is the whole difference. They signed up after the mapping table was built. Once they have rows in it, the combined total agrees with the ledger, and the margins can be used. They show what neither system could show alone. Cedar Cafe bought \$90,000 wholesale and \$60,000 online, so it is one customer with \$150,000 of sales. Those goods cost Panda \$105,000, which leaves a gross margin of \$45,000, or 30%.

<MultipleChoice id="MCQ-ISC-00131">

After closing Year 2, Bear Co. combines online store and ERP sales using inner joins and a table that maps a store customer ID to an ERP customer number. The result totals \$7,850,000, but the general ledger shows \$8,000,000. Which of the following is the most likely cause of the difference?

- Customer names are spelled differently in the two systems
  > The data is linked through customer IDs and the mapping table, not through names. Spelling differences can create duplicate customer records, but they do not remove sales from the total.
- Sales to customers who buy through both channels were included twice in the data
  > Counting sales twice would make the combined total larger than the ledger's \$8,000,000, not smaller.
- The two systems update their data on different schedules
  > Timing differences matter when data is pulled during a period, but both extracts were taken after Year 2 was closed.
- [o] The inner join dropped store customers missing from the mapping table
  > An inner join keeps only rows with a match in both tables, so sales to any store customer missing from the mapping table fall out without warning, reducing the total.

Integrating data means resolving differences in format, duplicates, quality, timing, and meaning, and then reconciling the result to the sources. A combined total \$150,000 below the ledger means sales were lost, and the usual cause is an inner join through an incomplete mapping table. The analyst should list the store customers with no match (a left join from the store data to the mapping table, keeping the rows with no ERP customer number), add them to the mapping table, and rerun the integration until the total agrees with the ledger's \$8,000,000.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00132">

After closing Year 2, Panda Industries combines online store orders, which include 6% sales tax, with ERP sales, which are net of tax. The combined data totals \$5,240,000, but ledger revenue is \$5,000,000: \$4,000,000 online and \$1,000,000 wholesale. Which integration challenge most likely explains the difference?

- Duplicate records, from customers who buy in both channels
  > Customers in both systems can appear twice under different IDs, but that duplicates customer records, not sales amounts. Each sale is recorded once.
- Format differences, from dates stored differently in each system
  > Date formats must be converted before the data is combined, but a format difference does not add \$240,000 to the sales amounts.
- [o] Meaning, from an order total that differs from revenue
  > The store's order total includes sales tax, which Panda collects for the taxing authority and owes as a liability; it is not revenue. Tax of 6% on \$4,000,000 is \$240,000, exactly the difference.
- Timing, from systems that are updated on different schedules
  > Timing differences arise when sources are pulled during a period. Both extracts were taken after Year 2 was closed.

Integrating data means resolving differences in format, duplicates, quality, timing, and meaning, and then reconciling the result to the sources. The combined total exceeds the ledger by \$240,000, and 6% sales tax on \$4,000,000 of online revenue is \$240,000, so the store's order totals add up to \$4,240,000. The same idea, a sale's amount, means different things in the two systems: the store records what the customer paid, while the ledger records revenue net of tax. The analyst should use the store's net sales amount, or remove the tax, and confirm that the combined total agrees with the ledger's \$5,000,000.

```drawing
id: FIG-ISC-00344
# The extra $240,000 is sales tax
text: Bars to compare. Ledger revenue: $5,000,000: $4,000,000 (online) and $1,000,000 (wholesale). Combined data: $5,240,000: $4,000,000 (online), $1,000,000 (wholesale) and $240,000 (6% tax).
stack max=5240000 Ledger revenue: $5,000,000
- dark 4000000 $4,000,000 ;; Online
- gray 1000000 $1,000,000 ;; Wholesale
stack max=5240000 Combined data: $5,240,000
- dark 4000000 $4,000,000 ;; Online
- gray 1000000 $1,000,000 ;; Wholesale
- green 240000 $240,000 ;; 6% tax
```

</MultipleChoice>

### Data Quality Dimensions {/* #data-quality-dimensions */}

"Data quality" covers several distinct properties, and naming the right one points to the right fix. Six dimensions are widely used:

| Dimension | Question it asks | Example of a failure |
|---|---|---|
| **Accuracy** | Does the value match the real world? | A credit limit recorded as \$50,000 when \$5,000 was approved |
| **Completeness** | Are all required records and values present? | 300 of 2,000 vendor records have no tax ID |
| **Consistency** | Does the same data agree across systems and records? | A customer is active in the CRM system but closed in the ERP system |
| **Timeliness** | Is the data current enough for its use? | Inventory counts updated weekly but used for daily reordering |
| **Validity** | Does the value fit its required format, type, and range? | A ZIP code of "ABCDE," or a ship date of February 30 |
| **Uniqueness** | Is each real-world item recorded only once? | One vendor set up twice under two vendor numbers |

Two pairs are easy to confuse. Validity is not accuracy: a value can pass every format and range rule and still be wrong, like a credit limit keyed as \$50,000 instead of \$5,000, so input validation alone cannot ensure accuracy, which needs a comparison with a source document or another independent check. Consistency is not accuracy either: two systems can agree with each other and both be wrong.

Integration tends to expose these problems, because combining sources puts their differences side by side. Profiling each source before combining it, by counting blank fields, duplicate records, and values that break format rules, shows which dimensions need work before the combined data is used.

<MultipleChoice id="MCQ-ISC-00133">

Bear Co.'s ERP system checks every customer credit limit as it is entered: the limit must be a whole-dollar amount from \$1,000 to \$100,000. The credit manager approves a limit of \$8,000 for a new customer, and a clerk keys it as \$80,000, which the system accepts. Which data quality dimension has failed?

- [o] Accuracy
  > \$80,000 does not match the \$8,000 the credit manager approved, so the value does not match the real world, even though it passed the system's check.
- Completeness
  > The credit limit is present, so nothing is missing. The problem is that the value recorded is wrong.
- Uniqueness
  > Uniqueness concerns an item recorded more than once. The customer and its limit are recorded once.
- Validity
  > \$80,000 is a whole-dollar amount within the allowed range, so it is valid. That is why the system's check accepted it.

Validity asks whether a value fits its required format, type, and range; accuracy asks whether it matches the real world. \$80,000 is a whole-dollar amount from \$1,000 to \$100,000, so it is valid and the input check accepts it, but it does not match the \$8,000 the credit manager approved, so it is inaccurate. Input validation cannot catch an error like this. Accuracy needs a comparison with the source, such as a review of new and changed credit limits against the approved credit applications by someone other than the clerk.

```drawing
id: FIG-ISC-00345
# Both amounts pass the check, and only one is right
text: A timeline. $8,000: Approved. $80,000: Keyed. A period: Accepted as valid: $1,000 to $100,000.
timeline 0..100000
- 8000 w=300 $8,000 ;; Approved
- 80000 w=300 __=yellow $80,000__ ;; Keyed
- span green 1000..100000 Accepted as valid: $1,000 to $100,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00134">

An analyst finds that 85 customers marked "active" in Panda Industries' CRM system are marked "closed" in its ERP system. Each has a valid customer number and appears only once in each system. Which data quality dimension does this concern, and what should the analyst do, respectively?

- Completeness; fill in the missing statuses from the ERP
  > Every one of the 85 customers has a status in both systems, so nothing is missing. The statuses disagree.
- [o] Consistency; resolve which system's status is right
  > The same customers carry different statuses in the two systems, which is a consistency failure. The analyst must find out which status is right before using either.
- Uniqueness; merge the customer records held twice
  > None of the 85 customers appears more than once in either system, so there are no duplicates to merge.
- Validity; reject the status codes that break format rules
  > "Active" and "closed" are both allowed values, so neither breaks a format rule. The values are valid but disagree.

Consistency asks whether the same data agrees across systems and records. A customer that is active in one system and closed in the other fails consistency, whatever its format and however many times it appears. Every status is present (completeness), each customer appears once (uniqueness), and the values are allowed ones (validity). The fix is to find out which status is right, usually from the system that owns customer status, correct the other, and fix the interface or process that let them drift apart. Agreement alone would not prove accuracy, since both systems could be wrong.

</MultipleChoice>

---

## Business Process Models {/* #business-process-models */}

<Picture name="conveyor" />

A **business process model** is a diagram of the steps, decisions, documents, data, and people in a process. The blueprint names three notations: flowcharts, which show the sequence of steps and decisions; data flow diagrams (DFDs), which show how data moves among sources, processes, and data stores; and diagrams in Business Process Model and Notation (BPMN), which show the work of each role in its own lane. It asks you to investigate a model for improvements, such as redundant or re-keyed steps, missing controls, bottlenecks, and duties that should be separated. [Business Process Models](./business-process-models.md) explains each notation and gives a checklist for reading a model, and [Reconciling and Improving Processes](./reconciling-and-improving-processes.md) works a purchase-to-pay case from the documented process through a walkthrough to an improved design.

<MultipleChoice id="MCQ-ISC-00135">

Panda Industries' flowchart of purchasing shows requisitions from all 12 departments flowing to one purchasing manager, who approves each one before a buyer may issue a purchase order. Requisitions now wait an average of six days for approval, and urgent orders are often placed by phone outside the system. Which of the following improvements best addresses the problem the model shows?

- Add a controller's approval of every requisition as well
  > A second approval adds a second queue. The model shows too much waiting at one step, not too little control.
- [o] Approve small, in-budget requisitions by rule in the system
  > Many flows converging on one person is a bottleneck. Routing work by rules, with small requisitions within budget approved by the system, shortens the queue and leaves the manager the larger ones.
- Let the buyers approve the requisitions they will order
  > Buyer approval would end the wait, but it would combine authorizing a purchase with placing it, a segregation of duties conflict.
- Have the buyers log each requisition in a tracking spreadsheet
  > A spreadsheet log repeats data already in the system and adds work. It tracks the queue without shortening it.

Investigating a model means asking of each step whether it adds value, whether it is controlled, and whether it could be done faster, cheaper, or with less risk. Twelve departments' requisitions converging on one approver is a bottleneck, and the phone orders show its cost: work escapes the system and its controls. The typical improvements are to add capacity, automate, or route work by rules. Approving small requisitions within budget by rule, perhaps with a delegate for the manager, relieves the bottleneck while keeping the manager's approval where it matters.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Data extraction | Manual export, queries, APIs, and ETL, run as full or incremental extractions; ETL transforms and validates data before loading it; agree an extract's counts and control totals to the source before relying on it |
| Storage types | Warehouses hold structured, integrated data; lakes hold raw data; marts are departmental subsets |
| Schemas | Star schemas are denormalized and fast; snowflake schemas are normalized and use less storage |
| Data life cycle | Creation, storage, use, archival, and disposition, each with its own controls, set through data governance and assigned to data owners |
| Relational databases | Entity, referential, and domain integrity; a data dictionary; normalization to 3NF; see [Relational Databases](./relational-databases.md) and [Normalization and Database Review](./normalization-and-database-review.md) |
| SQL | Read queries for relevance and completeness; see [SQL Queries](./sql-queries.md) and [SQL Joins and Query Review](./sql-joins-and-query-review.md) |
| Data integration | Resolve format, duplicate, quality, timing, and meaning differences, then reconcile to sources |
| Business process models | Flowcharts, DFDs, and BPMN diagrams; look for redundancy, missing controls, and bottlenecks; see [Business Process Models](./business-process-models.md) and [Reconciling and Improving Processes](./reconciling-and-improving-processes.md) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00014 */} **Bear Co.** loads its data warehouse nightly from its ERP system through an ETL process. The finance team finds the same customer listed twice under slightly different names ("Bear Co." and "Bear Company"). At which ETL step should this be fixed?

2. {/* #PRB-ISC-00015 */} **Polar Inc.** extracts journal entries from its ERP system each night, pulling only the entries whose LastModified timestamp is later than the previous run. A batch of corrections was made by a script that did not update LastModified. What happens to those corrections, and what check would catch the problem?

3. {/* #PRB-ISC-00016 */} **Bear Co.** is considering a data lake alongside its data warehouse. What is the main difference between the two, and when is each more appropriate?

:::tip[Answers]

1. The **Transform** step. Transformation is where data is cleaned, standardized, and deduplicated, including matching records that refer to the same customer under different spellings.

2. The incremental extraction **misses the corrections**, because it recognizes changed records only by their timestamp, so the warehouse keeps the uncorrected entries. A periodic **full extraction**, or a comparison of record counts and control totals (such as total debits and credits by period) between the source and the extracted data, would reveal the difference. Change data capture, which reads the database's own log of changes, would have picked the corrections up.

3. A **data warehouse** holds structured data that has been cleaned and integrated before loading, which suits consistent, reliable financial reporting. A **data lake** holds raw data of any type in its native format and imposes structure only when the data is read, which suits storing large, varied data for exploratory analysis or machine learning.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00136">

Polar Inc. uses a cloud expense management application run by its vendor. The vendor does not let customers reach the application's database directly, but it publishes an interface through which a customer's programs can request records. Polar wants each day's expense transactions loaded into its data warehouse automatically every night, with no one logging in. Which of the following extraction methods fits?

- Query-based extraction, with SQL run against the database
  > A query needs direct access to the database, which the vendor does not allow.
- Change data capture, reading the database's change log
  > Change data capture reads the database's own log of changes, which also needs direct access to the database.
- Manual export through the application's reports
  > An export through the application's own features works, but someone must log in and run it each time, which Polar wants to avoid.
- [o] API-based extraction through the vendor's interface
  > An application programming interface lets Polar's programs request the records the vendor makes available, so a scheduled job can pull each day's transactions with no one logging in.

Extraction methods differ in how they reach the data. Query-based extraction and change data capture both need access to the database itself, which the vendor does not allow. A manual export works through the application but needs a person every time. An API lets Polar's programs request the records through the interface the vendor publishes, so a scheduled job can pull each day's transactions into the warehouse unattended, often as the extract step of an ETL process. Polar should still agree each extract's record count and totals to figures produced by the application.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00137">

Panda Industries' finance team proposes to prepare its monthly revenue report directly from the company's data lake, where raw sales files from three systems are stored in their original formats as they arrive. What is the main concern with this proposal?

- [o] The data has not been cleaned or reconciled before use
  > A lake stores raw data and applies structure only when it is read, so nothing has standardized, deduplicated, or reconciled the three systems' files to the ledger.
- The lake cannot store structured data such as sales files
  > A lake holds structured, semi-structured, and unstructured data. The sales files can be stored there.
- The lake's data is too summarized to show individual sales
  > A lake keeps data in its raw form, at full detail. Too much summarization is not the problem.
- Reports cannot be run against data held in a data lake
  > Data in a lake can be queried and reported on. The concern is whether the results are reliable.

A data lake stores raw data in its native format and applies structure only when someone reads it. That suits exploration, but it means nothing has cleaned, standardized, deduplicated, or reconciled the three systems' sales files before use, so a revenue report built straight from them may double-count sales, mix formats, or disagree with the general ledger. Reliable financial reporting belongs on a warehouse, or a finance mart loaded from it, where structure and validation are applied before loading.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00138">

In Polar Inc.'s snowflake schema, each row of the sales fact table holds an amount and a product_id, date_id, customer_id, and store_id. The product dimension's category_id links to a separate table of category names. How many joins does a query need to total sales by category name?

- 1 join
  > One join, from the fact table to the product table, is what a star schema would need, with the category name repeated on each product row. In this snowflake schema the name is one table further away.
- [o] 2 joins
  > The query joins the fact table to the product table on product_id, then the product table to the category table on category_id, and groups by category name.
- 3 joins
  > This counts the tables, three, rather than the joins between them. Linking three tables in a chain takes two joins.
- 5 joins
  > This joins every dimension and the category table. The date, customer, and store dimensions play no part in totaling sales by category.

A snowflake schema normalizes dimensions into sub-tables, so the category name is not on the product row; it sits in a category table reached through category_id. To total sales by category name, the query joins the fact table to the product table on product_id and the product table to the category table on category_id, two joins, then groups by category name and sums the amount. A star schema would need only one join, which is why star schemas query faster and snowflake schemas store less redundant data. The other dimensions are not needed for this question.

```drawing
id: FIG-ISC-00346
# Two steps from a sale to its category name
text: Sales facts is joined to the product table on product_id, which is join 1, and the product table to the category table on category_id, which is join 2. The date, customer, and store tables are not needed.
svg h=280 w=1428
<path d="M20 16H260A16 16 0 0 1 276 32V112A16 16 0 0 1 260 128H20A16 16 0 0 1 4 112V32A16 16 0 0 1 20 16Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="140" y="85" text-anchor="middle">Sales facts</text>
<path d="M284 72L566 72" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="425" y="48" text-anchor="middle">`product_id`</text>
<text x="425" y="112" text-anchor="middle" font-weight="500" fill="var(--green-text)">Join 1</text>
<path d="M586 16H834A16 16 0 0 1 850 32V112A16 16 0 0 1 834 128H586A16 16 0 0 1 570 112V32A16 16 0 0 1 586 16Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="710" y="85" text-anchor="middle">Product</text>
<path d="M858 72L1140 72" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="999" y="48" text-anchor="middle">`category_id`</text>
<text x="999" y="112" text-anchor="middle" font-weight="500" fill="var(--green-text)">Join 2</text>
<path d="M1160 16H1408A16 16 0 0 1 1424 32V112A16 16 0 0 1 1408 128H1160A16 16 0 0 1 1144 112V32A16 16 0 0 1 1160 16Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1284" y="85" text-anchor="middle" font-weight="500">Category name</text>
<path d="M20 196H260A16 16 0 0 1 276 212V260A16 16 0 0 1 260 276H20A16 16 0 0 1 4 260V212A16 16 0 0 1 20 196Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><text x="140" y="249" class="ax" text-anchor="middle">Date</text>
<path d="M320 196H560A16 16 0 0 1 576 212V260A16 16 0 0 1 560 276H320A16 16 0 0 1 304 260V212A16 16 0 0 1 320 196Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><text x="440" y="249" class="ax" text-anchor="middle">Customer</text>
<path d="M620 196H860A16 16 0 0 1 876 212V260A16 16 0 0 1 860 276H620A16 16 0 0 1 604 260V212A16 16 0 0 1 620 196Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><text x="740" y="249" class="ax" text-anchor="middle">Store</text>
<text x="1030" y="249" class="ax">Not needed</text>
[phone]
svg h=540 w=760
<path d="M26 6H294A16 16 0 0 1 310 22V90A16 16 0 0 1 294 106H26A16 16 0 0 1 10 90V22A16 16 0 0 1 26 6Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="160" y="69" text-anchor="middle">Sales facts</text>
<path d="M160 110L160 216" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="190" y="176">Join 1 on `product_id`</text>
<path d="M26 220H294A16 16 0 0 1 310 236V304A16 16 0 0 1 294 320H26A16 16 0 0 1 10 304V236A16 16 0 0 1 26 220Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="160" y="283" text-anchor="middle">Product</text>
<path d="M160 324L160 430" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="190" y="390">Join 2 on `category_id`</text>
<path d="M26 434H294A16 16 0 0 1 310 450V518A16 16 0 0 1 294 534H26A16 16 0 0 1 10 518V450A16 16 0 0 1 26 434Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="160" y="497" text-anchor="middle" font-weight="500">Category name</text>
<text x="400" y="40" class="ax">Not needed: date,</text>
<text x="400" y="84" class="ax">customer, store</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00139">

When customer files reach seven years in Bear Co.'s retention schedule, an administrator deletes them from the file server, and a log records each deletion. A consultant later recovers several from the server's disk with a free utility. Which of the following disposition controls was missing?

- A documented retention schedule for each class of file
  > Bear has a schedule, and the files were deleted when it said. The failure is in how they were deleted.
- [o] Secure deletion that overwrites the files' data
  > An ordinary delete usually removes only the pointer to a file, leaving the data on the disk until it is overwritten. Secure deletion overwrites the data, so it cannot be recovered.
- Regular backups of the file server to another location
  > Backups add copies of the data, which would also need to be destroyed. They do nothing to make deleted files unrecoverable.
- Access controls that limit who may delete files
  > The deletion was authorized and performed by an administrator. Who may delete files is not the problem; how they were deleted is.

Disposition, the last stage of the data life cycle, needs secure deletion or destruction, documentation of the destruction, and adherence to the retention schedule. Bear had the schedule and the documentation, but deleting a file usually removes only the pointer to it, and the data stays on the disk until it is overwritten, so a recovery tool can bring it back. Secure deletion overwrites the data, or the storage media is destroyed, so that nothing can be recovered. Backups and access controls do not address the problem, and backups would add more copies to dispose of.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00140">

In Kodiak Corp.'s ERP database, CustomerID in the Invoices table is a foreign key to the Customers table. A user deleted a customer record while 14 open invoices for that customer remained. Which of the following integrity rules did the database fail to enforce?

- Domain integrity
  > Domain integrity keeps each value within its field's type, format, and allowed range. The orphaned CustomerID values are well formed; the customer they point to is gone.
- Entity integrity
  > Entity integrity requires each table's primary key to be unique and never NULL. Nothing suggests duplicate or missing invoice or customer keys.
- [o] Referential integrity
  > Referential integrity requires every foreign key value to match a record in the parent table. A foreign key constraint would normally have refused to delete a customer with open invoices.
- Normalization to third normal form
  > Normalization puts each fact in the right table so that it is stored once. It does not stop a parent record from being deleted while child records still point to it.

Referential integrity requires every foreign key value to match an existing record in the parent table. A foreign key constraint enforces it, typically by refusing to delete a customer that still has invoices. Without it, Kodiak now has 14 orphaned invoices, and a query that joins Invoices to Customers with an inner join would silently drop them, understating the receivables it reports. Entity integrity concerns each table's own primary key, domain integrity the values allowed in a field, and normalization where each fact is stored.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00141">

Bear Co.'s analyst is matching vendor names from a newly acquired subsidiary's system to Bear's vendor master. The subsidiary stores names in capital letters, some with a leading space, such as `' POLAR INC.'`, while Bear stores `'Polar Inc.'`. An exact comparison finds no match for most vendors. Which of the following would make the names comparable?

- [o] `UPPER` and `TRIM`
  > `TRIM` removes leading and trailing spaces and `UPPER` converts letters to capitals, so `UPPER(TRIM(name))` gives `'POLAR INC.'` for both names.
- `SUM` and `COUNT`
  > These aggregate functions total and count rows. They do not change how a text value is written.
- `GROUP BY` and `HAVING`
  > These clauses form groups of rows and filter the groups. They do not clean text for comparison.
- `WHERE` and `ORDER BY`
  > `WHERE` filters rows and `ORDER BY` sorts them. Neither changes the names being compared.

String functions clean text so that values can be compared. `TRIM` removes leading and trailing spaces, and `UPPER` converts letters to capitals, so comparing `UPPER(TRIM(SubName))` with `UPPER(TRIM(BearName))` matches `' POLAR INC.'` with `'Polar Inc.'`. This is one step in resolving duplicate records when integrating data from different sources, here the same vendor held in two systems under different spellings. Names that differ in other ways, such as "Inc." and "Incorporated," still need a mapping table or a review, and the combined vendor list should then be reconciled to both sources.

```drawing
id: FIG-ISC-00347
# Two functions make the two names match
text: A table. As stored, Subsidiary: ' POLAR INC.'; Bear: 'Polar Inc.'. After TRIM, Subsidiary: 'POLAR INC.'; Bear: 'Polar Inc.'. After UPPER, Subsidiary: 'POLAR INC.'; Bear: 'POLAR INC.'.
table | Subsidiary | Bear
- As stored | `' POLAR INC.'` | `'Polar Inc.'`
- After `TRIM` | `'POLAR INC.'` | `'Polar Inc.'`
- After `UPPER` | __`'POLAR INC.'`__ | __`'POLAR INC.'`__
[phone]
table Name | Reads
- Subsidiary, stored | `' POLAR INC.'`
- Subsidiary, cleaned | __`'POLAR INC.'`__
- Bear, stored | `'Polar Inc.'`
- Bear, cleaned | __`'POLAR INC.'`__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00142">

Each day, Grizzly Inc. matches orders extracted from its CRM system at 6 p.m. to shipments extracted from its ERP system at midnight. Orders entered later that ship the same evening appear as shipments with no order. Which integration challenge is this, and how should Grizzly fix it, respectively?

- Duplicate records; merge the customers recorded in both systems
  > Duplicate customer records make customers appear twice, not shipments appear without orders, and they would not be limited to evening orders.
- Format differences; convert both systems' dates to one format
  > Date formats must be converted before data is combined, but a format difference would affect every order, not only those entered after 6 p.m.
- Meaning; define "order" the same way in both systems
  > Different definitions would affect orders at every hour of the day. The mismatch here is limited to orders entered between the two extract times.
- [o] Timing; extract both sources as of the same cutoff
  > The CRM extract stops at 6 p.m. but the ERP extract runs to midnight, so evening orders that ship that night reach the data set only as shipments. A common cutoff removes the gap.

Sources updated or extracted at different times do not agree at a given moment. Grizzly's CRM extract stops at 6 p.m., but the ERP extract runs to midnight, so orders entered and shipped in the evening reach the data set as shipments without orders. The fix is a common cutoff: extract both sources as of the same time, or filter both to the same cutoff timestamp, and confirm the parameters each extract used. Dates in different formats, duplicate customer records, and different definitions of a term are other integration challenges, but none explains a gap that appears only between 6 p.m. and midnight.

```drawing
id: FIG-ISC-00348
# Six hours of shipments have no orders beside them
text: A timeline. 6 p.m.: CRM extract. No orders here. Midnight: ERP extract. A period: Orders. A period: Shipments.
timeline 12..24
- 18 w=300 6 p.m. ;; CRM extract
- 21 ^ __No orders here__
- 24 w=300 Midnight ;; ERP extract
- span green 12..18 Orders
- span row=2 gray 12..24 Shipments
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00143">

Panda Industries' flowchart of order entry shows a sales clerk keying each customer order into the CRM system and then keying the same order into the ERP system, which handles shipping and billing. About 3% of orders differ between the two systems. Which of the following improvements best addresses the problem the model shows?

- Have a supervisor compare a sample of orders in both systems weekly
  > A sample review catches some differences after they happen but leaves both entries, and the errors they cause, in place.
- Hire a second clerk to key the ERP entry from the CRM screen
  > A second clerk would still key data that already exists electronically and would make the same kind of errors.
- [o] Integrate the systems so each order is entered once and passed on
  > The flowchart shows duplicate data entry. Passing each order from the CRM system to the ERP system through an API integration captures it once and removes the second entry and its errors.
- Combine the two systems' order data in a monthly spreadsheet
  > Manual consolidation in spreadsheets carries the highest risk of error of any integration method, and it leaves both entries in place.

Investigating a business process model means looking for redundant or re-keyed steps, missing controls, bottlenecks, and duties that should be separated. Keying the same order into two systems is duplicate data entry, and the 3% of orders that differ are its cost. The fix is to capture the data once: an API integration, through which the CRM system passes each order to the ERP system as it is entered, removes the second entry and the errors it causes. A sample review treats the symptom, a second clerk repeats the keying, and a monthly spreadsheet is the riskiest integration method of all.

</MultipleChoice>
