---
number: 9.7
title: Who decides who gets in? // DAC, RBAC, and MAC
subtitle: Five people, five files, and three ways to decide
bear: graduate
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## Dev and the payroll file (hook)

```screen
# __@ti1* Authorization__: what you can open once you're in
[left 42]
image role-uniforms 1:1 w=480
[right]
list plain
- @a1 You have signed in
- @a2 Now something decides __@a2b which files you can open__
- @a3 There are __@a3b three ways to decide__
--- @dev
# Who let Dev __@ti2=yellow into payroll__?
[left 50]
doc Payroll ;; Polar Inc., pay for one month
- @p Eve, CEO | __@p2 $24,000__
- @p Ben, controller | __@p2 $9,500__
- @p Carla, HR | __@p2 $8,200__
- @o1 Opened by | __@o1b Dev, sales__
- @o2 Allowed to? | __@o3=yellow Yes__
[right]
image snooping-in-the-records 1:1 w=480
```

[ti1] Authorization decides what you can open. [a1] You've signed in, so the system knows who you are. [a2] Now something has to decide [a2b] which files you get, [a3] and there are [a3b] three ways to do that. [dev] Dev works in sales at Polar Inc. On Monday, Dev clicked on a file, just to see what it was, [p] and found out [p2] what everybody in the company gets paid. [o1] [o1b] Nobody stole a password. Nobody broke in. And {IT|I T} didn't make a mistake. [o2] The system checked whether Dev was allowed to open that file, [o3] and the answer was yes. So [ti2] who said yes? [title] In this video, we'll take five people and five files, and fill in the same grid three times, with a different way of deciding each time. The exam has a name for each one.

## The owner decides (dac)

