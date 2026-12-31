---
number: 2.8
title: Short on estimated tax // in December
subtitle: Three dates are gone, and there's still a way back
bear: idea
---

## Three dates already gone (hook)

```screen
# Walt and his wife, on December 14
[left 42]
image mailbox 1:1 w=430
[right]
table Their 2026 tax | Amount
- @a Tax for the year | $21,830
- @b Paid in April | (3,000)
- @b+0.7 Paid in June | (3,000)
- @b+1.4 Paid in September | (3,000)
- (total) @c Still to pay | $12,830
```

It's December 14, and Walt just added up his year. [a] With that Roth conversion, he and his wife will owe $21,830. [b] They've sent in $3,000, three times. [c] So there's $12,830 to go. Walt's got the money, and he figures that he'll mail one big check in January, before the last deadline. Will that keep him out of trouble? [title] It won't. But there's something else he can do this week that will, and he doesn't need the whole $12,830 to do it. In this video, you'll find out how much he really needs, and why it matters how he pays it.

## The Roth isn't the problem (target)

```screen
# First, find out how much is enough
[left 70]
table | Without the Roth | With the Roth
- @a This year's tax | @w $15,670 | @a $21,830
- @b 90% of it | @w 14,103 | @b 19,647
- @c 100% of last year's tax | @w 16,000 | @c 16,000
- @d The lower one | @w $14,103 | ==@d+1.5 $16,000==
small @l Last year's AGI was $146,000. Over $150,000, it would be 110%
note @u The Roth adds $6,160 to the tax ;; @u2 It adds only $1,897 to the target
[right]
image roth-trad-buckets 1:1 w=340
```

REG gave you the safe harbors: pay in 90% of this year's tax, or all of last year's, whichever is lower, in four equal parts, and there's no penalty. So let's find Walt's number. [c] Last year, their tax was $16,000, and their AGI was $146,000. [l] That's not over $150,000, so they use 100% of it, and not 110. [a] This year's tax is $21,830, [b] and 90% of that is $19,647. [d] The lower one is $16,000. [w] Now look at the other column. Without the Roth, [u] his tax would be $6,160 less. [u2] But the amount that keeps him safe only went up by about $1,900, because last year's tax put a lid on it. So he can pay most of the tax on that Roth in April, with no penalty. The Roth isn't his problem.

## Here's the problem (gap)

```screen
# He came up $1,000 short, three times
svg h=640
<path d="M0 500H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="n"><path d="M0 146H1680" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="0" y="116">$4,000 needed on each date</text></g><text x="1680" y="116" text-anchor="end" font-weight="500" data-at="to!">$7,000 more to get to $16,000</text>
<column x="60" y="240" width="250" height="260" class="gray" data-at="p" /><column x="470" y="240" width="250" height="260" class="gray" data-at="p+0.4" /><column x="880" y="240" width="250" height="260" class="gray" data-at="p+0.8" />
<bar x="60" y="150" width="250" height="86" class="hatch" data-at="s" /><bar x="470" y="150" width="250" height="86" class="hatch" data-at="s+0.4" /><bar x="880" y="150" width="250" height="86" class="hatch" data-at="s+0.8" /><bar x="1290" y="150" width="250" height="346" class="hatch" data-at="j" />
<text class="ax" x="185" y="552" text-anchor="middle">April</text><text class="ax" x="595" y="552" text-anchor="middle">June</text><text class="ax" x="1005" y="552" text-anchor="middle">September</text><text class="ax" x="1415" y="552" text-anchor="middle">January</text>
<g data-at="s"><text x="185" y="612" text-anchor="middle">$1,000 short</text><text x="595" y="612" text-anchor="middle">$1,000 short</text><text x="1005" y="612" text-anchor="middle">$1,000 short</text></g><text x="1415" y="612" text-anchor="middle" data-at="j">$4,000 to pay</text>
```

This is his problem. [n] $16,000 in four parts is $4,000 for each date. [p] And he paid $3,000 in April, and in June, and in September. [s] So each time, he was $1,000 short. [j] And then there's the last one, on January 15, and he hasn't paid any of that yet. [to] So he needs $7,000 more to get to $16,000. But the penalty isn't figured on the whole year. They look at each date by itself, and three of them are already short.

## Two ways to pay it (ways)

