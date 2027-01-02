---
number: 10.1
title: How the tax // is stacked
subtitle: Brackets first, and long-term gain on top
bear: coins
voice: Tegan
spoken: shine
---

## One income, and several rates (hook)

```screen
# Your income is taxed __@ti1 in layers__
[left 40]
image layer-cake 1:1 w=500
[right]
list plain
- @l1 Each layer has __@l1b* a rate of its own__
- @l2 The lowest rates are __@l2b at the bottom__
- @l3 The top layer decides what // __@l3b one more dollar__ costs
--- @old
# It worked that way on __@ti2 the first Form 1040__
[left 38]
image old-desk 1:1 w=480
[right]
big @old The return for 1913
list plain
- @n1 A normal tax of __@n1b 1%__, // on income over $3,000 a year
- @n2 On top, an additional tax: __@n2b 1% to 6%__
- @n3 Fewer than __@n3b 1 person in 100__ paid
small IRS, Form 1040 for 1913; National Archives, 16th Amendment.
--- @c0
# In 1913, the top layer was taxed __@ti3 at 7%__
svg h=560
<path d="M0 441.5H1300" stroke="var(--text)" stroke-width="3" />
<g data-at="c1" data-fx="fade"><column x="60" y="386" width="260" height="54" class="gray" /></g><g data-at="c1"><text x="350" y="426" hl="c1b">1%</text><text class="ax" x="60" y="496">$3,000 to $20,000</text></g>
<g data-at="c2" data-fx="fade"><column x="520" y="386" width="260" height="54" class="gray" /><column x="520" y="328" width="260" height="54" class="green" /></g><g data-at="c2"><text x="810" y="426">1%</text><text x="810" y="368" hl="c2b">1% more</text><text class="ax" x="520" y="496">$20,000 to $50,000</text></g>
<g data-at="c3" data-fx="fade"><column x="980" y="386" width="260" height="54" class="gray" /><column x="980" y="58" width="260" height="324" class="green" /></g><g data-at="c3"><text x="1270" y="426">1%</text><text x="1270" y="234" hl="c3b">6% more</text><text class="ax" x="980" y="496">Over $500,000</text></g>
small For a single person and a whole year. Four more layers stood between the last two.
```

The income tax doesn't put one rate on all of your income. It cuts your income [ti1] into layers, like a cake, and [l1] each layer has [l1b] a rate of its own. [l2] The lowest rates are [l2b] at the bottom. [l3] And the layer at the top decides what [l3b] one more dollar costs you. [old] It worked that way on [ti2] the first Form 1040, for 1913. [n1] There was a normal tax of [n1b] 1%. [n2] On top of it sat an additional tax, which went from [n2b] 1% up to 6%. [n3] Fewer than [n3b] 1 person in 100 paid any income tax. [c0] [c1] From $3,000 to $20,000, you paid [c1b] the 1%, and nothing else. [c2] The next layer had [c2b] another 1% on top. [c3] And over $500,000, there was [c3b] 6% on top, so that layer was taxed [ti3] at 7%. [title] In this video, we'll [base] start from the right number, and [layers] fill the brackets from the bottom. We'll see [raise] what a raise costs, [rates] the two rates that the exam asks for, and [people] how high most people go. Then we'll put [top] a long-term gain on top, [della] work out the tax, [change] change one fact, and see [kinds] what else goes on top.

## Start from taxable income (base)

```screen
# Meet Bram, who __@ti1 fixes bicycles__
[left 38]
image bram 1:1 w=520 | @br Bram
[right]
list plain
- @sg He files __@sgb as a single person__
- @wg All of his income is __@wgb wages__
- @ag His adjusted gross income (AGI) // for 2026: __@agb $68,100__
--- @bd
# The brackets work on __@ti2* taxable income__
bridge h=400 $
- @b1 (start) Adjusted gross income | ((@b1b=black 68100))
- @b2 Standard deduction | ((@b2b=black -16100))
- @b3 (total) Taxable income | ((@b3b 52000))
text @nt A question may give you __@ntb=yellow both numbers__
```

