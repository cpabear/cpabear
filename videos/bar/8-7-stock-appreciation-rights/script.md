---
number: 8.7
title: Stock appreciation rights: // a cost that moves every year
subtitle: From the first promise to the last check
bear: biplane
voice: Reece
spoken: shine
links: Stock Compensation: the chapter, its practice questions, and a simulation
---

## An expense below zero (hook)

```screen
# Stock appreciation rights are __@h1 a bonus tied to the stock__
[left 38]
image settled-in-cash 1:1 w=500
[right]
big @o1 When the share price goes up, // __@o1b* you get the increase__
list plain
- @o2 You get it __@o2b in cash__
- @o3 You __@o3b never buy__ a share
--- @ne
# In Year 3, __@h2 the expense was below zero__
[left 62]
table Kodiak Corp.'s bonus plan | Expense
- @a Year 1 | ((@a1+0.3=black $12,000))
- @b Year 2 | ((@b1+0.3=black 18,000))
- @c Year 3 | @c1! ((@c1+0.3 (6,000)))
list plain
- @c2 It made Kodiak Corp.'s profit __@c2b go up__
- @c3 And __@c3b* nobody made a mistake__
[right]
image pay-stubs 1:1 w=420
```

Stock appreciation rights are [h1] a bonus that's tied to the stock. [o1] If the share price goes up, [o1b] you get the increase. [o2] The company pays it to you [o2b] in cash, [o3] so you [o3b] never buy a share. Kodiak gave its engineers a plan like that, and it did something odd. [ne] [a] In the first year, [a1] it cost $12,000. [b] In the second year, [b1] $18,000. [c] And in the third year, everybody was still there, they all did their work, [c1] [h2] and the expense was negative $6,000. [c2] It made Kodiak's profit [c2b] go up. Did somebody type it in wrong? [c3] No. [c3b] It's exactly what the rules ask for. [title] In this video, we'll see [what] how these rights work, [settle] and why cash changes everything. [measure] We'll measure the cost in Years 1 and 2, [down] watch the stock fall, [entries] and follow it to the last check. Last, we'll look [private] at private companies, [tax] and at shares that are held back for tax.

## The increase, in cash (what)

```screen
# Kodiak Corp. promises __@h1 the increase__
[left 64]
doc Kodiak Corp. ;; Stock appreciation rights, Year 1
- @u1 Rights granted | ((@u1b=black 3,000))
- @u2 Base price | ((@u2b=black $20))
- @u3 Stay until | __@u3b the end of Year 3__
- @u4 Paid in | __@u4b* cash__
[right]
image award-clock 1:1 w=380
--- @ex
# Say that the stock is __@h2 at $31__ when they turn them in
stack max=31 One share
- @v1 gray 20 $20 ;; Base price
- @v2 green 11 __@v2b $11__ ;; The increase
eq @v3 3,000 rights × $11 | @v4 = ((@v4+0.3 $33,000)) in cash
--- @li
# They are like options, __@h3* without the shares__
[left 38]
image share-price 1:1 w=440
[right]
list plain
- @l1 The engineers gain __@l1b when the price goes up__
- @l2 If it stays under $20, __@l2b they get nothing__
- @l3 They __@l3b never pay__ for a share
- @l4 They __@l4b never own__ one
```

They're called {SARs|S A R's} for short. [h1] Kodiak grants [u1] [u1b] 3,000 of them, [u2] and each one has a base price of [u2b] $20. [u3] The engineers have to stay [u3b] for three years. After that, they can turn them in whenever they like, [u4] and Kodiak pays them [u4b] in cash. [ex] How much? Say that the stock is [h2] at $31 on that day. [v1] The first $20 is the base price, and nobody gets that. [v2] The engineers get [v2b] the other $11. [v3] And with 3,000 rights, [v4] Kodiak writes checks for $33,000. [li] So these rights are a lot like options. [l1] The engineers make money [l1b] when the price goes up. [l2] And if it stays under $20, [l2b] they just get nothing. [l3] But they [l3b] never pay for a share, [l4] and they [l4b] never own one, [h3] because there aren't any shares here at all. There's only cash.

## Shares or cash (settle)

