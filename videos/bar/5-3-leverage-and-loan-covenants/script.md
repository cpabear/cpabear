---
number: 5.3
title: A small drop in sales, // and a covenant breaks
subtitle: How 10% turns into 45%
bear: balloons
voice: Wren
spoken: shine
---

## One skater in ten (hook)

```screen
# __@lv Leverage__: a small drop becomes a big one
[left 42]
image thin-ice-skater 1:1 w=500
[right]
table Koala Inc., this year | Change
- @s Sales | ((@s1=black -10%))
- @e Earnings per share | ((@e1 -45%))
--- @bk
# The bank can ask for __@ti2=yellow* all of its money__
[left 42]
image call-loan 1:1 w=520
[right]
big @b1 The loan: __@b2 $1,250,000__
text @b3 Koala Inc. has made __@b4 every payment on time__
```

In some companies, a small drop in sales turns into a big drop in earnings. That's called [lv] leverage. Take Koala Inc., which runs an ice rink. This year, one skater in ten stayed home, [s] so sales fell [s1] 10%. That's a bad year, but it doesn't sound like a disaster. [e] Then the accountant worked out earnings per share, and it fell [e1] 45%. How does 10 turn into 45? [bk] And it gets worse. [b1] The bank had lent Koala [b2] $1,250,000, and now it can ask for [ti2] all of it back. [b3] But Koala has made [b4] every payment on time. [title] In this video, we'll follow that 10% [op] down the income statement, one line at a time. [dol fin] We'll see two places where it grows, [chain] and put a number on each one. [cov] Then we'll open the loan agreement. [room] We'll find out how much room Koala had, [after] and what the bank can do now.

## The costs that stay (op)

```screen
# A __@ti1 normal year__ at the rink
table Koala Inc. | A normal year
- @s Sales | @s __@s1 $2,000,000__
- @v __@v2 Variable costs__ | @v __@v1 (1,100,000)__
- (sum) @c __@c2 Contribution margin__ | @c __@c1 $900,000__
- @f __@f2 Fixed costs__ | @f __@f1 (600,000)__
- (total) @o __@o2* Operating income (EBIT)__ | @o __@o1 $300,000__
--- @dr
# Now __@ti2 one skater in ten__ stays home
table | Normal year | This year | Change
- @s3 Sales | $2,000,000 | @s3 $1,800,000 | @s3 __@s4=yellow -10%__
- @v3 Variable costs | (1,100,000) | @v3 (990,000) | @v3 __@v4 -10%__
- (sum) @c3 Contribution margin | $900,000 | @c3 $810,000 | @c3 __@c4=yellow -10%__
- @f3 __@f6=yellow Fixed costs__ | (600,000) | @f3 (600,000) | @f4 __@f5=yellow 0%__
- (total) @o3 Operating income (EBIT) | $300,000 | @o3 $210,000 | @o4 ((@o5 -30%))
```

In FAR, you saw what a broken covenant does to a balance sheet. Here's how a company gets there. Start with [ti1] a normal year. [s] Koala sells [s1] $2,000,000 of tickets. [v] A little over half of that goes to [v2] costs that move with the crowd, like the snack bar. That's [v1] $1,100,000. [c] What's left is the [c2] contribution margin, [c1] $900,000. [f] Then come the [f2] fixed costs, the building and the machines that freeze the ice. Those are [f1] $600,000. [o] That leaves [o1] $300,000 of operating income. You'll see that called {EBIT|ee-bit}, [o2] which is earnings before interest and taxes. [dr] Now [ti2] take away one skater in ten. [s3] Sales drop [s4] 10%. [v3] The variable costs drop [v4] 10%, [c3] so the contribution margin drops [c4] 10%, too. So far, it's all even. [f3] And then you get to the ice. [f6] It costs the same to freeze, whether it's crowded or empty. [f4] So that line [f5] doesn't move. [o3] Everything that's missing has to come out of the bottom line. $300,000 becomes $210,000, [o4] and that's a drop of [o5] 30%.

