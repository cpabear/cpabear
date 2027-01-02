---
number: 5.7
title: Reconcile // the fixed asset register
subtitle: Two records of the same machines, $2,000 apart
bear: checklist
voice: Reece
spoken: shine
links: Reconciling Inventory, PP&E, and Payables: the chapter, its practice questions, and a simulation
---

## Two records of the same machines (hook)

```screen
# What is __@ti1 a fixed asset register__?
[left 46]
image machine-tags 4:3 w=600
[right]
big @r1 A list of every machine
list plain
- @r2 __@r2b What each one cost__, // and its depreciation
- @r3 The ledger has __@r3b only the totals__
- @r4 So the two __@r4b* should agree__
--- @pb
# At Polar Bakery Co., __@ti2=yellow they don't__
[left 38]
image baking 1:1 w=500
[right]
table Machines, after depreciation | Amount
- @b1 In the ledger | __@b1b=black $471,900__
- @b2 In the register | __@b2b=black 473,900__
- @b3 (total) Apart | ((@b3b $2,000))
text @b4 Can it __@b4b=yellow just write that off__?
--- @gov
# A wrong list can be __@ti3=yellow a big problem__
[left 38]
image parts-audit 1:1 w=480
[right]
big @g1 Spare parts for the F-35 fighter jet
list plain
- @g2 The U.S. owns __@g2b about 26 million__ of them
- @g3 Their records __@g3b "are inaccurate // and incomplete"__
- @g4 So they are __@g4b=yellow not on the statements__
- @g5 Other rules, but __@g5b* the same idea__
[full]
small U.S. Government Accountability Office, GAO-27-108713, November 2026
```

A fixed asset register is [ti1] [r1] a list of every machine that a company owns. [r2] For each machine, it has [r2b] the cost, and the depreciation so far. [r3] The general ledger has [r3b] only the totals. [r4] So when you add up the list, the two [r4b] should agree. [pb] At Polar Bakery, [ti2] they don't. It's the end of Year 2. [b1] After depreciation, the ledger has [b1b] $471,900 of machines, [b2] and the register has [b2b] $473,900. [b3] They're just [b3b] $2,000 apart. [b4] That's small, so can the bakery [b4b] write it off? It can't, and we'll see why. [gov] A wrong list can be [ti3] a big problem. [g1] Take the spare parts for the F-35 fighter jet. [g2] The U.S. owns [g2b] about 26 million of them. In 2026, government auditors said that the records [g3] [g3b] "are inaccurate and incomplete." [g4] And that [g4b] keeps the parts off its financial statements. [g5] Governments have rules of their own, [g5b] but the idea is the same. [title] In this video, we'll [two] compare the two records the right way. Then we'll take four machines: [oven] one that's new, [service] one that was serviced, [mixer] one that was sold, [scrap] and one that was scrapped. We'll see [agree] if the records agree, [income] and what that does to income. After that, we'll look for [floor] what neither record can tell you, and [roll] explain the whole year.

## Cost first, then depreciation (two)

```screen
# Do not compare __@ti1=yellow only the net amounts__
table December 31, Year 2 | Ledger | Register | Apart
- @a1 Cost | $850,000 | $777,000 | @a1b __@a1b+0.3=yellow $73,000__
- @a2 Depreciation so far | (378,100) | (303,100) | @a2b __@a2b+0.3=yellow 75,000__
- @a3 (total) Net | $471,900 | $473,900 | @a3b ((@a3b+0.3=black $2,000))
text @a4 Two large differences __@a4b=yellow* almost cancel__
--- @why
# Which record do you __@ti2 believe__?
cards h=240
- @w1 ![ledger] The ledger ;; __@w1b=yellow Not always right__
- @w2 ![checklist] The register ;; __@w2b=yellow Not always right__
- @w3 ![invoice] The documents ;; __@w3b* These decide__
--- @pol
# How does the bakery __@ti3 depreciate a machine__?
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @p1 Over __@p1b 10 years__, straight-line, // with no salvage value
- @p2 From the month that it's first used, // through __@p2b the month that it's sold__
- @p3 The register works it out, and // __@p3b* the ledger copies the total__
- @p4 So a mistake in one __@p4b=yellow goes into both__
```

