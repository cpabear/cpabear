---
number: 6.3
title: The process on paper // and the process in the room
subtitle: Five differences, and what each one means
bear: aud
question: MCQ-ISC-00308
---

## Nobody was lying (hook)

```screen
# The manual has six steps
[left 52]
image @img review-talk 1:1 w=430
[right]
note @five Five of them are different ;; when somebody really does them
note @fine And one of those isn't a problem
```

We asked a clerk at Polar Inc. how an invoice gets paid. We got the same six steps that are in the manual, in the same order. The clerk wasn't lying. That's how it's supposed to work. [img] Then we pulled up a chair, and watched. [five] Five of the six steps were different. [fine] And one of those five isn't really a problem. [title] In this video, we'll find all five, and decide what each one means: which one wastes time, which one leaves a hole, and which one just means that somebody should fix the manual.

## Two invoices to follow (how)

```screen
# Take one invoice from each path
[left 70]
table Vendor | <What for | Amount
- @u Ursa Packaging | Shipping boxes | $14,600
- @k Kodiak Freight | One delivery | $1,250
note @ten Over $10,000 ;; A manager has to approve it
[right]
image sql-table-join 1:1 w=350
```

This is a walkthrough. AUD showed you how one goes: you follow something real from the beginning to the end, and at every stop you ask, and then you look. So which invoice do you pick? Polar treats big ones and small ones differently, so one isn't enough. [u] We'll take Ursa Packaging's, for $14,600. That one's big, [ten] so a manager has to approve it. [k] And we'll take a little one from Kodiak Freight, for $1,250.

## What the manual says (paper)

```screen
# Six steps in the manual
svg h=520
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<g data-at="m1" data-fx="fade"><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m2" data-fx="fade"><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m3" data-fx="fade"><text x="817" y="40" text-anchor="middle" font-weight="500">Match</text><text x="817" y="122" text-anchor="middle" class="sm">Every invoice</text><circle cx="817" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m4" data-fx="fade"><text x="1058" y="40" text-anchor="middle" font-weight="500">Approve</text><text x="1058" y="122" text-anchor="middle" class="sm">In the system</text><circle cx="1058" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m5" data-fx="fade"><text x="1299" y="40" text-anchor="middle" font-weight="500">Pay</text><text x="1299" y="122" text-anchor="middle" class="sm">Signed checks</text><circle cx="1299" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m6" data-fx="fade"><text x="1540" y="40" text-anchor="middle" font-weight="500">Reconcile</text><text x="1540" y="122" text-anchor="middle" class="sm">Every month</text><circle cx="1540" cy="176" r="15" fill="var(--text)" /></g>
```

First, the manual. [m1] Purchasing adds the vendors, and it's the only one that can change them. [m2] A clerk in accounts payable keys in each invoice. [m3] Next, the match. We drew it in the system's lane, and that's where the match screen is. But for now, it doesn't run by itself. The clerk opens it for every invoice, and checks it against the order and the goods. [m4] If it's over $10,000, a manager approves it in the system. [m5] The controller signs the checks. [m6] And once a month, somebody agrees the payables to the general ledger. Now let's go and watch it.

## What we saw (room)

```screen
# The same six steps, seen from a chair
svg h=520
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<path d="M335 430H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<text x="0" y="442" font-weight="500">In the room</text>
<g><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s1" data-fx="fade" data-hide="1"><path d="M335 210L335 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="335" cy="430" r="15" fill="var(--text)" /><text x="335" y="498" text-anchor="middle" class="sm">Clerks too</text></g>
<g><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s2" data-fx="fade" data-hide="1"><path d="M576 210L576 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="576" cy="430" r="15" fill="var(--text)" /><text x="576" y="498" text-anchor="middle" class="sm">Keyed twice</text></g>
<g><text x="817" y="40" text-anchor="middle" font-weight="500">Match</text><text x="817" y="122" text-anchor="middle" class="sm">Every invoice</text><circle cx="817" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s3" data-fx="fade" data-hide="1"><path d="M817 210L817 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="817" cy="430" r="15" fill="var(--text)" /><text x="817" y="498" text-anchor="middle" class="sm">Over $5,000</text></g>
<g><text x="1058" y="40" text-anchor="middle" font-weight="500">Approve</text><text x="1058" y="122" text-anchor="middle" class="sm">In the system</text><circle cx="1058" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s4" data-fx="fade" data-hide="1"><path d="M1058 210L1058 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="1058" cy="430" r="15" fill="var(--text)" /><text x="1058" y="498" text-anchor="middle" class="sm">By email</text></g>
<g><text x="1299" y="40" text-anchor="middle" font-weight="500">Pay</text><text x="1299" y="122" text-anchor="middle" class="sm">Signed checks</text><circle cx="1299" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s5" data-fx="fade" data-hide="1"><path d="M1299 210L1299 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="1299" cy="430" r="15" fill="var(--text)" /><text x="1299" y="498" text-anchor="middle" class="sm">Bank transfer</text></g>
<g><text x="1540" y="40" text-anchor="middle" font-weight="500">Reconcile</text><text x="1540" y="122" text-anchor="middle" class="sm">Every month</text><circle cx="1540" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="s6" data-fx="fade" data-hide="1"><path d="M1540 210L1540 396" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1540" cy="430" r="15" fill="var(--green)" /><text x="1540" y="498" text-anchor="middle" class="sm">Every month</text></g>
```