## The first multiplier (dol)

```screen
# Fixed costs multiply the drop __@ti1 by 3__
table Koala Inc., in a normal year | Amount
- @a1 Contribution margin | __@a1b $900,000__
- @a2 Divided by operating income | __@a2b $300,000__
- (total) @a3 __@nm Degree of operating leverage__ | @a3 ((@a3b 3))
eq @c 10% × 3 | @c2 = ((@c3 30%))
--- @cmp
# With __@ti3 fewer fixed costs__, the drop is smaller
table Two rinks, with __@q0 the same sales and profit__ | Koala Inc. | Cub Inc.
- @q1 Fixed costs | @q1 __@q1b $600,000__ | @q1 __@q1c $200,000__
- @q2 Contribution margin | @q2 $900,000 | @q2 __@q2b $500,000__
- @q3 Operating income (EBIT) | @q3 $300,000 | @q3 $300,000
- @q5 Degree of operating leverage | @q5 3 | @q5 __@q5b 1.67__
- (total) @q4 If sales fall 10%, EBIT falls | @q4 30% | @q4 ((@q4b 16.7%))
--- @tw
# Two things to __@ti2 keep in mind__
cards h=270
- @u1 ![calendar] Use the normal year ;; The numbers __@u1b before the change__
- @u2 ![share-price] It works for a rise, too ;; 10% more sales, __@u2b 30% more EBIT__
```

Could you have seen that coming? Yes, and all you need is the normal year. [a1] Take the contribution margin, [a1b] $900,000, [a2] and divide it by operating income, [a2b] $300,000. [a3] You get [a3b] 3. [nm] That's called the degree of operating leverage. It says that when sales move 1%, operating income moves [ti1] 3%. [c] So take the 10% drop in sales, times 3, [c2] and that's [c3] 30%. [cmp] Now take Cub Inc. It runs a rink, too, with [q0] the same sales and the same profit. But it rents its ice by the hour. [q1] So it has [q1c] $200,000 of fixed costs, and not [q1b] $600,000. [q2] Its contribution margin is [q2b] $500,000, [q3] so you divide $500,000 by $300,000, [q5] and that's only [q5b] 1.67. [q4] When sales fall 10%, its operating income falls by only [q4b] 16.7%. So [ti3] the fewer your fixed costs, the smaller the drop. [tw] There are [ti2] two things to keep in mind. [u1] Use the numbers from [u1b] before the change, not after it. [u2] And it works in both directions. If 10% more people come skating, operating income goes [u2b] up by 30%. That's the good side of fixed costs.

## Then comes the bank (fin)

```screen
# Interest stretches __@ti1 30%__ into __@ti2* 45%__
table | Normal year | This year | Change
- @o Operating income (EBIT) | $300,000 | $210,000 | __@o1 -30%__
- @i Interest | (100,000) | @i2 (100,000) | @i2 __@i3=yellow 0%__
- @t Income tax, 25% | (50,000) | (27,500) |
- (total) @n Net income | $150,000 | @n2 $82,500 | @n3 ((@n4 -45%))
--- @ps
# For each share, it is __@ti3 the same 45%__
[left 42]
image slowing-runner 1:1 w=480
[right]
table For 100,000 shares | Earnings per share
- @p1 A normal year | ((@p1b=black $1.50))
- @p2 This year | ((@p2b $0.83))
text @pt Twice, a line that __@pt2* would not shrink__ // pushed the drop down
```

We're only halfway down. [o] Operating income fell [ti1] [o1] 30%. [i] Next is the interest, $100,000. Did the bank charge any less, because it was a slow year? [i2] No. So here's another line that [i3] doesn't move. [t] The tax does go down with the profit. [n] And net income falls from $150,000 [n2] to $82,500. [n3] That's [n4] [ti2] 45%. [ps] Koala has 100,000 shares. [p1] So a share earned [p1b] $1.50 in a normal year, [p2] and it earned about [p2b] 83 cents this year. That's down [ti3] the same 45%. [pt] So the same thing happened twice. A line [pt2] that wouldn't shrink pushed the damage down to the line below it.

