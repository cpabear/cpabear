---
number: 15.3
title: A pledge paid over five years
subtitle: What a long promise is worth, and when it is revenue
bear: chart
voice: Reece
spoken: shine
strip: What it is worth | The first entry | Each December | The note
links: Not-for-Profit Accounting: the chapter, practice questions, and simulations
---

## What a long pledge is worth (hook)

```screen
# A pledge is __@ti1 a promise to give__
[left 40]
image jars-away 1:1 w=540
[right]
big @h1 Some are paid __@h1b over several years__
list plain
- @h2 With no conditions, all of it is // __@h2b* revenue on the day of the promise__
- @h3 But only at __@h3b* what it is worth today__
--- @mu
# Donors promised a museum __@ti2 $41.6 million__
[left 36]
image dinosaur-box 1:1 w=480
[right]
table American Museum of Natural History | June 30, 2026
- @m1 Promised, but not paid yet | ((@m1b=black $41.6 million))
- @m2 On its balance sheet | ((@m2b $34.5 million))
- (total) @m3 The difference | __@m3b $7.1 million__
text @m4 Most of the answer is __@m4b* time__
small Rounded, from the museum's audited financial statements, June 30, 2026, Note 3
```

A pledge is [ti1] a promise to give. [h1] Some of them are paid [h1b] over several years. [h2] If a pledge has no conditions, the whole thing is [h2b] revenue on the day of the promise. [h3] But you don't record the amount that was promised. You record [h3b] what it's worth today. [mu] That can be a big difference. On June 30, 2026, donors had promised [ti2] [m1] the American Museum of Natural History [m1b] $41.6 million that it hadn't received yet. [m2] Its balance sheet shows [m2b] $34.5 million. [m3] So where are the other [m3b] $7.1 million? [m4] Most of the answer is [m4b] time. Some of that money is years away. [title] In this video, one letter promises [letter] $500,000 over five years. We'll find out [worth] what it's worth, and [first] record it. Then we'll [december] take in the first payment, [years] go through all five years, and [change] change a few facts. Last comes [note] the note.

## One letter, and 100 signatures (letter)

```screen
# __@ti1 One letter__ from 100 workers
[left 40]
image three-signers 1:1 w=520
[right]
table The letter, December 31, Year 1 |
- @l1 Workers at Polar Inc. who sign | ((@l1b=black 100))
- @l2 Each will give, every December 31 | ((@l2b=black $1,000))
- @l2c All together, each year | __@l2d $100,000__
- @l3 For the next | __@l3b five years__
- (total) @l4 Promised in all | ((@l4b $500,000))
--- @sh
# Bear Haven has __@ti2 no conditions to meet__
[left 40]
image animal-rescue 1:1 w=520
[right]
big @s0 A not-for-profit animal shelter
list plain
- @s1 No conditions: it is // __@s1b* all revenue in Year 1__
- @s2 Paid later: it goes // __@s2b* with donor restrictions__
- @s3 No purpose named, so the only // restriction is __@s3b time__
--- @mv
# Part of it __@ti3=yellow will not come__
[left 38]
image moving 1:1 w=500
[right]
table Each year |
- @a1 Promised | $100,000
- @a2 Not expected, 10% | __@a2b=yellow (10,000)__
- (total) @a3 Expected | ((@a3b $90,000))
```

On December 31, Year 1, [l1] the [l1b] 100 workers at Polar Inc. sign [ti1] one letter. [l2] Each of them will give [l2b] $1,000 every December 31. [l2c] That's [l2d] $100,000 a year, [l3] for the next [l3b] five years, [l4] so it's [l4b] $500,000 in all. [sh] [s0] The letter goes to Bear Haven, a not-for-profit that looks after animals. It has [ti2] no conditions to meet, [s1] so this is [s1b] all revenue in Year 1. [s2] But most donors who pay later mean the money for later. So it goes in the class [s2b] with donor restrictions. [s3] The workers didn't name a purpose, so the only restriction is [s3b] time. [mv] Now, the shelter has had letters like this one before. [a1] Some workers will move away, or lose their jobs, so it knows that [ti3] part of the money won't come. [a2] It expects to miss [a2b] 10% of every payment. [a3] That leaves [a3b] $90,000 a year.

