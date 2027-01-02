---
number: 13.5
title: Stock basis, in order
subtitle: Income goes in first, and losses come out last
bear: watering-can
voice: Boyd
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## What stock basis is for (hook)

```screen
# Stock basis is __@ti1 a running total__
[left 38]
image ledger 1:1 w=480
[right]
big @own What you put into an S corporation, // and __@own2 left in it__
list plain
- @up It goes __@up2* up__ with income
- @dn It goes __@dn2* down__ with cash taken out, // and with losses
--- @two
# It answers __@ti2 two questions__
cards h=270
- @qc ![cash] __@qc2 Cash paid to you__ ;; How much of it is __@qc3* tax free__?
- @ql ![tax-return] __@ql2 A loss__ ;; How much of it can you __@ql3* deduct__?
--- @gao
# Owners get it __@ti3=yellow wrong__
[left 38]
image worried 1:1 w=480
[right]
big @g1 Tax years __@g1b 2003 and 2004__
text @g3 "calculating and tracking basis // was __@g4=line one of the biggest challenges__ // for shareholders"
small @gao+0.6 What IRS officials and others told the // Government Accountability Office (GAO), December 2009
```

If you own stock in an S corporation, your stock basis is [ti1] a running total. [own] It's what you put into the corporation, and what you [own2] left in it. [up] It goes [up2] up with income, [dn] and it comes [dn2] down with the cash that you take out, and with losses. [two] And it answers [ti2] two questions. [qc] When the corporation [qc2] pays you cash, how much of it is [qc3] tax free? [ql] And when it has [ql2] a loss, how much of your share can you [ql3] deduct? [gao] It sounds easy, but owners [ti3] get it wrong. The Government Accountability Office looked at S corporations for [g1] tax years [g1b] 2003 and 2004. Some shareholders had made mistakes in their basis when they took losses. [g3] And IRS officials and others told it that, quote, "calculating and tracking basis was [g4] one of the biggest challenges for shareholders." [title] So in this video, we'll do it step by step. We'll see [what] what basis is, and [steps] the four steps of every year. We'll take one owner through [year] a good year, and [sell] sell her stock at the end of it. Then we'll have a bad year, [orders] in two different orders, and see [short] what happens when there isn't enough basis, [over] or too much cash.

## Money that has been taxed already (what)

```screen
# Paula owns __@ti1 half of an apple orchard__
[left 38]
image paula 1:1 w=520 | @pa Paula
[right]
big @k Kodiak Corp.
list plain
- @k __@k2 Always__ an S corporation
- @k3 Paula paid __@k4 $25,000__ // for her half of the stock
--- @bar
# Her basis is money that was __@ti2* taxed already__
stack @bar max=40000 Paula's stock basis on January 1, 2026: __@b40 $40,000__
- @b1 gray 25000 __@b1b $25,000__ ;; What she paid
- @b2 green 15000 __@b2b $15,000__ ;; __@b2c Taxed to her__, and left in Kodiak Corp.
list plain
- @b3 So this much cash can come out __@b3b tax free__
- @b4 And it lets her __@b4b deduct__ this much loss
--- @debt
# What about __@ti3 the orchard's bank loan__?
[left 38]
image loan 1:1 w=470
[right]
big @d1 Kodiak Corp. owes a bank $60,000
list plain
- @d2 In a partnership, // __@d2b a partner's share__ would count
- @d3 In Paula's stock basis, // it counts for __@d3b=yellow* nothing__
```

