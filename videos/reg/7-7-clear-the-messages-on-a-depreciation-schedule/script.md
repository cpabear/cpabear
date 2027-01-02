---
number: 7.7
title: Clear the messages // on a depreciation schedule
subtitle: The answer is on a paper, not on the screen
bear: laptop
voice: Reece
spoken: shine
links: Reviewing a depreciation schedule: the chapter, an exercise, and practice questions
---

## A profit that looks like a loss (hook)

```screen
# One bad line can hide __@ti1 a profit__
[left 38]
image bram 1:1 w=480 | @br Bram
[right]
table 2026 |
- @pr Profit before depreciation | ((@pr2=black $290,000))
- @dd Less: depreciation | ((@dd2 (433,641)))
- (total) @lo On the draft return | __@lo2=yellow* A loss of $143,641__
--- @ms
# The tax software sends __@ti2 seven messages__
buckets h=230
- @w1 ![laptop] A message
  - @w1+0.4 Points __@w1b* at a line__
- @w2 ![invoice] The answer
  - @w2+0.4 Is __@w2b* on a paper__
  - @w3 The software __@w3b=yellow never saw it__
```

One bad line on a depreciation schedule can hide [ti1] a profit. [br] This is Bram, who owns a cider house. [pr] In 2026, it made [pr2] $290,000 before depreciation. [dd] Then the draft return takes [dd2] $433,641 of depreciation, [lo] and shows [lo2] a loss. [ms] The tax software has [ti2] seven messages about that schedule. [w1] A message points [w1b] at a line. [w2] But the answer is [w2b] on a paper, like an invoice or a mileage log, [w3] and the software [w3b] never saw it. [title] In this video, we'll read [draft] the draft, then check [date] a date, [life] a building, and [use] some miles. We'll find out [trade] where an old press went, and [fence] why a right number can be on the wrong line. Then we'll fix [older] three years of returns, [other] turn that mistake around, and [sum] see what Bram really made.

## The draft (draft)

```screen
# Eight assets make up __@ti1 the draft__
[left 66]
table tight Asset | In service | Draft deduction
- @a1 Old press | 2023 | $4,996
- @a1 Refrigerated truck | 2023 | 6,245
- @a2 New press | 2026 | 52,000
- @a2 Bottling line | 2026 | 160,000
- @a2 Extension of the building | 2026 | 117,000
- @a2 Pickup truck | 2026 | 38,400
- @a2 Fence | 2026 | 24,000
- @a2 Cider tank | 2026 | 31,000
- (total) @tot Form 4562, line 22 | | ((@tot2 $433,641))
[right]
image coins 1:1 w=300
big @bo Bonus depreciation
text @bo+0.5 Most take their // __@bo2 whole cost now__
--- @wh
# Where does __@ti2 the total__ go?
svg h=430
<trail y="290" stops="h1 250, h2 780, h3 1310" />
<g data-at="h1"><picture name="ledger" x="250" y="250" width="260" height="220" /><text x="250" y="362" text-anchor="middle" font-weight="500">The schedule</text><text class="ax" x="250" y="412" text-anchor="middle">Every asset</text></g>
<g data-at="h2"><picture name="form" x="780" y="250" width="260" height="220" /><text x="780" y="362" text-anchor="middle" font-weight="500" hl="h2b">Form 4562</text><text class="ax" x="780" y="412" text-anchor="middle">Line 22</text></g>
<g data-at="h3"><picture name="tax-return" x="1310" y="250" width="260" height="220" /><text x="1310" y="362" text-anchor="middle" font-weight="500" hl="h3b">Schedule C</text><text class="ax" x="1310" y="412" text-anchor="middle">Line 13</text></g>
```

Here's [ti1] the draft. It lists what the business owns, and what each thing takes off this year's profit. [a1] Bram has had two of these since 2023. [a2] The other six are new. [bo] With bonus depreciation, most of them take [bo2] their whole cost now, and that's what he wants wherever the law allows it. [tot] It all adds up to [tot2] $433,641. [wh] And [ti2] that total travels. [h1] It goes from the schedule [h2] to line 22 of [h2b] Form 4562. Bram is a sole proprietor, so from there [h3] it goes to line 13 of [h3b] Schedule C. So every message is about his profit, too.

