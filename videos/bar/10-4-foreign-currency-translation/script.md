---
number: 10.4
title: Translating a subsidiary, // line by line
subtitle: Four kinds of rates, and the number that makes them balance
bear: journal
voice: Wren
spoken: shine
links: Foreign Currency Translation: the chapter, its practice questions, and a simulation
---

## Off by $48,000 (hook)

```screen
# A subsidiary's books go __@ti1 into dollars__
[left 42]
image ski-maker 1:1 w=480
[right]
big @k0 Cub SARL, Lyon
list plain
- @k1 It makes skis, and __@k1b it runs on euros__
- @k2 Its parent, Grizzly Inc., // __@k2b reports in dollars__
- @k3 So its statements // are __@k3b* translated__
--- @tb
# The same books, in __@ti2 two currencies__
table Cub SARL's trial balance | In euros | In dollars
- @d Debits | @d1 __@d1b €1,120,000__ | @d2 __@d2b $1,257,000__
- @c Credits | @c1 __@c1b 1,120,000__ | @c2 __@c2b 1,305,000__
- (total) @o Off by | @o1 €0 | @o2 ((@o2b $48,000))
text @none Nobody __@noneb=yellow made a mistake__
```

When a subsidiary keeps its books in another currency, you have to put them [ti1] into dollars before you can consolidate. That's called translation, and it does something strange. Here's an example. [k0] Cub {SARL|sarl} is in Lyon, in France. [k1] It makes skis, and [k1b] it runs on euros. [k2] Its parent is Grizzly Inc., which [k2b] reports in dollars. [k3] So at the end of the year, Grizzly [k3b] translates Cub's books. [tb] Here they are in [ti2] both currencies. [d] The debits are [d1] [d1b] 1,120,000 euros, [c] and the credits are [c1] [c1b] the same. [o] So in euros, [o1] it balances. Now every line goes into dollars. [d2] The debits come to [d2b] $1,257,000, [c2] and the credits come to [c2b] $1,305,000. [o2] It's off by [o2b] $48,000. You could look for the mistake all afternoon. [none] But [noneb] there isn't one. Every rate is right, and so is every calculation. [title] In this video, we'll [rates] pick the rates, and translate [assets] what Cub owns and owes, [income] what it earned, [re] and its retained earnings. Then you'll see [plug] what the $48,000 is, [year proof] how much of it is from this year, [report cash] and where it goes.

## Which rate? (rates)

```screen
# Cub SARL lives on euros, __@ti0 so you translate it__
[left 42]
image ski-factory 1:1 w=480
[right]
list plain
- @g1 Functional currency: // __@g1b the euro__
- @g2 Method: // __@g2b the current rate method__
- @g3 Where the difference goes: // __@g3b* OCI__
--- @fell
# The euro __@ti1 fell all year__
chart h=500 x=0..8 y=1.00..1.30:0.25 $ xt="0 Stock issued, 2 January 1, 4 Average, 6 Dividend, 8 December 31" right=90
- @r1 line green 0,1.25 2,1.20
- @r2 line green 2,1.20 4,1.16 6,1.15 8,1.10
- @r1! note 0.3,1.275 ;; $1.25
- @r2b! note 2.2,1.225 ;; $1.20
- @r3! note 4.1,1.185 ;; $1.16
- @r4! note 6.1,1.175 ;; $1.15
- @r5! note 7.8,1.13 ;; $1.10
--- @which
# Each rate has __@ti2 its own job__
table What you translate | The rate | For Cub SARL
- @u1 Assets and liabilities | @u1b __@u1c* Today's__ | @u1d __@u1e $1.10__
- @u2 Revenues and expenses | @u2b __@u2c* The year's average__ | @u2d __@u2e $1.16__
- @u3 Common stock | @u3b __@u3c* The day it was issued__ | @u3d __@u3e $1.25__
- @u4 Dividends | @u4b __@u4c* The day they were declared__ | @u4d __@u4e $1.15__
- @u5 Retained earnings | @u5b __@u5c=yellow* No rate__ | @u5d Later
--- @way
# A rate can be written __@ti3 two ways__
table One euro is worth $1.25 | The rate says | €1,000 is
- @w1 Dollars for one euro | @w1b __@w1c $1.25__ | @w1d __@w1e Multiply__: $1,250
- @w2 Euros for one dollar | @w2b __@w2c €0.80__ | @w2d __@w2e Divide__: $1,250
```