[pa] This is Paula. She owns [ti1] half of an apple orchard, [k] Kodiak Corp. It's [k2] always been an S corporation. [k3] She paid [k4] $25,000 for her half of the stock. [bar] But at the start of 2026, her basis is [b40] $40,000. Why is it more? [b1] There's the [b1b] $25,000. [b2] And over the years, Kodiak earned another [b2b] $15,000 for her that she never took out. An S corporation's income is [b2c] taxed to its owners, even when they don't get the cash. So all of this is money that was [ti2] taxed already. [b3] That's why it can come out [b3b] tax free. [b4] And if Kodiak has a loss, it lets her [b4b] deduct this much of it. [debt] One thing isn't in there: [ti3] the orchard's bank loan. [d1] Kodiak owes a bank $60,000. [d2] If this were a partnership, [d2b] a partner's share of that debt would count. [d3] But a shareholder's stock basis has [d3b] no share of the corporation's debts.

## The four steps, every year (steps)

```screen
# Every year, it goes __@ti1* in this order__
cards h=210
- @s1 ![harvest] 1. Add // __@s1b income__
- @s2 ![cash] 2. Subtract // __@s2b distributions__
- @s3 ![truck-fine] 3. Subtract // __@s3b nondeductible // expenses__
- @s4 ![frost] 4. Subtract // __@s4b losses and // deductions__
--- @first
# Step 1 takes in __@tj every kind of income__
[left 38]
image harvest 1:1 w=500
[right]
list plain
- @j1 __@j1b What the orchard earns__
- @j2 Gains and interest, // __@j2b listed on their own__
- @j3 Even __@j3b* tax-exempt income__
- @j4 And any money that // __@j4b she puts in herself__
--- @third
# Which expenses __@ti2 can nobody deduct__?
[left 38]
image truck-fine 1:1 w=500
[right]
list plain
- @t1 __@t1b* Fines__ and penalties
- @t2 The half of __@t2b* business meals__ // that the tax law does not allow
text @t3 The money is gone, so __@t3b basis goes down__
--- @zero
# Basis stops __@ti3 at zero__
table When there is not enough basis | The rest
- @z1 A __@z1b distribution__ | @z2 __@z2b=yellow* Is taxed__, as a capital gain
- @z3 A __@z3b loss__ | @z4 __@z4b* Has to wait__
```

Every year, her basis goes through four steps, always [ti1] in this order. [s1] First, add [s1b] the income. [s2] Second, subtract [s2b] the distributions. That's the cash that Kodiak pays her as an owner. [s3] Third, subtract [s3b] nondeductible expenses, which are the ones that nobody can deduct. [s4] And last come [s4b] the losses and deductions. [first] Two of these need a closer look. Step one takes in [tj] every kind of income. [j1] There's [j1b] what the orchard earns, [j2] and gains and interest, which are [j2b] listed on their own. [j3] Even [j3b] tax-exempt income goes in. [j4] So does any money that [j4b] she puts in herself. [third] And step three: [ti2] What can nobody deduct? [t1] [t1b] Fines, for one. [t2] And [t2b] business meals: half of the cost isn't allowed. [t3] The money's gone, so her [t3b] basis goes down, even without a deduction. [zero] And at every step, basis stops [ti3] at zero. [z1] When [z1b] a distribution is more than what's left, [z2] the rest [z2b] is taxed, as a capital gain. [z3] When [z3b] a loss is more than what's left, [z4] the rest [z4b] has to wait.

## A good year, step by step (year)

```screen
# 2026 is __@ti1 a good year for apples__
[left 48]
doc Schedule K-1, 2026 ;; Paula's half of Kodiak Corp.
- @k1 Business income | __@k1b $30,000__
- @k2 Gifts to charity | $5,000
- @k3 Tax-exempt interest | $2,000
- @k4 Fines | $2,000
- @k5 Distributions | $35,000
[right]
list plain
- @no These are __@no2=yellow not in order__
- @wh What is her __@wh2 basis__ // at the end of the year?
--- @br
# Now put them __@ti2* in order__
bridge h=410 $
- @a0 (start) Jan 1 | ((@a0b=black 40000))
- @a1 1. Income | ((@a1b +30000))
- @a2 1. Exempt interest | ((@a2b +2000))
- @a3 2. Cash out | ((@a3b -35000))
- @a4 3. Fines | ((@a4b -2000))
- @a5 4. Gifts | ((@a5b -5000))
- @a6! (total) Dec 31 | ((@a6b 30000))
text @a2c After step 1, she has __@a2d $72,000__, so the cash is all covered
--- @sal
# Her __@ti3=yellow salary__ is not in there
[left 38]
image w2 1:1 w=470
[right]
big @w1 $50,000 for running the orchard
list plain
- @w2 It is __@w2b pay for her work__, on a W-2
- @w3 Kodiak Corp. __@w3b already deducted it__, // before the $30,000 of income
```

