---
number: 13.11
title: The AAA and Schedule M-2
subtitle: A year with a loss, a distribution, and old earnings and profits
bear: fishing
voice: Rob
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Tracking S corporation earnings (hook)

```screen
# Schedule M-2 tracks __@ti1 S corporation earnings__
[left 38]
image jar-plain 1:1 w=500
[right]
big @h1 Accumulated adjustments // account (__@h1b AAA__)
list plain
- @h2 Counts S income owners // __@h2b* already paid tax on__
- @h3 Rolls forward every year on // __@h3b Schedule M-2__
--- @whyep
# Why AAA matters with __@ti1b=yellow old E&P__
[left 38]
image old-chest 1:1 w=480
[right]
big @e1 Former C corporations carry // __@e1b=yellow* accumulated E&P__
list plain
- @e2 Untaxed profit left over from C years
- @e3 AAA decides if cash is // __@e3b* tax free__ or __@e3c=yellow* a dividend__
--- @dul
# Duluth Holdings planned __@ti2 one last S distribution__
[left 38]
image safe 1:1 w=480
[right]
big @d1 Before going public in // __@d1b November 2015__
list plain
- @d2 Estimated distribution: __@d2b $51.1 million__
- @d3 "__@d3b equal to 100% of our cumulative // undistributed taxable income__"
- @d4 S status ended __@d4b Nov 25, 2015__; // close to what __@d4c* AAA__ measures
small Duluth Holdings, prospectus (Form S-1/A), November 2015
--- @two
# Why __@ti3 Schedule M-2__ gets tested so hard
[left 38]
image scorp-basis-waterfall 1:1 w=480
[right]
big @w1 Three things collide in // __@w1b one tough year__
list plain
- @w2 A __@w2b=yellow net loss__ hits the company
- @w3 Cash goes out as __@w3b a distribution__
- @w4 Old __@w4b=yellow C corporation E&P__ sits below AAA
```

Schedule {M-2|M two} on Form 1120-S tracks [ti1] an S corporation's earnings from year to year. [h1] Its main column is the accumulated adjustments account, or [h1b] AAA. [h2] AAA counts the S profit shareholders [h2b] already paid tax on, [h3] rolling forward on [h3b] Schedule {M-2|M two}. [whyep] That balance matters most with [ti1b] old E&P. [e1] Former C corporations carry [e1b] accumulated earnings and profits, [e2] untaxed profit from C years, [e3] so AAA decides if cash comes out [e3b] tax free or as [e3c] a dividend. [dul] Duluth Holdings shows this in real life. [d1] Before going public in [d1b] November 2015, it planned [ti2] one last S distribution, [d2] estimated at [d2b] $51.1 million. [d3] Its prospectus called it [d3b] "equal to 100% of our cumulative undistributed taxable income." [d4] Its S status ended [d4b] November 25, 2015, and that cumulative figure is closely what [d4c] AAA measures. [two] On the exam, [ti3] Schedule {M-2|M two} gets tough when [w1] three things collide in [w1b] one year: [w2] a [w2b] net loss, [w3] a [w3b] cash distribution, [w4] and old [w4b] C corporation E&P underneath AAA. [title] In this video, we'll open [accounts] the three Schedule {M-2|M two} accounts, roll through [profit] a profit year, and solve [loss] a loss year with a distribution. Then we'll watch AAA [climb] climb out of a hole, compare [basis] stock and debt basis, and [review] catch draft return mistakes.

## Three accounts on Schedule M-2 (accounts)