So don't compare [ti1] only the net amounts. Compare the cost first. [a1] The ledger has $850,000, and the register has $777,000. [a1b] They're $73,000 apart. [a2] Then compare the depreciation. [a2b] That's $75,000 apart. [a3] Take one from the other, [a3b] and only $2,000 is left. [a4] So there are two large differences, and they [a4b] almost cancel each other. [why] Which record do you [ti2] believe? [w1] The ledger [w1b] isn't always right, [w2] and [w2b] neither is the register. [w3] So for each difference, you go back to the documents: an invoice, a work order, or a bill of sale. [w3b] They decide. [pol] You also need to know how the bakery [ti3] depreciates a machine. [p1] It uses straight-line, over [p1b] 10 years, with no salvage value. [p2] It starts in the month that the machine is first used, and it goes [p2b] through the month that it's sold. [p3] The register works it out, and [p3b] the ledger copies the total. [p4] So a mistake in the register [p4b] goes into the ledger, too.

## The new oven (oven)

```screen
# What does __@ti1 the new oven__ cost?
[left 38]
image oven 1:1 w=480
[right]
table First used on April 1 | Amount
- @c1 The invoice | $100,000
- @c2 Delivery | 4,000
- @c3 Installation | 16,000
- @c4 (total) Cost | ((@c4b $120,000))
--- @cmp
# The ledger has __@ti2=yellow only the invoice__
stack max=120000 In the register
- @d1 green 120000 __@d1b $120,000__
stack max=120000 In the ledger
- @d2 gray 100000 __@d2b=black $100,000__
- @d3 (hatch) 20000 __@d3b* $20,000__ ;; In repairs expense
text @d4 Somebody thought that the bill // from the contractor was __@d4b=yellow for a repair__
--- @fa
# Move it __@ti3 from expense to machines__
journal December 31, Year 2
- @e1 Dr __@e1b Machines__ | 20,000
- @e2 Cr __@e2b Repairs expense__ | 20,000
text @e3 The register was right, so __@e3b* it stays as it is__
```

Start with [ti1] the new oven. The bakery began to use it on April 1. [c1] The invoice is $100,000. [c2] It cost $4,000 to deliver, [c3] and $16,000 to install. You can't bake anything until that's done, so it's all part of the cost. [c4] That makes [c4b] $120,000. [cmp] Now look in the two records. [d1] The register has [d1b] all of it. [d2] But the ledger has [ti2] [d2b] only the invoice. [d3] The other $20,000 went [d3b] to repairs expense. [d4] Somebody saw the bill from the contractor, and thought that it was [d4b] for a repair. [fa] So [ti3] the ledger needs an entry. [e1] Debit [e1b] machines for $20,000, [e2] and credit [e2b] repairs expense. [e3] The register was right all along, [e3b] so you leave it alone.

## Servicing is not a machine (service)

```screen
# Is servicing __@ti1=yellow a new machine__?
[left 38]
image warranty-fix 1:1 w=480
[right]
big @f1 The bakery paid __@f1b $12,000__ in July
list plain
- @f2 To oil its machines, and change worn parts
- @f3 __@f3b=yellow No__ longer life, and no more bread
- @f4 So it is __@f4b* an expense__
--- @rec
# This time, __@ti2=yellow the register is wrong__
table $12,000 of servicing | Ledger | Register
- @h1 Recorded as | __@h1b Expense__ | @h2 __@h2b=yellow A machine__
- @h3 Depreciation, July to December | @h4 __@h4b=yellow $600__ | @h3b __@h3b+0.3=yellow $600__
eq @h5 $12,000 ÷ 10 | @h6 × 6/12 | @h7 = $600
--- @fb
# Fix it __@ti3 in both records__
[left 47]
big @m1 In the register
list plain
- @m2 Take out the __@m2b $12,000__
- @m3 Take out its __@m3b $600__ of depreciation
[right]
big @m4 In the ledger
journal December 31, Year 2
- @m5 Dr Accumulated // depreciation | 600
- @m6 Cr Depreciation // expense | 600
--- @sides
# Look for both mistakes, __@ti4 from both sides__
buckets h=210
- @t1 ![magnifier] From new machines // to their invoices
  - @t2 Finds repairs // __@t2b recorded as machines__
- @t3 ![receipts] Through // repairs expense
  - @t4 Finds part of a machine // __@t4b recorded as a repair__
```

