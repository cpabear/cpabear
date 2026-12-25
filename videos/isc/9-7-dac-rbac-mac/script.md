---
number: 9.7
title: Who decides who gets in? // DAC, RBAC, and MAC
subtitle: Five people, five files, and three ways to decide
bear: graduate
question: MCQ-ISC-00505
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## Dev and the payroll file (hook)

```screen
# Who let Dev into payroll?
[left 52]
doc Payroll ;; Polar Inc., pay for one month
- @p Eve, CEO | $24,000
- @p Ben, controller | $9,500
- @p Carla, HR | $8,200
- @h1 Opened by | Dev, sales
- @h2 Allowed to? | ==@h3 Yes==
[right]
image @img open-payroll 4:3 ;; A salesperson at a desk leans back from the screen with raised eyebrows, one hand over their mouth, while the office goes on around them
```

Dev works in sales at Polar Inc. On Monday, Dev clicked on a file, just to see what it was, [p] and found out what everybody in the company gets paid. [img] [h1] Nobody stole a password. Nobody broke in. And {IT|I T} didn't make a mistake. [h2] The system checked whether Dev was allowed to open that file, [h3] and the answer was yes. So who said yes? [title] In this video, we'll take five people and five files, and fill in the same grid three times, with a different way of deciding each time. The exam has a name for each one.

## The owner decides (dac)

```screen
# Whoever owns the file decides
svg h=580
<text x="0" y="120" font-weight="500">Ana</text>
<text x="118" y="120" class="ax" style="font-size:36px">accounting</text>
<text x="0" y="208" font-weight="500">Ben</text>
<text x="118" y="208" class="ax" style="font-size:36px">controller</text>
<text x="0" y="296" font-weight="500">Carla</text>
<text x="118" y="296" class="ax" style="font-size:36px">HR</text>
<text x="0" y="384" font-weight="500">Dev</text>
<text x="118" y="384" class="ax" style="font-size:36px">sales</text>
<text x="0" y="472" font-weight="500">Eve</text>
<text x="118" y="472" class="ax" style="font-size:36px">CEO</text>
<text x="492.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journal entries</text>
<text x="756.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Payroll</text>
<text x="1020.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customer list</text>
<text x="1284.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1548.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Board minutes</text>
<rect x="368" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="246" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d1" data-fx="fade" data-hide="1" />
<text x="756.0" y="296" text-anchor="middle" style="font-size:36px" data-at="d1" data-fx="fade" data-hide="1">Change</text>
<rect x="632" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d1+0.8" data-fx="fade" data-hide="1" />
<text x="756.0" y="208" text-anchor="middle" style="font-size:36px" data-at="d1+0.8" data-fx="fade" data-hide="1">View</text>
<rect x="632" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d1+1.4" data-fx="fade" data-hide="1" />
<text x="756.0" y="472" text-anchor="middle" style="font-size:36px" data-at="d1+1.4" data-fx="fade" data-hide="1">View</text>
<rect x="632" y="334" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d2" data-fx="fade" data-hide="1" />
<text x="756.0" y="384" text-anchor="middle" style="font-size:36px" data-at="d2" data-fx="fade" data-hide="1">View</text>
<rect x="368" y="70" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3" data-fx="fade" data-hide="1" />
<text x="492.0" y="120" text-anchor="middle" style="font-size:36px" data-at="d3" data-fx="fade" data-hide="1">Change</text>
<rect x="368" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.3" data-fx="fade" data-hide="1" />
<text x="492.0" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+0.3" data-fx="fade" data-hide="1">Change</text>
<rect x="368" y="246" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.6" data-fx="fade" data-hide="1" />
<text x="492.0" y="296" text-anchor="middle" style="font-size:36px" data-at="d3+0.6" data-fx="fade" data-hide="1">View</text>
<rect x="368" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.9" data-fx="fade" data-hide="1" />
<text x="492.0" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+0.9" data-fx="fade" data-hide="1">View</text>
<rect x="896" y="334" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.2" data-fx="fade" data-hide="1" />
<text x="1020.0" y="384" text-anchor="middle" style="font-size:36px" data-at="d3+1.2" data-fx="fade" data-hide="1">Change</text>
<rect x="896" y="70" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.5" data-fx="fade" data-hide="1" />
<text x="1020.0" y="120" text-anchor="middle" style="font-size:36px" data-at="d3+1.5" data-fx="fade" data-hide="1">Change</text>
<rect x="896" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.8" data-fx="fade" data-hide="1" />
<text x="1020.0" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+1.8" data-fx="fade" data-hide="1">View</text>
<rect x="896" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.1" data-fx="fade" data-hide="1" />
<text x="1020.0" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+2.1" data-fx="fade" data-hide="1">View</text>
<rect x="1160" y="334" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.4" data-fx="fade" data-hide="1" />
<text x="1284.0" y="384" text-anchor="middle" style="font-size:36px" data-at="d3+2.4" data-fx="fade" data-hide="1">Change</text>
<rect x="1160" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.7" data-fx="fade" data-hide="1" />
<text x="1284.0" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+2.7" data-fx="fade" data-hide="1">View</text>
<rect x="1160" y="70" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3" data-fx="fade" data-hide="1" />
<text x="1284.0" y="120" text-anchor="middle" style="font-size:36px" data-at="d3+3" data-fx="fade" data-hide="1">View</text>
<rect x="1160" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.3" data-fx="fade" data-hide="1" />
<text x="1284.0" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+3.3" data-fx="fade" data-hide="1">Change</text>
<rect x="1424" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.6" data-fx="fade" data-hide="1" />
<text x="1548.0" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+3.6" data-fx="fade" data-hide="1">Change</text>
<rect x="1424" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.9" data-fx="fade" data-hide="1" />
<text x="1548.0" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+3.9" data-fx="fade" data-hide="1">View</text>
<rect x="1424" y="246" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="d3+4.2" data-fx="fade" data-hide="1" />
<text x="1548.0" y="296" text-anchor="middle" style="font-size:36px" data-at="d3+4.2" data-fx="fade" data-hide="1">View</text>
<text x="0" y="566" font-weight="500" data-at="d4" data-fx="fade" data-hide="1">19 of 25, and nobody has looked at them all</text>
```