## A date that is too early (date)

```screen
# Message 1: in service __@ti1 in December__?
[left 40]
image bottling-line 1:1 w=480
[right]
big @bl The bottling line, $160,000
list plain
- @in An invoice date __@in2=yellow is not the test__
- @rd In service means __@rd2* ready to use__
--- @tl
# The installer's report has __@ti2 the date__
timeline pad=0 0..3
- @tl year gray 0..2 2026
- @tl year gray 2..3 2027
- @t1 0.62 November 20 ;; The invoice
- @t2 1.56 ^ December 18 ;; Delivered
- @t3 2.44 __@t3b* January 14__ ;; Put together // and tested
--- @z0
# So the line __@ti3 waits for 2027__
table The bottling line | Draft | Correct
- @z1 Deduction for 2026 | ((@z0b=black $160,000)) | ((@z1b $0))
- @z2 Deduction for 2027 | Nothing | __@z2b* The whole cost__
--- @q0
# One date can change __@ti4 the convention__
stack max=100 This year's equipment
- @q2 dark 52 __@q2b About 52%__ ;; The bottling line, // if it came in December
- @q3 gray 48 The rest ;; Everything else but the building
- (mark) @q1 40 40%
text @q4 Without it, nothing came late: __@q4b* the half-year convention__
```

Message 1 asks about [bl] the bottling line. Did it go into service [ti1] in December? [in] Its invoice is from November, but an invoice date [in2] isn't the test. [rd] A machine is in service when it's [rd2] ready to use. [tl] So look for [ti2] the installer's report. [t1] The invoice came in November. [t2] The line was delivered on December 18. [t3] But it was put together and tested on [t3b] January 14. [z0] So [z0b] $160,000 is too much for 2026. [z1] The right number is [z1b] zero. [z2] Bram hasn't lost anything. The line [ti3] waits for 2027, and he deducts [z2b] the whole cost then. [q0] That date could do something else, too: change [ti4] the convention. [q1] If more than 40% of the year's cost comes in the last three months, all of this year's equipment uses mid-quarter. [q2] In December, this line alone would be [q2b] about 52%. [q3] That would've changed the rates for anything that doesn't take bonus. [q4] Without it, nothing came late, so it's [q4b] the half-year convention.

## A bigger building (life)

```screen
# Message 2: is the work __@ti1 inside the building__?
[left 40]
image annex 1:1 w=500
[right]
big @m1 In the draft: qualified improvement // property, or __@m1b QIP__
list plain
- @m2 That is work __@m2b* inside a building__ // that is already in use
- @m3 It takes __@m3b 100% bonus__
--- @dc
# The builder's invoice has __@ti2 the answer__
doc Builder's invoice ;; Bram's cider house, May 2026
- @d1 __@d0 Extension__: foundation | $30,000
- @d2 Extension: outside walls | 52,000
- @d3 Extension: roof | 35,000
- (total) @d4 Total due | $117,000
text @d5 That is not work inside. It makes the building __@d5b* bigger__
--- @sp
# So it is __@ti3 part of the building__
buckets h=210
- @s1 ![wall-paint] New walls and lights inside
  - @s1b QIP: __@s1c 15 years__, with bonus
- @s2 ![annex] A bigger building
  - @s2b __@s2c* 39 years__, straight-line
  - @s3 __@s3b=yellow* No bonus, no Section 179__
small @s4 The rule for factory buildings leaves out food and drinks __@s4b=yellow sold where they are made__
--- @eq
# In May, that is __@ti4 a small number__
[left 40]
image calendar 1:1 w=440
[right]
eq $117,000 | @e1 × 1.605% | @e2 = ((@e2b $1,878))
small @e1 The first year's rate for a 39-year building, from the middle of May
table The extension | Draft | Correct
- @e3 Deduction for 2026 | ((@e3b=black $117,000)) | $1,878
```