Next, [f1] the bakery paid [f1b] $12,000 in July to have its machines serviced. Is that [ti1] a new machine? [f2] The work order says to oil them, and change some worn parts. [f3] They [f3b] won't last any longer, and they won't make more bread. [f4] So it's [f4b] an expense. [rec] [h1] The ledger has it [h1b] as an expense, and that's right. [h2] But the register added [ti2] [h2b] a $12,000 machine. And it's been depreciating that machine since July. [h5] Take $12,000 over 10 years, [h6] for half a year, [h7] and that's $600. [h3] The register [h3b] has it. [h4] And the ledger [h4b] has it too, because the ledger copies its depreciation from the register. [fb] So you fix this one [ti3] in both records. [m1] In the register, [m2] take out [m2b] the $12,000, [m3] and [m3b] the $600. [m4] In the ledger, [m5] debit accumulated depreciation, [m6] and credit depreciation expense, for $600. [sides] The oven and the servicing are opposite mistakes, so you look for them [ti4] from both sides. [t1] Take every new machine, and read its invoice. [t2] You'll find repairs that were [t2b] recorded as machines. [t3] Then read through repairs expense, and look for large amounts. [t4] You'll find part of a machine that was [t4b] recorded as a repair.

## The mixer that was sold (mixer)

```screen
# A mixer __@ti1 was sold__ on June 30
[left 38]
image mixer 1:1 w=500
[right]
table The mixer | Amount
- @k1 Cost | $80,000
- @k2 Depreciation by January 1 | (46,000)
- @k3 January through June | (4,000)
- @k4 (total) Carrying amount | ((@k4b=black $30,000))
--- @gain
# How much is __@ti2 the gain__?
stack max=35000 The buyer paid $35,000
- @l1 gray 30000 __@l1b=black $30,000__ ;; What the mixer was on the books at
- @l2 green 5000 __@l2b* $5,000__ ;; The gain
--- @cmpb
# The ledger recorded __@ti3=yellow only the cash__
table tight On June 30 | What it has | What it needs
- @n1 Cash | $35,000 | @n5 $35,000
- @n2 Gain | 35,000 | @n6 __@n6b 5,000__
- @n3 Machines | __@n3b=yellow 0__ | @n7 __@n7b (80,000)__
- @n4 Accumulated depreciation | __@n4b=yellow 0__ | @n8 __@n8b 50,000__
--- @fc
# So take out __@ti4 the whole mixer__
journal December 31, Year 2
- @o1 Dr __@o1b Accumulated depreciation__ | 50,000
- @o2 Dr __@o2b Gain on sale__ | 30,000
- @o3 Cr __@o3b Machines__ | 80,000
text @o4 The cash is __@o4b* there already__
```

The third one is a mixer that [ti1] was sold on June 30. [k1] It had cost $80,000. [k2] By January 1, it had $46,000 of depreciation, [k3] and six more months add $4,000. [k4] So its carrying amount was [k4b] $30,000. [gain] The buyer paid $35,000. [l1] The first [l1b] $30,000 covers what was on the books, [l2] and the rest is [ti2] the gain, [l2b] $5,000. [cmpb] The register took the mixer out, and did it right. But look at what [ti3] the ledger has. [n1] It recorded the cash, [n2] and it called all $35,000 a gain. [n3] The mixer's cost [n3b] is still there, [n4] and [n4b] so is its depreciation. What does it need? [n5] The cash is fine. [n6] The gain should be [n6b] $5,000. [n7] The cost, [n7b] $80,000, has to come out, [n8] and so does the [n8b] $50,000 of depreciation. [fc] So your entry takes out [ti4] the whole mixer. [o1] Debit [o1b] accumulated depreciation for $50,000. [o2] Debit [o2b] the gain for $30,000, and that leaves the right gain. [o3] And credit [o3b] machines for $80,000. [o4] Leave the cash, because [o4b] it's there already.