Here are the five people, and across the top, five files. At Polar today, every file has an owner, and the owner decides who gets in. [d1] Carla runs HR, so payroll's her file. She lets Ben see it, because he's the controller, and Eve, who runs the company. That's sensible. [d2] And in March, Dev had a question about a commission, so she shared the file for the afternoon. She forgot to take it back. [d3] Now let everybody else do the same with their own files. Somebody asks, and you say sure. [d4] That's 19 out of 25, and nobody ever decided on 19. This is called discretionary access control, or {DAC|dack}. It's quick, and it's flexible, so it can be fine for a small office. But every owner only sees one column. Nobody's looking at the whole grid.

## The job decides (rbac)

```screen
# The role decides
svg h=580
<text x="0" y="120" font-weight="500">Ana</text>
<text x="118" y="120" class="ax" style="font-size:36px">accounting</text>
<text x="0" y="208" font-weight="500">Ben</text>
<text x="118" y="208" class="ax" style="font-size:36px">controller</text>
<text x="0" y="296" font-weight="500">Carla</text>
<text x="118" y="296" class="ax" style="font-size:36px">HR</text>
<text x="0" y="384" font-weight="500">Dev</text>
<text x="118" y="384" class="ax" style="font-size:36px">sales</text>
<text x="0" y="472" font-weight="500">Eve</text>
<text x="118" y="472" class="ax" style="font-size:36px">CEO</text>
<text x="492.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journal entries</text>
<text x="756.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Payroll</text>
<text x="1020.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customer list</text>
<text x="1284.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1548.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Board minutes</text>
<rect x="368" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="70" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="158" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="246" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="334" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="422" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="70" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r1" data-fx="fade" data-hide="1" />
<text x="492.0" y="120" text-anchor="middle" style="font-size:36px" data-at="r1" data-fx="fade" data-hide="1">Enter</text>
<rect x="368" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r2" data-fx="fade" data-hide="1" />
<text x="492.0" y="208" text-anchor="middle" style="font-size:36px" data-at="r2" data-fx="fade" data-hide="1">Approve</text>
<rect x="632" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r2+0.6" data-fx="fade" data-hide="1" />
<text x="756.0" y="208" text-anchor="middle" style="font-size:36px" data-at="r2+0.6" data-fx="fade" data-hide="1">View</text>
<rect x="1160" y="158" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r2+1.2" data-fx="fade" data-hide="1" />
<text x="1284.0" y="208" text-anchor="middle" style="font-size:36px" data-at="r2+1.2" data-fx="fade" data-hide="1">View</text>
<rect x="632" y="246" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r3" data-fx="fade" data-hide="1" />
<text x="756.0" y="296" text-anchor="middle" style="font-size:36px" data-at="r3" data-fx="fade" data-hide="1">Change</text>
<rect x="896" y="334" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r4" data-fx="fade" data-hide="1" />
<text x="1020.0" y="384" text-anchor="middle" style="font-size:36px" data-at="r4" data-fx="fade" data-hide="1">Change</text>
<rect x="1160" y="334" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r4+0.6" data-fx="fade" data-hide="1" />
<text x="1284.0" y="384" text-anchor="middle" style="font-size:36px" data-at="r4+0.6" data-fx="fade" data-hide="1">View</text>
<rect x="1160" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r5" data-fx="fade" data-hide="1" />
<text x="1284.0" y="472" text-anchor="middle" style="font-size:36px" data-at="r5" data-fx="fade" data-hide="1">View</text>
<rect x="1424" y="422" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="r5+0.6" data-fx="fade" data-hide="1" />
<text x="1548.0" y="472" text-anchor="middle" style="font-size:36px" data-at="r5+0.6" data-fx="fade" data-hide="1">Change</text>
<text x="0" y="566" font-weight="500" data-at="r6" data-fx="fade" data-hide="1">9 of 25, and each one comes with the job</text>
```

