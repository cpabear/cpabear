---
number: 2.2
title: What the next dollar // really costs
subtitle: The bracket is only the first slice
bear: pie
voice: Brendon
spoken: shine
---

## One dollar from an IRA (hook)

```screen
# What does __@ti1 one more dollar of income__ cost?
[left 40]
image must-take-some-out 1:1 w=500
[right]
big @j0 Joan is 64, and retired
list plain
- @j1 She takes __@j1b $1 more__ from her IRA ;; A retirement account
- @j2 Her tax bracket is __@j2b 12%__
--- @pie
# She pays __@ti2=yellow more than her bracket__
svg h=640
<circle cx="290" cy="320" r="252" fill="var(--track)" /><circle cx="290" cy="320" r="222" fill="none" stroke="var(--road)" stroke-width="4" /><text x="185" y="372" text-anchor="middle" style="font-size:120px" font-weight="500">$1</text>
<g data-at="own!"><path d="M290 320L290 66A254 254 0 0 1 463.9 134.9Z" fill="#fff" /><path d="M301 292.1L301 46.1A246 246 0 0 1 469.4 112.8Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="370" y="140" text-anchor="middle" font-weight="500">12¢</text></g>
<g data-at="ben!"><path d="M290 320L463.9 134.9A254 254 0 0 1 540.1 275.6Z" fill="#fff" /><path d="M316.4 305.7L484.8 126.4A246 246 0 0 1 558.6 262.7Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="474" y="240" text-anchor="middle" font-weight="500">10¢</text></g>
<g data-at="own!"><text x="720" y="140" font-weight="500" hl="own1">12¢, from her bracket</text><text class="ax" x="720" y="192">Tax on the dollar itself</text></g>
<g data-at="ben!"><text x="720" y="310" font-weight="500" hl="ben1">10¢ more</text><text class="ax" x="720" y="362">From where?</text></g>
<g data-at="keep!"><text x="720" y="520" style="font-size:72px" font-weight="500" hl="keep1">She keeps 78¢</text></g>
```

Before you can plan anybody's taxes, you need to know [ti1] what one more dollar of income would really cost them. Take [j0] Joan. She's 64, and she's retired. [j1] She takes [j1b] one more dollar out of her IRA, which is a retirement account. [j2] She's in [j2b] the 12% bracket. So how much of that dollar goes to tax? [pie] [own] You'd say [own1] 12 cents, and that's what the bracket says. [ben] But if you sit down and do her return, [ben1] another 10 cents goes, too. [ti2] That's nearly twice as much. [keep] She keeps [keep1] 78 cents. [title] So where did that second slice come from? In this video, we'll see [twice] how to find the real rate, [benefits] where Joan's extra slice comes from, and [hump] how it changes as she takes out more. We'll look at [places] better places to get the money. Then we'll do [couple] a couple who lose almost half of each dollar, [push] a gain that gets pushed up, and [lost] the other tax breaks that shrink.

## Do the return twice (twice)

```screen
# To find the real rate, __@ti1 do the return twice__
[left 38]
image two-forms 1:1 w=480
[right]
list numbers
- @a Once, __@a1 the way things are__
- @b Again, __@b1 with $1,000 more__
- @c Then __@c1 compare the tax__
--- @now
# First, the way things are: __@ti2 $3,526 of tax__
table Joan in 2026, single | Amount
- @p From her pension and her IRA | __@p1 $32,000__
- @g Social Security that is taxed, of $30,000 | __@g1 15,550__
- @s Standard deduction | __@s1=yellow (16,100)__
- (total) @t Taxable income | ((@t1 $31,450))
--- @mor
# With $1,000 more, __@ti3 two lines moved__
table Joan in 2026 | Before | After | Change
- @p2 From her pension and her IRA | $32,000 | $33,000 | __@p3 $1,000__
- @g2 Social Security that is taxed | 15,550 | 16,400 | __@g3=yellow 850__
- Standard deduction | (16,100) | (16,100) | 0
- (total) @t2 Taxable income | $31,450 | $33,300 | __@t3 $1,850__
- @x2 Tax | $3,526 | __@x3 $3,748__ | $222
--- @rat
# That is her __@ti4* effective marginal rate__
eq @d __@d1 $222__ more tax | @o ÷ __@o1 $1,000__ more income | @r **= 22.2%**
stack @wh max=222 The extra $222
- @w1 gray 120 __@w2 $120__ ;; 12% of the $1,000
- @w3 green 102 __@w4 $102__ ;; 12% of the $850 // of Social Security
```