## The machine that was scrapped (scrap)

```screen
# An old machine __@ti1 was thrown away__
[left 38]
image wrapper-scrap 1:1 w=480
[right]
big @q1 It sealed the bags of bread
list plain
- @q2 It cost $25,000, and it was // __@q2b fully depreciated__
- @q3 Scrapped in November, for nothing
- @q4 The register took it out
- @q5 The ledger __@q5b=yellow still has it__
--- @hid
# A net amount __@ti2=yellow hides this one__
table Still in the ledger | Amount
- @u1 Cost | $25,000
- @u2 Accumulated depreciation | (25,000)
- @u3 (total) Net | ((@u3b=black $0))
--- @fd
# Take out __@ti3 both amounts__
journal December 31, Year 2
- @v1 Dr __@v1b Accumulated depreciation__ | 25,000
- @v2 Cr __@v2b Machines__ | 25,000
text @v3 No cash came in, so there is __@v3b* no gain or loss__
```

The last one [ti1] was thrown away. [q1] It's an old machine that sealed the bags of bread. [q2] It had cost $25,000, and it was [q2b] fully depreciated. [q3] In November, the bakery scrapped it, and got nothing for it. [q4] The register took it out. [q5] The ledger [q5b] still has it. [hid] [u1] It has $25,000 of cost, [u2] and $25,000 of depreciation. [u3] The net is [u3b] zero. So if you compare [ti2] only the net amounts, you never find this one. [fd] The entry takes out [ti3] both. [v1] Debit [v1b] accumulated depreciation, [v2] and credit [v2b] machines, for $25,000. [v3] Nothing was left on the books, and no cash came in, [v3b] so there's no gain or loss.

## Do the two agree now? (agree)

```screen
# Do they agree __@ti1 on the cost__?
table Cost | Ledger | Register
- @x1 Before | $850,000 | $777,000
- @x2 Oven | __@x2b 20,000__ |
- @x3 Servicing | | __@x3b (12,000)__
- @x4 Mixer | __@x4b (80,000)__ |
- @x5 Bag sealer | __@x5b (25,000)__ |
- @x6 (double) After | ((@x6b $765,000)) | ((@x6c $765,000))
--- @dep
# And __@ti2 on the depreciation__?
table Accumulated depreciation | Ledger | Register
- @y1 Before | $378,100 | $303,100
- @y2 Servicing | __@y2b (600)__ | __@y2b (600)__
- @y3 Mixer | __@y3b (50,000)__ |
- @y4 Bag sealer | __@y4b (25,000)__ |
- @y5 (double) After | ((@y5b $302,500)) | ((@y5c $302,500))
--- @nei
# So __@ti3=yellow neither record__ was right
columns h=400 max=850000 $
- @z1 gray The ledger // had | 850000
- @z2 gray The register // had | 777000
- @z3 green The // documents say | 765000
text @z4 Copy one to the other, and you __@z4b=yellow* copy its mistakes__
```

Now put the four together. Do the records agree [ti1] on the cost? [x1] Begin with what they had. [x2] The oven adds [x2b] $20,000 to the ledger. [x3] The servicing takes [x3b] $12,000 out of the register. [x4] The mixer takes [x4b] $80,000 out of the ledger, [x5] and the bag sealer, [x5b] $25,000. [x6] And they both come to [x6b] [x6c] $765,000. [dep] What about [ti2] the depreciation? [y1] Again, begin with what they had. [y2] The servicing takes [y2b] $600 out of both. [y3] The mixer takes [y3b] $50,000 out of the ledger, [y4] and the bag sealer, [y4b] $25,000. [y5] They agree here, too: [y5b] [y5c] $302,500. [nei] But look at where they ended. [z1] The ledger had $850,000 of cost, [z2] the register had $777,000, [z3] and the answer is $765,000. So [ti3] neither record was right. [z4] If you just copy one to the other, [z4b] you copy its mistakes.

## What it does to income (income)