So Polar starts again. This time, nobody hands out files. They describe the jobs first, and each job gets what it needs. That's role-based access control, or {RBAC|R back}. [r1] An accountant enters journal entries. [r2] The controller approves them, and can look at payroll and contracts. [r3] HR changes payroll. [r4] Sales has the customer list, and can read the contracts. [r5] And the chief executive reads the contracts, and keeps the minutes. [r6] That's 9 out of 25. Now look at Dev. Payroll isn't there, because nobody in sales needs it, and Dev only gets what sales gets. And look at the first column. One role enters, and another one approves. So the roles keep those two duties apart, without anybody having to remember. Most business systems work this way.

## When somebody changes jobs (life)

```screen
# A role is only right while the job is
svg h=420
<g data-at="v1" data-fx="fade"><icon name="user-plus" x="190" y="0" size="80" /><text x="190" y="206" text-anchor="middle" font-weight="500">Joins</text><text x="190" y="262" text-anchor="middle" class="ax" style="font-size:38px">Gets a role, on an</text><text x="190" y="310" text-anchor="middle" class="ax" style="font-size:38px">approved request</text></g>
<g data-at="v2" data-fx="fade"><icon name="arrow-left-right" x="620" y="0" size="80" /><text x="620" y="206" text-anchor="middle" font-weight="500">Moves to sales</text><text x="620" y="262" text-anchor="middle" class="ax" style="font-size:38px">New role added,</text><text x="620" y="310" text-anchor="middle" class="ax" style="font-size:38px">old one removed</text></g>
<g data-at="v3" data-fx="fade"><icon name="list-checks" x="1060" y="0" size="80" /><text x="1060" y="206" text-anchor="middle" font-weight="500">Every quarter</text><text x="1060" y="262" text-anchor="middle" class="ax" style="font-size:38px">A manager asks:</text><text x="1060" y="310" text-anchor="middle" class="ax" style="font-size:38px">still needed?</text></g>
<g data-at="v4" data-fx="fade"><icon name="user-minus" x="1500" y="0" size="80" /><text x="1500" y="206" text-anchor="middle" font-weight="500">Leaves</text><text x="1500" y="262" text-anchor="middle" class="ax" style="font-size:38px">All of it is</text><text x="1500" y="310" text-anchor="middle" class="ax" style="font-size:38px">removed, promptly</text></g>
<trail y="126" stops="v1 190, v2 620, v3 1060, v4 1500" />
note @w1 Skip the second half of a move ;; @w2 Ana sells, and still enters journal entries
```