Both invoices come in by email. [s2] The clerk types each one into a spreadsheet, and then types it again into the system. [s3] For Ursa's, the clerk opens the match screen, and everything agrees. For Kodiak's, nobody opens it. The clerks only match the ones over $5,000. [s4] Ursa's needs the manager, but the manager's away. An email comes back, "{OK|okay} to pay", and the clerk releases the invoice. [s5] When do we get to watch the checks being signed? We don't. Polar stopped writing checks in March. Now it pays by bank transfer, and the treasurer approves each batch on the bank's website. [s1] And when we ask about new vendors, the clerk says, "I add them, when Purchasing's busy." [s6] So only the last step is what it says on paper. Write that down too, even though it agrees.

## Two questions (sort)

```screen
# What do you call a difference?
[left 68]
table What you found | <What it's called
- @n1 It's no control, and it costs time | Inefficiency
- @n2 A good control, not followed | Deviation
- @n3 No control, or one that can't work | Control gap
- @n4 A new way that works | Documentation update
[right]
image tracker 1:1 w=370
```

So what do you call each of these five? Two questions sort them out. First, does it touch a control? [n1] If it doesn't, and it only wastes time, it's an inefficiency. If it does, ask the second question. Would the control in the manual work, if people followed it? [n2] If it would, but they don't, that's a deviation. [n3] If there isn't a control there, or it couldn't work even if everybody followed it, that's a control gap. [n4] And sometimes the process changed for a good reason, and the risk is still covered. Then it's only the manual that's wrong.

## The spreadsheet and the match (first)

```screen
# Does anybody use the spreadsheet?
[left 68]
table The spreadsheet |
- @b1 Minutes for each invoice | 3
- @b2 Invoices a month | 1,500
- (total) @b3 Hours of typing a month | 75
note @b4 $36,000 a year ;; ==@b5! For a list that the system already has==
[right]
image data-center 1:1 w=370
--- @skip
# Four out of five invoices were never matched
[left 66]
stack @c1 max=1500 By count: 1,500 invoices in October
- @c1+0.4 green 1200 80% not matched
- @c1+0.8 gray 300
stack @c2 max=7.8 By value: $7.8 million
- @c2+0.4 green 1.8 23% not matched
- @c2+0.8 gray 6
note @c3 $5,000 or less ;; Nobody checks that the goods came
[right]
image plan 1:1 w=370
```

Take the spreadsheet first. [b1] It's 3 minutes for each invoice, [b2] 1,500 times a month. [b3] That's 75 hours a month, [b4] or $36,000 a year. And who reads it? Only the clerk. [b5] The system already has a report with the same list. It isn't a control, so it's an inefficiency, and Polar should just stop.

[skip] The match is different. That's a real control, and it would work. People just aren't doing it. So that's a deviation, and the next thing to ask is how often. [c1] In October, 80 percent of the invoices were never matched. [c2] They're the small ones, so it's only 23 percent of the money. [c3] But a bill for something that never came could go right through, if it's small enough. Why did it happen? The clerks got busy, and their manager said it was {OK|okay}. Nobody ever looked at the risk.

## The approval, twice (approval)