## What five payments are worth (worth)

```screen
strip 1
# Money that comes later __@ti1 is worth less today__
[left 36]
image hourglass 1:1 w=440
[right]
stack max=90000 Today
- @w1 green 85714 ((@w1b $85,714))
stack max=90000 In one year, at 5%
- @w2 green 85714 $85,714
- @w2 gray 4286 $4,286 ;; __@w2b One year's interest__
text @w3 So $90,000 in a year is worth __@w3b* $85,714 today__
--- @fv
# Further away, and __@ti2 worth less each time__
columns h=400 $
- (legend) green What each $90,000 payment is worth on December 31, Year 1
- @p1 Year 2 | ((@p1b 85714))
- @p2 Year 3 | ((@p2b 81633))
- @p3 Year 4 | 77745
- @p3+0.5 Year 5 | 74043
- @p5 Year 6 | ((@p5b 70517))
--- @fac
# One factor does __@ti3 all five at once__
table At 5% |
- @f1 Expected each year | $90,000
- @f2 Factor for an annuity of five payments | __@f2b × 4.329477__
- (double) @f3 Worth today, and the revenue | ((@f3b $389,653))
--- @f4
# The rest is called __@ti5* the discount__
stack max=450000 The cash that Bear Haven expects: __@f4b $450,000__
- @f5 green 389653 __@f5b $389,653__ ;; Revenue in Year 1
- @f6 gray 60347 __@f6b $60,347__ ;; Discount
text @f7 It is not lost. It comes in __@f7b* over the next five years__
--- @tr
# The trap is in __@ti4=yellow the order__
table | __@r1b Right__ | __@x0=yellow Wrong__
- @r1 Start with | $90,000 a year | @x1 $100,000 a year
- @r2 Its value today | __@r2b $389,653__ | @x2 __@x2b $432,948__
- @r2+0.5 Then take off | Nothing | @x3 __@x3b=yellow $50,000__
- (total) @r2+1 Revenue | $389,653 | @x4 ((@x4b=black $382,948))
--- @wy
# Part of that $50,000 is __@ti6 years away__ too
[left 40]
image jars-away 1:1 w=520
[right]
table What will not come |
- @w5 Over five years | $50,000
- @w6 Worth today | ((@w6b $43,295))
text @w7 So don't take off __@w7b=yellow* all $50,000__
```

You can invest the money that you have today. [ti1] So money that comes later is worth less now. [w1] Say that you put [w1b] $85,714 in the bank today, at 5%. [w2] A year later, with [w2b] the interest, you have $90,000. [w3] So $90,000 in a year is worth [w3b] $85,714 today. [fv] Now do that for each payment. [p1] The first is worth [p1b] $85,714. [p2] The second is a year further away, so it's worth [ti2] less, [p2b] $81,633. [p3] It goes on like that, [p5] and the last one is worth only [p5b] $70,517. [fac] On the exam, you usually get [ti3] one factor for all of them. [f1] Take the $90,000 a year [f2] and multiply it by [f2b] 4.329477. [f3] That's [f3b] $389,653. [f4] So the shelter expects [f4b] $450,000 in cash, [f5] and [f5b] $389,653 of it is revenue in Year 1. [f6] The other [f6b] $60,347 is called [ti5] the discount. [f7] It isn't lost. It comes in [f7b] over the next five years. [tr] Watch [ti4] the order here. [r1] [r1b] First, we took off the money that won't come, [r2] and then we found [r2b] today's value. The [x0] wrong way is [x1] to value the full payments first, [x2] at [x2b] $432,948, [x3] and then take off all [x3b] $50,000 that won't come. [x4] That gives [x4b] $382,948, which is too low. [wy] Why? [w5] Because that $50,000 would have come over five years. Part of it is [ti6] years away too, [w6] so today it's worth only [w6b] $43,295. [w7] Don't take off [w7b] all of it.

## The day of the promise (first)

