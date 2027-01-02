---
uid: isc-availability
description: "Disaster recovery, business continuity, RTO and RPO, backup types, and availability controls. Free ISC chapter with practice questions."
---

# Availability

<Picture name="disaster-hot-site" />

A system that is accurate and secure but down during month-end close is not much use. **Availability** is the ability of an information system to be up and usable when it is needed. For a company that bills customers, pays suppliers, and closes its books through its systems, even a few hours of downtime can mean lost revenue, missed deadlines, and broken promises to customers.

This chapter covers how organizations plan for disruptions (business resiliency, continuity plans, disaster recovery plans, and recovery sites), how they keep copies of data and systems (mirroring, replication, and backups), how they decide what to protect first (business impact analysis), and how availability is measured. It ends with how a service auditor evaluates availability controls in a SOC 2® engagement. Expect both recall questions and scenarios that ask whether a backup strategy meets the organization's recovery objectives.

---

## Business Resiliency, Continuity, and Disaster Recovery {/* #business-resiliency-continuity-and-disaster-recovery */}

**Business resiliency** is an organization's ability to anticipate, absorb, respond to, and recover from disruptions, whether the cause is a cyberattack, a storm, an equipment failure, or a pandemic. It is the broad goal. Two plans put it into practice:

| Plan | Scope | Focus | Example Question It Answers |
|---|---|---|---|
| **Business continuity plan (BCP)** | The whole organization | Keeping critical business functions running during and after a disruption: people, processes, facilities | How does **Bear Co.** keep paying employees if its main office floods? |
| **Disaster recovery plan (DRP)** | IT systems and data | Restoring technology (servers, networks, databases, applications) after a disruption | How does **Bear Co.** restore its ERP system and database after a server failure? |

<Picture name="backup-generator-truck" />

The DRP is usually a component of the BCP: the continuity plan says which business functions must keep going, and the recovery plan says how the technology behind them comes back.

When evaluating either plan, ask whether it covers all critical functions and systems, assigns specific people to specific recovery tasks, includes a communication protocol for employees, customers, and regulators, and is updated when systems or personnel change. Above all, ask whether it has been **tested**. Tests range from a tabletop exercise (walking through a scenario in a meeting) to a simulation, to a parallel test (bringing up the recovery site while production keeps running), to a full interruption test (actually switching over). A plan that has never been tested gives false comfort, and exam scenarios often feature a well-written plan that fails the first time it is used.

<MultipleChoice id="MCQ-ISC-00058">

Bear Co. plans to test the disaster recovery plan for its order processing system this quarter. Management wants evidence that the recovery site can actually run the system with current data, but customer orders must keep flowing through the production system throughout the test. Which of the following types of test best meets both goals?

- A tabletop exercise
  > A tabletop exercise walks through a scenario in a meeting. No system is brought up, so it gives no evidence that the recovery site can run the system.
- A simulation
  > A simulation rehearses the response to a staged scenario, but it stops short of processing current data at the recovery site.
- [o] A parallel test
  > A parallel test brings up the system at the recovery site with current data and runs it alongside production, so it shows that the site works without interrupting orders.
- A full interruption test
  > A full interruption test actually switches processing to the recovery site. It is the most realistic test, but it stops production processing, which management has ruled out.

Disaster recovery tests trade realism against disruption. A tabletop exercise and a simulation check that people know the plan; a parallel test shows that the technology works, because the recovery site actually processes current data while production carries on; and a full interruption test shows that the organization can run on the recovery site alone, at the risk of an outage if the switch fails. Bear's goals, real evidence with no interruption, point to the parallel test.

```drawing
id: FIG-ISC-00165
# Only one test gives real evidence and stops nothing
text: A table. Tabletop exercise, Recovery site runs?: No; Orders keep flowing?: Yes. Simulation, Recovery site runs?: No; Orders keep flowing?: Yes. Parallel test, Recovery site runs?: Yes; Orders keep flowing?: Yes. Full interruption test, Recovery site runs?: Yes; Orders keep flowing?: No.
table Type of test | Recovery site runs? | Orders keep flowing?
- Tabletop exercise | No | Yes
- Simulation | No | Yes
- __Parallel test__ | Yes | Yes
- Full interruption test | Yes | No
[phone]
table Type of test | Site runs? | Orders flow?
- Tabletop | No | Yes
- Simulation | No | Yes
- __Parallel__ | Yes | Yes
- Full interruption | Yes | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00059">

Grizzly Inc. is preparing a business continuity plan and a disaster recovery plan for its sales operations. Which of the following items belongs in the business continuity plan rather than in the disaster recovery plan?

- Steps to restore the ERP database from the latest backup
  > Restoring a database is restoring technology, which is the subject of the disaster recovery plan.
- [o] Where staff will take customer orders if the office is closed
  > Keeping a critical business function running, with people, processes, and facilities, is the job of the business continuity plan. The DRP covers bringing back the systems the function uses.
- The recovery site where replacement servers will be started
  > The disaster recovery plan says where processing will resume if the primary site is lost, as part of restoring IT systems and data.
- The order in which network devices and servers are brought back
  > The sequence for restoring network devices and servers is technology recovery, which the disaster recovery plan covers.

Business resiliency is the broad goal, and two plans put it into practice. The business continuity plan covers the whole organization and keeps critical business functions running during and after a disruption, so it deals with people, processes, and facilities, such as where staff will work. The disaster recovery plan, usually a component of the BCP, restores the IT systems and data behind those functions: the backups, the recovery site, and the order in which servers and networks come back.

</MultipleChoice>

### Alternate Processing Sites {/* #alternate-processing-sites */}

A DRP also says **where** processing will resume if the primary site is lost. The choice of recovery site is a trade-off between cost and recovery speed:

| Site | What It Has | Time to Resume | Cost |
|---|---|---|---|
| **Hot site** | A fully equipped facility with current systems and data, ready to take over | Minutes to hours | Highest |
| **Warm site** | Hardware and connections in place, but systems and data must be loaded and brought up to date | Hours to days | Moderate |
| **Cold site** | Space, power, and cooling only; equipment must be delivered and installed | Days to weeks | Lowest |
| **Cloud-based recovery** | Systems and data replicated to a cloud provider and started there on demand (sometimes sold as disaster recovery as a service) | Minutes to hours, depending on the setup | Pay mainly for storage until it is used |

The site must match the recovery objectives set in the business impact analysis, covered below: a system that must be back within 4 hours cannot rely on a cold site. Look at speed first and at price second: of the sites that are fast enough, the cheapest is usually the right one.

```drawing
id: FIG-ISC-00015
# A cold site is too slow when hours count
text: How long four recovery sites take to resume, on a scale of minutes, hours, days, and weeks, beside an objective of 4 hours. A hot site and cloud-based recovery take minutes to hours, so they can meet it. A warm site takes hours to days, and a cold site takes days to weeks, long after the 4 hours have passed.
slide: isc/2.1/sites
svg h=516
<text x="0" y="125" font-weight="500">Hot site</text>
<bar x="548" y="84" width="301" height="56" class="green" />
<text x="0" y="217" font-weight="500">Cloud-based recovery</text>
<bar x="548" y="176" width="301" height="56" class="green" />
<text x="0" y="309" font-weight="500">Warm site</text>
<bar x="843" y="268" width="403" height="56" class="gray" />
<text x="0" y="401" font-weight="500">Cold site</text>
<bar x="1215" y="360" width="388" height="56" class="gray" />
<path d="M440 452H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="595" y="506" text-anchor="middle">Minutes</text>
<path d="M750 442V462" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="905" y="506" text-anchor="middle">Hours</text>
<path d="M1060 442V462" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="1215" y="506" text-anchor="middle">Days</text>
<path d="M1370 442V462" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="1525" y="506" text-anchor="middle">Weeks</text>
<path d="M899 60V452" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="899" y="36" text-anchor="middle" font-weight="500">4-hour objective</text>
[phone]
svg h=702 w=760
<text x="0" y="128" font-weight="500">Hot site</text>
<bar x="66" y="146" width="184" height="50" class="green" />
<text x="0" y="252" font-weight="500">Cloud recovery</text>
<bar x="66" y="270" width="184" height="50" class="green" />
<text x="0" y="376" font-weight="500">Warm site</text>
<bar x="247" y="394" width="247" height="50" class="gray" />
<text x="0" y="500" font-weight="500">Cold site</text>
<bar x="475" y="518" width="238" height="50" class="gray" />
<path d="M0 642H760" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="95" y="696" text-anchor="middle">Minutes</text>
<path d="M190 632V652" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="285" y="696" text-anchor="middle">Hours</text>
<path d="M380 632V652" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="475" y="696" text-anchor="middle">Days</text>
<path d="M570 632V652" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="665" y="696" text-anchor="middle">Weeks</text>
<path d="M281 60V642" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="281" y="36" text-anchor="middle" font-weight="500">4-hour objective</text>
```

<MultipleChoice id="MCQ-ISC-00060">

Kodiak Corp.'s business impact analysis sets a recovery time objective of 4 hours for its billing system, which runs on virtual servers that can be copied to another location. Management wants the lowest-cost recovery arrangement that still meets the objective. Which arrangement best fits?

- A hot site leased for Kodiak's exclusive use
  > A hot site would meet the 4-hour objective, but a fully equipped facility with current systems and data is the most expensive option, so it is not the lowest-cost one.
- A warm site with servers and connections in place
  > At a warm site, systems and data must be loaded and brought up to date, which takes hours to days. It cannot be counted on to meet a 4-hour objective.
- A cold site with space, power, and cooling
  > Equipment must be delivered and installed at a cold site, which takes days to weeks, far longer than 4 hours.
- [o] Cloud-based recovery started on demand
  > Replicated virtual servers can be started at a cloud provider in minutes to hours, and until then Kodiak pays mainly for storage. It meets the objective at the lowest cost.

The recovery site must meet the recovery time objective first, and the cheapest option that does is the best fit. Only a hot site and cloud-based recovery can bring a system back within hours. Of the two, a hot site carries the full cost of a second facility all the time, while cloud-based recovery, sometimes sold as disaster recovery as a service, costs mainly storage until a disaster starts the servers. Kodiak should still test it, because a recovery that has never been started cannot be counted on to finish in 4 hours.

```drawing
id: FIG-ISC-00167
# Of the two that are fast enough, one costs far less
text: A table. Cold site, Back within: Days to weeks; Cost: Lowest. Warm site, Back within: Hours to days; Cost: Moderate. Hot site, Back within: Hours; Cost: Full, all the time. Cloud-based, Back within: Hours; Cost: Mainly storage until a disaster.
table Recovery site | Back within | Cost
- Cold site | Days to weeks | Lowest
- Warm site | Hours to days | Moderate
- Hot site | Hours | Full, all the time
- __Cloud-based__ | __Hours__ | Mainly storage until a disaster
[phone]
table Site | Back within | Cost
- Cold | Days to weeks | Lowest
- Warm | Hours to days | Moderate
- Hot | Hours | Full, always
- __Cloud__ | __Hours__ | Mainly storage
```

</MultipleChoice>

### Protecting the Primary Site {/* #protecting-the-primary-site */}

<Picture name="server-room-cooling" />

A recovery site is the answer to losing the primary site. **Environmental protections** make that loss less likely, and the SOC 2® availability criteria list them beside backups and recovery infrastructure. Power failures are among the most common causes of outages, so the core protections are layered:

| Protection | What It Does |
|---|---|
| **Uninterruptible power supply (UPS)** | Batteries that take over the instant utility power fails and smooth out surges and dips. They last minutes, long enough to ride out a brief interruption, start a generator, or shut systems down in an orderly way |
| **Backup generator** | A fuel-powered generator that starts within seconds to a minute after an outage and can carry the load for hours or days, as long as its fuel lasts |
| **Redundant power paths** | Two utility feeds, or two power supplies in each server on separate circuits, so that one failed component does not stop the equipment |

The UPS and the generator work as a pair. The generator needs time to start, and the UPS carries the load until it does; a UPS alone cannot last through a long outage, and a generator alone leaves a gap in which unprotected servers go down. Other protections deal with heat (redundant cooling and temperature monitoring), fire (smoke detection and suppression, often a clean-agent gas, or sprinklers that keep water out of the pipes until a fire is confirmed), and water (leak sensors and raised floors). Like a recovery plan, each needs testing: a generator that has never run under load, or whose fuel has gone stale, gives the same false comfort as an untested plan.

**Example:** **Bear Co.**'s server room has a UPS that can carry its load for 15 minutes and a generator that starts within 30 seconds. When utility power fails for six hours, the UPS carries the servers for the first 30 seconds and the generator for the rest. Without the generator, the servers would go down after 15 minutes; without the UPS, they would go down the moment the power failed.

<MultipleChoice id="MCQ-ISC-00061">

Kodiak Corp.'s data center loses utility power two or three times a year, usually for several hours, and its billing servers must keep running through each outage without interruption. Which of the following arrangements meets that need?

- A UPS whose batteries carry the load for 30 minutes
  > Batteries bridge brief interruptions and allow an orderly shutdown, but 30 minutes cannot cover an outage of several hours.
- A generator that starts within 30 seconds of an outage
  > The generator can run for hours, but the servers lose power during the seconds it takes to start, which is an interruption.
- [o] A UPS that carries the load until a generator starts
  > The UPS takes over instantly and covers the generator's start-up, and the generator then runs for as long as the outage lasts, so power never drops.
- Two power supplies in each server, both on utility power
  > Dual power supplies protect against the failure of one supply in a server. When the utility fails, both supplies lose power at once.

A UPS and a generator solve different halves of the problem. The UPS has no gap but limited time; the generator has nearly unlimited time but a gap while it starts. Together they keep the servers running from the first instant of an outage to the last. Kodiak should also test the generator under load and keep its fuel supply current, because an untested generator is no more reliable than an untested recovery plan.

```drawing
id: FIG-ISC-00168
# The UPS fills the gap while the generator starts
text: A timeline. Power fails. Generator is running. Power returns. A period: UPS. A period: Generator.
timeline 0..10
- 0 Power fails
- 2.5 Generator is running
- 10 Power returns
- span green 0..2.5 UPS
- span gray 2.5..10 Generator
```

</MultipleChoice>

---

## Mirroring and Replication {/* #mirroring-and-replication */}

**Mirroring** and **replication** keep extra copies of data or systems so that operations can continue, or resume quickly, if the primary fails.

| Technique | How It Works | Effect on Recovery |
|---|---|---|
| **Mirroring** | Maintains an exact, real-time copy on a separate disk or system; every write goes to both copies at once | Near-instant failover with essentially no data loss |
| **Synchronous replication** | Copies each change to a secondary system and confirms it there before the transaction completes | No data loss, but adds delay, so it suits shorter distances |
| **Asynchronous replication** | Copies changes to a secondary system shortly after they occur, often to a distant site | Fast and suits long distances, but the most recent changes can be lost if the primary fails |

The objectives are to minimize downtime through quick failover, to protect against data loss by keeping copies in a separate location, and to support systems that must be highly available. Copies can also share the load of read requests.

<Picture name="twin-data-centers" />

**Example:** **Kingfisher Industries** replicates its financial database to a second data center 200 miles away. When the primary data center loses power during month-end close, the secondary site takes over within minutes and the close continues.

How much asynchronous replication can lose depends on how far behind the second copy runs. If it is 5 seconds behind and customers place 2 orders a second, a failure loses about 5 × 2 = 10 orders. A business that can accept that has no need to make every transaction wait. One that cannot lose a single order needs mirroring or synchronous replication.

Mirroring and replication are not substitutes for backups. They copy everything, including mistakes: if a user deletes a table or ransomware encrypts files, the damage is copied to the mirror too. Only a backup taken before the event lets the organization go back in time.

<MultipleChoice id="MCQ-ISC-00062">

Grizzly Inc. mirrors its accounting database to a second data center in real time and takes a full backup every night at 11 p.m. At 3 p.m. on Tuesday, an administrator's script mistakenly deletes the accounts payable invoice table. What is the best way for Grizzly to recover the deleted data?

- Fail over to the mirror in the second data center
  > Every write goes to both copies at once, so the deletion reached the mirror at the same moment. The mirror has no table either.
- [o] Restore Monday's backup and redo Tuesday's work
  > Only a copy made before the error still holds the table. Restoring Monday night's backup brings it back, and the invoices entered on Tuesday before 3 p.m. must be re-entered or recovered from the database's transaction log.
- Activate the warm site named in the recovery plan
  > A recovery site replaces lost facilities and equipment. Nothing is wrong with Grizzly's equipment, and the data at a warm site would come from the same backups.
- Copy the invoice table back from the mirror
  > The mirror is an exact, real-time copy, so it lost the table when the primary did. There is nothing to copy.

Mirroring and replication protect against the loss of a disk, a server, or a whole site, because a current copy is ready to take over. They do not protect against a bad change: a deletion, a corrupting program, or ransomware is copied to the mirror as faithfully as a good transaction. Only a backup taken before the event lets the organization go back in time, which is why mirroring supplements backups and never replaces them. The day's work lost between the last backup and the error is also why the backup frequency must meet the recovery point objective.

```drawing
id: FIG-ISC-00169
# The mirror copied the deletion, and the backup did not
text: A timeline. Monday, 11 p.m.: Backup with the table. Tuesday, 3 p.m.: Deleted here and in the mirror. A period: Work to enter again.
timeline 0..16
- 0 w=420 Monday, 11 p.m. ;; __Backup with the table__
- 16 w=420 Tuesday, 3 p.m. ;; Deleted here and in the mirror
- span gray 0..16 Work to enter again
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00063">

