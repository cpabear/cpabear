---
number: 10.4
title: Buying back shares: // sale or dividend
subtitle: Count the whole family's stock
bear: pie
voice: Brendon
spoken: shine
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## A $25,000 argument (hook)

```screen
# A company buys back __@a0 its own shares__
[left 38]
image company-buys-its-shares 1:1 w=500
[right]
big @a1 This is called __@a1b a redemption__
list plain
- @a2 Is it a sale, with __@a2b* only the gain__ taxed?
- @a3 Or a dividend, with __@a3b=yellow* all the cash__ taxed?
--- @da
# The Supreme Court decided one __@b0 in 1970__
[left 38]
image courthouse 1:1 w=460
[right]
table United States v. Davis | Amount
- @b1 What Davis paid for the shares | @b1b $25,000
- @b2 What the company paid back | @b2b $25,000
- @b3 Taxed, if it was a sale | @b3b $0
- @b4 Taxed, if it was a dividend | @b4b ((@b4c=black $25,000))
text @b5 The Court said __@b5b=yellow* it was a dividend__
```

When a company buys back [a0] its own shares, [a1] it's called [a1b] a redemption. [a2] Is that a sale, where you're taxed on [a2b] only the gain? [a3] Or is it a dividend, where you can be taxed on [a3b] all of the cash? [da] The Supreme Court decided one of these [b0] in 1970. [b1] A man named Davis had paid [b1b] $25,000 for some preferred shares. [b2] His company bought them back, [b2b] for the same $25,000. [b3] He called it a sale, with no gain, [b3b] so nothing was taxed. [b4] The IRS called it a dividend, [b4b] and taxed [b4c] all of it. [b5] And the Court said [b5b] it was a dividend. His family was a big reason. [title] In this video, a father sells shares back to the family company. We'll see [stakes] why it matters, and how the main test works, [alone] first with his own shares, [family] and then with his daughter's. We'll see how [close] a few more shares can change the answer. Then come [other] the other ways to pass: [leave] he can leave, [shrink] or the company can shrink.

## Why it matters (stakes)

```screen
# Leo sells 400 shares back __@c0 for $400,000__
[left 38]
image retired 1:1 w=460
[right]
big @c1 Leo runs Koala Inc., and wants __@c1b to slow down__
list plain
- @c2 The 400 shares cost him __@c2b $40,000__
- @c3 Say his rate is __@c3b 20%__, for a gain or a dividend
--- @ta
# A dividend ignores __@d0=yellow what he paid__
table Leo's 400 shares | If it's a sale | If it's a dividend
- @d1 Cash | @d1b $400,000 | @e1 $400,000
- @d2 What he paid | @d2b (40,000) | @e2 __@e2b=yellow* 0__
- (total) @d3 Taxed | @d3b $360,000 | @e3 $400,000
- @d4 Tax at 20% | @d4b ((@d4c $72,000)) | @e4 ((@e4b=black $80,000))
--- @ba
# Two more reasons __@f0 to want a sale__
list plain
- @f1 In a dividend, the $40,000 __@f1b moves to the shares he keeps__
- @f2 So he can still use it, __@f2b but only later__
- @f3 An old capital loss __@f3b* can cover a gain__
- @f4 Of a dividend, it covers __@f4b=yellow* only $3,000 a year__
```

Leo runs Koala, which makes tents. He's ready [c1] [c1b] to slow down, so he plans to sell 400 of his shares back to the company, [c0] for $400,000. [c2] Those shares cost him [c2b] $40,000, and that's his basis. [c3] Say that his tax rate is [c3b] 20%, for a gain or for a dividend. [ta] If it's a sale, [d1] he starts with [d1b] $400,000, [d2] takes off [d2b] what he paid, [d3] and he's taxed on [d3b] $360,000. [d4] That's [d4b] [d4c] $72,000 of tax. [e1] If it's a dividend, there's the same cash. Koala has plenty of earnings and profits, so all of it is a dividend. [e2] And a dividend [d0] ignores what he paid. [e2b] He takes off nothing. [e3] He's taxed on the whole $400,000, [e4] and that's [e4b] $80,000. [ba] There are two more reasons [f0] to want a sale. [f1] With a dividend, his $40,000 of basis isn't lost. It [f1b] moves to the shares he keeps. [f2] So he can still use it, [f2b] but only later, when he sells those. [f3] And say that Leo has an old capital loss. It [f3b] can cover a gain. [f4] But of a dividend, it covers [f4b] only $3,000 a year.

