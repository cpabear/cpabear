---
number: 12.5
title: Segment notes // and MD&A
subtitle: What a company says about each business, and why its numbers moved
bear: chart
voice: Boyd
spoken: shine
---

## Two places to look (hook)

```screen
# Two places where a company __@h0* explains itself__
buckets h=250
- @a ![business-in-parts] The segment note
  - @a1 The numbers, __@a1b one business at a time__
- @b ![owner-writes-the-story] MD&A
  - @b1 Management says __@b1b why they moved__
--- @pz
# Where did __@pz0* $2,500,000__ go?
stack max=8500000 Panda Industries: what its businesses earned
- @p1 green 8500000 $8,500,000
stack max=8500000 Panda Industries: income before taxes
- @p2 green 6000000 $6,000,000
- @p3 (hatch) 2500000 $2,500,000 ;; Missing
```

When a public company reports its numbers, there are two places where it has to [h0] explain itself. [a] One is the segment note, [a1] which shows the numbers [a1b] one business at a time. [b] The other is management's discussion and analysis, or MD&A. [b1] That's where the people who run the company [b1b] say why the numbers moved. [pz] Take Panda Industries. [p1] Its businesses earned $8,500,000 this year. [p2] But the income statement shows only $6,000,000 before taxes. [p3] So where did [pz0] $2,500,000 go? The segment note has to tell you. [title] In this video, we'll see [boss] whose numbers go in the note, [cloud] take one business apart, and [tie] find that missing money. Then we'll look for [cust] the big customers. After that, we'll turn to MD&A, and see [why] why sales grew, [cash] what Panda has to pay for, and [guess] which numbers are guesses. And we'll finish with [tag] the tags behind them.

## Whose numbers are they? (boss)

```screen
# Panda Industries has __@c0 two big businesses__
buckets h=240
- @c1 ![servers] Cloud
  - @c1b Rents out computer power
  - @c1c ((@c1d $20,000,000)) of revenue
- @c2 ![laptops] Laptops
  - @c2b Makes and sells them
  - @c2c ((@c2d $25,000,000)) of revenue
small @c3 Smaller businesses bring in __@c3b $5,000,000__ more
--- @cd
# The note shows __@cd0* what the boss sees__
[left 38]
image boss 1:1 w=480
[right]
list plain
- @cd1 The chief operating decision maker, or CODM
- @cd2 Decides __@cd2b which business gets the money__
- @cd3 Gets a report on each one, every month
- @cd4 The note uses __@cd4b* the numbers in that report__
--- @fi
# Even when they __@fi0* don't follow GAAP__
table Cloud's spare parts | Amount
- @fi1 In the CODM's report, by FIFO | ((@fi1b $900,000))
- @fi2 On the balance sheet, by LIFO | ((@fi2b=black 700,000))
text @fi3 The segment note says __@fi3b* $900,000__, and explains the gap
```

Panda Industries has [c0] two big businesses. [c1] One is called Cloud. [c1b] It rents out computer power, [c1c] and it has [c1d] $20,000,000 of revenue. [c2] The other one [c2b] makes laptops, [c2c] with [c2d] $25,000,000 of revenue. [c3] And a few small ones bring in [c3b] $5,000,000 more. Each one is a segment. Now, whose numbers go in the note? [cd] Not the accountants', but [cd0] the boss's. [cd1] The rules call that person the chief operating decision maker, or {CODM|C O D M}. [cd2] That's whoever decides [cd2b] which business gets the money. At Panda, it's the CEO. [cd3] Every month, the CEO gets a report on each business, [cd4] and the note uses [cd4b] the numbers in that report, [fi] even when they [fi0] don't follow GAAP. Here's an example. Cloud keeps spare parts. [fi1] The CEO's report counts them by FIFO, at [fi1b] $900,000. [fi2] The balance sheet uses LIFO, and says [fi2b] $700,000. [fi3] So the segment note says [fi3b] $900,000, and it explains the difference.