```screen
# A promise of cash is __@h1* a liability__
table The promise | To pay in shares | To pay in cash
- @s1 Example | @s1a Stock options | @s1b These rights
- @s2 The credit goes to | @s2a Equity | @s2b __@s2b+0.3* A liability__
- @s3 You measure it | @s3a Once | @s3b __@s3b+0.3* Every period, until it is paid__
--- @mv
# What Kodiak Corp. owes __@h5 keeps moving__
cards h=240
- @m1 ![share-price] The stock goes up ;; It will have to // __@m1b pay more__
- @m2 ![share-drop] The stock goes down ;; It will have to // __@m2b pay less__
--- @wh
# What if somebody __@h2 can choose__?
buckets h=220
- @w1 ![engineer] The engineers can ask for cash
  - @w2 Kodiak Corp. can't say no
  - @w3 __@w3b* A liability__
- @w4 ![office] Kodiak Corp. can pick shares
  - @w5 __@w5b* Equity__
  - @w6 But if it always pays cash: // __@w6b=yellow* a liability__
--- @ot
# Two other plans are __@h6* liabilities__, too
cards h=240
- @x1 ![cash] Phantom stock ;; Units that pay __@x1b in cash__ // what a share pays
- @x2 ![shares] Shares to sell back ;; The company must buy them back // __@x2b within six months__
```

Kodiak pays cash, and that changes the accounting. [s1] Think of [s1a] the stock options we looked at earlier. [s2] The company promised shares, [s2a] so the credit went to equity. [s1b] But with these rights, Kodiak promises cash. [h1] [s2b] It's going to owe people money, and that's a liability. [s3] The options were measured [s3a] once, on the grant date. [s3b] A liability is measured again at the end of every period, until the day it's paid. [mv] That's because the amount that Kodiak owes [h5] keeps moving. [m1] If the stock goes up, it'll have to [m1b] pay the engineers more. [m2] If it goes down, [m2b] it'll pay less. [wh] Now, some plans let somebody [h2] choose, shares or cash. [w1] If the engineers can ask for cash, [w2] Kodiak can't say no, [w3] so it's [w3b] a liability. [w4] If Kodiak picks, it could always hand over shares, [w5] so it's [w5b] equity. [w6] But look at what it really does. If it pays cash every time, [w6b] that's a liability, whatever the plan says. [ot] Two other plans [h6] work the same way. [x1] One is called phantom stock. People get units that pay [x1b] in cash what a real share would pay. [x2] The other gives them real shares, but they can make the company buy them back [x2b] within six months.

## Two years, two measurements (measure)

```screen
# Year 1: one third of the work __@h1 is done__
text @a0 The exam gives you __@a0b the fair value of one right__
eq @a1 3,000 × $12 | @a1b = ((@a1b+0.3=black $36,000))
eq @a2 $36,000 | @a2b × 1/3 | @a3 = ((@a3+0.3 $12,000))
--- @bo
# The $12,000 is __@h8 two things at once__
[left 38]
image calendar 1:1 w=420
[right]
list plain
- @a5 It is __@a5b* the liability__ at the end of Year 1
- @a6 Nothing was recorded before
- @a7 So it is __@a7b* Year 1's expense__, too
--- @no
# The value on the grant date __@h2=yellow is not used__
cards h=240
- @n1 ![calendar] Grant date: $9 ;; For __@n1b an award in shares__
- @n2 ![share-price] End of Year 1: $12 ;; For __@n2b* an award in cash__
--- @y2
# Year 2: find the total, __@h3 then the change__
[left 68]
table Liability at the end of Year 2 | Amount
- @b1 Owed so far: 3,000 × $15 × 2/3 | ((@b1b=black $30,000))
- @b2 Already recorded | ((@b2b=black (12,000)))
- (total) @b3 Year 2 expense | ((@b3b $18,000))
[right]
image calculator-tape 1:1 w=360
--- @wy
# Why $18,000? It is for __@h4 two years of work__
stack max=18000 Year 2 expense
- @k1 gray 15000 $15,000 ;; This year's work, // at $15 each
- @k2 green 3000 $3,000 ;; Last year's work, // __@k2b up from $12 to $15__
```

