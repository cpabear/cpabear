---
number: 1.1
title: ISO or NQSO: // two paths to the same shares
subtitle: When the tax comes, and at which rate
bear: chart
spoken: shine
years: as recorded
---

## Two offers (hook)

```screen
# Dana may get __@so* stock options__
[left 42]
image option-rules-at-grant 1:1 w=500
[right]
big @rt The right to buy shares later
list plain
- @pr At __@pr2 a price that is set now__
- @kc From Kodiak Corp., where she works
--- @p
# She buys at $10, and __@b1 sells at $80__
table 1,000 shares of Kodiak Corp. | A share
- @p1 She pays | ((@p2 $10))
- @b Worth when she buys | ((@b2=black $50))
- @s Worth when she sells | ((@s2 $80))
text @ask She makes __@ask2 $70,000__
--- @two
# Kodiak Corp. can choose between __@tw2 two kinds__
[left 38]
image signpost 1:1 w=440
[right]
list
- (v@s1) @s1 The same shares
- (v@d1) @d1 The same dates
- (v@f1) @f1 The same profit
- (!@tx) @tx Is it __@tx2=yellow the same tax__?
```

[kc] Dana works for Kodiak Corp., and it's about to give her [so] stock options. [rt] That's the right to buy shares later, [pr] at [pr2] a price that's set now. [p] [p1] She'll pay [p2] $10 a share, for 1,000 shares. [b] On the day that she buys, they'll be worth [b2] $50, [s] and on the day that she [b1] sells, [s2] $80. [ask] So she makes [ask2] $70,000. [two] But there are [tw2] two kinds of options, and Kodiak could give her either one. [s1] Same shares, [d1] same dates, [f1] same profit. [tx] Is it [tx2] the same tax? [title] It isn't. In this video, we'll send those shares down [nqso iso] both paths and see [tax] what each one costs her. And you'll see how [clocks early] selling too soon can ruin the better one.

## Three dates (dates)

```screen
# Every option has __@ti1 three dates__
svg h=600
<g data-at="g"><picture name="option-rules-at-grant" x="230" y="280" width="290" height="270" /></g>
<g data-at="e"><picture name="rita" x="790" y="280" width="290" height="270" /></g>
<g data-at="s"><picture name="quick-sale" x="1350" y="280" width="290" height="270" /></g>
<trail y="336" stops="g 230, e 790, s 1350" />
<g data-at="g"><text x="230" y="412" text-anchor="middle" font-weight="500" hl="g1*">Grant</text><text class="sm" x="230" y="464" text-anchor="middle" hl="g2">April 1, 2025</text></g><text data-at="g3" class="sm ax" x="230" y="514" text-anchor="middle" hl="g3">Her price is $10</text>
<g data-at="e"><text x="790" y="412" text-anchor="middle" font-weight="500" hl="e1*">Exercise</text><text class="sm" x="790" y="464" text-anchor="middle">October 1, 2026</text></g><text data-at="e3" class="sm ax" x="790" y="514" text-anchor="middle" hl="e3">A share is worth $50</text>
<g data-at="s"><text x="1350" y="412" text-anchor="middle" font-weight="500" hl="s1*">Sale</text><text class="sm" x="1350" y="464" text-anchor="middle">December 1, 2027</text></g><text data-at="s1" class="sm ax" x="1350" y="514" text-anchor="middle">A share is worth $80</text>
--- @pro
# Her profit comes in __@ti2 two parts__
stack max=70 What Dana makes: $70,000
- @bar green 40 __@bar2 $40,000__ ;; $10 to $50
- @later gray 30 __@lat2 $30,000__ ;; $50 to $80
list plain
- @bar1 The first $40 a share: __@barg* the bargain element__
- @later1 The last $30 a share: what it gains __@own while she owns it__
--- @when
# For each part, __@ti3 ask two questions__
cards h=270
- @wh ![calendar] __@wh2 When__ is it taxed?
- @as ![w2] __@as2 As what?__ ;; Like wages, or as a capital gain
```

