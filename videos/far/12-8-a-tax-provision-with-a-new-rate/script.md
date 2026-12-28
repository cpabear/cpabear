---
number: 12.8
title: Simulation: a tax provision // with a new rate
subtitle: One new law, one bill, and eight answers
bear: graduate
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## The rate of a later year (hook)

```screen
# What is __@ti1 a tax provision__?
[left 38]
image calculator-tape 1:1 w=480
[right]
big @a1 How a company finds its tax expense
list plain
- @a2 The tax __@a2b on this year's return__
- @a3 The deferred taxes __@a3b at year-end__
- @a4 Each part has __@a4b* its own rate__
--- @ne
# Nebraska's tax rate __@ti2 goes down in steps__
columns h=300 %
- @n1 gray 2023 | ((@n1b=black 7.25%))
- @n2 green 2024 | 5.84%
- @n3 green 2025 | 5.20%
- @n4 green 2026 | 4.55%
- @n5 green 2027 | ((@n5b 3.99%))
text @n6 The law was passed __@n6b* in 2023__
small Nebraska Revised Statute 77-2734.02. In 2023 and 2024, on income over $100,000.
--- @up
# Union Pacific __@ti3 did not wait for 2027__
logo union-pacific
[left 38]
image freight-train 1:1 w=480
[right]
big @u1 A railroad, based in Nebraska
list plain
- @u2 In 2023, four states // changed their tax laws
- @u3 Deferred tax expense for 2023: // __@u3b $114 million less__
- @u4 Most of the new rates // __@u4b* had not started__
small Rounded, from Union Pacific's Form 10-K for 2023
```

A tax provision [ti1] is the work that a company does [a1] to find its income tax expense for the year. [a2] It needs the tax [a2b] on this year's return, [a3] and the deferred taxes [a3b] at year-end. [a4] And each part can have [a4b] its own rate. Here's a real example. [ne] In 2023, Nebraska passed a law that lowers its tax rate, [ti2] one step at a time. [n1] It was [n1b] 7.25% that year. [n2] Then it goes down [n3] each year, [n4] [n5] until it's [n5b] 3.99% in 2027. [n6] But all of that was already the law [n6b] in 2023. [up] Union Pacific [u1] is a railroad that's based in Nebraska, and [ti3] it didn't wait for 2027. [u2] In 2023, Nebraska and three other states changed their tax laws. [u3] For all four, it took [u3b] $114 million off that year's deferred tax expense. [u4] And most of the new rates [u4b] hadn't even started. [title] In this video, we'll work through a whole simulation about a new tax rate. We'll see [view] what's on the screen, and [rates] give each rate its job. Then [taxable] we'll go from the books to the tax return, [current] find this year's tax, [balances] and find the deferred taxes at year-end. After that, [change] we'll see how much they changed, [entry] write the entry, and [check] check the answer in another way.

## What is on the screen (view)

```screen
# __@ti1 Calloway Medical Supply__ needs a provision
[left 38]
image medical-supplies 1:1 w=500
[right]
big @b1 It distributes medical supplies
list plain
- @b2 You are __@b2b the senior accountant__
- @b3 The year to finish is __@b3b* Year 2__
--- @shot
# Read __@ti2 the notes__ in the workpaper
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2008,228,940,1400 ;; 1
- @cells box 1314,1232,520,466 ;; 2
[right]
list numbers
- @exh Exhibits ;; Data, balances, // and an email
- @cells Answers ;; Part 1 has seven
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ask
# Seven amounts, and then __@ti3 one entry__
table Part 1 | What you need to find
- @k1 This year's tax | Taxable income, current tax expense, // __@k1b income taxes payable__
- @k2 Year-end balances | Deferred tax liability, // __@k2b deferred tax asset__
- @k3 What changed | Deferred tax expense, // __@k3b and how much is from the new rate__
```

[ti1] Calloway Medical Supply is a company that [b1] distributes medical supplies. In this simulation, you work there. [b2] You're [b2b] the senior accountant, [b3] and you're finding the tax expense for [b3b] Year 2. [shot] This is our practice exam view, and the simulation is linked below the video. [exh] It has three exhibits: this year's data, last year's deferred taxes, and an email. [open] The data opens beside the task. Read [ti2] the notes in it, because they tell you what's taxed, and when. [cells] Your answers go in column B. [ask] There are seven amounts in Part 1. [k1] Three are about this year's tax: taxable income, current tax expense, [k1b] and income taxes payable. [k2] Two are balances at year-end: the deferred tax liability, [k2b] and the deferred tax asset. [k3] And two are about the change: deferred tax expense, [k3b] and how much of it comes from the new rate. Then Part 2 [ti3] is the entry.