Meet [br] Bram. He [ti1] fixes bicycles, [sg] he files [sgb] as a single person, [wg] and all of his income is [wgb] wages. [ag] In 2026, his adjusted gross income is [agb] $68,100. [bd] But that isn't the number to use. The brackets work on [ti2] taxable income. [b1] So start with [b1b] $68,100, [b2] and take off his standard deduction, [b2b] $16,100 for a single person. [b3] That leaves [b3b] $52,000. [nt] A question may give you [ntb] both numbers, so make sure that you start with the right one.

## Fill the brackets from the bottom (layers)

```screen
# The first layer is taxed __@ti1 at 10%__
svg h=600
<path d="M210 60H880" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 10" /><text class="ax" x="904" y="72">Bram's income: $52,000</text>
<g data-at="a1" data-fx="fade"><column x="210" y="451" width="300" height="119" class="green" /></g>
<g data-at="a1"><text x="175" y="506" text-anchor="end" ring="a1b">$12,400</text><text class="ax" x="175" y="552" text-anchor="end">The first</text></g>
<g data-at="a2"><text x="545" y="506" hl="a2b">$1,240 of tax</text><text class="ax" x="545" y="552">At 10%</text></g>
<g data-at="a3"><text class="ax" x="904" y="506">The same for a single person</text><text class="ax" x="904" y="552" hl="a4">with a much higher income</text></g>
--- @bb
# The next $38,000 is taxed __@ti2 at 12%__
svg h=600
<column x="210" y="451" width="300" height="119" class="gray" />
<text x="175" y="526" text-anchor="end">$12,400</text><text x="545" y="526">$1,240</text>
<g data-at="b1"><path d="M210 80H880" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="904" y="92" hl="b1b">12% ends at $50,400</text></g>
<g data-at="b2" data-fx="fade"><column x="210" y="83" width="300" height="363" class="green" /></g>
<g data-at="b2"><text x="175" y="258" text-anchor="end" ring="b2b">$38,000</text><text class="ax" x="175" y="304" text-anchor="end">The next</text></g>
<g data-at="b3"><text x="545" y="258" hl="b3b">$4,560 of tax</text><text class="ax" x="545" y="304">At 12%</text></g>
--- @cc
# Only the last $1,600 is taxed __@ti3 at 22%__
svg h=600
<column x="210" y="451" width="300" height="119" class="gray" />
<text x="175" y="526" text-anchor="end">$12,400</text><text x="545" y="526">$1,240</text>
<column x="210" y="83" width="300" height="363" class="gray" />
<text x="175" y="278" text-anchor="end">$38,000</text><text x="545" y="278">$4,560</text>
<g data-at="c2" data-fx="fade"><column x="210" y="62" width="300" height="16" class="green" /></g>
<g data-at="c2"><text x="175" y="74" text-anchor="end" ring="c2b">$1,600</text><text class="ax" x="175" y="124" text-anchor="end">The last</text></g>
<g data-at="c3"><text x="545" y="74" hl="c3b">$352 of tax</text><text class="ax" x="545" y="124">At 22%</text></g>
<g data-at="c1"><text class="ax" x="904" y="74" hl="c1b">He stops at $52,000</text></g>
<g data-at="c4"><text x="904" y="380">These two layers</text><text x="904" y="432" hl="c4b">did not change</text></g>
--- @dd
# Bram's tax is __@ti4 the three layers together__
table The layer | Income | Rate | Tax
- @d1 First | $12,400 | 10% | __@d1b $1,240__
- @d2 Next | 38,000 | 12% | __@d2b 4,560__
- @d3 Last | 1,600 | 22% | __@d3b 352__
- (total) @d4 __@d4+0.1=arrow Bram's tax__ | $52,000 | | ((@d4b $6,152))
--- @ee
# There are __@ti5 seven rates__, and they all work this way
svg h=560
<g data-at="e1" data-fx="fade"><column x="0" y="330" width="170" height="110" class="gray" /></g><g data-at="e1"><text x="85" y="312" text-anchor="middle" ring="e1b">10%</text></g>
<g data-at="ee" data-fx="fade"><column x="205" y="308" width="170" height="132" class="gray" /></g><g data-at="ee"><text x="290" y="290" text-anchor="middle">12%</text></g>
<g data-at="ee" data-fx="fade"><column x="410" y="198" width="170" height="242" class="gray" /></g><g data-at="ee"><text x="495" y="180" text-anchor="middle">22%</text></g>
<g data-at="ee" data-fx="fade"><column x="615" y="176" width="170" height="264" class="gray" /></g><g data-at="ee"><text x="700" y="158" text-anchor="middle">24%</text></g>
<g data-at="ee" data-fx="fade"><column x="820" y="88" width="170" height="352" class="gray" /></g><g data-at="ee"><text x="905" y="70" text-anchor="middle">32%</text></g>
<g data-at="ee" data-fx="fade"><column x="1025" y="55" width="170" height="385" class="gray" /></g><g data-at="ee"><text x="1110" y="37" text-anchor="middle">35%</text></g>
<g data-at="e2" data-fx="fade"><column x="1230" y="33" width="170" height="407" class="green" /></g><g data-at="e2"><text x="1315" y="15" text-anchor="middle" ring="e2b">37%</text></g>
<path d="M0 441.5H1400" stroke="var(--text)" stroke-width="3" />
<g data-at="e3"><text x="0" y="530">The amounts change every year.</text></g><g data-at="e4"><text x="560" y="530" hl="e4b">The exam gives them to you.</text></g>
```

