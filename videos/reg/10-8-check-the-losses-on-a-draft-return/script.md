---
number: 10.8
title: Check the losses // on a draft return
subtitle: What counts now, what waits, and what never counts
bear: chart
voice: Brendon
spoken: shine
strip: Schedule D | Orchard | Cottage | Total
links: Review Exercise: Form 1040: another draft to correct on your own, and practice questions
---

## When the software says nothing (hook)

```screen
# Every loss on a return __@ti1 needs a check__
buckets h=220
- @a1 ![check] It counts now
  - @a1 It cancels income __@a1b this year__
- @a2 ![calendar] It waits
  - @a2 It goes on __@a2b to a later year__
- @a3 ![worthless] It never counts
  - @a3 Nobody __@a3b=yellow gets to use it__
--- @man
# The return showed __@ti2=yellow only part of the money__
[left 38]
image horse-computer 1:1 w=500
[right]
table tight One man's 1993 return |
- @m1 Taken out of his IRAs | ((@m1b=black $125,000))
- @m2 Reported | ((@m2b=black 13,400))
- @m3 Deducted for buying a horse | ((@m3b=black 11,000))
- @m4 Allowed for the horse | ((@m4b 393))
[full]
small Bunney v. Commissioner, U.S. Tax Court, 2000
--- @soft
# He said that he had used __@ti3 tax software__
[left 38]
image software-box 1:1 w=480
[right]
big @s1 "Tax preparation software // is only as good as // __@s1b=line the information one puts into it__."
text @s2 It upheld a penalty __@s2b* for negligence__
small Bunney v. Commissioner, U.S. Tax Court, 2000
```

When you review a tax return, [ti1] every loss needs a check. [a1] Some of it counts [a1b] this year. [a2] Some of it waits [a2b] for a later year. [a3] And some of it [a3b] nobody ever gets to use. Can't the software sort that out? [man] Here's what one man put on his 1993 return. [m1] He had taken [m1b] $125,000 out of his IRAs. [m2] The return showed [m2b] $13,400, [ti2] only part of it. [m3] It also deducted [m3b] $11,000 for buying a horse. [m4] He was allowed [m4b] $393. [soft] He said that he had used [ti3] tax software. [s1] The Tax Court answered that software is only as good as [s1b] the information one puts into it, [s2] and it upheld a penalty [s2b] for negligence. [title] In this video, we'll correct a draft return that's full of losses. We'll see [draft] what's on it, and then check [wash] a stock sale, [home] an old home, [carry] a loss from last year, [orchard] a share of an orchard, and [cottage] a rental. After that, we'll work out [total] the right total, and [later] what goes on to next year.

## What is on the draft? (draft)

```screen
# Whose return __@ti1 is it__?
[left 38]
image clement-box 1:1 w=520 | @cl Clement | @yo You
[right]
list plain
- @i1 Clement is __@i1b single__
- @i2 He earned __@i2b $123,000__ in 2026
- @i3 You __@i3b* review the draft__ before he signs
--- @lines
# The draft has __@ti2 three lines of losses__
doc Clement's draft ;; Form 1040, 2026
- @l1 Wages | $123,000
- @l2 Stock, and his old home | ((@l2b=black (3,000)))
- @l3 His share of an orchard | ((@l3b=black (14,000)))
- @l4 A cottage that he rents out | ((@l4b=black (18,000)))
- @l5 Adjusted gross income (AGI) | ((@l5b $88,000))
--- @msg
# The software has __@ti4 four questions__
[left 34]
image laptop-messages 1:1 w=440
[right]
list numbers
- @g1 Last year's loss is on __@g1b another line__ this year
- @g2 Why is there a loss __@g2b on a home__?
- @g3 How much __@g3b basis__ does he have in the orchard?
- @g4 Where is __@g4b Form 8582__, for passive losses?
[full]
text @g5 The answers are __@g5b* in his papers__
--- @order
# The order __@ti3 matters__
cards h=220
- @o1 ![share-drop] Schedule D ;; Capital losses
- @o2 ![orchard] The orchard ;; It has limits of its own
- @o3 ![clement-cottage] The cottage ;; Its limit __@o3b depends on // the other two__
- @o4 ![tax-return] The total ;; Always last
```

