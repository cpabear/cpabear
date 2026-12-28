---
number: 5.6
title: Simulation: reconcile // the fixed asset register
subtitle: Two records of the same machines, $56,000 apart
bear: checklist
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Two records of the same machines (hook)

```screen
# What is __@ti1 a fixed asset register__?
[left 46]
image machine-tags 4:3 w=600
[right]
big @r1 A list of every machine
list plain
- @r2 Each one's __@r2+0.4 cost__ and __@r2+1.2 depreciation__
- @r3 The ledger has __@r3+0.6 only the totals__
- @r4 The two __@r4+0.4* have to agree__
--- @gov
# When __@ti2=yellow the list is wrong__
[left 38]
image warehouse 1:1 w=480
[right]
big @g1 U.S. Department of Defense
list plain
- @g1b __@g1b+0.4 26 million__ spare parts
- @g1c For its F-35 fighter jets
--- @g2
# What did __@g2+0.6 the auditors__ say?
[left 38]
image dusty-files 1:1 w=480
[right]
big @g2b The records // "__@g2b+0.6=line are inaccurate and incomplete__"
text @g3 So the parts __@g3+0.8=yellow can't go__ // on the financial statements
small U.S. Government Accountability Office, // GAO-27-108713, November 2026
```

[ti1] What is a fixed asset register? [r1] It's a list of every machine that a company owns, [r2] with its cost and its depreciation. [r3] The general ledger has only the totals, [r4] and the two have to agree. [gov] What happens when [ti2] the list is wrong? [g1] The U.S. Department of Defense owns [g1b] about 26 million spare parts [g1c] for its F-35 fighter jets. [g2] In 2026, government auditors said that the records of them [g2b] "are inaccurate and incomplete," [g3] and that this keeps the parts off its financial statements. A company's machines are the same idea. [title] In this video, two records of the same machines are $56,000 apart. We'll see [view] what's on the screen, and follow [press cutter wrapper] four differences back to their documents. Then we'll [agree] bring both records to the same cost, [roll entries] correct the depreciation, and write the entries. At the end, [explain] we'll explain the $56,000, [adds] and look at new machines that a review can miss.

## What is on the screen (view)

```screen
# __@ti1 Farrowgate Packaging__ has two records
[left 38]
image packages 1:1 w=480
[right]
big @a1 Cartons and shrink film
table Net of depreciation | Amount
- @a2 General ledger | $1,592,500
- @a3 Fixed asset register | 1,536,500
- (total) @a4 Difference | ((@a4+0.4=black $56,000))
--- @plan
# Can you just __@ti2=yellow write it off__?
[left 38]
image shrug 1:1 w=500
[right]
big The staff accountant's plan
list plain
- @p1 Charge $56,000 to __@p1+0.8 miscellaneous expense__
- @p2 The records would agree
- @p3 __@p3+0.3=yellow Nobody would know__ // what was wrong
--- @shot
# There are __@ti3 four exhibits__ and two records
[left 68]
shot exam-view.png
- @exh (until@open) box 36,400,1916,206 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 833,1186,500,494 ;; 2
- @colc box 1333,1186,500,494 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What to change // in the ledger
- @colc Column C ;; What to change // in the register
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @who
# Which record do you __@ti4 believe__?
cards h=220
- @w1 ![ledger] The ledger ;; __@w1+0.3=yellow Not always right__
- @w2 ![checklist] The register ;; __@w2+0.3=yellow Not always right__
- @w3 ![invoice] The documents ;; __@w3+0.4* These decide__
```