```screen
# One difference can be two problems
[left 47]
svg h=560 w=720
<g data-at="d1" data-fx="fade"><circle cx="30" cy="30" r="19" fill="var(--track)" /><circle cx="92" cy="30" r="19" fill="var(--track)" /><circle cx="154" cy="30" r="19" fill="var(--track)" /><circle cx="216" cy="30" r="19" fill="var(--track)" /><circle cx="278" cy="30" r="19" fill="var(--track)" /><circle cx="340" cy="30" r="19" fill="var(--track)" /><circle cx="402" cy="30" r="19" fill="var(--track)" /><circle cx="464" cy="30" r="19" fill="var(--track)" /><circle cx="526" cy="30" r="19" fill="var(--track)" /><circle cx="588" cy="30" r="19" fill="var(--track)" /><circle cx="650" cy="30" r="19" fill="var(--track)" /><circle cx="712" cy="30" r="19" fill="var(--track)" /><circle cx="30" cy="86" r="19" fill="var(--track)" /><circle cx="92" cy="86" r="19" fill="var(--track)" /><circle cx="154" cy="86" r="19" fill="var(--track)" /><circle cx="216" cy="86" r="19" fill="var(--track)" /><circle cx="278" cy="86" r="19" fill="var(--track)" /><circle cx="340" cy="86" r="19" fill="var(--track)" /><circle cx="402" cy="86" r="19" fill="var(--track)" /><circle cx="464" cy="86" r="19" fill="var(--track)" /><circle cx="526" cy="86" r="19" fill="var(--track)" /><circle cx="588" cy="86" r="19" fill="var(--track)" /><circle cx="650" cy="86" r="19" fill="var(--track)" /><circle cx="712" cy="86" r="19" fill="var(--track)" /><circle cx="30" cy="142" r="19" fill="var(--track)" /><circle cx="92" cy="142" r="19" fill="var(--track)" /><circle cx="154" cy="142" r="19" fill="var(--track)" /><circle cx="216" cy="142" r="19" fill="var(--track)" /><circle cx="278" cy="142" r="19" fill="var(--track)" /><circle cx="340" cy="142" r="19" fill="var(--track)" /><circle cx="402" cy="142" r="19" fill="var(--track)" /><circle cx="464" cy="142" r="19" fill="var(--track)" /><circle cx="526" cy="142" r="19" fill="var(--track)" /><circle cx="588" cy="142" r="19" fill="var(--track)" /><circle cx="650" cy="142" r="19" fill="var(--track)" /><circle cx="712" cy="142" r="19" fill="var(--track)" /><circle cx="30" cy="198" r="19" fill="var(--track)" /><circle cx="92" cy="198" r="19" fill="var(--track)" /><circle cx="154" cy="198" r="19" fill="var(--track)" /><circle cx="216" cy="198" r="19" fill="var(--track)" /><circle cx="278" cy="198" r="19" fill="var(--track)" /><circle cx="340" cy="198" r="19" fill="var(--track)" /><circle cx="402" cy="198" r="19" fill="var(--track)" /><circle cx="464" cy="198" r="19" fill="var(--track)" /><circle cx="526" cy="198" r="19" fill="var(--track)" /><circle cx="588" cy="198" r="19" fill="var(--track)" /><circle cx="650" cy="198" r="19" fill="var(--track)" /><circle cx="712" cy="198" r="19" fill="var(--track)" /><circle cx="30" cy="254" r="19" fill="var(--track)" /><circle cx="92" cy="254" r="19" fill="var(--track)" /><circle cx="154" cy="254" r="19" fill="var(--track)" /><circle cx="216" cy="254" r="19" fill="var(--track)" /><circle cx="278" cy="254" r="19" fill="var(--track)" /><circle cx="340" cy="254" r="19" fill="var(--track)" /><circle cx="402" cy="254" r="19" fill="var(--track)" /><circle cx="464" cy="254" r="19" fill="var(--track)" /><circle cx="526" cy="254" r="19" fill="var(--track)" /><circle cx="588" cy="254" r="19" fill="var(--track)" /><circle cx="650" cy="254" r="19" fill="var(--track)" /><circle cx="712" cy="254" r="19" fill="var(--track)" /><circle cx="30" cy="310" r="19" fill="var(--track)" /><circle cx="92" cy="310" r="19" fill="var(--track)" /><circle cx="154" cy="310" r="19" fill="var(--track)" /><circle cx="216" cy="310" r="19" fill="var(--track)" /><circle cx="278" cy="310" r="19" fill="var(--track)" /><circle cx="340" cy="310" r="19" fill="var(--track)" /><circle cx="402" cy="310" r="19" fill="var(--track)" /><circle cx="464" cy="310" r="19" fill="var(--track)" /><circle cx="526" cy="310" r="19" fill="var(--track)" /><circle cx="588" cy="310" r="19" fill="var(--track)" /><circle cx="650" cy="310" r="19" fill="var(--track)" /><circle cx="712" cy="310" r="19" fill="var(--track)" /><circle cx="30" cy="366" r="19" fill="var(--track)" /><circle cx="92" cy="366" r="19" fill="var(--track)" /><circle cx="154" cy="366" r="19" fill="var(--track)" /><circle cx="216" cy="366" r="19" fill="var(--track)" /><circle cx="278" cy="366" r="19" fill="var(--track)" /><circle cx="340" cy="366" r="19" fill="var(--track)" /></g>
<g data-at="d2" data-fx="fade"><circle cx="402" cy="366" r="19" fill="var(--green)" /><circle cx="464" cy="366" r="19" fill="var(--green)" /><circle cx="526" cy="366" r="19" fill="var(--green)" /><circle cx="588" cy="366" r="19" fill="var(--green)" /><circle cx="650" cy="366" r="19" fill="var(--green)" /><circle cx="712" cy="366" r="19" fill="var(--green)" /><circle cx="30" cy="422" r="19" fill="var(--green)" /><circle cx="92" cy="422" r="19" fill="var(--green)" /><circle cx="154" cy="422" r="19" fill="var(--green)" /><circle cx="216" cy="422" r="19" fill="var(--green)" /><circle cx="278" cy="422" r="19" fill="var(--green)" /><circle cx="340" cy="422" r="19" fill="var(--green)" /><circle cx="402" cy="422" r="19" fill="var(--green)" /><circle cx="464" cy="422" r="19" fill="var(--green)" /><circle cx="526" cy="422" r="19" fill="var(--green)" /><circle cx="588" cy="422" r="19" fill="var(--green)" /><circle cx="650" cy="422" r="19" fill="var(--green)" /><circle cx="712" cy="422" r="19" fill="var(--green)" /><circle cx="30" cy="478" r="19" fill="var(--green)" /><circle cx="92" cy="478" r="19" fill="var(--green)" /><circle cx="154" cy="478" r="19" fill="var(--green)" /><circle cx="216" cy="478" r="19" fill="var(--green)" /><circle cx="278" cy="478" r="19" fill="var(--green)" /><circle cx="340" cy="478" r="19" fill="var(--green)" /><circle cx="402" cy="478" r="19" fill="var(--green)" /><circle cx="464" cy="478" r="19" fill="var(--green)" /><circle cx="526" cy="478" r="19" fill="var(--green)" /><circle cx="588" cy="478" r="19" fill="var(--green)" /><circle cx="650" cy="478" r="19" fill="var(--green)" /><circle cx="712" cy="478" r="19" fill="var(--green)" /><circle cx="30" cy="534" r="19" fill="var(--green)" /><circle cx="92" cy="534" r="19" fill="var(--green)" /><circle cx="154" cy="534" r="19" fill="var(--green)" /><circle cx="216" cy="534" r="19" fill="var(--green)" /><circle cx="278" cy="534" r="19" fill="var(--green)" /><circle cx="340" cy="534" r="19" fill="var(--green)" /><circle cx="402" cy="534" r="19" fill="var(--green)" /><circle cx="464" cy="534" r="19" fill="var(--green)" /><circle cx="526" cy="534" r="19" fill="var(--green)" /><circle cx="588" cy="534" r="19" fill="var(--green)" /><circle cx="650" cy="534" r="19" fill="var(--green)" /><circle cx="712" cy="534" r="19" fill="var(--green)" /></g>
[right]
note @o1 120 big invoices in October
note @o2 42 released by a clerk
table What happened | <What it's called
- @o3 Approved by email | Deviation
- (hl@o5) @o4 Clerks can release it | Control gap
```

