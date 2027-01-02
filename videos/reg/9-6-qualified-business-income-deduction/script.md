---
number: 9.6
title: The qualified business // income deduction
subtitle: The same profit, in three zones of income
bear: pie
voice: Wren
spoken: shine
links: Adjustments and Deductions: the chapter, practice questions, and a simulation
---

## 20% of the profit (hook)

```screen
# A deduction for people who __@ti1 own a business__
[left 40]
image kayak-shop 1:1 w=520
[right]
big @a Up to ((@a1 20%)) of the profit
list plain
- @b QBI is __@b1* qualified business income__
- @c You do not __@c1b spend anything__ to get it
--- @six
# About __@ti2 one return in six__ takes it
svg h=250
<many picture="tax-return" count="6" across="6" x="60" y="10" size="180" step="235" gone="5" data-at="six" />
table @x1 For 2023 |
- @x1 Returns with the deduction | ((@x1b 26.6 million))
- @x2 Deducted in all | ((@x2b $215 billion))
small IRS, Publication 4801, tax year 2023, estimates
--- @who
# Who is it for? __@ti3 The owners__
cards h=200
- @w1 ![shopkeeper] A sole // proprietor ;; __@w1b Yes__
- @w2 ![partners] A partner ;; __@w2b Yes__
- @w4 ![shareholders] An owner of an // S corporation ;; __@w4b Yes__
- @w3 ![uniform] An employee ;; __@w3b=yellow No__
```

If you own a business, you may get a deduction just for [ti1] making a profit. [a] It can be as much as [a1] 20% of it. [b] It's called the QBI deduction, for [b1] qualified business income, [c] and you don't have to [c1b] spend anything to get it. [six] About [ti2] one return in six takes it. [x1] For 2023, that was about [x1b] 26.6 million returns, [x2] and together, they deducted about [x2b] $215 billion. [who] It's for [ti3] owners who pay the tax on their own returns. [w1] That's [w1b] sole proprietors, [w2] and also [w2b] partners, [w4] and [w4b] the owners of S corporations. [w3] An employee [w3b] doesn't get it for wages. [title] In this video, we'll see [qbi] which income counts, [cap] and the limit that applies to everybody. Then two people have the same profit, [zones] but as their incomes rise, they end up far apart. We'll look at [wages] the limit on wages and property, [serv] and the businesses that lose it all, [mid] and work out the middle. Then come [more] two smaller rules.

## Which income counts? (qbi)

```screen
# Isla makes kayaks, and her __@ti1 QBI is $120,000__
buckets h=200
- @a1 ![kayak-shop] Counts
  - @a2 __@a2b* The net profit__ of a business // in the United States
- @b1 ![coins] Stays out
  - @b2 __@b2b Wages__
  - @b3 A partner's __@b3b guaranteed payments__
  - @b4 __@b4b Gains, dividends, and interest__
  - @b5 __@b5b Tips__ with their own deduction
--- @sc
# What if it were __@ti2 an S corporation__?
table For 2026 | | QBI?
- @s1 A salary for her work | $70,000 | __@s1b=yellow No__
- @s2 Her share of the profit | $50,000 | __@s2b* Yes__
- @s3 The cash she takes out | $30,000 | __@s3b=yellow No__
text @s4 The share counts, __@s4b even if the cash stays inside__
--- @ls
# A loss __@ti3* waits for the next year__
bridge h=400 $
- @l1 (start) QBI for 2026 | 120000
- @l2 A loss from 2025 | ((@l2b=black -30000))
- @l3 (total) green What is left | ((@l3b 90000))
text @l4 20% of it is __@l4b $18,000__
```