## Leo on his own (alone)

```screen
# Koala Inc. has __@g0 1,000 shares__
stack max=1000 Before: Leo, his daughter Opal, and Mira
- @g1 green 600 600 ;; @g1 Leo
- @g2 gray 300 300 ;; @g2 Opal
- @g3 gray 100 100 ;; @g3 Mira
cap @g4 After the buyback: __@g4b 600 shares__
stack max=1000
- @g5 green 200 200 ;; @g5 Leo
- @g6 gray 300 300 ;; @g6 Opal
- @g6 gray 100 100 ;; @g6 Mira
- (hatch) @g7 400 400 ;; @g7 Bought back, so they are gone
--- @te
# Leo's part drops __@h0 to a third__
table Leo's own shares | Before | After
- @h1 His shares | @h1b 600 | @h1c 200
- @h2 All the shares | @h2b 1,000 | @h2c __@h2d=yellow* 600__
- (total) @h3 His part of the company | @h3b 60% | @h3c ((@h3d 33.3%))
text @h7 Divide by __@h7b* the shares that are left__
--- @tp
# The main test has __@hh two parts__
fork
- @h4 Does he have __@h4b less than half__ of the votes? ;; He has 33.3% | No > A dividend
- @h5 Is that __@h5b less than 80%__ of what he had? ;; 80% × 60% = __@h5c 48%__ | No > A dividend
- @v2 (end) A sale
```

So which one is it? The main test asks how much of the company he gives up. [g0] Koala has a thousand shares, and each one has a vote. [g1] Leo has 600. [g2] His daughter, Opal, has 300. [g3] And Mira, who runs the finances, has 100. [g4] After the buyback, there are only [g4b] 600 shares. [g7] The 400 that Koala bought are gone. [g5] Leo has 200, [g6] and the others still have what they had. [te] Now the test. [h1] Leo goes from [h1b] 600 shares [h1c] to 200. [h2] The company goes from [h2b] a thousand [h2c] [h2d] to 600. [h7] That's easy to forget. Always divide by [h7b] the shares that are left. [h3] So he goes from [h3b] 60% [h3c] [h0] to a third, [h3d] 33.3%. [tp] The test has [hh] two parts, and he has to pass both. [h4] Does he have [h4b] less than half of the votes? Yes. [h5] And is that [h5b] less than 80% of what he had before? 80% of 60% is [h5c] 48%, and he's under that, too. [v2] So it's a sale. At least, it is if his own shares are all that count.

## His daughter's shares (family)