```screen
# Schedule M-2 keeps __@ti1 three buckets apart__
cards h=240
- @c1 ![new-chest] __@c1b* AAA__ ;; Already-taxed // S corporation profit
- @c2 ![jar-tagged] __@c2b* OAA__ ;; Tax-exempt income // and related costs
- @c3 ![old-chest] __@c3b=yellow* Accumulated E&P__ ;; Untaxed profit // from C years
text @c4 OAA is the __@c4b other adjustments account__
--- @who
# Meet __@ti2 Polar Marine Inc.__
[left 38]
image boat 1:1 w=480
[right]
big @p1 Former C corporation, // now an S corporation
table Balances on January 1, 2026 | Amount
- @p2 AAA | ((@p2b $50,000))
- @p3 OAA (other adjustments account) | $4,000
- @p4 Accumulated E&P | ((@p4b=black $30,000))
text @p5 Claire owns 100%; stock basis is __@p5b $80,000__
--- @inc
# What increases __@ti3 AAA vs. OAA__?
buckets h=210
- @i1 ![new-chest] __@i1b* Goes into AAA__
  - @i2 Ordinary business income
  - @i3 Taxable separately stated income // (interest, dividends, capital gains)
- @i4 ![jar-tagged] __@i4b* Goes into OAA__
  - @i5 __@i5b=yellow* Tax-exempt income__ // (municipal bond interest)
  - @i6 Never touches AAA
--- @dec
# What decreases __@ti4 AAA vs. OAA__?
table Schedule K item | AAA | OAA
- @r1 Losses, Section 179, charitable gifts | __@r1b Decreases__ | No effect
- @r2 Nondeductible fines | __@r2b Decreases__ | No effect
- @r3 Costs tied to tax-exempt income | No effect | __@r3b Decreases__
- @r4 Distributions | __@r4b* Not below zero__ | No effect
```

Schedule {M-2|M two} keeps [ti1] three buckets apart. [c1] First is [c1b] AAA, holding S corporation income already taxed to the owners. [c2] Second is [c2b] {OAA|O A A}, [c4] the [c4b] other adjustments account, holding tax-exempt income and its related expenses. [c3] Third is [c3b] accumulated E&P from earlier C corporation years, which shareholders haven't paid tax on yet. [who] Let's follow [ti2] Polar Marine Inc., [p1] a boat shop that used to be a C corporation. On January 1, 2026, [p2] AAA is [p2b] $50,000, [p3] {OAA|O A A} is $4,000, [p4] and old accumulated E&P is [p4b] $30,000. [p5] Claire owns all the stock, with a beginning stock basis of [p5b] $80,000. [inc] First, check what increases [ti3] AAA versus {OAA|O A A}. [i1] [i1b] AAA takes [i2] ordinary business income [i3] plus taxable separately stated income, like capital gains. [i4] [i4b] {OAA|O A A} takes [i5] [i5b] tax-exempt income, like municipal bond interest, [i6] which never touches AAA. [dec] Next, check what decreases [ti4] AAA versus {OAA|O A A}. [r1] Losses and separately stated deductions, like Section 179 and charitable gifts, [r1b] reduce AAA. [r2] Nondeductible fines also [r2b] reduce AAA. [r3] Expenses tied to tax-exempt income [r3b] reduce {OAA|O A A}. [r4] And distributions reduce AAA, [r4b] but never below zero.

## A profitable year, line by line (profit)

```screen
# 2026: Polar Marine Inc.'s __@ti1 Schedule K income__
doc Schedule K (Form 1120-S), 2026 ;; Income items
- @k1 Line 1, ordinary business income | $60,000
- @k2 Line 8a, net long-term capital gain | 10,000
- (hl@k3b) @k3 Line 16a, tax-exempt interest | 6,000
--- @ded
# 2026: deductions, fine, and __@ti1b cash out__
doc Schedule K (Form 1120-S), 2026 ;; Deductions and distributions
- @k4 Line 11, Section 179 deduction | (12,000)
- @k5 Line 12a, cash charitable gifts | (4,000)
- @k6 Line 16c, nondeductible fine | (4,000)
- @k7 Line 16d, distributions to Claire | 70,000
--- @brg
# Building AAA __@ti2 in a profit year__
bridge h=420 $
- @b1 (start) Jan 1 AAA | ((@b1b=black 50000))
- @b2 Taxable // income | ((@b2b +70000))
- @b3 Deductions // and fine | ((@b3b=black -20000))
- @b4 Cash paid // out | ((@b4b=black -70000))
- @b5 (total) Dec 31 AAA | ((@b5b* 30000))
text @b6 Income and deductions go __@b6b* first__ in a net profit year
--- @sched
# Both columns on __@ti3 Schedule M-2__ for 2026
table Schedule M-2, 2026 | AAA | OAA
- @m1 Beginning balance | $50,000 | $4,000
- @m2 Ordinary income | 60,000 | 0
- @m3 Other additions | 10,000 | __@m3b* 6,000__
- @m4 Other reductions | __@m4b (20,000)__ | 0
- @m5 Distributions | __@m5b (70,000)__ | 0
- (total) @m6 Ending balance | ((@m6b* $30,000)) | __@m6c* $10,000__
--- @res
# All $70,000 came out __@ti4 tax free__
[left 38]
image cash 1:1 w=460
[right]
list plain
- @x1 AAA before cash: __@x1b $100,000__
- @x2 Entire $70,000 is __@x2b* tax free__
- @x3 Old E&P stays untouched at __@x3b $30,000__
- @x4 Claire's stock basis ends at __@x4b $66,000__
```