Here's how you find it, and it works for anybody. You do [ti1] the return twice. [a] Do it once, [a1] the way things are now. [b] Do it again, [b1] with some more income. $1,000 is easier to work with than $1. [c] Then [c1] compare the tax. [now] So here's Joan, before the extra money. [p] She has [p1] $32,000 from her pension and her IRA. [g] She also gets $30,000 of Social Security, and for her, [g1] $15,550 of it is taxed. We'll see why in a minute. [s] Take off [s1] the standard deduction, [t] and she's taxed on [t1] $31,450. [ti2] Her tax is $3,526. [mor] Now do it again. [p2] She takes [p3] $1,000 more. [g2] And look at the next line. Her benefits didn't change, but [g3] more of them are taxed, $850 more. [ti3] So two lines moved. [t2] Her $1,000 added [t3] $1,850 to her taxable income. [x2] And her tax is now [x3] $3,748. [rat] So what did it cost? [d] She pays [d1] $222 more. [o] Divide that by [o1] the $1,000, [r] and it's 22.2%. That's called [ti4] her effective marginal rate. It's just the extra tax, divided by the extra income. [wh] And you can see the two slices. [w1] [w2] $120 is the tax on the money itself. [w3] The other [w4] $102 is the tax on her benefits.

## Where the extra slice comes from (benefits)

```screen
# __@ti1* Provisional income__ decides how much is taxed
stack max=47000 Joan's provisional income: __@pv $47,000__
- @q1 gray 32000 __@q1b $32,000__ ;; Her other income
- @q2 green 15000 __@q2b $15,000__ ;; Half of her $30,000 // of benefits
text @te Interest that is exempt from tax __@te1=yellow counts here, too__
--- @ln
# There are __@ti2 two lines__ to cross
table Provisional income | Single | Joint | The next $1 also taxes
- @z0 Below the first line | __@z0b $25,000__ | $32,000 | __@z0c Nothing__
- @z1 Between the lines | | | __@z1c 50¢ of benefits__
- @z2 Above the second line | __@z2b $34,000__ | __@z3b $44,000__ | __@z2c* 85¢ of benefits__
text @jn These lines never __@jn1=yellow go up with inflation__
--- @on
# So Joan takes $1, and __@ti3=yellow $1.85 is taxed__
[left 62]
stack max=185 Added to her taxable income
- @o1 gray 100 __@o1b $1.00__ ;; From her IRA
- @o2 green 85 __@o2b 85¢__ ;; Of her benefits
list plain
- @o3 At 12%, that costs __@o3b about 22¢__
- @o4 It stops when __@o4b 85% of the benefits__ are taxed
[right]
image pension-nest-egg 1:1 w=400
```

So why did that second line move? It's because of something called [ti1] provisional income. That number decides how much of her Social Security is taxed. [q1] You take her other income, [q1b] $32,000. [q2] Then you add half of her benefits, [q2b] $15,000. For Joan, that's [pv] $47,000. [te] And if she had any tax-exempt interest, [te1] you'd add that, too. [ln] Now there are [ti2] two lines. For a single person, [z0] the first one is [z0b] $25,000. Below it, [z0c] none of her benefits are taxed. [z1] Between the two lines, each new dollar makes [z1c] 50 cents of them taxable. [z2] And above the second one, [z2b] $34,000, it's [z2c] 85 cents. On a joint return, the lines are at $32,000 and [z3b] $44,000. [jn] And these [jn1] don't go up with inflation, so they're worth knowing. [on] Joan is above the second line. So [o1] she takes out [o1b] one dollar, [o2] and it pulls in [o2b] 85 cents of her benefits. [ti3] She's taxed on $1.85. [o3] At 12%, that's [o3b] about 22 cents. [o4] But it doesn't go on forever. Once [o4b] 85% of her benefits are taxed, there's nothing left to pull in.

