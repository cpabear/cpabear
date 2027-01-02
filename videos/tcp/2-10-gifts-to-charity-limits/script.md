---
number: 2.10
title: Gifts to charity: limits, // foundations, and bargain sales
subtitle: What counts, how much fits, and who receives it
bear: scale
voice: Boyd
spoken: shine
strip: What counts | How much fits | Foundations | Bargain sales
---

## Why not all $80,000? (hook)

```screen
# A gift to charity isn't __@ti1=yellow always a full deduction__
[left 40]
image shares 1:1 w=460
[right]
table Nora's gift of stock, in 2026 | Amount
- @a What it's worth | __@a1 $80,000__
- @b What she deducts this year | ((@b1=black $59,000))
--- @four
# Ask four __@ti2 questions__
[left 38]
image scale 1:1 w=450
[right]
list numbers
- @q1 What did you give?
- @q2 __@q2b How much fits__ this year?
- @q3 Who gets it?
- @q4 __@q4b What came back__?
```

When you give something to charity, you can't always [ti1] deduct all of it. Nora gave a library some stock. [a] It's worth [a1] $80,000, and she's had it for years. [b] And this year, she can only deduct [b1] $59,000. Why? [four] To get it right, you ask four [ti2] questions. [q1] What did you give? Some gifts count for less than they're worth. [q2] How much of it fits [q2b] this year? That depends on your income. [q3] Who gets it? It could be a public charity, or a family's own foundation. [q4] And did [q4b] anything come back to you, like money? [title] In this video, we'll go through all four: [value] what counts, [limits] how much fits, [floor] the new cuts that start in 2026, [foundation] private foundations, [bargain] and bargain sales.

## What counts: value or cost (value)

```screen
strip 1
# When can you deduct __@ti1 what it's worth__?
stairs
- @q1 Is it worth more // than you paid? | @q1c No > Sell it
- @q2 Have you had it // over a year? | @q2c No > What you paid
- @q3 If it's a thing, // will they use it? | @q3c No > What you paid
- @q4 (end) Deduct // what it's worth
--- @gifts
# Three gifts, and __@ti2 three answers__
table What Nora gives | She paid | It's worth | It counts as
- @g1 Kodiak Corp. stock, 4 years | $24,000 | $80,000 | ((@d1 $80,000))
- @g2 Grizzly Inc. stock, __@h8=yellow 8 months__ | 10,000 | 16,000 | ((@d2=black $10,000))
- @g3 A painting, for a hospital to sell | 8,000 | 22,000 | ((@d3=black $8,000))
--- @museum
# The same painting, __@ti3 two charities__
buckets h=210
- @m1 ![painting-sale] A hospital sells it
  - @m2 Deduct __@m2b=yellow what she paid: $8,000__
- @m3 ![museum-banner] A museum hangs it
  - @m4 Deduct __@m4b* what it's worth: $22,000__
--- @apb
# Over $5,000? __@ti4 Somebody has to price it__
cards h=260
- @ap ![painting] A painting, or land ;; Needs __@ap2* a qualified appraisal__
- @ap3 ![shares] Stock that trades ;; No appraisal: // __@ap4 the price is public__
```

Start with what counts. Sometimes you deduct [ti1] what the gift is worth, and sometimes, only what you paid for it. [q1] So first, is it worth more than you paid? [q1c] If your stock is down, don't give it away. Sell it, take the loss, and give the cash. [q2] Have you had it for more than a year? [q2c] If not, you only deduct what you paid. [q3] And if it's a thing, like a painting, will the charity use it in its work? [q3c] If it's just going to sell it, you only deduct what you paid. [q4] If it gets past all three, you deduct what it's worth, and nobody ever taxes the gain. [gifts] So here are [ti2] three gifts from Nora. [g1] She's had her Kodiak stock for four years, so it counts as [d1] $80,000. [g2] She's only had Grizzly for [h8] eight months, so that's the [d2] $10,000 that she paid. [g3] And she gives a hospital a painting, and the hospital will sell it. So it's [d3] $8,000. [museum] But it matters [ti3] who gets that painting. [m1] The hospital sells it, [m2] so she only deducts [m2b] $8,000. [m3] If she gives it to a museum, and they hang it on the wall, [m4] she deducts [m4b] $22,000. [apb] Either way, she's deducting more than $5,000. So [ti4] somebody has to say what it's really worth. [ap] For a painting, or for land, she needs [ap2] a qualified appraisal. [ap3] For stock that trades on an exchange, she doesn't, because [ap4] anybody can look up the price.

## How much fits this year (limits)