So let's measure it. [a0] The exam gives you [a0b] the fair value of one right on each date. At the end of Year 1, it's $12. [a1] 3,000 rights at $12 [a1b] is $36,000. [a2] But only [h1] one of the three years is done, [a2b] so take a third of that. [a3] It's $12,000. [bo] And that number is [h8] two things at once. [a5] It's [a5b] the liability, so it's what Kodiak owes so far. [a6] And because nothing was recorded before, [a7] it's also [a7b] Year 1's expense. [no] You'll often see one more number, [n1] the value on the grant date. Here, it was $9. [n1b] You'd need that for an award that's paid in shares. [h2] You don't need it here, because a cash plan uses [n2] [n2b] today's value. [y2] At the end of Year 2, one right is worth $15, and two of the three years are done. [b1] 3,000, times $15, times two thirds, [b1b] is $30,000. That's what Kodiak owes now. [h3] [b2] It has already recorded [b2b] $12,000, [b3] so the change is [b3b] $18,000. That's Year 2's expense. [wy] But one year of work is only a third of $45,000. So why isn't it $15,000? [k1] Well, $15,000 is for this year's work, at $15 each. [k2] The other $3,000 is for last year. Kodiak recorded that work at $12, [k2b] and now it's going to cost $15. So Year 2 pays for [h4] two years of work.

## The stock goes down, then up (down)

```screen
# Year 3: one right is worth __@h1=yellow only $8__
[left 68]
table Liability at the end of Year 3 | Amount
- @c1 Owed so far: 3,000 × $8 | ((@c1b=black $24,000))
- @c2 Already recorded | ((@c2b=black (30,000)))
- (total) @c3 Year 3 expense | ((@c3b (6,000)))
text @c4 Kodiak Corp. owes __@c4b less than it thought__
[right]
image share-drop 1:1 w=360
--- @y4
# Year 4: they have vested, __@h2* but nobody was paid__
[left 38]
image calendar 1:1 w=420
[right]
list plain
- @g1 The engineers have __@g1b earned the rights__
- @g2 They have not __@g2b turned them in__ yet
- @g3 Kodiak Corp. __@g3b still owes the cash__
- @g4 So it __@g4b* keeps measuring__
--- @yy
# With no work left, __@h7 all of the change is expense__
[left 68]
table Liability at the end of Year 4 | Amount
- @d1 Owed so far: 3,000 × $10 | ((@d1b=black $30,000))
- @d2 Already recorded | ((@d2b=black (24,000)))
- (total) @d3 Expense, __@d3a all at once__ | ((@d3b $6,000))
[right]
image share-price 1:1 w=360
--- @y5
# Year 5: the engineers __@h3 get paid__
[left 68]
table On the day they turn them in | Amount
- @e0 Each right pays $31 - $20 | ((@e0b=black $11))
- @e1 Cash paid: 3,000 × $11 | ((@e1b=black $33,000))
- @e2 Already recorded | ((@e2b=black (30,000)))
- (total) @e3 Year 5 expense | ((@e3b $3,000))
[right]
image settled-in-cash 1:1 w=380
--- @al
# The expense is __@h4* the change in the liability__
svg h=560
<path d="M250 374H1550" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="0" y="336">Liability</text>
<text x="0" y="532" font-weight="500" hl="xp">Expense</text>
<column x="275" y="262" width="170" height="110" class="gray" data-at="f1" />
<g data-at="f1"><text x="360" y="244" text-anchor="middle">$12,000</text><text class="ax" x="360" y="426" text-anchor="middle">Year 1</text><text x="360" y="532" text-anchor="middle" font-weight="500">$12,000</text></g>
<column x="545" y="96" width="170" height="276" class="gray" data-at="f2" />
<g data-at="f2"><text x="630" y="78" text-anchor="middle">$30,000</text><text class="ax" x="630" y="426" text-anchor="middle">Year 2</text><text x="630" y="532" text-anchor="middle" font-weight="500">$18,000</text></g>
<bar x="815" y="96" width="170" height="51" class="hatch" data-at="f3" />
<column x="815" y="151" width="170" height="221" class="green" data-at="f3" />
<g data-at="f3"><text x="900" y="78" text-anchor="middle">$24,000</text><text class="ax" x="900" y="426" text-anchor="middle">Year 3</text><text x="900" y="532" text-anchor="middle" font-weight="500">($6,000)</text></g>
<column x="1085" y="96" width="170" height="276" class="gray" data-at="f4" />
<g data-at="f4"><text x="1170" y="78" text-anchor="middle">$30,000</text><text class="ax" x="1170" y="426" text-anchor="middle">Year 4</text><text x="1170" y="532" text-anchor="middle" font-weight="500">$6,000</text></g>
<column x="1355" y="68" width="170" height="304" class="gray" data-at="f5" />
<g data-at="f5"><text x="1440" y="50" text-anchor="middle">$33,000</text><text class="ax" x="1440" y="426" text-anchor="middle">Paid</text><text x="1440" y="532" text-anchor="middle" font-weight="500">$3,000</text></g>
<path class="gr" d="M0 468H1550" />
```

