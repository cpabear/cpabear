---
uid: isc-data-management
description: "Data extraction, warehouses and lakes, star and snowflake schemas, and the data life cycle. Free ISC chapter with practice questions."
---

# Data Management

<Picture name="old-computer" />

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

<Picture name="data-center" />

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

**Example:** Polar Inc. loads raw ERP and CRM data into its cloud warehouse each night and transforms it there. When the controller asks for a new grouping of revenue, the analysts rerun the transformation on the raw data already loaded instead of extracting a year of data again.

```drawing
# ETL transforms before loading; ELT transforms inside the target
text: Two pipelines side by side. In ETL, data is extracted from ERP, CRM, and external feeds, transformed and validated in a separate staging area, and loaded into the warehouse so it holds validated tables only. In ELT, data is extracted and loaded raw into a cloud warehouse or data lake, then transformed inside the target into validated reporting tables. Because raw tables sit inside the cloud target, access to them must be restricted and reports must draw only on validated tables.
svg w=1680 h=530
<text x="0" y="38" font-weight="500">ETL</text><text x="90" y="38" class="ax sm">Traditional data warehouse</text>
<rect x="0" y="60" width="420" height="148" rx="8" fill="var(--track)" /><icon name="download" x="210" y="80" size="46" /><text x="210" y="160" text-anchor="middle" font-weight="500">1. Extract</text><text x="210" y="196" text-anchor="middle" class="ax sm">ERP, CRM, feeds</text>
<road y="134" from="438" to="574" />
<rect x="590" y="60" width="490" height="148" rx="8" fill="var(--track)" /><icon name="sliders-horizontal" x="835" y="80" size="46" /><text x="835" y="160" text-anchor="middle" font-weight="500">2. Transform in staging</text><text x="835" y="196" text-anchor="middle" class="ax sm">Clean, validate, deduplicate</text>
<road y="134" from="1098" to="1234" />
<rect x="1250" y="60" width="420" height="148" rx="8" fill="var(--track)" /><icon name="database" x="1460" y="80" size="46" /><text x="1460" y="160" text-anchor="middle" font-weight="500">3. Load</text><text x="1460" y="196" text-anchor="middle" class="ax sm">Validated tables only</text>
<text x="0" y="280" font-weight="500">ELT</text><text x="90" y="280" class="ax sm">Cloud warehouse or data lake</text>
<rect x="0" y="316" width="420" height="148" rx="8" fill="var(--track)" /><icon name="download" x="210" y="336" size="46" /><text x="210" y="416" text-anchor="middle" font-weight="500">1. Extract</text><text x="210" y="452" text-anchor="middle" class="ax sm">ERP, CRM, feeds</text>
<road y="390" from="438" to="552" class="green" />
<rect x="570" y="298" width="1100" height="228" rx="10" fill="none" stroke="var(--green)" stroke-width="3" stroke-dasharray="10 8" />
<rect x="592" y="316" width="456" height="148" rx="8" fill="var(--track)" /><icon name="hard-drive" x="820" y="336" size="46" /><text x="820" y="416" text-anchor="middle" font-weight="500">2. Load raw</text><text x="820" y="452" text-anchor="middle" class="ax sm">Raw copy; restrict access</text>
<road y="390" from="1064" to="1178" class="green" />
<rect x="1194" y="316" width="454" height="148" rx="8" fill="var(--tint)" /><icon name="check-circle-2" x="1421" y="336" size="46" class="green" /><text x="1421" y="416" text-anchor="middle" font-weight="500">3. Transform in target</text><text x="1421" y="452" text-anchor="middle" class="sm" style="fill:var(--on-tint)">Validated reporting tables</text>
<text x="1120" y="506" text-anchor="middle" class="sm" style="fill:var(--on-tint)">Inside cloud target: keep raw and validated tables separate</text>
[phone]
svg w=760 h=840
<text x="10" y="36" font-weight="500">ETL (traditional warehouse)</text>
<rect x="10" y="56" width="740" height="84" rx="8" fill="var(--track)" /><text x="34" y="96" font-weight="500">1. Extract</text><text x="34" y="130" class="ax sm">Pull from ERP, CRM, and feeds</text>
<path d="M380 146v32m-9-10l9 10l9-10" fill="none" stroke="var(--text)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="10" y="186" width="740" height="84" rx="8" fill="var(--track)" /><text x="34" y="226" font-weight="500">2. Transform in staging</text><text x="34" y="260" class="ax sm">Clean, validate, and deduplicate</text>
<path d="M380 276v32m-9-10l9 10l9-10" fill="none" stroke="var(--text)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="10" y="316" width="740" height="84" rx="8" fill="var(--track)" /><text x="34" y="356" font-weight="500">3. Load into warehouse</text><text x="34" y="390" class="ax sm">Target holds validated tables only</text>
<text x="10" y="456" font-weight="500">ELT (cloud warehouse or lake)</text>
<rect x="10" y="476" width="740" height="84" rx="8" fill="var(--track)" /><text x="34" y="516" font-weight="500">1. Extract</text><text x="34" y="550" class="ax sm">Pull from ERP, CRM, and feeds</text>
<path d="M380 566v32m-9-10l9 10l9-10" fill="none" stroke="var(--green)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="10" y="604" width="740" height="226" rx="10" fill="none" stroke="var(--green)" stroke-width="3" stroke-dasharray="10 8" />
<rect x="28" y="620" width="704" height="72" rx="8" fill="var(--track)" /><text x="50" y="667"><tspan font-weight="500">2. Load raw</tspan><tspan dx="18" class="ax sm">Restrict access</tspan></text>
<path d="M380 698v24m-8-8l8 8l8-8" fill="none" stroke="var(--green)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="28" y="728" width="704" height="72" rx="8" fill="var(--tint)" /><text x="50" y="775"><tspan font-weight="500">3. Transform</tspan><tspan dx="18" class="sm" style="fill:var(--on-tint)">Validated tables</tspan></text>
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

<Picture name="conveyor" />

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
# Four data stores, from live orders to raw exploration
text: Four columns comparing an operational database (OLTP), a data warehouse (OLAP), a data mart, and a data lake. An operational database handles many small inserts and updates on normalized tables for one live system. A data warehouse handles large read-only queries on historical, integrated data structured before loading. A data mart is a departmental subset of the warehouse for faster finance, sales, or HR reporting. A data lake stores raw structured, semi-structured, and unstructured data in native format and applies structure only when read.
svg w=1680 h=420
<rect x="0" y="10" width="396" height="400" rx="8" fill="var(--track)" /><rect x="0" y="10" width="396" height="8" rx="4" fill="var(--text)" /><icon name="zap" x="198" y="42" size="54" /><text x="198" y="138" text-anchor="middle" font-weight="500">Operational DB</text><text x="198" y="178" text-anchor="middle" class="ax sm">OLTP: live transactions</text><path d="M36 206H360" stroke="var(--line)" stroke-width="2" /><text x="36" y="252" class="sm">Many small writes</text><text x="36" y="302" class="sm">Normalized tables</text><text x="36" y="352" class="sm">Current, one system</text>
<rect x="424" y="10" width="396" height="400" rx="8" fill="var(--tint)" /><rect x="424" y="10" width="396" height="8" rx="4" fill="var(--green)" /><icon name="database" x="622" y="42" size="54" class="green" /><text x="622" y="138" text-anchor="middle" font-weight="500">Data warehouse</text><text x="622" y="178" text-anchor="middle" class="sm" style="fill:var(--on-tint)">OLAP: central reports</text><path d="M460 206H784" stroke="var(--line)" stroke-width="2" /><text x="460" y="252" class="sm">Large read queries</text><text x="460" y="302" class="sm">Structured at load</text><text x="460" y="352" class="sm">Historical, integrated</text>
<rect x="848" y="10" width="396" height="400" rx="8" fill="var(--track)" /><rect x="848" y="10" width="396" height="8" rx="4" fill="var(--green)" /><icon name="layers" x="1046" y="42" size="54" class="green" /><text x="1046" y="138" text-anchor="middle" font-weight="500">Data mart</text><text x="1046" y="178" text-anchor="middle" class="ax sm">One department</text><path d="M884 206H1208" stroke="var(--line)" stroke-width="2" /><text x="884" y="252" class="sm">Subset of warehouse</text><text x="884" y="302" class="sm">Faster team queries</text><text x="884" y="352" class="sm">Finance, sales, or HR</text>
<rect x="1272" y="10" width="396" height="400" rx="8" fill="var(--track)" /><rect x="1272" y="10" width="396" height="8" rx="4" fill="var(--road)" /><icon name="waves" x="1470" y="42" size="54" class="gray" /><text x="1470" y="138" text-anchor="middle" font-weight="500">Data lake</text><text x="1470" y="178" text-anchor="middle" class="ax sm">Exploration and ML</text><path d="M1308 206H1632" stroke="var(--line)" stroke-width="2" /><text x="1308" y="252" class="sm">Raw native format</text><text x="1308" y="302" class="sm">Structured when read</text><text x="1308" y="352" class="sm">Logs, docs, recordings</text>
[phone]
svg w=760 h=700
<rect x="10" y="10" width="740" height="154" rx="8" fill="var(--track)" /><rect x="10" y="10" width="10" height="154" rx="4" fill="var(--text)" /><text x="42" y="54" font-weight="500">Operational DB (OLTP)</text><text x="42" y="96" class="ax sm">Live transactions: many small writes</text><text x="42" y="136" class="sm">Normalized tables; current data, one system</text>
<rect x="10" y="182" width="740" height="154" rx="8" fill="var(--tint)" /><rect x="10" y="182" width="10" height="154" rx="4" fill="var(--green)" /><text x="42" y="226" font-weight="500">Data warehouse (OLAP)</text><text x="42" y="268" class="sm" style="fill:var(--on-tint)">Enterprise reporting: large read queries</text><text x="42" y="308" class="sm">Structured before load; historical, integrated</text>
<rect x="10" y="354" width="740" height="154" rx="8" fill="var(--track)" /><rect x="10" y="354" width="10" height="154" rx="4" fill="var(--green)" /><text x="42" y="398" font-weight="500">Data mart</text><text x="42" y="440" class="ax sm">One function: finance, sales, or HR</text><text x="42" y="480" class="sm">Subset of warehouse for faster team queries</text>
<rect x="10" y="526" width="740" height="154" rx="8" fill="var(--track)" /><rect x="10" y="526" width="10" height="154" rx="4" fill="var(--road)" /><text x="42" y="570" font-weight="500">Data lake</text><text x="42" y="612" class="ax sm">Exploration and machine learning</text><text x="42" y="652" class="sm">Raw native format; structured when read</text>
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

<Picture name="cloud-desk" />

A **database schema** is the logical design of a database: which tables exist and how they relate. Data warehouses commonly use one of two designs, both built around a **fact table** that holds the measurements (sales amounts, quantities) and **dimension tables** that describe them (date, product, customer, store).

In a **star schema**, each dimension is a single table joined directly to the fact table, so the diagram looks like a star. This one holds Polar Inc.'s sales:

```mermaid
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
# Star schema keeps category on Product; snowflake splits it out
text: Star schema on the left and snowflake schema on the right for Polar Inc.'s sales. In the star schema, Sales fact joins directly to Date, Customer, Store, and a single Product table holding name and category, so totaling sales by category takes 1 join. In the snowflake schema, Product holds category_id and links to a separate Category sub-table, reducing repeated category names at the cost of 2 joins to reach category.
svg w=1680 h=510
<text x="0" y="38" font-weight="500">Star schema</text><text x="235" y="38" class="ax sm">Denormalized dimensions</text>
<path d="M360 132V172M360 312V352M190 242H235M485 242H538" stroke="var(--road)" stroke-width="4" fill="none" />
<rect x="260" y="68" width="200" height="64" rx="8" fill="var(--track)" /><text x="360" y="112" text-anchor="middle">Date</text>
<rect x="0" y="210" width="190" height="64" rx="8" fill="var(--track)" /><text x="95" y="254" text-anchor="middle">Customer</text>
<rect x="235" y="172" width="250" height="140" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="3" /><text x="360" y="220" text-anchor="middle" font-weight="500">Sales fact</text><text x="360" y="258" text-anchor="middle" class="ax sm">amount, qty</text><text x="360" y="294" text-anchor="middle" class="ax sm">4 foreign keys</text>
<rect x="260" y="352" width="200" height="64" rx="8" fill="var(--track)" /><text x="360" y="396" text-anchor="middle">Store</text>
<rect x="538" y="172" width="264" height="140" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="670" y="220" text-anchor="middle" font-weight="500">Product</text><text x="670" y="258" text-anchor="middle" class="sm" style="fill:var(--on-tint)">name, category</text><text x="670" y="294" text-anchor="middle" class="sm" style="fill:var(--on-tint)">repeats category</text>
<text x="0" y="480" class="sm" style="fill:var(--on-tint)">1 join from Sales fact to Product reaches category</text>
<path d="M830 16V494" stroke="var(--line)" stroke-width="2" />
<text x="866" y="38" font-weight="500">Snowflake schema</text><text x="1205" y="38" class="ax sm">Normalized dimensions</text>
<path d="M940 132L975 172M1125 132L1085 172M1030 312V352M1150 242H1202M1406 242H1456" stroke="var(--road)" stroke-width="4" fill="none" />
<rect x="866" y="68" width="144" height="64" rx="8" fill="var(--track)" /><text x="938" y="112" text-anchor="middle">Date</text>
<rect x="1028" y="68" width="190" height="64" rx="8" fill="var(--track)" /><text x="1123" y="112" text-anchor="middle">Customer</text>
<rect x="910" y="172" width="240" height="140" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="3" /><text x="1030" y="220" text-anchor="middle" font-weight="500">Sales fact</text><text x="1030" y="258" text-anchor="middle" class="ax sm">amount, qty</text><text x="1030" y="294" text-anchor="middle" class="ax sm">4 foreign keys</text>
<rect x="945" y="352" width="170" height="64" rx="8" fill="var(--track)" /><text x="1030" y="396" text-anchor="middle">Store</text>
<rect x="1202" y="178" width="204" height="128" rx="8" fill="var(--track)" /><text x="1304" y="224" text-anchor="middle" font-weight="500">Product</text><text x="1304" y="262" text-anchor="middle" class="ax sm">name</text><text x="1304" y="294" text-anchor="middle" class="ax sm">category_id</text>
<rect x="1456" y="178" width="216" height="128" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="1564" y="224" text-anchor="middle" font-weight="500">Category</text><text x="1564" y="262" text-anchor="middle" class="sm" style="fill:var(--on-tint)">category_id</text><text x="1564" y="294" text-anchor="middle" class="sm" style="fill:var(--on-tint)">stored once</text>
<text x="866" y="480" class="sm">2 joins: Sales fact to Product to Category</text>
[phone]
svg w=760 h=620
<text x="10" y="36" font-weight="500">Star schema</text><text x="240" y="36" class="ax sm">1 join to category</text>
<path d="M296 132H356" stroke="var(--green)" stroke-width="4" fill="none" />
<rect x="10" y="62" width="286" height="140" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="3" /><text x="153" y="110" text-anchor="middle" font-weight="500">Sales fact</text><text x="153" y="148" text-anchor="middle" class="ax sm">amount, qty</text><text x="153" y="184" text-anchor="middle" class="ax sm">4 foreign keys</text>
<rect x="356" y="62" width="394" height="140" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="553" y="110" text-anchor="middle" font-weight="500">Product</text><text x="553" y="148" text-anchor="middle" class="sm" style="fill:var(--on-tint)">name and category</text><text x="553" y="184" text-anchor="middle" class="sm" style="fill:var(--on-tint)">Faster; repeats category</text>
<path d="M10 248H750" stroke="var(--line)" stroke-width="2" />
<text x="10" y="302" font-weight="500">Snowflake schema</text><text x="348" y="302" class="ax sm">2 joins to category</text>
<path d="M222 400H268M474 400H520" stroke="var(--green)" stroke-width="4" fill="none" />
<rect x="10" y="332" width="212" height="136" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="3" /><text x="116" y="390" text-anchor="middle" font-weight="500">Sales fact</text><text x="116" y="430" text-anchor="middle" class="ax sm">product_id</text>
<rect x="268" y="332" width="206" height="136" rx="8" fill="var(--track)" /><text x="371" y="390" text-anchor="middle" font-weight="500">Product</text><text x="371" y="430" text-anchor="middle" class="ax sm">category_id</text>
<rect x="520" y="332" width="230" height="136" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="635" y="390" text-anchor="middle" font-weight="500">Category</text><text x="635" y="430" text-anchor="middle" class="sm" style="fill:var(--on-tint)">stored once</text>
<text x="10" y="534" class="ax sm">Normalizing Product into a Category table</text>
<text x="10" y="576" class="ax sm">cuts redundancy but adds an extra join.</text>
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