[ti1] Farrowgate Packaging [a1] makes cartons and shrink film. [a2] After depreciation, its ledger has $1,592,500 of machinery, [a3] and its register has $1,536,500. [a4] That's $56,000 apart. [plan] The staff accountant couldn't explain it. [p1] The plan is to charge the $56,000 to miscellaneous expense. [ti2] Can you just write it off? [p2] The records would agree, [p3] but nobody would know what was wrong. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti3] four exhibits along the top. [open] Click one, and it opens beside the task. [colb] Column B is what to change in the ledger, [colc] and column C is what to change in the register. If a record is right, enter a zero. [who] So which record do you [ti4] believe? [w1] Not the ledger, [w2] and not the register. Either one can be wrong. [w3] The invoice, the work order, or the bill of sale decides.

## The new press, and the conveyors (press)

```screen
# What does __@ti1 a new press__ cost?
[left 40]
image press 1:1 w=500
[right]
table Laminating press, April 1 | Amount
- @c1 Invoice | $300,000
- @c2 Freight | 12,000
- @c3 Installation | 24,000
- (total) @c4 Cost | ((@c4+0.4 $336,000))
--- @c5
# The service contract __@c5b=yellow stays out__
[left 38]
image contract 1:1 w=480
[right]
big @c5+0.6 $15,000, for the next three years
list plain
- @c5b It doesn't get the press ready
- @c5c It stays in __@c5c+0.4 prepaid expenses__
--- @c6
# The register has __@ti2=yellow only the invoice__
stack max=336000 In the ledger
- @c7 green 336000 __@c7+0.4 $336,000__
stack max=336000 In the register
- @c8 gray 300000 $300,000
- @c9 (hatch) 36000 __@c9+0.4* $36,000__ ;; Missing
table Answer | Ledger | Register
- @d1 Laminating press | ((@d1+0.5=black 0)) | ((@d1+1.4 36,000))
--- @cv
# Were the conveyors __@ti3 improved__?
[left 38]
image warranty-fix 1:1 w=480
[right]
big @v1 $18,000 of servicing, in June
list plain
- @v2 Clean the rollers, replace worn belts
- @v3 __@v3+0.4=yellow No__ longer life, and __@v3+1.4=yellow no__ added capacity
- @v4 So it's __@v4+0.3* an expense__
--- @v5
# One change __@v5+0.5 in each record__
table Change to the cost | Ledger | Register
- @v5+0.2 Laminating press | 0 | 36,000
- @v5+0.2 Conveyors | ((@v6 -18,000)) | ((@v7=black 0))
```

The first difference is [ti1] a new laminating press. [c1] The invoice is $300,000. [c2] It cost $12,000 to ship it, [c3] and $24,000 to install it. All of that gets it ready to use, [c4] so it cost $336,000. [c5] There's also a $15,000 service contract for the next three years. [c5b] It doesn't get the press ready, [c5c] so it stays in prepaid expenses. [c6] Now compare the two records. [c7] The ledger has $336,000, and it's right. [c8] The register has [ti2] only the invoice, [c9] so it's missing $36,000. [d1] The ledger's answer is zero, and the register's is $36,000. [cv] Next are the conveyors. [v1] In June, the ledger added $18,000 of work on them to machinery. Were they [ti3] improved? [v2] The work order says to clean the rollers and replace worn belts. [v3] The conveyors won't last longer, and they can't carry more. [v4] So it's normal servicing, and that's an expense. [v5] Put the two together. [v6] The ledger has to take $18,000 of servicing out. [v7] The register never had it, so its answer is zero.

## The machine that was sold (cutter)