Now fill the stack, from the bottom. [a1] For a single person, the first [a1b] $12,400 is taxed [ti1] at 10%. [a2] That's [a2b] $1,240. [a3] A single person with [a4] a much higher income pays the same $1,240 here. [bb] [b1] The 12% bracket goes up to [b1b] $50,400. [b2] So the next [b2b] $38,000 is taxed [ti2] at 12%, [b3] and that's [b3b] $4,560. [cc] The 22% bracket starts there, [c1] but Bram's income [c1b] stops at $52,000. [c2] So he has only [c2b] $1,600 in it. That's the thin layer at the top, [ti3] at 22%, [c3] and it costs him [c3b] $352. [c4] And look at the other two layers. They [c4b] didn't change. [dd] So work out each layer, and [ti4] add them up. [d1] [d1b] $1,240, [d2] [d2b] $4,560, [d3] and [d3b] $352. [d4] Bram's tax is [d4b] $6,152. [ee] There are [ti5] seven rates in all, [e1] from [e1b] 10% [e2] up to [e2b] 37%. [e3] The rates stay the same, but the amounts change every year. So [e4] the exam [e4b] gives them to you, and your job is to fill the layers.

## What a raise really costs (raise)

```screen
# A friend told Bram to __@ti1=yellow say no to a raise__
[left 42]
image bike-friend 3:2 w=600
[right]
table Bram's year |
- @r1 The raise | __@r1b $2,000__
- @r2 Taxable income without it | __@r2b $50,000__
- @r3 The 22% bracket starts at | __@r3b $50,400__
--- @ww
# What does the raise __@ti2 really cost__?
table Bram's tax | Taxable income | Tax
- @w1 With the raise | $52,000 | ((@w1b=black $6,152))
- @w2 Without it | 50,000 | ((@w2b=black 5,752))
- (total) @w3 __@w3+0.1=arrow What the raise costs__ | $2,000 | ((@w3b $400))
--- @kk
# He keeps __@ti3 most of it__
[left 34]
image wallet 1:1 w=400
[right]
stack @kk max=2000 The raise: $2,000
- @k1 green 1600 __@k1b $1,600__ ;; Left after income tax
- @k2 gray 400 __@k2b $400__ ;; Income tax
text @k3 A higher bracket taxes __@k3b* only what is inside it__
text @k4 It does not reach down to __@k4b=yellow the income below__
```