This is Isla. She makes kayaks, she isn't married, and [ti1] her QBI is $120,000. [a1] [a2] It starts with [a2b] the net profit of a business in the United States. [b1] Some things stay out. [b2] [b2b] Wages do, [b3] and so do a partner's [b3b] guaranteed payments. [b4] What investments pay stays out, too, such as [b4b] capital gains, dividends, and interest. [b5] And so do [b5b] tips, if you take the separate deduction for them. [sc] So what if her business were [ti2] an S corporation? [s1] It has to pay her a fair salary for her work, say $70,000, and [s1b] that isn't QBI. [s2] The $50,000 of profit that's left is her share, and [s2b] that is. [s3] She takes out $30,000 of cash, but [s3b] that doesn't matter. [s4] Her share counts [s4b] even if the company keeps the cash. [ls] What about a loss? If the business loses money, there's no deduction, and the loss [ti3] waits for the next year. [l1] Isla's QBI for 2026 is $120,000. [l2] What if she'd lost [l2b] $30,000 in 2025? [l3] Then only [l3b] $90,000 would be left, [l4] and 20% of that is [l4b] $18,000.

## The limit for everybody (cap)

```screen
# Take __@ti1* the smaller of two numbers__
columns h=360 $ bare lines=2
- @c1 gray 20% of her QBI // __@c1b $24,000__ | 24000
- @c2 green 20% of her other number // __@c2b $19,000__ | 19000
--- @how
# Where does __@ti2 the $19,000__ come from?
table Isla's 2026 return |
- @d1 Taxable income before this deduction | $110,000
- @d2 Less her long-term gain | __@d2b=yellow (15,000)__
- (total) @d3 What is left | __@d3b=black $95,000__
- (total) @d4 20% of it | ((@d4b $19,000))
--- @job
# What if the $15,000 were __@ti4 not a gain__?
table The $15,000 is | A long-term gain | Pay from a job
- @g1 Taxable income | $110,000 | $110,000
- @g2 Less the gain | (15,000) | __@g2b 0__
- (total) @g3 What is left | $95,000 | $110,000
- (total) @g4 20% of it | $19,000 | ((@g4b $22,000))
--- @form
# It comes off __@ti3 after AGI__
[left 34]
image tax-return 1:1 w=420
[right]
doc Isla's tax return ;; 2026
- @e1 Adjusted gross income | $126,100
- @e2 Standard deduction | (16,100)
- @e3 (hl@e3b) QBI deduction | (19,000)
- @e4 (total) Taxable income | $91,000
```

[c1] So is Isla's deduction just 20% of her QBI, [c1b] $24,000? Not always. There's a second number, and she gets [ti1] the smaller one. [c2] Hers is [c2b] $19,000, so that's her deduction. [how] Where does [ti2] that number come from? [d1] Take her taxable income before this deduction, $110,000. [d2] Then take out [d2b] her long-term gain, because that already gets a lower rate. [d3] That leaves [d3b] $95,000, [d4] and 20% of it is [d4b] $19,000. [job] What if that $15,000 were [ti4] pay from a weekend job? [g1] Her taxable income is the same, [g2] but there's [g2b] no gain to take out. [g3] So it's 20% of $110,000, [g4] and she'd deduct [g4b] $22,000. [form] Now see where it goes on her return. [e1] It doesn't lower [ti3] her AGI. [e2] It comes off after the standard deduction, and it would come off after itemized deductions, too. [e3] So she can take [e3b] the QBI deduction whether she itemizes or not, [e4] and her taxable income is $91,000.

## Three zones of income (zones)

