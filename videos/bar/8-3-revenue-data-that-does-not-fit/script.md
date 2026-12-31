---
number: 8.3
title: Find the error // in the revenue data
subtitle: What else should have moved?
bear: camera
---

## Six quarters at Under Armour (hook)

```screen
# Orders that Under Armour moved up a quarter
svg h=490
<path d="M0 372H1680" stroke="var(--text)" stroke-width="3" />
<column x="50" y="287" width="180" height="83" class="gray" data-at="u1" data-fx="up" /><g data-at="u1+0.4"><text x="140" y="269" text-anchor="middle">$45</text></g>
<text class="ax" x="140" y="426" text-anchor="middle">Quarter 3</text><text class="ax" x="140" y="472" text-anchor="middle">2015</text>
<column x="330" y="187" width="180" height="183" class="gray" data-at="u2" data-fx="up" /><g data-at="u2+0.4"><text x="420" y="169" text-anchor="middle">$99</text></g>
<text class="ax" x="420" y="426" text-anchor="middle">Quarter 4</text><text class="ax" x="420" y="472" text-anchor="middle">2015</text>
<column x="610" y="338" width="180" height="32" class="gray" data-at="u3" data-fx="up" /><g data-at="u3+0.4"><text x="700" y="320" text-anchor="middle">$17.5</text></g>
<text class="ax" x="700" y="426" text-anchor="middle">Quarter 1</text><text class="ax" x="700" y="472" text-anchor="middle">2016</text>
<column x="890" y="352" width="180" height="18" class="gray" data-at="u4" data-fx="up" /><g data-at="u4+0.4"><text x="980" y="334" text-anchor="middle">$10</text></g>
<text class="ax" x="980" y="426" text-anchor="middle">Quarter 2</text><text class="ax" x="980" y="472" text-anchor="middle">2016</text>
<column x="1170" y="250" width="180" height="120" class="gray" data-at="u5" data-fx="up" /><g data-at="u5+0.4"><text x="1260" y="232" text-anchor="middle">$65</text></g>
<text class="ax" x="1260" y="426" text-anchor="middle">Quarter 3</text><text class="ax" x="1260" y="472" text-anchor="middle">2016</text>
<column x="1450" y="52" width="180" height="318" class="green" data-at="u6" data-fx="up" /><g data-at="u6+0.4"><text x="1540" y="34" text-anchor="middle">$172</text></g>
<text class="ax" x="1540" y="426" text-anchor="middle">Quarter 4</text><text class="ax" x="1540" y="472" text-anchor="middle">2016</text>
small In millions, about $408 million in all, as the SEC found in May 2021
text @pen A $9 million penalty, without admitting or denying the findings
```

This is about Under Armour, the sportswear company. In 2021, the SEC found that it had been moving up orders. Customers had asked for the goods in a later quarter, and the company asked them to take them early. [u1] It was about $45 million in the third quarter of 2015. [u2] It did it again in the next quarter, [u3] and the next, [u4] and the next. [u5] It did it for six quarters in a row, [u6] and the last one was $172 million. The SEC didn't say that the revenue broke any accounting rule. The case was about what investors weren't told. [pen] Under Armour agreed to pay $9 million, without admitting or denying the findings. But think about what you'd have seen. Every quarter beat the same quarter a year before, and it looked like growth. [title] So never read the revenue line alone. In this video, we'll look at two companies with the same jump in revenue. Both numbers are wrong, and each one is wrong in its own way.

## The same jump twice (two)

```screen
# Two companies, one revenue line
[left 68]
columns h=400 $ max=560000
- @q gray Quarter 1 | 400,000
- @q+0.2 gray Quarter 2 | 410,000
- @q+0.4 gray Quarter 3 | 405,000
- @jump green Quarter 4 | 540,000
[right]
image contract 1:1 w=380
--- @who
# Every sale leaves a second mark
[left 40]
image alarm-watch 1:1 w=440
[right]
table | Bills | A sale moves
- @k Kodiak | On shipment | @k1 Receivables
- @g Grizzly | A year ahead | @g1 Contract liability
```