Bram's income has a raise in it. [r1] This year, his boss gave him [r1b] $2,000 more. [r2] Without it, his taxable income would be [r2b] $50,000. [r3] And the 22% bracket starts at [r3b] $50,400. So a friend told him to [ti1] say no. The raise puts you in a higher bracket, the friend said, and you'll take home less. [ww] So what does it [ti2] really cost? [w1] With the raise, his tax is [w1b] $6,152. [w2] Without it, it's [w2b] $5,752. [w3] So the raise costs him [w3b] $400 of income tax. [kk] He [ti3] keeps most of it. [k1] He has [k1b] $1,600 left, [k2] and [k2b] $400 goes to the income tax. [k3] A higher bracket taxes [k3b] only what's inside it. [k4] It doesn't reach down to [k4b] the income below.

## Two rates for the same person (rates)

```screen
# The exam asks for __@ti1 two different rates__
buckets h=200
- @m1 ![cash] __@m1b* Marginal rate__
  - @m2 The tax on __@m2b his next dollar__
  - @m3 For Bram: __@m3b 22%__
- @v1 ![stake] __@v1b* Average rate__, // or effective rate
  - @v2 All of the tax, over // __@v2b all of the taxable income__
  - @v3 $6,152 ÷ $52,000 = __@v3b 11.8%__
--- @tt
# Do not put the top rate __@ti2=yellow on everything__
cap Tax on $52,000 of taxable income
columns h=340 $
- @t1 gray 22% of all of it | ((@t1b=black 11440))
- @t2 green Layer by layer | ((@t2b 6152))
--- @xx
# A deduction comes __@ti3 off the top__
[left 36]
image scissors 1:1 w=400
[right]
big @x1 $1,000 more to deduct
list plain
- @x2 It saves Bram __@x2b 22%__ of $1,000
- @x3 That is __@x3b* $220__, not $1,000
--- @cp
# One limit, for people __@cp1 in the 37% bracket__
cap What $1,000 more of itemized deductions saves, from 2026 on
columns h=330 max=400 $
- @cp2 gray At the 37% top rate | 370
- @cp3 green What the law allows | ((@cp3b 350))
text @cp4 The benefit __@cp4b* stops at 35%__
```

Now for the rates. The exam [ti1] asks for two of them. [m1] The [m1b] marginal rate [m2] is the tax on [m2b] his next dollar. [m3] For Bram, that's [m3b] 22%. [v1] The [v1b] average rate, also called the effective rate, [v2] is all of his tax, over [v2b] all of his taxable income. [v3] That's only [v3b] 11.8%, because most of his income is in the lower layers. [tt] The mistake is to put the top rate [ti2] on everything. [t1] 22% of $52,000 would be [t1b] $11,440. [t2] Layer by layer, it was [t2b] $6,152. [xx] The marginal rate also tells you what a deduction is worth. [ti3] It comes off the top of the stack. [x1] If Bram finds another $1,000 to deduct, [x2] he saves [x2b] 22% of it. [x3] That's [x3b] $220. [cp] There's one limit, and it's only for people [cp1] in the 37% bracket. [cp2] $1,000 more of itemized deductions should save them $370. [cp3] But from 2026 on, the law lets them save only [cp3b] $350. [cp4] Their benefit [cp4b] stops at 35%.

## How high most people go (people)

```screen
# Most returns stop __@ti1 at 12% or lower__
cap Share of 2023 returns, by __@p0 the highest rate__ that they reached
columns h=310 max=70
- @p1 green 12% or less | ((@p1b 68%))
- @p2 gray 22% | ((@p2b=black 21%))
- @p3 gray 24% | ((@p3b=black 7%))
- @p4 gray More than 24% | ((@p4b=black 3%))
text @p5 Fewer than __@p5b 1 return in 100__ reached 37%
small Rounded, from IRS Statistics of Income, Table 3.4, tax year 2023
--- @pp
# Two things the chart __@ti2 does not say__
buckets h=210
- @p6 ![ladder] A return that reaches 37%
  - @p6b It __@p6c still has // the lower layers__
- @p7 ![coins] The returns that are missing
  - @p7b Taxed at __@p7c* special rates__, // such as those for gains
```