```screen
strip 2
# The whole promise, __@ti1 less two deductions__
journal December 31, Year 1
- @e1 Dr __@e1+0.3 Pledges receivable__ | 500,000
- @e2 Cr __@e2+0.3 Allowance for uncollectible pledges__ | 50,000
- @e3 Cr __@e3+0.3 Discount on pledges receivable__ | 60,347
- @e4 Cr __@e4+0.3 Contributions with donor restrictions__ | ((@e4b 389,653))
--- @wh
# The same amount, __@ti2 on two statements__
buckets h=230
- @b1 ![report] __@b1+0.3 Statement of financial position__
  - @b1b Pledges receivable, net: __@b1c $389,653__
- @b2 ![jar-tagged] __@b2+0.3 Statement of activities__
  - @b2b Contributions, // with donor restrictions: __@b2c $389,653__
```

So here's the entry on the day of the promise. [e1] Debit pledges receivable for everything the workers promised, $500,000. Then come [ti1] two deductions. [e2] Credit an allowance for the $50,000 that the shelter doesn't expect, [e3] and credit the discount for $60,347. [e4] What's left is the revenue, [e4b] $389,653. [wh] You'll see that amount [ti2] twice. [b1] On the statement of financial position, which is a not-for-profit's balance sheet, [b1b] it's the receivable, [b1c] after both deductions. [b2] And on the statement of activities, [b2b] it's contribution revenue, [b2c] in the column with donor restrictions. No cash has come in yet.

## One year later (december)

```screen
strip 3
# One year later, __@ti1 three things happen__
cards h=260
- @c1 ![hourglass] __@c1b* The discount shrinks__
- @c2 ![pay-gate] __@c2b* The cash comes in__
- @c3 ![jar-pour] __@c3b* The restriction ends__
--- @di
# The discount becomes __@ti2 contributions__
journal December 31, Year 2
- @d2 Dr __@d2+0.3 Discount on pledges receivable__ | ((@d1b 19,483))
- @d3 Cr __@d3+0.3 Contributions with donor restrictions__ | 19,483
text @d1 5% of $389,653. It is __@d4=yellow* not interest income__
--- @aha
# A real charity __@ti3 says the same__
logo american-heart-association
[left 36]
image notes 1:1 w=440
[right]
big "Accretion of the discounts is recognized // as __@q2=line contribution revenue__ using // the effective-interest method."
text @q1 Accretion: __@q1b the discount going down__
small American Heart Association, audited financial statements, June 30, 2026, Note 1
--- @ca
# The cash is __@ti4=yellow not new revenue__
journal December 31, Year 2
- @k1 Dr __@k1+0.3 Cash__ | 90,000
- @k2 Dr __@k2+0.3 Allowance for uncollectible pledges__ | 10,000
- @k3 Cr __@k3+0.3 Pledges receivable__ | 100,000
text @k4 The missing $10,000 is __@k4b* no new loss__: the shelter expected it
--- @re
# The payment is due, so __@ti5 it is released__
svg h=490
<g data-at="g1"><picture name="jar-tagged" x="300" y="330" width="330" height="330" /><text x="300" y="400" text-anchor="middle" hl="g1b">With donor restrictions</text><text class="ax" x="300" y="450" text-anchor="middle">Debit $90,000</text></g>
<road y="190" from="500" to="1080" around="790" data-at="g2" class="green" />
<g data-at="g2"><picture name="cash" x="790" y="270" width="190" height="190" /><text x="790" y="330" text-anchor="middle" ring="g2b">$90,000</text></g>
<g data-at="g3"><picture name="jar-plain" x="1280" y="330" width="330" height="330" /><text x="1280" y="400" text-anchor="middle" hl="g3b">Without donor restrictions</text><text class="ax" x="1280" y="450" text-anchor="middle">Credit $90,000</text></g>
--- @y2
# In Year 2, __@ti6 $90,000 of cash__ and little revenue
statement Bear Haven ;; Statement of activities, Year 2 | Without donor // restrictions | With donor // restrictions | Total
- @v1 __@v1+0.3 Contributions__ | - | $19,483 | $19,483
- @v2 __@v2+0.3 Net assets released__ | $90,000 | (90,000) | -
- (double) @v3 __@v3+0.3 Change in net assets__ | $90,000 | ($70,517) | ((@v3b $19,483))
--- @v4
# Revenue first, and __@ti7 cash later__
buckets h=240
- @v5 ![three-signers] Year 1: the promise
  - @v5 __@v5b* This is the revenue__
- @v6 ![pay-gate] Year 2: the cash
  - @v6 __@v4b=yellow* Not revenue a second time__
```