So let's try it. [ti1] 2026 is a good year for apples. [k1] Paula's K-1 shows [k1b] $30,000 of business income. [k2] Kodiak gave money to charity, [k3] and it earned some interest on a city's bonds, which is tax-exempt. [k4] It paid fines, for a truck that carried too much weight. [k5] And it paid Paula cash. [no] A K-1 [no2] doesn't put these in our order, so we have to. [wh] What's her [wh2] basis at the end? [br] Put them [ti2] in order. [a0] Start with [a0b] $40,000. [a1] Step one, add [a1b] $30,000 of income, [a2] and [a2b] $2,000 of interest. [a2c] That's [a2d] $72,000. [a3] Step two, take out [a3b] $35,000 of cash. It's all covered, so none of it is taxed. [a4] Step three, [a4b] $2,000 of fines. [a5] And step four, [a5b] $5,000 of gifts, because a gift is a deduction that passes through to her. [a6] So Paula ends the year with [a6b] $30,000. [sal] One number isn't on her K-1 at all: [ti3] her salary. [w1] Kodiak paid her $50,000 for running the orchard. [w2] But that's [w2b] pay for her work, and she gets a W-2 for it. [w3] Kodiak [w3b] already deducted it to get to the $30,000 of income, so leave it out of her basis.

## If she sold her stock that day (sell)

```screen
# Say that she sells __@ti1 on December 31__
[left 38]
image orchard-sale 1:1 w=520
[right]
table Paula's half of the stock |
- @p1 The price | ((@p1b=black $45,000))
- @p2 Her basis, __@p2c after the whole year__ | ((@p2b (30,000)))
- (total) @p3 Her gain | ((@p3b $15,000))
--- @int
# Why does __@ti2 tax-exempt interest__ go in?
columns h=400 $ stacked
- (legend) gray Basis
- (legend) green Gain
- @i1 Done right | 30000 | 15000
- @i2 Without the interest | 28000 | ((@i3 17000))
text @i4 __@i4a $2,000 more__ gain: tax on __@i4b=yellow* interest that is tax-exempt__
--- @fin
# And why do __@ti3 the fines__ come out?
columns h=400 $ stacked
- (legend) gray Basis
- (legend) green Gain
- @f1 Done right | 30000 | 15000
- @f2 Without the fines | 32000 | ((@f3 13000))
text @f4 __@f4a $2,000 less__ gain, __@f4b=yellow* as if she had deducted them__
```

Now look at where basis shows up next. Say that Paula sells her stock [ti1] on December 31, [p1] for [p1b] $45,000. [p2] Use her basis [p2c] after all of the year's changes, so that's [p2b] $30,000, [p3] and her gain is [p3b] $15,000. This also shows why the two strange steps are there. [int] Why does [ti2] tax-exempt interest go in, when nobody taxes it? [i1] Done right, the gain is $15,000. [i2] Leave it out, and her basis is only $28,000. [i3] So her gain is $17,000. [i4] That's [i4a] $2,000 more, and she'd be paying tax on [i4b] interest that's supposed to be tax-exempt. [fin] And why do [ti3] the fines come out, when nobody can deduct them? [f1] Look at the same sale. [f2] Leave them out, and her basis is $32,000. [f3] Her gain is only $13,000. [f4] That's [f4a] $2,000 less, [f4b] as if she'd deducted the fines after all.