```screen
# Now meet Jonas, with __@ti1* the same business numbers__
[left 40]
image doctor 1:1 w=500 | @jo Jonas
[right]
table | Isla | Jonas
- @j1 What they do | Kayaks | __@j1b Medicine__
- @j2 QBI | $120,000 | $120,000
- @j3 Wages they pay | 30,000 | 30,000
- @j4 Property, at cost | 200,000 | 200,000
--- @lo
# Below the range, __@ti4 they get the same__
chart h=460 x=140..340 y=0..30000:10000 $ xt="170 Below, 239.25 In the range, 310 Above"
- @z1 vline gray 201.75 ;; $201,750
- @z3 line green 140,24000 201.75,24000 dur=1.2
- @z3b (ring@z3b) dot green 170,24000 at=163,18500 ;; $24,000
text @z6 Here, what they do and what they pay in wages __@z6b* do not matter__
small For 2026, single.
--- @ch
# Above it, __@ti2 what they do__ matters
chart h=500 x=140..340 y=0..30000:10000 $ xt="170 Below, 239.25 In the range, 310 Above"
- @ch vline gray 201.75 ;; $201,750
- @z2 vline gray 276.75 ;; $276,750
- @ch line dark 140,24000 201.75,24000 dur=0.4
- @z4 line green 201.75,24000 276.75,15000 340,15000 at=292,19500 dur=1.8 ;; Isla
- @z5 line gray 201.75,24000 216.75,17760 231.75,12240 246.75,7440 261.75,3360 276.75,0 340,0 at=292,5000 dur=1.8 ;; Jonas
--- @jt
# On a joint return, __@ti3* both numbers double__
table Taxable income | Single | Joint
- @t1 For 2026, they start above | $201,750 | __@t1b $403,500__
- @t2 The range | 75,000 | __@t2b 150,000__
- @t3 They apply in full above | $276,750 | __@t3b $553,500__
- @t5 For 2027, they start above | __@t5a $208,300__ | __@t5b* $416,600__
--- @jc
# So this couple is only __@t4b* half of the way__
stack @t4 max=150000 A couple with taxable income of $478,500
- @t4a green 75000 __@t4a+0.3 $75,000__ ;; Over $403,500
- @t4c (hatch) 75000 __@t4c+0.3 $75,000__ ;; Still to go
```

Here's what makes this topic hard. [jo] This is Jonas, a doctor with an office of his own. [j1] He does [j1b] something else, but [ti1] his numbers are the same. [j2] He has the same QBI, [j3] pays the same wages to his workers, [j4] and has the same amount of property. [lo] Now watch their taxable income, and say that other income takes it to at least $140,000. [z1] In 2026, for a single person, the limits start above $201,750. [z3] Below that, [ti4] both of them get [z3b] $24,000, the full 20%. [z6] What they do [z6b] doesn't matter, and neither do the wages. [ch] But as their income keeps going up, [ti2] what they do starts to matter. [z2] Above $276,750, the limits apply in full. [z4] There, Isla still gets a part of her deduction, [z5] and Jonas gets nothing. Between the two lines, it changes a little at a time. [jt] For a married couple who file together, [ti3] both numbers double. [t1] The limits start above [t1b] $403,500, [t2] the range is [t2b] $150,000 wide, [t3] and it ends at [t3b] $553,500. [t5] And for 2027, they start a little higher, [t5a] above $208,300 for a single person, and [t5b] $416,600 for a couple. [jc] Here's what that does. [t4] Say a couple has taxable income of $478,500 in 2026. [t4a] They're $75,000 over the line, and for a single person, that's the end of the range. [t4c] But they have another $75,000 to go, so they're only [t4b] half of the way.

## Wages and property (wages)

```screen
# Above the range, the rule asks __@ti1 two questions__
cards h=240
- @v1 ![kayak-team] Does the business // __@v1b* pay workers__?
- @v2 ![kayak-mold] Does it // __@v2b* own property__?
--- @tl
# There are two limits, and she uses __@ti4* the larger one__
table Isla, above the range |
- @a1 50% of $30,000 of wages | ((@a1b $15,000))
- @a2 25% of the wages | $7,500
- @a3 2.5% of $200,000 of property | 5,000
- (total) @a4 Together | __@a4b=black $12,500__
text @a5 So she deducts at most __@a5b* $15,000__, and not $24,000
--- @bd
# What if she bought __@ti2 a bigger workshop__?
columns h=340 $ bare lines=2
- @b1 gray Property of $200,000 // __@b1b $15,000__ | 15000
- @b2 green Property of $600,000 // __@b2b $22,500__ | 22500
text @b3 25% of the wages, plus 2.5% of the property: // $7,500 + $15,000 = __@b3b $22,500__
--- @ub
# Property counts at __@ti3* what it cost__
[left 38]
image warehouse 1:1 w=460
[right]
list plain
- @u1 Called __@u1b UBIA__: unadjusted basis // immediately after acquisition
- @u2 Depreciation __@u2b does not lower it__
- @u3 With no workers and no property, // the limit is __@u3b=yellow $0__
```