## Up, and then down again (hump)

```screen
# What her next dollar costs __@ti1 goes up in steps__
chart h=540 x=0..70 y=0..50:10 ¢ xt="0 $0, 20 $20, 32 $32, 43 $43, 60 $60"
- @l line gray 0,0 14.07,0 14.07,15 19,15 19,18.5 21.7,18.5 21.7,22.2 42.24,22.2 42.24,40.7 43.7,40.7 43.7,22 70,22
- @j dot green 32,22.2 at=29,26.5 ;; Joan: 22¢
- @pk (hl@pk1) dot green 43,40.7 at=45.2,44.5 ;; At $43,000: 41¢
- @f (hl@f1) dot green 60,22 at=55,26.5 ;; At $60,000: 22¢
small Cents of tax on the next dollar, by her other income in thousands
--- @cmp
# The highest bracket is __@ti2=yellow not the whole story__
[left 32]
image retiree-and-the-bump 1:1 w=420
[right]
table Other income | Bracket | The next $1 costs
- @k1 $32,000 | 12% | __@k1b 22¢__
- @k2 $43,000 | 22% | __@k2b=yellow 41¢__
- @k3 $60,000 | 22% | __@k3b 22¢__
```

Let's draw that. This is what the next dollar costs Joan, for any amount of other income. [l] It starts at nothing, [ti1] and it goes up in steps. [j] Here she is now, at 22 cents. Now watch what happens if she takes a lot more out. [pk] At about $43,000, she's in the 22% bracket, and her benefits are still coming in. So each dollar costs her [pk1] 41 cents. [f] And then it falls. All the benefits that can be taxed are taxed, so now it's [f1] just 22 cents, from the bracket. [cmp] So for Joan, it's a bump in the road. [k1] At $32,000, the next dollar costs [k1b] 22 cents. [k2] In the middle of the bump, it's [k2b] 41. [k3] And somebody with $60,000 is in [ti2] a higher bracket than Joan, but pays [k3b] the same 22 cents.

## Where should the money come from? (places)

```screen
# Joan needs __@ti1 $1,000 for her roof__
[left 38]
image roof-leak 1:1 w=480
[right]
big @s0 She has three places to get it
list plain
- @s1 Her __@s1b IRA__
- @s2 Interest from __@s2b a tax-exempt bond__
- @s3 Her __@s3b Roth IRA__
--- @sr
# Each one has __@ti3 a different cost__
table For the same $1,000 | Adds to taxable income | Tax
- @ira Her IRA | __@ira1 $1,850__ | __@ira2=yellow $222__
- @mu Tax-exempt interest ;; __@mu0=yellow Counts in provisional income__ | __@mu1 $850__ | __@mu2=yellow $102__
- @ro Her Roth IRA ;; __@ro0 Left out of provisional income__ | __@ro1 $0__ | ((@ro2 $0))
text @w While she is on the bump, __@w1 use the Roth first__
--- @cv
# Move money to a Roth __@ti2 before the benefits start__
timeline 0..10
- @v1 span green 0..5 A dollar costs just the bracket
- @v2 span gray 5..10 It can pull in 85¢ of benefits
- @v0 0 Retires
- @v3 2.5 __@v3b Convert here__
- @v4 5 Benefits start
```

