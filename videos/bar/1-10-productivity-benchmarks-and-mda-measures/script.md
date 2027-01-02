---
number: 1.10
title: Productivity, benchmarks, // and the measures in MD&A
subtitle: How to tell if a company is really getting better
bear: calculator
voice: Brendon
spoken: shine
---

## A faster machine (hook)

```screen
# Is a company __@ti1 really getting better__?
[left 38]
image height-chart-rivals 1:1 w=420
[right]
big @p1 __@p1b* Productivity__: what you get out // for what you put in
list plain
- @p2 Compare a company __@p2b with itself__
- @p3 Compare it __@p3b with others__
--- @mc
# Grizzly Industries buys __@ti2 a faster machine__
[left 42]
image wood-router-machine 1:1 w=500
[right]
table Grizzly Industries | Before | After
- @m1 Parts per hour of work | @m1 __@m1b 2.0__ | @m2 __@m2b 2.5__
text @m3 Each worker makes __@m3b* 25% more__
text @m4 The whole factory got __@m4b=yellow* 7% better__
```

Every company says that it's getting better. But [ti1] how would you know? One way to check is productivity. [p1] That means [p1b] what you get out, for what you put in. [p2] You can use it to compare a company [p2b] with itself, from one year to the next. [p3] And you can compare it [p3b] with others. [mc] Here's Grizzly Industries. It cuts wooden parts, and it just bought [ti2] a faster machine. [m1] Before that, one hour of work made [m1b] 2 parts. [m2] Now it makes [m2b] 2.5. [m3] So each worker makes [m3b] 25% more. Did the whole factory get 25% better, too? [m4] No. It only got [m4b] 7% better. [title] In this video, we'll see [partial] where the rest of it went. We'll count [tfp] every input, and do it [prices] at the same prices. Then we'll fix two numbers that often go wrong, [weighted] an average, [pace] and a rate for part of a year. We'll pick [bench] who to compare with, and decide [gaps] which problem to fix first. And last, we'll see [mda] what a public company has to say about numbers like these.

## Only one input (partial)

```screen
# Output divided by one input: __@ti1* partial productivity__
table Grizzly Industries | Before | After
- @q1 Parts made | @q1 50,000 | @q1b 50,000
- @q2 Hours of work | @q2 __@q2b 25,000__ | @q2c __@q2d 20,000__
- @q3 (total) Parts per hour | @q3b ((@q3c=black 2.0)) | @q3d ((@q3e 2.5))
text @q4 Here, the one input is __@q4b labor__
--- @cat
# What did the machine __@ti2=yellow use more of__?
[left 38]
image sawdust-by-product 1:1 w=440
[right]
list
- (v@s1) @s1 It saved __@s1b 5,000 hours__ of work
- (x@s2) @s2 It wasted __@s2b=yellow* 10,000 pounds__ of wood
text @s3 Parts per hour cannot __@s3b* see the wood__
--- @buy
# It can also fool you __@ti3 when a company buys a part__
[left 38]
image delivery-truck 1:1 w=460
[right]
list plain
- @d1 Panda Industries stops making doors // for its cabinets, and __@d1b buys them__
- @d2 Fewer hours, so parts per hour __@d2b go up__
- @d3 But now it __@d3b=yellow* pays a supplier__
```

Let's see how Grizzly got to 25%. [q1] It made 50,000 parts in the quarter before the machine, [q1b] and 50,000 in the quarter after. [q2] The hours of work went from [q2b] 25,000 [q2c] to [q2d] 20,000. [q3] Divide the parts by the hours, [q3b] and you get [q3c] 2 before, [q3d] and [q3e] 2.5 after. This is called [ti1] partial productivity. It's partial, because you only divide by one input, [q4] and here it's [q4b] labor. It's easy to work out, and that's why people like it. [cat] But what about everything else? [s1] The machine did save [s1b] 5,000 hours of work. [s2] But it isn't careful, so it wasted [s2b] 10,000 more pounds of wood. It [ti2] used more of one thing to save another. [s3] And parts per hour can't [s3b] see the wood. [buy] The same thing happens [ti3] when a company buys something that it used to make. [d1] Say that Panda Industries stops making the doors for its cabinets, and [d1b] buys them. [d2] It needs fewer hours, so its parts per hour [d2b] go up. [d3] But now it [d3b] pays a supplier for the doors, and nobody got any faster.