Message 2 asks if this work is [ti1] inside the building. [m1] The draft calls it qualified improvement property, or [m1b] {QIP|Q I P}. [m2] That's work [m2b] inside a building that's already in use, [m3] and it takes [m3b] 100% bonus. [dc] So what does [ti2] the builder's invoice say? [d1] A foundation, [d2] outside walls, [d3] and a roof, [d4] for $117,000. [d0] And every line says "extension." [d5] That isn't work inside. It makes the building [d5b] bigger. [sp] And that's the line to remember. [s1] New walls and lights inside [s1b] are [s1c] 15-year property, with bonus. [s2] A bigger building is [ti3] part of the building. [s2b] So it takes [s2c] 39 years, straight-line, [s3] with [s3b] no bonus and no Section 179. [s4] The special rule for factory buildings doesn't help, because Bram [s4b] sells his cider in the building where he makes it. [eq] It starts in the middle of May, [e1] so the first year's rate is only 1.605%. [e2] That's [e2b] $1,878. [e3] The draft had [e3b] all $117,000, so [ti4] that's a small number.

## The drive to work (use)

```screen
# Message 3: is __@ti1 80%__ business use right?
[left 40]
image farmtruck 1:1 w=500
[right]
big @pk The pickup, $48,000
list plain
- @ev Is there __@ev2* written evidence__?
- @lg Bram keeps __@lg2 a log of every trip__
small @pk Rated at over 6,000 pounds: // the yearly caps for cars do not apply
--- @st
# He drove __@ti2 15,000 miles__ in 2026
stack max=15000 The mileage log
- @p1 green 7200 __@p1b 7,200__ ;; Deliveries // and supplies
- @p2 dark 4800 __@p2b 4,800__ ;; Home to the // cider house
- @p3 gray 3000 __@p3b 3,000__ ;; His own trips
text @cm Bram counted the drive to work, but __@cm2=yellow* commuting is personal__
eq @bu 7,200 ÷ 15,000 = ((@bu2 48%))
--- @fk
# Is __@ti3 48%__ enough?
stairs
- @f1 Is it used for // the business? | No > No deduction
- @f2 Is that __@f2b more // than half__? | @f3 No > __@f3b* Straight-line, 5 years__
- (end) Bonus and // Section 179
--- @ca
# The deduction falls to __@ti4 a very small part__
eq $48,000 | @c1 × 48% | @c2 × 10% | @c3 = ((@c3b $2,304))
table Pickup truck | Draft | Correct
- @c4 Deduction for 2026 | ((@c4b=black $38,400)) | $2,304
small @c2 10% is the first-year straight-line rate over 5 years: half a year
```

Message 3 is about [pk] the pickup. Is [ti1] 80% business use right, [ev] and is there [ev2] written evidence? [lg] There is. Bram keeps [lg2] a log of every trip. [st] In 2026, he drove [ti2] 15,000 miles. [p1] He drove [p1b] 7,200 for deliveries and supplies. [p2] Then [p2b] 4,800 between his home and the cider house, [p3] and [p3b] 3,000 on his own trips. [cm] Bram had counted the drive to work. But that's commuting, and [cm2] commuting is personal. [bu] So business use is 7,200 out of 15,000, or [bu2] 48%. [fk] Is [ti3] 48% enough? [f1] Is it used for the business? Yes. [f2] Is that [f2b] more than half? [f3] No. So there's no bonus and no Section 179, only [f3b] straight-line over 5 years. [ca] Take the cost, [c1] times 48%, [c2] times 10% for the first year, [c3] and you get [c3b] $2,304. [c4] The draft had [c4b] $38,400, so he keeps [ti4] a very small part of it.

## Where did the old press go? (trade)