So what can Joan do about it? Say that her roof leaks, and she needs [ti1] $1,000. [s0] She could get it from three places. [s1] She could take it out of [s1b] her IRA. [s2] She could use the interest on [s2b] a tax-exempt bond, such as a city's. [s3] Or she could take it out of [s3b] a Roth IRA, where the tax is already paid. [sr] So [ti3] what does each one cost? [ira] The IRA adds [ira1] $1,850 to her taxable income, and you already know the tax. It's [ira2] $222. [mu] You'd think that tax-exempt interest costs nothing. But it [mu0] counts in provisional income, so $1,000 of it pulls in [mu1] $850 of her benefits. That costs her [mu2] $102, and the interest is supposed to be tax-free. [ro] Money from her Roth IRA isn't income, and it's [ro0] left out of provisional income, too. [ro1] So it adds nothing, [ro2] and it costs nothing. [w] So for now, [w1] she should use the Roth first. [cv] What if your client is younger than Joan? Then [ti2] there's a better time to move money into a Roth. [v0] After she retires, [v4] but before her benefits start, there's nothing to pull in. [v1] So each dollar costs just the bracket. [v3] And that's when she should [v3b] convert, and pay the tax. [v2] Once the benefits start, each dollar can cost a lot more.

## A couple who lose almost half (couple)

```screen
# Ines and her husband are __@ti1 in the 32% bracket__
[left 38]
image couple 1:1 w=480
[right]
list plain
- @e1 Joint return, and modified AGI of __@e1b $530,000__
- @e2 They itemize, and pay __@e2b $45,000__ // of state and local taxes
- @e3 They earn __@e3b $1 more of interest__
--- @sl
# That dollar loses __@ti2 three slices__
svg h=640
<circle cx="290" cy="320" r="252" fill="var(--track)" /><circle cx="290" cy="320" r="222" fill="none" stroke="var(--road)" stroke-width="4" /><text x="165" y="362" text-anchor="middle" style="font-size:120px" font-weight="500">$1</text>
<g data-at="br!"><path d="M290 320L290 66A254 254 0 0 1 519.8 428.1Z" fill="#fff" /><path d="M315.3 303.9L315.3 57.9A246 246 0 0 1 537.9 408.7Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="450" y="240" text-anchor="middle" font-weight="500">32¢</text></g>
<g data-at="sa!"><path d="M290 320L519.8 428.1A254 254 0 0 1 417.9 539.4Z" fill="#fff" /><path d="M312.1 340.3L534.7 445A246 246 0 0 1 436 552.8Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="443" y="474" text-anchor="middle" font-weight="500">9.6¢</text></g>
<g data-at="ni!"><path d="M290 320L417.9 539.4A254 254 0 0 1 362.4 563.5Z" fill="#fff" /><path d="M301.9 347.5L425.8 560.1A246 246 0 0 1 372 583.3Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /></g>
<g data-at="br!"><text x="720" y="110" font-weight="500" hl="br1">32¢, from their bracket</text></g>
<g data-at="sa!"><text x="720" y="210" font-weight="500" hl="sa4">9.6¢, from a smaller deduction</text></g>
<g data-at="sa1!"><text class="ax" x="720" y="262">State and local taxes have a limit.</text></g><g data-at="sa2!"><text class="ax" x="720" y="308" hl="sa2b">Over $505,000, it drops 30¢ for each $1</text></g>
<g data-at="ni!"><text x="720" y="406" font-weight="500" hl="ni1">3.8¢, net investment income tax</text></g>
<g data-at="kp!"><text x="720" y="560" style="font-size:72px" font-weight="500" hl="kp1">They keep 54.6¢</text></g>
--- @cm
# A dollar __@ti3 from an IRA__ loses only two
table Slice | $1 of interest | $1 from an IRA
- @u1 Their bracket | 32.0¢ | __@u1b 32.0¢__
- @u2 A smaller deduction | 9.6¢ | __@u2b 9.6¢__
- @u3 Net investment income tax | 3.8¢ | __@u3b=yellow None__
- (total) @u4 Their effective marginal rate | 45.4% | ((@u4b 41.6%))
text @u5 The second slice ends at about __@u5b $606,000__, // when the limit is down to $10,000
```