```screen
strip done 1 @c60 Value or cost
strip 2 @lm
# Each kind of gift has a limit: __@ti1 a share of your AGI__
columns h=330 % max=70
- @c60 Cash, // to a charity | ((@p60=black 60%))
- @c50 Property, at // what you paid | ((@p50=black 50%))
- @c30 Stock or land, // at its value | ((@p30=black 30%))
- @c20 Stock or land, to // a foundation | ((@p20=black 20%))
--- @cap
# Nora's AGI is $200,000, so __@ti2 her limit is $60,000__
stack max=80000 Her gift of Kodiak Corp. stock: $80,000
- @alw green 60000 __@v60 $60,000__ ;; Fits this year: 30% of AGI
- @cfw (hatch) 20000 __@v20 $20,000__ ;; Too much
--- @fwd
# The rest __@ti3 waits, for up to five years__
timeline 2025.5..2031.7 pad=80
- @y0 2026 2026: the gift
- @y1 2027 2027
- @y1 2028 2028
- @y1 2029 2029
- @y1 2030 2030
- @y2 2031 2031: the last year
- @y1 span green 2026.5..2031.5 __@y1b $20,000__ left to use
text @y3 It keeps __@y3b* its own 30% limit__
--- @el
# Or she can __@ti4 choose what she paid__, and a 50% limit
cap @e0 The new limit: 50% of $200,000, or __@e0b $100,000__
table The same $80,000 of stock | If she paid $24,000 | If she paid $72,000
- @e1 At its value, this year | $60,000 | $60,000
- @e2 At what she paid, this year | ((@e2b=black $24,000)) | ((@e2c $72,000))
text @e3 She gives up __@e3b=yellow* the rest for good__
```

Next, how much of it fits? [lm] There's a limit for every kind of gift, and it's [ti1] a share of your adjusted gross income, your {AGI|A G I}. [c60] Cash to a public charity has the highest one, [p60] 60%. [c50] If you give property, and you only get to deduct what you paid, it's [p50] 50%. [c30] If it's stock or land that you've had for over a year, and you deduct what it's worth, it's [p30] 30%. [c20] And if that goes to a private foundation, it's [p20] 20%. [cap] Now, Nora's {AGI|A G I} is $200,000. She gave stock to a library, at its value, so [ti2] 30% is $60,000. [alw] That's [v60] how much fits this year, [cfw] and the other [v20] $20,000 is too much. [fwd] She doesn't lose it. [ti3] It waits. [y0] She gave it in 2026, [y1] so she can use [y1b] the $20,000 in any of the next five years, [y2] through 2031. [y3] But it keeps [y3b] the same 30% limit. [el] There's one more choice. She can [ti4] deduct only what she paid, [e0] and then her limit goes up to 50%. That's [e0b] $100,000. Is that better? [e1] The regular way, she gets $60,000 this year. [e2] She paid $24,000, so if she chooses that, she only gets [e2b] $24,000. But say that she'd paid $72,000. Then she gets [e2c] all $72,000 now. [e3] She gives up [e3b] the rest for good, so it only makes sense if the stock hasn't gone up much.

## Two cuts that start in 2026 (floor)

```screen
# First cut: __@ti1 half a percent of AGI__
cap @s0 New in 2026, __@s0b if you itemize__
table Nora, with AGI of $200,000 | Amount
- @s1 The gift that fits | $60,000
- @s2 The first 0.5% of AGI | __@s2b=yellow (1,000)__
- (total) @s3 She deducts | ((@s3b $59,000))
text @s4 She is over a limit, so the __@s4b $1,000 waits, too__: __@s4c* $21,000__ in all
--- @ni
# No itemizing? __@ti2 Cash still counts__
[left 38]
image donation-jar 1:1 w=450
[right]
table With the standard deduction | Up to
- @n1 Single | ((@n1b $1,000))
- @n2 Joint return | ((@n2b $2,000))
text @n3 Not for stock, and __@n3b=yellow* not for a donor-advised fund__
--- @top
# Second cut: __@ti3 for the 37% bracket__
table A couple with a lot more income | 2026
- @t1 Taxable income | $800,000
- @t2 Add back itemized deductions | 74,000
- @t3 Where the 37% bracket starts | __@t3b (768,700)__
- (total) @t4 Over the line by | ((@t4b=black $105,300))
text @t5 Use the __@t5b* smaller number: $74,000__
--- @cut
# They lose __@ti4 2/37__, so a dollar saves __@k6* 35 cents__
bridge h=330 $ max=80000
- @b1 (start) Itemized // deductions | 74000
- @b2 2/37 of it | ((@b2b=black -4000))
- @b3 (total) They deduct | ((@b3b 70000))
eq @k1 37% × $70,000 = __@k2 $25,900__ | @k3 = __@k4 35% of $74,000__
```