## Which rate goes where? (rates)

```screen
# The email has __@ti1 three tax rates__
[left 38]
image tax-director 1:1 w=500
[right]
big @c1 From Marcus Oyelaran, the tax director
list plain
- @c2 __@c2b 21%__ is the rate for Year 2
- @c3 __@c3b 25%__ is in a new law, // for Year 3 and later
- @c4 __@c4b=yellow 18%__ is in a bill, // for Year 5 and later
--- @line
# At year-end, __@ti2 25% is already the law__
timeline pad=0 0..3
- @d1 year gray 0..1 Year 2: __@d1b 21%__
- @d2 year green 1..3 Year 3 and later: __@d2b 25%__
- @d3 0.86 __@d3b* The law is enacted__ ;; November 18
- @d4 1 ^ Year-end
- @d5 span green 1..3 __@d5b Every difference reverses__
--- @job
# Give each rate __@ti3 one job__
table The amount | The rate to use
- @e1 Tax on Year 2's income | __@e1b 21%__
- @e2 Deferred taxes at the end of Year 2 | __@e2b 25%__
- @e3 The bill | __@e3b=yellow Do not use it__
```

Open the email first, because it has [ti1] three tax rates in it. [c1] It's from the tax director. [c2] The rate for Year 2 is [c2b] 21%. [c3] A new law makes it [c3b] 25%, from Year 3 on. [c4] And there's a bill to cut it to [c4b] 18% from Year 5. [line] Put the dates on a line. [d1] In Year 2, income is still taxed at [d1b] 21%. [d3] The new law was enacted [d3b] on November 18, [d4] so at year-end, [ti2] it's already the law. [d2] From Year 3, the rate is [d2b] 25%, [d5] and the email says that [d5b] every difference will reverse then. [job] So now you can give [ti3] each rate one job. [e1] Year 2's income is taxed at [e1b] 21%. [e2] The deferred taxes at year-end use [e2b] 25%, because that's the rate when they reverse. [e3] What about the bill? One house passed it, but it hasn't been enacted. So [e3b] don't use 18% anywhere.

## From the books to the tax return (taxable)

```screen
# Two items __@ti1 never reverse__
cards h=230
- @f1 ![city-bond] __@f1+0.2 Bond interest__ ;; Never taxed: // __@f1b take off $40,000__
- @f2 ![fine-notice] __@f2+0.2 Fines__ ;; Never deducted: // __@f2b add back $15,000__
--- @dep
# The return has __@ti2 more depreciation__
columns h=300 $
- @g1 gray On the books | 260000
- @g2 green On the return | 380000
text @g3 Take off the extra __@g3b $120,000__
--- @war
# For warranties, __@ti3 use the net__
[left 38]
image wheelchair-repair 1:1 w=480
[right]
table Warranties, Year 2 | Amount
- @h1 Expense on the books | $90,000
- @h2 Claims paid | (60,000)
- @h3 (double) Add back | ((@h3b $30,000))
--- @rent
# The rent is __@ti4 taxed when it is received__
[left 38]
image dock-renter 1:1 w=480
[right]
big @i1 __@i1b $50,000__ comes in on December 20
list plain
- @i2 It is for __@i2b January to June, Year 3__
- @i3 On the books: income in Year 3
- @i4 On the return: __@i4b* income in Year 2__
--- @tab
# Taxable income is __@ti5 $1,135,000__
table Year 2 | Amount
- @j1 Income before tax | $1,200,000
- @j2 Bond interest | (40,000)
- @j3 Fines | 15,000
- @j4 Extra depreciation | (120,000)
- @j5 Warranties | 30,000
- @j6 Rent received early | 50,000
- @j7 (double) Taxable income | ((@j7b $1,135,000))
```

Now find taxable income. There are five adjustments, and two of them [ti1] never reverse. [f1] The interest on municipal bonds is never taxed, [f1b] so take off $40,000. [f2] The fines are never deducted, [f2b] so add back $15,000. The other three do reverse. [dep] The first is depreciation. [g1] The books have $260,000, [g2] and the return has [ti2] $380,000. [g3] So take off the extra [g3b] $120,000. [war] The second is warranties. [h1] The books have $90,000 of expense, [h2] but Calloway paid only $60,000 of claims, and the return deducts what's paid. [h3] So add back [ti3] the net, [h3b] $30,000. Many people add all $90,000. [rent] The third is rent. [i1] On December 20, a tenant paid [i1b] $50,000 [i2] for [i2b] the next six months. [i3] The books will count it in Year 3, [i4] but the return counts it [i4b] in Year 2, because it's taxed [ti4] when it's received. [tab] Put them together. [j1] Start with $1.2 million. [j2] Take off the interest, [j3] add the fines, [j4] and take off the extra depreciation. [j5] Then add the warranties, [j6] and the rent. [j7] Taxable income is [ti5] [j7b] $1,135,000.