Every option has [ti1] three dates. [g] The first is [g1] the grant. On [g2] April 1, 2025, Kodiak gives Dana the options. The stock is at [g3] $10 that day, so that's her price. [e] On October 1, 2026, she [e1] exercises them. That means she uses them. She pays $10, and gets a share that's [e3] worth $50. [s] And on December 1, 2027, she [s1] sells. [pro] Now look at the profit. It comes in [ti2] two parts. [bar1] She was already $40 a share ahead on the day that she bought. [bar] That's [bar2] $40,000, and it's called [barg] the bargain element. [later1] Then the stock kept going up [own] while she owned it, [later] and that's the other [lat2] $30,000. [when] For each part, you'll [ti3] ask two questions. [wh] [wh2] When is it taxed? [as] And is it taxed [as2] like wages, or as a capital gain?

## The simple path (nqso)

```screen
# __@ti1* NQSO__: a nonqualified stock option
svg h=560
<trail y="200" stops="n1 230, n2 790" />
<g data-at="n1"><icon name="mail" x="230" y="116" size="72" /><text x="230" y="278" text-anchor="middle" font-weight="500">Grant</text><text class="sm ax" x="230" y="326" text-anchor="middle">April 2025</text></g>
<g data-at="n2"><icon name="hand-coins" x="790" y="116" size="72" /><text x="790" y="278" text-anchor="middle" font-weight="500">Exercise</text><text class="sm ax" x="790" y="326" text-anchor="middle">October 2026</text></g>
<g><icon name="banknote" x="1350" y="116" size="72" /><text x="1350" y="278" text-anchor="middle" font-weight="500">Sale</text><text class="sm ax" x="1350" y="326" text-anchor="middle">December 2027</text></g>
<g data-at="no"><text x="230" y="420" text-anchor="middle" hl="no">No tax</text></g><text data-at="why" class="sm ax" x="230" y="472" text-anchor="middle">Nobody knows<tspan x="230" dy="42">what it is worth yet</tspan></text>
<g data-at="w"><text x="790" y="420" text-anchor="middle" hl="w2*">$40,000 of wages</text></g><text data-at="fica" class="sm ax" x="790" y="472" text-anchor="middle">Income tax<tspan x="790" dy="42">and payroll tax</tspan></text>
--- @soon
# The tax comes __@ti2=yellow before she sells anything__
[left 38]
image pay-stubs 1:1 w=440
[right]
table When she exercises, in 2026 |
- @cash Shares that she sells | __@cash2 None__
- @owe Dana: wages | __@owe2 $40,000__
- @kod Kodiak Corp.: a deduction | __@kod2* $40,000__
--- @basis
# Her basis is __@ti3* $50 a share__, not $10
[left 36]
image rita 1:1 w=440
[right]
stack max=50 One share: __@bt $50__
- @b10 gray 10 __@b10b $10__ ;; Paid
- @b40 green 40 __@b40b $40__ ;; Taxed as wages
text @trap Use $10, and you tax __@trap2=yellow the same $40 twice__
--- @n3
# At the sale, __@ti4 only the last $30__ is left to tax
timeline 0..32 pad=150 w=420
- 0 April 1, 2025 ;; Grant
- 18 October 1, 2026 ;; Exercise, at $50
- @n3+0.3 32 December 1, 2027 ;; Sale, at __@n80 $80__
- @lg span green 18..32 __@lg2 14 months__
eq @lt $80 - $50 = | @lt __@lt2 $30__ a share, | @tot or __@tot2 **$30,000**__
text @lon It is __@lon2* long-term__: count __@lon3 from the exercise__, and not from the grant
```