Now go forward one year, to December 31, Year 2. [ti1] Three things happen. [c1] A year of [c1b] the discount is over. [c2] The first [c2b] cash comes in. [c3] And for that payment, [c3b] the time restriction ends. [di] Start with the discount. The money is a year closer, so the pledge is worth more. [d1] Take 5% of the $389,653, and that's [d1b] $19,483. [d2] Debit the discount, [d3] and credit [ti2] contributions. [d4] It isn't interest income. The donors gave this money too. [aha] Real charities [ti3] say the same. [q1] The American Heart Association's word is accretion, which means [q1b] the discount going down, a bit each year. And it's recognized, they say, as [q2] contribution revenue. [ca] Next, the cash. [k1] Ninety workers pay, so debit cash for $90,000. [k2] The other ten don't, and their $10,000 comes off the allowance. [k3] Credit the receivable for the whole $100,000. [ti4] None of this is new revenue. [k4] And the $10,000 is [k4b] no new loss, because the shelter expected it. [re] Last, the restriction. This payment is due now, so [ti5] it's released. [g1] Debit net assets [g1b] with donor restrictions, [g2] and [g2b] $90,000 moves over [g3] to net assets [g3b] without them. Now the shelter can spend it. [y2] So how does Year 2 look? [v1] Contributions are only $19,483. [v2] The release adds $90,000 to one column, and takes it out of the other. [v3] In all, net assets go up by [v3b] $19,483, in a year with [ti6] $90,000 of cash. [v4] Here's the mistake that people make. [v5] The promise was [v5b] the revenue, back in Year 1. [v6] So when [ti7] the cash comes, it's [v4b] not revenue a second time.

## All five years (years)

```screen
# Every year: __@ti1 add 5%, take off the cash__
table tight | Start | Add 5% | Cash | End
- @t2 Year 2 | $389,653 | $19,483 | ($90,000) | ((@t2b $319,136))
- @t3 Year 3 | 319,136 | 15,957 | (90,000) | ((@t3b 245,093))
- @t4 Year 4 | 245,093 | 12,255 | (90,000) | ((@t4b 167,348))
- @t5 Year 5 | 167,348 | 8,367 | (90,000) | ((@t5b 85,715))
- @t6 Year 6 | 85,715 | 4,285 | (90,000) | ((@t6b 0))
small Year 6 takes up $1 of rounding
--- @dw
# The balance sheet shows __@ti2 only the green part__
columns h=430 $ stacked
- (legend) green Pledges receivable, net
- (legend) gray Discount and allowance
- @o1 Year 1 | ((@o1b 389653)) | ((@o1c=black 110347))
- @o2 Year 2 | 319136 | 80864
- @o2+0.5 Year 3 | 245093 | 54907
- @o2+1 Year 4 | 167348 | 32652
- @o5 Year 5 | ((@o5b 85715)) | 14285
--- @al
# In the end, revenue __@ti3 equals the cash__
stack max=450000 Contribution revenue
- @n1 green 389653 __@n1b $389,653__ ;; Year 1
- @n2 gray 60347 __@n2b $60,347__ ;; Later: the discount
stack max=450000 Cash
- @n3 dark 90000 $90,000 ;; Year 2
- @n3+0.4 dark 90000 $90,000 ;; Year 3
- @n3+0.8 dark 90000 $90,000 ;; Year 4
- @n3+1.2 dark 90000 $90,000 ;; Year 5
- @n3+1.6 dark 90000 $90,000 ;; Year 6
text @n4 Both add up to __@n4b* $450,000__
```