[cl] This is Clement, and [yo] you're reviewing [ti1] his return. [i1] He's [i1b] single, [i2] and he earned [i2b] $123,000 in 2026. [i3] Somebody has drafted the return, and [i3b] you check it before he signs. [lines] After his wages, [l1] the draft has [ti2] three lines of losses. [l2] There's [l2b] $3,000 from selling stock and his old home. [l3] There's [l3b] $14,000 from his share of an orchard, [l4] and [l4b] $18,000 from a cottage that he rents out. [l5] That leaves adjusted gross income, or AGI, of [l5b] $88,000. [msg] The software has raised [ti4] four messages. [g1] Last year's loss is on [g1b] a different line this year. [g2] There's a loss [g2b] on a home. [g3] There's no record of his [g3b] basis in the orchard. [g4] And [g4b] Form 8582 is missing. [g5] Each one is only a question, and the answer is [g5b] in his papers. [order] The order that you check them in [ti3] matters. [o1] Start with Schedule D, for the capital losses. [o2] Then the orchard. [o3] Then the cottage, because its limit [o3b] depends on the other two. [o4] The total comes last.

## The mistake with no message (wash)

```screen
strip 1
# He sold at one broker, __@ti1 and bought at another__
buckets h=210
- @b1 ![share-price] The first broker
  - @b1 December 4: sells 300 shares
  - @b1b His loss: ((@b1c=black $6,000))
- @b2 ![shares] The second broker
  - @b2 December 18: buys 100 back
  - @b2b Within __@b2d 30 days__: __@b2c=yellow* a wash sale__
--- @box
# Why was there __@ti2 no message__?
[left 36]
image laptops 1:1 w=420
[right]
doc Form 1099-B, from the first broker
- @x1 Proceeds | $24,000
- @x1 Cost | 30,000
- @x2 Box 1g, wash sale loss disallowed | __@x2b=yellow* blank__
[full]
text @x3 A broker has to report it only for __@x3b the same account__
text @x4 So ask about __@x4b* all of his accounts__, even an IRA
--- @part
# Only the shares he __@ti3 bought back__
stack max=6000 His loss on 300 shares: $6,000
- @p1 (hatch) 2000 __@p1b $2,000__ ;; On the 100 he bought back
- @p2 green 4000 __@p2b $4,000__ ;; On the other 200: it counts
cap @p3 The basis of his 100 new shares
eq @p3 $8,000 | @p3b + $2,000 | @p4 = ((@p4b $10,000))
--- @wform
# Here is how it goes __@ti4 on the form__
doc Form 8949, Part I ;; 300 shares of Panda Industries
- @w1 Proceeds | $24,000
- @w1 Cost | 30,000
- @w2 Code | ((@w2b=black W))
- @w3 Adjustment | ((@w3b=black 2,000))
- @w4 Loss | ((@w4b (4,000)))
```

The first mistake is one that the software never mentioned. [b1] On December 4, Clement sold 300 shares of Panda Industries, [b1b] and lost [b1c] $6,000. [b2] Two weeks later, he bought 100 of them back, [ti1] at another broker. [b2b] That's within [b2d] 30 days, so it's [b2c] a wash sale. [box] So why was there [ti2] no message? [x1] The first broker sent a Form 1099-B with the sale on it. [x2] The box for a wash sale [x2b] is blank. [x3] A broker only has to report one when both trades are in [x3b] the same account. [x4] So ask the client what else he bought, and where. [x4b] All of his accounts count, even an IRA. [part] He bought back [ti3] 100 of the 300, a third of them. [p1] So a third of the loss, [p1b] $2,000, doesn't count now. [p2] The other [p2b] $4,000 does. [p3] And the new shares cost $8,000, [p3b] so with the $2,000, [p4] their basis is [p4b] $10,000. [wform] On Form 8949, [w1] the sale stays as the broker reported it, with what he got and what he paid. [w2] Then you add [ti4] code [w2b] W, for a wash sale, [w3] and put back [w3b] $2,000 of the loss. [w4] That leaves a loss of [w4b] $4,000.

