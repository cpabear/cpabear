---
number: 8.3
title: Find the error // in the revenue data
subtitle: What else should have moved?
bear: camera
voice: Brendon
spoken: shine
links: Revenue Recognition: the chapter, its practice questions, and a simulation
---

## Growth that needs a second look (hook)

```screen
# Revenue data can show __@ti1 that something is wrong__
[left 38]
image dashboard-inspector 1:1 w=480
[right]
big @f1 It can't tell you __@f1b=yellow what the mistake is__
text @f2 But it can tell you __@f2b* where to look__
--- @ua
# Under Armour __@ti2 moved up orders__
logo under-armour
[left 38]
image sneakers 1:1 w=440
[right]
big @a1 Customers wanted the goods // __@a1b in the next quarter__
text @a2 The company asked them // to __@a2b* take them early__
--- @uc
# It did this for __@ti4 six quarters in a row__
logo under-armour
svg h=490
<path d="M0 372H1560" stroke="var(--text)" stroke-width="3" />
<column x="45" y="287" width="180" height="83" class="gray" data-at="u1" data-fx="up" /><g data-at="u1+0.4"><text x="135" y="269" text-anchor="middle">$45</text></g>
<text class="ax" x="135" y="426" text-anchor="middle">Quarter 3</text><text class="ax" x="135" y="472" text-anchor="middle">2015</text>
<column x="303" y="187" width="180" height="183" class="gray" data-at="u2" data-fx="up" /><g data-at="u2+0.4"><text x="393" y="169" text-anchor="middle">$99</text></g>
<text class="ax" x="393" y="426" text-anchor="middle">Quarter 4</text><text class="ax" x="393" y="472" text-anchor="middle">2015</text>
<column x="561" y="338" width="180" height="32" class="gray" data-at="u3" data-fx="up" /><g data-at="u3+0.4"><text x="651" y="320" text-anchor="middle">$17.5</text></g>
<text class="ax" x="651" y="426" text-anchor="middle">Quarter 1</text><text class="ax" x="651" y="472" text-anchor="middle">2016</text>
<column x="819" y="352" width="180" height="18" class="gray" data-at="u4" data-fx="up" /><g data-at="u4+0.4"><text x="909" y="334" text-anchor="middle">$10</text></g>
<text class="ax" x="909" y="426" text-anchor="middle">Quarter 2</text><text class="ax" x="909" y="472" text-anchor="middle">2016</text>
<column x="1077" y="250" width="180" height="120" class="gray" data-at="u5" data-fx="up" /><g data-at="u5+0.4"><text x="1167" y="232" text-anchor="middle">$65</text></g>
<text class="ax" x="1167" y="426" text-anchor="middle">Quarter 3</text><text class="ax" x="1167" y="472" text-anchor="middle">2016</text>
<column x="1335" y="52" width="180" height="318" class="green" data-at="u6" data-fx="up" /><g data-at="u6+0.4"><text x="1425" y="34" text-anchor="middle">$172</text></g>
<text class="ax" x="1425" y="426" text-anchor="middle">Quarter 4</text><text class="ax" x="1425" y="472" text-anchor="middle">2016</text>
small In millions. SEC order against Under Armour, May 2021
--- @le
# Never read __@ti3* the revenue line alone__
logo under-armour
[left 38]
image calendar 1:1 w=440
[right]
big @l1 An order that moves up // __@l1b is missing from the next quarter__
list plain
- @l2 Investors __@l2b=yellow were not told__
- @l3 It paid __@l3b $9 million__, without admitting // or denying the findings
- @l4 The SEC did not find // that __@l4b the revenue was recorded wrongly__
```

Revenue data can show you [ti1] that something is wrong, before you open a single contract. [f1] It can't tell you [f1b] what the mistake is. [f2] But it can tell you [f2b] where to look. [ua] Here's a real one. Under Armour sells sports clothes and shoes, and in 2021, the SEC found that it had been [ti2] moving up orders. [a1] Customers had asked for the goods [a1b] in the next quarter, [a2] and the company asked them to [a2b] take them early. [uc] [u1] It was about $45 million in the third quarter of 2015. [u2] It did it again in the next quarter, [u3] and the next, [u4] and the next. [u5] It did it for [ti4] six quarters in a row, [u6] and the last one was $172 million. [le] From outside, it looked like growth. [l1] But an order that moves up [l1b] is missing from the next quarter, [l2] and investors [l2b] weren't told. [l3] The company paid [l3b] $9 million, without admitting or denying the findings. [l4] The SEC didn't find that [l4b] the revenue itself was recorded wrongly. But you can see why you should never read [ti3] the revenue line alone. [title] In this video, we'll look at [two] two companies with the same jump in revenue, and both of them are wrong. First, [kodiak] we'll follow the receivables, [paper] find the two bad invoices, [fix] and fix them. Then [grizzly] we'll see one that the receivables can't show you. After that, [memos] we'll read the credits from January, [tests] and try three more tests.