[q] Here's the revenue. It's about $400,000 a quarter, [jump] and then it jumps to $540,000. That's a third more than the quarter before. And it's the same at both companies. [who] So let's find out how each of them gets paid. [k] Kodiak sells parts for machines, and it sends a bill when it ships. [k1] So when Kodiak makes a sale, its receivables go up. [g] Grizzly watches buildings at night, and its customers pay for a year ahead. Grizzly owes them the service, so the bill goes into a contract liability. [g1] When Grizzly earns some of it, that liability goes down. In both companies, revenue can't move by itself. So don't ask why the revenue went up. Ask what else should have moved with it, and look there.

## Kodiak's receivables (kodiak)

```screen
# At Kodiak, the receivables jump too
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
<g data-at="up1"><text x="1220" y="70.6">Revenue $540,000</text></g>
<g data-at="rec"><text x="60" y="334.6" font-weight="500">Receivables</text></g>
<g data-at="up2"><text x="1220" y="265.8">Receivables $313,000</text></g>
<ellipse cx="1120" cy="250.8" rx="46" ry="46" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="ring" data-fx="draw" data-d="0.9" />
--- @days
# But the orders didn't
[left 70]
table | Quarter 3 | Quarter 4
- @o Orders shipped | 40 | @o1 41
- @r Receivables | $178,000 | $313,000
- @v Revenue | $405,000 | $540,000
- (hl@d1+0.6) @d Days sales outstanding | 40 | @d1 53
text @f Receivables ÷ revenue × 91 days
[right]
image signing 1:1 w=360
```

Start with Kodiak. [rev] Here's its revenue for the first three quarters, [rec] and here are its receivables. [up1] In the fourth quarter, revenue goes up by $135,000. [up2] And so do the receivables. [ring] So none of the new revenue has been collected. That could still be fine, if Kodiak sold a lot in December. [days] So look at the orders. [o] It shipped 40 in the third quarter, [o1] and 41 in the fourth. There's no rush of new business here. [r] Now see how long the customers take to pay. That's days sales outstanding. [f] You divide the receivables [v] by the revenue, and multiply by the 91 days in a quarter. [d] It was 40 days, [d1] and now it's 53. Customers don't all start to pay late in the same quarter. It's more likely that some of these receivables aren't real yet.

## The paper behind it (paper)

```screen
# Two invoices from the last week of December
[left]
doc Invoice, December 30
- @i1 Amount | $75,000
- (hl@i2+0.5) @i2 Shipped | January 4
[right]
doc Invoice, December 28
- @j1 Amount | $60,000
- (hl@j2+0.5) @j2 Customer's order | None
[full]
text @not Revenue that isn't there: $75,000 + $60,000 = **$135,000**
--- @fix
# Both accounts come down by the same amount
table | On the books | Take out | Corrected
- @f1 Revenue | $540,000 | ($135,000) | @f1a $405,000
- @f2 Receivables | 313,000 | (135,000) | @f2a 178,000
- (total) @f3 Days sales outstanding | 53 | | ==@f3+0.8 40==
```

A dashboard can't tell you that. It only tells you where to look. So go to the invoices from the last week of the year, and match them with the shipping records. [i1] This one is for $75,000. [i2] Kodiak billed it in December, but it shipped on January 4. The customer didn't have the goods yet, so it's next year's revenue. That's a cutoff error. [j1] And this one is for $60,000. [j2] Kodiak shipped it to a customer that never ordered anything. There was no contract, so there's no revenue at all. [not] Together, that's $135,000. [fix] When you fix it, take it out of both places. [f1] Revenue comes back [f1a] to $405,000, [f2] and the receivables come back [f2a] to $178,000. [f3] Now the days are back to 40. On the exam, a wrong answer often corrects only one of the two.

## Grizzly's contract liability (grizzly)

```screen
# At Grizzly, revenue runs away from the bills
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
<g data-at="cl4"><text x="1220" y="157.0">Liability $675,000</text></g>
<g data-at="rev"><text x="60" y="262.0" font-weight="500">Revenue and billings</text></g>
<g data-at="rev4"><text x="1220" y="232.6">Revenue $540,000</text></g>
<g data-at="bil4"><text x="1220" y="305.4">Billings $410,000</text></g>
<ellipse cx="1120" cy="254.0" rx="58" ry="74" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="ring" data-fx="draw" data-d="0.9" />
--- @why
# One year of service, recorded in one day
stack $180,000 of plans sold on October 1
- @s1 green 45 $45,000 ;; October to December
- @s2 (hatch) 135 $135,000 ;; Nine months still to come
table | On the books | Corrected
- @t1 Revenue | $540,000 | @t1a $405,000
- @t2 Contract liability | 675,000 | @t2a 810,000
```