Now, that email. The manager did say yes. So is it a problem? [d1] [o1] In October, there were 120 invoices over $10,000. [d2] [o2] For 42 of them, the system says that a clerk approved it. The manager may have said yes to all 42, but you can't prove that from the system. [o3] The manual says to approve it there, so that's a deviation. But why could the clerk release it at all? [o4] Because the system lets a clerk override the block. That's a control gap, [o5] because next time, there might not be any email. So one difference can be both. Take away the override, and let the manager approve from a phone.

## The vendors and the checks (rest)

```screen
# The manual says that clerks can only look
[left 68]
table Vendor changes in October | Number
- @v1 All of them | 38
- @v2 Made by a clerk | 11
- (hl@v5) @v3 To a bank account | 2
note @v4 Call those two vendors now ;; At a number you looked up yourself
[right]
image three-folders 1:1 w=370
--- @chk
# The checks are gone, and so is their control
[left 68]
table  | <Who approves the money
- @z1 In the manual | The controller signs each check
- @z2 Now | The treasurer approves each batch
note @z3 Still to do ;; Agree the bank's total to the system, and test it
[right]
image two-forms 1:1 w=370
```

[v1] Next, the vendors. In October, there were 38 changes to the vendor file. [v2] Clerks made 11 of them, [v3] and two of those changed a bank account. The manual says that clerks can only look. But nobody ever set the system up that way. So there was never a control for anybody to follow, and that makes it a control gap, not a deviation. [v5] The same person can change where the money goes, and then release the invoice. [v4] And don't wait for the report. Call those two vendors now, at a number that you looked up yourself.