## A loss on his own home (home)

```screen
# He lived there, so the loss __@ti1=yellow never counts__
[left 38]
image clement-moves 1:1 w=500
[right]
table tight His old home | Draft | Correct
- @h1 Sold for | ((@h1b=black $240,000)) | $240,000
- @h2 Cost | ((@h2b=black (260,000))) | (260,000)
- (total) @h3 Loss | ~~@h3b ($20,000)~~ | ((@h3c $0))
--- @hform
# So can you __@ti2 leave it out__?
[left 34]
image form 1:1 w=440
[right]
doc Form 8949, Part II ;; Clement's old home
- @f1 Proceeds | $240,000
- @f1 Cost | 260,000
- @f2 Code | ((@f2b=black L))
- @f3 Adjustment | ((@f3b=black 20,000))
- @f4 Loss | ((@f4b $0))
[full]
text @f5 The IRS has a Form 1099-S, so __@f5b the sale stays on the return__
```

Next is his old home. [h1] He sold it for [h1b] $240,000, [h2] and it had cost him [h2b] $260,000. The draft took the difference as a long-term loss. [h3] But he lived there, so it [ti1] never counts. [h3b] Cross it out, [h3c] and put zero. [hform] So can you [ti2] leave the sale out? [f5] Not here. The IRS got a Form 1099-S for it, so [f5b] the sale stays on the return. [f1] Show what he got, and what he paid. [f2] Then add code [f2b] L, for a loss that you can't deduct, [f3] put back [f3b] $20,000, [f4] and the result is [f4b] $0.

## Last year's loss on the wrong line (carry)

```screen
# Last year's worksheet says __@ti1 short-term__
[left 36]
image filing-cabinet 1:1 w=460
[right]
doc Capital Loss Carryover Worksheet ;; From 2025 to 2026
- @k1 Short-term, for line 6 | ((@k1b $9,000))
- @k2 Long-term, for line 14 | ((@k2b=black 0))
[full]
text @k3 The draft has $9,000 __@k3b=yellow on line 14__
--- @sch
# Put the __@ti2 short-term side__ right
table Clement's Schedule D | Draft | Correct
- @d1 Panda Industries | ~~@d1b ($6,000)~~ | ($4,000)
- @d2 From last year, line 6 | $0 | __@d2b (9,000)__
- (total) @d3 Short-term | ~~@d3b ($6,000)~~ | ((@d3c ($13,000)))
--- @lts
# Then the __@ti5 long-term side__
table Clement's Schedule D | Draft | Correct
- @d4 Bear Co. | $7,000 | __@d4b $7,000__
- @d5 His old home | ~~@d5b (20,000)~~ | 0
- @d6 From last year, line 14 | ~~@d6b (9,000)~~ | 0
- (total) @d7 Long-term | ~~@d7b ($22,000)~~ | ((@d7c=black $7,000))
- (total) @d8 Together | ~~@d8b ($28,000)~~ | ((@d8c ($6,000)))
--- @same
# The deduction __@ti3=yellow did not change__
strip done 1 @g4 ($3,000)
columns h=330 $
- (legend) gray Capital loss that goes on to 2027
- @g2 The draft | ((@g2b=black 25000))
- @g3 Corrected | ((@g3b 3000))
text @g1 Line 7a is ($3,000) both times, so __@g1b nobody would notice__
```