## Take one business apart (cloud)

```screen
# Cloud's part of __@s0 the note__
statement Panda Industries ;; Cloud segment | Year 2
- @s1 __@s1+0.3 Revenue__ | $20,000,000
- @s2 __@s2+0.3 Employees' pay__ | (8,000,000)
- @s3 __@s3+0.3 Servers and power__ | (5,000,000)
- @s5 __@s5+0.3* Other segment items__ | (2,000,000)
- (double) @s4 __@s4+0.3 Segment profit__ | $5,000,000
--- @sg
# When does an expense get __@sg0 its own line__?
stairs
- @g1 Does the CODM see it regularly? | No > Other segment items
- @g2 Is it part of segment profit? | No > Not in this table
- @g3 Is it significant? | No > Other segment items
- @g4 (end) Its own line
--- @ot
# The rest is __@ot0* whatever is left__
bridge h=420 $
- @o1 (start) Revenue | 20000000
- @o2 Pay and servers | -13000000
- @o3 Profit | -5000000
- @o4 (total) Other items | 2000000
text @o5 The note says what is in it: __@o5b rent, travel, and insurance__
--- @ru
# Three things people __@ru0 get wrong__
cards h=230
- @r1 ![calendar] Every quarter ;; __@r1b* Not only once a year__
- @r2 ![servers] Only one business? ;; __@r2b* The same rules apply__
- @r3 ![scale] Two kinds of profit? ;; __@r3b* One is closest to GAAP__
```

Let's take Cloud apart. Here's its part of [s0] the note. [s1] It starts with $20,000,000 of revenue. [s2] Cloud paid its employees $8,000,000, [s3] and it spent $5,000,000 on servers and power. [s4] At the bottom, there's a profit of $5,000,000. [s5] And in between, $2,000,000 of other segment items. So why does pay get its own line, and rent doesn't? [sg] An expense gets [sg0] its own line if you can say yes three times. [g1] Does the {CODM|C O D M} see it regularly? At Panda, rent isn't in the monthly report, so it stops here. [g2] Is it part of the segment's profit? [g3] And is it significant, so that an investor would want to know? [g4] If so, show it. The rules call it a significant segment expense. [ot] Everything else is [ot0] whatever's left, and you find it by subtracting. [o1] Start with revenue of $20,000,000. [o2] Take off the $13,000,000 that you showed, [o3] and the $5,000,000 of profit. [o4] That leaves $2,000,000. [o5] And Panda can't just leave it at that. It says what's in there, like [o5b] rent, travel, and insurance. [ru] Now, three things that people [ru0] get wrong. [r1] These expenses are in the quarterly reports, [r1b] and not only once a year. [r2] A public company with only one business [r2b] follows the same rules. [r3] And if the boss looks at two kinds of profit, the company may show both, but [r3b] one of them has to be the closest to GAAP.

## Find the missing money (tie)

```screen
# Add up __@w0 what each one earned__
stack max=5000000 Cloud
- @w1 green 5000000 $5,000,000
stack max=5000000 Laptops
- @w2 green 3000000 $3,000,000
stack max=5000000 __@w4 All other__
- @w3 gray 500000 $500,000
--- @br
# Now __@t0* get back to the total__
bridge h=440 $
- @t1 (start) Cloud and // Laptops | 8000000
- @t2 All other | +500000
- @t3 Head office | -1500000
- @t4 Interest | -1000000
- @t5 (total) Before taxes | 6000000
--- @ho
# The head office __@ho0 is in nobody's report__
[left 40]
image head-office-not-included 1:1 w=500
[right]
list plain
- @ho1 The CODM's report on Cloud leaves it out
- @ho2 So __@ho2b* Cloud's profit__ leaves it out, too
- @ho3 If the report included a share, // __@ho3b the note would, too__
--- @al
# What has to __@al0 tie to the statements__?
table Total of the segments | Goes back to
- @al1 Revenue | @al1b Revenue
- @al2 Profit | @al2b Income before taxes
- @al3 Assets | @al3b Total assets
text @al4 And each big difference is __@al4b* named and explained__
```