Kodiak Corp. copies its order database to a secondary data center 1,500 miles away. To keep order entry fast, each change is sent to the secondary site shortly after it is saved at the primary, and transactions do not wait for the secondary to confirm it. Which technique is Kodiak using, and what is its main drawback, respectively?

- Synchronous replication; each transaction waits for the distant site
  > Synchronous replication confirms each change at the secondary before the transaction completes. Kodiak's transactions do not wait for confirmation, which makes its replication asynchronous.
- [o] Asynchronous replication; the latest changes can be lost
  > Copying changes shortly after they occur, without waiting for confirmation, is asynchronous replication. It suits long distances, but changes not yet copied when the primary fails are lost.
- Asynchronous replication; each transaction waits for the distant site
  > The technique is right, but waiting for the distant site is the drawback of synchronous replication. Asynchronous replication avoids that delay.
- Mirroring; a mistaken deletion is copied to the second site
  > Mirroring writes every change to both copies at the same moment. Kodiak's copies are made shortly after each change, so this is replication, not mirroring.

Mirroring keeps an exact, real-time copy. Synchronous replication confirms each change at the secondary before the transaction completes, so no data is lost, but every transaction waits, which suits shorter distances. Asynchronous replication copies changes shortly after they occur, which keeps transactions fast and suits long distances, at the cost of losing the most recent changes if the primary fails. If Kodiak's primary site loses power, the secondary can take over within minutes, missing only the orders saved in the moments before the outage. All three techniques copy mistakes too, which is why none replaces backups.

</MultipleChoice>

### Redundant Disks: RAID {/* #redundant-disks-raid */}

Mirroring can also happen inside a single server. A **redundant array of independent disks (RAID)** spreads data across several disks so that the failure of one disk does not stop the system or lose data. The common levels trade protection against usable space:

| Level | How It Works | Disk Failures It Survives | Space Given Up for Protection |
|---|---|---|---|
| **RAID 0** | Striping: data is split across the disks for speed, with no redundant copy | None | None |
| **RAID 1** | Mirroring: every write goes to two disks | One of the pair | Half |
| **RAID 5** | Striping with parity: parity information spread across the disks lets the array rebuild any one failed disk from the others | Any one | One disk's worth |
| **RAID 6** | Striping with two sets of parity | Any two | Two disks' worth |
| **RAID 10** | Mirrored pairs, striped together | One in each mirrored pair | Half |

**Example:** **Kodiak Corp.** builds an array from five 4 TB disks. As RAID 5 it holds (5 - 1) × 4 TB = 16 TB and keeps running if any one disk fails. As RAID 6 it holds (5 - 2) × 4 TB = 12 TB and survives any two failures. As RAID 0 it would hold all 20 TB and survive none.

Two cautions follow. While a failed disk is being replaced and rebuilt, a RAID 5 array has no protection left, so a second failure before the rebuild finishes loses the data; this is one reason large arrays often use RAID 6. And RAID, like mirroring, is not a backup: a deleted table or an encrypted file is deleted or encrypted on every disk of the array at once.

<MultipleChoice id="MCQ-ISC-00064">

Panda Industries builds a storage array for its accounting database from six 2 TB disks and configures it as RAID 6. How much usable space does the array provide, and how many disks can fail at the same time without losing data, respectively?

- 6 TB; 1
  > This treats RAID 6 as mirrored pairs, which give up half the space and are sure to survive only one failure. RAID 6 uses two disks' worth of parity instead.
- [o] 8 TB; 2
  > RAID 6 gives up two disks' worth of space to its two sets of parity, (6 - 2) × 2 TB = 8 TB, and can rebuild any two failed disks.
- 10 TB; 1
  > This is RAID 5: one disk's worth of parity, (6 - 1) × 2 TB, and protection against one failure. RAID 6 keeps a second set of parity.
- 12 TB; 0
  > This is RAID 0, striping with no parity, which uses all six disks for data and loses everything if any disk fails.

RAID 5 and RAID 6 stripe data across all the disks and add parity: one disk's worth for RAID 5 and two for RAID 6. Panda's six 2 TB disks give 12 TB of raw space, of which RAID 6 uses 4 TB for parity, leaving 8 TB, and any two disks can fail without losing data. The extra protection matters most during a rebuild, when a RAID 5 array would have none left.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00065">

One disk in Grizzly Inc.'s four-disk RAID 5 array fails on Monday, and the replacement disk arrives on Thursday. Which of the following statements describes the array from Monday to Thursday?

- [o] It runs, but a second failure would lose the data.
  > RAID 5's single set of parity lets the array rebuild the failed disk's data from the other three. With the parity already in use, nothing is left to cover a second failure.
- It runs and can survive one more disk failure.
  > Surviving two failures takes RAID 6, which keeps two sets of parity. RAID 5 can lose only one disk.
