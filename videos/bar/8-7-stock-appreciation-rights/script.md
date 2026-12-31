---
number: 8.7
title: Stock appreciation rights: // a cost that moves every year
subtitle: From the first promise to the last check
bear: biplane
links: Stock Compensation: the chapter, its practice questions, and a simulation
---

## An expense below zero (hook)

```screen
# How can pay be a negative expense?
[left 52]
table Kodiak's bonus plan | Expense
- @a Year 1 | $12,000
- @b Year 2 | 18,000
- (hl@c+0.6) @c Year 3 | @c1! (6,000)
[right]
image pay-stubs 1:1 w=440
```

Kodiak has a bonus plan for its engineers. [a] In the first year, it cost $12,000. [b] In the second year, $18,000. [c] And in the third year, everybody was still there, they all did their work, [c1] and the plan's expense was negative $6,000. It made Kodiak's profit go up. Did somebody type it in wrong? No. It's exactly what the rules ask for. [title] This plan pays cash, and the cash depends on the share price. So let's see how you record a cost when nobody knows what it'll be until the end.

## A raise in the share price, in cash (what)

```screen
# You get the increase, and you never buy the share
[left 62]
doc Kodiak Corp. ;; Stock appreciation rights
- @u1 Rights granted | 3,000
- @u2 Base price | $20
- @u3 Stay until | End of Year 3
- @u4 Paid in | Cash
[full]
eq @v1 $31 - $20 **= $11 each** | @v2 × 3,000 | @v3 **= $33,000**
```