He also had a loss left over from 2025. Look at [ti1] last year's worksheet. [k1] It says [k1b] $9,000, short-term, [k2] and [k2b] nothing long-term. [k3] But the draft has it [k3b] on the long-term line. [sch] So let's put Schedule D right, starting with [ti2] the short-term side. [d1] The loss on Panda [d1b] is $4,000 now. [d2] Last year's [d2b] $9,000 joins it on line 6, [d3] so [d3b] short-term is a loss of [d3c] $13,000. [lts] Then do [ti5] the long-term side. [d4] He has a gain of [d4b] $7,000 on another stock, Bear Co. [d5] The home [d5b] is out, [d6] and last year's loss [d6b] has moved. [d7] So [d7b] that side is a gain of [d7c] $7,000. [d8] Put them together, and [d8b] a loss of $28,000 is really [d8c] $6,000. [same] Now look at what [ti3] didn't change. [g1] Only $3,000 can go on Form 1040, before and after, so [g1b] nobody would notice. [g2] But the draft sends [g2b] $25,000 on to next year. [g3] The right amount is [g3b] $3,000, all of it short-term. [g4] So a mistake can be waiting for you in a later year.

## Two limits on the orchard (orchard)

```screen
strip 2
# He owns part of an orchard, __@ti1 and does not work there__
[left 38]
image orchard 1:1 w=520
[right]
big @q0 Bruin Orchards LP
list plain
- @q1 His K-1 shows a loss of __@q1b $14,000__
- @q2 He put in __@q2b $8,000__ of his own
- @q3 He has __@q3b no share of its debts__
--- @two
# Two limits stop it, __@ti2 one after the other__
stack max=14000 His share of the loss: $14,000
- @r1 (hatch) 6000 __@r1b $6,000__ ;; Over his basis
- @r2 gray 8000 __@r2b $8,000__ ;; Within it, but __@r5 passive__
text @r4 It is his own cash, so it is __@r4b at risk__
big @r3 His deduction for 2026 is __@r3b $0__
--- @wait
# They wait __@ti3 in two different places__
strip done 2 @v5 $0
table | Where it is kept | What sets it free
- @v1 $6,000 | __@v1b His record of his basis__ | @v2 More basis
- @v3 $8,000 | __@v3b Form 8582__ | @v4 Passive income, or // __@v4b selling all of his share__
```

Now the orchard. [q0] Clement is a limited partner, [ti1] and he doesn't work there. [q1] His Schedule K-1, the form that gives him his share, shows a loss of [q1b] $14,000, and the draft took all of it. [q2] He put in [q2b] $8,000 of his own money, [q3] and he has [q3b] no share of its debts. [two] So the loss runs into two limits, [ti2] one after the other. [r1] The first is basis. His is $8,000, and [r1b] $6,000 of the loss is over that. [r2] The other [r2b] $8,000 gets through. [r4] It also has to be [r4b] at risk, money that he could really lose, and it is, because it's his own cash. But he doesn't work there, so it's [r5] passive. And he has no passive income for it to cancel. [r3] So for 2026, he deducts [r3b] nothing. [wait] Keep the two amounts apart, because they wait [ti3] in different places. [v1] The $6,000 stays in [v1b] his record of his basis, [v2] until he has more basis. [v3] The $8,000 goes on [v3b] Form 8582, for passive losses. [v4] It's free when he has passive income, [v4b] or sells all of his share. [v5] On this return, the line is zero.

## How one loss let in another (cottage)

```screen
strip 3
# He runs the cottage, so he gets __@ti1 an allowance__
[left 38]
image clement-cottage 1:1 w=520
[right]
list plain
- @c1 The cottage lost __@c1b $18,000__
- @c2 He approves the tenants and // sets the rent: __@c2b active participation__
- @c3 So up to __@c3b $25,000__ can count, // but __@c3c less above $100,000__ of income
--- @magi
# How much is his __@ti2 allowance__?
table Clement's 2026 |
- @e1 Wages | $123,000
- @e2 Capital loss, line 7a | (3,000)
- (total) @e3 Modified AGI | ((@e3b=black $120,000))
- @e4 Over $100,000 | $20,000
- @e5 Half of that | ((@e5b=black $10,000))
eq @e6 $25,000 | - $10,000 | @e7 = ((@e7b $15,000))
--- @cs
# So part of the loss __@ti3 has to wait__
strip done 3 @j3 ($15,000)
stack max=18000 The cottage's loss: $18,000
- @j1 green 15000 __@j1b $15,000__ ;; Deducted
- @j2 (hatch) 3000 __@j2b $3,000__ ;; Waits, on Form 8582
--- @let
# Why did the draft take __@ti4 all $18,000__?
columns h=230 $
- (legend) gray His allowance, figured three ways
- @u1 The draft: // after the orchard | ((@u1b=black 22000))
- @u2 The right way | ((@u2b 15000))
- @u3 From his // wages alone | ((@u3b=black 13500))
text @u5 The draft took off the orchard's __@u5b=yellow $14,000__ first
text @u4 One wrong loss __@u4b=yellow let in part of another__
```