## The same bad year, in two orders (orders)

```screen
# In 2027, a late __@ti1 frost__ kills the blossoms
[left 38]
image frost 1:1 w=500
[right]
table Paula's 2027 |
- @o1 Her basis on January 1 | ((@o1b $30,000))
- @o2 Her share of the loss | ((@o2b=black 20,000))
- @o3 Cash that she took out | ((@o3b=black 18,000))
text @o4 Together, that is __@o4b=yellow $8,000 too much__
--- @law
# The law's order: __@ti2* the cash goes first__
stack max=38000 The cash and the loss: $38,000
- @l1 gray 18000 __@l1b $18,000__ ;; Cash, tax free
- @l2 green 12000 __@l2b $12,000__ ;; Loss, deducted
- @l3 (hatch) 8000 __@l3b $8,000__ ;; Loss that waits
- (mark) @law+0.8 30000 Her basis
text @l4 She pays __@l4b* no tax on the cash__
--- @oth
# The wrong order: __@ti3=yellow the loss goes first__
stack max=38000 The loss and the cash: $38,000
- @m1 green 20000 __@m1b $20,000__ ;; Loss, deducted
- @m2 gray 10000 __@m2b $10,000__ ;; Cash, tax free
- @m3 dark 8000 __@m3b $8,000__ ;; Cash, taxed
- (mark) @oth+0.8 30000 Her basis
text @m4 She would have __@m4b=yellow* an $8,000 capital gain__
--- @ei
# She is $8,000 short __@tk either way__
table Where the $8,000 falls | The law's order | The wrong order
- @e5 Loss that waits | ((@e5b $8,000)) | 0
- @e6 Cash that is taxed | 0 | ((@e6b=black $8,000))
text @e7 The law's order __@e7b* protects her cash__
--- @wait
# The $8,000 loss __@ti4* waits__
[left 38]
image waiting-cloud 1:1 w=500
[right]
big @v0 A suspended loss
list plain
- @v1 It has __@v1b no time limit__
- @v2 It waits until she has __@v2b more basis__
- @v3 But only while she __@v3b=yellow* owns the stock__
- @v4 Three __@v4b more limits__ come after basis: // at-risk, passive activity, and // excess business loss
```

But let's say that Paula keeps her stock. The next spring, a late [ti1] frost kills the blossoms, and there are hardly any apples. [o1] Paula starts 2027 with [o1b] $30,000 of basis. [o2] Her share of the loss is [o2b] $20,000. [o3] And during the year, she took out [o3b] $18,000 in cash. [o4] Together, that's [o4b] $8,000 more than her basis. So here's where the order matters. [law] By law, [ti2] the cash goes first. [l1] It uses [l1b] $18,000, and it's all tax free. [l2] That leaves $12,000 of basis, so she can deduct [l2b] $12,000 of the loss. [l3] The other [l3b] $8,000 of the loss waits. [l4] And she pays [l4b] no tax on the cash. [oth] Now do it in the wrong order, and let [ti3] the loss go first. [m1] It uses [m1b] $20,000. [m2] Only [m2b] $10,000 of the cash is covered, [m3] and the other [m3b] $8,000 is taxed. [m4] That's [m4b] a capital gain that she shouldn't have. It's the easiest mistake to make here. [ei] She's $8,000 short [tk] either way. [e5] In the law's order, that falls on [e5b] the loss, and a loss can wait. [e6] In the wrong order, it falls on [e6b] her cash, and that's taxed right away. [e7] So the law's order [e7b] protects her cash. [wait] So what happens to that $8,000 loss? [ti4] It waits. [v0] It's called a suspended loss. [v1] There's [v1b] no time limit. [v2] When she has [v2b] more basis, she can use it, [v3] as long as she still [v3b] owns the stock. [v4] And basis is only the first limit on a loss. Three [v4b] more limits come after it: at-risk, passive activity, and the excess business loss limit.

