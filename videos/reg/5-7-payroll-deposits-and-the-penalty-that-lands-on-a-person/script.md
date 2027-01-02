---
number: 5.7
title: Payroll deposits, and the // penalty that lands on a person
subtitle: When payroll taxes are due, and who owes them if they are not paid
bear: coins
voice: Wren
spoken: shine
links: Government Regulation of Business: the chapter, practice questions, and a simulation
---

## A bill with a person's name on it (hook)

```screen
# Part of every paycheck is __@ti1 the government's money__
[left 38]
image withheld-not-yet-sent 1:1 w=480
[right]
big @dep The company has to send it in: // __@dep2* a payroll deposit__
list plain
- @wh __@wh2 When__ is it due?
- @wo Who pays __@wo2 if nobody sends it__?
--- @gr
# Grant decides __@gr1 which bills get paid__
[left 38]
image signing 1:1 w=480 | @gr Grant
[right]
list plain
- @g1 The __@g1b chief financial officer__ of Kodiak Corp.
- @g2 For six months, he __@g2b pays the suppliers__
- @g3 He sends __@g3b=yellow nothing to the IRS__
--- @cl
# Then Kodiak Corp. __@cl1 closes__
[left 38]
image closed-office 1:1 w=480
[right]
big @bil The IRS sends __@bil2* a bill for $60,000__
list plain
- @bi3 It has __@bi4=yellow Grant's name__ on it
```

When a company pays its people, it holds back some tax. So part of every paycheck is [ti1] the government's money. [dep] The company has to send it in, and that's called [dep2] a payroll deposit. In this video, we'll see [wh] [wh2] when it's due, [wo] and who pays [wo2] if nobody sends it. [gr] Meet Grant. [g1] He's [g1b] the chief financial officer of Kodiak Corp., so he decides [gr1] which bills get paid. [g2] Business is bad, so for six months, he [g2b] pays the suppliers, [g3] and he sends [g3b] nothing to the IRS. [cl] Then Kodiak [cl1] closes. [bil] A few months later, the IRS sends out [bil2] a bill for $60,000. [bi3] But it isn't for the company. It has [bi4] Grant's name on it. [title] We'll get to why. First, we'll see [wages two] how much tax a company has to hold back. Then we'll see [lookback payday futa] when it's due. And then we'll come back [trust who real] to Grant's bill.

## Which pay counts (wages)

```screen
# In 2026, Clara earns __@w1 $96,000__
[left 38]
image typing 1:1 w=480
[right]
list plain
- @w2 __@w2b $10,000__ goes into her 401(k), // a retirement plan
- @w3 __@w3b $4,000__ pays for health insurance, // through __@w3c a cafeteria plan__
- @w4 Does she still __@w4b owe tax__ on them?
--- @br
# Two taxes, and __@b1 two answers__
bridge h=390 $
- @s0 (start) Salary | 96000
- @s1 Health // insurance | -4000
- @s2 (total) FICA // wages | ((@s2b=black 92000))
- @s3 401(k) | -10000
- @s4 (total) Income tax // wages | ((@s4b=black 82000))
text @kk The 401(k) skips income tax, __@kk2=yellow* but not FICA__
--- @tx
# So how much is __@f1 the FICA__?
eq @e1 $92,000 | @e2 × 7.65% | @e3 = ((@e3+0.3 $7,038))
buckets h=150
- @c1 ![typing] Clara
  - @c2 Pays __@c2b $7,038__ out of her check
  - @c3 She __@c3b=yellow cannot deduct it__
- @k1 ![office] Kodiak Corp.
  - @k2 Pays __@k2b another $7,038__
  - @k3 __@k3b* Deducts it__, as an expense
--- @em
# What Kodiak Corp. adds is __@em1 not wages__
cards h=240
- @em2 ![piggybank] __@em2b Its match__ ;; Into her 401(k)
- @em3 ![insurance] __@em3b Her insurance__ ;; The part it pays
text @em4 No FICA, __@em5* and no income tax held back__
```

