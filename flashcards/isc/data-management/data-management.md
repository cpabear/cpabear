---
chapter: isc-data-management
---

## etl-steps
title: Three steps of ETL
section: data-extraction-methods-and-techniques

What are the three steps of ETL, in order, and what happens in each?

???

1. **Extract:** pull the data from the source systems.
2. **Transform:** clean, validate, standardize, and deduplicate it.
3. **Load:** write it to the target, such as a data warehouse.

## full-vs-incremental-extraction
title: Full vs. incremental extraction
section: data-extraction-methods-and-techniques

How does a full extraction differ from an incremental extraction, and what is the weakness of each?

???

- **Full:** copies every record. Simple and complete, but slow for large tables.
- **Incremental:** pulls only the records added or changed since the last run. Faster, but it can miss a record that was changed without updating its timestamp.

Change data capture avoids that gap by reading the database's own log of changes.

## checking-an-extract
title: Checking an extract
section: data-extraction-methods-and-techniques

An auditor receives a file of journal entries that someone else extracted. What two checks come before relying on it?

???

1. Compare its **record count and control totals** (total debits and credits, or a hash total) with figures produced independently from the source.
2. Confirm the **parameters** of the extraction: the period, the entities, and any filters.

A file can look complete and still be missing a whole batch of records.

## etl-vs-elt
title: ETL vs. ELT
section: etl-and-elt

Where is data transformed under ETL and under ELT, and what does the target end up holding?

???

- **ETL:** transformed in a separate staging area, before loading. The target holds transformed data only.
- **ELT:** transformed inside the target, after loading. The target holds both raw and transformed data, so a changed transformation can be rerun without extracting again.

## elt-control-risk
title: Control risk of ELT
section: etl-and-elt

What control risk does ELT add, and what three controls address it?

???

**Raw data, with its duplicates and errors, sits in the target before anyone validates it.** So the target needs:

1. Raw tables clearly separated from validated ones.
2. Restricted access to the raw data.
3. A rule that reports draw only on the validated tables.

## duplicate-customer-in-etl
title: One customer under two names
section: data-extraction-methods-and-techniques

After a nightly ETL load, a data warehouse lists one customer twice, as "Bear Co." and "Bear Company". At which ETL step should this be fixed?

???

**Transform**, the step where data is cleaned, standardized, and deduplicated. That includes matching records for the same customer under different spellings.

## corrections-missed-by-timestamp
title: Corrections made by a script
section: data-extraction-methods-and-techniques

Each night, a warehouse pulls only journal entries whose LastModified timestamp is new. A script corrects some entries without updating LastModified. What does the warehouse show?

???

The **uncorrected entries**. An incremental extraction recognizes changed records only by their timestamp, so it misses the corrections.

## detecting-missed-changes
title: Finding changes an extraction missed
section: data-extraction-methods-and-techniques

What two checks would reveal that an incremental extraction has missed changed records?

???

1. A periodic **full extraction**.
2. A comparison of **record counts and control totals**, such as debits and credits by period, between the source and the extracted data.

## warehouse-vs-lake
title: Data warehouse vs. data lake
section: data-storage-types

What is the key difference between a data warehouse and a data lake?

???

**When structure is imposed.** A warehouse structures and cleans data before it is loaded, which suits reliable reporting. A lake stores raw data in its native format and applies structure only when someone reads it, which is flexible but less controlled.

## data-mart
title: Data mart
section: data-storage-types

What is a data mart?

???

A **subset of a data warehouse** focused on one function or department, such as finance or sales. Queries run faster than they would against the whole warehouse.

## storage-type-scenario
title: Choosing a storage type
section: data-storage-types

Grizzly Inc. wants to keep web logs, scanned contracts, and product photos in their native formats, for machine learning projects it has not designed yet. Which storage type fits?

???

**A data lake.** It holds structured, semi-structured, and unstructured data until it is needed. A data warehouse holds structured, integrated data organized for querying and reporting.

## oltp-vs-olap
title: OLTP vs. OLAP
section: operational-databases-and-data-warehouses

Compare the databases built for OLTP and OLAP: which is which, and what kind of work does each do?

???

| | OLTP | OLAP |
|---|---|---|
| Database | Operational | Warehouse |
| Work | Many small inserts and updates | Large read-only queries |
| Design | Normalized | Often denormalized |
| Data | Mostly current, one system | Historical, many systems |

## analysis-off-operational-database
title: Moving analysis off the operational database
section: operational-databases-and-data-warehouses

What are three reasons to run a five-year sales analysis on a data warehouse rather than on the operational database?

???

1. The large query competes with order entry for the same database and slows it.
2. The operational system may keep only recent detail.
3. Its data is not combined with data from the company's other systems.

## storage-for-reporting
title: Storage for monthly reporting
section: data-storage-types

Bear Co.'s controller needs consistent monthly reports that combine data from several systems. Does a data warehouse or a data lake fit better, and why?

???

A **data warehouse**. Its data is structured, cleaned, and integrated **before** loading, which suits reliable reporting. A lake holds raw data that gets its structure only when someone reads it.

## fact-vs-dimension-table
title: Fact table vs. dimension table
section: database-schemas

In a data warehouse schema, what does a fact table hold, and what does a dimension table hold?