Now for that missing money. First, add up [w0] what each business earned. [w1] Cloud earned $5,000,000, [w2] and Laptops earned $3,000,000. [w3] The small ones earned $500,000. They go together on one line, called [w4] all other. [br] Now the note has to [t0] get back to the income statement. That's called a reconciliation. [t1] Start with $8,000,000 for the two big ones, [t2] and add the small ones. [t3] Then somebody has to pay for the head office, and that's $1,500,000. [t4] Panda also paid $1,000,000 of interest. [t5] And that's how you get to $6,000,000. So nothing was lost. [ho] The head office just [ho0] isn't in anybody's report. [ho1] The boss looks at Cloud without it, [ho2] so [ho2b] Cloud's profit leaves it out, too. [ho3] If the boss's report gave Cloud a share of that cost, [ho3b] the note would do the same. [al] It isn't only profit that has to [al0] tie. [al1] The segments' revenue goes back to [al1b] the company's revenue, [al2] their profit to [al2b] its income before taxes, [al3] and their assets to [al3b] its total assets. [al4] And each big difference is [al4b] named and explained.

## Who are the big customers? (cust)

```screen
# One customer for __@k0* 10% of revenue__?
[left 40]
image promise-to-customers 1:1 w=480
[right]
list plain
- @k1 All of Panda Industries sold $50,000,000
- @k2 So the line is ((@k2b $5,000,000))
- @k3 Reach it, and __@k3b* the note has to say so__
--- @cu
# Who is __@cu0 over the line__?
svg h=520
<path d="M60 200H1500" stroke="var(--green)" stroke-width="3" stroke-dasharray="12 10" fill="none" data-at="l0" />
<text x="60" y="180" fill="var(--green)" font-weight="500" data-at="l0">$5,000,000</text>
<g data-at="x1"><column x="290" y="277" width="200" height="163" class="gray" /><text x="390" y="330" text-anchor="middle">$3,400,000</text><text x="390" y="490" text-anchor="middle" font-weight="500">Sun Bear Co.</text></g>
<g data-at="x2"><column x="590" y="334" width="200" height="106" class="gray" /><text x="690" y="387" text-anchor="middle">$2,200,000</text><text x="690" y="490" text-anchor="middle" font-weight="500">Moon Bear Co.</text></g>
<g data-at="x3"><column x="910" y="128" width="200" height="312" class="green" /><text x="1010" y="110" text-anchor="middle" ring="x3b">$6,500,000</text><text x="1010" y="490" text-anchor="middle" font-weight="500">U.S. government</text></g>
<g data-at="x4"><column x="1230" y="214" width="200" height="226" class="gray" /><text x="1330" y="267" text-anchor="middle">$4,700,000</text><text x="1330" y="490" text-anchor="middle" font-weight="500">One state</text></g>
--- @ow
# Two names, but __@ow0* one owner__
[left 42]
image company-behind-company 1:1 w=520
[right]
table What they bought | Year 2
- @ow1 Sun Bear Co. | $3,400,000
- @ow2 Moon Bear Co. | 2,200,000
- (total) @ow3 One customer | ((@ow3+0.3 $5,600,000))
--- @go
# Every government __@go0 counts as one__
buckets h=230
- @go1 ![government] The U.S. government
  - @go1b All of its offices, __@go1c* together__
- @go2 ![statehouse] A state
  - @go2b Another customer, __@go2c* on its own__
--- @di
# What does the note __@di0 say about them__?
[left 38]
image notes 1:1 w=460
[right]
list ticks
- (v@d1) __@d1b How much__ each one bought
- (v@d2) __@d2b Which segment__ sold it
- (x@d3) __@d3b=yellow* The customer's name__
--- @ew
# The whole company also __@ew0 splits its revenue__
cards h=230
- @ew1 ![laptops] By product ;; __@ew1b What was sold__
- @ew2 ![branch-abroad] By country ;; __@ew2b Where it was sold__
- @ew3 ![data-center] Long-lived assets ;; __@ew3b Where they are__
```