So how high do most people go? The IRS sorted the returns for 2023 by [p0] the highest rate that each one reached. [p1] About [p1b] two thirds of them stopped [ti1] at 12% or lower. [p2] About [p2b] 21% stopped at 22%, as Bram did. [p3] For [p3b] 7%, the top was 24%. [p4] For [p4b] 3%, it was higher, [p5] and fewer than [p5b] 1 return in 100 reached 37%. [pp] There are [ti2] two things to add. [p6] A return that reaches 37% [p6b] [p6c] still has all the lower layers. [p7] And the chart doesn't add up to a full 100%, [p7b] because some returns were taxed at [p7c] special rates, such as the ones for long-term gains. Those come next.

## Long-term gain goes on top (top)

```screen
# Meet Della, who __@ti1 sold some stock__
[left 38]
image della 1:1 w=520 | @de Della
[right]
list plain
- @de2 She teaches swimming, and she is __@de3 single__
- @o1 Ordinary income: __@o1b $34,450__
- @g1 Gain on some stock: __@g1b $25,000__
- @g2 She held it for more than a year: __@g2b* long-term__
small Her income is after the standard deduction
--- @uu
# Ordinary income __@ti2 goes in first__
svg h=600
<g data-at="u1" data-fx="fade"><column x="440" y="243" width="300" height="327" class="gray" /></g>
<g data-at="u1"><text x="405" y="396" text-anchor="end" ring="u1b=black">$34,450</text><text class="ax" x="405" y="442" text-anchor="end">Her pay</text></g>
<g data-at="u1"><picture name="pay-stubs" x="95" y="510" width="190" height="190" /></g>
<g data-at="u2"><text x="775" y="416" hl="u2b">10%, then 12%</text></g>
<g data-at="u3" data-fx="fade"><column x="440" y="0" width="300" height="238" class="green" /></g>
<g data-at="u3"><text x="405" y="108" text-anchor="end" ring="u3b">$25,000</text><text class="ax" x="405" y="154" text-anchor="end">Her gain</text></g>
<g data-at="u3"><picture name="shares" x="95" y="216" width="190" height="190" /></g>
<g data-at="u4"><text x="775" y="128" hl="u4b">Always on top</text></g>
<g data-at="u5"><text class="ax" x="1134" y="128" hl="u5b">Even if she sold it first</text></g>
--- @ll
# Then draw __@ti3 a line__ through the gain
svg h=600
<picture name="shares" x="95" y="216" width="190" height="190" /><picture name="pay-stubs" x="95" y="510" width="190" height="190" />
<column x="440" y="243" width="300" height="327" class="gray" /><text x="405" y="396" text-anchor="end">$34,450</text><text class="ax" x="405" y="442" text-anchor="end">Her pay</text>
<column x="440" y="100" width="300" height="138" class="green" /><column x="440" y="0" width="300" height="90" class="green" />
<text x="405" y="108" text-anchor="end">$25,000</text><text class="ax" x="405" y="154" text-anchor="end">Her gain</text>
<g data-at="n1" data-fx="fade"><path d="M416 95H1110" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /></g>
<g data-at="n1"><text x="1134" y="108" ring="n1b">$49,450</text></g>
<g data-at="n2"><text x="775" y="186" hl="n2b">Below it: 0%</text></g>
<g data-at="n3"><text x="775" y="58" hl="n3b">Above it: 15%</text></g>
<g data-at="n4"><text class="ax" x="1134" y="162" hl="n4b=yellow">Not $50,400</text></g>
<g data-at="n5"><text class="ax" x="1134" y="216" hl="n5">A schedule of its own</text></g>
--- @hh
# Most long-term gain has __@ti4* three rates__
table Taxable income in 2026 | Single | Joint return
- @h1 __@h1b 0%__, up to | __@h1c $49,450__ | __@h1d $98,900__
- @h2 __@h2b 15%__, up to | __@h2c 545,500__ | 613,700
- @h3 __@h3b 20%__, above that | No limit | No limit
text @h4 The question __@h4b gives you these amounts__, too
small Up to 25% for depreciation on real estate, and up to 28% for coins and art
```

