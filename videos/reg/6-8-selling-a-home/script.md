---
number: 6.8
title: Selling a home
subtitle: How much of the gain is never taxed, and which parts still are
bear: knitting
voice: Brendon
spoken: shine
links: Gains and Losses: the chapter and its practice questions
---

## A gain that is never taxed (hook)

```screen
# Sell your home, and __@ti1 keep a big gain__
[left 40]
image ivy-moves 1:1 w=520
[right]
big @lim Up to ((@l25 $250,000)) of gain
list plain
- @l5 ((@l50 $500,000)) for a married couple
- @nw Not taxed now, __@nw+0.9* and not later__
- @an No need to buy __@an+0.6 another house__
--- @law
# The limit is __@ti2 from 1997__
columns h=330 $
- (legend) gray The median price of a new house
- @p97 May 1997 | ((@p97b=black 141000))
- @p26 November 2026 | ((@p26b=black 411800))
text @lm The limit in 1997: $250,000. __@lm2* The limit today: $250,000__
small Taxpayer Relief Act of 1997; U.S. Census Bureau and HUD, new residential sales (early estimate)
```

When you sell the house you live in, the law lets you [ti1] keep a big part of the gain, with no tax on it at all. [lim] It's up to [l25] $250,000 if you're single, [l5] and [l50] $500,000 for a married couple. [nw] It isn't taxed now, and it isn't taxed later. [an] You don't have to buy another house, either. [law] Congress set those limits [ti2] in 1997, and it has never raised them. House prices are another story. [p97] In May of that year, the typical new house sold for [p97b] $141,000. [p26] In November 2026, it was [p26b] about $411,800. [lm] The limit is on your gain, and not on the price. But it's [lm2] the same $250,000, so it's easier to go over it now. [title] In this video, we'll see [tests] how you qualify, and [parts] cut a gain into its parts. Then we'll look at [joint] a married couple, [early] somebody who has to leave early, and [before] a cabin that wasn't always a home. At the end, [whole] we'll work one sale with everything in it.

## Two years out of the last five (tests)

```screen
# Ivy sells her home. __@ti1 Three tests__
[left 40]
image house 1:1 w=480
[right]
text @pr Her __@pr2 principal residence__
list numbers
- @o1 She __@o1b* owned it__ // for 2 of the last 5 years
- @o2 She __@o2b* lived there__ // for 2 of the last 5 years
- @o3 No other home sale excluded // __@o3b* in the last 2 years__
--- @row
# The 2 years do not have to be __@ti2* in a row__
timeline 0..5 pad=110
- @row 0 5 years ago
- @row 5 The sale
- @s1 span green 0.5..1.5 12 months
- @s2 span gray 1.5..3.5 Away
- @s3 span green 3.5..4.5 12 months
eq @s4 12 + 12 = ((@s4b 24 months))
--- @once
# You can exclude a gain __@ti4 once every 2 years__
timeline 0..30 pad=110
- @i1 0 First sale ;; Gain excluded
- @i2 18 18 months ;; __@i2b=yellow Too soon__
- @i3 26 26 months ;; __@i3b You can do it again__
- @i1 span gray 0..24 2 years
--- @ten
# What if you __@ti3 rented it first__?
timeline 0..24 pad=80
- @ten 0 You rent it
- @t1 8 ^ You buy it
- @t2 24 You sell it
- @t3 span green 0..24 Lived there: 24 months
- @t4 span gray 8..24 row=2 Owned it: 16 months
text @t5 You fail one test, so __@t5b=yellow none of the gain__ is excluded
```

This is Ivy's house. [pr] It's her main home, or on the exam, her [pr2] principal residence. To exclude the gain, she has to pass [ti1] three tests. [o1] She [o1b] owned the house for at least 2 of the 5 years before the sale. [o2] She [o2b] lived there, as her main home, for at least 2 of those 5 years. [o3] And she hasn't excluded the gain on another home [o3b] in the last 2 years. Ivy passes all three. [row] Do those 2 years have to be [ti2] in a row? No. [s1] Say that you live in a house for 12 months, [s2] go away for 2 years, [s3] and come back for another 12. [s4] That's [s4b] 24 months, and it's enough. [once] And you can only do this [ti4] once every 2 years. [i1] Say that you sell a home, and exclude the gain. [i2] If you sell another one 18 months later, it's [i2b] too soon. [i3] After 26 months, [i3b] you can do it again. [ten] Now, what if you [ti3] rented the house before you bought it? You're a tenant for 8 months. [t1] Then you buy the place, [t2] and you sell it 16 months later. [t3] You lived there for 24 months, because the time as a tenant counts. [t4] But you owned it for only 16. [t5] You need both, so you can exclude [t5b] nothing.