```screen
# The law counts Opal's shares __@i0=yellow as Leo's__
stack max=1000 Before: 900 of 1,000
- green 600 600 ;; Leo
- @i1 green 300 300 ;; @i1 Opal counts as Leo
- gray 100 100 ;; Mira
cap @i2 After: __@i2b 500 of 600__
stack max=1000
- @i2 green 200 200 ;; @i2 Leo
- @i2 green 300 300 ;; @i2 Opal counts as Leo
- @i2 gray 100 100 ;; @i2 Mira
--- @ag
# Now his part __@j0=yellow hardly drops__
table Leo's shares and Opal's | Before | After
- @j1 Counted as his | @j1b 900 | @j1c 500
- @j2 All the shares | @j2b 1,000 | @j2c 600
- (total) @j3 His part of the company | @j3b 90% | @j3c ((@j3d=black 83.3%))
--- @fa
# This time, he fails __@j9=yellow both parts__
fork
- @j4 (no) Does he have __@j4b less than half__ of the votes? ;; He has 83.3% | @x1 No > __@x1b=yellow A dividend__
- @j5 Is that __@j5b less than 80%__ of what he had? ;; 80% × 90% = __@j5c 72%__ | @x2 No > __@x2b=yellow A dividend__
- (end) A sale
--- @wh
# Whose shares count __@k0 as Leo's?__
buckets h=210
- @k1 ![family] They count
  - @k1b His wife
  - @k1c His children // and grandchildren
  - @k1d His parents
- @k2 ![elder-bears] They don't
  - @k2b His brothers // and sisters
  - @k2c His grandparents
- @k3 ![ownership-through-a-company] Some count
  - @k3b Shares held by his partnership, // corporation, or trust
--- @dv
# That is how __@l0 Davis lost__
stack max=1000 The 1,000 common shares
- @l1 green 250 250 ;; @l1 Davis
- @l2 green 750 750 ;; @l2 His wife and two children
list plain
- @l3 Before the buyback, all of it __@l3b counted as his__
- @l4 After the buyback, __@l4b=yellow* all of it still did__
```

But they aren't. [i0] The law counts Opal's shares as if they were Leo's. [i1] So he starts with his 600, plus her 300. [i2] After the buyback, he has his 200, plus her 300, [i2b] so 500 out of 600. This is called attribution. [ag] Do the numbers again. [j1] He goes from [j1b] 900 shares [j1c] to 500. [j2] The company still goes from [j2b] a thousand [j2c] to 600. [j3] So he goes from [j3b] 90% [j3c] to [j3d] 83.3%. That [j0] hardly drops at all. [fa] [j4] Does he have [j4b] less than half of the votes? [x1] No, so it's [x1b] a dividend. He only has to miss one part, but he misses [j9] both. [j5] 80% of 90% is [j5c] 72%, and 83.3% [j5b] isn't less than that. [x2] [x2b] So Leo sold two thirds of his stock. But to the tax law, he still has almost all of the company. [wh] So [k0] whose shares do you count? [k1] Count [k1b] his wife's, [k1c] his children's and grandchildren's, [k1d] and his parents'. [k2] Don't count [k2b] his brothers and sisters, [k2c] or his grandparents. [k3] And if he's in [k3b] a partnership, a corporation, or a trust that owns shares, some of those can count, too. [dv] That's [l0] how Davis lost. [l1] He had only 250 of the thousand common shares. [l2] His wife and two children had the other 750. [l3] So before the buyback, all of it [l3b] counted as his. [l4] And after it, [l4b] all of it still did.

## When 20 more shares matter (close)

```screen
# Now the 300 shares are __@m0 his sister's__
[left 38]
image height-chart-rivals 1:1 w=460
[right]
big @m1 A sister's shares __@m1b* do not count__ as his
list plain
- @m2 So use only __@m2b his own 600__
- @m3 And say that Koala Inc. buys back __@m3b only 220__
--- @cl
# At 220 shares, he __@n0=yellow just misses__
eq @n1 380 shares left | @n2 ÷ 780 | @n3 = ((@n3b=black 48.7%))
list ticks
- @n4 (v@n4b) Less than 50%
- @n5 (x@n5b) Less than 48%, which is 80% of his old __@n5d 60%__
--- @tw
# Try it __@o0 with 240 shares__
table Koala Inc. buys back | 220 shares | 240 shares
- @o1 Leo's shares, out of all that are left | 380 of 780 | @o2 360 of 760
- (total) @o3 His part of the company | 48.7% | @o3b ((@o3c 47.4%))
- @o5 Less than 48%? | No | @o5c __@o5b* Yes__
text @o6 So do this math __@o6b* before anybody signs__
```