Start above the range, with Isla. For a business like hers, the rule asks [ti1] two questions. [v1] Does it [v1b] pay workers? [v2] And does it [v2b] own property? [tl] So she has two limits. [a1] The first is 50% of the W-2 wages, which is [a1b] $15,000. [a2] The second is 25% of the wages, [a3] plus 2.5% of what the property cost. [a4] Together, that's [a4b] $12,500. She uses [ti4] the larger one. [a5] So the most that she can deduct is [a5b] $15,000, and not $24,000. [bd] Now change one fact. What if she'd bought [ti2] a bigger workshop, and had $600,000 of property? [b1] Before, her limit was [b1b] $15,000. [b2] But now the second one is larger, [b2b] $22,500. [b3] That's $7,500 for the wages, and $15,000 for the property, so [b3b] $22,500 is the most she can deduct. [ub] For this rule, property counts at [ti3] what it cost. [u1] The exam calls it [u1b] {UBIA|U B I A}, [u2] and depreciation [u2b] doesn't lower it. [u3] And if a business has no workers and no property, the limit is [u3b] zero.

## A business of skill (serv)

```screen
# What Jonas does is __@ti1* on a list__
text @sb SSTB: __@sb1* specified service trade or business__
cards h=150
- @s1 ![doctor] Health
- @s2 ![lawyer] Law
- @s3 ![preparer] Accounting
- @s4 ![musician] Performing arts
- @s5 ![race-winner] Athletics
- @s6 ![client-visit] Consulting
--- @tw
# The list has __@ti2 a little more__ on it
cards h=220
- @s7 ![insurance] Actuarial work
- @s8 ![share-price] Brokerage, finance, // and investing
- @s9 ![signing] A main asset of // __@s9b* reputation or skill__
--- @ns
# But these two are __@ti3* not on the list__
cards h=230
- @n1 ![windmills] Engineering ;; __@n1b Not a service business here__
- @n2 ![model-tower] Architecture ;; __@n2b Not a service business here__
--- @hi
# What if Jonas __@ti4 hires more people__?
table Jonas, above the range | Now | With more people
- @h1 Wages he pays | $30,000 | $300,000
- @h2 Half of the wages | $15,000 | __@h2b=black $150,000__
- (total) @h3 His deduction | $0 | __@h3b=yellow $0__
text @h4 Above the range, wages __@h4b* cannot save__ a service business
```

So why does Jonas lose it all? Because what he does is [ti1] on a list. [sb] The exam calls it an SSTB, or [sb1] specified service trade or business. [s1] That means health, [s2] law, [s3] accounting, [s4] performing arts, [s5] athletics, [s6] and consulting. [tw] There's [ti2] a little more. [s7] Actuarial work is on the list, [s8] and so are brokerage, finance, and investing. [s9] It's also a business whose main asset is [s9b] the reputation or skill of its people, such as somebody who's paid to endorse products. [ns] The exam likes two that are [ti3] not on the list. [n1] One is [n1b] engineering, [n2] and the other is [n2b] architecture. They're treated like Isla's business. [hi] What if Jonas [ti4] hires more people, [h1] and pays $300,000 of wages? [h2] For Isla, that would be a limit of [h2b] $150,000. [h3] For him, the deduction is still [h3b] zero. [h4] Above the range, wages [h4b] can't save a service business.

## In the middle of the range (mid)