## Cut Ivy's gain into parts (parts)

```screen
# Start with __@ti1 Ivy's basis__
bridge h=400 $
- @b1 (start) She paid | ((@b1b=black 220000))
- @b2 A new kitchen | ((@b2b=black +30000))
- @b3 Depreciation | ((@b3b=black -20000))
- @b4 (total) Her basis | ((@b4b 230000))
--- @gain
# Then find __@ti2 the whole gain__
[left 38]
image sale-day 1:1 w=500
[right]
table Ivy's house |
- @g1 The price | __@g1b $560,000__
- @g2 The agent's commission | __@g2b (30,000)__
- @g3 Her basis | (230,000)
- (total) @g4 Gain | ((@g4b $300,000))
--- @cut
# The depreciation __@ti3* comes first__
table Ivy's gain | $300,000 | What happens
- @c1 Depreciation | ((@c1b=black (20,000))) | __@c1c=yellow Taxed__
- @c2 Up to the limit | ((@c2b=black (250,000))) | __@c2c Excluded__
- (total) @c3 Over the limit | ((@c3b=black $30,000)) | __@c3c=yellow Taxed__
--- @two
# So __@ti6 $50,000__ of it is taxed
stack @two max=300000 Her gain: $300,000
- @two (hatch) 250000 $250,000 ;; Excluded
- @c5 dark 50000 $50,000 ;; Taxed
stack @c5 max=50000 A closer look at the $50,000
- @c6 dark 20000 $20,000 ;; Depreciation: at up to __@c6b 25%__
- @c7 green 30000 $30,000 ;; __@c7a Long-term gain__: at __@c7b 0%, 15%, or 20%__
--- @low
# What if her gain were __@ti7 only $200,000__?
table | A gain of $300,000 | A gain of $200,000
- @low Depreciation | $20,000 | @w1 ((@w1b $20,000))
- @low Over the limit | 30,000 | @w2 __@w2b None__
- (total) @low Taxed | $50,000 | @w3 ((@w3b $20,000))
text @w4 The other __@w4b* $180,000__ is excluded
--- @off
# Do not split the gain __@ti5=yellow for the office__
[left 40]
image home-office 1:1 w=520
[right]
list plain
- @f1 Her office is __@f1b a room // inside the house__
- @f2 Its share of the gain // __@f2b=yellow is not taxed separately__
- @f3 Only __@f3b* the depreciation__ is
```

Now let's work out [ti1] Ivy's gain. [b1] She paid [b1b] $220,000, [b2] and she put in a new kitchen for [b2b] $30,000. [b3] She also has an office at home for her business, and over the years, she took [b3b] $20,000 of depreciation on it. [b4] So her basis is [b4b] $230,000. [gain] [g1] A buyer pays her [g1b] $560,000. [g2] The agent's commission is [g2b] $30,000, and that comes off. [g3] Take off her basis, too, [g4] and [ti2] the whole gain is [g4b] $300,000. [cut] How much of that is taxed? Take [ti3] the depreciation first. [c1] She's already deducted that [c1b] $20,000, so she can't exclude it. [c1c] It's taxed. [c2] From the rest, she takes [c2b] $250,000, [c2c] and that's excluded. [c3] The last [c3b] $30,000 is over the limit, [c3c] so it's taxed, too. [two] That makes [ti6] $50,000 in all, [c5] and it's in two pieces. [c6] The $20,000 of depreciation has a rate of its own, and it's at most [c6b] 25%. [c7] The other $30,000 is a regular [c7a] long-term gain. So it gets the same rates as a stock that she's held for years, [c7b] which are 0%, 15%, or 20%. [low] Now, what if her gain were [ti7] only $200,000? That's under the limit, so is any of it taxed? [w1] The [w1b] depreciation still is. [w2] Nothing is [w2b] over the limit. [w3] So she'd pay tax on [w3b] $20,000, [w4] and exclude the other [w4b] $180,000. [off] And don't [ti5] split the gain for her office. [f1] It's [f1b] a room inside the house. [f2] If it's a tenth of the floor, you might want to tax a tenth of the gain, [f2b] but you don't. [f3] It's only [f3b] the depreciation.

## A couple, and $500,000 (joint)