[chk] And the checks? [z1] There aren't any, so the controller doesn't sign them. [z2] But the treasurer has to approve every batch at the bank, after somebody else sends it in. That covers the same risk, so it's only the manual that's out of date. [z3] But nobody's ever tested the new control, and nobody compares the bank's total with the system's. Polar still has to do both.

## All five together (all)

```screen
# Five differences, and four names for them
svg h=520
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<path d="M335 430H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<text x="0" y="442" font-weight="500">In the room</text>
<g><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M335 210L335 263" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 341L335 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k1" data-fx="fade" data-hide="1"><text x="335" y="315" text-anchor="middle" font-weight="500">Control gap</text></g>
<g><circle cx="335" cy="430" r="15" fill="var(--text)" /><text x="335" y="498" text-anchor="middle" class="sm">Clerks too</text></g>
<g><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M576 210L576 263" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M576 341L576 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k2" data-fx="fade" data-hide="1"><text x="576" y="315" text-anchor="middle" font-weight="500">Inefficiency</text></g>
<g><circle cx="576" cy="430" r="15" fill="var(--text)" /><text x="576" y="498" text-anchor="middle" class="sm">Keyed twice</text></g>
<g><text x="817" y="40" text-anchor="middle" font-weight="500">Match</text><text x="817" y="122" text-anchor="middle" class="sm">Every invoice</text><circle cx="817" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M817 210L817 263" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M817 341L817 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k3" data-fx="fade" data-hide="1"><text x="817" y="315" text-anchor="middle" font-weight="500">Deviation</text></g>
<g><circle cx="817" cy="430" r="15" fill="var(--text)" /><text x="817" y="498" text-anchor="middle" class="sm">Over $5,000</text></g>
<g><text x="1058" y="40" text-anchor="middle" font-weight="500">Approve</text><text x="1058" y="122" text-anchor="middle" class="sm">In the system</text><circle cx="1058" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M1058 210L1058 241" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1058 363L1058 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k4" data-fx="fade" data-hide="1"><text x="1058" y="294" text-anchor="middle" font-weight="500">Deviation</text><text x="1058" y="336" text-anchor="middle" font-weight="500">and gap</text></g>
<g><circle cx="1058" cy="430" r="15" fill="var(--text)" /><text x="1058" y="498" text-anchor="middle" class="sm">By email</text></g>
<g><text x="1299" y="40" text-anchor="middle" font-weight="500">Pay</text><text x="1299" y="122" text-anchor="middle" class="sm">Signed checks</text><circle cx="1299" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M1299 210L1299 241" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1299 363L1299 396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k5" data-fx="fade" data-hide="1"><text x="1299" y="294" text-anchor="middle" font-weight="500">Update</text><text x="1299" y="336" text-anchor="middle" font-weight="500">the manual</text></g>
<g><circle cx="1299" cy="430" r="15" fill="var(--text)" /><text x="1299" y="498" text-anchor="middle" class="sm">Bank transfer</text></g>
<g><text x="1540" y="40" text-anchor="middle" font-weight="500">Reconcile</text><text x="1540" y="122" text-anchor="middle" class="sm">Every month</text><circle cx="1540" cy="176" r="15" fill="var(--text)" /></g>
<g><path d="M1540 210L1540 263" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" /><path d="M1540 341L1540 396" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="k6" data-fx="fade" data-hide="1"><text x="1540" y="315" text-anchor="middle" font-weight="500">The same</text></g>
<g><circle cx="1540" cy="430" r="15" fill="var(--green)" /><text x="1540" y="498" text-anchor="middle" class="sm">Every month</text></g>
```

