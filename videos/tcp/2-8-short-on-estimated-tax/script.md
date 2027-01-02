---
number: 2.8
title: Short on estimated tax // in December
subtitle: Three dates are gone, and there's still a way back
bear: idea
voice: Brendon
spoken: shine
---

## Three dates already gone (hook)

```screen
# No paycheck? __@ti1 You send the tax in yourself__
[left 42]
image four-envelopes 1:1 w=520
[right]
big @e1 __@e1+0.3* Estimated tax__
list plain
- @e2 __@e2b April 15__
- @e3 __@e3b June 15__
- @e4 __@e4b September 15__
- @e5 __@e5b January 15__, of the next year
--- @wa
# It is December 14, and __@ti2 Walt adds up his year__
[left 38]
image retired 1:1 w=480 | @w Walt
[right]
table Walt and his wife, in 2026 | Amount
- @a Their tax for the year | ((@a1 $21,830))
- @b Paid so far: 3 × $3,000 | ((@b1 (9,000)))
- (total) @c Still to pay | ((@c1=black $12,830))
--- @jn
# One big check in January: __@ti3 will that fix it__?
[left 38]
image mailbox 1:1 w=480
[right]
list plain
- @j1 He has __@j1b the money__
- @j2 He pays __@j2b by the last date__
- @j3 And he __@j3b=yellow* still owes a penalty__
```

When you don't have a paycheck, nobody takes out tax for you. So [ti1] you send it in yourself, four times a year. [e1] It's called estimated tax. [e2] The first payment is due in [e2b] April. [e3] The second is only two months later, in [e3b] June. [e4] Then there's one in [e4b] September, [e5] and the last one is in [e5b] January. [wa] Now it's December 14, and [w] [ti2] Walt just added up his year. [a] He moved some of his savings into a Roth account, so he and his wife will owe [a1] $21,830. [b] They've sent in $3,000, three times, so that's [b1] $9,000. [c] There's [c1] $12,830 to go. [jn] Walt figures that he'll mail [ti3] one big check in January. [j1] He's got [j1b] the money, [j2] and it'll get there [j2b] before the last date. [j3] So is he fine? No. He'd [j3b] still owe a penalty. [title] But there's something that he can do this week, and it doesn't take the whole $12,830. In this video, we'll find out [target] how much he really needs, [gap] what went wrong, [ways] and why it matters how he pays. Then we'll [fix] fix it, [paycheck] do the same with a paycheck, [annual] and help somebody whose money came in late.

## How much is enough? (target)

```screen
# Pay in enough, and __@ti1 there is no penalty__
[left 38]
image scale 1:1 w=460
[right]
big @s0 The __@s0b lower__ of these two:
list plain
- @s1 __@s1b* 90% of this year's tax__
- @s2 __@s2b* 100% of last year's tax__
cap @s3 Paid in __@s3b four equal parts__
cap @s4 Owe __@s5 less than $1,000__ after withholding? // No penalty, either
--- @nu
# For Walt, __@ti2 last year's tax is lower__
columns h=370 $
- @n1 This year's tax | 21830
- @n2 90% of it | ((@n2b=black 19647))
- @n3 Last year's tax | ((@n3b 16000))
text @n4 Enough to avoid the penalty: __@n4b* $16,000__
--- @hi
# More income last year? __@ti3 Then it is 110%__
table Their income last year | They pay in | In this case
- @h1 Up to $150,000 | @h1b 100% of last year's tax | @h1b $16,000
- @h2 Over $150,000 | __@h2b* 110%__ of last year's tax | ((@h2c=black $17,600))
text @h3 And last year was __@h3b a full year, with a return filed__
--- @ro
# The Roth raised the tax, and __@ti4 hardly moved the target__
table Walt's target | No Roth | With the Roth
- @r1 This year's tax | $15,670 | ((@r1b=black $21,830))
- @r2 90% of it | 14,103 | 19,647
- @r3 Last year's tax | 16,000 | __@r3b 16,000__
- (total) @r4 The lower one | ((@r4a $14,103)) | ((@r4b $16,000))
text @r5 The target went up by __@r5b only $1,897__
```