## Every input (tfp)

```screen
# To count every input, __@ti1 put it in dollars__
[left 38]
image scale 1:1 w=440
[right]
list plain
- @t1 You cannot add __@t1b=yellow hours to pounds__
- @t2 You can add __@t2b* what they cost__
- @t3 An hour of work: __@t3b $20__
- @t4 A pound of wood: __@t4b $4__
--- @tab
# The inputs cost less, __@ti2 but not by much__
table Grizzly Industries | Before | After
- @l1 Work, at $20 an hour | @l1 __@l1b $500,000__ | @l2 __@l2b $400,000__
- @w1 Wood, at $4 a pound | @w1 __@w1b 400,000__ | @w2 __@w2b=yellow 440,000__
- @a1 (total) All inputs | @a1 ((@a1b=black $900,000)) | @a2 ((@a2b=black $840,000))
--- @div
# Divide by all of it: __@ti3* total factor productivity__
text @v0 Parts for every __@v0b $1,000 of inputs__
eq @v1 Before: 50,000 ÷ 900 | @v2 = ((@v2b=black 55.6))
eq @v3 After: 50,000 ÷ 840 | @v4 = ((@v4b 59.5))
text @v5 From 55.6 to 59.5 is __@v5b* about 7% more__
--- @two
# One machine, and __@ti4 two answers__
columns h=430 %
- @c1 gray Parts per // hour of work | ((@c1b=black 25%))
- @c2 green Parts per $1,000 // of all inputs | ((@c2b 7%))
text @c3 A full count would have __@c3b=yellow the machine's own cost__, too
```

So let's count all of it. [t1] You can't add [t1b] hours to pounds. [t2] But you can add [t2b] what they cost, [ti1] in dollars. [t3] An hour of work costs Grizzly [t3b] $20, [t4] and a pound of wood costs [t4b] $4. [tab] Work used to cost [l1] [l1b] $500,000 a quarter. [l2] Now it's [l2b] $400,000. [w1] The wood used to cost [w1b] $400,000, [w2] and now it's up to [w2b] $440,000. [a1] So in all, the inputs went from [a1b] $900,000 [a2] to [a2b] $840,000. That's less, [ti2] but not by much. [div] Now divide the output by all of the inputs. That's called [ti3] total factor productivity. [v0] To keep the numbers small, we'll count the parts for every [v0b] $1,000. [v1] Before, 50,000 divided by 900 [v2] was [v2b] 55.6. [v3] After, 50,000 divided by 840 [v4] is [v4b] 59.5. [v5] That's [v5b] about 7% more. [two] So you have [ti4] two answers for one machine. [c1] If you only look at the workers, it's [c1b] 25% better. [c2] If you look at the work and the wood, it's [c2b] 7. [c3] And a full count would have [c3b] the cost of the machine in it, too.

## The same prices (prices)

```screen
# What if __@ti1 prices went up__?
table Grizzly Industries paid | Before | After
- @e1 An hour of work | @e1 __@e1b $18__ | @e2 __@e2b $20__
- @e3 A pound of wood | @e3 __@e3b $3.50__ | @e4 __@e4b $4__
text @e5 For the quarter before, which price __@e5b do you use__?
--- @own
# At its old prices, the factory __@ti2=yellow looks worse__
table Each quarter at its own prices | Before | After
- @f1 All inputs | @f1 __@f1b $800,000__ | @f2 __@f2b $840,000__
- @f3 Parts for every $1,000 | @f3 ((@f3b=black 62.5)) | @f4 ((@f4b=black 59.5))
list
- (x@f5) @f5 It looks 5% worse, because __@f5b=yellow prices went up__
- (v@f6) @f6 Use __@f6b* the latest prices__ for both
```

There's one thing that you have to be careful with. [e1] In the quarter before, Grizzly paid its workers [e1b] $18 an hour, [e2] and now it pays [e2b] 20. [e3] Wood was [e3b] $3.50, [e4] and now it's [e4b] $4. So [ti1] prices went up. [e5] When you work out the quarter before, which price [e5b] do you use? [own] Let's try the old ones. [f1] The inputs cost only [f1b] $800,000 then, [f2] and [f2b] $840,000 now. [f3] So it goes from [f3b] 62.5 parts for every $1,000 [f4] to [f4b] 59.5. Now the factory [ti2] looks worse! [f5] But it isn't. It looks worse because [f5b] prices went up, and that says nothing about how well anybody works. [f6] So use [f6b] the latest prices for both. That way, the only thing that can change is how much you used.