The last loss is the cottage. [c1] It lost [c1b] $18,000. A rental loss is passive too. [c2] But Clement approves the tenants, and he sets the rent. That's called [c2b] active participation, [ti1] and it gets him an allowance. [c3] Up to [c3b] $25,000 can count, [c3c] and less once his income is over $100,000. [magi] So how much is [ti2] his? [e1] Start with his wages, [e2] and take off the $3,000 from Schedule D. [e3] His modified AGI is [e3b] $120,000. Passive losses stay out of it. [e4] That's $20,000 over $100,000, [e5] and half of that is [e5b] $10,000. [e6] Take it from $25,000, [e7] and he has [e7b] $15,000. [cs] The cottage lost $18,000. [j1] So [j1b] $15,000 of that counts this year, [j2] and the other [j2b] $3,000 [ti3] has to wait, on the same Form 8582. [j3] Now that line is right. [let] So why did the draft take [ti4] all of it? [u5] It had subtracted the orchard's [u5b] $14,000 first. That made his income look lower. [u1] So his allowance came out at [u1b] $22,000. [u4] One wrong loss [u4b] let in part of another. [u3] If you use his wages alone, you get [u3b] $13,500, which is wrong the other way. [u2] The right allowance is [u2b] $15,000.

## The corrected return (total)

```screen
strip 4
# Cross out what is wrong, and __@ti1 add it up again__
table Clement's Form 1040 | Draft | Correct
- @t1 Wages | $123,000 | $123,000
- @t2 Capital loss | (3,000) | (3,000)
- @t3 The orchard | ~~@t3b (14,000)~~ | 0
- @t4 The cottage | ~~@t4b (18,000)~~ | (15,000)
- (total) @t5 AGI | ~~@t5b $88,000~~ | ((@t5c $105,000))
--- @tax
# How much tax did the draft __@ti2=yellow leave out__?
strip done 4 @y4 $105,000
[left 38]
image marked-return 1:1 w=480
[right]
eq @y1 $17,000 | @y2 × 22% | @y3 = ((@y3b $3,740))
text @y5 The IRS can ask for it later, __@y5b* with interest__
```

Now go back to Form 1040, [ti1] and add it up again. [t1] His wages were right, [t2] and so was line 7a. [t3] The orchard's $14,000 [t3b] comes off. [t4] The cottage's $18,000 [t4b] becomes $15,000. [t5] So [t5b] AGI goes from $88,000 to [t5c] $105,000. [tax] How much tax did the draft [ti2] leave out? [y1] There's $17,000 more income, [y2] and all of it is taxed at 22%. [y3] That's [y3b] $3,740. [y5] The IRS could have asked for it later, [y5b] with interest. [y4] Now the total is right.

## What goes on to next year? (later)

