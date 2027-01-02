---
number: 2.3
title: This year or next: // timing, and a change in the law
subtitle: What to move across New Year's Day, and which way
bear: balloons
voice: Gillian
spoken: shine
---

## One week apart (hook)

```screen
# Timing moves a dollar __@ti1 to a better year__
[left 38]
image calendar 1:1 w=480
[right]
big @a0 It is December 28
list plain
- @a1 Miles has shares that __@a1b he wants to sell__
- @a2 He has had them for __@a2b eight months__ ;; So the gain is taxed like his pay
- @a3 Sell __@a3b today__, or __@a3c next week__?
--- @tb
# One week cuts the tax __@ti2 in half__
table If he sells | December 28 | January 4
- @g The gain | __@g1 $20,000__ | $20,000
- @r His tax bracket | __@r1 24%__ | __@r2 12%__
- (total) @t Tax on the gain | ((@t1=black $4,800)) | ((@t2 $2,400))
```

One of the simplest ways to save tax is timing. You move some income, or a deduction, [ti1] to a better year. [a0] So it's December 28, and [a1] Miles has some shares that [a1b] he wants to sell. [a2] He's only had them for [a2b] eight months, so the gain is taxed like his pay. [a3] He could sell them [a3b] today, [a3c] or he could wait a week. [tb] [g] It's [g1] a $20,000 gain, either way. [r] He's had a very good year, so right now he's in [r1] the 24% bracket. But he's taking most of next year off, and he'll be in [r2] the 12% bracket. [t] So today, it costs him [t1] $4,800. Next week, it costs him [t2] $2,400, [ti2] just half of that. [title] So which dollars can you move across New Year's Day, and which way should they go? In this video, we'll look at [line] which way each one goes, [reverse] when you'd turn that around, and [side] which year a payment counts in. Then there's [income] a trap about getting paid, [mortgage] what you can do with a mortgage, and [law] what to do when the law is about to change.

## Two arrows (line)

```screen
# Income goes __@ti1 to the low rate__, deductions __@ti2 to the high one__
svg h=510
<path d="M840 76V122M840 252V322M840 452V500" stroke="var(--text)" stroke-width="3" /><text x="840" y="42" text-anchor="middle" font-weight="500">New Year's Day</text>
<text class="ax" x="0" y="42" hl="y1">2026, at 24%</text><text class="ax" x="1240" y="42" hl="y2">2027, at 12%</text>
<g data-at="i"><text x="0" y="176" font-weight="500" hl="i1">$20,000 of income</text><text class="ax" x="0" y="228">$4,800 of tax</text></g>
<arrow x="500" y="146" width="680" class="green" data-at="w" text="Income waits" />
<g data-at="w2"><text x="1240" y="176" font-weight="500">$2,400 of tax</text><text class="ax" x="1240" y="228" hl="w3">He saves $2,400</text></g>
<g data-at="d"><text x="1240" y="376" font-weight="500" hl="d1">A $5,000 gift</text><text class="ax" x="1240" y="428" hl="d2">$600 off his tax</text></g>
<arrow x="500" y="346" width="680" way="back" class="green" data-at="n" text="Deductions go now" />
<g data-at="n2"><text x="0" y="376" font-weight="500" hl="n3">$1,200 off his tax</text><text class="ax" x="0" y="428">Twice as much</text></g>
small @dd He itemizes, and his other gifts already cover the small part that does not count
--- @pr
# But the tax is __@ti3=yellow not the only thing__ to look at
[left 34]
image share-drop 1:1 w=430
[right]
table Miles waits a week | Amount
- @s1 His shares are worth | __@s1b $60,000__
- @s2 The tax that he saves | __@s2b $2,400__
- @s3 What he loses if the price falls by 10% | ((@s3b=black $6,000))
--- @lt
# After a year, the rate __@ti4 drops again__
timeline 0..14
- @m0 span gray 0..12 Short-term: taxed like his pay
- @m3 span green 12..14 Long-term
- @m1 8 w=260 December 28 ;; 8 months: 24%
- @m4 12.1 w=300 Early May ;; As low as __@m4b 0%__
```