Let's change the family. Say that those 300 shares belong to [m0] his sister. [m1] Her shares [m1b] don't count as his, [m2] so use only [m2b] his own 600. [m3] And say that Koala buys back [m3b] only 220 of them. [cl] [n1] He has 380 left, [n2] out of 780. [n3] That's [n3b] 48.7%. [n4] It's less than half, [n4b] so the first part is fine. [n5] But he started with [n5d] 60%, and 80% of that is 48%. [n5b] So he [n0] just misses. [tw] Now try it [o0] with 240 shares. [o1] He'd have 360 left, [o2] out of 760. [o3] That's [o3b] [o3c] 47.4%. [o5] And that's [o5c] [o5b] under 48%, so it's a sale. Only 20 more shares changed the answer. [o6] So do this math [o6b] before anybody signs.

## The other ways to pass (other)

```screen
# Pass any one of four, __@p0 and it's a sale__
table The way | What it takes
- @p1 A big enough drop | @p1b Under 50%, and under 80% of before
- @p2 Selling everything | @p2b No shares left, his or his family's
- @p3 A meaningful drop | @p3b It depends on the facts
- @p4 The company shrinks | @p4b It gives up part of its business
--- @na
# The exam uses __@nm their long names__
table In plain words | On the exam
- @na1 A big enough drop | __@na1b Substantially disproportionate__
- @na2 Selling everything | __@na2b Complete termination__
- @na3 A meaningful drop | __@na3b Not essentially equivalent to a dividend__
- @na4 The company shrinks | __@na4b Partial liquidation__
--- @mf
# What is __@q0 a meaningful drop?__
list plain
- @q1 With his sister, Leo went from __@q1b 60% to 48.7%__
- @q2 He lost control, so he __@q2b might win__
- @q3 But he __@q3b=yellow* can't be sure__
- @q4 Davis had __@q4b a good business reason__ for his buyback
- @q5 But his part __@q5b=yellow* never went down__, so he lost
```

That test isn't the only one. There are four ways, and if he passes any of them, [p0] it's a sale. [p1] The big drop is the one that we just did, [p1b] with the numbers. [p2] He can sell everything, [p2b] so no shares are left. [p3] There's a looser test, for a drop that's meaningful, [p3b] and it depends on the facts. [p4] And the last one looks at [p4b] the company, and not at Leo. [na] On the exam, you'll see [nm] their long names. [na1] A big enough drop is called [na1b] substantially disproportionate. [na2] Selling everything is [na2b] a complete termination. [na3] The meaningful drop is called [na3b] not essentially equivalent to a dividend. It only means that the payment isn't really a dividend. [na4] And when the company shrinks, it's [na4b] a partial liquidation. [mf] So what is [q0] a meaningful drop? [q1] With his sister, Leo went from [q1b] 60% to 48.7%. [q2] He can't win a vote alone anymore, so he [q2b] might win with this one. [q3] But he [q3b] can't be sure. [q4] Davis tried it. He had [q4b] a good business reason for the buyback. [q5] But the Court said that the reason doesn't matter. The owner's part has to go down, and his [q5b] never did.

## Selling all of it (leave)

```screen
# Leo sells all 600, __@r0 and Opal stays__
[left 38]
image lastday 1:1 w=460
[right]
list plain
- @r1 Opal is his daughter again, with __@r1b 300 of the last 400__
- @r2 By the family rule, Leo still has __@r2b=yellow* 75%__
- @r3 But he can ask __@r3b* not to count her shares__
- @r4 Then he is at 0%, __@r4b and it's a sale__
--- @me
# He has to __@s0 really leave__
list check
- @s1 He is not an officer, a director, or an employee
- @s2 He gets no shares for __@s2b* 10 years__, unless he inherits them
- @s3 He files an agreement with the IRS
--- @mo
# Two more things __@s6 to know__
[left 38]
image note-for-cash 1:1 w=460
[right]
list plain
- @s4 Koala Inc. __@s4b* can still owe him money__
- @s7 So it can __@s7b pay him over time__
- @s5 Did shares move between him and Opal __@s5b in the last 10 years__?
- @s8 If that was to save tax, he __@s8b=yellow* can't use this__
```