In Year 3, the stock falls, and [h1] each right is worth only $8. All three years are done now, so you don't take a part of it anymore. [c1] It's the full 3,000, at $8, [c1b] and that's $24,000. [c2] But Kodiak has already recorded [c2b] $30,000. [c3] So it has to go down by [c3b] $6,000, and there's your negative expense. [c4] Kodiak owes the engineers [c4b] less than it thought. [y4] Then what about Year 4? [g1] The engineers have [g1b] earned the rights, [g2] but [h2] they haven't [g2b] turned them in yet. It's easy to stop here. [g3] But Kodiak [g3b] still owes the cash, [g4] so it [g4b] keeps measuring. [yy] Now one right is worth $10, [d1] [d1b] and that's $30,000. [d2] It had [d2b] $24,000. [d3] There's no work left to spread it over, so [h7] the whole change, [d3b] $6,000, is expense [d3a] at once. [y5] In Year 5, [h3] they turn them in, with the stock at $31. [e0] Each right pays [e0b] $11, [e1] so Kodiak pays [e1b] $33,000. [e2] It had recorded [e2b] $30,000, [e3] so the last [e3b] $3,000 is expense, too. [al] Here are all five years in one picture. [f1] The liability goes up, [f2] and up again, [f3] then down with the stock, [f4] and up, [f5] and up. And each year, [xp] the expense is [h4] just the change in the liability.

## The entries (entries)

```screen
# __@h1 Up or down__, it is the same two accounts
journal End of Year 2
- @j1 Dr __@j1b Compensation expense__ | 18,000
- @j2 Cr __@j2b Liability for the rights__ | 18,000
journal End of Year 3
- @j3 Dr __@j3b Liability for the rights__ | 6,000
- @j4 Cr __@j4b Compensation expense__ | 6,000
--- @pd
# In the end, __@h2 the expense is the cash__
bridge h=480 $
- @t1 (start) Year 1 | 12000
- @t2 Year 2 | 18000
- @t3 Year 3 | -6000
- @t4 Year 4 | 6000
- @t5 Year 5 | 3000
- @t6 (total) Cash paid | 33000
--- @ls
# On the last day, __@h9 the liability goes away__
[left 60]
journal Year 5, the day they are paid
- @j5 Dr Liability for the rights | 33,000
- @j6 Cr Cash | 33,000
text @j8 The cost is known __@j8b* only on the last day__
[right]
image check 1:1 w=380
```

The entries follow the picture, and [h1] they use the same two accounts. [j1] When the liability goes up, debit [j1b] compensation expense, [j2] and credit [j2b] the liability. [j3] When it goes down, turn it around. Debit [j3b] the liability, [j4] and credit [j4b] the expense. [pd] Now add up all five years. [t1] $12,000, [t2] plus $18,000, [t3] minus $6,000, [t4] plus $6,000, [t5] plus $3,000. [t6] It's $33,000, and [h2] that's just what Kodiak paid. [ls] On the last day, [j5] [h9] the liability goes away, [j6] and so does the cash. With a stock option, you know the whole cost on the first day. [j8] Here, you don't know it [j8b] until the last one.

## If the company were private (private)