## Whose average is it? (weighted)

```screen
# How long does __@ti1 a customer wait__?
[left 38]
image alarm-watch 1:1 w=460
[right]
table Sloth Security | Requests | Hours each
- @r1 East | @r1 3,000 | @r1b __@r1c 2__
- @r2 Central | @r2 1,500 | @r2b __@r2c 4__
- @r3 West | @r3 500 | @r3b __@r3c=yellow 9__
--- @avg
# You cannot average __@ti2=yellow the three averages__
[left 38]
image seesaw 1:1 w=440
[right]
eq @g1 (2 + 4 + 9) ÷ 3 | @g1b = ((@g1c=yellow 5))
text @g2 The West would count // __@g2b=yellow* as much as the East__
--- @hrs
# Give each region __@ti3* as much weight as its requests__
table Sloth Security | Requests | Hours for each | All hours
- East | 3,000 | 2 | @h1 __@h1b 6,000__
- Central | 1,500 | 4 | @h2 __@h2b 6,000__
- West | 500 | 9 | @h3 __@h3b 4,500__
- (total) All three | @h5 ((@h5b=black 5,000)) | | @h4 ((@h4b=black 16,500))
eq @g3 16,500 ÷ 5,000 | @g4 = ((@g4b 3.3)) hours
text @g5 But the average hides __@g5b=yellow* the 9 hours in the West__
```

Next, two numbers that often go wrong. The first is an average. Customers send requests to Sloth Security, and it wants to know [ti1] how long they wait for an answer. [r1] The East got 3,000 requests, [r1b] and it took [r1c] 2 hours on average to answer. [r2] Central got 1,500, [r2b] and took [r2c] 4. [r3] The West got only 500, [r3b] and took [r3c] 9. So what's the average for the whole company? [avg] You can't just average [ti2] the three averages. [g1] Add 2, 4, and 9, and divide by 3, [g1b] and you get [g1c] 5. [g2] But then the West counts [g2b] as much as the East, and the East had six times as many requests. [hrs] So give each region [ti3] as much weight as its requests. [h1] In the East, 3,000 requests at 2 hours is [h1b] 6,000 hours. [h2] In Central, it's [h2b] 6,000 again. [h3] In the West, [h3b] 4,500. [h4] That's [h4b] 16,500 hours in all, [h5] for [h5b] 5,000 requests. [g3] Divide, [g4] and the average is [g4b] 3.3 hours. [g5] Just remember what an average can hide. In the West, people still wait for [g5b] 9.

## Part of a year (pace)

```screen
# Cub Entertainment: __@ti1 16 people left__ in 3 months
[left 36]
image leaving 1:1 w=420
[right]
table Employee turnover | One quarter
- @u1 Staff at the start | @u1 190
- @u2 Staff at the end | @u2 210
- @u3 (total) The average | @u3 ((@u3b=black 200))
eq @u4 16 ÷ 200 | @u5 = ((@u5b 8%))
--- @yr
# The limit is 16%. __@ti2 Is 8% good__?
columns h=430 %
- @y1 gray One quarter | ((@y1b=black 8%))
- @y2 gray The limit // for a year | ((@y2b=black 16%))
- @y3 green Four quarters // like this one | ((@y3b 32%))
text @y4 Compare __@y4b* a year with a year__
```

The second number is a rate for part of a year. In the first 3 months, [ti1] 16 people left Cub Entertainment. [u1] It had 190 employees at the start, [u2] and 210 at the end, [u3] so the average is [u3b] 200. [u4] Divide the 16 who left by the average, [u5] and employee turnover is [u5b] 8%. [yr] Cub wants it to stay under 16%. So [ti2] is that good? [y1] It looks like half of the limit. [y1b] But this 8 is for one quarter, [y2] and [y2b] the 16 is for a year. [y3] If the other three quarters are like this one, it'll be [y3b] 32% by December. That's twice the limit. [y4] So always compare [y4b] a year with a year.

## Who do you compare with? (bench)