Cub earns and spends euros, [g1] so its functional currency is [g1b] the euro. That's why [ti0] you translate it, [g2] and the way to do it is called [g2b] the current rate method. [g3] Whatever difference comes out goes to other comprehensive income, or [g3b] OCI. [fell] Now, in our example, the euro [ti1] fell all year. [r1] It was worth $1.25 when Cub was started. [r2] [r2b] It was $1.20 in January, [r3] $1.16 on average, [r4] $1.15 on the day that Cub declared a dividend, [r5] and $1.10 at the end of December. So which one do you use? [which] Nearly all of them, because each one has [ti2] its own job. [u1] Everything that Cub owns or owes gets [u1b] [u1c] today's rate. [u1d] That's [u1e] $1.10. [u2] Revenues and expenses came in all year long, so they get [u2b] [u2c] the year's average, [u2d] [u2e] $1.16. [u3] Common stock gets [u3b] [u3c] the rate on the day it was issued, [u3d] [u3e] $1.25. [u4] And a dividend gets [u4b] [u4c] the rate on the day it was declared, [u4d] [u4e] $1.15. [u5] That leaves retained earnings, which has [u5b] [u5c] no rate at all. [u5d] We'll come back to it. [way] Before you use any rate, look at how it's written, because there are [ti3] two ways. [w1] If it says how many dollars you get for one euro, [w1b] like [w1c] $1.25, [w1d] you [w1e] multiply. [w2] If it says how many euros you get for one dollar, [w2b] like [w2c] 80 cents, [w2d] you [w2e] divide. You get the same answer.

## Everything it owns or owes (assets)

```screen
# Today's rate goes on __@ti1 every asset and every debt__
table tight Cub SARL | Euros | Rate | Dollars
- @a1 Cash | 60,000 | 1.10 | __@a1b 66,000__
- @a2 Receivables | 90,000 | 1.10 | __@a2b 99,000__
- @a3 Inventory | 150,000 | 1.10 | __@a3b 165,000__
- @a4 Equipment, net | 400,000 | 1.10 | __@a4b 440,000__
- @a5 Payables | (100,000) | 1.10 | __@a5b (110,000)__
- @a6 Bank loan | (200,000) | 1.10 | __@a6b (220,000)__
- (total) @a7 Net assets | 400,000 | 1.10 | ((@a7b $440,000))
--- @why
# Old equipment, at __@ti3 today's rate__?
[left 42]
image factory-machine 1:1 w=470
[right]
list plain
- @h1 Cub SARL bought it years ago, // when a euro was __@h1b worth more__
- @h2 But Cub SARL is __@h2b a whole business // that runs on euros__
- @h3 Show it in dollars, // and __@h3b* change nothing else__
--- @same
# In dollars, Cub SARL __@ti2 looks the same__
stack max=770000 Its assets in euros: €700,000
- @e1 green 400000 __@e1b €400,000__ ;; Equipment
- @e2 gray 300000 €300,000 ;; Everything else
stack max=770000 Its assets in dollars: $770,000
- @e3 green 440000 __@e3b $440,000__ ;; Equipment
- @e4 gray 330000 $330,000 ;; Everything else
text @e5 The equipment is __@e5b* 57%__ of the assets, both times
text @e6 Mix old rates and new ones, and __@e6b=yellow that changes__
```

Start with the balance sheet. [a1] Cash is 60,000 euros, at $1.10, so that's [a1b] $66,000. [a2] Do the same with receivables, [a2b] [a3] inventory, [a3b] [a4] and equipment. [a4b] They [ti1] all get $1.10. [a5] So do the payables, [a5b] [a6] and the bank loan. [a6b] [a7] And net assets of 400,000 euros become [a7b] $440,000. [why] Does it bother you that old equipment gets [ti3] today's rate? [h1] Cub bought it years ago, when a euro was [h1b] worth more. But look at what we're trying to do. [h2] Cub is [h2b] a whole business that runs on euros. [h3] We want to show it in dollars, and [h3b] change nothing else. [same] And this way, it [ti2] looks the same. [e1] In euros, its equipment is [e1b] 400,000 [e2] out of 700,000. [e3] In dollars, it's [e3b] $440,000 [e4] out of $770,000. [e5] That's [e5b] 57% both times. [e6] If you put an old rate on one line and today's rate on the next, [e6b] Cub would start to look like a different company.

## What it earned (income)

