---
number: 12.6
title: Simulation: // uncorrected misstatements // and a loan covenant
subtitle: How big does an error have to be?
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## How big does it have to be? (hook)

```screen
# Every error gets __@ti1 two questions__
[left 38]
image magnifier 1:1 w=460
[right]
list numbers
- @q1 __@q1+0.2 How big__ is it?
- @q2 What does it __@q2b* change__?
--- @kh
# A small error, and it __@ti2 restated anyway__
logo kraft-heinz
text @kh Several employees, __@non none of them in senior management__, // had recorded __@wtm some supplier costs__ at the wrong time
svg h=250
<g data-at="k11"><text x="0" y="34">Net income, 2017: about $11 billion</text></g>
<g data-at="k11" data-fx="sweep"><bar x="0" y="60" width="1500" height="64" class="gray" /></g>
<g data-at="k69" data-fx="fade"><bar x="0" y="166" width="10" height="64" class="green" /></g>
<g data-at="k69"><text x="40" y="211">The error: <tspan font-weight="500">about $69 million</tspan></text></g>
text @kq "...due to __@kq2=line the qualitative nature of the matters__ identified..."
small @kh Kraft Heinz, Form 8-K, item 4.02, May 6, 2019
--- @lar
# Meet __@ti3 Larchmont Office Interiors Inc.__
[left 38]
image desk-seller 1:1 w=500
[right]
list plain
- @sell It sells __@sell+0.2 office furniture__
- @owe It owes __@owe+0.3 $600,000__ to Arden Bank
- @prom It promised to keep its current ratio // at __@p125* 1.25__ or higher
- @cov That promise is __@cov+0.5* a loan covenant__
--- @lin
# Larchmont is __@ti4 just above the limit__
svg h=330
<path d="M0 170H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="need"><path d="M987 70V200" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="987" y="44" text-anchor="middle">The bank's limit</text><text x="987" y="254" text-anchor="middle">1.25</text></g>
<g data-at="has"><circle cx="1283" cy="170" r="15" fill="var(--green)" /><text x="1283" y="118" text-anchor="middle">Larchmont</text><text x="1283" y="254" text-anchor="middle" ring="h128">1.28</text></g>
<g data-at="def"><text class="ax" x="330" y="254" text-anchor="middle" hl="def+0.3=yellow">Under the limit, it is a default</text></g>
eq @lin Current ratio = current assets ÷ current liabilities
```

When you find an error in the financial statements, there are [ti1] two questions to ask. [q1] How big is it? [q2] And what does it [q2b] change? [kh] In 2019, Kraft Heinz said that several employees, [non] none of them in senior management, had recorded [wtm] some supplier costs at the wrong time. [k11] For 2017, net income was about $11 billion, [k69] and it was off by about $69 million, but the company [ti2] restated anyway, because of, quote, [kq] [kq2] "the qualitative nature of the matters." That means what kind of errors they were, and not how big. [lar] This simulation has some small errors, too, at a client called [ti3] Larchmont. [sell] It sells office furniture, [owe] and it owes Arden Bank $600,000. [prom] It promised the bank that its current assets would be at least [p125] 1.25 times its current liabilities. [cov] That kind of promise is a loan covenant. [lin] Here's the bank's limit, [need] 1.25. [def] Under that, it's a default. [has] And Larchmont is at [h128] 1.28, so it's [ti4] just above the limit. [title] In this video, we'll look at [view] the screen, and [plan] decide what to write down. Then we'll take the errors one at a time: [roof] a roof, [inventory] some old prices, [warranty] a warranty, and [zeros] two that get a zero. We'll [income] add them up, [ratio] work out the ratio, and [conclude] choose the conclusion. And we'll see [alone] which error did the most damage.

## What is on the screen (view)