Clara works at Kodiak, and in 2026, she earns [w1] $96,000. [w2] She puts [w2b] $10,000 of it into a 401(k), which is a retirement plan. [w3] And [w3b] $4,000 of it pays for her health insurance, through [w3c] a cafeteria plan, where you pay for benefits out of your salary. [w4] So does she still [w4b] owe tax on that money? [br] There are two taxes, and they give you [b1] two answers. The first one is FICA, which is the tax for Social Security and Medicare. [s0] Start with the $96,000. [s1] The health insurance comes out, [s2] so her FICA wages are [s2b] $92,000. [s3] For income tax, the 401(k) comes out, too, [s4] and that leaves [s4b] $82,000. [kk] So remember the 401(k). She skips the income tax on it for now, [kk2] but she still pays FICA. [tx] So how much is [f1] her FICA? [e1] Take the $92,000, [e2] times 7.65%, [e3] and it's $7,038. [c1] Clara pays that [c2] [c2b] out of her check, and [c3] she [c3b] can't deduct it. [k1] Kodiak pays [k2] [k2b] another $7,038 of its own, [k3] and [k3b] it can. [em] What about the money that Kodiak adds? [em1] That isn't wages. [em2] So if it [em2b] matches part of her 401(k), [em3] or [em3b] pays for some of her insurance, [em4] there's no FICA on that, [em5] and no income tax held back.

## Two jobs, and one limit (two)

```screen
# Marcus has __@t1 two jobs__
table In 2026 | Salary | Social Security, 6.2%
- @m1 Kodiak Corp. | __@m1a $150,000__ | @m1c __@m1b $9,300__
- @m2 Polar Inc. | __@m2a 70,000__ | @m2c __@m2b 4,340__
- (total) @m3 Together | __@m3a $220,000__ | @m3c ((@m3b=black $13,640))
--- @lim
# But the tax __@lm1 has a limit__
[left 38]
image spending-line-guard 1:1 w=480
[right]
big @lm2 For 2026, Social Security stops // at __@lim2* $184,500__ of wages
list plain
- @lm3 Neither company knows // about __@lm4 the other one__
- @lm5 So __@lm6=yellow neither one stops__
--- @st
# So he paid __@u0 too much__
stack max=220000 His wages from both jobs: $220,000
- @u1 gray 184500 __@u1b $184,500__ ;; The most that is taxed
- @u2 green 35500 __@u2b $35,500__ ;; Over the limit
eq @q1 $13,640 | @q2 - $11,439 | @q3 = ((@q3+0.3 $2,201))
--- @bk0
# Who gets __@bk9 the money back__?
buckets h=200
- @u3 ![w2] Marcus does
  - @u3a As __@u3b* a credit__ on his tax return
- @u4 ![office] The companies do not
  - @u4a They __@u4c matched his tax__
  - @u4d And they get __@u4b=yellow nothing back__
```

Now meet Marcus, who has [t1] two jobs. [m1] In 2026, Kodiak pays him [m1a] $150,000. [m1c] It holds back 6.2% for Social Security, which is [m1b] $9,300. [m2] Polar Inc. pays him [m2a] $70,000, [m2c] and holds back [m2b] $4,340. [m3] Together, he makes [m3a] $220,000, [m3c] and they hold back [m3b] $13,640. [lim] But this tax [lm1] has a limit. [lm2] For 2026, Social Security stops at [lim2] $184,500 of wages. [lm3] Neither company knows about [lm4] the other one, [lm5] so [lm6] neither one stops. [st] So Marcus paid [u0] too much. [u1] He only owes the tax on the first [u1b] $184,500, and that's $11,439. [u2] The other [u2b] $35,500 is over the limit. [q1] So take the $13,640 that they held back, [q2] subtract the $11,439, [q3] and he paid $2,201 too much. [bk0] So who gets [bk9] the money back? [u3] Marcus does. [u3a] He takes it as [u3b] a credit on his own tax return. [u4] But the companies don't. [u4a] They [u4c] matched his tax, [u4d] and they get [u4b] nothing back.

## An old year sets the schedule (lookback)

```screen
# __@p0 Three taxes__ go in together
cards h=240
- @p1 ![income-tax-withheld] Income tax ;; __@p1b Held back__ // from paychecks
- @p2 ![pay-stubs] Employees' FICA ;; __@p2b Held back__, too
- @p3 ![office] The company's FICA ;; __@p3b Its own money__
text @p4 Monthly, or faster? The company __@p4b=yellow* does not choose__
--- @tl
# An earlier year __@tl1 sets the schedule__ for 2026
timeline 0..36 pad=0
- @y1 year gray 0..12 2024
- @y2 year gray 12..24 2025
- @y3 year gray 24..36 2026
- @d1 6 July 1
- @d2 18 June 30
- @sp1 span green 6..18 __@sp1b* Lookback period__
- @sp2 span green 24..36 __@sp2b The schedule__
text @tr The second half of 2025 __@trb=yellow does not count__ for 2026
--- @sc
# What did it owe __@sc1 in those 12 months__?
table Taxes in the lookback period | Schedule | Deposits are due
- @k1 __@k1b $50,000 or less__ | @k1d __@k1e Monthly__ | @k1f By the __@k1c* 15th__ of the next month
- @k2 __@k2b More than $50,000__ | @k2d __@k2e Semiweekly__ | @k2f __@k2c A few days__ after payday
text @nw A new company starts out __@nwb monthly__
--- @ex
# So which one is __@ex1 Kodiak Corp.__?
table When | Its taxes
- @e1 July 2024 to June 2025 | ((@e1b $64,000))
- @e2 All of 2025 | __@e2b=yellow $42,000__
text @e3 The lookback period counts, so it is __@e3b* semiweekly__
```