Here's Polar Marine's 2026 [ti1] Schedule K income. [k1] Ordinary income is $60,000, [k2] plus a $10,000 long-term capital gain. [k3] Line 16a shows [k3b] $6,000 of tax-exempt interest. [ded] Now check deductions and [ti1b] cash out. [k4] Section 179 is $12,000, [k5] cash charitable gifts are $4,000, [k6] line 16c has a $4,000 nondeductible fine, [k7] and line 16d reports $70,000 of distributions. [brg] Watch AAA move [ti2] in a profit year. [b1] Start at [b1b] $50,000. [b2] Add taxable income: $60,000 plus $10,000 is [b2b] $70,000, leaving out tax-exempt interest. [b3] Subtract deductions and the fine: [b3b] $20,000. That hits $100,000 before cash. [b6] Because non-distribution items net positive, income and deductions go [b6b] first. [b4] Then subtract the [b4b] $70,000 distribution, [b5] leaving [b5b] $30,000. [sched] On [ti3] Schedule {M-2|M two}, both columns roll forward together. [m1] AAA starts at $50,000 and {OAA|O A A} at $4,000. [m2] Ordinary income adds $60,000 to AAA. [m3] The capital gain adds $10,000 to AAA, while [m3b] $6,000 of tax-exempt interest lands in {OAA|O A A}. [m4] Other reductions take [m4b] $20,000 off AAA, [m5] and distributions take [m5b] $70,000. [m6] Ending AAA is [m6b] $30,000, and {OAA|O A A} is [m6c] $10,000. [res] For Claire, [x1] AAA stood at [x1b] $100,000, [x2] so all $70,000 came out [ti4] [x2b] tax free. [x3] Old E&P stayed at [x3b] $30,000, [x4] and her stock basis ended at [x4b] $66,000.

## A loss year with a distribution (loss)