## 10, 30, 45 (chain)

```screen
# The drop grows __@ti1 at every fixed line__
svg h=560
<g data-at="s"><column x="40" y="369" width="240" height="94" class="gray" /></g>
<g data-at="o"><column x="580" y="181" width="240" height="282" class="gray" /></g>
<g data-at="e"><column x="1120" y="40" width="240" height="423" class="green" /></g>
<path d="M0 465H1420" stroke="var(--text)" stroke-width="3" />
<text data-at="s" x="160" y="350" text-anchor="middle" hl="s1">10%</text>
<text data-at="o" x="700" y="162" text-anchor="middle" hl="o1">30%</text>
<text data-at="e" x="1240" y="21" text-anchor="middle" hl="e1">45%</text>
<text data-at="s" x="160" y="524" text-anchor="middle">Sales</text>
<text data-at="o" x="700" y="524" text-anchor="middle">Operating income</text>
<text data-at="e" x="1240" y="524" text-anchor="middle">Earnings per share</text>
<text data-at="x1" x="430" y="390" text-anchor="middle" font-weight="500" ring="x1b">× 3</text><text data-at="x1" x="430" y="444" text-anchor="middle" class="ax">Fixed costs</text>
<text data-at="x2" x="970" y="390" text-anchor="middle" font-weight="500" ring="x2b">× 1.5</text><text data-at="x2" x="970" y="444" text-anchor="middle" class="ax">Interest</text>
--- @nm
# Each step has __@ti2 a name__
table Degree of... | In a normal year | Koala Inc.
- @d1 __@d1a Operating leverage__ | __@d1e Contribution margin ÷ EBIT__ // $900,000 ÷ $300,000 | @d1b __@d1c 3__
- @d2 __@d2a Financial leverage__ | __@d2e EBIT ÷ (EBIT - interest)__ // __@d2b $300,000 ÷ $200,000__ | @d2c __@d2c 1.5__
- (total) @d3 __@d3a Total leverage__ | @d3 The first × the second: 3 × 1.5 | @d3b __@d3c* 4.5__
--- @us
# Check __@ti3 where the question stops__
table If sales move, and it asks about... | Use
- @g1 Operating income | @g1b __@g1c Operating leverage only__
- @g2 Interest coverage | @g2b __@g2c Operating leverage only__
- @g3 Net income, or earnings per share | @g3b __@g3c* Total leverage__
```

Here's the whole trip. The drop grew [ti1] at every line that wouldn't move. [s] Sales fell [s1] 10%. [x1] The fixed costs multiplied that by [x1b] 3, [o] so operating income fell [o1] 30%. [x2] The interest multiplied it by [x2b] one and a half, [e] and the owners felt [e1] 45%. [nm] Each step has [ti2] a name. [d1] [d1a] Operating leverage comes from the fixed costs of running the place. [d1e] It's contribution margin over {EBIT|ee-bit}, [d1b] and it was [d1c] 3. [d2] [d2a] Financial leverage comes from the fixed cost of borrowing. [d2e] Take {EBIT|ee-bit}, and divide it by what's left after interest. [d2b] $300,000 over $200,000 is [d2c] 1.5. [d3] Multiply the two, and you get [d3a] total leverage, [d3b] [d3c] 4.5. [us] On the exam, check [ti3] where the question stops. [g1] If it asks about operating income, [g1b] use [g1c] only the first one. [g2] Interest coverage is made from operating income, [g2b] so that's [g2c] only the first one, too. [g3] If it goes all the way down to earnings per share, [g3b] use [g3c] total leverage.

## Now read the loan agreement (cov)