```screen
# Ray and Dora sell __@ti1 his house__
[left 40]
image couple 1:1 w=500 | @ry Ray | @dr Dora
[right]
list plain
- @j1 Their gain is __@j1b $540,000__
- @j2 He has owned it for __@j2b 10 years__
- @j3 She moved in __@j3b 3 years ago__
- @j4 They file a joint return
--- @who
# Who has to __@ti2 pass each test__?
table For $500,000 | Who? | Ray and Dora
- @k1 Owned it for 2 years | __@k1b* Either one__ | Ray
- @k2 Lived there for 2 years | __@k2b* Both__ | Both
- @k3 No exclusion in the last 2 years | __@k3b* Both__ | @k4 Hers was __@k4+1.4 3 years ago__
--- @late
# What if Dora moved in __@ti3 18 months ago__?
stack @m1 max=540000 She moved in 3 years ago
- @m1 (hatch) 500000 __@m1b $500,000__ ;; Excluded
- @m2 green 40000 __@m2b $40,000__ ;; Taxed
stack @m3 max=540000 She moved in 18 months ago
- @m4 (hatch) 250000 __@m4b $250,000__ ;; Excluded, for Ray alone
- @m5 green 290000 __@m5b=yellow $290,000__ ;; Taxed
```

A married couple can exclude twice as much, but look at who has to pass. [ry] This is Ray, [dr] and this is Dora. They're selling [ti1] his house, [j1] at a gain of [j1b] $540,000. [j2] He's owned it, and lived in it, for [j2b] 10 years. [j3] She moved in [j3b] 3 years ago, when they got married. [j4] They file a joint return. [who] So [ti2] who has to pass each test? [k1] For owning it, [k1b] either one is enough, so Dora's name doesn't have to be on the deed. [k2] For living there, it's [k2b] both of them. [k3] And [k3b] neither one can have used the exclusion in the last 2 years. [k4] Dora used it for her own house, but that was 3 years ago. [late] [m1] So they exclude the full [m1b] $500,000, [m2] and [m2b] $40,000 is taxed. Now change one fact. [m3] Say that Dora moved in [ti3] only 18 months ago. She's 6 months short, [m4] and all they get is Ray's [m4b] $250,000. [m5] Now [m5b] $290,000 is taxed.

## If you have to leave early (early)

```screen
# Three good reasons to __@ti1 leave early__
buckets h=200
- @r1 ![job-move] __@r1b A job__
  - @r1 Your work // is somewhere else
- @r2 ![hospital] __@r2b Health__
  - @r2 You have to move // for your care
- @r3 ![house-storm] __@r3b Unforeseen // circumstances__
  - @r3 A storm that // wrecks the house
--- @r4
# A bigger house is __@r4b=yellow* not a reason__
[left 40]
image bigger-house 1:1 w=520
[right]
list plain
- @r5 If you sell before 2 years, // you exclude __@r5b=yellow nothing__
- @r6 If you wait for 2 years, // you exclude __@r6b up to $250,000__
--- @lmt
# You get __@ti2 part of the limit__
columns h=330 $
- @n6 6 months | ((@n6b=black 62500))
- @n12 12 months | ((@n12b=black 125000))
- @n18 18 months | ((@n18b 187500))
- @n24 24 months | ((@n24b=black 250000))
eq @fx $250,000 × __@fx+0.8* months ÷ 24__
--- @cal
# Cal's job moves __@ti3 after 18 months__
[left 38]
image moving 1:1 w=480
[right]
table Cal is single |
- @u1 His gain | ((@u1b=black $200,000))
- @u2 $250,000 × 18 ÷ 24 | ((@u2b (187,500)))
- (total) @u3 Taxed | ((@u3b $12,500))
--- @not
# Cut __@ti4* the limit__, and never the gain
table | The limit | The gain
- @v1 Multiply by 18/24 | $250,000 | __@v1b=yellow $200,000__
- @v2 Excluded | $187,500 | $150,000
- @v3 Taxed | ((@v3b $12,500)) | __@v3c=yellow $50,000__
text @v4 With a gain of $150,000, he would pay __@v4b nothing__
```