## This year's tax (current)

```screen
# Current tax uses __@ti1 this year's rate__
[left 38]
image tax-return 1:1 w=460
[right]
eq @l1 $1,135,000 | @l1+0.4 × 21% | @l2 = ((@l2+0.4 $238,350))
text @l3 Did you get __@l3b=yellow $283,750__?
text @l4 That is 25%, __@l4b=yellow* one year too early__
--- @pay
# How much does it __@ti2 still owe__?
tacct Income taxes payable
- @m1 left Paid already | 220,000
- @m2 right Year 2's tax | 238,350
- @m3 right (total) Still owed | ((@m3b 18,350))
```

The next two answers are quick. [l1] Year 2's income uses [ti1] Year 2's rate, 21%. [l2] So current tax expense is $238,350. [l3] If you got [l3b] $283,750, [l4] you used 25% [l4b] one year too early. [pay] Then, how much does Calloway [ti2] still owe? [m1] During the year, it made estimated payments of $220,000, and it debited them to income taxes payable. [m2] The year's tax goes on the other side. [m3] That leaves [m3b] $18,350 to pay.

## The deferred taxes at year-end (balances)

```screen
# Start with __@ti1 the whole difference__
table Differences | Start of Year 2 | Change | End of Year 2
- @o1 Depreciation | $300,000 | @o1b $120,000 | @o1c __@o1c+0.3 $420,000__
- @o2 Warranties | 80,000 | @o2b 30,000 | @o2c __@o2c+0.3 110,000__
- @o3 Rent | 0 | @o3b 50,000 | @o3c __@o3c+0.3 50,000__
--- @which
# Which one is __@ti2 a liability__?
buckets h=190
- @p1 ![ledger] __@p1+0.2 Deducted early__
  - @p2 Depreciation
  - @p3 More tax later: __@p3b=yellow* a liability__
- @p4 ![hourglass] __@p4+0.2 Taxed early__
  - @p5 Warranties and rent
  - @p6 Less tax later: __@p6b* an asset__
--- @bal
# Now use __@ti3 25% for all of it__
table End of Year 2 | Difference | At 25%
- @q1 Depreciation: liability | $420,000 | ((@q1b=black $105,000))
- @q2 Warranties | $110,000 | $27,500
- @q3 Rent | 50,000 | 12,500
- @q4 (double) Asset | $160,000 | ((@q4b $40,000))
--- @va
# Does the asset need __@ti5 an allowance__?
[left 38]
image telescope 1:1 w=460
[right]
big @q5 __@q5b* No__
list plain
- @q6 The tax director expects __@q6b enough income__
- @q7 So Calloway will use __@q7b all $40,000__
--- @bad
# Did you get __@ti4=yellow a different liability__?
table The liability | You probably used
- @r1 $93,000 | 25% for only __@r1b=yellow this year's part__
- @r2 $88,200 | __@r2b=yellow 21%__ for all of it
- @r3 $75,600 | __@r3b=yellow 18%__, from the bill
```

Now the deferred taxes. For these, you need [ti1] the whole difference at year-end, and not only this year's part. [o1] Depreciation began the year at $300,000. [o1b] This year added $120,000, [o1c] so it's $420,000. [o2] Warranties began at $80,000, [o2b] and went up by $30,000, [o2c] to $110,000. [o3] The rent is new, [o3b] [o3c] so it's just $50,000. [which] Next, which one is [ti2] a liability? [p1] [p2] Depreciation was deducted early, [p3] so there's more tax to pay later. That's [p3b] a liability. [p4] [p5] The warranties and the rent were taxed early, [p6] so there's less tax later. That's [p6b] an asset. [bal] Now multiply all of them by [ti3] 25%. [q1] The liability is [q1b] $105,000. [q2] Warranties are worth $27,500, [q3] and rent $12,500. [q4] So the asset is [q4b] $40,000. [va] Does it need [ti5] an allowance? [q5] [q5b] No. [q6] The tax director expects [q6b] enough income in the years to come, [q7] so Calloway will use [q7b] all of it. [bad] If you got [ti4] a different number for the liability, here's what happened. [r1] $93,000 means that you used 25% [r1b] only for this year's part, and left the old part at 21%. [r2] $88,200 means [r2b] 21% for all of it. [r3] And $75,600 means that [r3b] you used the bill.