```screen
# Whoever owns the file __@ti1 decides__
svg h=580
<text x="0" y="120" font-weight="500">Ana</text><text x="118" y="120" class="ax" style="font-size:36px">accounting</text>
<text x="0" y="208" font-weight="500">Ben</text><text x="118" y="208" class="ax" style="font-size:36px">controller</text>
<text x="0" y="296" font-weight="500">Carla</text><text x="118" y="296" class="ax" style="font-size:36px">HR</text>
<text x="0" y="384" font-weight="500" hl="d2=yellow">Dev</text><text x="118" y="384" class="ax" style="font-size:36px">sales</text>
<text x="0" y="472" font-weight="500">Eve</text><text x="118" y="472" class="ax" style="font-size:36px">CEO</text>
<text x="456" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journal entries</text>
<text x="704" y="36" text-anchor="middle" font-weight="500" style="font-size:36px" hl="d0">Payroll</text>
<text x="952" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customer list</text>
<text x="1200" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1448" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Board minutes</text>
<rect x="340" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="246" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d1" data-fx="fade" data-hide="1" /><text x="704" y="296" text-anchor="middle" style="font-size:36px" data-at="d1" data-fx="fade" data-hide="1">Change</text>
<rect x="588" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="dben" data-fx="fade" data-hide="1" /><text x="704" y="208" text-anchor="middle" style="font-size:36px" data-at="dben" data-fx="fade" data-hide="1">View</text>
<rect x="588" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="deve" data-fx="fade" data-hide="1" /><text x="704" y="472" text-anchor="middle" style="font-size:36px" data-at="deve" data-fx="fade" data-hide="1">View</text>
<rect x="588" y="334" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d2b" data-fx="fade" data-hide="1" /><text x="704" y="384" text-anchor="middle" style="font-size:36px" data-at="d2b" data-fx="fade" data-hide="1" hl="d2c=yellow">View</text>
<rect x="340" y="70" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3" data-fx="fade" data-hide="1" /><text x="456" y="120" text-anchor="middle" style="font-size:36px" data-at="d3" data-fx="fade" data-hide="1">Change</text>
<rect x="340" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.3" data-fx="fade" data-hide="1" /><text x="456" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+0.3" data-fx="fade" data-hide="1">Change</text>
<rect x="340" y="246" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.6" data-fx="fade" data-hide="1" /><text x="456" y="296" text-anchor="middle" style="font-size:36px" data-at="d3+0.6" data-fx="fade" data-hide="1">View</text>
<rect x="340" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+0.9" data-fx="fade" data-hide="1" /><text x="456" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+0.9" data-fx="fade" data-hide="1">View</text>
<rect x="836" y="334" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.2" data-fx="fade" data-hide="1" /><text x="952" y="384" text-anchor="middle" style="font-size:36px" data-at="d3+1.2" data-fx="fade" data-hide="1">Change</text>
<rect x="836" y="70" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.5" data-fx="fade" data-hide="1" /><text x="952" y="120" text-anchor="middle" style="font-size:36px" data-at="d3+1.5" data-fx="fade" data-hide="1">Change</text>
<rect x="836" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+1.8" data-fx="fade" data-hide="1" /><text x="952" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+1.8" data-fx="fade" data-hide="1">View</text>
<rect x="836" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.1" data-fx="fade" data-hide="1" /><text x="952" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+2.1" data-fx="fade" data-hide="1">View</text>
<rect x="1084" y="334" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.4" data-fx="fade" data-hide="1" /><text x="1200" y="384" text-anchor="middle" style="font-size:36px" data-at="d3+2.4" data-fx="fade" data-hide="1">Change</text>
<rect x="1084" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+2.7" data-fx="fade" data-hide="1" /><text x="1200" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+2.7" data-fx="fade" data-hide="1">View</text>
<rect x="1084" y="70" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.0" data-fx="fade" data-hide="1" /><text x="1200" y="120" text-anchor="middle" style="font-size:36px" data-at="d3+3.0" data-fx="fade" data-hide="1">View</text>
<rect x="1084" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.3" data-fx="fade" data-hide="1" /><text x="1200" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+3.3" data-fx="fade" data-hide="1">Change</text>
<rect x="1332" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.6" data-fx="fade" data-hide="1" /><text x="1448" y="472" text-anchor="middle" style="font-size:36px" data-at="d3+3.6" data-fx="fade" data-hide="1">Change</text>
<rect x="1332" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+3.9" data-fx="fade" data-hide="1" /><text x="1448" y="208" text-anchor="middle" style="font-size:36px" data-at="d3+3.9" data-fx="fade" data-hide="1">View</text>
<rect x="1332" y="246" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="d3+4.2" data-fx="fade" data-hide="1" /><text x="1448" y="296" text-anchor="middle" style="font-size:36px" data-at="d3+4.2" data-fx="fade" data-hide="1">View</text>
<text x="0" y="560" data-at="d4" data-fx="fade" font-weight="500" hl="d4b=yellow">19 of the 25</text>
--- @nm
# The first way: __@ti2* discretionary access control (DAC)__
[left 42]
image team 1:1 w=480
[right]
list ticks
- (v@n1) @n1 __@n1b Quick, and flexible__ ;; @n1c Fine for a small office
- (x@n2) @n2 Every owner __@n2b=yellow sees only one column__
- (x@n3) @n3 Nobody looks at __@n3b=yellow the whole grid__
```

Here are the five people, and across the top, five files. At Polar today, every file has an owner, and [ti1] the owner decides who gets in. [d1] Carla runs HR, so [d0] payroll's her file. [dben] She lets Ben see it, because he's the controller, [deve] and Eve, who runs the company. That's sensible. [d2] And in March, Dev had a question about a commission, [d2b] so she shared the file for the afternoon. [d2c] She forgot to take it back. [d3] Now let everybody else do the same with their own files. Somebody asks, and you say sure. [d4] That's [d4b] 19 out of 25, and nobody ever decided on 19. [nm] This is called [ti2] discretionary access control, or {DAC|dack}. [n1] It's [n1b] quick, and it's flexible, [n1c] so it can be fine for a small office. [n2] But every owner [n2b] only sees one column. [n3] Nobody's looking at [n3b] the whole grid.

## The job decides (rbac)