But a role is only as good as the last time somebody updated it. Take Ana. [v1] When she joins, she gets the accounting role, because somebody asked for it, and somebody else approved it. [v2] Two years later, she moves to sales. She needs the sales role on the first day, or she can't work, so she'll ask for it. Will she ask you to take the old one away? [pause 1] [w1] Probably not. So nobody does. [w2] Now she can make a sale, and enter the journal entry for it. That's how people collect access, one job at a time. [v3] So every quarter, each manager looks at a list, and says who still needs what. [v4] And when somebody leaves, all of it goes, promptly.

## The label decides (mac)

```screen
# The label decides, and nobody can argue with it
svg h=560
<text x="0" y="160" font-weight="500">Dev</text>
<text x="118" y="160" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Confidential</text>
<text x="0" y="248" font-weight="500">Ana</text>
<text x="118" y="248" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Confidential</text>
<text x="0" y="336" font-weight="500">Ben</text>
<text x="118" y="336" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Secret</text>
<text x="0" y="424" font-weight="500">Carla</text>
<text x="118" y="424" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Secret</text>
<text x="0" y="512" font-weight="500">Eve</text>
<text x="118" y="512" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Top Secret</text>
<text x="492.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customers</text>
<text x="492.0" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Confidential</text>
<text x="756.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journals</text>
<text x="756.0" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Confidential</text>
<text x="1020.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1020.0" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Secret</text>
<text x="1284.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Payroll</text>
<text x="1284.0" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Secret</text>
<text x="1548.0" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Minutes</text>
<text x="1548.0" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Top Secret</text>
<rect x="368" y="110" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="110" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="110" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="110" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="110" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="198" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="198" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="198" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="198" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="198" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="286" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="286" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="286" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="286" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="286" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="374" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="374" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="374" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="374" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="374" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="462" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="632" y="462" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="896" y="462" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1160" y="462" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="1424" y="462" width="248" height="74" rx="6" style="fill:var(--building)" />
<rect x="368" y="110" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+0.0" data-fx="fade" data-hide="1" />
<rect x="632" y="110" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+0.0" data-fx="fade" data-hide="1" />
<rect x="368" y="198" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+0.5" data-fx="fade" data-hide="1" />
<rect x="632" y="198" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+0.5" data-fx="fade" data-hide="1" />
<rect x="368" y="286" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.0" data-fx="fade" data-hide="1" />
<rect x="632" y="286" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.0" data-fx="fade" data-hide="1" />
<rect x="896" y="286" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.0" data-fx="fade" data-hide="1" />
<rect x="1160" y="286" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.0" data-fx="fade" data-hide="1" />
<rect x="368" y="374" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.5" data-fx="fade" data-hide="1" />
<rect x="632" y="374" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.5" data-fx="fade" data-hide="1" />
<rect x="896" y="374" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.5" data-fx="fade" data-hide="1" />
<rect x="1160" y="374" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+1.5" data-fx="fade" data-hide="1" />
<rect x="368" y="462" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+2.0" data-fx="fade" data-hide="1" />
<rect x="632" y="462" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+2.0" data-fx="fade" data-hide="1" />
<rect x="896" y="462" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+2.0" data-fx="fade" data-hide="1" />
<rect x="1160" y="462" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+2.0" data-fx="fade" data-hide="1" />
<rect x="1424" y="462" width="248" height="74" rx="6" style="fill:var(--tint)" data-at="m3+2.0" data-fx="fade" data-hide="1" />
<g data-at="m4" data-fx="fade" data-hide="1"><circle cx="1284.0" cy="147" r="24" fill="var(--quiet)" /><path d="M1274.9 137.9L1293.1 156.1M1293.1 137.9L1274.9 156.1" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
```

Now the third one. Let's say that Polar works on a defense contract, and it has to follow the government's rules. [m1] Every file gets a label. Confidential, secret, or top secret. [m2] And every person gets a clearance, with the same words. [m3] When you open a file, the system compares the two. If your clearance is at least as high as the label, you're in. If not, you're out. See the shape it makes? It's a staircase. Now, can Carla share payroll with Dev for the afternoon? [pause 1] [m4] She can't. It's her file, and it doesn't matter. She can't change the label, and neither can Dev's boss. That's mandatory access control, or {MAC|mack}. The central policy decides. It's the strictest of the three, and for most businesses, it would be too much.