### The Grain of a Fact Table {/* #the-grain-of-a-fact-table */}

Every fact table has a **grain**: the level of detail that one row represents. Polar Inc.'s sales fact table above has one row per sales line, the finest detail the sales system records. A fact table could instead hold one row per store per day, with each store's daily totals. The grain decides which questions the table can answer. A table can always be summed up to a coarser level (sales lines add up to daily store totals, and daily totals to monthly ones), but it can never be broken down below its grain. A row of daily store totals cannot say which customers bought or which products, because those details were summed away before loading, and the row has no customer or product key to join to a dimension.

<Picture name="sql-table-join" />

So when a data set comes from a warehouse, check its grain against the question. An analysis of sales by customer needs a fact table whose grain includes the customer. A fact table at too coarse a grain cannot answer the question at all, while one at a finer grain than needed is simply summed with `GROUP BY`.

**Example:** Kodiak Corp.'s sales data mart keeps one row per product per month, with the quantity and the sales amount. It can report sales by product or by product category, for any month, quarter, or year, but it cannot report sales by customer or by day. Those need the warehouse's sales line table, or a mart built at a finer grain.

```drawing
# A fact table can roll up above its grain, never split below it
text: Three horizontal levels for Kodiak Corp.'s sales data mart. The middle band is the table's grain: one row per product per month, holding product_id, month_id, quantity, and amount. Above it, a green band shows coarser levels supported by summing with GROUP BY: product category, brand, quarter, or year. Below it, a gray band shows finer levels that cannot be answered because the detail was summed away before loading: sales by customer, sales representative, or day.
svg w=1680 h=480
<rect x="0" y="10" width="1668" height="122" rx="8" fill="var(--tint)" /><icon name="arrow-up-circle" x="62" y="44" size="54" class="green" /><text x="120" y="62" font-weight="500">Coarser levels: roll up with GROUP BY</text><text x="120" y="106" class="sm" style="fill:var(--on-tint)">Supported: by product category or brand; by quarter or year</text>
<path d="M62 176V138M50 150L62 138L74 150" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><text x="120" y="168" class="sm" style="fill:var(--on-tint)">Always possible: sum rows upward</text>
<rect x="0" y="182" width="1668" height="118" rx="8" fill="var(--track)" /><rect x="0" y="182" width="12" height="118" rx="4" fill="var(--text)" /><icon name="layers" x="62" y="214" size="54" /><text x="120" y="232" font-weight="500">Fact table grain: 1 row per product per month</text><text x="120" y="276" class="ax sm">Columns kept: product_id, month_id, quantity, sales_amount</text>
<path d="M62 304V342M50 316L74 336M74 316L50 336" fill="none" stroke="var(--road)" stroke-width="4" stroke-linecap="round" /><text x="120" y="336" class="ax sm">Not possible: detail was summed away before loading</text>
<rect x="0" y="348" width="1668" height="122" rx="8" fill="var(--track)" stroke="var(--line)" stroke-width="2" stroke-dasharray="10 8" /><icon name="ban" x="62" y="382" size="54" class="gray" /><text x="120" y="400" class="ax" font-weight="500">Finer levels: below the grain</text><text x="120" y="444" class="ax sm">Unavailable: by customer, sales representative, or day (need sales line table)</text>
[phone]
svg w=760 h=590
<rect x="10" y="10" width="740" height="148" rx="8" fill="var(--tint)" /><text x="34" y="54" font-weight="500">Coarser: roll up with GROUP BY</text><text x="34" y="96" class="sm" style="fill:var(--on-tint)">Supported: by category or brand,</text><text x="34" y="136" class="sm" style="fill:var(--on-tint)">and by quarter or year</text>
<path d="M46 212V164M34 176L46 164L58 176" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><text x="80" y="199" class="sm" style="fill:var(--on-tint)">Always possible: sum upward</text>
<rect x="10" y="218" width="740" height="148" rx="8" fill="var(--track)" /><rect x="10" y="218" width="10" height="148" rx="4" fill="var(--text)" /><text x="40" y="262" font-weight="500">Grain: 1 row per product, month</text><text x="40" y="304" class="ax sm">Holds: product_id, month_id,</text><text x="40" y="344" class="ax sm">quantity, and sales_amount</text>
<path d="M46 372V420M34 386L58 406M58 386L34 406" fill="none" stroke="var(--road)" stroke-width="4" stroke-linecap="round" /><text x="80" y="407" class="ax sm">Cannot split below grain</text>
<rect x="10" y="426" width="740" height="148" rx="8" fill="var(--track)" stroke="var(--line)" stroke-width="2" stroke-dasharray="10 8" /><text x="34" y="470" class="ax" font-weight="500">Finer: below the grain</text><text x="34" y="512" class="ax sm">Unavailable: by customer, rep,</text><text x="34" y="552" class="ax sm">or day (summed away before load)</text>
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
# Five stages of the data life cycle, backed by data governance
text: Five sequential stages of the data life cycle from left to right, standing on a wide data governance base. Stage 1 is Creation, controlled by input validation and authorization. Stage 2 is Storage, controlled by access controls, encryption, and backups. Stage 3 is Active use, controlled by audit trails, processing integrity, and encryption in transit. Stage 4 is Archival, controlled by retention rules and tested retrieval. Stage 5 is Disposition, controlled by secure overwrite or media destruction and proof of destruction, paused whenever a legal hold applies. Data governance and data owners span all five stages.
svg w=1680 h=480
<rect x="0" y="10" width="302" height="270" rx="8" fill="var(--track)" /><icon name="file-plus" x="151" y="34" size="50" /><text x="151" y="124" text-anchor="middle" font-weight="500">1. Creation</text><text x="151" y="176" text-anchor="middle" class="ax sm">Input validation,</text><text x="151" y="218" text-anchor="middle" class="ax sm">authorization,</text><text x="151" y="260" text-anchor="middle" class="ax sm">quality checks</text>
<path d="M312 145h22m-8-9l9 9l-9 9" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="342" y="10" width="302" height="270" rx="8" fill="var(--track)" /><icon name="database" x="493" y="34" size="50" /><text x="493" y="124" text-anchor="middle" font-weight="500">2. Storage</text><text x="493" y="176" text-anchor="middle" class="ax sm">Access controls,</text><text x="493" y="218" text-anchor="middle" class="ax sm">encryption,</text><text x="493" y="260" text-anchor="middle" class="ax sm">backups</text>
<path d="M654 145h22m-8-9l9 9l-9 9" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="684" y="10" width="302" height="270" rx="8" fill="var(--track)" /><icon name="activity" x="835" y="34" size="50" /><text x="835" y="124" text-anchor="middle" font-weight="500">3. Active use</text><text x="835" y="176" text-anchor="middle" class="ax sm">Processing rules,</text><text x="835" y="218" text-anchor="middle" class="ax sm">audit trails,</text><text x="835" y="260" text-anchor="middle" class="ax sm">sharing controls</text>
<path d="M996 145h22m-8-9l9 9l-9 9" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1026" y="10" width="302" height="270" rx="8" fill="var(--track)" /><icon name="archive" x="1177" y="34" size="50" /><text x="1177" y="124" text-anchor="middle" font-weight="500">4. Archival</text><text x="1177" y="176" text-anchor="middle" class="ax sm">Retention rules,</text><text x="1177" y="218" text-anchor="middle" class="ax sm">access limits,</text><text x="1177" y="260" text-anchor="middle" class="ax sm">tested retrieval</text>
<path d="M1338 145h22m-8-9l9 9l-9 9" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1368" y="10" width="302" height="270" rx="8" fill="var(--track)" /><icon name="trash-2" x="1519" y="34" size="50" /><text x="1519" y="124" text-anchor="middle" font-weight="500">5. Disposition</text><text x="1519" y="176" text-anchor="middle" class="ax sm">Secure overwrite,</text><text x="1519" y="218" text-anchor="middle" class="ax sm">destruction proof,</text><text x="1519" y="260" text-anchor="middle" class="ax sm">legal hold check</text>
<rect x="0" y="304" width="1670" height="164" rx="8" fill="var(--tint)" /><text x="835" y="366" text-anchor="middle" font-weight="500">Data governance, data owners, and data stewards</text><text x="835" y="424" text-anchor="middle" class="sm" style="fill:var(--on-tint)">Owners approve access and retention; stewards maintain definitions; legal holds pause disposition</text>
[phone]
svg w=760 h=790
<rect x="10" y="10" width="740" height="96" rx="8" fill="var(--track)" /><text x="34" y="50" font-weight="500">1. Creation or collection</text><text x="34" y="88" class="ax sm">Input validation, authorization, quality</text>
<rect x="10" y="122" width="740" height="96" rx="8" fill="var(--track)" /><text x="34" y="162" font-weight="500">2. Storage</text><text x="34" y="200" class="ax sm">Access controls, encryption, backups</text>
<rect x="10" y="234" width="740" height="96" rx="8" fill="var(--track)" /><text x="34" y="274" font-weight="500">3. Active use and sharing</text><text x="34" y="312" class="ax sm">Processing rules, audit trails, sharing</text>
<rect x="10" y="346" width="740" height="96" rx="8" fill="var(--track)" /><text x="34" y="386" font-weight="500">4. Archival</text><text x="34" y="424" class="ax sm">Retention rules, access, tested retrieval</text>
<rect x="10" y="458" width="740" height="96" rx="8" fill="var(--track)" /><text x="34" y="498" font-weight="500">5. Disposition</text><text x="34" y="536" class="ax sm">Secure overwrite (paused on legal hold)</text>
<rect x="10" y="582" width="740" height="188" rx="8" fill="var(--tint)" /><text x="380" y="636" text-anchor="middle" font-weight="500">Data governance and data owners</text><text x="380" y="688" text-anchor="middle" class="sm" style="fill:var(--on-tint)">Approve access and retention across every</text><text x="380" y="732" text-anchor="middle" class="sm" style="fill:var(--on-tint)">stage; stewards maintain daily quality</text>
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

</MultipleChoice>

---

## Relational Database Structure {/* #relational-database-structure */}

<Picture name="tracker" />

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

<Picture name="servers" />

The blueprint asks you to examine a standard query and decide whether the data it retrieves is **relevant and complete**. That task has enough traps (inner joins that silently drop unmatched rows, `WHERE` conditions that skip missing values, date ranges that lose the last day of the period) that it has two chapters of its own, [SQL Queries](./sql-queries.md) and [SQL Joins and Query Review](./sql-joins-and-query-review.md), which work through a sample database with the results of every query.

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

<Picture name="storage-units" />

Integration can be done by **ETL** into a central repository (the most common approach), by **data virtualization** (leaving the data in place and presenting a combined view), by **API integration** (systems exchanging data in real time), or by **manual consolidation** in spreadsheets, which carries the highest risk of error. Whatever the method, reconcile the integrated result back to the sources, for example by comparing record counts and control totals.

**Example:** **Panda Industries** wants 2025 gross margin by customer. Its online store system holds \$3,000,000 of 2025 sales and its ERP system holds \$7,000,000 of wholesale sales, for \$10,000,000 in total, which agrees with revenue in the general ledger. The two systems use different customer IDs and date formats, and 40 customers buy through both. The analyst converts the store's dates to the ERP format, builds a mapping table that links each store customer ID to its ERP customer number so that each of the 40 shared customers appears once, and then combines the data with product costs from the ERP system. Before anyone uses the margins, the analyst checks that the combined data set still totals \$10,000,000. If it showed \$9,800,000, the missing \$200,000 (perhaps sales to customers left out of the mapping table and dropped by an inner join) would have to be found first.

```drawing
# Reconciling Panda Industries' combined sales back to the ledger
text: A running total in thousands of dollars. Online store sales of $3,000 thousand plus wholesale ERP sales of $7,000 thousand equal general ledger revenue of $10,000 thousand. If an inner join drops $200 thousand of sales to customers missing from the mapping table, the combined data set falls to $9,800 thousand, and the $200 thousand gap must be resolved before using the margins.
bridge h=420 $
- (start) Online // store | 3,000
- Wholesale // ERP | +7,000
- (total) General // ledger | 10,000
- dark __=yellow Unmapped__ // dropped | -200
- (total) Combined // data set | 9,800
small In thousands of dollars. The $200,000 gap from unmapped customers must be found before relying on margins.
[phone]
table tight Source or adjustment | Amount
- Online store sales | $3,000,000
- Wholesale ERP sales | 7,000,000
- (total) General ledger revenue | $10,000,000
- Unmapped customers dropped | __=yellow -$200,000__
- (total) Combined data set | $9,800,000
small Reconcile to the $10,000,000 ledger total before relying on customer margins.
```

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

<Picture name="test-center" />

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