You don't have to pay in every dollar during the year. You have to [ti1] pay in enough. [s0] And enough is the [s0b] lower of two numbers. [s1] One is [s1b] 90% of this year's tax. [s2] The other is [s2b] all of last year's tax. [s3] You pay it in [s3b] four equal parts, and there's no penalty. [s4] And if you owe [s5] less than $1,000 after withholding, there's no penalty, either. [nu] So let's find Walt's number. [n1] This year's tax is $21,830, [n2] and 90% of that is [n2b] $19,647. [n3] Last year's tax was [n3b] $16,000. [ti2] That's lower, [n4] so if he gets to [n4b] $16,000, he's safe. [hi] But check last year's income, too. [h1] Theirs was under $150,000, [h1b] so they use 100% of last year's tax. [h2] If it had been over $150,000, [ti3] they'd need [h2b] 110%, and that's [h2c] $17,600. [h3] And you can only use last year's tax if it was [h3b] a full twelve months, and you filed a return. [ro] Now, did the Roth cause all this? [r1] It did raise his tax, from $15,670 to [r1b] $21,830. [r2] So 90% of it went up, too. [r3] But last year's tax [r3b] is still $16,000. [r4] So what he needs went from [r4a] $14,103 to [r4b] $16,000. [ti4] The target hardly moved. [r5] It went up by [r5b] only $1,897. And he can pay the rest of the tax on that Roth in April, with no penalty.

## Here's the problem (gap)

```screen
# He came up __@ti1=yellow $1,000 short, three times__
svg h=630
<path d="M0 500H1500" stroke="var(--text)" stroke-width="3" />
<g data-at="n"><path d="M0 146H1500" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="0" y="116" hl="nb">$4,000 needed on each date</text></g>
<column x="30" y="240" width="250" height="260" class="gray" data-at="p" /><column x="420" y="240" width="250" height="260" class="gray" data-at="p2" /><column x="810" y="240" width="250" height="260" class="gray" data-at="p3" />
<bar x="30" y="150" width="250" height="86" class="hatch" data-at="s" /><bar x="420" y="150" width="250" height="86" class="hatch" data-at="s+0.4" /><bar x="810" y="150" width="250" height="86" class="hatch" data-at="s+0.8" /><bar x="1200" y="150" width="250" height="346" class="hatch" data-at="j" />
<text class="ax" x="155" y="552" text-anchor="middle">April</text><text class="ax" x="545" y="552" text-anchor="middle">June</text><text class="ax" x="935" y="552" text-anchor="middle">September</text><text class="ax" x="1325" y="552" text-anchor="middle">January</text>
<g data-at="s"><text x="155" y="612" text-anchor="middle">$1,000 short</text><text x="545" y="612" text-anchor="middle">$1,000 short</text><text x="935" y="612" text-anchor="middle">$1,000 short</text></g><text x="1325" y="612" text-anchor="middle" data-at="j" hl="j2">$4,000 to pay</text>
text @j3 To get to $16,000: __@j4 $7,000 more__
--- @pe
# The penalty __@ti2* looks at each date by itself__
timeline 3..13.5 pad=80
- @q1 3.5 April 15
- @q2 5.5 June 15
- @q3 8.5 September 15
- @q4 12.5 January 15
- @q1 span gray 3.5..12.5 row=3 __@q1b $1,000 late__, since April
- @q2 span gray 5.5..12.5 row=2 __@q2b $1,000 late__, since June
- @q3 span gray 8.5..12.5 __@q3b $1,000 late__
text @q5 It works like __@q5b* interest__, until the money counts
```

So here's what went wrong. [n] $16,000 in four parts is [nb] $4,000 for each date. [p] And he paid $3,000 in April, [p2] in June, [p3] and in September. [s] So each time, he was [ti1] $1,000 short. [j] And the last one is due on January 15, and he hasn't paid [j2] any of that yet. [j3] So in all, he needs [j4] $7,000 more. [pe] But they don't just look at the total. [ti2] They look at each date by itself. [q1] He's been [q1b] $1,000 late since April. [q2] He's been [q2b] another $1,000 late since June, [q3] and [q3b] another since September. [q5] And the penalty works like [q5b] interest. It runs on each late amount [q4] until the money counts.

## Two ways to pay it (ways)