## The same jump twice (two)

```screen
# Two companies, __@ti1 one revenue line__
columns h=400 $ max=580000
- @q1 gray Quarter 1 | 400,000
- @q1+0.2 gray Quarter 2 | 410,000
- @q1+0.4 gray Quarter 3 | 405,000
- @q4 green Quarter 4 | ((@q4b 540,000))
text @q5 __@q5b A third more__ than the quarter before, __@q5c at both companies__
--- @who
# Every sale leaves __@ti2* a second mark__
buckets h=230
- @k1 ![warranty-fix] Kodiak Corp. sells machine parts
  - @k2 It bills __@k2b when it ships__
  - @k3 A sale moves __@k3b* receivables up__
- @g1 ![alarm-watch] Grizzly Inc. watches buildings
  - @g2 It bills __@g2b a year ahead__
  - @g3 A sale moves // the __@g3b* contract liability down__
text @as Ask __@asb* what else should have moved__
```

Here's [ti1] the revenue. [q1] It's about $400,000 a quarter, [q4] and then it jumps [q4b] to $540,000. [q5] That's [q5b] a third more than the quarter before, and it's the same [q5c] at both companies. [who] But every sale leaves [ti2] a second mark somewhere, so find out how each company gets paid. [k1] Kodiak sells parts for machines. [k2] It sends a bill [k2b] when it ships. [k3] So when it makes a sale, [k3b] its receivables go up. [g1] Grizzly watches buildings at night. [g2] Its customers pay [g2b] for a year ahead. Grizzly owes them that service, so the bill goes into a contract liability. [g3] And when Grizzly earns some of it, [g3b] the liability goes down. In both companies, revenue can't move by itself. [as] So don't ask why the revenue went up. Ask [asb] what else should have moved with it.

## Follow the receivables (kodiak)

```screen
# At Kodiak Corp., __@ti1 the receivables jump, too__
svg h=600
<path d="M60 520H1250" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="190" y="574" text-anchor="middle">Quarter 1</text>
<text class="ax" x="500" y="574" text-anchor="middle">Quarter 2</text>
<text class="ax" x="810" y="574" text-anchor="middle">Quarter 3</text>
<text class="ax" x="1120" y="574" text-anchor="middle">Quarter 4</text>
<path d="M190 176.0L500 167.4L810 171.7" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="rev" data-fx="draw" data-d="1.1" />
<path d="M810 171.7L1120 55.6" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="up1" data-fx="draw" data-d="1.1" />
<path d="M190 368.6L500 365.2L810 366.9" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="rec" data-fx="draw" data-d="1.1" />
<path d="M810 366.9L1120 250.8" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="up2" data-fx="draw" data-d="1.1" />
<g data-at="rev"><text x="60" y="142.0" font-weight="500">Revenue</text></g>
<g data-at="up1"><text x="1220" y="70.6">Up $135,000</text></g>
<g data-at="rec"><text x="60" y="334.6" font-weight="500">Receivables</text></g>
<g data-at="up2"><text x="1220" y="265.8">Up $135,000</text></g>
<ellipse cx="1120" cy="250.8" rx="46" ry="46" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="ring" data-fx="draw" data-d="0.9" />
--- @or
# But __@ti2=yellow the orders did not jump__
[left 38]
image packages 1:1 w=440
[right]
table Kodiak Corp. | Quarter 3 | Quarter 4
- @o1 Orders shipped | __@o1b 40__ | @o2 __@o2b 41__
- @o3 Revenue | $405,000 | __@o3b $540,000__
text @o4 A third more revenue, __@o4b=yellow from one more order__
--- @ds
# And customers __@ti3 take longer to pay__
text @d0 Days sales outstanding: receivables ÷ revenue × days in the quarter
table | Receivables | Revenue | × 91 days
- @d1 Quarter 3 | $178,000 | $405,000 | @d1b __@d1c 40 days__
- @d2 Quarter 4 | $313,000 | $540,000 | @d2b ((@d2c=yellow 53 days))
text @d3 Some of these receivables __@d3b=yellow may not be real__
--- @cz
# What can push __@ti4 the days to collect__ up?
buckets h=230
- @c1 ![invoice] __@c1b* Billed too early__
  - @c1c Nobody owes // the money yet
- @c2 ![channel-stuffing-crates] __@c2b* Channel stuffing__
  - @c2c Sending stores more // than they need
- @c3 ![whispered-merger] __@c3b* A side agreement__
  - @c3c Pay later, // or send it back
text @c4 The data can't tell you __@c4b which one it is__
```