## How much did they change? (change)

```screen
# Deferred tax expense is __@ti1 the change__
table Year 2 | Start | End | Change
- @s1 Deferred tax liability | $63,000 | $105,000 | @s1b __@s1b+0.3=yellow $42,000__
- @s2 Deferred tax asset | 16,800 | 40,000 | @s2b __@s2b+0.3 (23,200)__
- @s3 (double) Deferred tax expense | | | ((@s3b $18,800))
--- @law
# How much is __@ti2 from the new rate__?
table At the start of Year 2 | Amount
- @t1 Depreciation | $300,000
- @t2 Warranties | (80,000)
- @t3 (total) Net difference | $220,000
eq @t4 $220,000 | @t4+0.4 × 4% | @t5 = __@t5+0.4 $8,800__
--- @two
# The expense has __@ti3 two sources__
stack max=18800 Deferred tax expense: __@v0 $18,800__
- @v1 green 8800 __@v1b $8,800__ ;; The new rate, on // the old differences
- @v2 gray 10000 __@v2b $10,000__ ;; This year's differences, // __@v2c $40,000 at 25%__
--- @yr
# Whose expense is it? __@ti4 Year 2's__
[left 38]
image calendar 1:1 w=460
[right]
big All $18,800 goes in one year
list plain
- @v3 The law was enacted __@v3b* in Year 2__
- @v4 It starts in Year 3, // but __@v4b=yellow that is not the date to use__
```

So how much did they change? [ti1] That's deferred tax expense. [s1] The liability went from $63,000 to $105,000, and that adds [s1b] $42,000 of expense. [s2] The asset went from $16,800 to $40,000, and that takes off [s2b] $23,200. [s3] Deferred tax expense is [s3b] $18,800. [law] The last question in Part 1 is how much of that comes [ti2] from the new rate. The new rate changed what was already there when the year began. [t1] That was $300,000 of depreciation, [t2] less $80,000 of warranties, [t3] so $220,000. [t4] The rate went up by four points, [t5] and that's $8,800. [two] What's the rest of [v0] the $18,800? [v1] The new rate explains [v1b] $8,800. [v2] The other [v2b] $10,000 is from this year's differences. They come to [v2c] $40,000, net, and you multiply that by 25%. Those are [ti3] the two sources. [yr] And whose expense is it? [ti4] Year 2's, for all $18,800. [v3] The law was enacted [v3b] in Year 2. [v4] The new rate only starts in Year 3, but [v4b] that isn't the date to use.

## The entry (entry)

```screen
# Tax expense is __@ti0 the two parts together__
[left 38]
image report 1:1 w=460
[right]
table Year 2 | Amount
- @wa Current | $238,350
- @wb Deferred | 18,800
- @wc (double) Income tax expense | ((@wc2 $257,150))
--- @jr
# The entry has __@ti1 four lines__
journal End of Year 2
- @w1 Dr __@w1+0.3 Income tax expense__ | 257,150
- @w2 Dr __@w2+0.3 Deferred tax asset__ | 23,200
- @w3 Cr __@w3+0.3 Deferred tax liability__ | 42,000
- @w4 Cr __@w4+0.3 Income taxes payable__ | 238,350
text @w5 Each side adds up to __@w5b* $280,350__
--- @tr
# Do not credit __@ti2=yellow only $18,350__
[left 38]
image cash 1:1 w=460
[right]
big @x1 The payments are recorded already
list plain
- @x2 They were debited to __@x2b income taxes payable__
- @x3 So credit __@x3b* the whole $238,350__
- @x4 The account is left with __@x4b $18,350__
--- @is
# The income statement shows __@ti3 both parts__
statement Calloway Medical Supply ;; Income statement, Year 2 | Amount
- @xa Income before tax | $1,200,000
- (label) Income tax expense
- @xb > Current | 238,350
- @xc > Deferred | 18,800
- @xd (total) __@xd2 Total income tax expense__ | 257,150
- @xe (double) Net income | $942,850
```