```screen
# A covenant is __@ti1 a promise to the lender__
cards h=230
- @y1 ![insurance] Things you __@y1b must do__ ;; Keep insurance, and // send audited statements
- @y2 ![handshake] Things you __@y2b must not do__ ;; Pay big dividends, or // borrow more without asking
- @y3 ![covenant-tripwire] Ratios you __@y3b* must keep__ ;; Koala Inc. // promised two
--- @r1
# Times interest earned: __@ti2 at least 2.5__
[left 56]
table __@a1 Operating income__ ÷ __@a2 interest__ | Times
- @a3 $300,000 ÷ $100,000 | @a3 __@a3b 3.0__
- @a5 $210,000 ÷ $100,000 | @a6 __@a6b=yellow 2.1__
[right]
svg h=500 w=620
<g data-at="a3"><column x="60" y="60" width="170" height="330" class="gray" /></g>
<g data-at="a6"><column x="270" y="159" width="170" height="231" class="green" /></g>
<path d="M20 392H480" stroke="var(--text)" stroke-width="3" />
<path data-at="a4" data-fx="draw" d="M20 115H480" stroke="var(--text)" stroke-width="4" pathLength="1000" stroke-dasharray="1000" />
<text data-at="a3" x="145" y="42" text-anchor="middle">3.0</text><text data-at="a3" x="145" y="446" text-anchor="middle" class="ax">Normal</text>
<text data-at="a6" x="355" y="216" text-anchor="middle">2.1</text><text data-at="a6" x="355" y="446" text-anchor="middle" class="ax">This year</text>
<text data-at="a4" x="498" y="129">2.5</text>
--- @r2
# Debt service: __@ti3 all that it owes the bank this year__
table | Normal year | This year
- @b1 Operating income (EBIT) | $300,000 | $210,000
- @b2 Add back __@b2b depreciation__ | 150,000 | 150,000
- (sum) @b3 __@b5 EBITDA__, the __@b6 cash to pay with__ | __@b3b $450,000__ | __@b3c $360,000__
- @b4 Interest, $100,000, and __@b4b principal, $200,000__ | __@b4c $300,000__ | __@b4d $300,000__
--- @r3
# Debt service coverage: __@ti4 at least 1.25__
[left 56]
table Cash ÷ what it owes this year | Times
- @c1 $450,000 ÷ $300,000 | @c1 __@c1b 1.50__
- @c2 $360,000 ÷ $300,000 | @c2 __@c2b=yellow 1.20__
text @c4 Principal is not an expense, // but __@c5* it takes cash__
[right]
svg h=500 w=620
<g data-at="c1"><column x="60" y="60" width="170" height="330" class="gray" /></g>
<g data-at="c2"><column x="270" y="126" width="170" height="264" class="green" /></g>
<path d="M20 392H480" stroke="var(--text)" stroke-width="3" />
<path data-at="c3" data-fx="draw" d="M20 115H480" stroke="var(--text)" stroke-width="4" pathLength="1000" stroke-dasharray="1000" />
<text data-at="c1" x="145" y="42" text-anchor="middle">1.50</text><text data-at="c1" x="145" y="446" text-anchor="middle" class="ax">Normal</text>
<text data-at="c2" x="355" y="184" text-anchor="middle">1.20</text><text data-at="c2" x="355" y="446" text-anchor="middle" class="ax">This year</text>
<text data-at="c3" x="498" y="129">1.25</text>
```