```screen
# The second way: __@ti1* role-based access control (RBAC)__
[left 42]
image org-chart-dolls 1:1 w=460
[right]
list numbers
- @s1 Describe __@s1b the jobs__ first
- @s2 Each job gets __@s2b what it needs__
- @s3 Each person __@s3b gets a job__
--- @gr
# The role decides, __@ti2 and not the owner__
svg h=580
<text x="0" y="120" font-weight="500">Ana</text><text x="118" y="120" class="ax" style="font-size:36px">accounting</text>
<text x="0" y="208" font-weight="500">Ben</text><text x="118" y="208" class="ax" style="font-size:36px">controller</text>
<text x="0" y="296" font-weight="500">Carla</text><text x="118" y="296" class="ax" style="font-size:36px">HR</text>
<text x="0" y="384" font-weight="500">Dev</text><text x="118" y="384" class="ax" style="font-size:36px">sales</text>
<text x="0" y="472" font-weight="500">Eve</text><text x="118" y="472" class="ax" style="font-size:36px">CEO</text>
<text x="456" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journal entries</text>
<text x="704" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Payroll</text>
<text x="952" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customer list</text>
<text x="1200" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1448" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Board minutes</text>
<rect x="340" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="70" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="158" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="246" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="334" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="422" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="70" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r1" data-fx="fade" data-hide="1" /><text x="456" y="120" text-anchor="middle" style="font-size:36px" data-at="r1" data-fx="fade" data-hide="1">Enter</text>
<rect x="340" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r2" data-fx="fade" data-hide="1" /><text x="456" y="208" text-anchor="middle" style="font-size:36px" data-at="r2" data-fx="fade" data-hide="1">Approve</text>
<rect x="588" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r2b" data-fx="fade" data-hide="1" /><text x="704" y="208" text-anchor="middle" style="font-size:36px" data-at="r2b" data-fx="fade" data-hide="1">View</text>
<rect x="1084" y="158" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r2c" data-fx="fade" data-hide="1" /><text x="1200" y="208" text-anchor="middle" style="font-size:36px" data-at="r2c" data-fx="fade" data-hide="1">View</text>
<rect x="588" y="246" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r3" data-fx="fade" data-hide="1" /><text x="704" y="296" text-anchor="middle" style="font-size:36px" data-at="r3" data-fx="fade" data-hide="1">Change</text>
<rect x="836" y="334" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r4" data-fx="fade" data-hide="1" /><text x="952" y="384" text-anchor="middle" style="font-size:36px" data-at="r4" data-fx="fade" data-hide="1">Change</text>
<rect x="1084" y="334" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r4b" data-fx="fade" data-hide="1" /><text x="1200" y="384" text-anchor="middle" style="font-size:36px" data-at="r4b" data-fx="fade" data-hide="1">View</text>
<rect x="1084" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r5" data-fx="fade" data-hide="1" /><text x="1200" y="472" text-anchor="middle" style="font-size:36px" data-at="r5" data-fx="fade" data-hide="1">View</text>
<rect x="1332" y="422" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="r5b" data-fx="fade" data-hide="1" /><text x="1448" y="472" text-anchor="middle" style="font-size:36px" data-at="r5b" data-fx="fade" data-hide="1">Change</text>
<text x="0" y="560" data-at="r6" data-fx="fade" font-weight="500" hl="r6b">9 of the 25</text>
--- @lk
# What __@ti3 the roles took care of__
buckets h=230
- @l1 ![payslips-sealed] Payroll
  - @l2 Nobody in sales needs it
  - @l3 So __@l3b Dev doesn't get it__
- @l4 ![ledger] Journal entries
  - @l5 Ana enters. Ben approves
  - @l6 __@l6b* Two duties, two people__
text @l7 Most business systems __@l7b work this way__
```

So Polar starts again. This time, nobody hands out files. [s1] They describe [s1b] the jobs first, [s2] and each job gets [s2b] what it needs. [s3] [s3b] That's [ti1] role-based access control, or {RBAC|R back}. [gr] [r1] An accountant enters journal entries. [r2] The controller approves them, [r2b] and can look at payroll [r2c] and contracts. [r3] HR changes payroll. [r4] Sales has the customer list, [r4b] and can read the contracts. [r5] And the chief executive reads the contracts, [r5b] and keeps the minutes. [r6] [ti2] That's [r6b] 9 out of 25. [lk] [l1] Now look at Dev. Payroll isn't there, [l2] because nobody in sales needs it, [l3] [l3b] and Dev only gets what sales gets. [l4] And look at the first column. [l5] One role enters, and another one approves. [l6] So [ti3] the roles keep [l6b] those two duties apart, without anybody having to remember. [l7] Most business systems [l7b] work this way.

## When somebody changes jobs (life)