```screen
# 2027: Polar Marine Inc. __@ti1=yellow hits a loss__
[left 38]
image ledger 1:1 w=480
[right]
table Schedule K items for 2027 | Amount
- @l1 Beginning AAA | $30,000
- @l2 Ordinary business loss | __@l2b=yellow (65,000)__
- @l3 Taxable interest income | 5,000
- @l4 Tax-exempt interest (to OAA) | 4,000
- @l5 Cash distribution to Claire | __@l5b 45,000__
--- @net
# First test: net __@ti1b non-distribution items__
eq @q1 $5,000 - $65,000 | @q2 = ((@q2b* -$60,000))
list plain
- @q3 Tax-exempt interest ($4,000) goes to __@q3b OAA__
- @q4 Leave out the $45,000 distribution for this test
- @q5 Result is a __@q5b=yellow* net negative adjustment__
--- @flip
# A net negative adjustment __@ti2* flips the order__
fork
- @s1 Do losses and deductions // exceed __@s1b income__? | @s1n No > Adjust AAA first, // then distributions
- @s2 (end) Measure AAA __@s2b* before the net loss__ // for the distribution
text @s3 Distributions stop AAA __@s3b* at zero__, never below
--- @wf
# The $45,000 pours down __@ti3 two layers__
[left 38]
image scorp-basis-waterfall 1:1 w=480
[right]
stack max=45000 2027 distribution: $45,000
- @w1 green 30000 __@w1b $30,000__ ;; 1. Out of AAA: // tax free
- @w2 dark 15000 __@w2b=yellow* $15,000__ ;; 2. Out of E&P: // taxable dividend
text @w3 Old E&P drops from $30,000 // to __@w3b $15,000__
--- @neg
# Then the net loss drives AAA __@ti4=yellow* below zero__
bridge h=420 $ min=-60000
- @n1 (start) Jan 1 AAA | ((@n1b=black 30000))
- @n2 Cash out // (stops at 0) | ((@n2b -30000))
- @n3 Net loss // ($5k - $65k) | ((@n3b=black -60000))
- @n4 (total) Dec 31 AAA | ((@n4b=black* -60000))
text @n5 Only __@n5b* losses and deductions__ can make AAA negative
--- @trap
# Watch the __@ti5=yellow two classic traps__
table Ending 2027 AAA on Schedule M-2 | Amount
- @t1 __@t1b Correct__ (cash capped at $30k, then -$60k) | ((@t1c* -$60,000))
- @t2 Wrong: subtract whole $45k cash | __@t2b=yellow -$75,000__
- @t3 Wrong: subtract -$60k loss first | __@t3b=yellow -$30,000__
```

In 2027, Polar Marine [ti1] hits a loss. [l1] Beginning AAA is $30,000. [l2] The shop posts a [l2b] $65,000 ordinary loss [l3] and $5,000 of taxable interest. [l4] Another $4,000 of tax-exempt interest lifts {OAA|O A A} to $14,000. [l5] And Polar Marine distributes [l5b] $45,000 cash to Claire. [net] First, test the [ti1b] non-distribution items. [q1] $5,000 minus $65,000 equals [q2] [q2b] negative $60,000. [q3] Tax-exempt interest goes to [q3b] {OAA|O A A}, [q4] and cash waits, [q5] giving a [q5b] net negative adjustment. [flip] That net negative adjustment [ti2] flips the order. [s1] Do losses and deductions exceed [s1b] income? [s1n] If not, adjust AAA before distributions. [s2] When losses win, measure AAA [s2b] before the net loss for the distribution. [s3] And distributions stop AAA [s3b] at zero, never below. [wf] Watch Claire's $45,000 pour down [ti3] two layers. [w1] First, [w1b] $30,000 comes from beginning AAA, tax free, taking AAA to zero. [w2] The next [w2b] $15,000 spills into old E&P as a taxable dividend, [w3] dropping E&P to [w3b] $15,000. [neg] Now subtract the net loss. [n1] AAA started at [n1b] $30,000. [n2] Cash took off [n2b] $30,000 and stopped at zero. [n3] Then the [n3b] $60,000 net loss drives AAA [ti4] below zero, [n4] ending at [n4b] negative $60,000. [n5] Only [n5b] losses and deductions can take AAA negative. [trap] Watch the [ti5] two classic traps. [t1] [t1b] Done right, AAA ends at [t1c] negative $60,000. [t2] Taking off all $45,000 of cash wrongly hits [t2b] negative $75,000. [t3] Taking the loss first wrongly stops at [t3b] negative $30,000 and makes all $45,000 a dividend.

## Climbing out of negative AAA (climb)

```screen
# 2028: Polar Marine Inc. earns __@ti1 $40,000__
[left 38]
image calendar 1:1 w=480
[right]
big @c1 It recovers, and pays // Claire __@c1b $10,000__
list plain
- @c2 Beginning AAA: __@c2b=yellow -$60,000__
- @c3 Plus 2028 ordinary income: __@c3b +$40,000__
- @c4 AAA before cash: __@c4b=yellow* -$20,000__
--- @hole
# Positive AAA stays __@ti2=yellow at zero__
columns h=370 $
- (legend) green Positive AAA available for distributions
- @g1 End of // 2026 | ((@g1b=black 30000))
- @g2 End of // 2027 | ((@g2b=black 0))
- @g3 After 2028 // income | ((@g3b=black 0))
text @g4 AAA sits at __@g4b=yellow* -$20,000__, so $0 can come from AAA
--- @div
# So the $10,000 cash is __@ti3=yellow* a dividend__
[left 38]
image old-chest 1:1 w=480
[right]
table 2028 distribution: $10,000 | Result
- @d1 Out of AAA (-$20,000 balance) | __@d1b=yellow $0__
- @d2 Out of old E&P ($15,000 left) | ((@d2b* $10,000))
- (total) @d3 Remaining old E&P | __@d3b $5,000__
text @d4 Profits must __@d4b* fill the hole__ // before AAA turns positive again
```