What if you have to sell before the 2 years are up? The law helps you if you [ti1] leave early for a good reason. [r1] It can be [r1b] a job, if your work moves somewhere else. [r2] It can be [r2b] your health. [r3] Or it can be something that nobody could've foreseen, such as a storm that wrecks the house. The exam calls that [r3b] unforeseen circumstances. [r4] But what if you just want a bigger house? That's [r4b] not a reason. [r5] If you sell before 2 years, you exclude [r5b] nothing. [r6] If you wait until you have 2 years, you can exclude [r6b] up to $250,000. [lmt] With a good reason, you get [ti2] part of the limit. [fx] Take the full limit, times your months, divided by 24. [n6] So 6 months gives you a quarter, [n6b] $62,500. [n12] 12 months gives you [n12b] half. [n18] 18 months gives you [n18b] $187,500. [n24] And at 24, you have [n24b] all of it. [cal] Here's Cal. He bought a house and moved in, and [ti3] 18 months later, his job moved across the country. [u1] His gain is [u1b] $200,000. [u2] His limit is [u2b] $187,500. [u3] So [u3b] $12,500 is taxed. [not] The common mistake is to cut [ti4] the wrong number. [v1] If you take three quarters of [v1b] the gain, [v2] you exclude only $150,000, [v3] and you tax [v3c] $50,000. The right answer is [v3b] $12,500. [v4] And if his gain were $150,000, he'd be under his limit, and he'd pay [v4b] nothing.

## Before it was a home (before)

```screen
# At first, __@ir Iris's cabin__ was __@ti1 only for vacations__
[left 40]
image iris-cabin 1:1 w=520
[right]
list plain
- @x1 Iris bought it // __@x1b in January 2017__
- @x2 For 2 years, she came // only __@x2b on vacation__
- @x3 In 2019, she __@x3b moved in__
--- @line
# The years __@ti2* before it was home__ are taxed
timeline 0..10 pad=80
- @y0 0 Bought
- @y1 2 ^ Moves in
- @y2 9 ^ Moves out
- @y3 10 Sold
- @y0 span dark 0..2 Vacations
- @y1 span green 2..9 Her home: 7 years
- @y2 span gray 9..10 Empty
text @nq They are called __@nqb* nonqualified use__
--- @z1
# Tax 2 years out of __@ti5 10__
eq @z2 $200,000 × __@z2+0.7* 2 ÷ 10__ | @z3 = ((@z3b $40,000))
stack @z1 max=200000 Her gain: $200,000
- @z3 green 40000 $40,000 ;; Taxed
- @z5 (hatch) 160000 __@z5b $160,000__ ;; Excluded
text @z4 Use all the years she owned it, and __@z4b=yellow not the last 5__
--- @cnt
# Which other years __@ti3 count against her__?
[left 34]
image signpost 1:1 w=440
[right]
table When it was not her home | Taxed?
- @q1 Before she moved in | __@q1b=yellow Yes__
- @q2 After she left, in the last 5 years | __@q2b No__
- @q3 For work or health, up to 2 years | __@q3b No__
- @q4 Any year before 2009 | __@q4b No__
--- @frac
# Two fractions, and __@ti4 two different jobs__
buckets h=210
- @m1 ![moving] Leaving early
  - @m1 __@m1+1.4 Months ÷ 24__
  - @m3 It goes on __@m3b* the limit__
- @m2 ![iris-cabin] Years before it was home
  - @m2 __@m2+1.8 Those years ÷ all years__
  - @m4 It goes on __@m4b* the gain__
```

Now, a different problem. [ir] This is Iris. She's selling a cabin that was [ti1] only for vacations at first. [x1] She bought it [x1b] in January 2017. [x2] For 2 years, she came only [x2b] on vacation. [x3] Then, in 2019, she [x3b] moved in for good. [line] Here's the whole 10 years. [y0] There were 2 years of vacations. [y1] It was her home for the next 7. [y2] Then she moved out, and it was empty for a year [y3] before it sold. She passes the 2-year tests. But the years [ti2] before it was her home are taxed. [nq] The exam calls them [nqb] nonqualified use. [z1] Her gain is $200,000. [z2] It's 2 years out of [ti5] 10, [z3] so [z3b] $40,000 is taxed. [z5] The other [z5b] $160,000 is excluded. [z4] Divide by all the years she owned it, [z4b] and not by 5. [cnt] What about that last year, when it was empty? Does it [ti3] count against her? [q1] Years before she moved in [q1b] do. [q2] Years after she moved out [q2b] don't, if they're in the last 5 years before the sale. [q3] Neither does [q3b] a short time away, for work or for her health. [q4] And no year before 2009 [q4b] counts against her. [frac] So now you have [ti4] two fractions, and it's easy to mix them up. [m1] When somebody leaves early, it's months over 24. [m3] That one goes on [m3b] the limit. [m2] For the years before it was home, it's those years over all the years. [m4] That one goes on [m4b] the gain.