The note answers another question, too. Does Panda depend on [k0] one big customer? [k1] The whole company sold $50,000,000, [k2] so 10% is [k2b] $5,000,000. [k3] If one customer reaches that, [k3b] the note has to say so. [cu] So who's [cu0] [l0] over the line? [x1] Sun Bear bought $3,400,000. That's under. [x2] Moon Bear bought $2,200,000. Under. [x3] The U.S. government bought [x3b] $6,500,000, so it's over. [x4] And one state bought $4,700,000. That's close, but it's under. So is it only one? [ow] Look again at Sun Bear and Moon Bear. They have [ow0] one owner. When you know that two companies are controlled by the same parent, they're one customer. [ow1] So take the $3,400,000, [ow2] add the $2,200,000, [ow3] and it's $5,600,000. That's over the line. [go] And what about governments? [go0] Each one counts as one. [go1] A dozen offices of the U.S. government [go1b] are added [go1c] together. [go2] But a state is [go2b] a different customer, [go2c] on its own. So Panda has two major customers. [di] What does the note [di0] say about them? [d1] It says [d1b] how much each one bought, [d2] and [d2b] which segment sold it. [d3] But it doesn't have to give [d3b] the name. [ew] The note also [ew0] splits up the whole company's revenue: [ew1] by product, [ew1b] to show what was sold, [ew2] and by country, [ew2b] to show where. [ew3] And it says [ew3b] where the long-lived assets are, like data centers.

## Why did sales grow? (why)

```screen
# MD&A is __@m0 management's own words__
[left 38]
image review-talk 1:1 w=500
[right]
list plain
- @m1 Required by the SEC, in Regulation S-K
- @m2 It is __@m2b=yellow not part of the statements__
- @m3 So __@m3b* the auditor's opinion__ doesn't cover it
--- @gr
# Cloud grew by __@gr0 $5,000,000__. Why?
table Cloud | Year 1 | Year 2
- @gr1 Customers | @gr1a 15,000 | @gr1b 16,000
- @gr2 Price for a year | @gr2a $1,000 | @gr2b $1,250
- (total) @gr3 Revenue | @gr3a $15,000,000 | @gr3b $20,000,000
--- @pv
# Most of it is __@pv0* a higher price__
stack max=5000000 How Cloud's revenue grew by $5,000,000
- @v1 gray 1000000 $1,000,000 ;; More customers
- @v2 green 4000000 $4,000,000 ;; A higher price
eq @w1 1,000 new customers | @w2 × $1,000 | @w3 = ((@w3+0.3 $1,000,000))
eq @w4 16,000 customers | @w5 × $250 more | @w6 = ((@w6+0.3 $4,000,000))
--- @tr
# And what does management __@tr0 already know__?
[left 40]
image rival-new-product 1:1 w=500
[right]
list plain
- @tr1 A rival starts to sell for __@tr1b $900__
- @tr2 Sales haven't dropped yet
- @tr3 But it is __@tr3b reasonably likely__
- @tr4 So MD&A says it __@tr4b* now__
```