- It stops until the new disk is installed and rebuilt.
  > RAID exists so that a disk failure does not stop the system. The array keeps serving data, working out the missing disk's share from parity.
- It has lost the data stored on the failed disk.
  > That would be true of RAID 0, which has no redundancy. RAID 5 can rebuild a failed disk's data from parity on the others.

A RAID 5 array runs on after one disk fails, working out the missing data from parity as it is read, but it runs without protection until a new disk is installed and rebuilt. For three days Grizzly's database depends on all three remaining disks, and a second failure would lose the array. That exposure is why spare disks are often kept on hand, why large arrays use RAID 6, and why the array still needs backups, which also protect against the deletions and corruption that RAID copies to every disk.

</MultipleChoice>

---

## Business Impact Analysis (BIA) {/* #business-impact-analysis-bia */}

<Picture name="domino-of-downtime" />

A **business impact analysis (BIA)** identifies an organization's critical business functions and estimates what a disruption to each would cost. The BIA drives the rest of availability planning: what to protect, how fast it must come back, and how much to spend.

The steps are:

1. **Identify critical business functions** and the systems they depend on.
2. **Assess the impact of disruption** on each function: financial, operational, legal, and reputational, and how that impact grows over time.
3. **Set recovery objectives** for each function, including how long it can be down and how much data it can afford to lose.
4. **Identify the resources** (technology, people, facilities) needed to recover within those objectives.
5. **Prioritize recovery** so the most critical functions come back first.

Three metrics come out of the BIA:

| Metric | Definition | Example |
|---|---|---|
| **Recovery time objective (RTO)** | The longest acceptable time to restore a function after a disruption | Bear Co.'s payroll system has an RTO of 24 hours |
| **Recovery point objective (RPO)** | The largest acceptable amount of data loss, measured in time | Bear Co.'s financial database has an RPO of 1 hour, so it must be backed up or replicated at least hourly |
| **Maximum tolerable downtime (MTD)** | The total time a function can be unavailable before the damage becomes severe or irreversible | Bear Co.'s online sales system has an MTD of 72 hours |

The RTO can be no longer than the MTD, and is usually set shorter, since recovery has to finish before the damage becomes intolerable.

```drawing
id: FIG-ISC-00016
# RPO looks back from the failure, RTO looks ahead
text: A time line around a system failure. The recovery point objective (RPO) reaches back from the failure to the last backup: the most data the function may lose. The recovery time objective (RTO) reaches ahead to the time the system is back up: the longest it may take to restore. The maximum tolerable downtime (MTD) reaches further ahead, to the limit when the damage becomes severe, so the RTO can be no longer than the MTD.
slide: isc/2.1/clocks
svg h=396
<text x="10" y="36" font-weight="500">RPO</text>
<text class="ax" x="102" y="36">The most data to lose</text>
<bar x="10" y="64" width="520" height="56" class="dark" />
<text x="550" y="36" font-weight="500" fill="var(--green-text)">RTO</text>
<text class="ax" x="642" y="36">The longest time to restore</text>
<bar x="550" y="64" width="590" height="56" class="green" />
<text x="550" y="196" font-weight="500">MTD</text>
<text class="ax" x="650" y="196">The limit, when damage turns severe</text>
<bar x="550" y="224" width="1110" height="56" class="gray" />
<path d="M0 330H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M540 54V330" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<circle cx="10" cy="330" r="10" fill="var(--text)" />
<text class="ax" x="10" y="384">Last backup</text>
<circle cx="540" cy="330" r="10" fill="var(--text)" />
<text x="540" y="384" text-anchor="middle" font-weight="500">System fails</text>
<circle cx="1140" cy="330" r="10" fill="var(--text)" />
<text class="ax" x="1140" y="384" text-anchor="middle">Restored</text>
<circle cx="1660" cy="330" r="10" fill="var(--text)" />
<text class="ax" x="1670" y="384" text-anchor="end">Too late</text>
[phone]
svg h=496 w=760
<text x="0" y="36">RPO, the most data to lose</text>
<bar x="10" y="60" width="302" height="50" class="dark" />
<text x="332" y="170">RTO, time to restore</text>
<bar x="328" y="194" width="192" height="50" class="green" />
<text x="332" y="304">MTD, the limit</text>
<bar x="328" y="328" width="420" height="50" class="gray" />
<path d="M0 430H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M320 50V430" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<circle cx="10" cy="430" r="10" fill="var(--text)" />
<text class="ax" x="10" y="484">Last backup</text>
<circle cx="320" cy="430" r="10" fill="var(--text)" />
<text x="320" y="484" text-anchor="middle" font-weight="500">Failure</text>
<circle cx="520" cy="430" r="10" fill="var(--text)" />
<text class="ax" x="520" y="484" text-anchor="middle">Restored</text>
<circle cx="748" cy="430" r="10" fill="var(--text)" />
<text class="ax" x="758" y="484" text-anchor="end">Too late</text>
```

:::tip[Exam Tip]

Recovery objectives drive the backup and recovery design. With an RPO of 1 hour, a nightly backup is not enough. With an RTO of 4 hours, the recovery process must be able to restore the system within 4 hours. A mismatch between the stated objectives and the actual practice is the most common availability deficiency on the exam.

:::

<MultipleChoice id="MCQ-ISC-00066">

Polar Inc.'s order processing system has a recovery time objective (RTO) of 8 hours and a maximum tolerable downtime of 72 hours. Its leased recovery facility has servers and network connections, but loading applications and restoring backups there takes about two days. What type of recovery site is this, and does it meet the RTO, respectively?

- Hot site; yes
  > A hot site is ready to take over with current systems and data. This facility has hardware but needs about two days of loading and restoring, so it is not a hot site.
- Cold site; no
  > A cold site has only space, power, and cooling, and equipment must be delivered and installed. This facility already has servers and network connections.
- Warm site; yes
  > The site type is right, but about two days of recovery is far longer than the 8-hour RTO. Finishing within the 72-hour maximum tolerable downtime does not meet the RTO.
- [o] Warm site; no
  > Hardware and connections are in place, but systems and data must be loaded, which makes it a warm site. About two days of recovery cannot meet an 8-hour RTO.

A hot site has current systems and data and takes over in minutes to hours; a warm site has hardware and connections, but systems and data must be loaded, which takes hours to days; a cold site has only space, power, and cooling, and takes days to weeks. Polar's facility is a warm site. The RTO set in the business impact analysis is the longest acceptable time to restore the function, and the recovery design must meet it, not merely the maximum tolerable downtime. Recovery in about two days misses the 8-hour RTO, a design deficiency in the plan. Polar needs a hot site or cloud-based recovery that can bring the system back within hours.