Start with Kodiak. [rev] Here's its revenue for the first three quarters, [rec] and here are its receivables. [up1] In the fourth quarter, revenue goes up by $135,000, [up2] and [ti1] so do the receivables. [ring] So none of the new revenue has been collected. That could be fine, if December was very busy. [or] So look at the orders. [o1] It shipped [o1b] 40 in the third quarter, [o2] and [o2b] 41 in the fourth. [ti2] There's no rush here. [o3] But look at [o3b] the revenue. [o4] It's a third more, [o4b] from just one more order. [ds] Now see how long the customers [ti3] take to pay. [d0] That's called days sales outstanding. You divide the receivables by the revenue, and multiply by the days in the quarter. [d1] In the third quarter, [d1b] it was [d1c] 40 days. [d2] In the fourth, [d2b] it's [d2c] 53. Customers don't all start to pay late at the same time. [d3] It's more likely that some of these receivables [d3b] aren't real. [cz] A few things can push [ti4] the days to collect up. [c1] One is [c1b] a bill that goes out too early, [c1c] when nobody owes the money yet. [c2] Another is [c2b] channel stuffing. [c2c] That's sending stores more than they need, so that this quarter looks better. [c3] And a third is [c3b] a side agreement. [c3c] It's a quiet promise that the customer can pay later, or send the goods back. [c4] The data can't tell you [c4b] which one it is.

## Find the paper behind it (paper)

```screen
# Now go to __@ti1 the last invoices of the year__
[left]
doc Invoice, December 30
- @i1 Amount | $75,000
- (hl@i2+0.5) @i2 Shipped | January 4
[right]
doc Invoice, December 28
- @j1 Amount | $60,000
- (hl@j2+0.5) @j2 Customer's order | None
--- @wr
# Each one is wrong __@ti2 for its own reason__
[left 38]
image shipping-log 1:1 w=480
[right]
list plain
- @w1 Shipped in January: __@w1b* a cutoff error__, // so it is next year's revenue
- @w2 Never ordered: __@w2b* no contract__, // so it is no revenue at all
eq @w3 $75,000 | @w3+0.6 + $60,000 | @w4 = ((@w4+0.5 $135,000))
```

So you need the documents. Go to [ti1] the invoices from the last week of the year, and match them with the orders and the shipping records. [i1] This one is for $75,000. Kodiak billed it in December, [i2] but the goods left on January 4. [j1] And this one is for $60,000. The goods did go out in December, [j2] but the customer never ordered them. [wr] Each one is wrong [ti2] for its own reason. [w1] The first is [w1b] a cutoff error. It's a real sale, in the wrong year. [w2] The second has [w2b] no contract behind it, so it isn't a sale at all. [w3] Together, [w4] they're $135,000, and that's the whole jump.

## Fix both sides (fix)

```screen
# Take it out of __@ti1 both accounts__
table Kodiak Corp. | On the books | Take out | Corrected
- @f1 Revenue | $540,000 | ($135,000) | @f1a __@f1b $405,000__
- @f2 Receivables | 313,000 | (135,000) | @f2a __@f2b 178,000__
- (total) @f3 Days sales outstanding | 53 | | ((@f3b 40))
--- @en
# And the goods __@ti2 come back, too__
journal December 31
- @e1 Dr __@e1b Sales revenue__ | 135,000
- @e2 Cr __@e2b Accounts receivable__ | 135,000
- @e3 Dr __@e3b* Inventory__ | 81,000
- @e4 Cr __@e4b Cost of goods sold__ | 81,000
text @e5 The goods cost 60% of the price, so income falls by __@e5b* $54,000__
```