Now see why negative AAA matters next year. [c1] In 2028, Polar Marine earns [ti1] $40,000 and distributes [c1b] $10,000 to Claire. Is it tax free? Check AAA. [c2] Beginning AAA is [c2b] negative $60,000. [c3] Add [c3b] $40,000 of 2028 profit. [c4] Before cash, AAA is still [c4b] negative $20,000. [hole] Look at positive AAA available for distributions. [g1] End of 2026: [g1b] $30,000. [g2] End of 2027: [g2b] zero. [g3] Even after earning $40,000 in 2028, positive room stays [ti2] [g3b] at zero [g4] because AAA sits at [g4b] negative $20,000. [div] So [d1] [d1b] zero comes from AAA. [d2] All [d2b] $10,000 comes from old E&P, making it [ti3] a dividend, [d3] leaving [d3b] $5,000 of E&P. [d4] Future S profits must [d4b] fill that hole before tax-free AAA returns.

## AAA vs. stock and debt basis (basis)

```screen
# AAA and stock basis __@ti1 move differently__
table Feature | AAA | Stock basis
- @a1 Who tracks it? | __@a1b The corporation__ | __@a1c The shareholder__
- @a2 Tax-exempt income | __@a2b=yellow* No effect__ | __@a2c* Increases__
- @a3 Losses and deductions | __@a3b=yellow* Can go negative__ | __@a3c* Stops at zero__
- @a4 Dividends out of E&P | No effect | __@a4b* No effect__
--- @claire
# Claire's 2027 stock basis __@ti2 before the loss__
table Claire's stock basis in 2027 | Amount
- @b1 Beginning stock basis | $66,000
- @b2 + Interest ($5k taxable + $4k tax-exempt) | 9,000
- @b3 - AAA distribution ($15k dividend ignored) | __@b3b (30,000)__
- (total) @b4 Basis before the $65,000 loss | ((@b4b* $45,000))
--- @closs
# Only $45,000 of the $65,000 loss __@ti2b fits__
stack max=65000 Claire's 2027 ordinary loss: $65,000
- @l1 green 45000 __@l1b $45,000__ ;; Deducted (stock basis hits $0)
- @l2 (hatch) 20000 __@l2b=yellow* $20,000__ ;; Suspended without debt basis
text @l3 Stock basis __@l3b* stops at zero__, unlike AAA
--- @tanks
# How __@ti3 debt basis__ rescues Claire's loss
[left 38]
image basis-two-way-tanks 1:1 w=480
[right]
list plain
- @t1 Say Claire lent Polar Marine Inc. // __@t1b $20,000 directly__
- @t2 Losses drain __@t2b* stock first__, // then __@t2c* debt basis__
- @t3 Future net increases refill // __@t3b* debt basis first__
--- @nolift
# What debt basis __@ti3b=yellow* never__ does
[left 38]
image locked-fund 1:1 w=480
[right]
list plain
- @u1 Debt basis __@u1b=yellow* never__ makes // cash distributions tax free
- @u2 Only __@u2b AAA and stock basis__ // shield cash
- @u3 Debt basis never appears on // __@u3b Schedule M-2__
```