```screen
# A role is only right __@ti1=yellow while the job is__
[left 42]
image id-badge 1:1 w=440
[right]
list plain
- @v1 Ana joins: __@v1b accounting role__ ;; @v1c One person asks, __@v1d and another approves__
- @v2 Two years later: __@v2b sales role__ ;; @v2c She asks for it __@v2d on the first day__
text @v5 Will she ask you __@v5b to take the old role away__?
--- @mv
# Nobody asks you __@ti2=yellow to take access away__
[left 42]
image left-but-still-has-keys 1:1 w=480
[right]
list ticks
- (v@w1) @w1 The new role is added
- (x@w2) @w2 The old role __@w2b=yellow stays__
text @w3 Ana makes a sale, // and __@w3b=yellow enters the journal entry for it__
--- @rv
# So somebody __@ti3 has to go looking__
[left 42]
image access-list-review 1:1 w=480
[right]
list plain
- @v3 Every quarter ;; Each manager says __@v3b who still needs what__
- @v4 When somebody leaves ;; __@v4b All of it goes__, promptly
```

But a role is only as good as [ti1] the last time somebody updated it. Take Ana. [v1] When she joins, she gets [v1b] the accounting role, [v1c] because somebody asked for it, [v1d] and somebody else approved it. [v2] Two years later, she moves [v2b] to sales. [v2c] She needs the sales role [v2d] on the first day, or she can't work, so she'll ask for it. [v5] Will she ask you [v5b] to take the old one away? [pause 1] [mv] [w1] Probably not. [w2] So [ti2] [w2b] nobody does. [w3] Now she can make a sale, [w3b] and enter the journal entry for it. That's how people collect access, one job at a time. [rv] [v3] So [ti3] every quarter, each manager looks at a list, [v3b] and says who still needs what. [v4] And when somebody leaves, [v4b] all of it goes, promptly.

## The label decides (mac)

