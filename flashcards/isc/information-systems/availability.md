---
chapter: isc-availability
---

## bcp-vs-drp
title: BCP vs. DRP
section: business-resiliency-continuity-and-disaster-recovery

How does a business continuity plan (BCP) differ from a disaster recovery plan (DRP)?

???

- **BCP:** covers the whole organization and keeps critical business functions running during and after a disruption (people, processes, facilities).
- **DRP:** covers IT systems and data and restores the technology after a disruption.

The DRP is usually a component of the BCP.

## recovery-plan-tests
title: Ways to test a recovery plan
section: business-resiliency-continuity-and-disaster-recovery

What four kinds of test can a recovery plan go through, from the least to the most realistic?

???

1. **Tabletop exercise:** walk through a scenario in a meeting.
2. **Simulation.**
3. **Parallel test:** bring up the recovery site while production keeps running.
4. **Full interruption test:** actually switch over.

A plan that has never been tested gives false comfort, however well it is written.

## hot-warm-cold-sites
title: Hot, warm, and cold sites
section: alternate-processing-sites

What does each kind of recovery site have in place, and how long does it take to resume processing there: hot, warm, and cold?

???

| Site | In place | Time |
|---|---|---|
| Hot | Current systems and data | Minutes to hours |
| Warm | Hardware and connections | Hours to days |
| Cold | Space, power, cooling | Days to weeks |

Cost runs the other way: the hot site costs the most and the cold site the least.

## cloud-recovery
title: Cloud-based recovery
section: alternate-processing-sites

How does cloud-based disaster recovery work, and what does the organization mainly pay for until it is used?

???

Systems and data are replicated to a cloud provider and started there on demand. Until then the organization pays **mainly for storage**.

It can resume processing in minutes to hours, depending on the setup.

## ups-vs-generator
title: UPS vs. backup generator
section: protecting-the-primary-site

Why does a data center need both an uninterruptible power supply (UPS) and a backup generator?

???

- **UPS:** batteries that take over the instant power fails but last only minutes.
- **Generator:** carries the load for hours or days but needs time to start.

The UPS covers the gap until the generator is running.

## sync-vs-async-replication
title: Synchronous vs. asynchronous replication
section: mirroring-and-replication

Which kind of replication can lose the most recent changes if the primary fails, synchronous or asynchronous, and why would a company still choose it?

???

**Asynchronous.** It copies each change shortly after it occurs, but it is fast and suits long distances.

Synchronous replication confirms each change at the secondary before the transaction completes, so no data is lost, but the added delay suits it to shorter distances.

## mirroring-not-backup
title: Mirroring vs. backup
section: mirroring-and-replication

Kodiak Corp. mirrors its database in real time to a second data center and takes no backups. Ransomware encrypts the primary. Why does the mirror not save the data?

???

**The mirror copies the damage too.** Mirroring and replication copy everything, including deletions, errors, and encrypted files.

Only a backup taken before the event lets the company go back in time. The same is true of RAID.

## raid-failures-survived
title: Disk failures each RAID level survives
section: redundant-disks-raid

How many disk failures does each level survive: RAID 0, RAID 1, RAID 5, and RAID 6?

???

- **RAID 0** (striping only): none.
- **RAID 1** (mirroring): one of the pair.
- **RAID 5** (striping with parity): any one.
- **RAID 6** (two sets of parity): any two.

While a RAID 5 array rebuilds a failed disk, it has no protection left, so a second failure loses the data.

## raid-usable-space
title: Usable space in a RAID array
section: redundant-disks-raid

An array has eight 2 TB disks. How much usable space does it have as RAID 5, as RAID 6, and as RAID 10?

???

- **RAID 5:** (8 - 1) × 2 TB = **14 TB**. One disk's worth goes to parity.
- **RAID 6:** (8 - 2) × 2 TB = **12 TB**. Two disks' worth go to parity.
- **RAID 10:** 16 TB ÷ 2 = **8 TB**. Mirroring takes half.

## bia-purpose
title: Business impact analysis
section: business-impact-analysis-bia

What does a business impact analysis (BIA) identify and estimate, and what does it drive?

???

It identifies the organization's **critical business functions** and estimates **what a disruption to each would cost**: financial, operational, legal, and reputational.

It drives the rest of availability planning: the recovery objectives, what to recover first, and how much to spend.

## rto-vs-rpo
title: RTO vs. RPO
section: business-impact-analysis-bia

What does each measure: recovery time objective (RTO) and recovery point objective (RPO)?

???

- **RTO:** the longest acceptable **time to restore** a function after a disruption.
- **RPO:** the largest acceptable amount of **data loss**, measured in time.

The RPO sets how often to back up or replicate. The RTO sets how fast the recovery process must work.

## rto-vs-mtd
title: RTO and maximum tolerable downtime
section: business-impact-analysis-bia

What is maximum tolerable downtime (MTD), and how must the recovery time objective (RTO) compare with it?

???

The MTD is the total time a function can be unavailable before the damage becomes severe or irreversible.

The RTO can be **no longer than the MTD**, and is usually set shorter, so that recovery finishes before the damage becomes intolerable.

## availability-percentage
title: Availability percentage
section: measures-of-system-availability

An SLA covers business hours only, 200 hours this month. The system was down 3 hours on a business day and 8 hours on a Sunday, outside business hours. What is its availability?

???

**98.5%.** (200 - 3) ÷ 200 = 98.5%.