```screen
# There are __@ti1 three kinds of benchmarking__
cards h=230
- @b1 ![three-storefronts] Internal ;; @b1b Your own regions, // or __@b1c your own past__
- @b2 ![height-chart-rivals] External ;; @b2b Your rivals, // or __@b2c your industry__
- @b3 ![hotel-check] Functional ;; @b3b The best at one job, // __@b3c* in any business__
text @b4 Bear Co. could learn to answer the phone // __@b4b* from a hotel__
--- @six
# A comparison has __@ti2 six steps__
list numbers
- @x1 Pick the measures
- @x2 Collect the data
- @x3 __@x3b* Make it fair to compare__
- @x4 Find the gaps
- @x5 Plan what to do
- @x6 Watch the progress
--- @fair
# Make it fair: __@ti3 one owns its stores, and one rents__
table The same stores | Bear Co. owns | Polar Inc. rents
- @n1 EBITDA | @n1 __@n1b $500,000__ | @n2 __@n2b=yellow $380,000__
- @n3 Operating lease cost | @n3 0 | @n3b __@n3c +120,000__
- @n4 (total) EBITDAR | @n4 ((@n4b $500,000)) | @n4c ((@n4d $500,000))
```

Now let's compare with somebody else. That's called benchmarking, and there are [ti1] three kinds. [b1] Internal is inside the company. [b1b] Sloth compared its own regions, and you can also compare with [b1c] your own past. [b2] External is [b2b] with your rivals, or with [b2c] the middle of your industry. [b3] And functional is the unusual one. [b3b] You look at one job, and find whoever does it best [b3c] in any business. [b4] So Bear Co., which sells headphones, could learn how to answer the phone [b4b] from a hotel. [six] However you do it, there are [ti2] six steps. [x1] Pick the measures, [x2] and collect the data. [x3] Then [x3b] make it fair to compare. [x4] Find the gaps, [x5] plan what to do about them, [x6] and watch if it works. [fair] Step three is where the mistakes are. Say that Bear and Polar have the same kind of stores, but [ti3] Bear owns them, and Polar rents. [n1] Bear's EBITDA is [n1b] $500,000, [n2] and Polar's is only [n2b] 380,000. But EBITDA takes off the rent, and it leaves out the cost of owning. [n3] So [n3b] add Polar's operating lease cost [n3c] back, $120,000. That's called EBITDAR. [n4] And now [n4b] they're [n4c] [n4d] the same.

## Which problem comes first? (gaps)

```screen
# Bear Co. is behind __@ti1=yellow on all four__
table Measure | Bear Co. | Industry
- @k1 EBITDA margin | @k1 __@k1b 19.5%__ | @k1 22%
- @k2 Customers who stay | @k2 __@k2b 88%__ | @k2 91%
- @k3 Defect rate | @k3 __@k3b 2.1%__ | @k3 1.4%
- @k4 Employee turnover | @k4 __@k4b 14%__ | @k4 10%
--- @cha
# They may all __@ti2 come from one problem__
cards h=220
- @o1 ![leaving] People leave ;; __@o1b* Fix this first__
- @o2 ![rookie-crew] New people ;; __@o2b More mistakes__
- @o3 ![demanding-customer] Customers ;; __@o3b Some do not stay__
- @o4 ![trend] The margin ;; __@o4b It gets smaller__
```

Once it's fair, look at the gaps. Here's Bear Co., next to the middle of its industry. [k1] Its EBITDA margin is [k1b] 19.5%, and the others have 22. [k2] Fewer of its customers [k2b] stay. [k3] It has [k3b] more defects. [k4] And more of its employees [k4b] leave. So Bear is behind [ti1] on all four. Which one would you fix first? [cha] Ask if they could [ti2] come from one problem. [o1] When people leave, [o2] you hire new ones, and new people [o2b] make more mistakes. [o3] Then customers get products that don't work, and [o3b] some of them don't come back. [o4] So there's less profit, and [o4b] the margin gets smaller. That's why Bear should start [o1b] with the people who leave. The other three may get better on their own.

## When you tell investors (mda)