Let's draw a line at New Year's Day. On this side, Miles pays [y1] 24%, and on that side, [y2] 12%. So where do you want his income? [i] He has [i1] $20,000 of it, and it should go [ti1] where the rate is low. [w] So he waits, and sells in January, [w2] and he saves [w3] $2,400. A deduction goes the other way. [d] Say that he's planning to give [d1] $5,000 to his church next spring. [dd] He itemizes, and his other gifts already cover the small part that doesn't count. At 12%, that would take [d2] $600 off his tax. [n] If he gives it now, at 24%, [n2] it takes off [n3] $1,200. So deductions go [ti2] to the high rate. Those two arrows are most of tax planning. [pr] But don't look [ti3] only at the tax. [s1] His shares are worth [s1b] $60,000. [s2] If he waits a week, he saves [s2b] $2,400 of tax. [s3] But what if the price falls by 10% in that week? Then he's lost [s3b] $6,000. [lt] And there's another date to look at. [m0] His gain is short-term, which is why it's taxed like his pay. [m1] At eight months, that's 24%. [m3] If he can hold the shares for more than a year, [m4] until May, it's a long-term gain. [ti4] And for somebody in the 12% bracket, that rate can be [m4b] as low as 0%.

## It can go the other way (reverse)

```screen
# Look at __@ti1 next year's rate__ first
table Next year's rate | Income | Deductions
- @lo Lower, like Miles | __@lo1 Wait__ | __@lo2 Now__
- @sa The same | __@sa1 Wait__ | __@sa2 Now__
- @hi Higher | __@hi1* Now__ | __@hi2* Wait__
--- @who
# These people should __@ti2 take income now__
cards h=230
- @wi ![promotion-next-year] A promotion ;; __@wi1 A higher bracket__ next year
- @bl ![failed-store] A big loss this year ;; Income can __@bl1 use it up__
- @wd ![elder-bears] A widow ;; __@wd0 A joint return__ this year, then brackets __@wd1 half as wide__
--- @re
# Use __@ti4 the real rate__, not just the bracket
table $10,000 from an IRA, for a couple | This year | Next year
- @n1 Their income | __@n1b $530,000__ | __@n1c $490,000__
- @n2 Bracket | 32% | 32%
- @n3 Effective marginal rate | __@n3b=yellow 41.6%__ | __@n3c 32%__
- (total) @n4 Tax | ((@n4b=black $4,160)) | ((@n4c $3,200))
--- @st
# Paying state tax early __@ti3=yellow does not always help__
[left 36]
image statehouse 1:1 w=450
[right]
big @q0 A payment for 2026 is due in January
list plain
- @q1 Paid in December, it is __@q1b deducted in 2026__
- @q2 Only if they __@q2b itemize__, and are __@q2c under the limit__
- @q3 For the __@q3b alternative minimum tax__, it __@q3c=yellow saves nothing__
```

That was easy, because [lo] next year's rate is lower. So [lo1] income waits, [lo2] and deductions go now. [ti1] But what if it isn't lower? [sa] If the rate stays the same, [sa1] he should still wait. He pays the same tax, but he pays it a year later, and he keeps the money until then. [sa2] And he'd still like the deduction now. [hi] But if the rate is going up, it all turns around. [hi1] Take the income now, [hi2] and save the deductions for next year. [who] So [ti2] who would do that? [wi] Somebody who's about to be promoted, and will be in [wi1] a higher bracket. [bl] Somebody who has a big loss or a lot of deductions this year, and needs some income [bl1] to use them up. [wd] And here's one that you could miss. When somebody's husband dies, she can still file [wd0] a joint return for that year. After that, she's usually single, and each bracket is about [wd1] half as wide. So the same income is taxed at higher rates. [re] And when you compare two years, don't just compare the brackets. [n1] Ines and her husband have an income of [n1b] $530,000 this year. Next year, it'll be [n1c] $490,000. [n2] They're in the 32% bracket both times, so it looks the same. [n3] But this year, each dollar also takes away some of their deduction for state and local taxes, so it really costs them [n3b] 41.6%. Next year, they'll be under that line, and it costs [n3c] 32%. [ti4] So that's the rate to use. [n4] $10,000 from an IRA costs [n4b] $4,160 this year, and [n4c] $3,200 next year. They should wait. [st] People also like to pay [ti3] state tax early. [q0] Say that somebody's last payment for 2026 is due in January. [q1] If they really owe it, and they pay it in December, they can [q1b] deduct it in 2026. [q2] But that only helps if they [q2b] itemize, and they're still [q2c] under the limit for state and local taxes. [q3] And some people owe the [q3b] alternative minimum tax. It doesn't allow a deduction for state tax, so for them, paying early [q3c] saves nothing.