Now say that Opal is his daughter again, and [r0] Leo sells all 600 of his shares. [r1] Opal still has 300, [r1b] out of the 400 that are left. [r2] So by the family rule, he still has [r2b] 75%, and that's no good. But the law has a way out. [r3] If he leaves for good, he can ask [r3b] not to count her shares. [r4] Then he's at zero, [r4b] and it's a sale. [me] But he has to [s0] really leave. [s1] He can't stay on as an officer, a director, or an employee. [s2] For [s2b] ten years, he can't get any shares back, unless he inherits them. [s3] And he has to file an agreement that says so. [mo] And there are two more things [s6] to know. [s4] Koala [s4b] can still owe him money. [s7] So it doesn't need all of the cash now. It can [s7b] pay him over time. [s5] And find out if shares moved between him and Opal [s5b] in the last ten years. [s8] If that was done to save tax, he [s8b] can't use this.

## When the company shrinks (shrink)

```screen
# Koala Inc. closes __@t0 one of two businesses__
[left 38]
image one-division-closed 1:1 w=460
[right]
list plain
- @t1 It makes tents, and it also __@t1b rents them out__
- @t2 This year, it __@t2b sells the rental business__
- @t3 The money buys back __@t3b 20% of everyone's shares__
--- @sh
# Leo still has __@u0=yellow 60%__
table Leo's own shares | Before | After
- @u1 His shares | @u1b 600 | @u1c 480
- @u2 All the shares | @u2b 1,000 | @u2c 800
- (total) @u3 His part of the company | @u3b 60% | @u3c ((@u3d=black 60%))
text @u4 As an owner, nothing changed. But the company __@u4b* really got smaller__
--- @pl
# What makes it __@w0 a partial liquidation__
list check
- @w1 Both businesses are __@w1b* at least 5 years old__
- @w2 It still runs the other one
- @w3 It pays by the end of next year
- @w4 Leo is __@w4b* a person__, not a corporation
text @w5 So for Leo, __@w5b* it's a sale__
```

That leaves the last one. Koala [t1] makes tents, and it also [t1b] rents them out. [t2] This year, it [t2b] sells the rental business, so it [t0] closes one of its two. [t3] And it uses that money to buy back [t3b] 20% of everyone's shares. [sh] [u1] Leo goes from [u1b] 600 shares [u1c] to 480. [u2] The company goes from [u2b] a thousand [u2c] to 800. [u3] So he had [u3b] 60%, [u3c] [u3d] and [u0] he still has 60%. [u4] As an owner, nothing changed. But the company [u4b] really got smaller. [pl] For [w0] a partial liquidation, there's a short list to check. [w1] Koala has been running both businesses [w1b] for at least five years, [w2] and it still runs the other one. [w3] It pays out the money this year, or by the end of the next one. [w4] And Leo is [w4b] a person, not a corporation. [w5] So for him, [w5b] it's a sale.

## Before anybody signs (recap)

```screen
# Work it out __@z0 before the buyback__
recap
- @x3 :users-round: Count | @x3b His shares, __@x3c* plus his family's__
- @x4 :divide: Divide | @x4b By the shares __@x4c* that are left__
- @x5 :scale: Test | @x5b Under 50%, __@x5c* and under 80% of before__
- @x6 :circle-plus: If it misses | @x6b Buy more, __@x6c* or buy it all__
- @x7 :layers: If nothing works | @x7b A dividend, __@x7c* then basis, then gain__
```

So work it out [z0] before the buyback. [x3] Count his shares, [x3b] and then [x3c] add his family's. [x4] For the after number, [x4b] divide by the shares [x4c] that are left. [x5] Then test it. [x5b] He needs to be under 50%, [x5c] and under 80% of where he started. [x6] If he misses, [x6b] see if a bigger buyback would fix it, [x6c] or if he's ready to leave. [x7] And if nothing works, it's taxed like any other distribution. [x7b] It's a dividend as far as the company's earnings go, [x7c] then it comes out of his basis, and then it's a gain.

## Where to go next (outro)

[links] So when a family company buys back stock, draw the family tree first. [next] In the next video, Koala becomes an S corporation. It owns some land that went up in value before the change, and the old corporate tax is still waiting for it.