## One sale with all of it (whole)

```screen
# Ned's house was __@ti1 a rental first__
[left 38]
image rental 1:1 w=480
[right]
list plain
- @a1 2 years with __@a1b tenants__
- @a2 $40,000 of __@a2b depreciation__
- @a3 Then 8 years as __@a3b his home__
- @a4 A gain of __@a4b $300,000__
--- @steps
# Take the gain __@ti2* in this order__
table | Taxed | What is left
- @d0 His gain | | $300,000
- @d1 The depreciation | ((@d1b $40,000)) | @d2 260,000
- @d3 2 ÷ 10 of $260,000 | ((@d3b 52,000)) | @d4 208,000
- @d5 Over the $250,000 limit | __@d5b 0__ | @d5 208,000
- (total) @d7 Total | ((@d7b* $92,000)) |
--- @all
# So where did __@ti3 all $300,000 go__?
stack @all max=300000 Ned's gain: $300,000
- @e1 dark 40000 __@e1b $40,000__ ;; Taxed
- @e2 gray 52000 __@e2b $52,000__ ;; Taxed, by time
- @e3 (hatch) 208000 __@e3b $208,000__ ;; Never taxed
text @e4 Take off $250,000 first, and you tax __@e4b=yellow only $50,000__
--- @flip
# What if he rented it out __@ti4 at the end__?
[left 32]
image landlord 1:1 w=440
[right]
table | Rented first | Rented last
- @h1 Depreciation | $40,000 | $40,000
- @h2 The 2 years | 52,000 | @h2 __@h2b* 0__
- @h3 $260,000 - $250,000, over the limit | 0 | @h3 ((@h3b=black 10,000))
- (total) @h4 Taxed | $92,000 | @h4 ((@h4b $50,000))
```

Let's put it all together. Ned is single, and his house was [ti1] a rental at first. [a1] For 2 years, he had [a1b] tenants, [a2] and he took $40,000 of [a2b] depreciation. [a3] Then he moved in, and it was [a3b] his home for 8 years. [a4] Now he sells it, at a gain of [a4b] $300,000. How much of that is taxed? [steps] Take it [ti2] in this order. [d0] Start with the gain. [d1] The depreciation goes first, so [d1b] $40,000 is taxed, [d2] and $260,000 is left. [d3] Next, the years before it was his home. That's 2 out of 10, so another [d3b] $52,000 is taxed, [d4] and $208,000 is left. [d5] The limit goes last. That's under $250,000, so [d5b] nothing is over. [d7] In total, [d7b] $92,000 is taxed. [all] So [ti3] where did it all go? [e1] He'd already deducted [e1b] the first piece. [e2] The second is for [e2b] the years before it was home. [e3] And he keeps [e3b] $208,000, with no tax. [e4] If you'd started with the $250,000, you'd have taxed [e4b] only $50,000. [flip] Now turn it around. He lives there first, and rents it out for [ti4] the last 2 years. [h1] The depreciation is the same. [h2] But those 2 years [h2b] don't count against him. [h3] The $260,000 is [h3b] $10,000 over the limit. [h4] So now, it really is [h4b] $50,000.

## All of it on one screen (recap)

```screen
# Ask about __@ti1 each part__ of the gain
recap
- @r1 :house: To qualify | Both tests: __@r1b* 2 of the last 5 years__
- @r2 :users: On a joint return | One owner, but __@r2b* both live there__
- @r3 :receipt: Depreciation | __@r3b* Always taxed__, at up to 25%
- @r4 :calendar-days: Years before it was home | Taxed __@r4b* by time__
- @r5 :shield-check: The limit | Goes last: __@r5b* $250,000 or $500,000__
- @r6 :truck: Leaving early | Cut __@r6b* the limit__, not the gain
```

So when somebody sells a home, ask about [ti1] each part of the gain. [r1] Did they own it, and live there, for [r1b] 2 of the last 5 years? [r2] On a joint return, one owner is enough, but [r2b] both have to live there. [r3] Depreciation is [r3b] always taxed. [r4] The years before it was home are taxed [r4b] by time. [r5] The limit goes last, at [r5b] $250,000 or $500,000. [r6] And if they had to leave early, cut [r6b] the limit, and not the gain.

## Where to go next (outro)

[links] So the next time that you see a home sale, don't start with the $250,000. Start with what it can't cover. [next] And if you sell your home at a loss? You can't deduct any of it. In the next video, we'll look at the losses that never count. [date] Happy studying.