Now Grizzly. [rev] For three quarters, it bills about as much as it earns, so the two lines run together. [cl] And up here is the contract liability, for the service that it still owes. [bil4] In the fourth quarter, the bills stay where they were. [rev4] But revenue goes up. [ring] This is the place to circle. Grizzly recorded more revenue than it billed, so the difference had to come from somewhere. [cl4] It came out of the contract liability, and that drops from $805,000 to $675,000. Did Grizzly really do that much more work in three months? [why] Look at the plans that it sold on October 1. They're for a full year, and they cost $180,000. [s1] By December, Grizzly had done three months. That's $45,000. [s2] But somebody recorded all twelve. So $135,000 has to go back. [t1] It comes out of revenue, [t1a] and that's $405,000 again. [t2] And it goes back into the contract liability, [t2a] because Grizzly still owes the service. The receivables never moved, so if you'd only looked at those, you'd have missed it.

## Refunds in January (memos)

```screen
# A January credit can point to a December mistake
[left 68]
table Credit given in January | December revenue
- @m1 For goods that nobody ordered | @m1a Take it out
- @m2 For normal returns, already estimated | @m2a No change
- @m3 For goods damaged in January // in the customer's warehouse | @m3a No change
[right]
image eoq-order-cycle 1:1 w=360
```

There's one more report to read, and it comes out after the year is over. It lists the credits that a company gave its customers in January. If a lot of them go with sales from late December, look closer. For each one, ask what was already true on December 31. [m1] Say that the customer never ordered the goods. [m1a] That was true in December, so the sale comes out. [m2] What about normal returns? [m2a] If they're within the estimate that the company made at year-end, nothing changes. [m3] And here, the goods got wet in January, in the customer's own warehouse. In December, they were fine. [m3a] So December's revenue stays.

## What each error leaves behind (recap)

```screen
# Each kind of error moves something else
[left 68]
table What went wrong | What you'll see
- @r1 Billed before the goods shipped | @r1a Receivables up
- @r2 A sale that nobody ordered | @r2a Receivables up, then a credit
- @r3 Recorded before it was earned | @r3a Contract liability down
- @r4 Nothing: it's real growth | @r4a Orders and bills up too
[right]
image store 1:1 w=380
```

So here's what each one leaves behind. [r1] If somebody bills too early, [r1a] the receivables go up, and so do the days to collect. [r2] It's the same for a sale that nobody ordered, [r2a] and you may see a credit in January. [r3] If revenue is recorded before it's earned, [r3a] the contract liability goes down, and the bills don't move. [r4] And if the growth is real, [r4a] the orders and the bills go up too. Find the one that fits. Then go to the documents and prove it.

## One from the book (question)

Now try one from the book. It has a small dashboard, like the ones that you just read. Bear sells subscriptions, and it bills for the whole year at the start. Look for the line that moved with the revenue. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Revenue came out of the contract liability
[left 46]
table In thousands | Q3 | Q4
- @a1 Billings | $2,400 | $2,450
- @a2 Revenue | $2,300 | $3,000
- @a3 Receivables | $1,200 | $1,210
- (hl@a4+0.6) @a4 Contract liability | $4,800 | $4,250
[right]
answers
- @x1 Billing customers earlier ... ;; Billings would go up
- @x2 Granting customers longer payment terms ;; Receivables would go up
- @ok Recognizing deferred revenue before ...
- @x3 Recording next quarter's billings ... ;; Billings would go up
```

[a2] Revenue went up by $700,000. [a1] Billings hardly moved, [a3] and neither did the receivables. [a4] But the contract liability fell by $550,000. So the revenue came from there. [ok] Bear recorded deferred revenue before it was earned. If Bear had billed customers earlier, [x1] the billings would've gone up, and the liability with them. [x2] If it had given them more time to pay, the receivables would've gone up. [x3] And if it had moved next quarter's bills into this one, you'd see it in the billings, the receivables, and the liability.

## Where to go next (outro)

So the next time that somebody shows you a great quarter, ask to see the line below it. [links] The full chapter is free on cpabear.com, along with practice questions, and flashcards to go over it. [next] The next video is a simulation. You'll get a list of five sales that the data flagged, and you'll decide what to do with each one. [date] See you there.