So [s1] $60,000 of her gift fits this year, but she deducts $59,000. What happened to the other $1,000? [s0] Starting in 2026, [s0b] if you itemize, [ti1] the first half a percent of your {AGI|A G I} doesn't count. [s2] So take off half a percent of $200,000. That's [s2b] $1,000. [s3] And there's [s3b] $59,000. Most of the time, that $1,000 is just gone. [s4] But when you're over one of the limits, [s4b] it waits with the rest. So she carries [s4c] $21,000 to next year. [ni] And what if you don't itemize? Then [ti2] you can still deduct some cash. [n1] It's up to [n1b] $1,000 if you're single, [n2] and [n2b] $2,000 on a joint return. [n3] It has to be cash, and it can't go to [n3b] a donor-advised fund. [top] The second cut is only for [ti3] the 37% bracket. Here's a couple with a lot more income than Nora. [t1] Their taxable income is $800,000, [t2] and you add back their $74,000 of itemized deductions. [t3] On a joint return, the 37% bracket starts at [t3b] $768,700. [t4] So they're [t4b] $105,300 over. [t5] You take the smaller one, the deductions or the amount over the line, and that's [t5b] $74,000. [cut] Then they lose [ti4] two thirty-sevenths of it. [b1] So from $74,000, [b2] you take off [b2b] $4,000, [b3] and they deduct [b3b] $70,000. [k1] At 37%, that saves them [k2] $25,900. [k3] And it's the same as [k4] 35% of the whole $74,000. So at the top, a dollar of deductions saves [k6] 35 cents, and not 37.

## Public charity or private foundation (foundation)

```screen
strip done 2 @fm Limits, then cuts
strip 3 @fm
# What is __@ti5 a private foundation__?
[left 42]
image foundation-grant 1:1 w=500
[right]
list plain
- @o1 Most of its money is from __@o1b one family__
- @o2 It __@o2b gives out money__, // and runs no school or hospital
- @o3 So the rules are __@o3b=yellow* tighter__
--- @tw
# A family's own foundation has __@ti1=yellow lower limits__
buckets h=200
- @p1 ![hospital] Public charity
  - @p2 Cash: up to __@p2b 60%__
  - @p3 Stock or land: __@p3b* its value__, // up to 30%
- @f1 ![family-foundation-board] Private foundation
  - @f2 Cash: up to __@f2b 30%__
  - @f3 Stock or land: __@f3b=yellow* what you paid__, // up to 20%
--- @ex
# One exception: __@ti2 stock that trades__
[left 40]
image shares 1:1 w=460
[right]
big @x1 Qualified appreciated stock
list plain
- @x2 It trades on __@x2b an exchange__
- @x3 You had it for __@x3b more than a year__
- @x4 You deduct __@x4b* what it's worth__, // up to 20% of AGI
- @x5 Only for up to __@x5b 10% of the company__
--- @match
# So the __@ti3 stock__ goes there, and __@ti4 the land to a charity__
table Each worth $30,000 | The right way | The other way
- @w1 Polar Inc. stock | @w5 $30,000 | @w7 $30,000
- @w2 Land that cost $12,000 | @w6 30,000 | @w8 __@w2b=yellow 12,000__
- (total) @w3 What counts | ((@w3b $60,000)) | ((@w4=black $42,000))
```

Next, who gets it? [fm] Some families have their own [ti5] private foundation. [o1] Most of the money comes from [o1b] one family, and the family runs it. [o2] And usually, it doesn't run a school or a hospital. It just [o2b] gives out money. The exam calls that a private nonoperating foundation. [o3] So the rules are [o3b] tighter. [tw] Look at the two next to each other. [p1] With a public charity, [p2] your limit on cash is [p2b] 60%. [p3] And for stock or land that you've had for over a year, you deduct [p3b] what it's worth, up to 30%. [f1] With a private foundation, [ti1] it's all lower. [f2] Your limit on cash is [f2b] 30%. [f3] And for stock or land, you only deduct [f3b] what you paid, and the limit's 20%. [ex] But there's [ti2] one exception, and the exam likes it. [x1] It's called qualified appreciated stock. [x2] It has to trade on [x2b] an exchange, [x3] and you've had it for [x3b] more than a year. [x4] Then you deduct [x4b] what it's worth, even at a private foundation. The 20% limit is still there. [x5] And that only works for up to [x5b] 10% of the company, counting what your family gave. [match] So say that Nora wants to give to both. [w1] She's got Polar stock, [w2] and some land that cost her $12,000. They're worth $30,000 each. [ti3] The stock goes to the foundation, [w5] and she deducts all of it. [ti4] The land goes to a charity, [w6] and she deducts all of that, too. [w3] That's [w3b] $60,000. [w7] If she turns it around, [w8] the land only counts as [w2b] $12,000, and she's down to [w4] $42,000.

## When money comes back (bargain)