## Which year a payment counts in (side)

```screen
# A gift counts __@ti1 when it leaves his hands__
[left 32]
image postbox 1:1 w=420
[right]
table Miles's gifts | Year
- @ck A check, mailed __@ck0 December 31__ | __@ck1 2026__
- @cc A credit card, charged __@cc0 December 30__ | __@cc1 2026__
- @pl A promise, paid in February | __@pl1=yellow 2027__
--- @sx
# Shares count __@ti2 on the day they arrive__
timeline 0..8 h=360
- @sh 0.5 w=360 December 30 ;; His broker sends them
- @sh0 6.5 w=420 January 5 ;; They reach __@sh2 the church's account__
- @ny 2.5 ^ New Year's Day
text @sh3 So this gift counts in __@sh1=yellow 2027__
```

So Miles decides to give now. But which year does a gift count in? [ck] He mails a check on [ck0] December 31, and the church cashes it in January. That counts in [ck1] 2026. What matters is that [ti1] it left his hands. [cc] He puts a gift on his credit card on [cc0] December 30, and pays the card in January. That's [cc1] 2026, too. It counts when the card is charged. [pl] But if he only promises the money, and pays it in February, that's [pl1] 2027. A promise isn't a payment. [sx] Shares are different. [sh] Say that his broker sends them on December 30. [ny] New Year's Day goes by, [sh0] and on January 5, they reach [sh2] the church's account. When shares move from one account to another, they count [ti2] on the day they arrive. [sh3] So this gift counts in [sh1] 2027, and with shares, he has to start early.

## Income you could already take (income)

```screen
# Income counts when __@ti1 he could take it__
[left 34]
image check 1:1 w=450
[right]
big @v0 Miles also has a business, fixing pianos
list plain
- @v1 He uses the __@v1b cash method__ ;; Income counts when he is paid
- @v2 __@v2b Constructive receipt__ ;; Or when the money is there for him to take
--- @tx
# He can wait to __@ti2 send the bill__
table What happens in December | Taxed in
- @b1 He finishes a job, and sends the bill in January | __@b1b 2027__
- @b2 A customer offers a check, and he says __@b2a "next week"__ | __@b2b=yellow 2026__
- @b3 The bank adds interest __@b3a on December 31__, and he leaves it | __@b3b=yellow 2026__
```

Now here's the trap about getting paid. [v0] Miles also has his own business, where he fixes pianos. [v1] He uses the [v1b] cash method, so income counts when he's paid. [v2] But there's a rule called [v2b] constructive receipt. Once [ti1] the money is there for him to take, it's his, even if he doesn't take it. [tx] So what can he move? [b1] He finishes a job in December, and he waits until January [ti2] to send the bill. That's fine. It's taxed in [b1b] 2027. [b2] But what if a customer holds out a check in December, and he says, give it to me [b2a] next week? He could have had it, so it's taxed in [b2b] 2026. [b3] And the bank adds interest to his savings [b3a] on December 31, and he doesn't touch it. That's [b3b] 2026, too.

## One mortgage payment (mortgage)

```screen
# One month of interest can move, __@ti1 and only once__
timeline 0..3 h=400
- @p 0.93 ^ December 29 ;; Ines __@p1 pays both__
- @j 1 w=330 January 1 ;; Payment due
- @f 2 w=330 February 1 ;; Payment due
- @dec span green 0..1 December's interest
- @jan span gray 1..2 January's interest
table @x What she can deduct in 2026 | Interest
- @x January 1 payment, for December | ((@x1 $1,900))
- @y February 1 payment, for January | __@y1=yellow $0__
--- @po
# Points are __@ti2 interest, paid up front__
cards h=250
- @o1 ![house] To buy a main home ;; Deduct it all __@o1b the year it is paid__
- @o2 ![two-forms] To refinance ;; Spread it __@o2b=yellow over the whole loan__
```