Start with the simple one. It's called a nonqualified stock option, or [ti1] {NQSO|N Q S O}. [n1] At the grant, [no] nothing happens. [why] You usually can't tell what an option like this is worth yet, so there's nothing to tax. [n2] Then she exercises, [w] and the whole bargain element is [w2] wages. That's $40,000, with [fica] income tax and payroll tax, just like her paycheck. [soon] And think about when that is. [cash] She [cash2] hasn't sold a single share, [owe] and [owe2] she [ti2] already owes tax. [kod] Kodiak gets something, too. It deducts [kod2] the same $40,000. [basis] Next, her basis. [b10] She only paid [b10b] $10 a share. [b40] But she's been taxed on the other [b40b] $40, so her [bt] basis is [ti3] $50. [trap] If you use $10 here, you'll tax [trap2] the same $40 twice. [n3] So when she sells at [n80] $80, [lt] the [ti4] gain is [lt2] $30 a share, [tot] or [tot2] $30,000. [lon] It's [lon2] long-term, because she's had the shares for [lg] [lg2] 14 months. Count [lon3] from the exercise, not from the grant.

## The better path (iso)

```screen
# __@ti1* ISO__: an incentive stock option
table | Grant | Exercise | Sale
- NQSO | No tax | $40,000 of wages | $30,000 of gain
- @i0 ISO | @i1 __@i1b No tax__ | @i2 __@i2b* No tax__ | @ws __@ws2* All of it is taxed here__
text @nw When she exercises: __@nw1 no wages__, and __@nw2 no regular income tax__
--- @ib
# Her basis is __@ti2 just the $10__ that she paid
[left 36]
image quick-sale 1:1 w=430
[right]
eq @i3 $80 - $10 = | @i3 __@i3b $70__ a share
stack max=70 Her gain, on 1,000 shares
- @mn green 70 __@mn2* $70,000__ ;; All of it is long-term
--- @mark
# The wages __@ti3 turn into capital gain__
stack max=70 NQSO
- dark 40 __@mk1 $40,000__ ;; Wages
- gray 30 $30,000 ;; Long-term gain
stack max=70 ISO
- @mk2 green 40 __@mk3 $40,000__ ;; Long-term gain
- @mk2 gray 30 $30,000 ;; Long-term gain
--- @amt
# One catch: __@ti4=yellow* the alternative minimum tax__
[left 38]
image two-scales-higher-wins 1:1 w=450
[right]
big @am1 The AMT does count __@am2 the $40,000__
list plain
- @am3 In __@am4 the year that she buys__
- @am5 It is __@am6 a second way__ to figure her tax
- @am7 She could __@am8=yellow owe more__ because of it
```

[i0] The second kind is an incentive stock option, or [ti1] {ISO|I S O}. Same shares, same three dates. [i1] At the grant, [i1b] nothing. [i2] And when she exercises, [i2b] nothing again. [nw] [nw1] No wages, and [nw2] no regular income tax. [ws] Everything waits for [ws2] the sale. [ib] Her basis is [ti2] just the $10 that she paid, because nothing's been taxed yet. [i3] So the gain is [i3b] $70 a share, [mn] and all [mn2] $70,000 of it is long-term. [mark] The $40,000 that was [mk1] wages on the first path is [mk2] [mk3] capital gain on this one. [ti3] That's what makes an {ISO|I S O} worth having. [amt] But there's one catch, and it comes at exercise. [ti4] The alternative minimum tax [am1] does count [am2] the $40,000, [am3] in [am4] the year that she buys. [am5] It's [am6] a second way to figure her tax, [am7] and she could [am8] owe more because of it. We'll work that out two videos from now.

## What each path costs (tax)

```screen
# The NQSO costs her __@ti1 $14,100__
table NQSO | Income | Rate | Tax
- @n1 Wages, for 2026 | $40,000 | __@r24 24%__ | __@n1b $9,600__
- @n2 Long-term gain, for 2027 | 30,000 | __@r15 15%__ | __@n2b 4,500__
- (total) @n3 In all | $70,000 | | ((@n3b $14,100))
--- @i1
# The ISO costs her __@ti2 $10,500__
stack max=14100 NQSO: $14,100
- gray 14100 $14,100 ;; 24% of the wages, and 15% of the gain
stack max=14100 ISO: $10,500
- @ic green 10500 __@ic2 $10,500__ ;; 15% of the whole $70,000
- @save (hatch) 3600 __@save2 $3,600__ ;; Saved
text @wait And __@wait2 nothing to pay until the sale__, unless she owes AMT
small @pay Before payroll tax, which the NQSO's wages also bear
--- @why
# Why doesn't __@ti3 every company__ do it this way?
[left 38]
image office 1:1 w=430
[right]
table What Kodiak Corp. deducts |
- @kn With an NQSO | __@kn2 $40,000__
- @ded With an ISO | __@ded2=yellow* Nothing__
```