Part 2 is the entry, and it begins with tax expense. That's [ti0] the two parts together. [wa] Current is $238,350, [wb] deferred is $18,800, [wc] and the total is [wc2] $257,150. [jr] So the entry has [ti1] four lines. [w1] Debit income tax expense for that total. [w3] Credit the deferred tax liability for its change, $42,000. [w2] Debit the deferred tax asset for its change, $23,200. [w4] Credit income taxes payable for this year's tax, $238,350. [w5] Then check that each side adds up to [w5b] $280,350. [tr] One line fools many people. They credit income taxes payable for [ti2] only $18,350, because that's what Calloway still owes. [x1] But it recorded the payments when it made them, [x2] as debits to [x2b] that same account. [x3] So credit [x3b] the whole tax. [x4] Then [x4b] $18,350 is what's left. [is] On the income statement, Calloway shows [ti3] both parts. [xa] From income before tax of $1.2 million, [xb] take off the current tax [xc] and the deferred tax. [xd] The total is [xd2] $257,150, [xe] and net income is $942,850.

## Check it another way (check)

```screen
# How much income __@ti0 is ever taxed__?
[left 38]
image magnifier 1:1 w=460
[right]
table Year 2 | Amount
- @ya Income before tax | $1,200,000
- @yb Bond interest | (40,000)
- @yc Fines | 15,000
- @yd (double) Taxed in some year | ((@yd2 $1,175,000))
--- @se
# Does __@ti1 $257,150__ make sense?
table Year 2 | Amount
- @y1 $1,175,000 × 21% | $246,750
- @y2 New rate, on the old differences | 8,800
- @y3 New rate, on this year's $40,000 | 1,600
- @y4 (double) Income tax expense | ((@y4b $257,150))
--- @jan
# What if the law came __@ti2 two months later__?
timeline pad=0 0..2
- @z1 year gray 0..1 Year 2
- @z2 year green 1..2 Year 3
- @z3 0.86 __@z3b=black November__ ;; In the simulation
- @z4 1.4 ^ __@z4b* January__ ;; What if?
--- @jt
# Then Year 2 __@ti4 uses the old law__
table Year 2 | Law in November | Law in January
- @z5 Deferred taxes at | 25% | @z5b __@z5b+0.3 21%__
- @z6 Income tax expense | $257,150 | ((@z6b $246,750))
text @z7 The new rate goes into __@z7b* Year 3's expense__
```

Can you check that tax expense in another way? Start with the income that's taxed [ti0] in any year, now or later. [ya] Take $1.2 million, [yb] less the bond interest, [yc] plus the fines. [yd] That's [yd2] $1,175,000. [se] [y1] At 21%, the tax is $246,750. [y2] Add $8,800, for the new rate on the old differences. [y3] This year's differences cost four points more, too, and that's $1,600. [y4] You get [y4b] the same number, [ti1] so it makes sense. Now, one more question. [jan] What if the law came [ti2] two months later? [z1] [z3] In the simulation, it was enacted [z3b] in November. [z2] [z4] Say that it was enacted [z4b] in January instead. [jt] Then Year 2 [ti4] uses the old law. [z5] At the end of the year, the rate is still [z5b] 21% for every later year, too. [z6] So tax expense is only [z6b] $246,750. [z7] And the whole effect of the new rate goes into [z7b] Year 3's expense. So the date in the email matters a lot.

## On one screen (recap)

```screen
# Five steps __@ti1 for any tax provision__
recap
- @aa1 :calendar: Rates | @aa1b Find the date when __@aa1c* each one was enacted__
- @aa2 :receipt-text: This year's tax | @aa2b Taxable income × __@aa2c* this year's rate__
- @aa3 :scale: Year-end balances | @aa3b The whole difference × __@aa3c* the later rate__
- @aa4 :arrow-up-down: Deferred expense | @aa4b The balances at the end, __@aa4c* less the start__
- @aa5 :pen-line: Entry | @aa5b Credit payable for __@aa5c* the whole current tax__
```

Here are five steps [ti1] for any tax provision. [aa1] Look at the rates first, [aa1b] and find the date [aa1c] when each one was enacted. [aa2] For this year's tax, [aa2b] multiply taxable income by [aa2c] this year's rate. [aa3] For the balances at year-end, [aa3b] take the whole difference, old and new, and use [aa3c] the rate for when it reverses. [aa4] Deferred tax expense [aa4b] [aa4c] is how much those balances changed. [aa5] And in the entry, [aa5b] credit income taxes payable [aa5c] for the whole current tax.

## Where to go next (outro)

So before you calculate anything, match each rate to its year, and the rest is arithmetic. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on income taxes. [next] In the next video, we'll look at accounting changes, and which years a company has to change. [date] See you there.