## When there isn't enough basis (short)

```screen
# What if Kodiak Corp. also paid __@tf a fine__?
[left 38]
image truck-fine 1:1 w=500
[right]
big @y1 Paula's share: __@y1b $4,000__
list plain
- @y2 She has __@y2b $12,000__ of basis after the cash
- @y3 The fine is __@y3b* step 3__
- @y4 The loss is __@y4b* step 4__
--- @nn
# A fine can take __@ti1 a loss's place__
table Paula's 2027 | No fine | With a fine
- @n1 Basis after the cash | $12,000 | $12,000
- @n2 The fine, step 3 | 0 | ((@n2b (4,000)))
- (total) @n3 Loss that she can deduct | ((@n3a=black $12,000)) | ((@n3b $8,000))
- @n4 Loss that waits | 8,000 | ((@n4b 12,000))
--- @kinds
# What if there are __@ti2 two kinds of loss__?
[left 38]
image share-drop 1:1 w=470
[right]
table Paula's share |
- @r1 Business loss | $20,000
- @r2 __@r2b Capital loss__, from selling shares | 4,000
- (total) @r3 Both losses | ((@r3b=black $24,000))
- @r4 Basis that is left | ((@r4b $12,000))
--- @half
# They share the basis __@ti3* in proportion__
stack @h0 max=20000 Business loss: $20,000
- @h1 green 10000 __@h1b $10,000__ ;; Deducted
- @h3 (hatch) 10000 $10,000 ;; Waits
stack @h0 max=4000 Capital loss: $4,000
- @h2 green 2000 __@h2b $2,000__ ;; Deducted
- @h3+0.3 (hatch) 2000 $2,000 ;; Waits
--- @h4
# Each loss __@ti4 keeps its kind__
[left 38]
image waiting-cloud 1:1 w=480
[right]
table What still waits |
- @h5 Business loss | ((@h5b=black $10,000))
- @h6 Capital loss | ((@h6b=black 2,000))
text @h7 The $2,000 is __@h7b* still a capital loss__ // when she uses it
```

Let's stay in that bad year, and change one fact. Say that Kodiak also paid [tf] a fine, [y1] and Paula's share is [y1b] $4,000. [y2] After the cash, she has [y2b] $12,000 of basis. [y3] The fine is [y3b] step three, [y4] and the loss is [y4b] step four. [nn] So start with [n1] the $12,000. [n2] The fine takes [n2b] $4,000 before the loss gets its turn. [n3] So she can deduct only [n3b] $8,000 of the loss, not [n3a] $12,000, [n4] and [n4b] $12,000 waits. The fine [ti1] took the loss's place. [kinds] Now take the fine away, and say that there are [ti2] two kinds of loss. [r1] There's the $20,000 from the orchard, [r2] and a $4,000 [r2b] capital loss, because Kodiak sold shares in another company for less than it paid. [r3] That's [r3b] $24,000 of losses, [r4] and [r4b] $12,000 of basis. Which one goes first? [half] Neither one. They share the basis [ti3] in proportion. It covers [h0] half of the total, so it covers half of each. [h1] She deducts [h1b] $10,000 of the business loss, [h2] and [h2b] $2,000 of the capital loss. [h3] The other halves wait. [h4] And each one [ti4] keeps its kind. [h5] The [h5b] $10,000 that waits is a business loss. [h6] And the [h6b] $2,000 is a capital loss. [h7] It's [h7b] still a capital loss when she uses it, even years later.

## More cash than basis (over)