Now put a tax on each path. Say that Dana's wages are taxed at [r24] 24%, and her long-term gains at [r15] 15%. [n1] With the {NQSO|N Q S O}, the $40,000 of wages costs her [n1b] $9,600, and she owes it for 2026. [n2] A year later, the $30,000 gain costs her [n2b] $4,500. [n3] That's [n3b] [ti1] $14,100 altogether. [i1] With the {ISO|I S O}, it's [ic] 15% of the whole $70,000, and that's [ic2] [ti2] $10,500. [save] So she saves [save2] $3,600. [wait] And unless the alternative minimum tax gets in the way, she [wait2] doesn't pay anything until she has the money from the sale. [pay] And that's before payroll tax on the wages. [why] So why doesn't [ti3] every company do it this way? Look at it from Kodiak's side. [kn] It had a [kn2] $40,000 deduction on the first path, [ded] and it has [ded2] none on this one.

## Two clocks (clocks)

```screen
# She __@ti1=yellow can't sell too soon__: __@ti2 two clocks__ are running
timeline 0..38 pad=60 w=460
- @g 0 April 1, 2025 ;; __@g1 Grant__
- @e 18 October 1, 2026 ;; __@e1 Exercise__
- @one span gray row=2 0..24 __@one2* More than 2 years__ after the grant
- @two span gray 18..30 __@two2* More than 1 year__
- @oc2 span green 30..38 __@oc2 Safe to sell__
- @ap 24 April 1, 2027
- @oc 30 October 1, 2027
--- @o
# She has to pass both, so __@o2* the later date__ counts
[left 30]
image weigh-dates 1:1 w=400
[right]
table | She sells after | December 1, 2027
- 2 years from the grant | April 1, 2027 | @k1 Yes
- 1 year from the exercise | __@safe October 1, 2027__ | @k1 __@safe2 Yes__
```

That better result comes with a condition. Dana [ti1] can't sell too soon. And there are two tests, so think of [ti2] two clocks. [g] The first one starts at [g1] the grant. [one] She has to sell [one2] more than 2 years after that, so after [ap] April 1, 2027. [e] The second one starts when she [e1] exercises. [two] She has to sell [two2] more than 1 year after that, so after [oc] October 1, [oc2] 2027. [o] She has to pass both, so [o2] the later date is the one that counts. [safe] Any time after October 1, she's fine. [k1] She sold in [safe2] December, so everything was long-term.

## Too soon (early)

```screen
# What if she sells on __@ti1 June 1, 2027__, __@s80 at $80__?
[left 38]
image quick-sale 1:1 w=450
[right]
list
- (v@cl) @gr More than 2 years after the grant
- (x@h2) @held More than 1 year after the exercise
table How long she held the shares |
- @h1 Sold in December | __@h1b 14 months__
- @h2 Sold in June | __@h2b=yellow 8 months__
text @dq __@dq2* A disqualifying disposition__: she sold too soon
--- @r1
# The wait was __@ti2 worth $6,300__
table | Sold in December | Sold in June
- @r1+0.3 __@bg The $40,000 // bargain element__ | @a1 __@a1b Long-term gain__ | @b1 __@b1b=yellow* Ordinary income__
- @r2 __@lg The $30,000 // later gain__ | @a2 __@a2b Capital gain__, // long-term | @b2 Capital gain, // __@b2b=yellow short-term__
- @rt The rate | @rt 15% | @rt __@rt2=yellow 24%__
- (total) @t Tax | @t2 ((@t2b=black $10,500)) | @t1 ((@t1b $16,800))
--- @fall
# What if the stock __@ti3 drops to $30__ by June?
[left 32]
image share-drop 1:1 w=400
[right]
stack max=40 The bargain element
- @q40 gray 40 __@q40b=black $40,000__
stack max=40 What she really makes
- @real! green 20 __@real2 $20,000__ ;; $30 - $10, a share
- @gone! (hatch) 20 Gone before she sold
text @cap! __@cap2* $20,000__ of ordinary income, and __@nc2 no gain__
--- @same
# What if she sells __@ti4 in the same year__ that she buys?
timeline 0..12 pad=60 w=480
- @ox 2 October 1, 2026 ;; Exercise
- @dx 7 December 2026 ;; __@dx2 Sale__
- year gray 0..8 2026
- year gray 8..12 2027
list
- (!@oi) @oi She still has __@oi2 ordinary income__
- (v@na) @na But there is __@na2* nothing for the AMT to count__
- (v@yr) @yr Both dates are __@yr2 in one year__
--- @kd
# Kodiak Corp. __@ti5 gets its deduction back__
[left 38]
image office 1:1 w=430
[right]
table She sells in June, at $80 |
- @kd3 Dana: ordinary income | __@kd4 $40,000__
- @kd5 Kodiak Corp.: a deduction | __@kd6* $40,000__
```