```screen
# The same $7,000, paid two ways
table When it counts | April | June | September | January
- @a Needed on each date | $1,000 | $1,000 | $1,000 | $4,000
- @b One check in January | 0 | 0 | 0 | 7,000
- @c Still short | $1,000 | $1,000 | $1,000 | $0
- @d Withheld in December | 1,750 | 1,750 | 1,750 | 1,750
text @e Withholding counts as if it came out ==@e+1 evenly, all year==
small @x The extra $750 on each of the first three carries over to January
```

So here's Walt's plan. [a] He needs $1,000 for each of the first three, and $4,000 for the last one. [b] He mails a $7,000 check in January. When does it count? In January, on the day that he pays it. [c] So the first three dates are still short, and there's a penalty on each of them until that check shows up. Now here's the other way. [e] Any tax that's withheld counts as if it came out evenly, all year long. It doesn't matter if it really came out in the last week of December. [d] So if $7,000 is withheld this month, then $1,750 of it goes to April, and to June, and so on. [x] That's more than he needs on the first three, and the extra carries over to January, so that one's covered, too. It goes back in time, and a check can't do that.

## Where does the withholding come from? (fix)

```screen
# It can come out of his IRA money
eq @q $4,000 needed | @q2 - $3,000 paid | @q3 **= $1,000 short**
stack @ira max=15000 The $15,000 that Walt is taking out this week
- @i green 4000 $4,000 ;; Withheld for the IRS
- @i2 gray 11000 $11,000 ;; For Walt
--- @w0
# $4,000 withheld, and $3,000 in January
svg h=640
<path d="M0 500H1680" stroke="var(--text)" stroke-width="3" />
<path d="M0 146H1680" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="0" y="116">$4,000 needed on each date</text>
<column x="60" y="240" width="250" height="260" class="gray" /><column x="470" y="240" width="250" height="260" class="gray" /><column x="880" y="240" width="250" height="260" class="gray" />
<column x="60" y="150" width="250" height="86" class="green" data-at="w" /><column x="470" y="150" width="250" height="86" class="green" data-at="w+0.5" /><column x="880" y="150" width="250" height="86" class="green" data-at="w+1" /><column x="1290" y="150" width="250" height="86" class="green" data-at="w+1.5" /><column x="1290" y="240" width="250" height="260" class="gray" data-at="k" />
<text class="ax" x="185" y="552" text-anchor="middle">April</text><text class="ax" x="595" y="552" text-anchor="middle">June</text><text class="ax" x="1005" y="552" text-anchor="middle">September</text><text class="ax" x="1415" y="552" text-anchor="middle">January</text>
<g data-at="w"><text x="185" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w+0.5"><text x="595" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w+1"><text x="1005" y="612" text-anchor="middle">+$1,000</text></g><g data-at="w+1.5"><text x="1415" y="612" text-anchor="middle">+$1,000</text></g>
--- @tot
# Now every date gets to $4,000
table | April | June | September | January
- @t1 Payments he sends | $3,000 | $3,000 | $3,000 | $3,000
- @t2 Withheld in December | 1,000 | 1,000 | 1,000 | 1,000
- (total) @t3 Total | $4,000 | $4,000 | $4,000 | $4,000
text @t4 He still owes ==@t4+0.8 $5,830== with the return
```

But Walt's retired. He hasn't had a paycheck in years. So what can they withhold from? [ira] Remember, he's about to take $15,000 out of his IRA. He can ask the IRA company to hold some of that back for the IRS, and it counts as withholding. How much? [q] He needed $4,000 on each date, [q2] he paid $3,000, [q3] and so he's short by $1,000. And it always gets split four ways. [i] So he asks for $4,000, [i2] and he gets the other $11,000. [w0] Now put it on the dates. [w] A thousand goes to April, to June, to September, and to January. Those first three are fixed. [k] Then on January 15, he sends a regular payment of $3,000. [tot] So here's the whole year. [t1] He sends four payments of $3,000. [t2] The IRA company sends $4,000, and it counts as $1,000 each time. [t3] Every date gets to $4,000, and there's no penalty. [t4] He still owes $5,830 with his return in April. The safe harbor stops the penalty. It doesn't make the tax go away.

## If there's a paycheck (paycheck)

```screen
# The same fix, from a paycheck
flow
- @a Is there a paycheck left this year? | @a2 No > Use an IRA or a pension
- @b Is it big enough to cover the shortfall? | @b2 No > Withhold what it can
- @c (end) Turn in a new W-4 now
small @d A check on January 15 only fixes January
```