```drawing
id: FIG-ISC-00173
# Inside the outer limit, but far past the objective
text: Bars to compare. Recovery time objective: 8 hours. Recovery at the warm site: About 2 days. Maximum tolerable downtime: 72 hours.
stack max=72 Recovery time objective
- gray 8 8 hours
stack max=72 Recovery at the warm site
- green 48 __About 2 days__
stack max=72 Maximum tolerable downtime
- gray 72 72 hours
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00067">

Polar Inc.'s business impact analysis lists these recovery objectives:

| System | Recovery time objective | Recovery point objective | Maximum tolerable downtime |
|---|---|---|---|
| Payroll | 24 hours | 4 hours | 72 hours |
| Accounts payable | 8 hours | 15 minutes | 48 hours |
| General ledger | 48 hours | 1 hour | 24 hours |
| Fixed assets | 72 hours | 168 hours | 240 hours |

Which system's objectives must be revised?

- [o] General ledger
  > Its recovery time objective of 48 hours is longer than its maximum tolerable downtime of 24 hours, so a recovery that meets the objective could still finish after the damage has become severe.
- Payroll
  > A 24-hour recovery time objective fits well within 72 hours of maximum tolerable downtime, and a 4-hour recovery point objective is consistent with both.
- Fixed assets
  > The recovery point objective is longer than the recovery time objective, but the two measure different things, data loss and downtime, so neither limits the other. A week of data loss may be acceptable for a system that changes rarely.
- Accounts payable
  > A short recovery point objective with a longer recovery time objective is consistent: it calls for near-continuous replication, while restoring the system may take 8 hours, well within the 48-hour limit.

The business impact analysis sets objectives for each function, and they must fit together. The maximum tolerable downtime is the outer limit, so the recovery time objective can be no longer and is usually shorter, to leave a margin. The recovery point objective is a separate measure, the data the function can afford to lose, and it sets how often data must be backed up or replicated rather than how fast the system must come back. Only the general ledger breaks the rule: its recovery time objective must come down below 24 hours, or its maximum tolerable downtime must be reconsidered.

```drawing
id: FIG-ISC-00174
# The general ledger's objective runs past its limit
text: Columns. Payroll: 24 (Recovery time objective, in hours), 72 (Maximum tolerable downtime, in hours). Accounts payable: 8 (Recovery time objective, in hours), 48 (Maximum tolerable downtime, in hours). General ledger: 48 (Recovery time objective, in hours), 24 (Maximum tolerable downtime, in hours). Fixed assets: 72 (Recovery time objective, in hours), 240 (Maximum tolerable downtime, in hours).
columns h=360
- (legend) green Recovery time objective, in hours
- (legend) gray Maximum tolerable downtime, in hours
- Payroll | 24 | 72
- Accounts payable | 8 | 48
- __General ledger__ | 48 | 24
- Fixed assets | 72 | 240
[phone]
table Hours | Objective | Limit
- Payroll | 24 | 72
- Accounts payable | 8 | 48
- __General ledger__ | 48 | 24
- Fixed assets | 72 | 240
```

</MultipleChoice>

---

## Measures of System Availability {/* #measures-of-system-availability */}

<Picture name="contract" />

Availability is usually measured against a **service level agreement (SLA)** between the organization and its IT provider, internal or external. Two measures named in the blueprint are the building blocks:

- **Agreed service time** is the period during which the system is supposed to be available, such as 24 hours a day or business hours only.
- **Downtime** is the time the system is unavailable during the agreed service time.

From these, availability is expressed as a percentage:

$$
\text{Availability} = \frac{\text{Agreed service time} - \text{Downtime}}{\text{Agreed service time}} \times 100\%
$$

**Example:** **Bear Co.**'s SLA with its cloud provider promises 99.9% availability, around the clock. A 30-day month has 720 hours, so the provider may be down for no more than 720 × 0.1% = 0.72 hours, about 43 minutes. If the system is down for 2 hours during month-end close, the provider has missed its commitment: actual availability is (720 - 2) ÷ 720 = 99.72%.

Only time inside the agreed service time counts. If an SLA covers business hours only, an outage at 2 a.m. or maintenance scheduled for a Sunday is not downtime under it, and the denominator is the business hours, not every hour of the month.

```drawing
id: FIG-ISC-00017
# Two hours down breaks a 99.9% promise
text: Bear Co.'s 30-day month of 720 hours. At 99.9% availability, the provider may be down for about 43 minutes. The system was down for 2 hours, which leaves actual availability at 99.72%, so the provider missed its commitment.
slide: isc/2.4/nines
stack max=120 Allowed at 99.9%
- green 43 43 minutes ;; of a 720-hour month
stack max=120 Bear Co.'s month-end close
- dark 120 2 hours ;; 99.72% available
```

A percentage also leaves things out, so read the rest of the agreement:

- **How long one outage may last.** Over a year of 8,760 hours, 99.9% allows 8.76 hours of downtime. That could be many short interruptions or a single outage of more than 8 hours, which would be a disaster for a system that must be back within 4. The agreement needs both numbers: the percentage and the longest single outage.
- **What counts as down.** Agreements differ on whether a system that is too slow to use is down, whether planned maintenance is left out, and whether the clock starts when the system fails or when the customer reports it.
- **Whose record is used.** The provider usually measures itself. The customer should compare the provider's report with its own record of outages, such as help desk calls, before it relies on the percentage. Many agreements give a credit for a missed month only to a customer that asks for it.

Two related measures describe reliability. **Mean time between failures (MTBF)** is the average time a system runs between failures (higher is better). **Mean time to repair (MTTR)** is the average time to restore it after a failure (lower is better).

<MultipleChoice id="MCQ-ISC-00068">

Grizzly Inc.'s service level agreement with its payroll software provider sets the agreed service time as 8 a.m. to 6 p.m., Monday through Friday. During a four-week period with 20 business days, the system was unavailable for a total of 5 hours, in two outages, during those hours. It was also unavailable for 15 hours on a Sunday for scheduled maintenance. What was the system's availability for the period?

- 90.00%
  > This counts the 15 hours of Sunday maintenance as downtime: (200 - 20) ÷ 200. Sunday is outside the agreed service time, so those hours are not downtime under the SLA.
- 97.02%
  > This measures against every hour of the four weeks (672 hours) and counts all 20 hours of outage. The SLA promises availability only during business hours, so the agreed service time is 200 hours.
- [o] 97.50%
  > Agreed service time is 10 hours × 20 days = 200 hours, and downtime within it is 5 hours, so availability is (200 - 5) ÷ 200 = 97.50%.
- 99.26%
  > This divides by all 672 hours of the four weeks: (672 - 5) ÷ 672. The agreed service time is only the 200 business hours, so the denominator is too large.

Availability is (agreed service time - downtime) ÷ agreed service time. The SLA sets the agreed service time at 10 hours a day for 20 business days, or 200 hours. Downtime is the time the system is unavailable during the agreed service time, so the 5 hours of weekday outages count and the Sunday maintenance does not: (200 - 5) ÷ 200 = 97.50%. The two outages averaging 2.5 hours each describe the mean time to repair, a reliability measure, not the availability percentage.

```drawing
id: FIG-ISC-00175
# Sunday's maintenance is outside the hours that count
text: Bars to compare. Agreed service time: 200 hours: 195 hours (available) and 5 hours (down). Sunday: 15 hours (not part of the agreement).
stack max=200 Agreed service time: 200 hours
- gray 195 195 hours ;; Available
- green 5 5 hours ;; Down
stack max=200 Sunday
- (hatch) 15 15 hours ;; Not part of the agreement
```

</MultipleChoice>

### Availability from MTBF and MTTR {/* #availability-from-mtbf-and-mttr */}

<Picture name="truck-repair" />

MTBF and MTTR combine into another way to state availability. Over a long period, a system alternates between running, on average for the MTBF, and being repaired, on average for the MTTR, so the share of time it is up is:

$$
\text{Availability} = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}
$$

**Example:** **Kodiak Corp.**'s order system runs an average of 396 hours between failures and takes an average of 4 hours to restore. Its availability is 396 ÷ (396 + 4) = 396 ÷ 400 = 99%.

The formula shows the two ways to raise availability. Fewer failures raise the MTBF: more reliable hardware, redundant components, and disciplined change management. Faster repairs lower the MTTR: monitoring that detects a failure at once, spare parts on hand, documented recovery procedures, and automatic failover. Halving Kodiak's repair time to 2 hours raises availability to 396 ÷ 398, about 99.50%, exactly what doubling the MTBF to 792 hours would achieve (792 ÷ 796). Cutting repair time is often the cheaper route.

```drawing
id: FIG-ISC-00018
# Halving the repairs helps as much as doubling the runs
text: Kodiak Corp.'s order system alternates between running and being repaired. Today it runs an average of 396 hours and takes 4 hours to repair, so it is available 99% of the time. Repairs of 2 hours raise that to about 99.50%, and so would runs of 792 hours with repairs of 4.
slide: isc/2.4/runs
svg h=362
<text x="0" y="36" font-weight="500">Today</text>
<text class="ax" x="0" y="82">Runs 396 hours, repaired in 4</text>
<bar x="560" y="16" width="131" height="56" class="gray" />
<rect x="701" y="16" width="44" height="56" fill="var(--text)" />
<bar x="755" y="16" width="131" height="56" class="gray" />
<rect x="896" y="16" width="44" height="56" fill="var(--text)" />
<bar x="950" y="16" width="131" height="56" class="gray" />
<rect x="1091" y="16" width="44" height="56" fill="var(--text)" />
<bar x="1145" y="16" width="131" height="56" class="gray" />
<rect x="1286" y="16" width="44" height="56" fill="var(--text)" />
<text x="1680" y="58" text-anchor="end" font-weight="500">99% available</text>
<text x="0" y="172" font-weight="500">Faster repairs</text>
<text class="ax" x="0" y="218">Runs 396 hours, repaired in 2</text>
<bar x="560" y="152" width="156" height="56" class="gray" />
<rect x="726" y="152" width="19" height="56" fill="var(--text)" />
<bar x="755" y="152" width="156" height="56" class="gray" />
<rect x="921" y="152" width="19" height="56" fill="var(--text)" />
<bar x="950" y="152" width="156" height="56" class="gray" />
<rect x="1116" y="152" width="19" height="56" fill="var(--text)" />
<bar x="1145" y="152" width="156" height="56" class="gray" />
<rect x="1311" y="152" width="19" height="56" fill="var(--text)" />
<text x="1680" y="194" text-anchor="end" font-weight="500" fill="var(--green-text)">99.50% available</text>
<text x="0" y="308" font-weight="500">Fewer failures</text>
<text class="ax" x="0" y="354">Runs 792 hours, repaired in 4</text>
<bar x="560" y="288" width="326" height="56" class="gray" />
<rect x="896" y="288" width="44" height="56" fill="var(--text)" />
<bar x="950" y="288" width="326" height="56" class="gray" />
<rect x="1286" y="288" width="44" height="56" fill="var(--text)" />
<text x="1680" y="330" text-anchor="end" font-weight="500" fill="var(--green-text)">99.50% available</text>
[phone]
svg h=534 w=760
<text x="0" y="36" font-weight="500">Today</text>
<text x="760" y="36" text-anchor="end" font-weight="500">99% available</text>
<bar x="0" y="62" width="136" height="46" class="gray" />
<rect x="146" y="62" width="34" height="46" fill="var(--text)" />
<bar x="190" y="62" width="136" height="46" class="gray" />
<rect x="336" y="62" width="34" height="46" fill="var(--text)" />
<bar x="380" y="62" width="136" height="46" class="gray" />
<rect x="526" y="62" width="34" height="46" fill="var(--text)" />
<bar x="570" y="62" width="136" height="46" class="gray" />
<rect x="716" y="62" width="34" height="46" fill="var(--text)" />
<text class="ax sm" x="0" y="150">Runs 396 hours, repaired in 4</text>
<text x="0" y="226" font-weight="500">Faster repairs</text>
<text x="760" y="226" text-anchor="end" font-weight="500" fill="var(--green-text)">99.50% available</text>
<bar x="0" y="252" width="156" height="46" class="gray" />
<rect x="166" y="252" width="14" height="46" fill="var(--text)" />
<bar x="190" y="252" width="156" height="46" class="gray" />
<rect x="356" y="252" width="14" height="46" fill="var(--text)" />
<bar x="380" y="252" width="156" height="46" class="gray" />
<rect x="546" y="252" width="14" height="46" fill="var(--text)" />
<bar x="570" y="252" width="156" height="46" class="gray" />
<rect x="736" y="252" width="14" height="46" fill="var(--text)" />
<text class="ax sm" x="0" y="340">Runs 396 hours, repaired in 2</text>
<text x="0" y="416" font-weight="500">Fewer failures</text>
<text x="760" y="416" text-anchor="end" font-weight="500" fill="var(--green-text)">99.50% available</text>
<bar x="0" y="442" width="326" height="46" class="gray" />
<rect x="336" y="442" width="34" height="46" fill="var(--text)" />
<bar x="380" y="442" width="326" height="46" class="gray" />
<rect x="716" y="442" width="34" height="46" fill="var(--text)" />
<text class="ax sm" x="0" y="530">Runs 792 hours, repaired in 4</text>
```

This figure describes how reliable a system is over time. Whether a provider met its SLA in a given month is still measured as shown above, from the downtime that fell within the agreed service time.

To choose between fewer failures and faster repairs, put both in dollars. Suppose a **Bear Co.** system fails 10 times a year, takes 10 hours to repair each time, and costs the company \$500 for each hour that it is down, or \$50,000 a year:

| Change | Hours Down in a Year | Saves | Costs a Year |
|---|---:|---:|---:|
| Better hardware: 5 failures of 10 hours | 50 | \$25,000 | \$30,000 |
| A second server that takes over: 10 failures of 2 hours | 20 | \$40,000 | \$15,000 |

The second server is the better buy, although the system still fails as often as before.

<MultipleChoice id="MCQ-ISC-00069">

Polar Inc.'s payroll server runs an average of 950 hours between failures, and each failure takes an average of 50 hours to repair, mostly while waiting for parts. Using these averages, what is the server's availability?

- 5.00%
  > This is the share of time the server is down, 50 ÷ 1,000. Availability is the share of time it is up.
- 90.00%
  > This subtracts the repair time from the running time as well as adding it to the cycle, (950 - 50) ÷ 1,000. All 950 hours are running time.
- 94.74%
  > This applies the SLA formula with the MTBF as the agreed service time, (950 - 50) ÷ 950. The repair hours are not part of the 950 running hours; each cycle lasts 950 + 50 = 1,000 hours.
- [o] 95.00%
  > Each cycle is 950 hours up and 50 hours down, so the server is available 950 ÷ (950 + 50) = 95.00% of the time.

Availability from reliability measures is MTBF ÷ (MTBF + MTTR). Polar's server runs 950 hours, then is down 50 hours, so it is up 950 of every 1,000 hours, or 95.00%. The detail that most of the repair time is spent waiting for parts points to the cheapest fix: keeping spare parts on hand would cut the MTTR, and cutting it to 10 hours would raise availability to 950 ÷ 960, about 98.96%.

```drawing
id: FIG-ISC-00176
# Each cycle is 1,000 hours, and 50 of them are repairs
text: A bar. One cycle: 950 + 50 hours: 950 hours (running: 95%) and 50 hours (in repair).
stack max=1000 One cycle: 950 + 50 hours
- gray 950 950 hours ;; Running: 95%
- green 50 50 hours ;; In repair
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00070">

Kodiak Corp.'s warehouse system runs an average of 490 hours between failures and takes an average of 10 hours to repair, for availability of 98%. IT can fund one of four projects. Which project would raise the system's availability the most?