So here they all are. [k1] The vendors are a control gap. [k2] The spreadsheet is an inefficiency. [k3] The match is a deviation. [k4] The approval is both a deviation and a gap. [k5] The checks are a documentation update. [k6] And the last step is the same.

## Three for you (try)

```screen
# Name each one
[left 56]
list numbers
- @t1 A $24,000 order ;; Sent without the approval
- @t2 One big order, split into two ;; Nobody looks for that
- @t3 Requests on paper ;; Approved in the system now
[right]
countdown Which of the four is it?
image conveyor 1:1 w=280
--- @done
# Which of the four is it?
[left 68]
table What we found | <What it's called
- @a1 No approval on a $24,000 order | Deviation
- @a2 Nobody looks for split orders | Control gap
- @a3 Requests aren't on paper now | Documentation update
[right]
image signs-report 1:1 w=370
```

Here are three more, from Polar's purchasing. [t1] A buyer sent out a $24,000 order while the manager was on leave, and orders that big need the manager's approval. [t2] A buyer could split one big order into small ones, so nobody has to approve it, and nobody's looking for that. [t3] And the manual still says that requests are on paper, but they're approved in the system now, and that works better. [stop] Stop the video here, and name each one. [pause 8] [done] [a1] The first one's a deviation. The rule is good, and it wasn't followed. [a2] The second one's a control gap, because there's no control there at all. [a3] And the third one's only a documentation update.

## What a walkthrough can't tell you (recap)

```screen
# What do you do with each one?
[left 66]
recap
- @r1 Inefficiency | Drop it, or automate it
- @r2 Deviation | Ask why, and how often
- @r3 Control gap | Build a control
- @r4 Documentation update | Fix the manual, test the new control
note @r5 One good invoice ;; Says nothing about ==@r6! the other 17,999==
[right]
image torn-report 1:1 w=360
```

So here's what to do with each one. [r1] Drop an inefficiency, or let the system do it. [r2] For a deviation, ask why, and how often. [r3] For a gap, build a control. [r4] And for an old manual, write it again, and test what's new. [r5] And remember what a walkthrough can't tell you. If one invoice goes through perfectly, that says nothing about the other 17,999 that year. [r6] You'd have to test a sample.

## One from the book (question)

This one's from the chapter. A supervisor at Panda Industries tells you how the system stops an order when a customer's over the credit limit, and you want to know if it's true. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Is that asking, or looking?
[left 42]
table What you'd do | <Which is it?
- @k1 Ask the credit manager | <Asking
- @k2 Read the narrative | <Neither
- @k3 Get a signed statement | <Asking
- @k4 Trace a real order | <Looking
[right]
answers
- @x1 Ask the credit manager to describe the approval process in the same detail ;; Still only words
- @x2 Read the narrative to see whether it describes the block in the same way ;; It's what you're checking
- @x3 Obtain a signed statement from the supervisor that the block works ;; Still only words
- @ok Trace an actual over-limit order through the ERP and inspect its approval
```

[k1] You could ask the credit manager too. But that's two people telling you how it's supposed to work, [x1] and you still haven't seen it. [k2] You could read the narrative, but [x2] that's the very thing you're checking. [k3] A signed statement sounds strong, [x3] but it's still only the supervisor's word, in writing. [k4] So find a real order that went over the limit, and follow it. Did the system stop it? Did the credit manager approve it before it went out? [ok] That's what tracing it shows you.

## Where to go next (outro)

So sit down beside somebody, and watch. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on a process like Polar's. [next] And how should Polar fix the typing and the matching? In the next video, it could buy a robot, change a setting, or pay somebody else to do it. We'll work out what each one costs. [date] See you there.