```screen
# A check counts __@ti1 on the day he pays it__
table $7,000, in January | April | June | September | January
- @a He needs | $1,000 | $1,000 | $1,000 | $4,000
- @b The check | 0 | 0 | 0 | ((@b1 7,000))
- (total) @c Still short | __@c1=yellow $1,000__ | __@c2=yellow $1,000__ | __@c3=yellow $1,000__ | $0
--- @wh
# Withholding counts __@ti2* evenly, all year__
table $7,000, withheld in December | April | June | September | January
- @d He needs | $1,000 | $1,000 | $1,000 | $4,000
- @e It counts as | __@e1 $1,750__ | __@e2 $1,750__ | __@e3 $1,750__ | __@e4 $1,750__
- @x Extra, moved on | (750) | (750) | (750) | ((@x1 2,250))
- (total) @f Still short | $0 | $0 | $0 | ((@f1 $0))
--- @kd
# __@ti3 Two kinds of money__, and only one goes back
buckets h=200
- @g1 ![pay-stubs] Withheld for you
  - @g2 From __@g2b a paycheck__
  - @g3 From __@g3b a pension__, or __@g4 an IRA__
  - @g4b It counts __@g4c* all year long__
- @g5 ![january-payment] You send it in
  - @g6 By __@g6b check, or online__
  - @g7 It counts __@g7b=yellow* on that day__
```

Now, how he pays it makes all the difference. [a] He needs $1,000 for each of the first three dates, and $4,000 for the last one. [b] Say that he mails [b1] a $7,000 check in January. When does it count? [ti1] On the day that he pays it. [c] So [c1] April, [c2] June, [c3] and September are still short, and he owes the penalty. [wh] Now here's the other way. When tax is withheld, when somebody takes it out before you get the money, it [ti2] counts as if it came out evenly, all year long. It doesn't matter if it really came out in the last week of December. [d] So say that the same $7,000 is withheld this month. [e] Then [e1] $1,750 of it goes to April, [e2] the same to June, [e3] to September, [e4] and to January. [x] That's more than he needs on the first three, so the extra moves on, and [x1] $2,250 gets to January. [f] And now he's [f1] not short anywhere. [kd] So remember [ti3] the two kinds of money. [g1] When somebody withholds it, [g2] from [g2b] a paycheck, [g3] [g3b] a pension, [g4] or an IRA, [g4b] it counts [g4c] all year long. So it can go back and fix April. [g5] When you send it in yourself, [g6] by [g6b] check or online, [g7] it counts [g7b] on that day, and it can't go back.

## Where does the withholding come from? (fix)

```screen
# Walt has no job. __@ti1 But he has an IRA__
[left 38]
image must-take-some-out 1:1 w=480
[right]
cap @q0 Withholding from an IRA __@q0b counts__
table How much should they withhold? | Each date
- @q He needed | $4,000
- @q2 He paid | 3,000
- (total) @q3 Short by | ((@q3b $1,000))
text @q4 It is split four ways, so he asks for __@q4b* $4,000__
--- @ira
# The IRA company __@ti2 sends some of it to the IRS__
stack max=15000 What Walt takes out of his IRA this week: __@i0 $15,000__
- @i green 4000 __@i1 $4,000__ ;; Withheld for the IRS
- @i2 gray 11000 __@i3 $11,000__ ;; For Walt
--- @w0
# $4,000 withheld, and then __@ti3 $3,000 in January__
svg h=640
<path d="M0 500H1500" stroke="var(--text)" stroke-width="3" />
<path d="M0 146H1500" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="0" y="116">$4,000 needed on each date</text>
<column x="30" y="240" width="250" height="260" class="gray" /><column x="420" y="240" width="250" height="260" class="gray" /><column x="810" y="240" width="250" height="260" class="gray" />
<column x="30" y="150" width="250" height="86" class="green" data-at="w" /><column x="420" y="150" width="250" height="86" class="green" data-at="w1" /><column x="810" y="150" width="250" height="86" class="green" data-at="w2" /><column x="1200" y="150" width="250" height="86" class="green" data-at="w3" /><column x="1200" y="240" width="250" height="260" class="gray" data-at="k" />
<text class="ax" x="155" y="552" text-anchor="middle">April</text><text class="ax" x="545" y="552" text-anchor="middle">June</text><text class="ax" x="935" y="552" text-anchor="middle">September</text><text class="ax" x="1325" y="552" text-anchor="middle">January</text>
<g data-at="w"><text x="155" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w1"><text x="545" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w2"><text x="935" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w3"><text x="1325" y="612" text-anchor="middle">+$1,000</text></g>
--- @tot
# No penalty, but __@ti4 he still owes the rest__
stack max=21830 Walt and his wife's tax for the year: $21,830
- @t1 gray 12000 __@t1b $12,000__ ;; Four payments of $3,000
- @t2 green 4000 __@t2b $4,000__ ;; Withheld
- @t4 (hatch) 5830 __@t4b=yellow $5,830__ ;; Due in April
text @t3 Paid in on time: ((@t3b $16,000))
```