But say that she can't wait, and she sells on [ti1] June 1, 2027, at the same [s80] $80. [gr] The grant was more than 2 years ago, [cl] so that clock is fine. [held] But look at the other one. [h1] In December, she'd had the shares for [h1b] 14 months. [h2] In June, it's [h2b] only eight. [dq] That's called [dq2] a disqualifying disposition. It only means that she sold too soon. [r1] So what happens to [bg] the bargain element? [a1] It was [a1b] long-term gain, [b1] and now it's [b1b] ordinary income, for the year of the sale. [r2] [lg] The rest [a2] is still [a2b] a capital gain, [b2] but [b2b] a short-term one, since she held the shares for a year or less. [rt] So all $70,000 is taxed at [rt2] 24%, [t] [t1] and that's [t1b] $16,800. [t2] She'd have paid [t2b] $10,500 if she'd waited [ti2] a few more months. [fall] Now change one thing. She still sells in June, but the stock has [ti3] dropped to $30. [q40] How much is ordinary income? Is it still [q40b] $40,000? [pause 1.5] No. [real] She paid $10 and she got $30, so she really made only [real2] $20 a share. [gone] The rest was gone before she sold. [cap] Her ordinary income can't be more than her gain, so it's [cap2] $20,000, and there's [nc2] no capital gain at all. [pause 0.8] [same] Next, what if she buys and sells [ti4] in the same year? [ox] Say that she exercises in October 2026, [dx] and [dx2] sells that December. [oi] She still sold too soon, so she still has [oi2] ordinary income. [na] But now there's [na2] nothing for the alternative minimum tax to count, [yr] because everything happened [yr2] in one year. [kd] There's one more side to this. When Dana [kd3] sells too soon, [ti5] Kodiak gets its deduction back. If she reports [kd4] $40,000 of ordinary income, [kd5] the company deducts [kd6] the same $40,000.

## Don't trust the label (label)

```screen
# Called an ISO, and __@ti1=yellow taxed as an NQSO__
[left 38]
image left-but-still-has-keys 1:1 w=450
[right]
big @fa Two facts to check
text @leave 1. Does she __@leave2 still work there__?
list plain
- @three If she leaves, she has __@three2* 3 months__ to exercise
- @dis If she left with a disability, __@dis2 a year__
text @many 2. How many __@many2 opened up in one year__?
--- @lim
# There is __@ti2* a limit of $100,000 a year__
[left 36]
image calendar 1:1 w=420
[right]
big @l1 In any one year
text @l2 No more than that __@l2b can open up as ISOs__
--- @s0
# Dana's 12,000 options __@s1 all open up in one year__
stack max=120 12,000 shares __@s0a at $10__: __@s0b $120,000__
- @iso green 100 __@iso2 $100,000__ ;; 10,000 shares: ISOs
- @over gray 20 __@over2 $20,000__ ;; 2,000 shares: NQSOs
text @trap Use __@trap2* the $10 at the grant__, and __@trap3=yellow not the $50__ at the exercise
--- @all
# What if she exercises __@ti3 all 12,000__, at $50?
table The bargain element is $40 a share | |
- @al1 2,000 NQSOs | __@al2 $80,000__ | @al3 __@al4* Wages__
- @al5 10,000 ISOs | __@al6 $400,000__ | @al7 __@al8* Only the AMT counts it__
--- @plan
# An ISO's other rules are settled __@ti4 on the day of the grant__
[left 36]
image option-rules-at-grant 1:1 w=450
[right]
list
- @pl1 __@pl1b Shareholders approve__ the plan
- @pl2 The price is __@pl2b* at least the stock's value__
- @pl3 The option ends __@pl3b within 10 years__
- @pl4 She __@pl4b can't pass it on__, except at death
```