```screen
# Polar Inc. works for __@ti0 the government__
[left 42]
image government 1:1 w=480
[right]
list plain
- @gv1 It works on __@gv2 a defense contract__
- @gv3 So it follows __@gv4 the government's rules__
--- @lb
# The label decides, __@ti1 in the shape of a staircase__
svg h=590
<text x="0" y="160" font-weight="500">Dev</text>
<text x="0" y="244" font-weight="500">Ana</text>
<text x="0" y="328" font-weight="500">Ben</text>
<text x="0" y="412" font-weight="500">Carla</text>
<text x="0" y="496" font-weight="500">Eve</text>
<text x="456" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Customer list</text>
<text x="704" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Journal entries</text>
<text x="952" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Contracts</text>
<text x="1200" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Payroll</text>
<text x="1448" y="36" text-anchor="middle" font-weight="500" style="font-size:36px">Board minutes</text>
<rect x="340" y="110" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="110" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="110" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="110" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="110" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="194" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="194" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="194" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="194" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="194" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="278" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="278" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="278" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="278" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="278" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="362" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="362" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="362" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="362" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="362" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="340" y="446" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="588" y="446" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="836" y="446" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1084" y="446" width="232" height="74" rx="6" style="fill:var(--building)" />
<rect x="1332" y="446" width="232" height="74" rx="6" style="fill:var(--building)" />
<text x="456" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Confidential</text>
<text x="704" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Confidential</text>
<text x="952" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Secret</text>
<text x="1200" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Secret</text>
<text x="1448" y="84" text-anchor="middle" class="ax" style="font-size:36px" data-at="m1" data-fx="fade">Top secret</text>
<text x="118" y="160" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Confidential</text>
<text x="118" y="244" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Confidential</text>
<text x="118" y="328" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Secret</text>
<text x="118" y="412" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Secret</text>
<text x="118" y="496" class="ax" style="font-size:36px" data-at="m2" data-fx="fade">Top secret</text>
<rect x="340" y="110" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b" data-fx="fade" data-hide="1" /><text x="456" y="160" text-anchor="middle" style="font-size:36px" data-at="m3b" data-fx="fade" data-hide="1">In</text>
<rect x="588" y="110" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.15" data-fx="fade" data-hide="1" /><text x="704" y="160" text-anchor="middle" style="font-size:36px" data-at="m3b+0.15" data-fx="fade" data-hide="1">In</text>
<rect x="340" y="194" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.30" data-fx="fade" data-hide="1" /><text x="456" y="244" text-anchor="middle" style="font-size:36px" data-at="m3b+0.30" data-fx="fade" data-hide="1">In</text>
<rect x="588" y="194" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.45" data-fx="fade" data-hide="1" /><text x="704" y="244" text-anchor="middle" style="font-size:36px" data-at="m3b+0.45" data-fx="fade" data-hide="1">In</text>
<rect x="340" y="278" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.60" data-fx="fade" data-hide="1" /><text x="456" y="328" text-anchor="middle" style="font-size:36px" data-at="m3b+0.60" data-fx="fade" data-hide="1">In</text>
<rect x="588" y="278" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.75" data-fx="fade" data-hide="1" /><text x="704" y="328" text-anchor="middle" style="font-size:36px" data-at="m3b+0.75" data-fx="fade" data-hide="1">In</text>
<rect x="836" y="278" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+0.90" data-fx="fade" data-hide="1" /><text x="952" y="328" text-anchor="middle" style="font-size:36px" data-at="m3b+0.90" data-fx="fade" data-hide="1">In</text>
<rect x="1084" y="278" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.05" data-fx="fade" data-hide="1" /><text x="1200" y="328" text-anchor="middle" style="font-size:36px" data-at="m3b+1.05" data-fx="fade" data-hide="1">In</text>
<rect x="340" y="362" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.20" data-fx="fade" data-hide="1" /><text x="456" y="412" text-anchor="middle" style="font-size:36px" data-at="m3b+1.20" data-fx="fade" data-hide="1">In</text>
<rect x="588" y="362" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.35" data-fx="fade" data-hide="1" /><text x="704" y="412" text-anchor="middle" style="font-size:36px" data-at="m3b+1.35" data-fx="fade" data-hide="1">In</text>
<rect x="836" y="362" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.50" data-fx="fade" data-hide="1" /><text x="952" y="412" text-anchor="middle" style="font-size:36px" data-at="m3b+1.50" data-fx="fade" data-hide="1">In</text>
<rect x="1084" y="362" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.65" data-fx="fade" data-hide="1" /><text x="1200" y="412" text-anchor="middle" style="font-size:36px" data-at="m3b+1.65" data-fx="fade" data-hide="1">In</text>
<rect x="340" y="446" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.80" data-fx="fade" data-hide="1" /><text x="456" y="496" text-anchor="middle" style="font-size:36px" data-at="m3b+1.80" data-fx="fade" data-hide="1">In</text>
<rect x="588" y="446" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+1.95" data-fx="fade" data-hide="1" /><text x="704" y="496" text-anchor="middle" style="font-size:36px" data-at="m3b+1.95" data-fx="fade" data-hide="1">In</text>
<rect x="836" y="446" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+2.10" data-fx="fade" data-hide="1" /><text x="952" y="496" text-anchor="middle" style="font-size:36px" data-at="m3b+2.10" data-fx="fade" data-hide="1">In</text>
<rect x="1084" y="446" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+2.25" data-fx="fade" data-hide="1" /><text x="1200" y="496" text-anchor="middle" style="font-size:36px" data-at="m3b+2.25" data-fx="fade" data-hide="1">In</text>
<rect x="1332" y="446" width="232" height="74" rx="6" style="fill:var(--tint)" data-at="m3b+2.40" data-fx="fade" data-hide="1" /><text x="1448" y="496" text-anchor="middle" style="font-size:36px" data-at="m3b+2.40" data-fx="fade" data-hide="1">In</text>
<text x="0" y="580" data-at="m3" data-fx="fade">Clearance <tspan font-weight="500">at least as high</tspan> as the label? You are in</text>
--- @no
# The third way: __@ti2* mandatory access control (MAC)__
[left 42]
image locked-files 1:1 w=460
[right]
big @m4 Carla can't share payroll
list ticks
- (x@m5) @m5 She __@m5b=yellow can't change the label__
- (x@m6) @m6 __@m6b=yellow Neither can Dev's boss__
text @m7 __@m7b The central policy__ decides
text @m8 The strictest, and __@m8b=yellow too much for most businesses__
```

Now the third one. [gv1] Let's say that Polar works on [gv2] a defense contract, [gv3] and it has to follow [ti0] [gv4] the government's rules. [lb] [m1] Every file gets a label. Confidential, secret, or top secret. [m2] And every person gets a clearance, with the same words. [m3] When you open a file, the system compares the two. If your clearance is at least as high as the label, [m3b] you're in. If not, you're out. See the shape it makes? [ti1] It's a staircase. Now, can Carla share payroll with Dev for the afternoon? [pause 1] [no] [m4] She can't. It's her file, and it doesn't matter. [m5] She [m5b] can't change the label, [m6] and [m6b] neither can Dev's boss. That's [ti2] mandatory access control, or {MAC|mack}. [m7] [m7b] The central policy decides. [m8] It's the strictest of the three, and [m8b] for most businesses, it would be too much.