```screen
# The income statement gets __@ti1 the year's average__
text @i0 The rule: __@i0b the rate on the day__. Good enough: the average
table tight Cub SARL | Euros | Rate | Dollars
- @i1 Revenue | 500,000 | 1.16 | __@i1b $580,000__
- @i2 Cost of goods sold | (280,000) | 1.16 | __@i2b (324,800)__
- @i3 Depreciation | (40,000) | 1.16 | __@i3b (46,400)__
- @i4 Other expenses | (80,000) | 1.16 | __@i4b (92,800)__
- (total) @i5 Net income | 100,000 | 1.16 | ((@i5b $116,000))
--- @trap
# Even these two get __@ti2 the average__
[left 40]
image ski-warehouse 1:1 w=450
[right]
list plain
- @x1 Cost of goods sold: // __@x1b not the rate when the skis were made__
- @x2 Depreciation: // __@x2b not the rate when it was bought__
- @x4 Old rates are for // __@x4b=yellow another method__
- @x3 One big sale on one day? // __@x3b* Use that day's rate__
```

Next, the income statement. [i0] The rule is to use [i0b] the rate on the day that something was earned or spent. But Cub sells skis every day, so [ti1] an average for the year is good enough. [i1] Revenue comes to [i1b] $580,000. [i2] Cost of goods sold, [i2b] [i3] depreciation, [i3b] [i4] and the other expenses [i4b] all get the same $1.16. [i5] So net income is [i5b] $116,000. [trap] Be careful with two of those lines, because [ti2] even they get the average. [x1] For cost of goods sold, [x1b] you don't look up the rate when Cub made the skis. [x2] And for depreciation, [x2b] you don't look up the rate when it bought the machines. [x4] There's [x4b] another method that does both of those things, but it isn't this one. [x3] There's one exception. Say that Cub sells a piece of land in March. That gain happened on one day, so you use [x3b] that day's rate.

## The line with no rate (re)

```screen
# Carry retained earnings forward, __@ti1 in dollars__
[left 54]
bridge h=480 $
- (start) @e1 Jan. 1 | __@e1b 145000__
- @e2 Income | __@e2b 116000__
- @e3 Dividend | __@e3b -23000__
- (total) @e4 Dec. 31 | __@e4b 238000__
[right]
text @f0 Each year had // __@f0b its own rate__
text @f1 __@f1b Last year's report__ // gives you the start
text @f2 The dividend: // €20,000, at __@f2b $1.15__
text @f3 Do not use // __@f3b=yellow today's rate__ on the total
```

Now, the line with no rate. Retained earnings was built up over many years, [f0] and every year had [f0b] its own rate. So you don't translate it. You [ti1] carry it forward, in dollars. [f1] Look at [f1b] last year's report. [e1] It ended with [e1b] $145,000, so that's where you start. [e2] Add this year's net income, [e2b] the $116,000 that we just found. [e3] Then take off the dividend. [f2] That was 20,000 euros, at [f2b] $1.15, [e3b] so it's $23,000. [e4] And you end the year with [e4b] $238,000. [f3] Whatever you do, don't put [f3b] today's rate on the total.

## Then the missing piece (plug)

```screen
# Now __@ti1 the two sides__ do not match
stack max=488000 What it has, __@p6 at today's rate__
- @p1 gray 440000 __@p1b $440,000__ ;; Net assets
- @p4 (hatch) 48000 __@p4b $48,000__ ;; Missing
stack max=488000 Where it came from, __@p7 at older rates__
- @p2 green 250000 __@p2b $250,000__ ;; €200,000 of stock, at $1.25
- @p3 green 238000 __@p3b $238,000__ ;; Retained earnings
text @p5 Together, that is __@p5b $488,000__
--- @name
# The missing piece __@ti2 has a name__
statement Cub SARL's equity ;; December 31 | In dollars
- @q1 Common stock | __@q1b $250,000__
- @q2 Retained earnings | __@q2b 238,000__
- @q3 __@q3b* Cumulative translation adjustment__ | @q4 (48,000)
- (total) @q5 Total equity | @q5b $440,000
text @q6 It is in __@q6b* accumulated other comprehensive income__
```

Let's put [ti1] the two sides together. [p1] What Cub has, at today's rate, is [p1b] $440,000 of net assets. So its equity has to be $440,000, too. [p2] Common stock was 200,000 euros, at $1.25, and that's [p2b] $250,000. [p3] Retained earnings is [p3b] $238,000. [p5] Together, that's [p5b] $488,000. [p4] And there it is, [p4b] $48,000, the number from the start. It isn't a mistake. You put [p6] today's rate on what Cub has, and [p7] older rates on where it came from, so they can't match. [name] So the missing piece [ti2] has a name. [q1] [q1b] Common stock, [q2] [q2b] retained earnings, [q3] and then [q3b] the cumulative translation adjustment. You always find it last, after everything else has a rate. [q4] It's negative $48,000, [q5] and now equity is [q5b] $440,000. [q6] It's in equity, in [q6b] accumulated other comprehensive income.