```screen
# Message 4: is the old press __@ti1 still in use__?
[left 40]
image two-presses 1:1 w=480
[right]
list plain
- @o1 The old press takes // __@o1b a full year__ of depreciation
- @o2 But this year, // Bram bought __@o2b a new one__
--- @in
# He __@ti2 traded it in__
doc Dealer's invoice ;; September 9, 2026
- @i1 New press | ((@i1b=black $70,000))
- @i2 Less: trade-in of your old press | ((@i2b=black (18,000)))
- (total) @i3 Due in cash | ((@i3b $52,000))
text @i4 The draft has only the cash
--- @tw
# A trade-in is __@ti3 a sale and a purchase__
buckets h=190
- @s1 ![truck-key] He sold the old press
  - @s1 For __@s1b $18,000__
  - @n2 It gets half a year: __@n2b* $2,498__
- @s2 ![new-chest] He bought a new one
  - @s2 For __@s2b $70,000__, cash and press
  - @n1 Bonus on __@n1b* all of it__
text @s3 A tax-free exchange is __@s3b=yellow only for real property__ now
--- @gn
# And the sale goes on __@ti5 Form 4797__
table The old press |
- @g1 Sold for | $18,000
- @g2 Cost | $40,000
- @g2a Prior depreciation, 2023 to 2025 | ((@g2c=black (22,508)))
- @g2b 2026 depreciation, half a year | (2,498)
- @g3 Adjusted basis | ((@g3b=black 14,994))
- (total) @g4 Gain: ordinary income | ((@g4b $3,006))
small @g5 Depreciation recapture rules are tested in TCP
```

Message 4 asks if the old press is [ti1] still in use. [o1] It takes [o1b] a full year of depreciation. [o2] But this year, Bram bought [o2b] a new one. [in] So where's the old one? The dealer's invoice says he [ti2] traded it in. [i1] The new press was [i1b] $70,000. [i2] The dealer took the old one for [i2b] $18,000. [i3] So Bram paid [i3b] $52,000 in cash, [i4] and that's all the draft has. [tw] But a trade-in like this is [ti3] a sale and a purchase. [s1] He sold the old press for [s1b] $18,000. [s2] And he bought a new one, with cash and a press that are worth [s2b] $70,000 together. [s3] A tax-free exchange is [s3b] only for real property now. [n1] So the new press takes bonus on [n1b] all $70,000, [n2] and the old one gets half a year, [n2b] $2,498. [gn] Then report the sale on [ti5] Form 4797. [g1] He got $18,000. [g2] The press cost $40,000. [g2a] Subtract [g2c] $22,508 of 7-year depreciation from 2023 to 2025, [g2b] plus $2,498 for this half year, [g3] and that leaves [g3b] $14,994. [g4] So he has a gain of [g4b] $3,006, taxed as ordinary income under depreciation recapture, [g5] which TCP tests in detail.

## The wrong line, and a right number (fence)

```screen
# Message 5: can a fence take __@ti1 Section 179__?
[left 40]
image garden-fence 1:1 w=480
[right]
big @fe The garden fence, $24,000
list plain
- @fe2 A fence is __@fe3* a land improvement__
- @fe4 The software only saw // __@fe5 a 15-year asset__
--- @tb
# Which one takes __@ti2 which deduction__?
table Work on a business building | Section 179 | Bonus
- @t1 New walls inside | Yes | Yes
- @t2 A new roof | __@t2b* Yes__ | No
- @t3 A fence outside | No | __@t3b* Yes__
- @t4 A bigger building | No | __@t4b=yellow* No__
--- @lm
# Same number, __@ti3 different line__
table Form 4562 | Draft | Correct
- @l1 Line 12: Section 179 | $24,000 | $0
- @l2 Line 14a: bonus, for the fence | $0 | ((@l2b $24,000))
list plain
- @l3 Section 179 stops at __@l3b* the income from his work__
- @l4 Bonus __@l4b does not__
--- @tk
# Message 6: the tank costs __@ti4 more than its invoice__
stack max=31000 The cider tank on the schedule: __@k4* $31,000__
- @k1 gray 27500 $27,500 ;; The tank
- @k2 green 3500 $3,500 ;; Freight and // the plumber
text @k5 All of it is __@k5b* part of the cost__
--- @nt
# So change nothing, and __@ti5 write a note__
[left 38]
image cider-tank 1:1 w=460
[right]
doc Reviewer's note ;; Cider tank
- @n1 Agrees with | The invoice
- @n1 And with | The freight bill
- @n1 And with | The plumber's bill
- (total) @n2 Change | ((@n2b=black None))
```