## Two more that you may meet (more)

```screen
# The exam may describe __@ti1 two more ways__
[left 42]
image calendar 1:1 w=440
[right]
big @u1 __@u1b* Rule-based access control__
list plain
- @u2 One rule, __@u2b for everybody__
- @u3 No sign-ins to payroll __@u3b on weekends__
text @u4 Rule and role both start with R, // so __@u4b=yellow read the story__
--- @ab
# __@ti2* Attribute-based access control__ checks facts
big @ab1 An attribute is __@ab2 a fact__
table @z0 Ben approves an invoice | <The fact it checks
- @z1 Is it from his department? | @z1b __@z1c The person__
- @z2 Is it within his limit, $5,000? | @z2b __@z2c The invoice__
- @z3 Is he on a company laptop? | @z3b __@z3c The device__
text @z4 One no, and __@z4b=yellow he can't approve it__
```

Those are the three you have to know. [u1] The exam may also describe [ti1] two more. In [u1b] rule-based access control, [u2] one rule applies [u2b] to everybody, whatever their job is. [u3] Nobody signs in to payroll [u3b] on a weekend, for example. [u4] Rule-based and role-based start with the same letter, so [u4b] read the story, and not the abbreviation. [ab] The other one is [ti2] attribute-based. [ab1] An attribute is [ab2] a fact, and the system checks a few of them each time. [z0] Say that Ben wants to approve an invoice. [z1] Is it from his department? [z1b] That's a fact [z1c] about Ben. [z2] Is it within his limit, which is $5,000? [z2b] That's [z2c] about the invoice. [z3] And is he on a company laptop? [z3b] That's [z3c] about the device. [z4] If one answer is no, [z4b] he can't approve it.

## Which file, and what you can do in it (two)

```screen
# __@ti1 Two questions__ about every square in the grid
buckets h=230
- @t1 ![filing-cabinet] __@t1b* Need to know__
  - @t1c __@t1d Which information__ can you see?
  - @t2 HR staff: only __@t2b the departments they support__
- @t3 ![key-not-handed-over] __@t3b* Least privilege__
  - @t3c __@t3d How much__ can you do?
  - @t4 Update a file: yes. __@t4b=yellow Approve a raise: no__
text @t8 One picks the square. __@t8b The other says what's written in it__
--- @al
# And one more word: __@ti2* allowlisting__
[left 42]
image guest-list-rope 1:1 w=480
[right]
big @t5 A list of __@t5b what is approved__
list plain
- @t6 Programs, or email senders
- @t7 Everything else __@t7b is blocked__
```

Whichever way you decide, there are [ti1] two questions to ask about every square. The exam has a name for each, and it likes to swap them. [t1] The first is [t1b] need to know. [t1c] [t1d] Which information can you see? [t2] Say that HR has four people, and each one supports a few departments. If they can only open the files for [t2b] those departments, that's need to know. [t3] The second is [t3b] least privilege. [t3c] [t3d] How much can you do? [t4] If they can update a file, [t4b] but they can't approve a raise, that's least privilege. [t8] So one picks the square, and [t8b] the other says what's written in it. [al] And there's a third word to know, [ti2] allowlisting. [t5] That's a list of [t5b] what's approved, [t6] such as programs or email senders, [t7] and everything else [t7b] is blocked.

## The list behind the file (acl)