Now meet [de] Della. [de2] She teaches swimming, and [de3] she's single, too. [o1] After the standard deduction, she has [o1b] $34,450 of ordinary income from her job. [g1] And she [ti1] sold some stock, at a gain of [g1b] $25,000. [g2] She'd held it for more than a year, so it's [g2b] a long-term gain, with lower rates of its own. [uu] [u1] Her pay, [u1b] the ordinary income, [ti2] goes in first. [u2] It fills the brackets from the bottom, at [u2b] 10%, and then 12%. [u3] The [u3b] long-term gain [u4] goes on [u4b] top, [u5] even if she [u5b] sold the stock in January, before she'd earned any pay. [ll] Then draw [ti3] a line. [n1] For a single person, it's at [n1b] $49,450 of taxable income. [n2] The part of the gain below the line is taxed at [n2b] 0%. [n3] The part above it is taxed at [n3b] 15%. [n4] And be careful. It isn't at [n4b] $50,400, where the 12% bracket ends. [n5] Long-term gain has a schedule of its own. [hh] For most of them, there are [ti4] three rates. [h1] [h1b] 0%, up to [h1c] $49,450, or [h1d] $98,900 on a joint return. [h2] Then [h2b] 15%, all the way up to [h2c] $545,500. [h3] And [h3b] 20% above that. [h4] Here, too, the question [h4b] gives you the amounts.

## Work out Della's tax (della)

```screen
# How much of the gain is taxed __@ti1 at 0%__?
eq @s1 ((@s1x=black $49,450)) - ((@s1y=black $34,450)) | @s1b = ((@s1c $15,000)) of room
stack @s2 max=25000 Della's gain: $25,000
- @s2 green 15000 __@s2b $15,000__ ;; Taxed at 0%
- @s3 gray 10000 __@s3b $10,000__ ;; Taxed at 15%
--- @tb
# Now add up __@ti2 Della's whole tax__
table The layer | Income | Rate | Tax
- @y1 Pay | $12,400 | 10% | __@y1b $1,240__
- @y2 Pay | 22,050 | 12% | __@y2b 2,646__
- @y3 Gain | 15,000 | 0% | __@y3b 0__
- @y4 Gain | 10,000 | 15% | __@y4b 1,500__
- (total) @y5 __@y5+0.1=arrow Della's tax__ | $59,450 | | ((@y5b $5,386))
--- @mm
# Two ways to __@ti3=yellow get it wrong__
table If you got | You put
- @q1 ((@q1b=black $3,886)) | The gain __@q1c=yellow at the bottom__, so all of it is at 0%
- @q2 ((@q2b=black $7,636)) | __@q2c=yellow All of the gain__ at 15%
```

So how much of her gain is taxed [ti1] at 0%? [s1] The line is at [s1x] $49,450, and her pay fills the stack up to [s1y] $34,450. [s1b] So there's room for [s1c] $15,000. [s2] That part of the gain is [s2b] taxed at 0%. [s3] The other [s3b] $10,000 is taxed at 15%. [tb] Now add up [ti2] the whole tax. [y1] The first layer of her pay costs [y1b] $1,240. [y2] The rest of it, at 12%, costs [y2b] $2,646. [y3] $15,000 of gain costs [y3b] nothing. [y4] And the last $10,000 costs [y4b] $1,500. [y5] That's [y5b] $5,386. [mm] There are [ti3] two ways to get this wrong. [q1] If you got [q1b] $3,886, you put the gain [q1c] at the bottom, where all of it would be free. [q2] If you got [q2b] $7,636, you forgot the line, and taxed [q2c] all of it at 15%.