- Raise the MTBF from 490 to 990 hours
  > Doubling the time between failures sounds like the biggest change, but it gives 990 ÷ 1,000 = 99.00%, less than cutting each repair to 4 hours.
- [o] Cut the MTTR from 10 to 4 hours
  > Availability becomes 490 ÷ (490 + 4) = 490 ÷ 494, about 99.19%, the highest of the four.
- Raise the MTBF from 490 to 740 hours
  > This gives 740 ÷ 750, about 98.67%. A 50% gain in MTBF removes less downtime than cutting each repair by 6 hours.
- Cut the MTTR from 10 to 7 hours
  > This gives 490 ÷ 497, about 98.59%, the smallest of the four improvements.

Availability is MTBF ÷ (MTBF + MTTR), so work out each option: 990 ÷ 1,000 = 99.00%; 490 ÷ 494, about 99.19%; 740 ÷ 750, about 98.67%; and 490 ÷ 497, about 98.59%. Cutting the repair time to 4 hours wins, even though doubling the MTBF sounds like the bigger change. Doubling the MTBF halves the share of time spent on repairs, from 2% to 1%, but cutting each repair from 10 hours to 4 brings it lower still, to about 0.81%.

```drawing
id: FIG-ISC-00177
# A quick repair beats a long run between failures
text: Columns for the share of the time spent on repairs. It is 2% today, 1% with an MTBF of 990 hours, and 0.81% with an MTTR of 4 hours, the smallest. It is 1.33% with an MTBF of 740 hours and 1.41% with an MTTR of 7 hours. The rest of the time is availability.
columns h=340
- gray Today | 2%
- gray MTBF // to 990 hours | 1%
- green MTTR // to 4 hours | 0.81%
- gray MTBF // to 740 hours | 1.33%
- gray MTTR // to 7 hours | 1.41%
small Share of the time spent on repairs. The rest is availability.
[phone]
table Project | Time in repair
- Today | 2.00%
- MTBF to 990 hours | 1.00%
- __MTTR to 4 hours__ | 0.81%
- MTBF to 740 hours | 1.33%
- MTTR to 7 hours | 1.41%
```

</MultipleChoice>

---

## Data Backup Types {/* #data-backup-types */}

A **backup** is a copy of data kept so it can be restored after loss or corruption. The type of backup determines how long the backup takes, how much storage it uses, and how long a restore takes.

| Backup Type | What It Copies | Backup Time | Restore Process | Storage |
|---|---|---|---|---|
| **Full** | All data | Longest | Fastest: restore one backup set | Most |
| **Incremental** | Data changed since the **last backup of any type** | Shortest | Slowest: restore the last full backup, then every incremental since, in order | Least |
| **Differential** | Data changed since the **last full backup** | Moderate, and grows each day | Moderate: restore the last full backup, then only the latest differential | Moderate |

The difference is easiest to see over a week. Suppose **Polar Inc.** takes a full backup on Sunday night and a partial backup every other night:

| Night | If the Partial Backups Are Incremental | If the Partial Backups Are Differential |
|---|---|---|
| Sunday | Full backup of everything | Full backup of everything |
| Monday | Changes since Sunday | Changes since Sunday |
| Tuesday | Changes since Monday | Changes since Sunday |
| Wednesday | Changes since Tuesday | Changes since Sunday |

If the system fails on Thursday morning, the incremental approach requires restoring Sunday's full backup and then Monday's, Tuesday's, and Wednesday's incrementals, in order. The differential approach requires only Sunday's full backup and Wednesday's differential.

```drawing
id: FIG-ISC-00019
# Four backups to restore, or only two
text: Polar Inc.'s backups from Sunday to Wednesday, before a failure on Thursday morning. Each starts with a full backup on Sunday night. Each incremental backup holds one day of changes, so all four must be restored in order: Sunday's full backup, then Monday's, Tuesday's, and Wednesday's. Each differential backup holds every change since Sunday and grows, so only two are needed: Sunday's full backup and Wednesday's.
svg h=392
<text x="0" y="36" font-weight="500">Incremental</text>
<text class="ax" x="0" y="82">Restore all four, in order</text>
<column x="0" y="130" width="172" height="200" class="green" />
<text class="sm" x="86" y="382" text-anchor="middle">Sunday</text>
<column x="196" y="284" width="172" height="46" class="green" />
<text class="sm" x="282" y="382" text-anchor="middle">Monday</text>
<column x="392" y="284" width="172" height="46" class="green" />
<text class="sm" x="478" y="382" text-anchor="middle">Tuesday</text>
<column x="588" y="284" width="172" height="46" class="green" />
<text class="sm" x="674" y="382" text-anchor="middle">Wednesday</text>
<path d="M0 330H760" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="910" y="36" font-weight="500">Differential</text>
<text class="ax" x="910" y="82">Restore only two</text>
<column x="910" y="130" width="172" height="200" class="green" />
<text class="sm" x="996" y="382" text-anchor="middle">Sunday</text>
<column x="1106" y="284" width="172" height="46" class="gray" />
<text class="sm" x="1192" y="382" text-anchor="middle">Monday</text>
<column x="1302" y="238" width="172" height="92" class="gray" />
<text class="sm" x="1388" y="382" text-anchor="middle">Tuesday</text>
<column x="1498" y="192" width="172" height="138" class="green" />
<text class="sm" x="1584" y="382" text-anchor="middle">Wednesday</text>
<path d="M910 330H1670" fill="none" stroke="var(--text)" stroke-width="3" />
[phone]
svg h=850 w=760
<text x="0" y="36" font-weight="500">Incremental</text>
<text class="ax" x="0" y="82">Restore all four, in order</text>
<column x="0" y="130" width="178" height="200" class="green" />
<text class="sm" x="89" y="382" text-anchor="middle">Sunday</text>
<column x="194" y="284" width="178" height="46" class="green" />
<text class="sm" x="283" y="382" text-anchor="middle">Monday</text>
<column x="388" y="284" width="178" height="46" class="green" />
<text class="sm" x="477" y="382" text-anchor="middle">Tuesday</text>
<column x="582" y="284" width="178" height="46" class="green" />
<text class="sm" x="671" y="382" text-anchor="middle">Wednesday</text>
<path d="M0 330H760" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="0" y="486" font-weight="500">Differential</text>
<text class="ax" x="0" y="532">Restore only two</text>
<column x="0" y="580" width="178" height="200" class="green" />
<text class="sm" x="89" y="832" text-anchor="middle">Sunday</text>
<column x="194" y="734" width="178" height="46" class="gray" />
<text class="sm" x="283" y="832" text-anchor="middle">Monday</text>
<column x="388" y="688" width="178" height="92" class="gray" />
<text class="sm" x="477" y="832" text-anchor="middle">Tuesday</text>
<column x="582" y="642" width="178" height="138" class="green" />
<text class="sm" x="671" y="832" text-anchor="middle">Wednesday</text>
<path d="M0 780H760" fill="none" stroke="var(--text)" stroke-width="3" />
```

So the type of backup decides how long a restore takes, which matters for the recovery time objective. How often the backups run decides how much can be lost, which matters for the recovery point objective.

**Example:** Polar Inc.'s system must be back within 7 hours. Its full backup holds 500 GB, and another 30 GB changed from Monday to Wednesday. Each backup set takes half an hour to find and load, and data copies back at 100 GB an hour:

| Plan | Sets to Load | Data to Copy | Time to Restore |
|---|---|---|---|
| A full backup every night | 1, or 0.5 hours | 500 GB, or 5 hours | 5.5 hours |
| Differential | 2, or 1 hour | 530 GB, or 5.3 hours | 6.3 hours |
| Incremental | 4, or 2 hours | 530 GB, or 5.3 hours | 7.3 hours, too late |

All three plans lose the same data, whatever was entered since Wednesday night, because all three run once a night. Losing less takes more frequent backups, not another type.

<MultipleChoice id="MCQ-ISC-00071">

Bear Co. takes a full backup of its general ledger database every Saturday night and an incremental backup every other night. The database is corrupted on Wednesday afternoon. Which backups must Bear restore to recover the data as of Tuesday night?

- [o] Saturday's full backup and all three incrementals, in order
  > Each incremental holds only the changes since the previous backup of any type, so Bear needs the full backup and then the Sunday, Monday, and Tuesday incrementals, applied in order.
- Saturday's full backup and only Tuesday's incremental
  > The full backup plus only the latest partial backup works for differential backups, which hold every change since the last full backup. Tuesday's incremental holds only Tuesday's changes.
- The Sunday, Monday, and Tuesday incrementals, without Saturday's full backup
  > Incrementals hold only changes. Without the full backup underneath them, all the data that did not change during the week would be missing.
- Saturday's full backup alone
  > Restoring only the full backup loses every change made from Sunday through Tuesday, which the incrementals hold.

An incremental backup copies only what changed since the last backup of any type, so it is the fastest to take and uses the least storage, but the restore is the slowest: the last full backup, then every incremental since, in order. Bear restores Saturday's full backup and then the Sunday, Monday, and Tuesday incrementals. Under a differential scheme it would need only Saturday's full backup and Tuesday's differential. Either way, the work entered on Wednesday before the corruption is lost unless Bear also backs up during the day, which is why the backup frequency must meet the recovery point objective.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00072">

Polar Inc. takes a full backup of its 400 GB accounting database every Sunday night and a differential backup every other night. Users change 10 GB of data on Monday, 6 GB on Tuesday, and 8 GB on Wednesday, each day in different records. How much data does Wednesday night's differential backup copy?

- 8 GB
  > This is what an incremental backup would copy: the changes since the last backup of any type, Tuesday night's. A differential copies everything changed since the last full backup.
- 16 GB
  > This is Tuesday night's differential, the changes through Tuesday. Wednesday night's also includes Wednesday's 8 GB.
- [o] 24 GB
  > A differential copies all data changed since the last full backup, Sunday's: 10 GB + 6 GB + 8 GB = 24 GB.
- 400 GB
  > This is the size of a full backup. A differential copies only the data changed since the last full backup.

A differential backup copies everything changed since the last full backup, so it grows each night until the next full backup: 10 GB on Monday, 16 GB on Tuesday, and 24 GB on Wednesday. An incremental backup copies only the changes since the previous backup of any type, 8 GB on Wednesday, which is quicker to take but means restoring every incremental in order. To restore the database on Thursday morning, Polar needs only Sunday's full backup and Wednesday's 24 GB differential.

```drawing
id: FIG-ISC-00179
# Each differential holds every change since Sunday
text: Bars to compare. Monday night's differential backup holds Monday's 10 GB. Tuesday night's holds 16 GB: Monday's 10 GB and Tuesday's 6 GB. Wednesday night's holds 24 GB: the same two and Wednesday's 8 GB.
stack max=24 Monday night: 10 GB
- gray 10 10 GB ;; Monday
stack max=24 Tuesday night: 16 GB
- gray 10 10 GB ;; Monday
- gray 6 6 GB ;; Tuesday
stack max=24 Wednesday night: __24 GB__
- gray 10 10 GB ;; Monday
- gray 6 6 GB ;; Tuesday
- green 8 8 GB ;; Wednesday
```

</MultipleChoice>

### Recovery Considerations {/* #recovery-considerations */}