## This year's part (year)

```screen
# How much of it is __@ti1 from this year__?
text @y0 January 1: __@y0b €320,000__, at __@y0c $1.20__
bridge h=400 $ Cub SARL's net assets, in dollars
- (start) @y1 January 1 | __@y1b 384000__
- @y2 Net income | __@y2b 116000__
- @y3 Dividend | __@y3b -23000__
- @y4 The euro fell | __@y4b -37000__
- (total) @y5 December 31 | __@y5b 440000__
--- @chk
# It matches __@ti2 last year's report__
table Cumulative translation adjustment | Amount
- @z1 January 1, from last year's report | __@z1b ($11,000)__
- @z2 This year | __@z2b (37,000)__
- (total) @z3 December 31 | ((@z3b ($48,000)))
--- @dir
# Is it __@ti3 a gain or a loss__?
[left 40]
image coins-down 1:1 w=430
[right]
table Cub SARL has euros | The adjustment is
- @z4 The euro falls | @z4b __@z4c A loss__
- @z5 The euro rises | @z5b __@z5c A gain__
text @z6 This year, each euro buys // __@z6b* fewer dollars__ than in January
```

That $48,000 has been building up since Cub was started. So how much of it is [ti1] from this year? Start with what Cub was worth in January. [y0] It had [y0b] 320,000 euros of net assets, at [y0c] $1.20, [y1] so that's [y1b] $384,000. [y2] It earned [y2b] $116,000, [y3] and it paid out [y3b] $23,000. That should leave $477,000. [y5] But Cub has [y5b] $440,000. [y4] So the other [y4b] $37,000 is what the falling euro did this year. [chk] You can check it against [ti2] last year's report. [z1] The adjustment started the year at [z1b] negative $11,000. [z2] This year adds another [z2b] $37,000, [z3] and now it's [z3b] $48,000. [dir] How do you know [ti3] if it's a gain or a loss? Cub has more euros than it owes. [z4] So when the euro falls, [z4b] that's [z4c] a loss. [z6] Each euro buys [z6b] fewer dollars than it did in January. [z5] And when the euro goes up, [z5b] it's [z5c] a gain.

## Prove it (proof)

```screen
# What did __@ti1 each euro__ lose?
table tight Cub SARL's euros | How many | Rate then | Each lost | Effect
- @q1 There since January | __@q1n 320,000__ | __@q1o $1.20__ | @q1a __@q1b $0.10__ | @q1c __@q1d ($32,000)__
- @q2 Earned this year | __@q2n 100,000__ | __@q2o $1.16__ | @q2a __@q2b $0.06__ | @q2c __@q2d (6,000)__
- @q3 Paid as a dividend | __@q3n 20,000__ | __@q3o $1.15__ | @q3a __@q3b $0.05__ | @q3c __@q3d 1,000__
- (total) @q4 This year | | | | ((@q4b ($37,000)))
text @q1p Today, a euro is worth __@q1r $1.10__
text @q5 In a hurry? __@q5b The first line__ gets you close
```

You can also get to the $37,000 directly. Just ask what [ti1] each euro lost while Cub had it. [q1] [q1n] 320,000 euros were there since January, when the rate was [q1o] $1.20. Now [q1p] it's [q1r] $1.10, so each one lost [q1a] [q1b] 10 cents. [q1c] That's [q1d] $32,000. [q2] Cub earned another [q2n] 100,000 during the year, at an average of [q2o] $1.16, so those only lost [q2a] [q2b] 6 cents each. [q2c] That's [q2d] $6,000. [q3] And [q3n] 20,000 euros left as a dividend, at [q3o] $1.15, before the euro fell [q3a] [q3b] the last 5 cents. [q3c] That saved [q3d] $1,000. [q4] So it's [q4b] $37,000 again. [q5] If you're in a hurry, [q5b] the first line gets you close, and it tells you if it's a gain or a loss.

## Where it shows up (report)

```screen
# The $37,000 goes to __@ti1 OCI, not net income__
statement Cub SARL in Grizzly Inc.'s statements ;; For the year | Amount
- @o1 __@o1b Net income__ | @o1c $116,000
- @o2 __@o2b* OCI: translation adjustment__ | @o2c (37,000)
- (total) @o3 __@o3b Comprehensive income__ | @o3c $79,000
--- @keep
# So why does it __@ti2 stay out of net income__?
[left 42]
image waiting-suitcase 1:1 w=470
[right]
list plain
- @v1 Nobody __@v1b lost any cash__
- @v2 Grizzly Inc. __@v2b is not selling__ Cub SARL
- @v3 Next year, the euro __@v3b could go back up__
- @v4 But it is __@v4b* reported every year__, in OCI
```