When you fix it, take it out of [ti1] both accounts. [f1] Revenue comes back [f1a] to [f1b] $405,000, [f2] and the receivables come back [f2a] to [f2b] $178,000. [f3] Now the days are back to [f3b] 40, and that's how you know that you've found it all. [en] Here's the entry. [e1] Debit [e1b] revenue, [e2] and credit [e2b] the receivables. [ti2] But don't forget the goods. On December 31, they still belong to Kodiak. [e5] Say that they cost 60% of the price. [e3] Then $81,000 goes back [e3b] into inventory, [e4] and comes out of [e4b] cost of goods sold. So income doesn't fall by the whole $135,000. [e5b] It falls by $54,000.

## Follow the contract liability (grizzly)

```screen
# At Grizzly Inc., __@ti1 revenue runs away from the bills__
svg h=600
<path d="M60 520H1250" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="190" y="574" text-anchor="middle">Quarter 1</text>
<text class="ax" x="500" y="574" text-anchor="middle">Quarter 2</text>
<text class="ax" x="810" y="574" text-anchor="middle">Quarter 3</text>
<text class="ax" x="1120" y="574" text-anchor="middle">Quarter 4</text>
<path d="M190 72.0L500 69.2L810 69.2" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="cl" data-fx="draw" data-d="1.1" />
<path d="M810 69.2L1120 142.0" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="cl4" data-fx="draw" data-d="1.1" />
<path d="M190 296.0L500 287.6L810 293.2" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="rev" data-fx="draw" data-d="1.1" />
<path d="M810 293.2L1120 290.4" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="bil4" data-fx="draw" data-d="1.1" />
<path d="M190 296.0L500 290.4L810 293.2" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="rev" data-fx="draw" data-d="1.1" />
<path d="M810 293.2L1120 217.6" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="rev4" data-fx="draw" data-d="1.1" />
<g data-at="cl"><text x="60" y="38.0" font-weight="500">Contract liability</text></g>
<g data-at="cl4"><text x="1220" y="157.0">Down to $675,000</text></g>
<g data-at="rev"><text x="60" y="262.0" font-weight="500">Revenue and bills</text></g>
<g data-at="rev4"><text x="1220" y="232.6">Revenue $540,000</text></g>
<g data-at="bil4"><text x="1220" y="305.4">Bills $410,000</text></g>
<ellipse cx="1120" cy="254.0" rx="58" ry="74" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="ring" data-fx="draw" data-d="0.9" />
--- @rl
# Check it with __@ti2 one line of arithmetic__
[left 38]
image night-watch 1:1 w=480
[right]
table Contract liability | Amount
- @r1 It started the quarter at | $805,000
- @r2 Add the bills | 410,000
- @r3 Take out the revenue | (540,000)
- (total) @r4 It ends at | ((@r4b $675,000))
text @r5 Did it really do __@r5b=yellow that much more work__?
--- @why
# One year of service, __@ti3=yellow recorded in one day__
stack $180,000 of one-year plans sold on October 1
- @s1 green 45 __@s1b $45,000__ ;; October to December
- @s2 (hatch) 135 __@s2b $135,000__ ;; Nine months still to come
journal December 31
- @t1 Dr __@t1b Service revenue__ | 135,000
- @t2 Cr __@t2b* Contract liability__ | 135,000
--- @af
# Now __@ti4 both of them fit__
table Grizzly Inc. | On the books | Corrected
- @a1 Revenue | $540,000 | @a1a __@a1b $405,000__
- @a2 Contract liability | 675,000 | @a2a __@a2b 810,000__
text @a3 The receivables __@a3b=yellow* never moved__
```