```screen
strip done 3 @bg Stock goes there
strip 4 @bg
# She sells land to a charity, __@ti1 for less than it's worth__
[left 42]
image half-price-for-charity 1:1 w=500
[right]
table Nora's land, held 6 years | Amount
- @b1 What it's worth | __@b1b $100,000__
- @b2 What the shelter pays her | __@b2b 40,000__
- @b3 What she paid for it | __@b3b 40,000__
text @b4 No gain? __@b4b=yellow* There is one__
--- @split
# Split her cost __@ti2 the same way as the land__
stack max=100000 The land: $100,000
- @s1 green 40000 __@s1b $40,000__ ;; Sold: 40%
- @s2 gray 60000 __@s2b $60,000__ ;; Given: 60%
stack max=40000 What she paid: $40,000
- @s3 green 16000 __@s3b $16,000__ ;; 40%, for the sale
- @s4 gray 24000 __@s4b $24,000__ ;; 60%, for the gift
--- @two
# She has a gain __@ti3 on the part that she sold__
table The sale | Amount
- @g1 The price | $40,000
- @g2 The cost that goes with it | (16,000)
- (total) @g3 Taxable gain | ((@g3b=black $24,000))
--- @dd
# And a deduction __@ti5 for the part that she gave__
cap @g7 Her 30% limit is __@g7b $60,000__, so it fits
table Her only gift this year | Amount
- @g4 The part that she gave | __@g4b $60,000__
- @g5 The first 0.5% of AGI | (1,000)
- (total) @g6 She deducts | ((@g6b $59,000))
--- @mort
# A mortgage __@ti4 counts as money, too__
[left 40]
image pinned-loan 1:1 w=460
[right]
list plain
- @m1 She gives the land away, // with __@m1b a $40,000 mortgage__
- @m2 The charity __@m2b takes over the loan__
- @m4 She __@m4b doesn't owe it__ anymore
- @m3 Same gain: __@m3b=yellow* $24,000__
```

And the last one. What if something comes back to you? [bg] Nora has some land, and an animal shelter wants it. [b1] It's worth [b1b] $100,000. [b2] She sells it to them for only [b2b] $40,000, so it's [ti1] part sale and part gift. That's called a bargain sale. [b3] And she paid [b3b] $40,000 for it, years ago. So she just gets her money back, and there's no gain, right? [b4] No, [b4b] there is one. [split] You have to [ti2] split her cost the same way as the land. [s1] She sold [s1b] 40% of it, [s2] and she gave away [s2b] the other 60%. [s3] So 40% of her cost goes with the sale, and that's [s3b] $16,000. [s4] The other [s4b] $24,000 goes with the gift. [two] So she's got two things on her return. The first one is a gain, [ti3] on the part that she sold. [g1] She got $40,000, [g2] and the cost that goes with it is $16,000, [g3] so she has a taxable gain of [g3b] $24,000. [dd] The second one is a deduction, [ti5] for the part that she gave. [g4] That's [g4b] $60,000. Say that it's her only gift this year. [g7] Her 30% limit is [g7b] $60,000, too, so it just fits. [g5] Take off the first half a percent, [g6] and she deducts [g6b] $59,000. [mort] Now here's the trap. [ti4] A mortgage counts as money, too. [m1] Say that she gives the land away for nothing, but it has [m1b] a $40,000 mortgage on it, [m2] and the charity [m2b] takes over the loan. Nobody handed her a check. [m4] But she [m4b] doesn't owe that $40,000 anymore, so it's the same as getting paid. [m3] She has the same [m3b] $24,000 gain.

## Four questions for every gift (recap)

```screen
strip off
# Before you price a gift, __@ti1 ask these__
recap
- @r1 :gift: What did you give? | @r1b Its value, or __@r1c* only what you paid__
- @r2 :percent: How much fits? | @r2b 60%, 50%, 30%, or 20%. // __@r2c* The rest waits five years__
- @r3 :scissors: What gets cut? | @r3b __@r3c* The first 0.5% of AGI__
- @r4 :landmark: Who gets it? | @r4b To a foundation, __@r4c* stock that trades__
- @r5 :arrow-left-right: What came back? | @r5b __@r5c* Split your cost__
```

So for every gift, [ti1] ask these. [r1] What did you give? [r1b] You deduct its value, [r1c] or only what you paid. [r2] How much fits? [r2b] The limit is 60, 50, 30, or 20%, [r2c] and the rest waits for up to five years. [r3] What gets cut? [r3b] [r3c] The first half a percent of {AGI|A G I}, and a little more at the very top. [r4] Who gets it? [r4b] If it's a family's foundation, [r4c] give it stock that trades. [r5] And what came back? [r5b] If you got money, or a mortgage went away, [r5c] split your cost.

## Where to go next (outro)

[links] So that's what a gift does to your tax. [next] Next, say you own part of a business. You put in some money, it borrowed more, and now there's a big loss. How much of that could you really lose? That's the next limit on your deductions, and we'll see it in the next video. [date] Give it a day, then look again.