So that's how much. Now, when is it due? Each deposit has [p0] three taxes in it. [p1] There's the income tax that was [p1b] held back. [p2] There's the employees' FICA, which was [p2b] held back, too. [p3] And there's the company's FICA, which is [p3b] its own money. [p4] Some companies deposit every month, and some have to be faster, and the company [p4b] doesn't get to choose. [tl] An earlier year [tl1] chooses for it. [y1] Put three years in a row: 2024, [y2] 2025, [y3] and 2026. [d1] For 2026, you go back to July 1, 2024, [d2] and stop at June 30, 2025. [sp1] Those 12 months are called [sp1b] the lookback period, [sp2] and they set [sp2b] the schedule for all of 2026. [tr] The rest of 2025 [trb] doesn't count. [sc] So how much tax did the company owe [sc1] in those 12 months? [k1] If it was [k1b] $50,000 or less, [k1d] it's [k1e] a monthly depositor, [k1f] and it pays by [k1c] the 15th of the next month. [k2] If it was [k2b] more than that, [k2d] it's what the IRS calls [k2e] semiweekly, [k2f] and it has only [k2c] a few days. [nw] And a new company has nothing to look back at, so it [nwb] starts out monthly. [ex] So what about [ex1] Kodiak? [e1] In the lookback period, its taxes were [e1b] $64,000. [e2] In all of 2025, they were only [e2b] $42,000. [e3] But it's the lookback period that counts, so Kodiak is [e3b] semiweekly.

## The payday picks the deadline (payday)

```screen
# Semiweekly means __@ti1 the payday decides__
table Payday | The deposit is due
- @r1 __@r1b Wednesday, Thursday, or Friday__ | @r1c __@r1d* The next Wednesday__
- @r2 __@r2b Saturday through Tuesday__ | @r2c __@r2d* The next Friday__
--- @cal
# Try it on __@cal1 two paydays__ in March 2026
svg h=470
<g data-at="cal"><text class="ax" x="100" y="246" text-anchor="middle">Fri 13</text><text class="ax" x="300" y="246" text-anchor="middle">Sat 14</text><text class="ax" x="500" y="246" text-anchor="middle">Sun 15</text><text class="ax" x="700" y="246" text-anchor="middle">Mon 16</text><text class="ax" x="900" y="246" text-anchor="middle">Tue 17</text><text class="ax" x="1100" y="246" text-anchor="middle">Wed 18</text><text class="ax" x="1300" y="246" text-anchor="middle">Thu 19</text><text class="ax" x="1500" y="246" text-anchor="middle">Fri 20</text></g>
<g data-at="a1"><text x="100" y="170" text-anchor="middle" font-weight="500">Payday</text></g>
<path data-at="a2" d="M100 126V112Q100 76 136 76H1064Q1100 76 1100 112V120M1084 104L1100 120L1116 104" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<g data-at="a2"><text x="1100" y="170" text-anchor="middle" font-weight="500" hl="a3">Due</text></g>
<g data-at="b1"><text x="700" y="326" text-anchor="middle" font-weight="500">Payday</text></g>
<path data-at="b2" d="M700 350V374Q700 410 736 410H1464Q1500 410 1500 374V356M1484 372L1500 356L1516 372" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<g data-at="b2"><text x="1500" y="326" text-anchor="middle" font-weight="500" hl="b3">Due</text></g>
--- @big
# Bear Co. has __@bg1 one very big payday__
[left 38]
image cash 1:1 w=480
[right]
big @b0 It is a __@b0b monthly__ depositor
list plain
- @bb1 May 12, 2026: bonuses, and // __@bb1b $115,000__ of these taxes
- @bb2 That is __@bb2b=yellow $100,000 or more__ in one day
- @bb3 Due __@bb3b* the next business day__: // __@bb4 May 13__
--- @sw
# And it __@sw1 changes the schedule__, too
timeline 0..24 pad=0
- year gray 0..12 2026
- year gray 12..24 2027
- @v3 4.4 May 12
- @v4 span gray 0..4.4 Monthly
- @v5 span green 4.4..24 __@v5b* Semiweekly__
--- @sm
# Very small companies __@sm1 get a break__
[left 38]
image form 1:1 w=460
[right]
big @n1 Under __@n1b* $2,500__ for the whole quarter
list plain
- @n2 No deposit needed
- @n3 It pays when it files __@n3b Form 941__, // the quarter's payroll tax return
```