Most people don't have an IRA withdrawal coming, but a lot of them have a job. And it's the same fix. [a] Is there a paycheck left this year? [a2] If there isn't, maybe there's a pension, or an IRA. [b] Is that paycheck big enough? If you're short by $6,000, and you only take home $2,000, it isn't. [b2] So you withhold what you can, and it still helps. [c] Then you give your employer a new W-4, and you do it early in December, because it has to come out of a check that's paid this year. [d] And if you miss the last paycheck, then a payment in January only fixes January.

## What if the money came in late? (annual)

```screen
# Pay on what you've made so far
table Payment | Months | Multiply by | Share of the tax so far
- @a April | 3 | 4 | 22.5%
- @b June | 5 | 2.4 | 45%
- @c September | 8 | 1.5 | 67.5%
- @d January | 12 | 1 | 90%
small @nm The annualized income installment method, on Form 2210
--- @m
# Miles, on April 15
[left 68]
table Taxed at a flat 20%, to keep it simple | Amount
- @m1 Taxable income, January to March | $10,000
- @m2 For the whole year, times 4 | $40,000
- @m3 Tax on that, at 20% | $8,000
- @m4 His April payment, 22.5% of that | **$1,800**
text @m5 The regular payment would be ==@m5+0.8 $6,000==
[right]
image schedule-1a-deductions 1:1 w=360
```

There's one more way out, and it's for people who make their money late in the year. Miles tunes pianos, and he's busy in the fall. So why should he pay in April, on money that he won't see until October? He doesn't have to. [nm] It's called the annualized income installment method. [a] For the April payment, you take three months of income, and you multiply it by 4. [b] For June, it's five months. [c] Then eight, [d] and then twelve. [m] Say that Miles would normally pay $6,000 each time. [m1] He's only made $10,000 by the end of March. [m2] For a whole year, that's $40,000. [m3] The tax on it is $8,000, [m4] and 22.5% of that is $1,800. [m5] So he pays $1,800 in April, and not $6,000. He isn't getting out of it, though. Whatever he skips gets added to the next one.

## What to do in December (recap)

```screen
# Short on estimated tax? Do this
[left 66]
recap
- @r1 Find the target | @r1b 90% now, or last year's tax
- @r2 Divide it by four | @r2b Check each date
- @r3 Fix the old dates | @r3b Withhold more by December 31
- @r4 Then pay January's | @r4b That one can be a check
- @r5 If the income came late | @r5b Annualize it
[right]
image charitable-floor-lanes 1:1 w=360
```

So if somebody's short in December, here's what you do. [r1] Find the target, [r1b] 90% of this year's tax, or last year's, whichever is lower. [r2] Divide it by four, [r2b] and check each date. [r3] If the old ones are short, [r3b] get more withheld before the end of the year. [r4] Then January's payment [r4b] can just be a check. [r5] And if the income came in late, [r5b] see if it helps to annualize it.

## One from the book (question)

This is Avery, on December 1. You get this year's tax, last year's tax, and last year's AGI. Find the least that Avery can have withheld. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Last year's tax is the lower target
[left 56]
table Avery's target | Amount
- @a 90% of $70,000 | $63,000
- @b 100% of last year's tax | $48,000
table Extra withholding | Amount
- @c The lower one | $48,000
- @d Already being withheld | (36,000)
- (total) @e To withhold | $12,000
[right]
answers
- @ok $12,000
- @x1 $16,800 ;; Uses 110%
- @x2 $27,000 ;; Uses the 90%
- @x3 $34,000 ;; Pays all of the tax
```

[a] 90% of this year's tax is $63,000. [b] Last year's AGI was $140,000, so it's 100% of last year's tax, and that's $48,000. [c] The lower one is $48,000. [d] Take off the $36,000 that's coming out already, [e] [ok] and it's $12,000. [x1] $16,800 uses 110%, but that's only if last year's AGI was over $150,000. [x2] $27,000 goes for the 90%, and that's more than Avery needs. [x3] And $34,000 pays the whole tax. You can wait until April for the rest.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions. [next] So now you've got a lot of moves. What happens when a couple wants to do several of them at once? The savings don't just add up. In the next video, we'll build a whole year-end plan. [date] See you there.