???

- **Fact table:** the measurements, such as sales amounts and quantities.
- **Dimension tables:** what describes the measurements, such as date, product, customer, and store.

## star-vs-snowflake
title: Star vs. snowflake schema
section: database-schemas

What is the structural difference between a star schema and a snowflake schema?

???

In a **star** schema, each dimension is a single denormalized table joined directly to the fact table. In a **snowflake** schema, the dimension tables are themselves normalized into sub-tables, such as a separate category table linked to the product table.

## star-snowflake-tradeoff
title: Star and snowflake trade-offs
section: database-schemas

Which schema, star or snowflake, gives faster queries, and which stores data more efficiently?

???

**Star is faster**, because it needs fewer joins. **Snowflake stores data more efficiently**, because normalized dimensions repeat less data, at the cost of more tables and joins.

## fact-table-grain
title: Grain of a fact table
section: the-grain-of-a-fact-table

What is the grain of a fact table, and in which direction can the data be regrouped?

???

The **level of detail that one row represents**, such as one row per sales line. Data can always be summed up to a coarser level, but never broken down below its grain.

## grain-scenario
title: Matching the grain to the question
section: the-grain-of-a-fact-table

A fact table holds one row per store per day, with total sales. Which of these can it report: sales by store by month, sales by customer, sales by product?

???

**Only sales by store by month**, by summing the daily rows. The customer and product details were summed away before loading, so those reports need a table with a finer grain.

## life-cycle-stages
title: Stages of the data life cycle
section: the-data-life-cycle

What are the five stages of the data life cycle, in order?

???

1. Creation or collection
2. Storage
3. Active use
4. Archival
5. Disposition

Each stage needs its own controls: input validation at creation, for example, and secure, documented destruction at disposition.

## deleting-a-file
title: Deleting a file at disposition
section: the-data-life-cycle

Why does deleting a file usually not dispose of its data?

???

Deletion usually removes **only the pointer to the file**. The data can often be recovered until it is overwritten or the media is destroyed, so disposition calls for secure deletion or destruction, with the destruction documented.

## data-owner-vs-steward
title: Data owner vs. data steward
section: the-data-life-cycle

In data governance, how does a data owner differ from a data steward?

???

- **Data owner:** usually a business manager, accountable for the data set, who approves who may access it and how long it is kept.
- **Data steward:** often looks after the data's definitions and quality day to day.

For general ledger data, the owner is typically the controller.

## archive-vs-backup
title: Archive vs. backup
section: archives-backups-and-legal-holds

Koala Co. keeps old sales records only on backups that are overwritten every 90 days. Why does this not count as an archive?

???

A **backup** is a short-lived copy of current data, kept to restore systems after loss or corruption. An **archive** holds the records themselves for their full retention period, indexed so they can be found and protected from change.

Rotating backups are not a way to keep records for years.

## legal-hold
title: Legal hold
section: archives-backups-and-legal-holds

When must a company suspend the scheduled destruction of data, and until when?

???

When litigation, a government investigation, or an audit is **pending or reasonably anticipated**. The hold covers the relevant data and lasts until it is released.

Destroying data under a hold can bring court sanctions, even if the destruction followed the normal retention schedule.

## integration-challenges
title: Data integration challenges
section: data-integration

What five kinds of differences have to be resolved when data from different sources is integrated?

???

1. **Format:** date layouts or currencies differ.
2. **Duplicates:** one customer under different IDs or spellings.
3. **Data quality:** missing, wrong, or outdated values.
4. **Timing:** sources updated on different schedules.
5. **Meaning:** one term, such as "revenue", defined differently.

## integration-methods
title: Data integration methods
section: data-integration

Which data integration method leaves the data in place and presents a combined view, and which carries the highest risk of error?

???

**Data virtualization** leaves the data in place. **Manual consolidation** in spreadsheets carries the highest risk of error.

The other two methods are ETL into a central repository, the most common, and API integration, which exchanges data in real time.

## integration-control-total
title: Reconciling an integrated data set
section: data-integration

Panda Industries combines \$2,400,000 of online sales with \$5,100,000 of wholesale sales. The combined file, joined through a customer mapping table, totals \$7,350,000. What does that show?

???

**\$150,000 is missing**, since the sources total \$7,500,000. A likely cause is customers left out of the mapping table, whose sales an inner join dropped. Find the difference before anyone uses the file.

## data-quality-dimensions
title: Data quality dimensions
section: data-quality-dimensions

What six dimensions of data quality are widely used?

???

1. **Accuracy:** matches the real world.
2. **Completeness:** nothing required is missing.
3. **Consistency:** agrees across systems and records.
4. **Timeliness:** current enough for its use.
5. **Validity:** fits the required format, type, and range.
6. **Uniqueness:** each real-world item recorded once.

## validity-vs-accuracy
title: Data quality of a payment term
section: data-quality-dimensions

A payment term of 30 days is keyed as 60 days, and the system accepts it because 60 is within the allowed range. Which data quality dimension failed, and what would catch the error?

???

**Accuracy**, not validity: the value fits every rule and is still wrong. Input validation cannot catch it. A comparison with a source document or another independent check can.

Consistency is not accuracy either: two systems can agree and both be wrong.