So where does it go? [ti1] Not in net income. [o1] Cub's [o1b] net income is still [o1c] $116,000. [o2] This year's $37,000 goes in [o2b] other comprehensive income, or OCI. [o2c] [o3] And that leaves [o3b] comprehensive income of [o3c] $79,000. [keep] So why does it [ti2] stay out of net income? [v1] Nobody [v1b] lost any cash. Cub is still in Lyon, still making skis, and it still gets paid in euros. [v2] Grizzly [v2b] isn't selling it. [v3] And next year, the euro [v3b] could go back up. So the adjustment waits in equity. [v4] But that doesn't mean you leave it out. You [v4b] report this year's part every year, for as long as you own the company.

## The cash flow statement (cash)

```screen
# Each cash flow gets __@ti1 the rate of its own day__
table tight Cub SARL's cash | Euros | Rate | Dollars
- @m1 January 1 | 40,000 | 1.20 | __@m1b $48,000__
- @m2 From operations | 140,000 | 1.16 | __@m2b 162,400__
- @m3 Machines and loan payments | (100,000) | 1.16 | __@m3b (116,000)__
- @m4 The dividend | (20,000) | 1.15 | __@m4b (23,000)__
- @m5 __@m5b* Effect of exchange rates__ | | | @m5c __@m5d (5,400)__
- (total) @m6 December 31 | 60,000 | 1.10 | __@m6b $66,000__
--- @own
# The rates get __@ti2 a line of their own__
[left 42]
image pounds-to-dollars 1:1 w=470
[right]
list plain
- @n1 Not operating, investing, // __@n1b=yellow or financing__
- @n2 Because __@n2b no cash moved__
- @n3 It takes you from // __@n3b* the cash flows to the cash__
```

There's one more statement to translate, and that's the cash flow statement. Here, each cash flow gets [ti1] the rate of its own day, or the average, if it came in all year long. [m1] Cub started with [m1b] $48,000 of cash. [m2] Operations brought in [m2b] $162,400, [m3] and $116,000 [m3b] went to machines and loan payments. [m4] The dividend was [m4b] $23,000. That should leave $71,400. [m6] But 60,000 euros at today's rate is only [m6b] $66,000. [m5] So the last $5,400 is [m5c] [m5d] [m5b] the effect of exchange rates on cash. [own] It gets [ti2] a line of its own. [n1] It isn't operating, investing, [n1b] or financing, [n2] because [n2b] no cash moved. [n3] It just takes you from [n3b] the cash flows to the cash that's there at the end.

## If it balances, look again (recap)

```screen
# What if you put __@tr $1.10 on everything__?
table Cub SARL | Euros | Rate | Dollars
- @w1 Net assets | 400,000 | 1.10 | __@w1b $440,000__
- @w2 Equity | 400,000 | 1.10 | __@w2b 440,000__
- (total) @w3 Translation adjustment | | | __@w3b=yellow $0__
--- @again
# If it balances by itself, __@ti1=yellow a rate is wrong__
recap
- @r1 :building-2: Assets and liabilities | @r1b __@r1c* Today's rate__
- @r2 :chart-line: Revenues and expenses | @r2b __@r2c* The year's average__
- @r3 :calendar: Stock and dividends | @r3b __@r3c* The rate on that day__
- @r4 :arrow-right: Retained earnings | @r4b __@r4c* Carry it forward__ in dollars
- @r5 :puzzle: Whatever is missing | @r5b __@r5c* OCI__, and then equity
```

Here's a mistake that feels good. You put [tr] $1.10 on everything. [w1] Net assets are [w1b] $440,000, [w2] equity is [w2b] $440,000, and it all balances. [w3] The adjustment is [w3b] gone. [again] But that's how you know that [ti1] a rate is wrong. So, one more time. [r1] What the company owns and owes gets [r1b] [r1c] today's rate. [r2] What it earned and spent gets [r2b] [r2c] the average. [r3] Stock and dividends get [r3b] [r3c] the rate on their own day. [r4] You [r4b] [r4c] carry retained earnings forward. [r5] And whatever's missing goes to [r5b] [r5c] OCI, and waits in equity.

## Where to go next (outro)

[links] So when a translated trial balance doesn't balance, don't look for the mistake. Look at what's missing. [next] In the next video, we'll do the other method. The inventory and the equipment keep their old rates, and this time, the gain goes in net income. [date] Hope to see you there.