```screen
# The die cutter was __@ti1 sold in August__
[left 40]
image die-cutter 1:1 w=500
[right]
big @k1 It cost $120,000
list plain
- @k2 Sold for __@k2+0.4 $26,000__ in cash
- @k3 The ledger took out __@k3+0.6=yellow only the cash__
- @k4 A sale takes out __@k4+0.4* the whole cost__
--- @s0
# How much is __@ti2 still in the ledger__?
stack max=120000 The die cutter's cost: $120,000
- @s1 gray 26000 $26,000 ;; Taken out
- @s2 green 94000 __@s2+0.5* $94,000__ ;; Still there
table Answer | Ledger | Register
- @s3 Die cutter | ((@s3+0.5 -94,000)) | ((@s3+2.4=black 0))
--- @ls
# What was its __@ti3 carrying amount__?
bridge h=400 $
- @l1 (start) Cost | 120000
- @l2 By January 1 | -84000
- @l3 Through August | -8000
- @l4 (total) Carrying amount | ((@l4+0.5=black 28000))
--- @l5
# Was there __@ti4 a gain or a loss__?
[left 40]
image cash 1:1 w=500
[right]
table Die cutter, August 31 | Amount
- @l5b Cash | $26,000
- @l5c Carrying amount | (28,000)
- (total) @l6 Loss | ((@l6+0.5 $2,000))
```

The third difference is a die cutter that was [ti1] sold in August. [k1] It had cost $120,000, [k2] and the company got $26,000 in cash. [k3] The ledger took $26,000 out of machinery, and nothing more. [k4] But when you sell a machine, its whole cost comes out. [s0] So how much is [ti2] still in the ledger? [s1] Of the $120,000, only $26,000 is gone. [s2] That leaves $94,000 for a machine that the company doesn't own. [s3] The ledger's answer is negative $94,000. The register took out all of it, so its answer is zero. [ls] Next, what was its [ti3] carrying amount? [l1] Begin with the cost. [l2] By January 1, it had $84,000 of depreciation. [l3] The company depreciates through the month of a sale, so add eight months, $8,000. [l4] The carrying amount is $28,000. [l5] So was there [ti4] a gain or a loss? [l5b] It sold for $26,000, [l5c] which is less than $28,000. [l6] That's a $2,000 loss, and the ledger doesn't have it yet.

## The machine that was scrapped (wrapper)

```screen
# The shrink wrapper is __@ti1 gone, too__
[left 40]
image wrapper-scrap 1:1 w=500
[right]
big @b1 Scrapped in November, for nothing
list plain
- @b2 The ledger __@b2+0.4 took it out__
- @b3 The register __@b3+0.4=yellow still lists it__
table Answer | Ledger | Register
- @b4 Shrink wrapper | ((@b4+0.5=black 0)) | ((@b4+1.6 -45,000))
--- @nt
# A net amount __@ti2=yellow hides this one__
table Left in the register | Amount
- @n1 Cost | $45,000
- @n2 Accumulated depreciation | (45,000)
- (total) @n3 Net | ((@n3+0.4=black $0))
note @n4 Compare two amounts, not one ;; Match the cost, and __@n5+0.3* match the depreciation__.
```

The last difference is a shrink wrapper, and it's [ti1] gone, too. [b1] It was fully depreciated, and the company scrapped it in November for nothing. [b2] The ledger took it out. [b3] But the register still lists it. [b4] So the ledger's answer is zero, and the register's is negative $45,000. [nt] This one is easy to miss. [n1] The register has $45,000 of cost [n2] and $45,000 of accumulated depreciation, [n3] and the net is zero. [ti2] So if you compare only the net amounts, you never see it. [n4] Always compare the cost, [n5] and then the depreciation.

## Do the two agree now? (agree)

```screen
# There were two mistakes __@ti1 in each record__
buckets h=190
- @e0 ![ledger] The ledger was wrong
  - @e0b A repair is still in it
  - @e0c So is __@e0c+0.6 a machine that was sold__
- @e00 ![checklist] The register was wrong
  - @e00b The press is __@e00b+0.6 too low__
  - @e00c The wrapper is still there
--- @e1
# Do they __@e1+0.5 agree on the cost__?
table Cost | Ledger | Register
- @e1 In the records now | @e1a $2,683,000 | @e1b $2,580,000
- @e2 Laminating press | 0 | __@e2+0.6 36,000__
- @e3 Conveyors | __@e3+0.4 (18,000)__ | 0
- @e4 Die cutter | __@e4+0.4 (94,000)__ | 0
- @e5 Shrink wrapper | 0 | __@e5+0.6 (45,000)__
- (total) @e6 Correct cost | ((@e6+0.5 $2,571,000)) | ((@e6+1.2 $2,571,000))
--- @forc
# Never __@ti2=yellow force__ one to match the other
[left 42]
image tug 4:3 w=560
[right]
big @f1 Neither total was right
list plain
- @f2 Copy the ledger: __@f2+0.6=yellow $112,000 too high__
- @f3 Copy the register: __@f3+0.6=yellow $9,000 too high__
```