But Walt's retired. He hasn't had a paycheck in years. So what can they withhold from? [ti1] He has to take money out of his IRA this month. The IRA company can hold some of it back for the IRS, [q0] and that [q0b] counts as withholding. How much should he ask for? [q] He needed $4,000 on each date, [q2] he paid $3,000, [q3] and so he's short by [q3b] $1,000. [q4] And it always gets split four ways, so he asks for [q4b] $4,000. [ira] He's taking out [i0] $15,000. [i] The company holds back [i1] $4,000 and [ti2] sends it to the IRS, [i2] and Walt gets the other [i3] $11,000. [w0] Now put it on the dates. [w] $1,000 goes to April, [w1] to June, [w2] to September, [w3] and to January. So the first three are fixed. [k] Then on January 15, he sends [ti3] his regular payment of $3,000. [tot] So here's the whole year. [t1] He sends four payments of $3,000, and that's [t1b] $12,000. [t2] The IRA company sends [t2b] $4,000. [t3] That's [t3b] $16,000, and every date has its $4,000, so there's no penalty. [ti4] But he isn't done. [t4] He still owes [t4b] $5,830 with his return in April. He avoids the penalty, and not the tax.

## If there's a paycheck (paycheck)

```screen
# With a job, __@ti1 use the last paycheck__
fork
- @a Is there __@a1 a paycheck left__ this year? | @a2 No > Use a pension, or an IRA
- @b Is it __@b1 big enough__ for what you're short? | @b2 No > Withhold what it can
- @c (end) __@c1 Give your employer a new W-4__
--- @sm
# A small paycheck __@sm1 still helps__
table Short by $1,500 on each of four dates | Amount
- @u1 She needs, in all | $6,000
- @u2 Her last paycheck can cover | ((@u2b 2,000))
- @u3 That counts on each date | ((@u3b 500))
- (total) @u4 Still short on each date | ((@u4b=black $1,000))
--- @lt
# Do it __@ti2 early in December__
[left 38]
image pay-stubs 1:1 w=480
[right]
list plain
- @d1 A check __@d1b paid by December 31__ fixes the whole year
- @d2 A payment in January // __@d2b=yellow* only fixes January__
```

Most people don't have an IRA withdrawal coming, but a lot of them have a job. And it's [ti1] the same fix. [a] Is there [a1] a paycheck left this year? [a2] If there isn't, maybe there's a pension, or an IRA. [b] And is that paycheck [b1] big enough? If it isn't, [b2] withhold what you can. It still helps. [c] Then you [c1] give your employer a new W-4, the form that says how much tax to take out. [sm] Say that somebody is short by $1,500 on each date. [u1] That's $6,000, [u2] and her last paycheck only has room for [u2b] $2,000. [u3] So [u3b] $500 of it counts on each date, [u4] and she's short by [u4b] $1,000, and not $1,500. [sm1] There's still a penalty, but it's smaller. [lt] And you do it [ti2] early in December. [d1] It has to come out of a check that's [d1b] paid by December 31, and your employer needs time to change it. [d2] If you miss the last one, then a payment in January [d2b] only fixes January.

## What if the money came in late? (annual)