```screen
# In 2028, she starts __@ti1 at zero__
[left 38]
image paula 1:1 w=500
[right]
table Paula's 2028, __@fr after the frost__ |
- @in Basis on January 1 | ((@inb=black $0))
- @in2 Her share of the income | ((@in3 10,000))
- (total) @in4 Basis for the cash | ((@in5 $10,000))
--- @cash
# The cash is __@tm more than her basis__
stack @c0 max=16000 Paula takes out __@c0b $16,000__
- @c1 gray 10000 __@c1b $10,000__ ;; Tax free
- @c2 dark 6000 __@c2b $6,000__ ;; __@c2c Capital gain__
list plain
- @still Her old $8,000 loss is __@still2=yellow* still waiting__
--- @was
# What if Kodiak Corp. was once a C corporation?
table Kodiak Corp. was | What the cash can be
- @wa1 __@wa2 Always an S corporation__ | Tax free, then __@wa3* a capital gain__
- @wb1 __@wb2 Once a C corporation__ | Some can be __@wb3=yellow* a dividend__, too
--- @gone
# If she sells, __@ti2=yellow the loss is gone__
[left 38]
image orchard-sale 1:1 w=520
[right]
big @e0 The $8,000 that still waits
list plain
- @e1 The buyer __@e1b=yellow* does not get it__
- @e2 It does __@e2b=yellow* not make her gain smaller__
- @e3 It moves only with stock that goes to // __@e3b a husband or wife__, or to a former one // in __@e3c a divorce__
```

So can cash from Kodiak ever be taxed? Yes. Go back to [fr] the frost, with no fine and no shares. Paula used up all of her basis, so [in] she starts 2028 [ti1] at [inb] zero. [in2] Her share of the income is [in3] $10,000. That goes in first, [in4] so she has [in5] $10,000 of basis for the cash. [cash] But then she takes out [tm] more than that: [c0] [c0b] $16,000. [c1] The first [c1b] $10,000 is tax free. [c2] The other [c2b] $6,000 is [c2c] a capital gain. [still] And her old $8,000 loss is [still2] still waiting, because the cash used up the new basis. [was] [wa1] All of this works because Kodiak was [wa2] always an S corporation. The cash is tax free, and then it's [wa3] a capital gain. [wb1] If it had [wb2] once been a C corporation, some of the cash could be [wb3] a dividend, too. There's a video on that. [gone] Now say that she gives up, and sells all of her stock. Then the [e0] waiting loss [ti2] is gone. [e1] [e1b] It doesn't go to the buyer, [e2] and it [e2b] doesn't make her gain any smaller. [e3] There's one exception. If the stock goes to [e3b] a husband or wife, or to a former one in [e3c] a divorce, the loss goes with it.

## The whole thing on one screen (recap)

```screen
# One year of stock basis
recap
- @r1 :apple: Add all income | Even __@r1b* tax-exempt interest__
- @r2 :banknote: Subtract distributions | Past zero, __@r2b=yellow* a capital gain__
- @r3 :ban: Subtract what nobody can deduct | __@r3b* Fines__, and half of meals
- @r4 :snowflake: Subtract losses and deductions | Past zero, __@r4b* they wait__
- @r5 :landmark: The corporation's bank loan | Not in __@r5b=yellow* stock basis__
- @r6 :key-round: She sells all of her stock | A waiting loss __@r6b=yellow* is gone__
```

Here's one year on one screen. [r1] First, add all of the income, [r1b] even tax-exempt interest. [r2] Then subtract the distributions. Past zero, they're [r2b] a capital gain. [r3] Then subtract what nobody can deduct, such as [r3b] fines. [r4] And last, the losses and deductions. Past zero, [r4b] they wait. [r5] The corporation's bank loan isn't in her [r5b] stock basis. [r6] And if she sells all of her stock, a waiting loss [r6b] is gone.

## Where to go next (outro)

[links] So when you get a list of numbers like these, don't start subtracting. Put them in order first: income, cash, fines, and losses. [next] In the next video, an owner has a loss that's bigger than his stock basis. We'll see how lending money to the corporation can help, and why signing for the bank's loan doesn't. [date] Bye for now.