<Picture name="restore-test" />

Choosing a backup type is only part of the design. When evaluating a backup strategy, ask:

- **Does the backup frequency meet the RPO?** With a 4-hour RPO, nightly backups leave a gap.
- **Are backups stored in a separate location?** A backup on the same server, or in the same building, does not survive a site-level disaster. Keeping at least one copy offline or unchangeable also protects it from ransomware.
- **Are restores tested?** An untested backup may be incomplete, corrupted, or impossible to restore.
- **Are backups encrypted?** Backup media holding sensitive data need the same protection as the original.
- **Is the restore procedure documented?** Staff must know how to recover, and the procedure itself should be tested.

**Example:** **Illini Security** states an RPO of 1 hour for its billing system but backs it up once a day. The backup strategy is not designed to meet the objective, so this is a design deficiency, however reliably the daily backup runs.

Backups can also stop without anyone noticing, so three controls go with every schedule: an alert to a person when a backup fails or does not run, a second run of each one that failed, and regular test restores that compare what came back with the original. **GitLab**, which hosts software code for other companies, lost data in January 2017 when an engineer who meant to clear a secondary database ran the command on the live one. About 300 GB was gone within seconds. The replication was there for failover, not for undoing a mistake. The regular backups had been failing, and the emails that said so were being rejected, so nobody knew. GitLab restored a copy that an engineer had happened to make by hand about six hours earlier, and the changes made after it were lost ([its own account](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)).

<MultipleChoice id="MCQ-ISC-00073">

Panda Industries' billing system has a recovery point objective of 4 hours and a recovery time objective of 12 hours. IT takes an encrypted full backup at midnight each night and copies it to another region. A test restore last quarter took 6 hours. Which of the following changes is needed to meet the objectives?

- [o] Back up the changes at least every 4 hours
  > A nightly backup can leave up to 24 hours of billing data unprotected, six times the 4-hour objective. Incremental backups or replication at least every 4 hours close the gap.
- Switch the nightly backup from full to differential
  > A differential backup changes what each backup copies, not how often backups run. Backups once a night would still miss the 4-hour objective.
- Keep a second copy of each backup in the main office
  > The encrypted copy in another region already survives a site-level disaster. A second local copy does not change how much data could be lost.
- Test restores monthly rather than once a quarter
  > Regular testing matters, but the last test restored the system in 6 hours, within the 12-hour objective. More frequent tests do not shorten the gap between backups.

Evaluate a backup strategy against each recovery objective in turn. The recovery point objective is the most data the business can afford to lose, measured in time, so backups must run at least that often: nightly backups miss a 4-hour objective, however well they are protected. The rest of Panda's strategy is sound: the backups are encrypted, kept off site in another region, and tested, and the tested restore time of 6 hours meets the 12-hour recovery time objective.

</MultipleChoice>

### Working Through One Outage {/* #working-through-one-outage */}

The best test of a backup design is to walk through one bad day, hour by hour, and compare each result with its limit. **Gobi Bed Co.** sells beds to hotels and takes 60 orders an hour, day and night. Its order system has an RPO of 4 hours, an RTO of 12 hours, and an MTD of 24 hours, and its contract with the hotels promises 99.5% availability in a 720-hour month. It takes a full backup on Sunday at 1 a.m., a differential backup every other night at 1 a.m., and an incremental backup every 3 hours in between. The copies wait in the server room until a van takes them to another building at 6 a.m. each day.

On Thursday at 2:30 p.m., a burst pipe destroys the server room. The copies made at 7 a.m., 10 a.m., and 1 p.m. are destroyed with it.

- **Data lost:** the newest copy left is from 4 a.m., so 10.5 hours of orders are gone, or 10.5 × 60 = **630 orders**. The RPO of 4 hours is missed, although every backup ran on time.
- **System running again:** 1 hour to reach the right person, 2 hours to start the servers at a warm site, 4 hours to copy about 600 GB back at 150 GB an hour, 1 hour to load three backup sets, and 1 hour to check the result come to **9 hours**. The RTO of 12 hours is met.
- **Everything back in order:** staff enter the lost orders again at 90 an hour, which takes 630 ÷ 90 = 7 more hours, for **16 hours** in all. That is within the MTD of 24 hours.
- **The contract:** availability for the month is (720 - 9) ÷ 720 = **98.75%**, below the promised 99.5%, which allows only 3.6 hours.

Judge the schedule by its worst moment rather than by this one day. Just before the van comes at 6 a.m., the newest copy in the other building is from 4 a.m. the day before, so Gobi could lose almost 26 hours.

The cheapest change that meets the RPO is to send each copy to the other building over the network as soon as it is made, which limits the loss to about 3 hours. More disks in the same server room would be lost in the same flood, and a live copy elsewhere, which loses only seconds, costs more than a 4-hour RPO calls for. Then check the change against the other limits: with more small copies to load, a restore can take longer, and no backup schedule can bring the system back within the 3.6 hours that the contract allows. That takes a hot site or cloud-based recovery, or a contract that leaves disasters out.

### Backup Retention and the 3-2-1 Rule {/* #backup-retention-and-the-3-2-1-rule */}

<Picture name="three-copies-two-media" />

Two more questions shape a backup design: how many copies exist, and how far back they reach.

A widely used rule of thumb, the **3-2-1 rule**, calls for at least **three** copies of important data (the production data and two backups), on at least **two** different types of storage, with at least **one** copy off site. Each number guards against a different failure: any single backup can turn out to be unusable, one type of storage can fail in the same way everywhere it is used, and one building can be lost. Many organizations now also keep one copy offline or immutable, meaning it cannot be changed or deleted for a set period, because ransomware looks for backups it can reach and encrypts them too.

**Retention** is how long each backup is kept, and it decides how far back the organization can go. A common rotation scheme, **grandfather-father-son**, keeps daily backups (the sons) for a week or two, weekly backups (the fathers) for a month or so, and monthly backups (the grandfathers) for a year or more, so a few dozen backup sets cover a long history. Retention must outlast the time it takes to **detect** a problem. If corrupted data goes unnoticed for three weeks and only seven daily backups are kept, every backup holds the corrupted data, and the last clean copy is gone.

**Example:** **Polar Inc.** keeps 14 daily backups, 5 weekly backups, and 12 monthly backups. Data that was corrupted 20 days ago and is noticed today cannot come from any daily backup, since all 14 were taken after the corruption began, but a weekly backup taken before it can restore the data. The work entered since that backup must then be entered again.

```drawing
id: FIG-ISC-00020
# Fourteen daily backups, and not one is clean
text: Polar Inc.'s backups on a time line that ends today, when it notices that data was corrupted 20 days ago. All 14 daily backups were taken after the corruption began, and so were the latest of the 5 weekly ones. Only a weekly backup from before the corruption is clean and can restore the data.
slide: isc/2.3/days/2
svg h=340
<text x="0" y="112">5 weekly</text>
<text x="0" y="208">14 daily</text>
<circle cx="1540" cy="100" r="16" fill="var(--road)" />
<circle cx="1260" cy="100" r="16" fill="var(--road)" />
<circle cx="980" cy="100" r="16" fill="var(--road)" />
<circle cx="700" cy="100" r="16" fill="var(--green)" />
<circle cx="420" cy="100" r="16" fill="var(--green)" />
<circle cx="1620" cy="196" r="16" fill="var(--road)" />
<circle cx="1580" cy="196" r="16" fill="var(--road)" />
<circle cx="1540" cy="196" r="16" fill="var(--road)" />
<circle cx="1500" cy="196" r="16" fill="var(--road)" />
<circle cx="1460" cy="196" r="16" fill="var(--road)" />
<circle cx="1420" cy="196" r="16" fill="var(--road)" />
<circle cx="1380" cy="196" r="16" fill="var(--road)" />
<circle cx="1340" cy="196" r="16" fill="var(--road)" />
<circle cx="1300" cy="196" r="16" fill="var(--road)" />
<circle cx="1260" cy="196" r="16" fill="var(--road)" />
<circle cx="1220" cy="196" r="16" fill="var(--road)" />
<circle cx="1180" cy="196" r="16" fill="var(--road)" />
<circle cx="1140" cy="196" r="16" fill="var(--road)" />
<circle cx="1100" cy="196" r="16" fill="var(--road)" />
<path d="M860 30V270" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<path d="M340 270H1660" fill="none" stroke="var(--text)" stroke-width="3" />
<circle cx="860" cy="270" r="10" fill="var(--text)" />
<circle cx="1660" cy="270" r="10" fill="var(--text)" />
<text x="832" y="36" text-anchor="end" font-weight="500" fill="var(--green-text)">Clean</text>
<text class="ax" x="888" y="36">Taken after the corruption began</text>
<text x="860" y="326" text-anchor="middle" font-weight="500">20 days ago</text>
<text class="ax" x="1680" y="326" text-anchor="end">Noticed today</text>
[phone]
svg h=424 w=760
<text x="0" y="108">5 weekly</text>
<text x="760" y="246" text-anchor="end">14 daily</text>
<circle cx="686" cy="152" r="9" fill="var(--road)" />
<circle cx="543" cy="152" r="9" fill="var(--road)" />
<circle cx="400" cy="152" r="9" fill="var(--road)" />
<circle cx="256" cy="152" r="9" fill="var(--green)" />
<circle cx="112" cy="152" r="9" fill="var(--green)" />
<circle cx="728" cy="286" r="9" fill="var(--road)" />
<circle cx="707" cy="286" r="9" fill="var(--road)" />
<circle cx="686" cy="286" r="9" fill="var(--road)" />
<circle cx="666" cy="286" r="9" fill="var(--road)" />
<circle cx="646" cy="286" r="9" fill="var(--road)" />
<circle cx="625" cy="286" r="9" fill="var(--road)" />
<circle cx="604" cy="286" r="9" fill="var(--road)" />
<circle cx="584" cy="286" r="9" fill="var(--road)" />
<circle cx="564" cy="286" r="9" fill="var(--road)" />
<circle cx="543" cy="286" r="9" fill="var(--road)" />
<circle cx="522" cy="286" r="9" fill="var(--road)" />
<circle cx="502" cy="286" r="9" fill="var(--road)" />
<circle cx="482" cy="286" r="9" fill="var(--road)" />
<circle cx="461" cy="286" r="9" fill="var(--road)" />
<path d="M338 36V356" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<path d="M30 356H748" fill="none" stroke="var(--text)" stroke-width="3" />
<circle cx="338" cy="356" r="10" fill="var(--text)" />
<circle cx="748" cy="356" r="10" fill="var(--text)" />
<text x="314" y="40" text-anchor="end" font-weight="500" fill="var(--green-text)">Clean</text>
<text class="ax" x="362" y="40">Already corrupted</text>
<text x="338" y="410" text-anchor="middle" font-weight="500">20 days ago</text>
<text class="ax" x="760" y="410" text-anchor="end">Today</text>
```

<MultipleChoice id="MCQ-ISC-00074">

Grizzly Inc.'s accounting database runs on disks in its headquarters data center. Grizzly is comparing four backup designs. Which of the following designs meets the 3-2-1 rule?

- Two backups, on a disk appliance and on tape, both kept at headquarters
  > This gives three copies on two types of storage, but all at one site. A fire or flood at headquarters would destroy the database and both backups.