```screen
# Miles tunes pianos, and __@ti1 he is busy in the fall__
[left 42]
image piano-store 1:1 w=540
[right]
big @o1 __@o1+0.3* Annualized income installment method__
list plain
- @o2 Pay on __@o2b what you have made so far__
- @o3 Show it on __@o3b Form 2210__
--- @tb
# Turn a few months __@ti2 into a whole year__
table Payment | Months so far | Times | Share of that tax
- @a April | 3 | __@a1 4__ | __@a2 22.5%__
- @b June | 5 | __@b1 2.4__ | 45%
- @c September | 8 | __@c1 1.5__ | 67.5%
- @d January | 12 | __@d1 1__ | __@d2 90%__
--- @m
# What does Miles pay __@ti3 in April__?
table With a flat 20% tax, to keep it simple | Amount
- @m1 Taxable income, January to March | $10,000
- @m2 For the whole year: times 4 | ((@m2b 40,000))
- @m3 The tax on that, at 20% | ((@m3b 8,000))
- (total) @m4 His payment: 22.5% of that | ((@m4b $1,800))
--- @sk
# What he skips __@ti4=yellow comes back later__
stack max=6000 His regular payment: __@k0 $6,000__
- @k1 green 1800 __@k1b $1,800__ ;; Pay in April
- @k2 (hatch) 4200 __@k2b $4,200__ ;; Added to June's
text @k3 June's regular payment: $6,000 + $4,200 = __@k4* $10,200__
--- @jn
# June: __@jn1 take off what April asked for__
table January to May | Amount
- @v1 Taxable income | $20,000
- @v2 For the whole year: times 2.4 | ((@v2b 48,000))
- @v3 The tax on that, at 20% | ((@v3b 9,600))
- @v4 45% of that | ((@v4b 4,320))
- @v5 April's payment | ((@v5b (1,800)))
- (total) @v6 His June payment | ((@v6b $2,520))
```

There's one more way out, and it's for people who make their money late in the year. Miles tunes pianos, and [ti1] he's busy in the fall. So why should he pay in April, on money that he won't see until October? He doesn't have to. [o1] It's called the annualized income installment method. [o2] You pay on [o2b] what you've made so far, [o3] and you show it on [o3b] Form 2210. [tb] You take the months so far, and [ti2] turn them into a whole year. [a] For April, that's three months, so you multiply by [a1] 4. You find the tax on that, and you pay [a2] 22.5% of it. [b] For June, it's five months, and you multiply by [b1] 2.4. [c] Then eight months, [c1] times 1.5, [d] and then [d1] all twelve. [d2] By January, you get to 90%. [m] So take Miles, [ti3] in April. [m1] He's made $10,000 by the end of March. [m2] For a whole year, that's [m2b] $40,000. [m3] The tax on it is [m3b] $8,000, [m4] and 22.5% of that is [m4b] $1,800. [sk] Without this, [k0] he'd pay $6,000 each time. [k1] So he pays [k1b] $1,800 in April, [k2] and the other [k2b] $4,200 waits. But he isn't getting out of it. [ti4] It comes back. [k3] It's added to June's regular payment, and that makes [k4] $10,200. [jn] Does he have to pay that in June? No, he does the same thing again. [v1] Say that he's made $20,000 by the end of May. [v2] Times 2.4, that's [v2b] $48,000. [v3] The tax is [v3b] $9,600, [v4] and 45% of it is [v4b] $4,320. [jn1] That's for April and June together, so take off [v5] [v5b] the $1,800, [v6] and he pays [v6b] $2,520. He always pays the lower one, so this helps for as long as his income is behind.

## What to do in December (recap)

```screen
# Short on estimated tax? __@ti1 Do this__
recap
- @r1 :target: Find the target | @r1b 90% of this year's tax, // or __@r1c* last year's, if it is lower__
- @r2 :calendar-days: Divide it by four | @r2b And __@r2c* check each date__
- @r3 :rewind: Fix the old dates | @r3b __@r3c* Withhold more__ by December 31
- @r4 :mail: Then pay January's | @r4b __@r4c* That one can be a check__
- @r5 :trending-up: If the income came late | @r5b __@r5c* Annualize it__
```

So if somebody's short in December, [ti1] here's what you do. [r1] Find the target, [r1b] 90% of this year's tax, [r1c] or last year's, if that's lower. [r2] Divide it by four, [r2b] and [r2c] check each date. [r3] If the old ones are short, [r3b] [r3c] get more withheld before the end of the year. [r4] Then January's payment [r4b] [r4c] can just be a check. [r5] And if the income came in late, [r5b] see if it helps [r5c] to annualize it.

## Where to go next (outro)

[links] So withholding is the only payment that can go back and fix April. [next] Now you've got a lot of moves. What happens when a couple wants to do several of them at once? The savings don't just add up. In the next video, we'll build a whole year-end plan.