Now put the four together. There were [ti1] two mistakes in each record. [e0] The ledger still had [e0b] a repair, [e0c] and a machine that was sold. [e00] In the register, [e00b] the press was too low, [e00c] and the wrapper was still there. [e1] Now correct the cost. [e1a] The ledger has $2,683,000, [e1b] and the register has $2,580,000. [e2] The press adds $36,000 to the register. [e3] The conveyors take $18,000 out of the ledger, [e4] and the die cutter takes out $94,000. [e5] The shrink wrapper takes $45,000 out of the register. [e6] Both records come to $2,571,000, and that's the first answer of Part 2. [forc] So never [ti2] force one record to match the other. [f1] Here, neither total was right. [f2] The ledger was $112,000 too high, [f3] and the register was $9,000 too high.

## A wrong cost makes wrong depreciation (roll)

```screen
# The ledger gets its depreciation __@ti1 from the register__
buckets h=190
- @g4 ![checklist] In the register
  - @g5 The press's cost is __@g5+0.7=yellow too low__
  - @g6 So its depreciation is, too
- @g7 ![ledger] In the ledger
  - @g8 The cost is right
  - @g9 The depreciation is __@g9+0.5=yellow too low__
--- @dp
# How much is __@ti2 missing__?
columns h=330 $
- @h1 gray From the invoice | ((@h1+1.4=black 22500))
- @h2 green From the full cost | ((@h2+1.4 25200))
eq @h3 $36,000 ÷ 10 × 9/12 = ((@h3+0.8 $2,700))
small Straight-line over 10 years, for nine months of Year 2
--- @ad
# Correct __@ti3 the year's expense__
[left 38]
image calculator-tape 1:1 w=480
[right]
table Depreciation expense | Amount
- @i1 In the ledger | $235,500
- @i1b Missing on the press | 2,700
- (total) @i2 Correct expense | ((@i2+0.4 $238,200))
--- @i3
# Then __@i3+0.5 accumulated depreciation__
tacct Accumulated depreciation
- @i3 right Beginning | 900,000
- @i4 right Expense | 238,200
- @i5 left Die cutter | 92,000
- @i6 left Wrapper | 45,000
- @i7 right (total) Ending | ((@i7+0.5 1,001,200))
```

There's one more mistake. The register works out the depreciation, and [ti1] the ledger copies it. [g4] In the register, [g5] the press's cost was $36,000 too low, [g6] so its depreciation was too low as well. [g7] In the ledger, [g8] the press's cost was right all along, [g9] but the depreciation is still wrong. [dp] How much is [ti2] missing? [h1] The register took $22,500 for the nine months from April. [h2] With the full cost, it's $25,200. [h3] So $2,700 is missing. [ad] Now correct [ti3] the year's expense. [i1] The ledger has $235,500. [i1b] Add the $2,700, [i2] and the answer is $238,200. [i3] Then accumulated depreciation. It was $900,000 at the beginning. [i4] Add the year's expense. [i5] Take out $92,000 for the die cutter, [i6] and $45,000 for the wrapper. [i7] The answer is $1,001,200.

## The entries the ledger needs (entries)