So why does the bank care? Because of what Koala promised when it borrowed. A promise in a loan agreement is called [ti1] a covenant, and there are three kinds. [y1] There are things that you [y1b] must do, like keep your insurance. [y2] There are things that you [y2b] must not do, like borrow more without asking. [y3] And there are ratios that you [y3b] must keep. Koala has two of those. [r1] The first is times interest earned. [a1] That's operating income, [a2] over interest. [a3] In a normal year, it's [a3b] 3 times. [a4] The agreement says that it can't go below [ti2] two and a half. [a5] This year, it's $210,000 over the same $100,000. [a6] That's [a6b] 2.1, and it's under the line. [r2] The second one is harder. Can Koala pay [ti3] everything that it owes the bank this year? [b1] Start with operating income, [b2] and add back [b2b] depreciation, because nobody writes a check for it. [b3] The bank calls that [b5] {EBITDA|ee-bit-dah}, for earnings before interest, taxes, depreciation, and amortization. It's about how much [b6] cash there is to pay with. In a normal year, that's [b3b] $450,000, and now it's [b3c] $360,000. [b4] The bank is owed the interest, and [b4b] $200,000 of principal. That's [b4c] $300,000, [b4d] in both years. [r3] Now divide. [c1] In a normal year, Koala covers that [c1b] one and a half times. [c2] This year, it's only [c2b] 1.2. [c3] The lowest allowed is [ti4] 1.25, so that one broke, too. [c4] And notice why the bank wants both tests. Principal isn't an expense, so it's nowhere on the income statement, but [c5] it still takes cash.

## How much room was there? (room)

```screen
# How far could sales fall __@ti1 before it broke__?
table Times interest earned has to be at least 2.5 | Amount
- @a1 Least operating income: 2.5 × $100,000 | @a1b __@a1c $250,000__
- @a2 Normal operating income | @a2 __@a2b $300,000__
- (sum) @a3 Operating income it can lose | @a3 __@a3b $50,000__
- @a4 Divided by __@a6 45%__, its contribution margin ratio | @a4b __@a4c $111,111__
- (total) @a5 As a part of $2,000,000 of sales | @a5b ((@a5c 5.6%))
--- @sec
# The other covenant had __@ti3 a little more room__
table Debt service coverage has to be at least 1.25 | Amount
- @e1 Least cash to pay with: 1.25 × $300,000 | @e1 __@e1b $375,000__
- @e2 Cash in a normal year | @e2 __@e2b $450,000__
- (sum) @e3 Cash it can lose | @e3 __@e3b $75,000__
- (total) @e4 Divided by 45%, and then by $2,000,000 | @e4 ((@e4b=black 8.3%))
text @e5 The first one to break is __@e5b* the one that counts__
--- @dn
# It broke __@ti2 about halfway down__
chart h=560 x=0..10 y=1..3:1 xt="0 0%, 5.6 5.6%, 10 10%"
- @line line gray 0,3 10,2.1 at=6.4,2.95 ;; Times interest earned
- @floor hline 2.5 ;; The lowest allowed, 2.5
- @cross (ring@cr) dot green 5.56,2.5
- @low dot dark 10,2.1
small @line By the drop in sales
```

If you were about to sign a loan like that, you'd want to know how much room you had. So let's find out [ti1] how far sales could fall. [a1] Coverage has to be two and a half times, and interest is $100,000. [a1b] So operating income can't go below [a1c] $250,000. [a2] In a normal year, it's [a2b] $300,000. [a3] So Koala can lose [a3b] $50,000 of it. [a4] Every dollar of lost sales costs Koala 45 cents of contribution margin, so divide by [a6] 45%. [a4b] That's about [a4c] $111,000 of sales. [a5] Out of $2,000,000, [a5b] that's only [a5c] 5.6%. [sec] The other covenant works the same way. [e1] Koala needs at least [e1b] $375,000 of cash to cover its $300,000. [e2] It has [e2b] $450,000, [e3] so it can lose [e3b] $75,000. [e4] That gives it room for a drop of [e4b] 8.3%, [ti3] a little more. [e5] But the first one to break is [e5b] the one that counts. [dn] So here's what happened. [line] As sales drop, coverage slides down. [floor] Here's the lowest that the bank allows. [cross] And there's [cr] the place where it broke, [ti2] about halfway down. [low] By the time that sales were down 10%, Koala was well below it.

## What the bank can do now (after)