Never mix up corporate AAA with shareholder basis; they [ti1] move differently. [a1] AAA is [a1b] the corporation's account, while stock basis is [a1c] the shareholder's. [a2] Tax-exempt income has [a2b] no effect on AAA, yet [a2c] increases stock basis. [a3] Losses [a3b] can drive AAA negative, while stock basis [a3c] stops at zero. [a4] And E&P dividends have [a4b] no effect on stock basis. [claire] Trace Claire's 2027 stock basis [ti2] before the loss. [b1] Start at $66,000. [b2] Add $5,000 taxable plus $4,000 tax-exempt interest to reach $75,000. [b3] Subtract only the [b3b] $30,000 AAA distribution, ignoring the $15,000 dividend. [b4] That leaves [b4b] $45,000 before the loss. [closs] So only $45,000 of her $65,000 loss [ti2b] fits. [l1] Claire deducts [l1b] $45,000, taking stock basis to zero. [l2] The other [l2b] $20,000 suspends without debt basis, [l3] because stock basis [l3b] stops at zero. [tanks] That's how [ti3] debt basis helps. [t1] If Claire lent Polar Marine [t1b] $20,000 directly, [t2] losses drain [t2b] stock first, then [t2c] debt basis, letting her deduct the last $20,000. [t3] Later net increases refill [t3b] debt basis first. [nolift] Still, know what debt basis [ti3b] never does. [u1] It [u1b] never makes cash distributions tax free. [u2] Only [u2b] AAA and stock basis shield cash, [u3] and debt basis never appears on [u3b] Schedule {M-2|M two}.

## Reviewing Schedule M-2 on a draft return (review)

```screen
# A reviewer ties __@ti1 Schedule M-2 to Schedule K__
[left 38]
image marked-return 1:1 w=480
[right]
list numbers
- @v1 Match ordinary and separately // stated items to __@v1b Schedule K__
- @v2 Confirm tax-exempt interest went // to __@v2b* OAA, not AAA__
- @v3 Tie distributions to // __@v3b* Schedule K, line 16d__
--- @err
# A draft puts two items __@ti2=yellow on page 1__
[left 38]
image fine-notice 1:1 w=480
[right]
big @e1 Draft Form 1120-S wrongly // deducted on page 1:
list plain
- @e2 __@e2b=yellow $20,000__ charitable gift
- @e3 __@e3b=yellow $6,000__ IRS fine
- @e4 Fixing both raises page 1 by __@e4b +$26,000__
--- @same
# Moving them off page 1 __@ti2b changes AAA by $0__
table Fix to draft Form 1120-S | Effect
- @s1 Move $20,000 gift to Schedule K, line 12a | Page 1 +$20k; __@s1b AAA $0__
- @s2 Move $6,000 fine to Schedule K, line 16c | Page 1 +$6k; __@s2b AAA $0__
- (total) @s3 Net change to ending AAA | ((@s3b* $0))
text @s4 Both items __@s4b* already reduce AAA__ either way
--- @noep
# What if the company __@ti3 never had C years__?
[left 38]
image tax-return 1:1 w=480
[right]
list plain
- @n1 Still rolls forward AAA on // __@n1b Schedule M-2__
- @n2 With __@n2b no accumulated E&P__, // skip the dividend layer
- @n3 Tax free up to __@n3b* stock basis__; // excess is __@n3c capital gain__
--- @chk
# Four checks before __@ti4 signing off__
svg h=370
<trail y="175" stops="q1 160, q2 580, q3 1000, q4 1420" />
<g data-at="q1"><icon name="link" x="160" y="45" size="78" /><text x="160" y="245" text-anchor="middle" font-weight="500" hl="q1b">1. Tie to K</text><text class="ax" x="160" y="293" text-anchor="middle">Income, deductions,</text><text class="ax" x="160" y="337" text-anchor="middle">and line 16d</text></g>
<g data-at="q2"><icon name="ban" x="580" y="45" size="78" /><text x="580" y="245" text-anchor="middle" font-weight="500" hl="q2b">2. OAA check</text><text class="ax" x="580" y="293" text-anchor="middle">Keep tax-exempt</text><text class="ax" x="580" y="337" text-anchor="middle">out of AAA</text></g>
<g data-at="q3"><icon name="trending-down" x="1000" y="45" size="78" /><text x="1000" y="245" text-anchor="middle" font-weight="500" hl="q3b">3. Loss order</text><text class="ax" x="1000" y="293" text-anchor="middle">Cash first in a</text><text class="ax" x="1000" y="337" text-anchor="middle">net loss year</text></g>
<g data-at="q4"><icon name="shield-check" x="1420" y="45" size="78" /><text x="1420" y="245" text-anchor="middle" font-weight="500" hl="q4b">4. Floor check</text><text class="ax" x="1420" y="293" text-anchor="middle">Cash never pushes</text><text class="ax" x="1420" y="337" text-anchor="middle">AAA below zero</text></g>
```