```screen
# Take out __@ti1 the rest of the die cutter__
journal December 31, Year 2
- @j1 Dr Accumulated depreciation | 92,000
- @j2 Dr Loss on sale of equipment | 2,000
- @j3 Cr Machinery and equipment | 94,000
text @j4 The $26,000 of cash was __@j4+0.6 recorded in August__
--- @je
# Catch up __@ti2 the press's depreciation__
journal December 31, Year 2
- @j5 Dr Depreciation expense | 2,700
- @j6 Cr Accumulated depreciation | 2,700
text @j7 The ledger's cost is right, // so __@j7+0.8 machinery stays__
--- @wr
# What about __@ti3 the shrink wrapper__?
[left 40]
image wrapper-scrap 1:1 w=480
[right]
big @j8 __@j8+0.4* No entry__
list plain
- @j9 The ledger was right
- @jj Only __@jj+0.4 the register__ has to change
- @jk The conveyors do need one: // $18,000 to __@jl repairs expense__
```

Part 3 asks for entries in the ledger. First, take out [ti1] the rest of the die cutter. [j1] Debit accumulated depreciation, $92,000, since the machine is gone. [j2] Debit the loss, $2,000. [j3] And credit machinery for the $94,000 that was left. [j4] The August entry already has the cash. [je] Next, [ti2] the press. [j5] Debit depreciation expense, $2,700, [j6] and credit accumulated depreciation. [j7] The ledger had the right cost, so machinery stays as it is. [wr] And [ti3] the shrink wrapper? [j8] No entry. [j9] The ledger was right, [jj] and only the register has to change. [jk] Part 3 doesn't ask about the conveyors, but the ledger needs that entry, too. [jl] The $18,000 moves from machinery to repairs expense.

## What was the $56,000? (explain)

```screen
# Now you can __@ti1 explain it__
stack max=56000 The difference: __@q0 $56,000__
- @q1 green 36000 __@q1+0.4 $36,000__ ;; The press: // the register was wrong
- @q2 dark 18000 __@q2+0.4 $18,000__ ;; The conveyors: // the ledger was wrong
- @q3 gray 2000 $2,000 ;; Loss
text @q4 The wrapper isn't in it, because __@q4+1=yellow its net was zero__
--- @inc
# What is __@ti2 the right charge__ to income?
table Expenses and losses | Amount
- @m1 Repairs on the conveyors | $18,000
- @m2 Loss on the die cutter | 2,000
- @m3 More depreciation on the press | 2,700
- (total) @m4 Income goes down by | ((@m4+0.4 $22,700))
--- @m5
# The plan would __@m5+0.6=yellow charge too much__
[left 40]
image press 1:1 w=500
[right]
big @m5b $56,000 - $22,700 = __@m5b+0.5=yellow $33,300__
list plain
- @m6 It's freight and installation
- @m7 On a press that // the company __@m7+0.6* still uses__
```

So [q0] what was the $56,000? Now you can [ti1] explain it. [q1] $36,000 was the press, where the register was wrong. [q2] $18,000 was the conveyors, where the ledger was wrong. [q3] The last $2,000 is the loss on the die cutter. [q4] The wrapper isn't in there, because its net was zero. [inc] And what's [ti2] the right charge to income? [m1] $18,000 of repairs, [m2] the $2,000 loss, [m3] and $2,700 more depreciation. [m4] That's $22,700. [m5] The plan would charge $56,000, [m5b] so it's $33,300 too much. [m6] That's freight and installation [m7] on a press that the company still uses.

## New machines that a review can miss (adds)