```screen
# How much does __@ti1 income__ change?
table The ledger's entries | Income
- @aa1 Oven: less repairs expense | $20,000
- @aa2 Servicing: less depreciation | 600
- @aa3 Mixer: less gain | (30,000)
- @aa4 Bag sealer | 0
- @aa5 (double) Income goes down | ((@aa5b ($9,400)))
--- @quick
# The quick fix goes __@ti2=yellow the wrong way__
table Two ways to make them agree | Income | Mistakes left
- @bb1 Add $2,000 to the ledger | __@bb1b=yellow $2,000__ | @bb2 __@bb2b=yellow All four__
- @bb3 Fix each mistake | __@bb3b (9,400)__ | @bb4 __@bb4b None__
eq @bb5 $471,900 - $9,400 | @bb6 = ((@bb6+0.3 $462,500))
text @bb7 That is $765,000 of cost, less $302,500 of depreciation
```

So what do those entries do [ti1] to income? [aa1] The oven takes $20,000 out of repairs expense, so income goes up. [aa2] So does $600 less depreciation. [aa3] But the gain was $30,000 too high, [aa4] and the bag sealer changes nothing. [aa5] In all, income goes down by [aa5b] $9,400. [quick] Remember the $2,000 that the bakery wanted to write off? [bb1] The ledger was lower, so that would add $2,000 to its machines, and [bb1b] $2,000 to income. [ti2] That's the wrong way, [bb2] and [bb2b] all four mistakes would still be there. [bb3] When you fix each one, income goes [bb3b] down, [bb4] and there's [bb4b] nothing left to explain. [bb5] You can check it. Take $9,400 off the ledger's net amount, [bb6] and you have $462,500. [bb7] That's exactly the cost, less the depreciation.

## What neither record can tell you (floor)

```screen
# Two records can agree, and __@ti1=yellow both be wrong__
[left 40]
image bread-line-quality-gate 1:1 w=520
[right]
big @cc1 A new line that checks every bun
list plain
- @cc2 It cost __@cc2b $60,000__
- @cc3 Both records have it in // __@cc3b construction in progress__
- @cc4 But it has worked __@cc4b=yellow since September 1__
--- @cip
# What is __@ti2 construction in progress__?
[left 40]
image half-line 4:3 w=540
[right]
big @dd1 An asset that isn't ready yet
list plain
- @dd2 Its costs __@dd2b add up here__
- @dd3 __@dd3b=yellow No depreciation__: nobody uses it
- @dd4 Ready? __@dd4b* Move it, and start depreciation__
--- @whn
# Which date __@ti3 counts__?
timeline pad=0 6..12
- @whn year gray 6..12 July to December, Year 2
- @ee1 8 __@ee1b* September 1__ ;; The line is in use
- @ee2 11.5 ^ __@ee2b=black December 15__ ;; The last bill is paid
- @ee3 span green 8..12 __@ee3b Four months__
eq @ee4 $60,000 ÷ 10 | @ee5 × 4/12 | @ee6 = ((@ee6+0.3 $2,000))
--- @two2
# Both records need __@ti4 two changes__
journal December 31, Year 2
- @ff1 Dr __@ff1b Machines__ | 60,000
- @ff2 Cr __@ff2b Construction in progress__ | 60,000
- @ff3 Dr __@ff3b Depreciation expense__ | 2,000
- @ff4 Cr __@ff4b Accumulated depreciation__ | 2,000
--- @walk
# So __@ti5 walk through the bakery__
buckets h=210
- @gg1 ![checklist] From the list // to the machines
  - @gg2 Finds machines // __@gg2b that are gone__
- @gg3 ![machine-tags] From the machines // to the list
  - @gg4 Finds machines // __@gg4b that it left out__
```