```screen
# First, __@ti1 how far into the range__ are they?
stack max=75000 Taxable income of __@f0 $226,750__ for each, before this deduction
- @f1 green 25000 __@f1b $25,000__ ;; Over $201,750
- @f2 (hatch) 50000 __@f2b $50,000__ ;; Still to go
eq @f3 $25,000 ÷ $75,000 | @f4 = ((@f4b one third))
--- @is
# Isla loses __@ti2* one third of the difference__
table Isla makes kayaks |
- @i1 20% of her QBI | $24,000
- @i2 The limit on wages and property | 15,000
- (total) @i3 The difference | __@i3b=black $9,000__
- @i4 One third of it | __@i4b=yellow $3,000__
- (total) @i5 She deducts $24,000 - $3,000 | ((@i5b $21,000))
--- @jn
# Jonas __@ti3* counts only two thirds__ first
table __@kd Jonas is a doctor__ | All of it | __@k0 Two thirds__
- @k1 QBI | $120,000 | __@k1b $80,000__
- @k2 Wages | 30,000 | __@k2b 20,000__
- @k3 Property | 200,000 | 133,333
- @k4 20% of the QBI | | $16,000
- @k5 50% of the wages | | 10,000
--- @jm
# Then he takes __@ti4 the same steps__ as Isla
bridge h=440 min=0 max=16000 $
- @m1 (start) 20% of his QBI | 16000
- @m2 One third of $6,000 | ((@m2b=black -2000))
- @m3 (total) green He deducts | ((@m3b 14000))
text @m4 The last check: 20% of $226,750 is __@m4a $45,350__, so __@m4b nothing changes__
--- @bk
# So __@ti5 the same profit__ gives different answers
chart h=500 x=140..340 y=0..30000:10000 $ xt="170 Below, 239.25 In the range, 310 Above"
- @bk vline gray 201.75 ;; $201,750
- @bk vline gray 276.75 ;; $276,750
- @bk line dark 140,24000 201.75,24000 dur=0.5
- @bk line green 201.75,24000 276.75,15000 340,15000 at=292,19500 dur=0.6 ;; Isla
- @bk line gray 201.75,24000 216.75,17760 231.75,12240 246.75,7440 261.75,3360 276.75,0 340,0 at=292,5000 dur=0.6 ;; Jonas
- @p1 (ring@p1b) dot green 226.75,21000 at=239,25500 ;; $21,000
- @p2 (ring@p2b) dot gray 226.75,14000 at=214,9500 ;; $14,000
```

Now for the middle, where questions like to go. Say that both of them have taxable income of [f0] $226,750, before this deduction. First, ask [ti1] how far into the range they are. [f1] They're [f1b] $25,000 over the line, [f2] with [f2b] $50,000 still to go. [f3] The range is $75,000 wide, [f4] so that's [f4b] one third. [is] For Isla, the limit now does one third of its work. [i1] 20% of her QBI is $24,000, [i2] and her limit is $15,000. [i3] The difference is [i3b] $9,000. [i4] She loses [ti2] one third of that, [i4b] $3,000, [i5] and deducts [i5b] $21,000. [jn] Jonas has one more step, and it comes first. He [ti3] counts only a part of everything. In this range, [kd] a service business drops out a little at a time. He's one third of the way in, so [k0] two thirds is left. [k1] That's [k1b] $80,000 of QBI, [k2] [k2b] $20,000 of wages, [k3] and two thirds of the property. [k4] So 20% of his QBI is $16,000, [k5] and 50% of the wages is $10,000, the larger limit again. [jm] Then he takes [ti4] the same steps as Isla. [m1] Start with $16,000. [m2] The difference is $6,000, and he loses one third of it, [m2b] $2,000. [m3] He deducts [m3b] $14,000. [m4] There's still the last check. 20% of their taxable income is [m4a] $45,350. Even with Isla's gain taken out, [m4b] nothing changes. [bk] Look at them on the chart. [ti5] They have the same profit and the same income. [p1] But Isla gets [p1b] $21,000, [p2] and Jonas gets [p2b] $14,000.