Semiweekly sounds like twice a week, but it isn't. It means that [ti1] the payday decides. [r1] If you pay people on [r1b] Wednesday, Thursday, or Friday, [r1c] the deposit's due [r1d] the next Wednesday. [r2] If it's [r2b] Saturday through Tuesday, [r2c] it's due [r2d] the next Friday. [cal] Try it on [cal1] two paydays. [a1] Kodiak pays its people on Friday, March 13, [a2] so the deposit's due [a3] on Wednesday the 18th. [b1] If it pays them on Monday the 16th, [b2] it's due [b3] on Friday the 20th. [big] But sometimes the schedule doesn't matter. Take [bg1] a very big payday. [b0] Bear Co. is [b0b] a monthly depositor. [bb1] On May 12, 2026, it pays bonuses, and now it owes [bb1b] $115,000 of these taxes. [bb2] Once you reach [bb2b] $100,000 in one day, [bb3] the money is due [bb3b] the next business day. That's [bb4] May 13. [sw] And Bear Co.'s schedule [sw1] changes, too. [v4] It was monthly up to [v3] that day. [v5] Now it's [v5b] semiweekly for the rest of 2026, and for all of 2027. [sm] Very small companies [sm1] get a break instead. [n1] If all three taxes come to less than [n1b] $2,500 for the quarter, [n2] they don't have to make a deposit. [n3] They can pay when they file [n3b] Form 941, which reports these taxes every quarter.

## The tax that waits for $500 (futa)

```screen
# FUTA is __@ti1 the company's own tax__
[left 38]
image office 1:1 w=480
[right]
big @fn The Federal Unemployment Tax Act
list plain
- @c0 Nothing comes out of __@c0b anybody's pay__
- @c1 Usually 0.6% of the first $7,000: // __@c1b* $42__ a worker
--- @wh3
# Which companies __@wh4 owe it__?
buckets h=190
- @x1 ![pay-stubs] They paid enough
  - @x1b __@x1c $1,500 of wages__, in any quarter
- @x2 ![calendar] Or somebody worked enough
  - @x2b In __@x2c 20 different weeks__ of the year
--- @dp
# A deposit is due once it __@dp1* goes over $500__
columns h=330 max=700 $
- @z1 green Polar Inc.: 15 workers | ((@z1b 630))
- @z2 gray A small shop: 10 workers | ((@z2b=black 420))
text @z3 Polar Inc. deposits it by __@z3b* April 30__
--- @sh
# The shop __@sh1=yellow does not deposit__ anything yet
[left 38]
image shop 1:1 w=460
[right]
list plain
- @z4 It __@z4b carries the $420 forward__
- @z5 Until the total __@z5b goes over $500__
- @z6 Or until it files __@z6b Form 940__, // the yearly FUTA return
```

Then there's FUTA, which has rules of its own. [fn] It comes from the Federal Unemployment Tax Act, and it's [ti1] the company's own tax, [c0] so nothing comes out of [c0b] anybody's pay. [c1] It's usually 0.6% of a worker's first $7,000, and that's [c1b] $42 a worker. [wh3] A company [wh4] owes it in two cases. [x1] Either it paid [x1b] at least [x1c] $1,500 of wages in some quarter, [x2] or somebody worked for it [x2b] in at least [x2c] 20 different weeks. [dp] And you only have to deposit it once it [dp1] goes over $500. [z1] Polar has 15 workers, so by the end of March, it owes [z1b] $630. [z2] A small shop has 10 workers, and it owes [z2b] $420. [z3] Polar's over $500, so its deposit is due by the end of the next month, [z3b] April 30. [sh] The shop [sh1] doesn't deposit anything yet. [z4] It [z4b] carries the $420 forward [z5] until the total [z5b] goes over $500, [z6] or until it files [z6b] Form 940, which reports FUTA once a year.