The records agree now, but they can [ti1] both be wrong. [cc1] The bakery has a new line that checks every bun. [cc2] It cost [cc2b] $60,000. [cc3] Both records have it in [cc3b] construction in progress, so there's no difference to find. [cc4] But it's been working [cc4b] since September 1. [cip] [ti2] [dd1] Construction in progress is for an asset that isn't ready yet. [dd2] Its costs [dd2b] add up here while it's being built. [dd3] There's [dd3b] no depreciation, because nobody uses it. [dd4] Once it's ready, you [dd4b] move it to machines, and its depreciation starts. [whn] So [ti3] which date counts? [ee1] The line has been in use since [ee1b] September 1, [ee2] and the bakery paid the last bill [ee2b] on December 15. [ee3] The first use counts, so it gets [ee3b] four months. [ee4] Take $60,000 over 10 years, [ee5] for four months, [ee6] and that's $2,000. [two2] Both records need [ti4] two changes. [ff1] Debit [ff1b] machines, [ff2] and credit [ff2b] construction in progress, for $60,000. [ff3] Then debit [ff3b] depreciation expense, [ff4] and credit [ff4b] accumulated depreciation, for $2,000. [walk] You won't find this at your desk, so [ti5] walk through the bakery. [gg1] Take the list, and look for each machine. [gg2] You'll find the ones [gg2b] that are gone. [gg3] Then go the other way. Take each machine that you see, and look for it on the list. [gg4] You'll find the ones [gg4b] that it left out.

## The year, from start to end (roll)

```screen
# A rollforward __@ti1 explains the whole year__
table tight Year 2 | Cost | Depreciation | Net
- @hh1 Beginning | $750,000 | ($300,000) | $450,000
- @hh2 New oven | __@hh2b 120,000__ | | 120,000
- @hh3 New line | __@hh3b 60,000__ | | 60,000
- @hh4 Depreciation expense | | __@hh4b (79,500)__ | (79,500)
- @hh5 Mixer and bag sealer | __@hh5b (105,000)__ | @hh6 __@hh6b 75,000__ | @hh6 (30,000)
- @hh7 (double) End | $825,000 | ($304,500) | ((@hh7b $520,500))
--- @trap
# The cash __@ti2=yellow is not in it__
[left 38]
image cash 1:1 w=460
[right]
list plain
- @ii1 The buyer paid __@ii1b=black $35,000__ for the mixer
- @ii2 The rollforward takes out __@ii2b* $30,000__
- @ii3 That is what was __@ii3b on the books__
- @ii4 The $5,000 gain is __@ii4b on the income statement__
```

Now you can [ti1] explain the whole year, in a table called a rollforward. [hh1] Begin with what the bakery had on January 1. [hh2] Add [hh2b] the new oven, [hh3] and [hh3b] the new line. [hh4] Take off [hh4b] the year's depreciation expense, $79,500. [hh5] Then the two machines that left: [hh5b] $105,000 of cost comes out, [hh6] and so does [hh6b] $75,000 of depreciation. [hh7] The bakery ends the year with [hh7b] $520,500 of machines. [trap] There's one trap here, and it's [ti2] the cash. [ii1] The buyer paid [ii1b] $35,000 for the mixer. [ii2] But the rollforward takes out only [ii2b] $30,000, [ii3] because that's what was [ii3b] on the books. [ii4] The $5,000 gain is [ii4b] on the income statement.

## On one screen (recap)

```screen
# A fixed asset register, step by step
recap
- @jj1 :scale: Compare | @jj1b The cost, and __@jj1c* then the depreciation__
- @jj2 :file-check: Each difference | @jj2b __@jj2c* A document__ decides who is right
- @jj3 :hand-coins: A sale | @jj3b Take out __@jj3c* the whole machine__, not the cash
- @jj4 :refresh-cw: A wrong cost | @jj4b Its __@jj4c* depreciation__ is wrong, too
- @jj5 :footprints: At the end | @jj5b __@jj5c* Walk through__, and look at the machines
```

Here it all is on one screen. [jj1] Compare [jj1b] the cost, and [jj1c] then the depreciation, because a net amount hides mistakes. [jj2] For each difference, [jj2b] let [jj2c] a document decide which record is right. [jj3] When a machine is sold, [jj3b] take out [jj3c] the whole machine, and not only the cash. [jj4] When you fix a cost, [jj4b] fix [jj4c] its depreciation, too. [jj5] And at the end, [jj5b] [jj5c] walk through, and look at the machines.

## Where to go next (outro)

[links] So when two records disagree, don't ask how small the difference is. Ask what's inside it. [next] In the next video, we'll see what a machine costs when nobody pays cash for it: a gift, a trade, or a payment that's years away. [date] See you there.