```screen
# This is __@ti1 a technical default__
[left 42]
image debt-covenant-calendar 1:1 w=500
[right]
text @w0 It paid on time, and __@w0b it broke a promise__. The bank can:
list
- @w1 __@w1b=yellow Ask for all of its money__ now
- @w2 __@w2b=yellow Charge a higher rate__
- @w3 __@w3b=yellow Freeze__ a line of credit
--- @cl
# The whole loan __@ti2=yellow* can become current__
stack max=1250 The loan, as planned
- @p1 gray 200 __@p1b $200,000__ ;; Due this year
- @p2 (quiet) 1050 __@p2b $1,050,000__ ;; Due later
stack max=1250 After the covenant breaks
- @q1 green 1250 __@q1b $1,250,000__ ;; The bank can ask for all of it
--- @cu
# So the current ratio __@ti3=yellow falls to a half__
table | As planned | After it breaks
- @m1 Current assets | $775,000 | $775,000
- @m2 Other current liabilities | $300,000 | $300,000
- @m3 The loan, if it is current | __@m3b $200,000__ | __@m3c=yellow $1,250,000__
- (total) @m4 Current ratio | @m4 __@m4b 1.55__ | @m5 ((@m5b=black 0.50))
--- @wo
# Two ways it can __@ti4* stay long-term__
list ticks
- @z1 A waiver ;; The bank gives up its right to collect // for __@z1b more than a year__ from the balance sheet date
- @z2 A grace period ;; Koala Inc. will __@z2b probably fix the problem__ in time
```

Breaking a covenant is called [ti1] a technical default. [w0] Koala paid on time, and it's still in default, [w0b] because it broke a promise. So the bank can [w1] [w1b] ask for all of its money. [w2] It can [w2b] charge a higher rate. [w3] Or it can [w3b] freeze a line of credit. [cl] And the balance sheet changes, too. [p1] As planned, only [p1b] $200,000 of the loan was current. [p2] The other [p2b] $1,050,000 wasn't due for years. [q1] Now, the bank can ask for [q1b] all of it, so [ti2] all of it goes in current liabilities. [cu] See what that does. [m1] Say that Koala has $775,000 of current assets, [m2] and $300,000 of other current liabilities. [m3] Add [m3b] $200,000 of the loan, [m4] and its current ratio is [m4b] 1.55. Add [m3c] the whole loan, [m5] and it's [m5b] [ti3] a half. [wo] The loan can [ti4] stay long-term in two cases. [z1] One is a waiver. Before the statements come out, the bank gives up its right to collect for [z1b] more than a year from the balance sheet date. [z2] The other is a grace period, when Koala will [z2b] probably fix the problem in time.

## All of it at once (recap)

```screen
# Follow the drop __@ti1 down the statement__
recap
- @k1 :snowflake: Fixed costs don't fall | @k1b Operating leverage: __@k1c* 10% becomes 30%__
- @k2 :landmark: Interest doesn't fall | @k2b Financial leverage: __@k2c* 30% becomes 45%__
- @k3 :shield: Interest coverage | @k3b Uses EBIT, so __@k3c* the first one only__
- @k4 :ruler: The room you have | @k4b Start with __@k4c* the lowest EBIT allowed__
- @k5 :triangle-alert: A broken covenant | @k5b The whole loan __@k5c* can become current__
```

So here's the whole story, [ti1] down the statement. [k1] Fixed costs don't fall with sales, [k1b] and that turned [k1c] 10% into 30%. [k2] Interest doesn't fall, either, [k2b] and that turned [k2c] 30% into 45%. [k3] Interest coverage uses {EBIT|ee-bit}, [k3b] so it only feels [k3c] the first one. [k4] To find your room, [k4b] start with [k4c] the lowest {EBIT|ee-bit} that the bank allows. [k5] And if a covenant breaks, [k5b] the whole loan [k5c] can become current.

## Where to go next (outro)

[links] So the next time you see a small drop in sales, look for the lines that won't move. [next] In the next video, somebody turns down a good machine because of $15,000 that was already spent. We'll do the math again, the right way.