Now let's try it with [ti1] Ines and her husband. [e1] They file a joint return, and their modified {AGI|A G I} is [e1b] $530,000, mostly from their jobs. [e2] They itemize, and they pay [e2b] $45,000 of state and local taxes. [e3] And they earn [e3b] one more dollar of interest. [sl] What happens to it? It loses [ti2] three slices. [br] They're in the 32% bracket, so there goes [br1] 32 cents. [sa] The second slice is from a deduction. [sa1] There's a limit on how much state and local tax they can deduct. [sa2] And once they make [sa2b] more than $505,000, that limit drops by 30 cents for each dollar. At 32%, losing 30 cents of deduction costs them [sa4] 9.6 cents. [ni] And it's interest, so there's the net investment income tax, too, at [ni1] 3.8%. [kp] They keep [kp1] 54.6 cents. [cm] What if that dollar came [ti3] out of an IRA? [u1] They'd still lose [u1b] the bracket, [u2] and they'd still lose [u2b] some of the deduction. [u3] But money from an IRA isn't investment income for this, so there's [u3b] no 3.8%. [u4] So it's 45.4% on the interest, and [u4b] 41.6% on the IRA. [u5] And that second slice ends at about [u5b] $606,000. By then, the limit is down to $10,000, and it can't go any lower.

## A gain that gets pushed up (push)

```screen
# A long-term gain __@ti1 sits on top__
[left 62]
svg h=600 w=980
<path d="M0 560H900" stroke="var(--text)" stroke-width="3" />
<column x="40" y="204.9" width="230" height="355.1" class="gray" data-at="o1" /><column x="40" y="115" width="230" height="86" class="dark" data-at="g1" />
<g data-at="o1"><text x="300" y="380" hl="o2">$39,450</text><text class="ax" x="300" y="426">Greta's other income</text></g>
<g data-at="g1"><text x="300" y="160" hl="g2">$10,000 gain</text></g><g data-at="nt!"><text x="300" y="206" class="ax" hl="nt2">Tax on it: $0</text></g>
<g data-at="ln"><path d="M0 111H900" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="300" y="86" hl="ln2">0% stops at $49,450</text></g>
[right]
image layer-cake 1:1 w=420
--- @in
# New income goes in __@ti2=yellow at the bottom__
svg h=600
<path d="M0 560H1480" stroke="var(--text)" stroke-width="3" />
<column x="40" y="204.9" width="230" height="355.1" class="gray" /><column x="40" y="115" width="230" height="86" class="dark" />
<text x="300" y="380">$39,450</text><text x="300" y="172">$10,000 gain</text>
<path d="M0 111H1480" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="300" y="86">0% stops at $49,450</text>
<g data-at="n1!" data-fx="fade"><column x="820" y="515" width="230" height="45" class="green" /><column x="820" y="159.9" width="230" height="351" class="gray" /></g><column x="820" y="115" width="230" height="41" class="dark" data-at="up!" /><column x="820" y="66" width="230" height="45" class="green" data-at="up!" />
<g data-at="n1!"><text x="1080" y="548" hl="n2">$5,000 of interest</text></g>
<g data-at="up!"><text x="1080" y="86" hl="up2">$5,000 of gain, over the line</text></g>
--- @cst
# Greta's interest costs __@ti3 27%, not 12%__
table The interest: $5,000 | Tax
- @c1 The interest itself, $5,000 at 12% | __@c1b $600__
- @c2 The gain that it pushed up, $5,000 at 15% | __@c2b 750__
- (total) @c3 More tax | ((@c3b $1,350))
eq @c4 $1,350 ÷ $5,000 | @c5 **= 27%**
```

Here's one that people miss all the time. Greta is single. [o1] She has [o2] $39,450 of taxable income from her job. [g1] And she has [g2] a $10,000 long-term gain, which [ti1] sits on top, like the top layer of a cake. [ln] Below this line, which is at [ln2] $49,450, a long-term gain is taxed at 0%. Hers just fits, [nt] so she pays [nt2] nothing on it. [in] Then her savings account pays her $5,000 of interest. Interest doesn't go on top. [n1] It goes in [ti2] at the bottom, [n2] and it lifts up everything above it. [up] So now, [up2] $5,000 of her gain is over the line. [cst] What does that interest cost her? [c1] The interest itself is taxed at 12%. That's [c1b] $600. [c2] And the $5,000 of gain went from 0% to 15%. That's another [c2b] $750. [c3] So she pays [c3b] $1,350 more. [c4] Divide that by the $5,000, [c5] and it's 27%. [ti3] And she's in the 12% bracket.