```screen
# Start with __@ti1 the file, and not the policy__
[left 46]
image it-auditor-at-rack 1:1 w=460
[right]
big @x0 __@x0a* Access control list (ACL)__
text @x0b Who can get in, and __@x0c what they can do__
doc @x0d Payroll ;; Printed while you watch
- @x1 Carla | Change
- @x2 Ben | View
- @x3 Dev | View
- @x4 Eve | View
- @x5 Everybody else | __@x5b No access__
--- @cmp
# Does the system __@ti2 match the roles__?
table | <The list | <The role | <Match?
- @y1 Carla, HR | Change | Change | @y1b __@y1c Yes__
- @y2 Ben, controller | View | View | @y2b __@y2c Yes__
- @y3 Dev, sales | View | None | @y3b __@y3c=yellow No__
- @y4 Eve, CEO | View | None | @y4b __@y4c=yellow No__
--- @ex
# Maybe Eve should have it
[left 42]
image approval-seal 1:1 w=420
[right]
list numbers
- @y5 Somebody __@y5b approves it__
- @y5c It goes __@y5d into the role__
text @y6 Until then: __@y6b=yellow* two exceptions__ on one file
--- @lim
# Two more controls __@ti4 narrow it down__
buckets h=230
- @e1 ![clock] __@e1b* Account restrictions__
  - @e2 __@e2b Hours__ when you can sign in
  - @e3 A stolen password __@e3b fails at night__
- @e4 ![badge-at-every-door] __@e4b* Physical barriers__
  - @e5 __@e5b A badge__ at the door
  - @e6 __@e6b The server room__ stays locked
--- @adm
# Some accounts __@ti3=yellow can change the list itself__
[left 42]
image brown-admin 1:1 w=460
[right]
big @q1 __@q1b* Privileged accounts__
list ticks
- (v@q2) @q2 Used __@q2b only for that work__
- (v@q3) @q3 __@q3b A second proof__ to sign in
- (v@q4) @q4 __@q4b A log__ of what they do
- (v@q5) @q5 Only __@q5b for as long as it's needed__
```

How would you check any of this? Don't start with the policy. [ti1] Start with the file. [x0] Behind every file, there's [x0a] an access control list, or {ACL|A C L}. [x0b] It says who can get in, [x0c] and what they can do, and the system reads it each time somebody clicks. [x0d] So have the system print the one for payroll, while you watch. [x1] Carla, [x2] Ben, [x3] Dev, [x4] Eve, [x5] [x5b] and nobody else. [cmp] Then put it [ti2] next to the roles that Polar approved. [y1] Carla [y1b] [y1c] matches, [y2] and Ben [y2b] [y2c] matches. [y3] And Dev? [y3b] [y3c] Sales has no payroll. [y4] [y4b] [y4c] And neither does the chief executive. Maybe Eve should have it. [ex] [y5] But then [y5b] somebody approves it, [y5c] and it goes [y5d] into the role. [y6] Until then, you've got [y6b] two exceptions on one file. [pause 0.8] [lim] A list says who gets in, and [ti4] two more controls make that narrower. [e1] The first is [e1b] account restrictions. [e2] Say that Carla's account only works during [e2b] office hours. [e3] If somebody steals her password, [e3b] it's no good to them at three in the morning. [e4] The second is [e4b] a physical barrier, [e5] such as [e5b] a badge reader on a door, [e6] so that not everybody can walk into [e6b] the server room. [pause 0.8] [adm] And who could change that list? An administrator can. [q1] These are called [q1b] privileged accounts, and [ti3] they can give anybody access to anything, so they get stricter rules. [q2] The administrator uses a separate account, [q2b] only for that work. [q3] It asks for [q3b] a second proof. [q4] It leaves [q4b] a log of everything they do. [q5] And they have it [q5b] only for as long as they need it.

## Listen for who decides (recap)

```screen
# Find __@ti1 who decides__, and you have the model
[left 74]
recap
- @r1 :user: The owner of the file | @r1b __@r1c* Discretionary__ (DAC)
- @r2 :briefcase: The job | @r2b __@r2c* Role-based__ (RBAC)
- @r3 :tag: A label and a clearance | @r3b __@r3c* Mandatory__ (MAC)
- @r4 :folder: Which information | @r4b __@r4c* Need to know__
- @r5 :pencil: How much you can do | @r5b __@r5c* Least privilege__
[right]
image keys 1:1 w=340
```

So when you get one of these, find out [ti1] who's deciding. [r1] If it's the person who owns the file, [r1b] it's [r1c] discretionary. [r2] If it comes with the job, [r2b] it's [r2c] role-based. [r3] If it's a label and a clearance, and nobody can change it, [r3b] it's [r3c] mandatory. [r4] Then, which information you can see [r4b] is [r4c] need to know. [r5] And how much you can do with it [r5b] is [r5c] least privilege.

## Where to go next (outro)

[links] And Dev? Somebody at Polar took the file back, and then went to look at the rest of the column. [next] All of this works while the files stay inside the company. In the next video, they're on somebody's own phone, and the phone's in the back of a taxi.