So that's the note. Now let's turn to MD&A, which is [m0] management's own words. [m1] The SEC requires it, in Regulation S-K. [m2] It's [m2b] not part of the financial statements, [m3] so [m3b] the auditor's opinion doesn't cover it. And its main job is to say why. [gr] Cloud's revenue grew by [gr0] $5,000,000. But where did that come from? [gr1] Last year, Cloud had [gr1a] 15,000 customers. Now it has [gr1b] 16,000. [gr2] And the price went from [gr2a] $1,000 a year to [gr2b] $1,250. [gr3] So revenue went from [gr3a] $15,000,000 to [gr3b] $20,000,000. [pv] How much of that is new customers, and how much is price? [w1] Take the 1,000 new customers, [w2] at the old price of $1,000. [w3] [v1] That's $1,000,000. [w4] Then take all 16,000, [w5] who each pay $250 more. [w6] [v2] That's $4,000,000. So most of the growth is [pv0] a higher price. MD&A has to say so. [tr] It also has to say what management [tr0] already knows. [tr1] Let's say that a rival has just started to sell the same thing for [tr1b] $900. [tr2] Cloud's sales haven't dropped yet. [tr3] But it's [tr3b] reasonably likely that they will, [tr4] so MD&A says it [tr4b] now.

## What does it have to pay for? (cash)

```screen
# What does Panda Industries __@q0 need cash for__?
timeline 0..3 pad=120
- @q1 span green 0..1 __@q1b Next 12 months__
- @q2 span gray 1..3 __@q2b After that__
- @q3 0.5 ^ w=460 New laptops to sell ;; __@q3b $4,000,000__
- @q4 2 ^ w=460 A new data center ;; __@q4b $12,000,000__
--- @q5
# Where will __@q5d* the money come from__?
buckets h=230
- @q5b ![register] From its own sales
  - __@q5b+0.6 Is that enough?__
- @q5c ![bank] From a bank
  - __@q5c+0.4 Will one lend it?__
--- @ob
# A promise that isn't on __@ob0=yellow the balance sheet__
[left 40]
image guarantee-from-outside 1:1 w=500
[right]
list plain
- @ob1 A supplier of Panda Industries borrows ((@ob1b $3,000,000))
- @ob2 Panda Industries promises to pay // __@ob2b if the supplier can't__
- @ob3 It goes __@ob3b* in the talk about cash__
--- @ol
# Two things that are __@ol0=yellow* gone__
[left 38]
image eraser 1:1 w=440
[right]
list plain
- (x@ol1) A section just for __@ol1b off-balance-sheet promises__
- (x@ol2) A table of __@ol2b everything owed by contract__
- @ol3 The facts still matter. __@ol3b* The boxes are gone__
```

The next part of MD&A is about cash, and what Panda [q0] needs it for. [q1] Management looks at [q1b] the next 12 months, [q2] and then at everything [q2b] after that. [q3] Soon, Panda needs [q3b] $4,000,000 to build more laptops. [q4] Later, it'll need [q4b] $12,000,000 for a new data center. [q5] So MD&A has to say where [q5d] that money will come from. Will [q5b] Panda's sales bring in enough, or will it have to [q5c] borrow? [ob] It also covers a promise that isn't on [ob0] the balance sheet. [ob1] Say one of Panda's suppliers borrows [ob1b] $3,000,000 from a bank. [ob2] And Panda promises the bank that it'll pay [ob2b] if the supplier can't. [ob3] So it goes right here, [ob3b] in the talk about cash. [ol] If you study from an old book, watch out, because two things are [ol0] gone. [ol1] There used to be a separate section for [ol1b] promises that are off the balance sheet. [ol2] And there used to be a table of [ol2b] everything that a company owed by contract. The SEC dropped them both. [ol3] The facts still have to be in MD&A. [ol3b] It's the boxes that are gone.

## Which numbers are guesses? (guess)

```screen
# A laptop breaks. Who __@e0 pays__?
[left 40]
image warranty-fix 1:1 w=480
[right]
list plain
- @e1 Panda Industries fixes it for free
- @e2 So it guesses the cost __@e2b in the year of the sale__
eq @e3 $25,000,000 | @e3b × 2% | @e3c = ((@e3c+0.3 $500,000))
--- @se
# What if the guess __@se0=yellow is wrong__?
stack max=1000000 If repairs cost 2% of sales
- @se1 gray 500000 $500,000
stack max=1000000 If they cost 4%
- @se2 green 1000000 $1,000,000
text @se3 Profit would be __@se3b $500,000 lower__, // and it is only __@se4 $6,000,000__ now
--- @cr
# A __@cr0* critical accounting estimate__
[left 38]
image magnifier 1:1 w=460
[right]
list ticks
- (v@cr1) It is __@cr1b very uncertain__
- (v@cr2) It can __@cr2b change the results__ a lot
- (v@cr3) MD&A says __@cr3b why, and by how much__
```