An option can be called an {ISO|I S O}, and still be [ti1] taxed as an {NQSO|N Q S O}. [fa] On a return, there are two facts to check. [leave] First, does she [leave2] still work there? [three] If Dana leaves Kodiak, she has [three2] 3 months to exercise. After that, she's on the other path. [dis] If she left because of a disability, she gets [dis2] a year. [many] Second, how many of them [many2] opened up at once? [lim] [l1] In any one year, only [ti2] $100,000 of stock can become [l2] [l2b] available to buy as {ISOs|I S O's}. [s0] Say that Dana had options on 12,000 shares instead, and [s1] all of them open up in the same year. [s0a] At $10, that's [s0b] $120,000 of stock. [iso] The first [iso2] 10,000 shares are {ISOs|I S O's}, [over] and the last [over2] 2,000 are {NQSOs|N Q S O's}. And here's the trap. [trap] You use [trap2] the $10 that the stock was worth at the grant, [trap3] not the $50 that it's worth when she exercises. [pause 0.8] [all] So what if she exercises [ti3] all 12,000, when the stock is at $50? She's $40 ahead on each one. [al1] On the 2,000, that's [al2] $80,000, [al3] and it's [al4] wages. [al5] On the other 10,000, it's [al6] $400,000, [al7] and [al8] only the alternative minimum tax counts it. [plan] An {ISO|I S O} has other rules, too, and they're settled [ti4] on the day of the grant. [pl1] The shareholders have to [pl1b] approve the plan. [pl2] The price has to be [pl2b] at least what the stock is worth that day. [pl3] The option has to end [pl3b] within 10 years. [pl4] And Dana [pl4b] can't pass it on to anybody else, except when she dies.

## The whole thing (recap)

```screen
# Ask __@ti1 when__, and ask __@ti2 as what__
table | NQSO | ISO
- @r1 At the grant | __@a1 Nothing__ | Nothing
- @r2 At exercise | @a2 __@a2b* Wages__ | @b2 __@b2b* Only the AMT counts it__
- @r3 Her basis | @a3 __@a3b Value at exercise__ | @b3 __@b3b The price she paid__
- @r4 At the sale | @a4 Capital gain __@a4b on the rest__ | @b4 Capital gain __@b4b on all of it__
text @two For an ISO: more than __@y2* 2 years after the grant__, // and more than __@y1* 1 year after she exercises__
```

Here are [ti1] the two [ti2] paths together. [r1] At the grant, [a1] nothing happens on either one. [r2] At exercise, [a2] an {NQSO|N Q S O} gives her [a2b] wages, [b2] and an {ISO|I S O} gives her [b2b] only an adjustment for the alternative minimum tax. [r3] So the basis is different, too. [a3] It's [a3b] the value at exercise on the first path, [b3] and just [b3b] the price she paid on the second. [r4] At the sale, [a4] the first path has capital gain [a4b] on the rest, [b4] and the second has it [b4b] on everything. [two] But only if she waits more than [y2] 2 years after the grant, and more than [y1] 1 year after she exercises.

## Where to go next (outro)

[links] So for Dana, the {ISO|I S O} is the better path, as long as she can wait. [next] In the next video, Kodiak skips the options and just gives her the stock, and she has 30 days to make a bet on it.