```screen
# Companies report these numbers __@ti1 in MD&A__
[left 38]
image report 1:1 w=420
[right]
list plain
- @i1 __@i1b* MD&A__: managers explain their own results
- @i2 __@i2b* KPI__: key performance indicator, // a number they use to run the business
--- @thr
# The SEC expects __@ti2 three things__ with each KPI
list numbers
- @j1 __@j1b* Define it__, and how you work it out
- @j2 Say why it is __@j2b* useful to investors__
- @j3 Say how __@j3b* you use it yourself__
--- @sss
# Polar Inc.: sales are up 20%. __@ti3 What about the same stores__?
stack max=12 Last year
- @z1 gray 10 __@z1b $10.0 million__
stack max=12 This year: $12.0 million
- @z2 gray 10.5 __@z2b* $10.5 million__ ;; Stores that were open both years
- @z3 green 1.5 __@z3b $1.5 million__ ;; New ones
text @z4 Same-store sales are up __@z4b* only 5%__
--- @chg
# What if Polar Inc. __@ti4=yellow changes the rule__?
table A store counts when it was open | Growth
- @y1a For all of both years | ((@y1c=black 5%))
- @y2a For 12 months | ((@y2c=black 8%))
text @y5 Say __@y5b* what changed, why, and by how much__
text @y6 Work out last year __@y6b* the new way__, too
--- @rul
# Two kinds of measures, __@ti5 and two sets of rules__
buckets h=200
- @aa ![same-store-shop] KPIs
  - @ab Same-store sales, // customers who stay
  - @ac Define and explain
- @ba ![calculator-tape] Non-GAAP measures
  - @bb EBITDA, free cash flow
  - @bc Show GAAP, too, // and __@bd* reconcile__
```

Public companies talk about these numbers, too. You'll often find them [ti1] in the MD&A. [i1] That's management's discussion and analysis, [i1b] where managers explain their own results. [i2] And the numbers are called KPIs, [i2b] key performance indicators. They're what managers look at to run the business. [thr] When a company puts one in there, the SEC expects to see [ti2] three things with it. [j1] [j1b] Define it, and say how you work it out. [j2] Say why it's [j2b] useful to investors. [j3] And say how [j3b] you use it yourself. [sss] Here's why that matters. Polar's sales went from [z1] [z1b] $10 million to 12. But [z3] [z3b] $1.5 million of that came from new stores. [z2] So what about [ti3] the same stores as last year? They sold [z2b] $10.5 million. [z4] That's up [z4b] only 5%. [chg] Now suppose that Polar [ti4] changes the rule. [y1a] A store used to count only if it was open for all of both years, and growth was [y1c] 5%. [y2a] Now it counts after 12 months, and growth is [y2c] 8. Did Polar sell more? No. It only counted more stores. [y5] So it should tell investors [y5b] what changed, why, and by how much. [y6] If it's a big change, it may have to work out last year [y6b] the new way, too. [rul] And don't mix up [ti5] the two sets of rules. [aa] These are KPIs. [ab] They don't come from changing a GAAP number, [ac] so you define them and explain them. [ba] But EBITDA is [bb] a non-GAAP measure, and so is free cash flow. [bc] For those, you have to show the GAAP number, too, [bd] and reconcile the two.

## Before you say it got better (recap)

```screen
# Before you say it got better
recap
- @r1 :gauge: Partial productivity | @r1b Output ÷ __@r1c=yellow* only one input__
- @r2 :layers: Total factor productivity | @r2b Output ÷ __@r2c* every input, same prices__
- @r3 :scale: An average | @r3b Weight it by __@r3c* what you count__
- @r4 :calendar: Part of a year | @r4b Compare __@r4c* a year with a year__
- @r5 :compass: Benchmarking | @r5b Make it fair, and __@r5c* find the first problem__
- @r6 :file-text: A KPI in MD&A | @r6b Define it, and __@r6c* explain any change__
```

So before you say that something got better, check these. [r1] Partial productivity [r1b] only looks at [r1c] one input. [r2] Total factor productivity [r2b] looks at [r2c] all of them, at the same prices. [r3] For an average, [r3b] give each group as much weight as [r3c] what you count, like the number of requests. [r4] With part of a year, [r4b] compare [r4c] a year with a year. [r5] When you look at somebody else, [r5b] make it fair, and then [r5c] find the problem that comes first. [r6] And if you report a KPI, [r6b] define it, and [r6c] explain any change.

## Where to go next (outro)

[links] A number only tells you that something got better if you measured it the same way both times. [next] In the next video, we'll look at a cost that does something strange. Polar runs its freezers for three times as many hours, but the electric bill doesn't go up by three times. We'll find out why. [date] Check what's under the line.