Availability is (agreed service time - downtime) ÷ agreed service time. Only downtime inside the agreed service time counts, so the Sunday outage is left out.

## sla-allowed-downtime
title: Downtime an SLA allows
section: measures-of-system-availability

A cloud provider promises 99.5% availability, around the clock. How many hours may the system be down in a 30-day month?

???

**3.6 hours.** The agreed service time is 30 × 24 = 720 hours, and 720 × 0.5% = 3.6.

## mtbf-vs-mttr
title: MTBF vs. MTTR
section: measures-of-system-availability

What do MTBF and MTTR measure, and which direction is better for each?

???

- **Mean time between failures (MTBF):** the average time a system runs between failures. **Higher** is better.
- **Mean time to repair (MTTR):** the average time to restore it after a failure. **Lower** is better.

## availability-from-mtbf-mttr
title: Availability from MTBF and MTTR
section: availability-from-mtbf-and-mttr

A system runs an average of 285 hours between failures and takes an average of 15 hours to restore. What is its availability?

???

**95%.** 285 ÷ (285 + 15) = 285 ÷ 300.

$$
\frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}
$$

The denominator is uptime plus repair time, not MTBF alone.

## incremental-vs-differential
title: Incremental vs. differential backup
section: data-backup-types

What does each copy: an incremental backup and a differential backup?

???

- **Incremental:** data changed since the **last backup of any type**.
- **Differential:** data changed since the **last full backup**, so it grows each day until the next full backup.

## backup-tradeoffs
title: Backup speed vs. restore speed
section: data-backup-types

Among full, incremental, and differential backups, which is the quickest to take, and which is the quickest to restore?

???

**Incremental** is the quickest to take and uses the least storage, but it is the slowest to restore.

**Full** is the quickest to restore, from one backup set, but it takes the longest and uses the most storage.

Differential falls in between on both.

## backups-needed-to-restore
title: Backup sets needed for a restore
section: data-backup-types

Panda Industries takes a full backup on Saturday night and a partial backup every other night. The system fails on Wednesday morning. Which backups does it restore if the partials are incremental, and if they are differential?

???

- **Incremental:** Saturday's full, then Sunday's, Monday's, and Tuesday's, in order.
- **Differential:** Saturday's full, then Tuesday's only.

## backup-misses-rpo
title: Backup schedule vs. RPO
section: recovery-considerations

Grizzly Inc. sets a 4-hour RPO for its order system and backs it up every night at midnight. The backup has never failed. What is wrong, and what kind of deficiency is it?

???

Up to 24 hours of data could be lost, far more than the 4-hour RPO allows. It is a **design deficiency**: the control could not meet the objective even if it ran perfectly.

## three-two-one-rule
title: The 3-2-1 rule
section: backup-retention-and-the-3-2-1-rule

What do the three numbers in the 3-2-1 backup rule stand for?

???

- At least **3** copies of important data: the production data and two backups.
- On at least **2** different types of storage.
- With at least **1** copy off site.

Many organizations also keep one copy offline or immutable, because ransomware looks for backups it can reach.

## retention-vs-detection
title: Backup retention
section: backup-retention-and-the-3-2-1-rule

Koala Co. keeps only its last 10 daily backups. Data was corrupted 16 days ago and is noticed today. Can Koala restore clean data?

???

**No.** Every backup it still has was taken after the corruption began. Retention must outlast the time it takes to **detect** a problem.

A grandfather-father-son rotation helps: it keeps daily, weekly, and monthly backups for progressively longer.

## differentials-not-needed
title: Differential backups a restore skips
section: data-backup-types

Bear Co. takes a full backup on Sunday and a differential backup every other day. The system crashes on Friday morning. Why are Monday's through Wednesday's backups not needed?

???

Each differential holds everything changed since the last **full** backup, so **Thursday's** already includes what the earlier ones hold. Restore Sunday's full backup, then Thursday's differential.

## untested-recovery-plan
title: Recovery plan with no recent test
section: recovery-considerations

A financial reporting system has an 8-hour RTO, but its disaster recovery plan has not been tested in two years. Why is that a deficiency?

???

There is **no evidence** that the system can be restored within 8 hours. An untested backup may also be incomplete, corrupted, or impossible to restore.

## backups-in-the-same-building
title: Where backups are kept
section: recovery-considerations

Bear Co. backs up its financial system every night to a separate server in the same building. What risk remains?

???

A fire or flood could destroy **both the system and its backups**. At least one copy should be kept in a separate location.

## soc-2-availability-criteria
title: Availability criteria in SOC 2®
section: availability-controls-in-a-soc-2-engagement

What does each of the three availability criteria (A1.1, A1.2, A1.3) in the trust services criteria cover?

???

- **A1.1:** monitoring and managing processing **capacity** to meet demand.
- **A1.2:** environmental protections, software, data **backup**, and recovery infrastructure.
- **A1.3:** **testing** recovery plan procedures, including whether backup data is complete and can be restored.

## quarterly-recovery-tests-missed
title: Quarterly recovery tests missed
section: availability-controls-in-a-soc-2-engagement

A cloud provider's plan requires a recovery test every quarter, but only one was performed in the year. Is this a design deficiency or an operating deviation, and what would make it the other?

???

An **operating deviation**: the control is suitably designed but was not performed as required. If the plan had **never required testing at all**, that would be a design deficiency.