- One backup, on tape stored in an off-site vault
  > The tape is a different type of storage and is off site, but with the production data it makes only two copies. If the tape cannot be read, nothing is left.
- Two backups, on disk appliances at headquarters and at a second site
  > This gives three copies with one off site, but all on disk. The rule calls for at least two types of storage, so that a failure common to one type cannot reach every copy.
- [o] Two backups, on a disk appliance at headquarters and on tape off site
  > The production data and two backups make three copies, disk and tape are two types of storage, and the tape is off site.

The 3-2-1 rule calls for at least three copies of the data, on at least two types of storage, with at least one copy off site. Counting the production data as one copy, Grizzly needs two backups. The disk appliance at headquarters gives a fast restore for everyday problems, and the tape off site survives the loss of the building. Keeping the off-site copy offline, as a tape in a vault is, also protects it from ransomware that reaches the network.

```drawing
id: FIG-ISC-00181
# Count three copies, two types, and one off site
text: A table. The database itself, Storage: Disk; Where: Headquarters. Backup on the appliance, Storage: Disk; Where: Headquarters. Backup on tape, Storage: Tape; Where: Off site. Three copies, Storage: Two types; Where: One off site.
table Copy | Storage | Where
- The database itself | Disk | Headquarters
- Backup on the appliance | Disk | Headquarters
- Backup on tape | __Tape__ | __Off site__
- (total) Three copies | Two types | One off site
[phone]
table Copy | Storage | Where
- Database | Disk | Headquarters
- Appliance | Disk | Headquarters
- Tape | __Tape__ | __Off site__
- (total) 3 copies | 2 types | 1 off site
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00075">

Panda Industries keeps backups of its inventory database on this schedule:

| Backup set | Ages of the backups kept |
|---|---|
| Daily | 1 to 7 days |
| Weekly | 7, 14, 21, 28, and 35 days |
| Monthly | 20, 50, 81, 111, 142, and 173 days |

Today Panda finds that a faulty program change began corrupting inventory records 45 days ago. Which of the following backups should Panda restore to recover clean data with the least work to redo?

- The daily backup taken 1 day ago
  > The newest backup was taken after the corruption began, so it holds corrupted records. Restoring it would bring the problem back.
- The weekly backup taken 35 days ago
  > This is the oldest weekly backup, but the corruption began 45 days ago, so this backup already holds corrupted records.
- [o] The monthly backup taken 50 days ago
  > It is the most recent backup taken before the corruption began, so its data is clean and the fewest days of work must be redone.
- The monthly backup taken 173 days ago
  > It is clean, but far older than needed. Restoring it would mean redoing about four more months of work than the 50-day backup.

A backup is usable only if it was taken before the problem began, and among those, the most recent one loses the least work. Every daily and weekly backup, and the 20-day monthly backup, was taken after the corruption began 45 days ago. The monthly backup from 50 days ago is the newest clean copy, and Panda must then redo, from source documents or other records, the changes made since it was taken. The case also shows why retention must outlast detection: had Panda kept only daily and weekly backups, no clean copy would exist.

```drawing
id: FIG-ISC-00182
# Only a backup older than the problem is clean
text: A timeline. 50 days ago: Clean monthly copy. 45 days ago: Corruption begins. 35 days ago: Oldest weekly backup. Today. A period: Every backup from here on is corrupted.
timeline 0..60
- 0 w=300 50 days ago ;; __Clean monthly copy__
- 15 w=300 45 days ago ;; Corruption begins
- 30 w=330 35 days ago ;; Oldest weekly backup
- 60 w=300 Today
- span gray 15..60 Every backup from here on is corrupted
```

</MultipleChoice>

---

## Availability Controls in a SOC 2® Engagement {/* #availability-controls-in-a-soc-2-engagement */}

<Picture name="soc-trust-boundary" />

When a SOC 2® engagement includes the availability category, the service auditor evaluates the service organization's controls over its **availability service commitments and system requirements**: in the Trust Services Criteria's words, whether information and systems are available for operation and use to meet the entity's objectives. Three criteria apply in addition to the common criteria:

| Criterion | In Plain English |
|---|---|
| **A1.1** | The entity monitors and manages processing capacity so it can meet demand, adding capacity when needed |
| **A1.2** | The entity puts in place and maintains environmental protections, software, data backup processes, and recovery infrastructure, including offsite backups and alternate processing sites |
| **A1.3** | The entity tests its recovery plan procedures, including whether backup data is complete and can be restored |

Most of the controls in this chapter map to A1.2 (backups, replication, and recovery sites) and A1.3 (recovery testing); A1.1 adds the monitoring of capacity. As in every SOC 2® category, a DRP that ignores the failure of the primary cloud provider, or backups kept in the same location as production, is a **design deficiency**, while a required quarterly recovery test that was not performed is an **operating deviation**. [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains the distinction and how a finding reaches the report, and the [availability case](../soc-engagements/soc-2-control-cases.md#case-2-availability) in SOC 2® Control Cases works through a skipped restore test.

### Testing the Availability Controls {/* #testing-the-availability-controls */}

For each control, the service auditor asks two questions in order: would it be enough if it ran as planned, and did it run every time? A "no" to the first is a design deficiency, and a "no" to the second is an operating deviation.

**Capacity (A1.1).** Compare the warning that an alert gives with the time it takes to act on it. Suppose **Panda Industries** is alerted when its servers are 75% full, use grows by 5 points a day in busy weeks, and new servers take 7 days to add. The alert leaves 25 ÷ 5 = 5 days of warning for a 7-day job, so it is a design deficiency even if every alert comes on time. An alert at 60% leaves 40 ÷ 5 = 8 days, which is enough if someone answers it within a day. Whether someone does is the second question: if 2 of 25 alerts tested waited 4 days for an answer, that is an operating deviation, even if the servers never filled up.

```drawing
id: FIG-ISC-00792
# The servers fill up before the new ones come
text: A timeline of 8 days. On day 0, the alert comes at 75% full. On day 5, the servers are full. On day 7, the new servers are ready. The alert gives 5 days of warning, and adding servers takes 7 days.
slide: isc/2.6/cap/2
timeline 0..8
- 0 Day 0 ;; The alert, at 75%
- 5 Day 5 ;; __=yellow Full__
- 7 Day 7 ;; New servers
- span green 0..5 5 days of warning
- span gray row=2 0..7 7 days to add servers
```

**Protection (A1.2).** Compare each recovery site and backup schedule with the limit set for that system. If a system must be back within 8 hours and the last exercise at its warm site took 48, the design falls short, even though 48 hours is within a 72-hour MTD. For a nightly backup, which suits a promise to lose no more than a day of data, inspect the log for a sample of nights, and for each failure, look for a second run. For power, cooling, and the rest, ask when each was last tested.

**Recovery tests (A1.3).** A recovery plan, the minutes of a meeting, and an email that says "backup completed" do not show that data can be restored. The record of an actual restore does: where it ran, how long it took against the RTO, and how the records that came back compare with the original. Suppose 142,650 of 142,800 rows come back. Finding the gap does not mean that the control failed, because finding problems is what a restore test is for. The control falls short if no one then finds the cause, fixes it, and runs the restore again.

<MultipleChoice id="MCQ-ISC-00076">

A service auditor is performing a SOC 2® Type 2 examination of Kodiak Corp.'s hosting service that includes the availability category. Kodiak's system description commits to restoring customer data with no more than 24 hours of loss. Which of the following findings is a deviation in the operation of a control rather than a deficiency in its design?

- Backups are scheduled weekly, so up to seven days of data could be lost.
  > A weekly schedule cannot meet a 24-hour commitment even when every backup runs on time, so the control is not suitably designed.
- Backups are written to storage in the same data center as production.
  > Backup and recovery infrastructure (A1.2) must survive the loss of the production site. A control that keeps the only backups there would fail in a site-level disaster even when it operates exactly as designed.
- No control monitors processing capacity against expected demand.
  > A missing control is a design deficiency. Criterion A1.1 calls for processing capacity to be monitored and managed.
- [o] Nightly backups failed on 3 of 40 days sampled and were not rerun.
  > The nightly backup is suitably designed for a 24-hour commitment, but on 3 days it did not run as designed and the failures were not followed up. That is a deviation in operation.

In a SOC 2® engagement, a design deficiency means a control is missing or would not meet the criteria even if it operated exactly as described, as with weekly backups for a 24-hour commitment, backups kept on site, or no capacity monitoring. An operating deviation means a suitably designed control did not operate as designed during the period, as with backups that failed and were not rerun. Only a Type 2 report tests how controls operated over a period, so only a Type 2 engagement can find the deviation.

```drawing
id: FIG-ISC-00183
# A bad design, or a good control that did not run
text: Questions in order. Would it meet the 24-hour commitment if it ran as described? If no: A design deficiency. Did it run on all 40 days sampled? If no: An operating deviation. At the end: No finding.
fork
- Would it meet the 24-hour commitment if it ran as described? | No > A design deficiency
- Did it run on all 40 days sampled? | No > __An operating deviation__
- (end) No finding
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Business resiliency | The broad goal; the BCP keeps the business running and the DRP restores the technology; hot, warm, and cold sites trade cost against recovery speed |
| Mirroring and replication | Keep live copies for fast failover; they copy errors too, so they do not replace backups |
| Business impact analysis | Identifies critical functions and sets RTOs and RPOs; the RTO cannot exceed the MTD |
| Availability measures | Agreed service time and downtime give the availability percentage; MTBF and MTTR describe reliability |
| Backup types | Full, incremental, and differential trade backup time and storage against restore time |
| SOC 2® availability | Criteria A1.1-A1.3 cover capacity, backup and recovery infrastructure, and recovery testing |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00008 */} **Bear Co.** takes a full backup every Sunday and differential backups Monday through Saturday. The system crashes on Friday morning. Which backups are needed to restore it?

2. {/* #PRB-ISC-00009 */} **Bear Co.**'s financial reporting system has an RPO of 2 hours and an RTO of 8 hours. IT takes a full backup every night at midnight and stores it on a separate server in the same building. The DRP has not been tested in two years. Identify **two** deficiencies.

3. {/* #PRB-ISC-00010 */} **Illini Entertainment** receives a SOC 2® Type 2 report from its cloud hosting provider. The provider's DRP requires a recovery test every quarter, but the report shows that only one test was performed during the 12-month period. Is this a design deficiency or an operating deviation?

:::tip[Answers]

1. Sunday's **full backup** and Thursday's **differential backup**. Each differential captures everything changed since the last full backup, so only the most recent one is needed.

2. Any two of these: **(1)** Backups run once a day, so up to 24 hours of data could be lost, far beyond the 2-hour RPO. **(2)** The DRP has not been tested in two years, so there is no evidence the system can be restored within the 8-hour RTO. **(3)** The backups are kept in the same building, so a fire or flood could destroy both the system and its backups.

3. An **operating deviation**. The control (quarterly recovery testing) is suitably designed, but it was performed only once instead of four times. If the plan had never required testing at all, that would be a design deficiency.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00077">

Polar Inc. has moved its ERP system to a cloud provider. Its disaster recovery plan still gives steps for restoring the old servers from tape, though it names the recovery team and says how employees and customers will be told of an outage. Which of the following weaknesses does this most directly show?