```screen
# There are __@ti1 three exhibits__, and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,944 ;; 2
- @cells box 793,1419,1039,278 ;; 3
[right]
list numbers
- @exh Exhibits ;; Materiality, the errors, // and the loan
- @open The loan ;; And __@open+2.4 the totals__ from // the balance sheet
- @cells Part 1 ;; __@cells+0.6 A type__, and __@amt an amount__
- @pt2 Part 2 ;; __@pt2b The ratio__, // and __@pt2c a conclusion__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti1] three exhibits along the top. One is a memo about materiality, one lists the errors, and one is the loan agreement. [open] That one's open here, with the promise at the top, and the balance sheet totals under it. [cells] In part 1, you pick a type for each error, [amt] and enter what it does to income. [pt2] Part 2 is farther down. It asks for [pt2b] the corrected ratio, and then for [pt2c] your conclusion.

## Read the end first (plan)

```screen
# For each error, write down __@ti1 three things__
cards h=120
- @c1 :banknote: __@c1+0.4* Income__ ;; Part 1 asks for it
- @c2 :package: __@c2+0.4* Current assets__ ;; You need it // for part 2
- @c3 :receipt: __@c3+0.4* Current liabilities__ ;; You need it // for part 2
text @onc Then you go through the list __@onc+0.6 only once__
--- @memo
# The memo has __@ti2 two sets of numbers__
table | September: __@m1b=yellow a forecast__ | Year-end: __@y0b* real__
- @m1 Income before taxes | $5,600,000 | @y0 $5,200,000
- @m2 Materiality | $280,000 | @y1 ((@y1b $260,000))
- @m2 Performance materiality | $210,000 | @y2 ((@y2b $195,000))
- @m2 Clearly trivial | $14,000 | @y3 ((@y3b $13,000))
text @prr And __@prr+0.4* no errors are left over__ from Year 1
--- @six
# There are __@ti3 six errors__, and one is fixed
[left 38]
image checklist 1:1 w=460
[right]
list plain
- @dec Management __@dec+0.3=yellow declined__ to fix one to five
- @fix It __@fix+0.4* already fixed number six__: // $58,000 of freight
- @tot The balance sheet totals __@tot2 include that fix__
```

Read the end first, and you'll know what to look for. [c1] Part 1 only asks about income. But part 2 is about the current ratio. So for each error, write down [ti1] three things: income, [c2] current assets, [c3] and current liabilities. [onc] Then you only go through the list once. [memo] Next, the memo. It has [ti2] two sets of numbers. [m1] [m2] The first is from September, when the team only had [m1b] a forecast. [y0] The second one uses [y0b] the real income, so that's the one you want. [y1] Materiality is [y1b] $260,000. [y2] Performance materiality is [y2b] $195,000. [y3] And under [y3b] $13,000 is clearly trivial. It also says that [prr] no errors are left over from last year, so you only need this year's. [six] Then the list. There are [ti3] six errors, [dec] and management declined to fix the first five. [fix] It did fix number six, some freight, [tot] and the totals already [tot2] include that. So leave it alone.

## The roof (roof)

```screen
# The first error is __@ti1 a roof repair__
[left 38]
image new-roof 1:1 w=500
[right]
list plain
- @bil The bill is __@bil+0.4 $46,000__
- @wrk The work was finished __@wrk+0.6 in December__
- @rcd Larchmont recorded it in January, // __@rcd+0.4=yellow when it paid__
--- @tl
# At year-end, Larchmont __@ti2 already owed the money__
timeline 0..10 pad=190
- @dn 2 __@dn December 19__ ;; Repair finished
- @ye 4.4 __@ye December 31__ ;; Year-end
- @pd 8.2 __@pd January 24__ ;; Bill paid
- @ow span green 2..8.2 It owes $46,000
table tight | Type | Income | Current liabilities
- @typ The roof | __@fac* Factual__ | @i46 ((@i46+0.4 +$46,000)) | @c46 ((@c46b=black -$46,000))
```

The first error is [ti1] a roof repair. [bil] The bill is $46,000. [wrk] The work was finished in December, [rcd] but Larchmont didn't record it until it paid, in January. [tl] Look at the dates. [dn] The work was done on December 19, [pd] and the bill was paid on January 24. [ye] So at year-end, Larchmont [ow] [ti2] already owed the money, and its books didn't say so. [typ] We have a bill, and we have a date. There's no doubt, so the type is [fac] factual. [i46] An expense is missing from Year 2, so income is too high. The task wants that as a positive number, so enter 46,000. [c46] And on your own list, write that current liabilities are [c46b] $46,000 too low.

## The old prices (inventory)

```screen
# Some inventory was at __@ti1 old prices__
[left 38]
image price-list 1:1 w=440
[right]
list plain
- @oldp The price lists changed, // and __@oldp+0.8=yellow some items did not__
- @smp The team tested __@smp2 a sample__ // of the inventory
- @prj So the type is __@prj2* projected__
--- @prt
# The sample points to __@n72 $72,000__
stack max=72000 How much too high the inventory is
- @nin green 9000 __@n9 $9,000__ ;; Found
- @rst gray 63000 $63,000 ;; Our estimate of the rest
text @inc9 The $72,000 __@inc9b* includes the $9,000__ that we found
--- @wh
# __@ti2 Which number__ do you enter?
list
- (x@x9) @x9 $9,000 ;; That is __@x9b=yellow only what the sample found__
- (x@x8) @x8 $81,000 ;; That __@x8b=yellow counts the $9,000 twice__
- (v@v7) @v7 __@v7+0.2* $72,000__ ;; Income is too high by this much
text @caa Current assets are __@ca72* $72,000 too high__, too
```

Next, the inventory. [oldp] The price lists changed, and some items were still at [ti1] old prices that were too high. [smp] The team tested [smp2] a sample, [prj] so the type is [prj2] projected. [prt] [nin] It found [n9] $9,000 of overpricing in the sample. [rst] Then it estimated the rest. For all of the inventory, that's [n72] $72,000, [inc9] and the exhibit tells you that it [inc9b] includes the nine. [wh] So [ti2] which number do you enter? [x9] Not 9,000, because that's only [x9b] what the sample found. [x8] And not 81,000, because that [x8b] counts the nine twice. [v7] It's 72,000. When inventory at the end of the year is too high, cost of goods sold is too low, so income is too high. [caa] And inventory is a current asset, so on your list, current assets are [ca72] $72,000 too high.

## The warranty (warranty)

```screen
# The warranty is __@ti1 an estimate__
[left 38]
image chair-wheel 1:1 w=500
[right]
list plain
- @w1 Larchmont recorded __@w1+0.4 $180,000__
- @w2 The team looked at __@w2+0.4 five years of claims__
- @w3 Management says that its number // __@w3+0.6 is reasonable__
- @w4 We do not agree: __@w4b* judgmental__
--- @rng
# Go to __@ti2 the nearest end__, and stop
svg h=350
<path d="M0 200H1500" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="lo" data-fx="sweep"><rect x="700" y="182" width="560" height="36" fill="var(--marker)" /></g>
<g data-at="lo"><path d="M700 176V224" stroke="var(--text)" stroke-width="3" /><text x="700" y="280" text-anchor="middle" hl="ti2">$215,000</text></g>
<g data-at="hi"><path d="M1260 176V224" stroke="var(--text)" stroke-width="3" /><text x="1260" y="280" text-anchor="middle">$250,000</text><text class="ax" x="980" y="332" text-anchor="middle">Our range</text></g>
<g data-at="rng"><path d="M140 176V224" stroke="var(--text)" stroke-width="3" /><text x="140" y="280" text-anchor="middle">$180,000</text><text class="ax" x="140" y="332" text-anchor="middle">Recorded</text></g>
<arrow x="150" y="84" width="540" class="green" data-at="near!" />
<g data-at="near+0.4"><text x="420" y="48" text-anchor="middle" ring="n35">$35,000</text></g>
list plain
- @mid The middle of the range is __@mid+0.6=yellow too far__
- @cur Claims are paid within a year: // current liabilities are __@c35* $35,000 too low__
```

The third error is the warranty, and it's [ti1] an estimate. [w1] Larchmont recorded $180,000 for repairs that it'll owe to its customers. [w2] The team looked at five years of claims, and thinks that's too low. [w3] Management says that its number is reasonable. [w4] We don't agree, so the type is [w4b] judgmental. [rng] How far off is it? Our range goes from [lo] $215,000 [hi] to $250,000. [near] So go to [ti2] the nearest end, and stop. That's [n35] $35,000, and income is too high by that much. [mid] If you went to the middle, you went too far, because 215 would've been fine with us. [cur] And these claims get paid within 12 months. So on your list, that's another [c35] $35,000 missing from current liabilities.

## Two zeros (zeros)

```screen
# The note to the bank is __@ti1 on the wrong line__
stack max=600000 All $600,000 of it is in __@lt=yellow long-term liabilities__
- @n15 green 150000 __@n15b $150,000__ ;; __@jun Due on June 30__
- @n45 gray 450000 $450,000 ;; Due later
text @cur4 The $150,000 belongs in __@cur4b* current liabilities__
--- @fct
# The type is __@fct2* factual__, and the amount is 0
[left 38]
image loan 1:1 w=440
[right]
list plain
- @fct The agreement has __@fct+0.6 a due date__, // so there is no doubt
- @noi Moving it from one liability to another // __@noi+1.4=yellow does nothing to income__
- @zer So enter __@zer+0.3* 0__
--- @sup
# And the office supplies are __@ti2 clearly trivial__
[left 38]
image paper-clips 1:1 w=440
[right]
list plain
- @s4 Larchmont put $4,000 of supplies // in prepaid expenses
- @s5 Its income __@s5+0.3 is too high__
- @s6 But that is __@s6b* under $13,000__, so enter 0
--- @bth
# Two zeros, for __@ti3 two different reasons__
table | Income | On the summary? | Current liabilities
- @b1 The note | ((@b1+0.4=black 0)) | __@b2* Yes__ | @b3 ((@b3b -$150,000))
- @b4 The supplies | ((@b4+0.4=black 0)) | __@b5=yellow* No__ | @b4 Nothing to write down
```

The next two both get a zero. Error four is the $600,000 note to the bank. All of it is in [lt] long-term liabilities. [n15] But [n15b] $150,000 is [jun] due on June 30, [cur4] so that part belongs in [cur4b] current liabilities. [n45] The rest is fine. So it's all about [ti1] which line it's on. [fct] There's a due date, so there's no doubt, and it's [fct2] factual. [noi] Moving it from one liability to another does nothing to income, so enter [zer] zero. [sup] Error five is $4,000 of [s4] office supplies that should've been an expense. [s5] So income is too high. [s6] But it's [s6b] under $13,000, so it's [ti2] clearly trivial. Pick that as the type, and enter zero. [bth] Now watch the difference. [b1] The note has a zero for income, but it's [b2] still on the summary, [b3] and you need its [b3b] $150,000 for the ratio. [b4] The supplies [b5] aren't on it at all. That's [ti3] a different reason for a zero.

## Add it up (income)

```screen
# Now put them __@ti1 in one table__
table On the summary | Income | Current assets | Current liabilities
- @a1 The roof | +$46,000 | 0 | -$46,000
- @a2 The inventory | +72,000 | +72,000 | 0
- @a3 The warranty | +35,000 | 0 | -35,000
- @a4 The note | 0 | 0 | -150,000
- (total) @a5 The total | ((@a5b +$153,000)) | @a6 ((@a6b=black +$72,000)) | @a7 ((@a7b=black -$231,000))
small @a1 + is overstated, and - is understated
--- @sz
# By size, it is __@ti2 not material__
stack max=280000 Income is too high by
- @sz green 153000 __@szb $153,000__
- (mark) @pm 195000 $195,000
- (mark) @mt 260000 $260,000
text @pm Performance materiality is __@pm+0.6 $195,000__, and materiality is __@mt+0.4 $260,000__
list plain
- @stp So you could stop here, and sign. __@stp+1.4=yellow* Don't.__
- @cols The other two columns make the ratio // __@cols2* look better than it is__
```

Now put them [ti1] in one table. [a1] The roof, [a2] the inventory, [a3] the warranty, [a4] and the note. [a5] Income is too high by [a5b] $153,000. [a6] Current assets are too high by [a6b] $72,000. [a7] And current liabilities are too low by [a7b] $231,000. [sz] Look at income first. Is [szb] $153,000 a lot? [pm] It's less than performance materiality, [mt] and a lot less than materiality. So by size, it's [ti2] not material, and that's why this is such a good question. [stp] You could stop here, and sign. But we haven't used [cols] the other two columns yet. And both of them make the current ratio [cols2] look better than it is.

## The real ratio (ratio)

```screen
# Correct both numbers, and __@ti1 divide again__
table | Recorded | Correction | Corrected
- @r1 Current assets | $4,100,000 | @r2 __@r2b -72,000__ | @r3 $4,028,000
- @r4 Current liabilities | $3,200,000 | @r5 __@r5b +231,000__ | @r6 $3,431,000
- (total) @r7 Current ratio | 1.28 | | @r8 ((@r8+0.3 1.17))
text @lft If you got __@lft+0.3=yellow 1.23__, you left out __@lft2 the note__
--- @now
# Larchmont is really __@ti2=yellow under the limit__
svg h=330
<path d="M0 170H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M987 70V200" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="987" y="44" text-anchor="middle">The bank's limit</text><text x="987" y="254" text-anchor="middle">1.25</text>
<g data-at="now"><circle cx="1283" cy="170" r="15" fill="var(--quiet)" /><text x="1283" y="118" text-anchor="middle">Recorded</text><text x="1283" y="254" text-anchor="middle">1.28</text></g>
<g data-at="fel"><circle cx="197" cy="170" r="15" fill="var(--green)" /><text x="197" y="118" text-anchor="middle">Corrected</text><text x="197" y="254" text-anchor="middle" ring="fel+0.4">1.17</text></g>
text @dfl Under the loan agreement, that is __@dfl2=yellow* a default__
```

So here's part 2. [r1] Larchmont recorded $4.1 million of current assets. [r2] Take off [r2b] the $72,000, [r3] and that's $4,028,000. [r4] It recorded $3.2 million of current liabilities. [r5] Add the [r5b] $231,000 that's missing, [r6] and that's $3,431,000. [r7] Now [ti1] divide, and round to two decimals. [r8] It's 1.17. [lft] If you got 1.23, you left out [lft2] the note, because it had a zero next to it. [now] So the balance sheet said 1.28, a little above the bank's limit. [fel] But with the errors fixed, it's 1.17, and that's [ti2] under the limit. [dfl] In the loan agreement, that's [dfl2] a default.

## Choose the conclusion (conclude)

```screen
# There are __@ti1 four choices__
table The choice | Is it right?
- @x1 Not material: below materiality, and no other factor | @k1 No, __@k1+0.3 the loan__ is a factor
- @x2 Material: above performance materiality | @k2 No, __@k2+0.4 it is below__
- @x3 Material: the projection needs an upper limit | @k3 No, we use __@k3+0.7 the best estimate__
- @ok Material: __@ok2 correcting them breaks the covenant__ | @k4 __@k4+0.2* Yes__
--- @rug
# These errors __@ti2 hide a default__
[left 38]
image rug-hole 1:1 w=500
[right]
list plain
- @bnk The bank __@bnk+0.3 reads these statements__ // to check the ratio
- @say They say that __@say+0.3=yellow the loan is fine__, // and it is not
- @sma The errors are __@sma+0.4* small__, // and they are __@sma2* material__
```

Now the conclusion, with [ti1] four choices. [x1] The first one says that it's not material, because it's below materiality, and nothing else matters. [k1] But the loan does. [x2] The second says that it's material, because it's above performance materiality. [k2] It isn't. 153 is less than 195. [x3] The third one wants an upper limit for the projected error. [k3] What goes on the summary is our best estimate, the 72. [ok] And the last one says that [ok2] correcting the errors breaks the covenant. [k4] That's the answer. [rug] Think about who's reading. [bnk] The bank uses these statements to check the ratio. [say] They tell it that the loan is fine, and it isn't. So the errors [ti2] hide a default. [sma] They're small, and they're [sma2] material.

## Which one did the most damage? (alone)

```screen
# Which error does it __@ti1 all by itself__?
svg h=370
<path d="M0 170H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M987 70V200" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="987" y="44" text-anchor="middle">The bank's limit, 1.25</text>
<g data-at="oth"><circle cx="1074" cy="170" r="14" fill="var(--quiet)" /><circle cx="1116" cy="170" r="14" fill="var(--quiet)" /><circle cx="1158" cy="170" r="14" fill="var(--quiet)" /><text x="1060" y="254">Inventory, roof, or warranty</text><text class="ax" x="1060" y="306">1.26 or 1.27: still fine</text></g>
<g data-at="nte"><circle cx="729" cy="170" r="15" fill="var(--green)" /><text x="729" y="254" text-anchor="middle" hl="nte2*">The note</text><text x="729" y="306" text-anchor="middle" ring="n122">1.22</text></g>
text @zro It has __@zro2=yellow a zero__ next to it, and it did __@zro3 the most damage__
--- @nxt
# So __@ti2 what do we do now__?
[left 38]
image board 1:1 w=500
[right]
list plain
- @h1 Tell the board __@h1+0.6 what we found__, // and ask for __@h1b the corrections__ again
- @h2 If Larchmont makes them, the statements // show the bank __@h2+1.4* what is really going on__
--- @h3
# And if Larchmont __@h3a=yellow says no__?
[left 38]
image signing-no 1:1 w=480
[right]
list plain
- @h3 The statements are __@h3m materially misstated__
- @few The errors are in __@few+0.6 a few accounts__
- @opq That points to __@opq+0.4* a qualified opinion__
```

One more question. If you fixed only one of these errors, which one would break the covenant [ti1] all by itself? [oth] Not the inventory, the roof, or the warranty. With any one of those, the ratio is still over 1.25. [nte] But fix [nte2] the note, and nothing else, and it drops to [n122] 1.22. [zro] So the error with [zro2] a zero next to it did [zro3] the most damage. [nxt] And [ti2] what do we do now? [h1] We tell the board what we found, and ask for [h1b] the corrections again. [h2] If Larchmont makes them, the statements show the bank what's really going on. [h3] And if Larchmont [h3a] says no? Then the statements are [h3m] materially misstated. [few] The errors are in a few accounts, and they don't run all through the statements, [opq] so that points to a qualified opinion.

## Six habits (recap)

```screen
# For any list of misstatements
recap
- @s1 :flag: The end | Read it first, and you know __@z1* what to track__
- @s2 :calendar-check: The numbers | Use materiality __@z2* from year-end__
- @s3 :search: Projected | Enter __@z3* the whole projection__
- @s4 :move-right: Judgmental | Go to __@z4* the nearest end__ of the range
- @s5 :eraser: Clearly trivial | __@z5* Leave it off__ the summary
- @s6 :circle-off: A zero for income | Ask __@z6* what else it moves__
```

So here's what to take into the exam. [s1] Read the end first, so you know [z1] what to track. [s2] Use the materiality [z2] from year-end, and not from planning. [s3] For a projected error, enter [z3] the whole projection. [s4] For an estimate, go to [z4] the nearest end of the range. [s5] When it's clearly trivial, [z5] leave it off. [s6] And when an error does nothing to income, ask [z6] what else it moves.

## Where to go next (outro)

So how big does an error have to be? Big enough to change what a reader would do. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll stop looking at the errors, and look at the controls that let them through. [date] See you there.