The plan uses stock appreciation rights, or {SARs|S A R's}. [u1] Kodiak grants 3,000 of them, [u2] and each one has a base price of $20. [u3] The engineers have to stay for three years. After that, they can turn them in whenever they like, [u4] and Kodiak pays them in cash. How much? It's whatever the share price has gained. [v1] Say that the stock is at $31 on that day. That's $11 above the base price, so each right pays $11. [v2] With 3,000 of them, [v3] Kodiak writes checks for $33,000. The engineers never pay for a share, and they never own one. They just get the increase.

## Shares or cash (settle)

```screen
# How it's paid decides everything else
table | Paid in shares | Paid in cash
- @s1 Example | @s1a Stock options | @s1b These rights
- @s2 The other side of the entry | @s2a Equity | @s2b A liability
- (hl@s3b+0.8) @s3 Measured | @s3a Once | @s3b Every period, until it's paid
```

Now put this next to the stock options from 8.5. [s1] Koala paid for those [s1a] with its own shares. [s1b] Kodiak will pay for these with cash. [s2] When you promise shares, [s2a] the credit goes to equity. [s2b] But when you promise cash, you owe money, and that's a liability. It's a liability even if the engineers can choose, as long as they can make Kodiak pay cash. And that changes how you measure it. [s3] The options were measured [s3a] once, on the grant date. [s3b] A liability is measured again at the end of every period, until the day it's paid. That's because the amount that Kodiak owes really does move with its share price.

## Two years, two measurements (measure)

```screen
# Find the total so far, then take off last year's
table End of | Value of each | Service done | Liability | Expense
- @m1 Year 1 | $12 | 1/3 | @m1a $12,000 | @m1b $12,000
- @m2 Year 2 | $15 | 2/3 | @m2a 30,000 | @m2b 18,000
note @g The $9 value on the grant date is never used ;; It's there to tempt you
--- @where
# Year 2 also fixes Year 1
[left 66]
stack $18,000 of expense in Year 2
- @k1 gray 15 $15,000 ;; This year's work, at $15 each
- @k2 green 3 $3,000 ;; Last year's work, up from $12 to $15
[right]
image contract 1:1 w=380
```

So here's the work. The exam gives you the fair value of one right on each date. [m1] At the end of Year 1, it's $12, and one of the three years is done. 3,000 rights at $12 is $36,000, and a third of that [m1a] is $12,000. That's the liability. Nothing was there before, [m1b] so it's also the expense. [m2] At the end of Year 2, the value is $15, and two of the three years are done. 3,000 at $15 is $45,000, and two thirds of that [m2a] is $30,000. That's the new liability. It was 12, so it has to grow by 18, [m2b] and that's Year 2's expense. [g] You'll also see a value from the grant date. Here, it was $9. You don't need it, because this plan isn't measured once. [where] But why $18,000? [k1] $15,000 is for this year's work, a third of the plan at $15 each. [k2] The other $3,000 is for last year. Kodiak recorded that work at $12, and now it's going to cost $15. If you only do the first part, you get one of the wrong answers.

## The stock goes down (down)

```screen
# The expense is the change in the liability
svg h=580
<path d="M260 394H1680" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="0" y="352">Liability</text>
<text x="0" y="552" font-weight="500">Expense</text>
<column x="305.0" y="274" width="190" height="118" class="gray" data-at="d1!" data-fx="up" />
<g data-at="d1!"><text x="400" y="254" text-anchor="middle">$12,000</text></g>
<g data-at="d1"><text x="400" y="448" text-anchor="middle" style="fill:var(--quiet)">Year 1</text></g>
<g data-at="e1!"><text x="400" y="552" text-anchor="middle" font-weight="500">$12,000</text></g>
<column x="589.0" y="98" width="190" height="294" class="gray" data-at="d2!" data-fx="up" />
<g data-at="d2!"><text x="684" y="78" text-anchor="middle">$30,000</text></g>
<g data-at="d2"><text x="684" y="448" text-anchor="middle" style="fill:var(--quiet)">Year 2</text></g>
<g data-at="e2!"><text x="684" y="552" text-anchor="middle" font-weight="500">$18,000</text></g>
<bar x="873.0" y="94" width="190" height="59" class="hatch" data-at="d3!" />
<column x="873.0" y="157" width="190" height="235" class="green" data-at="d3!" data-fx="up" />
<g data-at="d3!"><text x="968" y="74" text-anchor="middle">$24,000</text></g>
<g data-at="y3"><text x="968" y="448" text-anchor="middle" style="fill:var(--quiet)">Year 3</text></g>
<g data-at="e3!"><text x="968" y="552" text-anchor="middle" font-weight="500">($6,000)</text></g>
<column x="1157.0" y="98" width="190" height="294" class="gray" data-at="d4!" data-fx="up" />
<g data-at="d4!"><text x="1252" y="78" text-anchor="middle">$30,000</text></g>
<g data-at="y4"><text x="1252" y="448" text-anchor="middle" style="fill:var(--quiet)">Year 4</text></g>
<g data-at="e4!"><text x="1252" y="552" text-anchor="middle" font-weight="500">$6,000</text></g>
<column x="1441.0" y="69" width="190" height="323" class="gray" data-at="d5!" data-fx="up" />
<g data-at="d5!"><text x="1536" y="49" text-anchor="middle">$33,000</text></g>
<g data-at="y5"><text x="1536" y="448" text-anchor="middle" style="fill:var(--quiet)">Paid</text></g>
<g data-at="e5!"><text x="1536" y="552" text-anchor="middle" font-weight="500">$3,000</text></g>
<path class="gr" d="M0 490H1680" />
```

Now let's draw every year. [d1] Here's the liability at the end of Year 1, [e1] with its expense under it, [d2] and here's Year 2, [e2] with the 18. [y3] In Year 3, the stock falls, and each right is worth only $8. The three years are done, so it's the full 3,000 at $8, [d3] and that's $24,000. It was 30, so it has to come down by 6. [e3] There's your negative expense. Kodiak credits compensation expense, because it owes the engineers less than it thought. Then what about [y4] Year 4? Everybody has earned the rights, and nobody has turned them in yet. A lot of people stop here. But Kodiak still owes the cash, so it keeps measuring. The value goes to $10, [d4] and that's $30,000. There's no service period left to spread it over, so the whole change [e4] is expense right away. [y5] In Year 5, the engineers turn them in, with the stock at $31. [d5] Kodiak pays the $33,000, [e5] and the last $3,000 is expense too.

## The entries (entries)

```screen
# Up, down, and paid
[left 66]
journal End of Year 2
- @j1 Dr Compensation expense | 18,000
- @j1 Cr Liability for the rights | 18,000
journal End of Year 3
- @j2 Dr Liability for the rights | 6,000
- @j2 Cr Compensation expense | 6,000
[right]
image pension-nest-egg 1:1 w=380
--- @pay
# In the end, the expense is the cash
[left 66]
journal Year 5, after the last $3,000
- @j3 Dr Liability for the rights | 33,000
- @j3 Cr Cash | 33,000
eq @t1 12,000 + 18,000 | @t2 - 6,000 | @t3 + 6,000 | @t4 + 3,000 | @t5 **= $33,000**
note @np A company that isn't public can use the intrinsic value ;; Share price - base price, measured every period
[right]
image working-capital-pipes 1:1 w=380
```

The entries follow the picture. [j1] When the liability goes up, debit compensation expense and credit the liability. [j2] When it goes down, turn the entry around. [pay] And on the day they're paid, [j3] the liability goes away, and so does the cash. Now add up all five years of expense. [t1] 12, and 18, [t2] minus 6, [t3] plus 6, [t4] plus 3. [t5] It's $33,000, and that's just what Kodiak paid. With stock options, the value of each one is settled on the first day. Here, you don't know it until the last one. Kodiak is a public company. [np] If it weren't, it could choose an easier way, and use the intrinsic value. That's just the share price minus the base price. But it would still have to measure it every period.

## Three steps, every year-end (recap)

```screen
# Start with what you owe today
recap
- @r1 How is it paid? | @r1b In cash, so it's a liability
- @r2 What is owed so far? | @r2b Today's value × rights × service done
- @r3 What changed? | @r3b That's the expense, up or down
- @r4 After they vest? | @r4b Keep going until it's paid
```

So when you see one of these plans, [r1] ask how it's paid. [r1b] If it's cash, it's a liability. [r2] At the end of the year, find what's owed so far. [r2b] That's today's value, times the number of rights, times the part of the service that's done. [r3] Then compare it with last year. [r3b] The change is the expense, and it can go either way. [r4] And after they vest, [r4b] keep doing it until somebody gets paid.

## One from the book (question)

Now it's your turn. Bear has 9,000 of these rights, and the service period is four years. There are three values, and you only need two of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two liabilities, and the change between them
[left 58]
table End of | Work | Liability
- @w1 Year 2 | 9,000 × $7 × 2/4 | $31,500
- @w2 Year 1 | 9,000 × $6 × 1/4 | (13,500)
- (total) @w3 Expense | | $18,000
[right]
answers
- @x1 $11,250 ;; Uses the $5 from the grant date
- @x2 $13,500 ;; Never measures it again
- @x3 $15,750 ;; Skips the change on Year 1
- @ok $18,000
```

Start with the end of Year 2. [w1] It's 9,000 rights, at $7, with two years out of four done. That's $31,500. [w2] At the end of Year 1, it was $6, and one year out of four. That's $13,500. [w3] So the expense is $18,000. [ok] If you got it, you've got the whole method. [x1] $11,250 uses the $5 from the grant date, and that only works for a plan that's paid in shares. [x2] $13,500 records Year 1 all over again. [x3] And $15,750 is just this year's work at $7. It leaves out the extra dollar on last year's.

## Where to go next (outro)

So if you ever see a pay plan with a negative expense, look up the share price before you call it a mistake. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on this kind of plan. [next] Next, we'll start a new unit, on buying a business. And the first question is if you've bought a business at all, or just a group of assets. [date] See you there.