- [o] The plan is not updated when systems change.
  > The plan describes a recovery for servers Polar no longer runs. A plan must be revised when systems or personnel change, or it fails the first time it is used.
- The plan does not assign specific recovery tasks.
  > The plan names its recovery team. The problem is that the tasks it gives the team restore the wrong systems.
- The plan has no communication protocol.
  > The plan says how employees and customers will be told of an outage, so communication is covered.
- The plan does not cover all critical systems.
  > The ERP system is in the plan. What is wrong is how the plan would restore it.

When evaluating a continuity or recovery plan, ask whether it covers all critical functions and systems, assigns specific people to specific tasks, includes a communication protocol, is updated when systems or personnel change, and has been tested. Polar's plan covers the ERP system, names its team, and has a communication protocol, but its restore steps are for servers that no longer exist, so it has not been kept current. A test of the plan would have exposed the gap at once, which is one more reason to test a plan after every major change.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00078">

Grizzly Inc.'s business impact analysis sets a recovery point objective of zero and a recovery time objective of 15 minutes for its payments system. Grizzly has a second data center 20 miles from the first. Which of the following techniques best meets both objectives?

- Asynchronous replication to the second data center
  > It allows fast failover, but changes not yet copied when the primary fails are lost, so it cannot meet a recovery point objective of zero.
- Nightly full backups stored at the second data center
  > Backups taken once a night could lose up to a day of payments, and restoring them would take far longer than 15 minutes.
- [o] Synchronous replication to the second data center
  > Each change is confirmed at the second site before the transaction completes, so nothing is lost, and the copy can take over within minutes. At 20 miles, the added delay is small.
- A warm site loaded from the latest backups
  > A warm site needs hours to days to load systems and data, and its data is only as current as the last backup.

A recovery point objective of zero means no completed transaction may be lost, which rules out any copy made after the fact: nightly backups, asynchronous replication, and a warm site loaded from backups. Synchronous replication confirms every change at the secondary before the transaction completes, so the second data center always holds every completed payment, and failover to it can finish within the 15-minute recovery time objective. Its drawback, the wait for confirmation, is small over 20 miles. Grizzly would still need backups, because replication copies mistakes too.

```drawing
id: FIG-ISC-00185
# No payment lost, and back within 15 minutes
text: A table. Synchronous replication, Payments lost: None; Ready again: Within minutes. Asynchronous replication, Payments lost: The latest ones; Ready again: Within minutes. Warm site, Payments lost: Since the last backup; Ready again: Hours to days. Nightly backups, Payments lost: Up to a day; Ready again: Far over 15 minutes.
table Technique | Payments lost | Ready again
- __Synchronous replication__ | None | Within minutes
- Asynchronous replication | The latest ones | Within minutes
- Warm site | Since the last backup | Hours to days
- Nightly backups | Up to a day | Far over 15 minutes
[phone]
table | Lost | Ready again
- __Synchronous__ | None | Minutes
- Asynchronous | The latest | Minutes
- Warm site | Since backup | Hours to days
- Nightly backup | Up to a day | Too late
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00079">

Kodiak Corp. is performing a business impact analysis. It has identified its critical business functions and the systems each one depends on. What should it establish for each function before setting recovery time and recovery point objectives?

- [o] How the impact of a disruption grows over time
  > Recovery objectives come from the impact assessment: how much a disruption costs, financially, operationally, legally, and in reputation, as hours and days pass.
- Which recovery site vendor will host its systems
  > Choosing resources to meet the objectives is a later step. A vendor cannot be chosen until the objectives say how fast recovery must be.
- Which backup type each system will use
  > The backup design must meet the recovery point objective, so it follows the objectives rather than shaping them.
- The availability percentage in its SLAs
  > Availability percentages measure how a provider performed against an agreement. They do not tell Kodiak how long a function can be down.

A business impact analysis moves in order: identify critical functions and their systems, assess the impact of a disruption on each and how that impact grows over time, set recovery objectives, identify the resources needed to meet them, and prioritize recovery. The objectives depend on the impact assessment: a function whose losses become severe within hours needs a short recovery time objective, while one that can wait a week does not. Recovery sites and backup types are resources chosen afterward to meet the objectives.

```drawing
id: FIG-ISC-00186
# The impact comes first, and the objectives follow from it
text: The steps of a business impact analysis, in order. Critical functions and their systems. Then the impact of a disruption and how it grows over time, the step Kodiak is at. Then the recovery objectives, then the resources that meet them, such as sites and backups, and last the order of recovery.
timeline 0..4
- 0 w=320 Functions ;; And their systems
- 1 w=320 __Impact__ ;; How it grows over time
- 2 w=320 Objectives ;; Time and data
- 3 w=320 Resources ;; Sites and backups
- 4 w=320 Priorities ;; What comes back first
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00080">

Panda Industries' sales system has a recovery time objective of 36 hours and a recovery point objective of 4 hours. Backups run every night at midnight, and in a test, IT recovered the system at a warm site within 24 hours. Does the design meet the recovery time and recovery point objectives, respectively?

- Yes; yes
  > The recovery time objective is met, but nightly backups can leave up to 24 hours of data unprotected, six times the 4-hour recovery point objective.
- [o] Yes; no
  > Recovery in 24 hours, as tested, meets the 36-hour recovery time objective. Nightly backups can lose up to 24 hours of sales data, which misses the 4-hour recovery point objective.
- No; yes
  > A warm site often takes days, but this one was tested at 24 hours, within the 36-hour objective. And nightly backups cannot meet a 4-hour recovery point objective.
- No; no
  > The recovery point objective is missed, but the tested 24-hour recovery fits within the 36-hour recovery time objective.

Test each objective separately. The recovery time objective concerns how fast the system comes back: the warm site's tested recovery of 24 hours meets the 36-hour objective, so the site type is acceptable here even though warm sites can take days. The recovery point objective concerns how much data can be lost: with backups only at midnight, a failure late in the day loses nearly 24 hours of sales, far beyond 4 hours. Panda needs backups or replication at least every 4 hours; its recovery site can stay as it is.

```drawing
id: FIG-ISC-00187
# One objective met, the other missed
text: Bars to compare. The recovery time objective is 36 hours, and the tested recovery took 24, with 12 to spare. The recovery point objective is 4 hours, and nightly backups can lose 24, which is 20 too many.
stack max=36 Recovery time objective: 36 hours
- gray 24 24 hours ;; Tested recovery
- (hatch) 12 12 hours ;; To spare
stack max=36 Recovery point objective: 4 hours
- gray 4 4
- green 20 20 hours too many ;; Nightly backups can lose 24
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00081">

Bear Co.'s SLA covers its order system 24 hours a day. During a 30-day month, the system failed 4 times, was down for a total of 6 hours, and had an average response time of 2 seconds. What were its availability for the month and its mean time to repair, respectively?

- [o] 99.17%; 1.5 hours
  > Availability is (720 - 6) ÷ 720 = 99.17%, and the 6 hours of repairs spread over 4 failures average 1.5 hours each.
- 99.17%; 6.0 hours
  > The availability is right, but 6 hours is the total downtime. The mean time to repair is the average per failure, 6 ÷ 4.
- 99.17%; 178.5 hours
  > The availability is right, but 178.5 hours, the 714 hours of running time divided by 4 failures, is the mean time between failures, not the mean time to repair.
- 99.79%; 1.5 hours
  > The mean time to repair is right, but this availability counts only one average outage, (720 - 1.5) ÷ 720. Downtime is the total of all 4 outages.

A 30-day month of round-the-clock service is 720 hours of agreed service time. Downtime is the 6 hours the system was unavailable, so availability is (720 - 6) ÷ 720 = 714 ÷ 720 = 99.17%. The mean time to repair is the total repair time divided by the number of failures, 6 ÷ 4 = 1.5 hours, and the mean time between failures is the running time divided by the failures, 714 ÷ 4 = 178.5 hours. Response time measures performance, not availability, so it enters neither calculation.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00082">

Kodiak Corp.'s billing system has a recovery point objective of 15 minutes. Management is also worried about ransomware that encrypts every file it can reach on the network, and it wants a clean copy to restore from after an attack. Which of the following designs best addresses both concerns?

- Real-time mirroring to a second data center
  > Mirroring meets the recovery point objective, but it copies everything at once, including the files the ransomware encrypts, so the mirror is encrypted too.
- Nightly full backups to immutable cloud storage
  > Immutable backups survive ransomware, but backing up once a night can lose up to 24 hours of billing data, far beyond 15 minutes.
- Incremental backups every hour, kept on the production server
  > Hourly backups miss a 15-minute objective, and backups on the production server are within the ransomware's reach.
- [o] Replication to a second site plus nightly immutable backups
  > Replication keeps the second site within minutes of production, which meets the 15-minute objective for an ordinary outage, and the immutable backups give a clean copy to go back to after ransomware, though only as of the last nightly backup.

No single technique covers both risks. Replication or mirroring keeps a current copy for failover, which meets a 15-minute recovery point objective, but it copies the ransomware's damage as faithfully as good data. Backups that cannot be changed or deleted for a set period survive the attack, but on their own they run too seldom for the objective. Together they give Kodiak a fast failover that meets the objective for ordinary outages and a clean point to go back to after an attack. After an attack the objective is not met: the replica is encrypted along with production, so recovery goes back to the last nightly backup, and up to a day of billing must be entered again. Meeting 15 minutes even then would take immutable copies at least every 15 minutes, which none of these designs offers.

```drawing
id: FIG-ISC-00189
# Each technique covers what the other cannot
text: A table. Replication, In an outage: Minutes lost; After ransomware: Encrypted too. Nightly immutable backup, In an outage: Up to a day lost; After ransomware: A clean copy.
table | In an outage | After ransomware
- Replication | __Minutes lost__ | Encrypted too
- Nightly immutable backup | Up to a day lost | __A clean copy__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00083">

Each quarter, Panda Industries' IT staff restore a sample of backups to a test server and compare record counts and totals with production. In a SOC 2® examination that includes the availability category, which of the following criteria does this control most directly address?

- A1.2, backup processes and recovery infrastructure
  > A1.2 covers putting backups, environmental protections, and recovery infrastructure in place. Showing that the backups can actually be restored is the subject of A1.3.
- [o] A1.3, testing of recovery plan procedures
  > A1.3 calls for testing the recovery procedures, including whether backup data is complete and can be restored, which is what the quarterly restores show.
- A1.1, monitoring and managing processing capacity
  > A1.1 concerns capacity to meet demand. A test restore says nothing about whether the system can handle its workload.
- The common criteria, which apply in every SOC 2® examination
  > The common criteria apply throughout, but testing whether backups can be restored is named in the availability criteria themselves, in A1.3.

The three availability criteria divide the work: A1.1 monitors and manages capacity, A1.2 puts backups and recovery infrastructure in place, and A1.3 tests the recovery procedures, including whether backup data is complete and restorable. Panda's quarterly test restores, with record counts and totals compared to production, test completeness and restorability, so they map to A1.3. The backups themselves map to A1.2, and a required quarterly restore test that was skipped would be an operating deviation.

</MultipleChoice>