And the last part of MD&A is about guesses. When a laptop breaks, who [e0] pays? [e1] Panda fixes it for free, for a year. [e2] So [e2b] in the year of the sale, it has to guess what that'll cost. [e3] It sold $25,000,000 of laptops, and it thinks that repairs will cost [e3b] 2% of that, [e3c] so $500,000. [se] But what if that guess [se0] is wrong? [se1] At 2%, the cost is $500,000. [se2] At 4%, it's $1,000,000. [se3] And profit would be [se3b] $500,000 lower. For a company that earned [se4] $6,000,000, that's a lot. [cr] A guess like that is called [cr0] a critical accounting estimate. [cr1] It's [cr1b] very uncertain, [cr2] and it can [cr2b] change the results a lot. [cr3] So MD&A says [cr3b] why it's uncertain, and how much the results would move.

## The tag says which business (tag)

```screen
# A computer sees __@g00 two kinds of Revenues__
table @x0 Inline XBRL tag | The whole company | Cloud
- @x1 Element | @x1a Revenues | @x1b Revenues
- @x2 Amount | @x2a $50,000,000 | @x2b $20,000,000
- @x3 Year | @x3a Year 2 | @x3b Year 2
- @x4 Segment | @x4a (none) | @x4b __@x4c* Cloud__
text @x5 The segment is part of __@x5b* the context__
```

All of these numbers carry tags that a computer can read. [x0] The SEC wants them in Inline XBRL. So how does a computer tell [g00] Cloud's revenue from the whole company's? [x1] The element is the same: [x1a] Revenues, [x1b] and Revenues. [x2] The amounts are different, [x2a] $50,000,000 [x2b] and $20,000,000. [x3] The year is the same, [x3a] [x3b] Year 2. [x4] But one of the tags has something extra. [x4a] The company's tag has no segment, [x4b] and the other one says [x4c] Cloud. [x5] That's part of [x5b] the context, along with the company's name and the dates.

## What goes where? (recap)

```screen
# What goes __@z0 where__?
recap
- @z1 :user-check: The note's numbers | @z1b __@z1c* What the CODM sees__
- @z2 :list: Other segment items | @z2b __@z2c* Whatever is left, and what it is__
- @z3 :equal: Head office and interest | @z3b __@z3c* In the reconciliation__
- @z4 :users: A customer with 10% | @z4b __@z4c* Amount and segment, no name__
- @z5 :message-square: Why sales grew | @z5b __@z5c* MD&A: price or customers__
- @z6 :help-circle: A very uncertain number | @z6b __@z6c* MD&A: a critical estimate__
```

So let's sort out what goes [z0] where. [z1] The numbers in the segment note are [z1b] [z1c] the ones that the {CODM|C O D M} sees. [z2] Other segment items are [z2b] [z2c] whatever's left, and the note says what that is. [z3] The head office and the interest are [z3b] [z3c] in the reconciliation. [z4] For a customer with 10% of the revenue, give [z4b] [z4c] the amount and the segment, and not the name. [z5] Why sales grew is for [z5b] [z5c] MD&A, [z6] and so is [z6b] [z6c] a number that's a very uncertain guess.

## Where to go next (outro)

[links] So when a company tells you that its businesses earned $8,500,000, look for the reconciliation. And when sales grow, ask if it was the price. [next] In the next video, we'll go back to a pension plan, and read its own statements, from what it has to what it still owes to the people who retire. [date] Have something to write on.