## A lost deduction, or a lost credit (lost)

```screen
# Other tax breaks __@ti1 shrink as income goes up__
cards h=230
- @r0 ![house] A loss on a rental ;; Shrinks over __@r1 $100,000__
- @t0 ![guest-check] The deduction for tips ;; Shrinks over __@t1 $300,000__
- @c0 ![parent-child] The child tax credit ;; Shrinks over __@c1 $400,000__
--- @cs
# What another __@ti3 $1,000 of income__ takes away
table On a joint return | They lose | That costs
- @r A loss on a rental ;; Up to __@r3 $25,000__, if they help run it | __@r4 $500 of the loss__ | __@r2 $60__, at 12%
- @t The deduction for tips | __@t4 $100 of deduction__ | __@t2 $24__, at 24%
- @c The child tax credit | __@c4 $50 of credit__ | __@c2=yellow $50__
--- @dc
# A lost credit costs __@ti2=yellow the whole amount__
cards join=vs h=230
- @x1 ![stake] Lose $50 of a deduction ;; At 24%, it costs __@x1b $12__
- @x2 ![coin] Lose $50 of a credit ;; It costs __@x2b=yellow the whole $50__
```

There are more of these. [ti1] A lot of tax breaks shrink as income goes up, and they start at different incomes. Here are three, on a joint return. [r0] The loss on a rental starts to shrink at [r1] $100,000. [t0] The deduction for tips starts at [t1] $300,000. [c0] And the child tax credit starts at [c1] $400,000. [cs] So say that a couple makes [ti3] another $1,000. What does it take away? [r] If they help run a rental, they can use up to [r3] $25,000 of its loss. Now they lose [r4] $500 of that, and at 12%, it costs [r2] $60. That loss isn't gone, though. It waits for a later year. [t] With tips, they lose [t4] $100 of the deduction. At 24%, that's [t2] $24. [c] And with the child tax credit, they lose just [c4] $50, [c2] but it costs them all $50. [dc] Why? [x1] Because a deduction only saves you the tax on it. Lose $50 of a deduction at 24%, and it costs you [x1b] $12. [x2] But a credit comes straight off your tax. [ti2] So if you lose $50 of a credit, you pay [x2b] $50 more.

## Three steps, and three people (recap)

```screen
# The bracket is __@ti1=yellow only the first slice__
[left 36]
image calculator-tape 1:1 w=460
[right]
list numbers
- @a __@a1 Do the return twice__ ;; With the extra income, and without it
- @b __@b1 Look for what moved__ ;; Benefits, a deduction, a credit, or a gain
- @c __@c1 Divide__ ;; The extra tax, by the extra income
--- @who
# The same dollar, __@ti2 three different costs__
table  | Bracket | Really | Why
- @h1 Joan | 12% | __@h1b* 22.2%__ | More of her benefits are taxed
- @h2 Ines and her husband | 32% | __@h2b* 45.4%__ | A smaller deduction, and 3.8%
- @h3 Greta | 12% | __@h3b* 27%__ | Her gain is pushed up
```

So when a client asks what one more dollar will cost, don't just look up [ti1] the bracket. [a] [a1] Do the return twice, with the extra income, and without it. [b] [b1] Look for the lines that moved. It might be their benefits, a deduction, a credit, or a gain that got pushed up. [c] [c1] Then divide the extra tax by the extra income. [who] That's how we found [ti2] these three. [h1] Joan is in the 12% bracket, but she really pays [h1b] 22.2%, because more of her benefits are taxed. [h2] Ines and her husband are in the 32% bracket, and they pay [h2b] 45.4% on interest. [h3] And Greta looks like 12%, but she pays [h3b] 27%, because of her gain. That's the rate to plan with.

## Where to go next (outro)

[links] [next] Now you can find what a dollar costs this year. But what would it cost next year? In the next video, we'll draw a line at New Year's Day, and pick a side for each dollar.