Now Grizzly. [rev] For three quarters, it bills about as much as it earns, so the two lines run together. [cl] And up here is the contract liability, for the service that it still owes. [bil4] In the fourth quarter, the bills stay where they were. [rev4] But [ti1] the revenue goes up without them. [ring] This gap is the place to look. [cl4] And the contract liability drops. [rl] You can check that with [ti2] one line of arithmetic. [r1] The liability started the quarter at $805,000. [r2] Add the $410,000 of bills, [r3] and take out the $540,000 of revenue. [r4] That leaves [r4b] $675,000. [r5] So did Grizzly really do [r5b] that much more work in three months? [why] Look at the plans that it sold on October 1. They're for a full year, and they cost $180,000. [s1] By December, Grizzly had done three months, and that's [s1b] $45,000. [s2] [ti3] But somebody recorded all twelve. The other nine months are [s2b] $135,000, and that has to go back. [t1] Debit [t1b] revenue, [t2] and credit [t2b] the contract liability, because Grizzly still owes that service. [af] Now [ti4] both of them fit. [a1] Revenue is back [a1a] at [a1b] $405,000, [a2] and the liability is [a2a] [a2b] $810,000, close to where it was. [a3] And remember that the receivables [a3b] never moved. If you'd only looked at those, you'd have missed it.

## Credits in January (memos)

```screen
# January can show you __@ti1 a December mistake__
[left 38]
image january-returns 1:1 w=460
[right]
big @m1 A credit __@m1b takes back part of a bill__
text @m2 Ask: __@m2b* what was true on December 31__?
--- @mt
# Three credits, and __@ti2 only one changes December__
table Credit given in January | Amount | December revenue
- @n1 Goods that nobody ordered | $60,000 | @n1b __@n1c=yellow* Take it out__
- @n2 Normal returns, already estimated | 20,000 | @n2b __@n2c* No change__
- @n3 Goods damaged in January, // in the customer's warehouse | 15,000 | @n3b __@n3c* No change__
```

There's one more report to read, and it comes out after the year is over. [m1] It lists the credits that a company gave in January, and a credit [m1b] takes back part of a bill. [ti1] If a lot of them go with sales from late December, look closer. [m2] For each one, ask [m2b] what was already true on December 31. [mt] Here are three. [n1] The first is for $60,000 of goods that nobody ordered. [n1b] That was true in December, so [n1c] the sale comes out. [n2] The second is $20,000 of normal returns. [n2b] If they're inside the estimate that the company made at year-end, [n2c] nothing changes. [n3] The third is $15,000, for goods that got wet in January, in the customer's own warehouse. [n3b] In December, they were fine, [n3c] so December's revenue stays. [ti2] Only one of the three changes December.

## Three more tests (tests)

```screen
# Three more tests __@ti1 for the same job__
buckets h=210
- @x1 ![contract] __@x1b* Match contracts__
  - @x1c Its terms // set the date
- @x2 ![calendar] __@x2b* Look at the last week__
  - @x2c Compare bills // with shipping dates
- @x3 ![magnifier] __@x3b* Find what stands out__
  - @x3c One very large sale, // or a strange one
text @x4 None of them is proof: they show you __@x4b which contract to open__
```

Companies use [ti1] three more tests for the same job. [x1] One, [x1b] match each sale with its contract. [x1c] Every sale needs one, and its terms tell you when the revenue comes in. [x2] Two, [x2b] look at the last week of the year, [x2c] and compare each bill with the day that the goods were shipped. [x3] And three, [x3b] find what stands out, [x3c] like one very large sale, or one that doesn't look like the others. [x4] None of these proves a mistake. They show you [x4b] which contract to open.

## What each error leaves behind (recap)

```screen
# Each kind of error __@ti1 moves something else__
recap
- @r1 :truck: Billed before the goods shipped | @r1b __@r1c* Receivables and days__ up
- @r2 :file-x: A sale that nobody ordered | @r2b Receivables up, __@r2c* then a credit__
- @r3 :hourglass: Recorded before it was earned | @r3b __@r3c* Contract liability__ down
- @r4 :trending-up: Nothing wrong: real growth | @r4b __@r4c* Orders and bills__ go up, too
```

So here's how you tell them apart. [ti1] Each kind of error moves something else. [r1] If somebody bills too early, [r1b] the receivables [r1c] go up, and so do the days to collect. [r2] It's the same for a sale that nobody ordered, [r2b] and [r2c] you may see a credit in January. [r3] If revenue is recorded before it's earned, [r3b] the contract liability [r3c] goes down, even though the bills don't move. [r4] And if the growth is real, [r4b] then [r4c] the orders and the bills go up, too.

## Where to go next (outro)

[links] So the next time that somebody shows you a great quarter, ask to see the line below it. [next] In the next video, we'll go one step further. The data has flagged five sales, and we'll open the contract behind each one, and decide how much of it is revenue. [date] See you at the canoe shop.