## Change one fact (change)

```screen
# Della works more, and earns __@ti1 $5,000 more__
[left 38]
image late-class 1:1 w=500
[right]
list plain
- @z1 Ordinary income: __@z1b $39,450__
- @z2 The gain is __@z2b still $25,000__
- @z3 What happens to __@z3b the tax on the gain__?
--- @vv
# Her pay __@ti2 pushes the gain up__
svg h=640
<path d="M0 572H1240" stroke="var(--text)" stroke-width="3" />
<column x="60" y="270" width="300" height="300" class="gray" /><column x="60" y="139" width="300" height="127" class="green" /><column x="60" y="52" width="300" height="83" class="green" />
<text class="ax" x="60" y="620">Before</text>
<path d="M36 137H1240" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text class="ax" x="1262" y="149">$49,450</text>
<text x="392" y="214">$15,000 at 0%</text><text x="392" y="104">$10,000 at 15%</text><text x="392" y="434">$34,450</text>
<g data-at="v1" data-fx="fade"><column x="800" y="226" width="300" height="344" class="gray" /></g><g data-at="v1"><text class="ax" x="800" y="620">After</text><text x="1132" y="410" ring="v1b=black">$39,450</text></g>
<g data-at="v2" data-fx="fade"><column x="800" y="139" width="300" height="83" class="green" /><column x="800" y="8" width="300" height="127" class="green" /></g>
<g data-at="v3"><text x="1132" y="204" hl="v3b">$10,000 at 0%</text></g>
<g data-at="v4"><text x="1132" y="84" hl="v4b">$15,000 at 15%</text></g>
--- @cst
# The extra $5,000 costs her __@ti3 twice__
buckets h=200
- @j1 ![pay-stubs] $5,000 more pay
  - @j1c Taxed at 12%: __@j1b $600__
- @j2 ![shares] $5,000 of gain
  - @j2c Now at 15%, not 0%: __@j2b $750__
eq @j3 $600 + $750 | = ((@j3b $1,350))
--- @rm
# It depends on how much __@ti4 other income__ she has
table Her ordinary income | Gain at 0% | Gain at 15%
- @i1 __@i1b $20,000__ | @i1 __@i1c* $25,000__ | @i1 0
- @i2 __@i2b $34,450__ | @i2 15,000 | @i2 $10,000
- @i3 __@i3b $60,000__ | @i3 0 | @i3 __@i3c* 25,000__
```

Now change one fact. [z1] Della teaches more classes, and her pay goes up by [ti1] $5,000, to [z1b] $39,450. [z2] Her gain is [z2b] still $25,000. [z3] So does [z3b] the tax on the gain change? [vv] Yes. [v1] Her pay takes [v1b] more room at the bottom, [v2] and it [ti2] pushes the gain up. The line stays where it is. [v3] Now only [v3b] $10,000 of the gain is below it, [v4] and [v4b] $15,000 is above. [cst] So the extra pay [ti3] costs her twice. [j1] It's taxed itself, [j1c] at 12%, which is [j1b] $600. [j2] And it moves $5,000 of her gain above the line, [j2c] from 0% to 15%. That's [j2b] $750 more. [j3] Together, that's [j3b] $1,350. [rm] So always look at [ti4] the ordinary income first. [i1] With only [i1b] $20,000 of it, the whole gain fits under the line, and [i1c] all of it is taxed at 0%. [i2] With [i2b] $34,450, she had some of each. [i3] With [i3b] $60,000, there's no room left, and [i3c] all of it is taxed at 15%.

## What else goes on top (kinds)