The other years work the same way: [ti1] add 5%, and take off the cash. [t2] So Year 2 ends at [t2b] $319,136. [t3] Year 3 ends at [t3b] $245,093. [t4] Then comes [t4b] $167,348, [t5] and [t5b] $85,715. [t6] In Year 6, the last payment brings it to [t6b] zero. [dw] Here's what the workers still owe at the end of each year. [o1] The balance sheet shows [ti2] the green part, [o1b] $389,653 at first. The gray part, [o1c] on top, is the discount and the allowance. [o2] Every December, both of them get smaller, [o5] until [o5b] one payment is left. [al] And if you add up all six years? [n1] Revenue was [n1b] $389,653 in Year 1, [n2] and [n2b] $60,347 after that, as the discount came in. [n3] The cash was five payments of $90,000. [n4] Both are [n4b] $450,000. [ti3] So the revenue equals the cash, and only the timing is different.

## Change one fact (change)

```screen
# What if __@ti1 interest rates go up__?
[left 38]
image share-price 1:1 w=480
[right]
big @i1 The 5% was set __@i1b* on the day of the promise__
list plain
- @i2 A new rate next year __@i2b=yellow* does not change it__
--- @dq
# The museum __@ti8 does the same__
[left 36]
image dinosaur-box 1:1 w=460
[right]
big Its discount factors // "are __@dq2=line not subsequently adjusted__."
text @dq1 They stay as they were // in __@dq1b the year of the gift__
small American Museum of Natural History, audited financial statements, June 30, 2026, Note 3
--- @pu
# What if the gift __@ti2 has a purpose__ too?
[left 38]
image dog-shot 1:1 w=500
[right]
table A pledge for vaccinations |
- @u1 Promised, December 31, Year 1 | $60,000
- @u2 Due | __@u2b December 31, Year 2__
- @u3 Spent in Year 2, // from other cash | __@u3b $80,000__
--- @wt
# The release waits for __@ti3 the last restriction__
timeline 0..12 pad=0
- @z1 year gray 0..6 Year 2
- @z1 year gray 6..12 Year 3
- @z2 3 $80,000 spent ;; Too early: __@z2b=yellow* no release__
- @z3 6 ^ The pledge is due ;; __@z3b Time is met__
- @z4 9 $60,000 spent ;; __@z4b* Released__
text @z5 A purpose is met only with money // that __@z5b* is there to spend__
--- @cl
# What if Polar Inc. __@ti4 closes__?
[left 38]
image closed-office 1:1 w=480
[right]
table December 31, Year 3 |
- @x5 The pledge, after the payment | $245,093
- @x6 Worth now, if half will come | 122,547
- (total) @x7 The loss | ((@x7b $122,546))
--- @x8
# It is a loss, and __@x8c=yellow* not an expense__
buckets h=250
- @x9 ![jar-tagged] With donor restrictions
  - @x9 __@x9b* The loss goes here__
- @xa ![jar-plain] Without donor restrictions
  - @xa __@xab* Expenses only go here__
```

Now change one fact at a time. What if [ti1] interest rates go up next year? [i1] The shelter chose 5% on [i1b] the day of the promise, [i2] and a new rate [i2b] doesn't change that. [dq] The museum from the beginning [ti8] does the same. [dq1] It sets the rate in [dq1b] the year of the gift, and its rates are "not [dq2] subsequently adjusted." So they don't change later. [pu] What if a gift [ti2] has a purpose too? [u1] On December 31, Year 1, a donor promises $60,000 for vaccinations, [u2] due on [u2b] December 31, Year 2. [u3] During Year 2, the shelter spends [u3b] $80,000 of its own cash on vaccinations. Does that release the gift? [wt] [z1] No. [z2] That money was spent before the pledge was due, so there's [z2b] no release. [z3] On December 31, Year 2, [z3b] the time is met. [z4] And when the shelter spends $60,000 on vaccinations in Year 3, [z4b] the gift is released. [ti3] So wait for the last restriction to end. [z5] And a purpose is only met with money that's [z5b] there to spend. [cl] Last one. Right after the Year 3 payment, Polar Inc. [ti4] closes, and now only half of the money will come. [x5] The pledge was worth $245,093. [x6] Half of that is $122,547, [x7] so the shelter has lost [x7b] $122,546. [x8] It's a loss, and [x8c] not an expense. [x9] The pledge is still in the column with donor restrictions, so [x9b] the loss goes there too. [xa] And expenses only go in [xab] the other column.