Message 5 asks if this asset can take [ti1] Section 179. [fe] It's the fence around Bram's garden. [fe2] And a fence is [fe3] a land improvement. [fe4] The software only saw [fe5] a 15-year asset. [tb] So here's [ti2] which work takes which deduction. [t1] New walls inside take both. [t2] A new roof takes [t2b] Section 179, but not bonus. [t3] A fence is the other way around. It takes [t3b] bonus. [t4] And a bigger building takes [t4b] neither one. [lm] So the number stays the same, on [ti3] a different line. [l1] It leaves line 12, [l2] and [l2b] $24,000 goes on line 14a. Does that matter? [l3] It can. Section 179 stops at [l3b] the income from his work, [l4] and bonus [l4b] doesn't. [tk] Message 6 says the tank costs [ti4] more than its invoice. [k1] It does. The tank was $27,500. [k2] The freight and the plumber who put it in were another $3,500. [k5] All of that is [k5b] part of the cost, so [k4] $31,000 is right. [nt] Then don't change it to make a message go away. [ti5] Write a note [n1] that names the three papers, [n2] and says that [n2b] nothing changes.

## Three wrong returns (older)

```screen
# Message 7: the truck has __@ti1 the wrong life__
[left 40]
image delivery-truck 1:1 w=500
[right]
big @tr The refrigerated truck, $50,000
list plain
- @tr2 In the draft: 7 years
- @tr3 A truck takes __@tr3b* 5 years__
- @tr4 Wrong __@tr4b=yellow since 2023__
--- @tb
# How much did he __@ti2 miss__?
table | Deducted | Allowed | Missed
- @y1 2023 | $7,145 | $10,000 | ((@y1b=black $2,855))
- @y2 2024 | 12,245 | 16,000 | ((@y2b=black 3,755))
- @y3 2025 | 8,745 | 9,600 | ((@y3b=black 855))
- (total) @y4 Total | $28,135 | $35,600 | ((@y4b $7,465))
small @tb Rates from the 7-year and 5-year tables. He elected out of bonus depreciation in 2023.
--- @fk
# How many returns __@ti3 in a row__ are wrong?
buckets h=220
- @c1 ![tax-return] Only one
  - @c1 He __@c1b amends it__
- @c2 ![filing-pile] Two or more
  - @c2 It is now his __@c2b method__
  - @c3 Form 3115, __@c3b* with this year's return__
--- @wh
# It all comes off __@ti4 this year__
table 2026 return | Amount | Where it goes
- @w1 Years 2023 to 2025 | ((@w1b $7,465)) | @w2 Schedule C, __@w2b* other expenses__
- @w3 Year 2026, 5-year rate | ((@w3b=black $5,760)) | Form 4562
```

Message 7 is different. This truck has had [ti1] the wrong life for years. [tr] It's the truck that keeps the cider cold. [tr2] The draft gives it 7 years, [tr3] but a truck takes [tr3b] 5, [tr4] and it's been wrong [tr4b] since 2023. [tb] So how much did Bram [ti2] miss? [y1] In 2023, [y1b] $2,855. [y2] In 2024, [y2b] $3,755. [y3] And in 2025, [y3b] $855. [y4] In all, that's [y4b] $7,465. [fk] To get it back, count the wrong returns [ti3] in a row. [c1] If there's only one, he generally [c1b] amends it. [c2] With two or more, the mistake has become his [c2b] method of accounting, so he can't amend them. [c3] He changes it on Form 3115, [c3b] with this year's return. [wh] Then he deducts [ti4] all of it this year: [w1] [w1b] $7,465. [w2] That isn't depreciation for 2026, so it goes with [w2b] other expenses on Schedule C. [w3] And the truck's own depreciation for 2026 is [w3b] $5,760, from the right table.

## When it runs the other way (other)