```screen
# What goes __@ti1 on top__, and what does not?
buckets h=200
- @f1 ![shares] On top, at lower rates
  - @f1 __@f1b* Net capital gain__: long-term gain, // less any net short-term loss
  - @f2 __@f2b* Qualified dividends__
- @f3 ![calendar] In the stack with her pay
  - @f3 __@f3b=yellow* Short-term gain__
  - @f4 Interest, and __@f4b other dividends__
--- @sh
# What if she had held the stock __@ti2 for one year or less__?
cap Della's tax, with $25,000 of gain
columns h=360 $
- @x4 gray Short-term | ((@x4b=black 7791))
- @x5 green Long-term | ((@x5b 5386))
text @x6 Waiting saved her __@x6b $2,405__
--- @am
# A second count can __@ti3 add tax__
[left 38]
image two-forms 1:1 w=480
[right]
big @am1 __@am1b* Alternative minimum tax__ (AMT)
list plain
- @am2 The tax again, with // __@am2b fewer deductions__
- @am3 Two rates: __@am3b 26%, then 28%__
- @am4 Is it higher than the regular tax? // __@am4b* Pay the difference, too__
--- @ex
# Most people are protected by __@ex0 an exemption__
chart h=360 left=130 x=0..800 y=0..90:45 $ xt="0 $0, 250 $250, 500 $500, 680 $680"
- @ex1 line green 0,90.1 500,90.1 680.2,0 800,0 at=180,55 to=300 ;; $90,100 is exempt
- @ex2 (ring@ex2b) dot dark 500,90.1 at=540,78 ;; $500,000
small Single, 2026, in thousands. On a joint return, it starts to shrink at $1,000,000.
text @ex3 Then $1 more of income takes away __@ex3b* 50 cents__ of it
```

So what goes [ti1] on top? [f1] First, [f1b] net capital gain. That's her long-term gain, less any net short-term loss. [f2] And [f2b] qualified dividends, which use the same line and the same three rates. [f3] A [f3b] short-term gain stays off the top. It goes in with her pay, [f4] and so do interest, and [f4b] dividends that aren't qualified. [sh] So say that Della had sold her stock [ti2] after one year or less. [x4] The gain would go through the ordinary brackets, and her tax would be [x4b] $7,791, [x5] instead of [x5b] $5,386. [x6] Waiting saved her [x6b] $2,405. [am] And for some people, there's [ti3] a second count. [am1] It's the [am1b] alternative minimum tax, or AMT. [am2] They work out the tax again, with [am2b] fewer deductions, [am3] at [am3b] 26%, and then 28%. Long-term gains keep their lower rates. [am4] If the answer is higher than the regular tax, they [am4b] pay the difference, too. [ex] Most people never pay it, because [ex0] an exemption protects them. [ex1] In 2026, that's the first $90,100 for a single person. [ex2] But above [ex2b] $500,000, or $1,000,000 on a joint return, it starts to shrink. [ex3] Every extra dollar takes away [ex3b] 50 cents of it, until it's gone.

## The stack on one screen (recap)

```screen
# __@ti1 Work from the bottom up__
recap
- @k5 :wallet: Taxable income | __@k5b* After the deductions__, not AGI
- @k6 :layers: Ordinary income first | Each layer __@k6b* at its own rate__
- @k7 :arrow-up-to-line: Marginal rate | Only for __@k7b* the next dollar__
- @k8 :percent: Average rate | __@k8b* All of the tax__, over all of the income
- @k9 :trending-up: Long-term gain | __@k9b* On top__, with qualified dividends
- @k10 :separator-horizontal: The line through it | __@k10b* 0% below__, 15% above, then 20%
```

Here's the order, and you [ti1] work from the bottom up. [k5] Start with taxable income, [k5b] after the deductions. [k6] Put in the ordinary income first, and tax each layer [k6b] at its own rate. [k7] The marginal rate is only for [k7b] the next dollar. [k8] The average rate is [k8b] all of the tax, over all of the income. [k9] Then put long-term gains and qualified dividends [k9b] on top. [k10] And find the line: [k10b] 0% below it, and 15% above it, until the 20% rate starts.

## Where to go next (outro)

[links] So when somebody tells you what bracket they're in, remember that it's only their top layer. [next] In the next video, we'll take credits off this tax, for children, for care, and for college, and see which ones can pay a family back. [date] Watch this one again first, if any of it was shaky.