## Which file, and what you can do in it (two)

```screen
# Two questions about every square in the grid
[left 50]
note @t1 Need to know ;; Which information can you see?
text @t2 HR staff see only the departments they support
[right]
note @t3 Least privilege ;; How much can you do with it?
text @t4 They can update a file, and can't approve a raise
[full]
note @t5 Allowlisting ;; @t6 Only what is on the approved list gets in
```

Whichever way you decide, there are two questions to ask about every square. The exam has a name for each, and it likes to swap them. [t1] The first is need to know. Which information can you see? [t2] Say that HR has four people, and each one supports a few departments. If they can only open the files for those departments, that's need to know. [t3] The second is least privilege. How much can you do? [t4] If they can update a file, but they can't approve a raise, that's least privilege. So one picks the square, and the other says what's written in it. [t5] And there's a third word to know, allowlisting. [t6] That's a list of what's approved, such as programs or email senders, and everything else is blocked.

## The list behind the file (acl)

```screen
# Does the system match the roles?
[left 46]
doc @x0 Payroll ;; Access control list, from the system
- @x1 Carla | Change
- @x2 Ben | View
- @x3 (hl@x5) Dev | View
- @x4 Eve | View
- @x4 Everybody else | No access
[right]
table | <The list | <The role
- @y1 Carla, HR | <Change | <Change
- @y2 Ben, controller | <View | <View
- @y3 Dev, sales | <View | <==@y3b! None==
- @y4 Eve, CEO | <View | <==@y4b! None==
```

How would you check any of this? Don't start with the policy. Start with the file. [x0] Behind every file, there's an access control list, or {ACL|A C L}. It says who can get in, and what they can do, and the system reads it each time somebody clicks. So have the system print the one for payroll, while you watch. [x1] Carla, [x2] Ben, [x3] Dev, [x4] Eve, and nobody else. Then put it next to the roles that Polar approved. [y1] Carla matches, [y2] and Ben matches. [y3] And Dev? [x5] [y3b] Sales has no payroll. [y4] [y4b] And neither does the chief executive. Maybe Eve should have it. But then somebody approves it, and it goes into the role. Until then, you've got two exceptions on one file.

## Listen for who decides (recap)

```screen
# Find who decides, and you have the model
recap
- @r1 The owner of the file | Discretionary (DAC)
- @r2 The job | Role-based (RBAC)
- @r3 A label and a clearance | Mandatory (MAC)
- @r4 Which information | Need to know
- @r5 How much you can do | Least privilege
```

So when you get one of these, find out who's deciding. [r1] If it's the person who owns the file, it's discretionary. [r2] If it comes with the job, it's role-based. [r3] If it's a label and a clearance, and nobody can change it, it's mandatory. [r4] Then, which information you can see is need to know. [r5] And how much you can do with it is least privilege.

## One from the book (question)

Here's one from the chapter. It's an architecture firm with a shared drive, and it wants two answers: how access works now, and which idea got ignored. Take them one at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who decides, and what went wrong?
[left 32]
note @a1 Who decides ;; The architect who made the file
note @a2 What went wrong ;; People can open contracts that they don't need
[right]
answers
- @ok Discretionary access control; need to know
- @x1 Discretionary access control; allowlisting ;; That is a list of approved programs or senders
- @x2 Role-based access control; need to know ;; Nobody gets access from a job here
- @x3 Mandatory access control; need to know ;; There are no labels, and no central policy
```

[a1] Each architect decides about their own files, so the owner's deciding. That's discretionary. [a2] And everybody can open contracts that only the project teams need. That's about which information, so it's need to know. [ok] Discretionary, and need to know. [x1] This one has the first half right, but allowlisting is a list of approved things, like programs. It doesn't say which person sees which file. [x2] With role-based access, it would come with the job. [x3] And for mandatory access, you'd need labels and clearances, and nobody could give their files away.

## Where to go next (outro)

And Dev? Somebody at Polar took the file back, and then went to look at the rest of the column. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] All of this works while the files stay inside the company. In the next video, they're on somebody's own phone, and the phone's in the back of a taxi. [date] See you there.