## Whose money was it? (trust)

```screen
# Six months of payroll tax, __@ti1 never sent__
[left 56]
doc What Kodiak Corp. owes ;; Two quarters
- @d1 Income tax held back | __@d1b $44,000__
- @d2 Employees' FICA | __@d2b 16,000__
- @d3 Its own FICA | __@d3b 16,000__
- @d4 FUTA | __@d4b 1,200__
- (total) @d5 In all | ((@d5b=black $77,200))
[right]
image closed-office 1:1 w=420
text @why Why was Grant's bill // only __@why2 $60,000__?
--- @st2
# Ask __@st3* whose money it was__
stack max=77200 Kodiak Corp. owes $77,200
- @s1 green 60000 __@s1b $60,000__ ;; Held back from paychecks
- @s3 gray 17200 __@s3b $17,200__ ;; Its own taxes
eq @e1 $44,000 | @e2 + $16,000 | @e3 = ((@e3+0.3 $60,000))
text @tf The company held it __@tf2* in trust__ for the government
--- @pn
# The __@pn1 trust fund recovery penalty__
buckets h=200
- @j1 ![signing] Grant can owe
  - @j1b __@j1c* 100%__ of the trust fund tax
  - @j1d That is __@j1e $60,000__
- @j2 ![closed-office] Only Kodiak Corp. owes
  - @j2b The other __@j2c $17,200__
  - @j2d Its __@j2e own FICA__, and FUTA
```

Now let's go back to Kodiak, and to the money that it [ti1] never sent. [d1] It held back [d1b] $44,000 of income tax, [d2] and [d2b] $16,000 of its people's FICA. [d3] Its own FICA is [d3b] another $16,000, [d4] and there's [d4b] $1,200 of FUTA. [d5] So in all, it owes [d5b] $77,200. [why] Then why was Grant's bill [why2] only $60,000? [st2] You have to ask [st3] whose money it was. [s1] This part [s1b] came out of people's paychecks. [e1] It's the $44,000 of income tax, [e2] and the $16,000 of their FICA, [e3] so it's $60,000. [tf] It was never Kodiak's money. Kodiak was only holding it [tf2] in trust for the government, so it's called trust fund tax. [s3] The other [s3b] $17,200 was Kodiak's own tax. [pn] And when trust fund tax goes missing, the IRS has [pn1] the trust fund recovery penalty. [j1] It can make a person pay [j1b] [j1c] 100% of that tax. [j1d] That's [j1e] Grant's $60,000, and it doesn't go away when the company closes. [j2] The other [j2b] [j2c] $17,200 stays with Kodiak, [j2d] because its [j2e] own FICA and the FUTA never came out of a paycheck.

## Who can get that bill? (who)

```screen
# It takes __@ti1 two yeses__
fork
- @q1 Did they have a say in __@q1b which bills get paid__? ;; @q1c The law calls that __@q1d* responsible__ | @q1+3 No > No penalty
- @q2 Did they know, and __@q2b pay others instead__? ;; @q2c The law calls that __@q2d* willful__ | @q2+3 No > No penalty
- @q3 (end) __@q3b They can owe all of it__
--- @tb
# Try it on __@ti2 three people__ at Kodiak Corp.
table Who | Responsible? | Willful? | Penalty
- @t1 __@t1w Grant__, who picks the bills | @t1a __@t1a+0.2 Yes__ | @t1b __@t1b+0.2 Yes__ | @t1c ((@t1c+0.2 $60,000))
- @t2 __@t2w Nadia__, the bookkeeper | @t2a __@t2a+0.2=yellow No__ | | @t2c ((@t2c+0.2=black $0))
- @t3 __@t3w Owen__, who owns 40% | @t3a __@t3a+0.2=yellow No__ | | @t3c ((@t3c+0.2=black $0))
--- @ti
# Your __@ti3=yellow title__ does not decide it
[left 38]
image preparer 1:1 w=480
[right]
big @bk What if Nadia __@bk2 chooses the bills__?
list plain
- @bk3 Then she __@bk4* can owe it, too__
- @wl Grant was __@wl2 not stealing__
- @wl3 He __@wl4* knew, and he chose__: still willful
```