## Two smaller rules (more)

```screen
# At Public Storage, __@ti1 all ordinary dividends__ were this kind
[left 38]
image storage-units 1:1 w=480
[right]
list plain
- @r1 It is a __@r1b real estate investment trust__, // or REIT
- @r2 For 2025, it reported them as // __@r2b "qualified REIT dividends"__
- @r3 The owner of the shares can // __@r3b* deduct 20% of the dividends__
small Public Storage, news release, January 14, 2026, from preliminary results
--- @rt
# REIT dividends skip __@ti2 two of the limits__
table Do the limits apply? | A business | REIT dividends
- @q1 The service list | Yes | __@q1b* No__
- @q2 Wages and property | Yes | __@q2b* No__
- @q3 20% of taxable income | Yes | __@q3b Yes__
--- @jr
# So Jonas gets something, __@ti4 even above the range__
text @y1 From his medical office: __@y1b=yellow $0__
stack max=2000 His REIT dividends: $2,000
- @y2 green 400 __@y2b $400__ ;; Deducted, 20%
- @y2 gray 1600 $1,600 ;; Taxed
--- @mn
# A small business gets __@ti3* at least $400__
columns h=340 $ bare lines=2
- @o1 gray 20% of $1,500 // __@o1b $300__ | 300
- @o2 green The minimum // __@o2b $400__ | 400
text @o3 From 2026, with at least __@o3b $1,000 of QBI__ // from a business that you work in
```

Two smaller rules, and you're done. The first one is for investors. [r1] Public Storage, which rents out storage space, is [r1b] a real estate investment trust, or REIT. [r2] The company said that for 2025, [ti1] all of its ordinary dividends were [r2b] qualified REIT dividends. [r3] So somebody who owns its shares can [r3b] deduct 20% of those dividends, at any income. [rt] That's because these dividends [ti2] skip two of the limits. [q1] The service list [q1b] doesn't matter, [q2] and [q2b] neither do wages. [q3] But together with the business part, they still [q3b] stop at 20% of taxable income, less net capital gain. [jr] So say that Jonas gets $2,000 of them, [ti4] far above the range. [y1] His medical office gives him [y1b] nothing, [y2] but the dividends give him [y2b] $400. [mn] The other rule is new in 2026, and it's for very small businesses. [ti3] It's a minimum of $400. [o1] Say you have $1,500 of QBI. 20% of that is only [o1b] $300, [o2] but you get [o2b] $400. [o3] You need at least [o3b] $1,000 of QBI, from a business that you really work in.

## Six questions, in order (recap)

```screen
# How much can you deduct?
recap
- @r1 :store: Is it QBI? | __@k1* The profit__, not wages or gains
- @r2 :list-checks: Is income below the threshold? | __@k2* 20%__, whatever the business
- @r3 :stethoscope: Is it above the range? | Services: __@k3=yellow* nothing__
- @r4 :hammer: Not a service? | __@k4* Wages and property__ set the limit
- @r5 :ruler: Is it in between? | Take __@k5* the same share__ of the limits
- @r6 :scale: What is the last check? | __@k6* 20% of taxable income__, less gains
```

So here's the order for the exam. [r1] First, is it QBI? That's [k1] the profit, and not wages or gains. [r2] Below the threshold, it's [k2] 20%, whatever the business does. [r3] Above the range, a service business gets [k3] nothing. [r4] Any other business is held to its [k4] wages and property. [r5] In between, find how far in you are, and take [k5] that share of the limits. [r6] And whatever you get, check it against [k6] 20% of taxable income, less net capital gain.

## Where to go next (outro)

[links] Two people can earn the same profit and get very different deductions, so look at what they do, and at how much they earn. [next] In the next video, a partner gets a form called a Schedule K-1, and we'll send each number on it to the right place. [date] Jot down whatever surprised you today.