```screen
# What if a schedule takes __@ti1 too much__?
[left 38]
image cafe 1:1 w=460
[right]
table Polar Co.'s stone patio, 2024 |
- @pc Cost | $40,000
- @p1 Deducted, as 7-year property | $15,512
- @p2 Allowed, as 15-year property | (5,800)
- (total) @p3 Too much, in two returns | ((@p3b $9,712))
small @pc It elected out of bonus depreciation in 2024.
--- @yr
# It comes back __@ti2 over four years__
columns h=400 $
- (legend) green Added to income
- @y1 2026 | 2,428
- @y1 2027 | 2,428
- @y1 2028 | 2,428
- @y1 2029 | 2,428
text @y2 If only one return were wrong: __@y2b* amend it__
--- @nm
# Some mistakes are __@ti3 not a method__
cards h=220
- @n1 ![receipts] __@n1b* An adding mistake__
- @n2 ![calendar] __@n2b* A wrong date__
- @n3 ![stamp] __@n3b* A late election__
text @n4 Those generally take __@n4b amended returns__, not Form 3115
```

Now turn it around. What if a schedule takes [ti1] too much? Polar Company built [pc] a stone patio in 2024, and called it 7-year property. [p1] In two years, it deducted $15,512. [p2] But a patio is like Bram's fence, a 15-year asset, so it should've deducted $5,800. [p3] That's [p3b] $9,712 too much. [yr] With two wrong returns, it's Form 3115 again. But this time it adds income, so it's generally spread [ti2] over four years. [y1] That's $2,428 in each one. [y2] And if only one return were wrong, it would generally [y2b] amend that one. [nm] Some mistakes [ti3] aren't a method at all. [n1] [n1b] An adding mistake isn't, [n2] and neither is [n2b] a wrong date, [n3] or [n3b] a late election. [n4] However many years they ran, those generally take [n4b] amended returns, and not Form 3115.

## What Bram really made (sum)

```screen
# Seven messages, and __@ti1 one new total__
bridge h=430 $
- @b1 (start) Draft | 433,641
- @b2 Bottling // line | -160,000
- @b3 Extension | -115,122
- @b4 Pickup | -36,096
- @b5 Presses | +15,502
- @b6 Truck | -485
- @b7 (total) Correct | 137,440
--- @sc
# It was __@ti2 a good year__
[left 38]
image bram 1:1 w=460
[right]
table Schedule C, 2026 |
- @s1 Profit before depreciation | $290,000
- @s2 Depreciation, line 13 | (137,440)
- @s3 The truck's earlier years | (7,465)
- (total) @s4 Profit | ((@s4b $145,095))
```

So what did seven messages do to [ti1] the total? [b1] The draft had $433,641. [b2] The bottling line takes $160,000 off, [b3] the extension takes about $115,000, [b4] and the pickup $36,000. [b5] The two presses add about $15,500, [b6] and the truck takes off a little. [b7] That leaves $137,440. [sc] And on Schedule C? [s1] Start with $290,000. [s2] Take off the depreciation, [s3] and the truck's earlier years. [s4] That's a profit of [s4b] $145,095. The draft called this year a loss, and it was [ti2] a good one.

## The whole thing on one screen (recap)

```screen
# Which paper __@ti1 answers the message__?
recap
- @r1 :calendar-check: A date | The installer's report: __@r1b* ready to use__
- @r2 :warehouse: An improvement | The builder's invoice: __@r2b* inside, or bigger__
- @r3 :route: Business use | The log, __@r3b* without the drive to work__
- @r4 :refresh-cw: A trade-in | The dealer's invoice: __@r4b* a sale and a purchase__
- @r5 :notebook-pen: Already right | __@r5b* A note__, and no change
- @r6 :history: Earlier years | One return: amend. Two or more: __@r6b* Form 3115__
```

So for each message, ask which paper [ti1] answers it. [r1] For a date, it's the report that says when it was [r1b] ready to use. [r2] For an improvement, read the invoice, and ask if it's [r2b] inside, or makes the building bigger. [r3] For business use, take the log, [r3b] without the drive to work. [r4] A trade-in is [r4b] a sale and a purchase. [r5] If the number's already right, write [r5b] a note. [r6] And for earlier years, count the returns. Amend one. For two or more, file [r6b] Form 3115.

## Where to go next (outro)

[links] Software can check the adding. Only a person can read the papers. [next] In the next video, we'll look at wages, and at the things an employer gives that aren't on the paycheck. [date] Until next time.