Here's a deduction that people try to move: mortgage interest. You pay it after the month is over. [j] So a payment that's due January 1 [dec] is for the interest in December. [f] And the payment that's due February 1 [jan] is for January. Now, Ines itemizes. [p] On December 29, she makes [p1] both of those payments. How much can she deduct this year? [x] The first one had [x1] $1,900 of December's interest in it. December's over, and she paid it, so she can deduct it now. [y] But the other one pays for a month that hasn't happened yet. So that's [y1] zero this year, even though the money's gone. [ti1] And it only works once, because next year, she starts a month behind. [po] And there's one more kind of interest that you can pay early. It's called [ti2] points, which you pay up front, to get a lower rate. [o1] On a loan to buy her main home, she can usually deduct all of it [o1b] the year she pays it. [o2] But if she refinances, she has to spread it [o2b] over the whole loan.

## When the law changes (law)

```screen
# The limit on state taxes __@ti1=yellow falls in 2030__
columns h=470 $ max=50000
- (legend) gray The most state and local tax you can deduct
- @a 2026 | ((@a1=black 40,400))
- @b 2027 | 40,804
- @c 2028 | 41,212
- @d 2029 | 41,624
- @e green 2030 | ((@e1 10,000))
--- @cp
# So a couple should __@ti2 pay by the end of 2029__
table They owe $24,000 of state tax | Pay in 2029 | Pay in 2030
- @h1 The most they can deduct | __@h1b $41,624__ | __@h1c $10,000__
- @h2 What they deduct | __@h2b $24,000__ | $10,000
- (total) @h3 Lost for good | $0 | ((@h3b=black $14,000))
--- @ov
# Arlo's __@ti5 overtime pay__, at the end of 2028
[left 34]
image overtime 1:1 w=440
[right]
table He is paid | The overtime deduction
- @ov1 December 2028 | __@ov1b Yes__
- @ov2 January 2029 | __@ov2b=yellow No__
--- @t
# Four deductions __@ti3=yellow end after 2028__
timeline 0..6 pad=0
- year gray 0..1 2025
- year gray 1..2 2026
- year gray 2..3 2027
- year gray 3..4 2028
- year gray 4..5 2029
- year gray 5..6 2030
- @t1 span green row=1 0..4 Tips, overtime, car loans, and seniors
- @s span green row=2 0..5 The higher limit on state taxes
- @o span gray row=3 1..6 The floor under gifts, with no end
text @tc Today's tax rates __@tc1 have no end date__ at all
```

Next year can also be different because the law is. [a] In 2026, you can deduct up to [a1] $40,400 of state and local taxes, if your income isn't too high. [b] It goes up by 1% a year, [c] and again, [d] and again. [e] And then [ti1] in 2030, it falls to [e1] $10,000. [cp] So say that a couple still owes $24,000 of state tax for 2029, and they itemize. [h1] If they pay it [ti2] by the end of the year, they're under [h1b] the limit, [h2] so they can deduct [h2b] all $24,000. If they wait until January, the limit is [h1c] $10,000. [h3] And the other [h3b] $14,000 is lost. [ov] Arlo has a date to watch, too. He gets a deduction for some of [ti5] his overtime pay. [ov1] If he's paid in December 2028, [ov1b] he gets it. [ov2] If he's paid in January 2029, [ov2b] he doesn't. [t] And it's not just overtime. [t1] The deductions for tips, overtime, car loans, and seniors all [ti3] end after 2028. [s] The higher limit on state taxes lasts one more year. [o] And since 2026, the first half a percent of your income that you give away doesn't count. That's called a floor, and it has no end date. [tc] The tax rates were supposed to go up after 2025, too. But the law changed, and now [tc1] they have no end date.

## Before you move it (recap)

```screen
# Before you move a dollar, __@ti1 ask three things__
cards h=230
- @a ![tax-bracket-steep-stairs] Next year's rate ;; Income goes to __@a1* the low one__, and deductions to __@a2* the high one__
- @b ![law-books] The law ;; Is something __@b1* about to end__?
- @c ![calendar] The date that counts ;; When it is __@c1* yours to take__, or __@c2* really paid__
```

So before you move anything, [ti1] ask three things. [a] What's next year's rate? Income goes to [a1] the low rate, and deductions go to [a2] the high one. If the rates are the same, income waits, and deductions go now. [b] Is the law about to change? A deduction that's [b1] about to end should be used while it's there. [c] And which date really counts? Income counts when it's [c1] yours to take, and a deduction counts when it's [c2] really paid. A promise isn't a payment.

## Where to go next (outro)

[links] [next] In the next video, Arlo gives $8,000 to charity every year, and it hardly changes his tax. So we'll move two years of gifts to the same side of the line, and see what happens. [date] Let this one sink in first.