```screen
# A private company __@h1 may take a shortcut__
[left 38]
image scale 1:1 w=420
[right]
big @p1 It may use __@p1b* the intrinsic value__
list plain
- @p2 The share price, __@p2b minus the base price__
- @p3 It must do so for __@p3b all of its awards like this__
- @p4 It still measures them __@p4b=yellow* every period__
--- @pe
# Say that its stock is __@h2 at $24__ after Year 1
[left 38]
image calculator-tape 1:1 w=420
[right]
text @q1 One right: $24 - $20 = __@q2 $4__
text @q3 All of them: 3,000 × $4 = __@q3b $12,000__
text @q4 One third is done: $12,000 × 1/3 = ((@q5 $4,000))
text @q6 Next year, it will __@q6b* measure them again__
```

Kodiak is a public company, so it has to use fair value. [h1] But a private company may take a shortcut. [p1] It may use [p1b] the intrinsic value. [p2] That's just the share price [p2b] minus the base price. It's a choice about all of its [p3] awards that are liabilities, so it can't [p3b] pick them one at a time. [p4] And it still has to measure them [p4b] every period. [pe] Say that the stock is [h2] at $24 after the first year. [q1] $24 minus $20 is [q2] $4 a right. [q3] For 3,000 rights, that's [q3b] $12,000, [q4] and a third of the work is done. So the liability is [q5] $4,000. [q6] And next year, Kodiak would [q6b] measure them all again.

## Shares held back for tax (tax)

```screen
# Some shares are __@h1 held back for tax__
svg h=420
<g data-at="x0"><text x="0" y="40" font-weight="500" hl="x0b">An employee's 100 shares</text></g>
<many picture="shares" count="10" across="10" x="0" y="80" size="130" step="150" gone="4" data-at="x2" />
<g data-at="x2"><text x="290" y="290" text-anchor="middle" font-weight="500" hl="x2b">40 shares held back</text><text class="ax" x="290" y="336" text-anchor="middle">The company pays the tax in cash</text></g>
<g data-at="x3"><text x="1040" y="290" text-anchor="middle" font-weight="500" hl="x3b">60 shares for the employee</text></g>
--- @lm
# Is that __@h2 a payment in cash__?
buckets h=200
- @y1 ![shares] Up to the highest tax rate
  - @y2 The award is __@y2b* still equity__
- @y3 ![cash] More than that
  - @y4 __@y4b=yellow* The whole award__ is a liability
text @y5 The tax that is paid is __@y5b* a financing outflow__ on the cash flow statement
```

There's one more way that cash gets into an award. [x0] Say that an employee gets [x0b] 100 shares, and has to pay income tax on them. Many companies [h1] hold some of the shares back. [x2] The company keeps [x2b] 40 of them, and sends the tax office that much in cash. [x3] The employee gets [x3b] the other 60. [lm] So is that [h2] a payment in cash, which would make it a liability? [y1] Not if the company holds back no more than the highest tax rate that could apply. [y2] Then the award is [y2b] still equity. [y3] But if the plan lets it hold back more, [y4] [y4b] the whole award is a liability, and not only the extra part. [y5] And on the cash flow statement, the tax that's paid for those shares is [y5b] a financing outflow. It's as if the company had bought its own shares back.

## Three steps, every year-end (recap)

```screen
# Start with __@h1 what you owe today__
recap
- @r1 :banknote: How is it paid? | @r1b In cash, so __@r1c* it is a liability__
- @r2 :calculator: What is owed so far? | @r2b __@r2c* Today's value__ × rights × work done
- @r3 :arrow-up-down: What changed? | @r3b __@r3c* That is the expense__, up or down
- @r4 :calendar-check: After they vest? | @r4b Keep going __@r4c* until it is paid__
```

So when you see one of these plans, [r1] ask how it's paid. [r1b] If it's cash, [r1c] it's a liability. [r2] At the end of the year, [h1] find what's owed so far. [r2b] [r2c] That's today's value, times the number of rights, times the part of the work that's done. [r3] Then compare it with last year. [r3b] [r3c] The change is the expense, and it can go either way. [r4] And after they vest, [r4b] keep doing it [r4c] until somebody gets paid.

## Where to go next (outro)

[links] So if you ever see a pay plan with a negative expense, look up the share price before you call it a mistake. [next] Next, we'll go back to revenue, with one contract for several things, and a customer who wants to change it halfway. [date] Stretch your legs first.