```screen
strip off
# Can you account for __@ti1 every loss__?
[left 34]
image scale 1:1 w=440
[right]
table All of the losses on his papers |
- @z1 Used in 2026 | ((@z1b $25,000))
- @z2 Waiting | ((@z2b=black 20,000))
- @z3 In the basis of his new shares | ((@z3b=black 2,000))
- @z4 Never counts | ((@z4b=black 20,000))
- (total) @z5 Total | ((@z5b $67,000))
--- @used
# How did he use __@ti4 $25,000__ in one year?
stack max=25000 The losses that counted in 2026
- @s1 gray 7000 __@s1b $7,000__ ;; Canceled // his gain
- @s2 dark 3000 __@s2b $3,000__ ;; Line 7a
- @s3 green 15000 __@s3b $15,000__ ;; The cottage
eq @s1 $7,000 | @s2 + $3,000 | @s3 + $15,000 | @s4 = ((@s4b $25,000))
--- @list
# Write down __@ti2 what waits__
doc For Clement's 2027 return ;; Losses that go on
- @n1 (hl@n1b) Capital loss, short-term | $3,000
- @n2 (hl@n2b) Passive loss, the orchard | 8,000
- @n3 (hl@n3b) Passive loss, the cottage | 3,000
- @n4 (hl@n4b) Loss over his basis, the orchard | 6,000
--- @if
# What if he worked __@ti3 600 hours__ in the orchard?
table | He does not | He does
- @f0 Is the orchard passive? | Yes | __@f0b No: over 500 hours__
- @f1 The orchard's loss | $0 | ((@f1b=black ($8,000)))
- @f2 Modified AGI | $120,000 | ((@f2b=black $112,000))
- @f3 Allowance | $15,000 | ((@f3b=black $19,000))
- @f4 The cottage's loss | (15,000) | ((@f4b=black (18,000)))
- (total) @f5 AGI | $105,000 | ((@f5b $94,000))
text @f6 The other __@f6b $6,000__ still waits for basis
```

Before you finish, check that you can account for [ti1] every loss on his papers. [z1] He used [z1b] $25,000 in 2026. [z2] Another [z2b] $20,000 is waiting. [z3] [z3b] $2,000 is in the basis of his new shares, [z4] and the [z4b] $20,000 on his home never counts. [z5] Together, that's [z5b] $67,000, so nothing is missing. [used] Where did he use [ti4] $25,000? [s1] His gain on Bear Co. canceled [s1b] $7,000. [s2] Line 7a took [s2b] $3,000, [s3] and the cottage [s3b] $15,000. [s4] That makes [s4b] $25,000. [list] The last job is to write down [ti2] what waits, for whoever prepares the next return. [n1] There's [n1b] a short-term capital loss, [n2] [n2b] two passive losses, [n3] [n3b] one for the orchard and one for the cottage, [n4] and [n4b] the loss over his basis. [if] Now change one fact. What if he worked [ti3] 600 hours in the orchard? [f0] More than [f0b] 500 is enough, even for a limited partner, so that loss isn't passive. [f1] He could deduct the [f1b] $8,000. [f2] That lowers his modified AGI [f2b] to $112,000, [f3] and his allowance rises to [f3b] $19,000. [f4] So [f4b] all of the cottage's loss gets through, too, [f5] and his AGI is [f5b] $94,000. [f6] The other [f6b] $6,000 still waits for basis.

## Five checks for a draft with losses (recap)

```screen
# __@ti1 Five checks__ for the losses on a draft
recap
- @r1 :search-check: Stock sales | Ask about __@r1b* every account__
- @r2 :house: His own things | If a form shows the sale, __@r2b* zero the loss__
- @r3 :folder-clock: Last year's loss | Match it to __@r3b* the worksheet__
- @r4 :list-ordered: A K-1 loss | __@r4b* Basis first__, then passive
- @r5 :key-round: A rental loss | __@r5b* After everything else__
```

So here are [ti1] five checks for the losses on a draft. [r1] For a stock sale, ask about [r1b] every account. [r2] If a form shows that he sold something of his own, like a home, report the sale, [r2b] but bring the loss to zero. [r3] Match last year's loss to [r3b] the worksheet, short-term and long-term. [r4] For a loss on a K-1, [r4b] basis comes first, and then the passive rules. [r5] And do the rental [r5b] after everything else, because its limit depends on the rest.

## Where to go next (outro)

[links] A loss isn't wrong because it's big. It's wrong when it's on the return too early, or when it never belonged there. [next] In the next video, we'll go through what a small business can deduct on its Schedule C, and what it can't. [date] We'll meet you there.