When reviewing a draft Form 1120-S, tie [ti1] Schedule {M-2|M two} straight to Schedule K. [v1] Match ordinary income, separately stated items, and nondeductible expenses to [v1b] Schedule K. [v2] Verify tax-exempt interest landed in [v2b] {OAA|O A A}, not AAA. [v3] And tie distributions to [v3b] Schedule K, line 16d. [err] Watch this classic review trap: [e1] a draft puts two items [ti2] on page 1. [e2] A [e2b] $20,000 charitable gift [e3] and a [e3b] $6,000 IRS fine. [e4] Fixing both raises ordinary income by [e4b] $26,000. [same] Yet moving them off page 1 [ti2b] changes AAA by zero! [s1] Moving the gift changes AAA by [s1b] zero. [s2] Moving the fine changes AAA by [s2b] zero. [s3] Net change: [s3b] zero, [s4] because both items [s4b] already reduce AAA either way. [noep] And if the company [ti3] never had C years? [n1] It still rolls AAA forward on [n1b] Schedule {M-2|M two}. [n2] With [n2b] no accumulated E&P, skip the dividend layer: [n3] cash is tax free up to [n3b] stock basis, and excess is [n3c] capital gain. [chk] Run four checks before [ti4] signing off: [q1] [q1b] tie to Schedule K, [q2] [q2b] keep tax-exempt income in {OAA|O A A}, [q3] [q3b] put cash first in a net loss year, [q4] and [q4b] never let cash drive AAA below zero.

## All of it on one screen (recap)

```screen
# Schedule M-2 and AAA on one screen
recap
- @r1 :layers: Three M-2 buckets | __@r1b* AAA__ (taxed S), __@r1c* OAA__ (exempt), __@r1d* E&P__ (old C)
- @r2 :ban: Tax-exempt income | Goes to __@r2b* OAA__ and basis; __@r2c=yellow* never AAA__
- @r3 :trending-down: Net loss year | __@r3b* Cash first__ (stops at 0), then __@r3c=yellow* net loss__
- @r4 :alert-triangle: Negative AAA | Losses push AAA __@r4b=yellow* below zero__; profits refill it
- @r5 :wallet: Distribution layers | AAA (__@r5b* tax free__), old E&P (__@r5c=yellow* dividend__), then basis
- @r6 :check-circle: Schedule K tie-out | Moving gifts or fines off page 1: __@r6b* $0__ AAA change
```

Here's Schedule {M-2|M two} on one screen. [r1] Keep the three buckets apart: [r1b] AAA for taxed S profit, [r1c] {OAA|O A A} for tax-exempt items, and [r1d] E&P for old C years. [r2] Tax-exempt income goes to [r2b] {OAA|O A A} and basis, [r2c] never AAA. [r3] In a net loss year, take [r3b] cash first down to zero, then subtract the [r3c] net loss. [r4] Losses push AAA [r4b] below zero, and future profits must refill it. [r5] With old E&P, cash hits AAA [r5b] tax free first, then old E&P as a [r5c] dividend, then remaining basis. [r6] And moving gifts or fines off page 1 gives [r6b] zero AAA change.

## Where to go next (outro)

Check whether non-distribution items net positive or negative first, and Schedule {M-2|M two} falls right into place. [links] The full S Corporation and Form 1120-S review chapters are free on cpabear.com, along with practice questions and simulations. [next] In the next video, we turn to tax-exempt organizations: the different types under Section 501(c), who each one serves, and which gifts are deductible. [date] See you there.