```screen
# Test additions __@ti1* from both sides__
buckets h=210
- @t1 ![magnifier] From additions to invoices
  - @t2 Finds repairs // __@t2+0.6 recorded as assets__
- @t3 ![receipts] From repairs expense
  - @t4 Finds an asset's costs // __@t4+0.6 recorded as repairs__
--- @u0
# The depreciation __@ti2 comes along__
table If the register had the $18,000, too | Amount
- @u1 Repairs expense | $18,000
- @u2 Depreciation since June, reversed | (1,050)
- (total) @u3 Income goes down by | ((@u3+0.4 $16,950))
eq @u4 $18,000 ÷ 10 × 7/12 = $1,050
--- @cp
# What if a machine __@ti3 isn't finished__?
[left 40]
image half-line 1:1 w=520
[right]
big @y1 Construction in progress
list plain
- @y2 Its costs __@y2+0.3 collect here__
- @y3 __@y3+0.2=yellow No depreciation__ yet
- @y4 In use? Move it to equipment, // and __@y4+1.6* start depreciation__
--- @tm
# Which date __@ti4 counts__?
timeline pad=0 6..14
- @tm+0.2 year gray 6..12 Year 2
- @tm+0.2 year gray 12..14 Year 3
- @o1 9 __@o1+0.3* October 1__ ;; The line is in use
- @o2 11.5 ^ __@o2+0.3 December 15__ ;; The last invoice is paid
- @o3 span green 9..12 __@o3+0.4 Three months__
eq @o4 $90,000 ÷ 10 × 3/12 = ((@o4+0.8 $2,250))
--- @o5
# This one is __@o5+0.6=yellow easy to miss__
[left 38]
image calendar 1:1 w=480
[right]
big Left in construction in progress
list plain
- @o5b The total cost __@o5b+0.4 looks right__
- @o5c The depreciation is __@o5c+0.4=yellow missing__
- @o6 Ask when each project // was __@o6+0.8* first used__
```

Mistakes in new additions are common, so test them [ti1] from both sides. [t1] Take each addition, and look at its invoice. [t2] That finds repairs that were recorded as assets, like the conveyors. [t3] Then go through repairs expense, and look for large items. [t4] That finds costs that belong in an asset, like freight or installation. [u0] And [ti2] the depreciation comes along. Say that the register also had the $18,000, since June. [u1] You'd move it to repairs expense, [u2] and reverse seven months of depreciation, [u4] which is $1,050. [u3] So income would go down by $16,950. [cp] What if a new machine [ti3] isn't finished? [y1] It's construction in progress. [y2] Its costs collect there, [y3] with no depreciation. [y4] When the company begins to use it, it moves to equipment, and depreciation starts. [tm] Which date [ti4] counts? [o1] Say that a $90,000 line was first used on October 1, [o2] and the last invoice was paid in December. [o3] The first use counts, so it gets three months, [o4] or $2,250. [o5] What if somebody forgets to move it? [o5b] The total cost still looks right, [o5c] but there's no depreciation. [o6] So ask when each project was first used.

## Six habits for a reconciliation (recap)

```screen
# __@ti1 Six habits__ for the register
recap
- @z1 :file-check: Let the document decide | @z1b __@z1b+0.2 Either record__ can be wrong
- @z2 :truck: Count every cost to get it ready | @z2b __@z2b+0.2 Freight and installation__, too
- @z3 :hand-coins: On a sale, take out the whole cost | @z3b __@z3b+0.2* Not the cash received__
- @z4 :scale: Compare cost, then depreciation | @z4b A net can __@z4b+0.2* hide mistakes__
- @z5 :refresh-cw: Correct a cost? | @z5b __@z5b+0.2 Correct its depreciation__
- @z6 :search-check: Explain every dollar | @z6b __@z6b+0.2* Never write it off__ first
```

Here are [ti1] six habits to take with you. [z1] Let the document decide, [z1b] because either record can be wrong. [z2] Count every cost to get a machine ready, [z2b] with its freight and its installation. [z3] When a machine is sold, take out its whole cost, [z3b] and not only the cash you received. [z4] Compare the cost, and then the depreciation, [z4b] because a net amount can hide a mistake. [z5] When you correct a cost, [z5b] correct its depreciation. [z6] And explain every dollar. [z6b] Don't write it off because you can't find it.

## Where to go next (outro)

When two records disagree, go to the document, and fix the record that's wrong. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on reconciling. [next] In the next video, we'll begin with investments, and see which method each kind uses. [date] See you there.