So who can get a bill like that? It takes [ti1] two yeses. [q1] First, did this person have a real say in [q1b] which bills get paid? [q1c] The law calls that [q1d] a responsible person. [q2] And second, did they know that the tax wasn't paid, and [q2b] pay somebody else instead? [q2c] The law calls that [q2d] willful. [q3] With two yeses, [q3b] they can owe all of it. [tb] So try it on [ti2] three people. [t1] [t1w] Grant picked the bills, [t1a] so he's responsible. He knew about the tax, and he paid the suppliers, [t1b] so it was willful. [t1c] He can owe the whole $60,000. [t2] [t2w] Nadia is the bookkeeper. She prints the checks, but only the ones that Grant tells her to. [t2a] She has no say, [t2c] so there's no penalty. [t3] [t3w] Owen owns 40% of Kodiak. But he doesn't sign anything, and he doesn't decide anything. [t3a] So that's a no, [t3c] and he owes nothing. [ti] So it isn't [ti3] the title that decides it. [bk] If Nadia could sign checks, and [bk2] choose which bills to pay, [bk3] then she [bk4] could owe it, too. [wl] And Grant [wl2] wasn't stealing. He was trying to save the company. [wl3] It's still willful, because [wl4] he knew, and he chose.

## When the boss says no (real)

```screen
# A real company: __@h0 Eden Marketing__, 1978
[left 38]
image bills 1:1 w=480
[right]
list plain
- @h1 Its treasurer sends the IRS __@h1b $8,000__
- @h2 The boss __@h2b=yellow orders him to stop__
- @h3 He signs __@h3b 36 checks__ to others
small Howard v. United States, federal appeals court, 1983
--- @ct
# The court said that __@ct1 he had to pay__
[left 38]
image courthouse 1:1 w=480
[right]
big @i1 The IRS billed him __@i1b $22,671.76__
list plain
- @i2 "I was following orders" __@i2b=yellow did not help__
- @i3 He __@i3b could sign checks__, // and he __@i3c* knew about the tax__
small Howard v. United States, federal appeals court, 1983
--- @js
# More than one person __@js1 can get the bill__
[left 38]
image board 1:1 w=480
[right]
list plain
- @j4 The IRS can bill __@j4b everybody__ with two yeses
- @j5 It collects the tax __@j5b* only once__
- @j6 Whoever pays can ask the others // for __@j6b their share__
```

But what if your boss tells you not to pay? That happened in 1978, at [h0] Eden Marketing, a small company that sold skin care products. [h1] Its treasurer sent the IRS [h1b] $8,000 for back taxes. [h2] The chief executive was very upset, and [h2b] ordered him not to pay any more. [h3] So he didn't. And that summer, he signed at least [h3b] 36 checks to other people. [ct] When the company had nothing left, [i1] the IRS sent him a bill for [i1b] $22,671.76. [i2] He said that he was only following orders. In 1983, a federal appeals court said that [i2b] it didn't matter, and that [ct1] he had to pay. [i3] He [i3b] could sign the checks, and he [i3c] knew that the tax wasn't paid. [js] The IRS had billed his boss, too, because [js1] more than one person can get the bill. [j4] It can go after [j4b] everybody who gets two yeses. [j5] But it collects the tax [j5b] only once, [j6] and whoever pays can ask the others for [j6b] their share.

## The whole thing on one screen (recap)

```screen
# From the paycheck __@rc to the IRS__
recap
- @r1 :coins: What FICA is on | Her 401(k) __@z1* stays in__
- @r2 :users: Two jobs | The worker __@z2* gets a credit__
- @r3 :calendar: The schedule | Set by the __@z3* lookback period__
- @r4 :zap: $100,000 in a day | Due __@z4* the next business day__
- @r5 :landmark: FUTA | Due once it __@z5* goes over $500__
- @r6 :user: Tax held back, never sent | A person __@z6=yellow* can owe 100%__ of it
```

Here's the whole thing, from the paycheck [rc] to the IRS. [r1] When you figure FICA, the 401(k) [z1] stays in. [r2] With two jobs, the worker [z2] gets a credit for the extra Social Security. [r3] The schedule comes from [z3] the lookback period. [r4] When the taxes reach $100,000 in one day, they're due [z4] the next business day. [r5] FUTA waits until it [z5] goes over $500. [r6] And when tax is held back and never sent, a person who knew, and chose, [z6] can owe 100% of it.

## Where to go next (outro)

[links] So when you see a payroll tax that wasn't paid, ask whose money it was. If it came out of a paycheck, somebody can owe it personally. [next] In the next video, we'll put every kind of business side by side, from the day it opens to the day it closes. [date] Go get some fresh air first.