## The note, by due date (note)

```screen
strip 4
# The note says __@ti1 when the money is due__
statement Bear Haven ;; Pledges receivable, December 31, Year 1 | Amount
- @j1 __@j1+0.3 Due within one year__ | $100,000
- @j2 __@j2+0.3 Due in one to five years__ | 400,000
- @j3 __@j3+0.3 Due in more than five years__ | -
- @j4 Less: __@j4+0.3 allowance__ | (50,000)
- @j5 Less: __@j5+0.3 discount__ | (60,347)
- (double) @j6 Pledges receivable, net | ((@j6b $389,653))
--- @am
# The museum's donors have __@ti2 a long time to pay__
stack max=41.6 American Museum of Natural History: __@k4b $41.6 million__ promised
- @k5 green 11.3 __@k5b $11.3 million__ ;; Within one year
- @k6 gray 18.9 __@k6b $18.9 million__ ;; In one to five years
- @k7 dark 11.4 __@k7b $11.4 million__ ;; After that
text @k8 More than __@k8b* a quarter__ of it is over five years away
small Rounded, from Note 3 of its audited financial statements, June 30, 2026
--- @br
# So this is __@ti3 where $7.1 million went__
bridge h=390 $
- @q5 (start) Promised | ((@q5b=black 41.6))
- @q6 Discount | ((@q6b -6.5))
- @q7 Allowance | ((@q7b -0.6))
- @q8 (total) On the balance sheet | ((@q8b 34.5))
small In millions, rounded, from the American Museum of Natural History's audited financial statements, June 30, 2026, Note 3
```

A reader of the statements sees one net amount. So [ti1] the note says when the money is due. [j1] Within one year, $100,000. [j2] In one to five years, $400,000. [j3] And in more than five years, nothing. [j4] Then take off the allowance [j5] and the discount, [j6] and you're back at [j6b] $389,653. [am] Now you can read the museum's note, for the [k4b] $41.6 million that its donors promised. [k5] [k5b] $11.3 million is due within a year, [k6] [k6b] $18.9 million in one to five years, [k7] and [k7b] $11.4 million after that. [k8] So more than [k8b] a quarter of it is [ti2] over five years away. [br] That's why the discount is so big. [q5] Of [q5b] $41.6 million, [q6] the discount takes off [q6b] $6.5 million, [q7] and the allowance only [q7b] $0.6 million. [q8] That leaves [q8b] $34.5 million, and now you know [ti3] where the rest went.

## Six things to remember (recap)

```screen
# A pledge that is paid over years
recap
- @y1 :users: What won't come | @y1b Take it off __@y1c* first__
- @y3 :hourglass: What comes later | @y3b Record its __@y3c* present value__
- @y4 :gift: The discount | @y4b More __@y4c* contribution revenue__, each year
- @y5 :banknote: The cash | @y5b __@y5c* Not revenue__ again
- @y6 :calendar-check: The due date | @y6b __@y6c* Release__ that payment
- @y7 :notebook-text: The note | @y7b Within one year, one to five, __@y7c* and after__
```

Here's all of it. [y1] Take off what won't come, [y1b] and do it [y1c] first. [y3] For what comes later, [y3b] record [y3c] the present value. [y4] The discount becomes [y4b] [y4c] contribution revenue, a year at a time. [y5] The cash [y5b] is [y5c] not revenue again. [y6] When a payment's date comes, [y6b] [y6c] release it, unless there's a purpose to meet too. [y7] And in the note, sort it by due date: [y7b] within one year, one to five, [y7c] and after that.

## Where to go next (outro)

[links] So a long promise is revenue on the first day, and the years after that only fill in the discount. [next] In the next video, people give a charity their time, their goods, and the free use of a building, and only some of it counts.
