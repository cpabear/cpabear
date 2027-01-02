---
number: 1.9
title: Read a dashboard // without being fooled
subtitle: A chart can be right and still give you the wrong idea
bear: chart
voice: Tegan
spoken: shine
---

## The same numbers, twice (hook)

```screen
# A dashboard is __@ti1 a screen full of charts__
[left 40]
image dashboard-inspector 1:1 w=480
[right]
big @h1 It can help you __@h1b see something in a second__
big @h2 It can __@h2b=yellow* fool you__ in a second, too
--- @cl
# Did Bear Co.'s deliveries __@ti2=yellow fall off a cliff__?
cap Deliveries __@ot on time__
svg h=520
<column data-at="a1" x="140" y="54" width="260" height="390" class="gray" /><text data-at="a1" x="270" y="36" text-anchor="middle" font-weight="500" ring="a1=black">99%</text><text data-at="a1" x="270" y="494" text-anchor="middle">Spring</text>
<column data-at="a2" x="560" y="210" width="260" height="234" class="gray" /><text data-at="a2" x="690" y="192" text-anchor="middle" font-weight="500" ring="a2=black">97%</text><text data-at="a2" x="690" y="494" text-anchor="middle">Summer</text>
<column data-at="a3" x="980" y="366" width="260" height="78" class="green" /><text data-at="a3" x="1110" y="348" text-anchor="middle" font-weight="500" ring="a3=black">95%</text><text data-at="a3" x="1110" y="494" text-anchor="middle">Fall</text>
<path d="M80 444H1300" stroke="var(--text)" stroke-width="3" />
--- @fl
# Here are __@ti3 the same three numbers__ again
cap Deliveries on time
svg h=430
<column data-at="b1" x="140" y="54" width="260" height="300" class="gray" /><text data-at="b1" x="270" y="36" text-anchor="middle" font-weight="500">99%</text><text x="270" y="404" text-anchor="middle">Spring</text>
<column data-at="b1+0.2" x="560" y="60" width="260" height="294" class="gray" /><text data-at="b1+0.2" x="690" y="42" text-anchor="middle" font-weight="500">97%</text><text x="690" y="404" text-anchor="middle">Summer</text>
<column data-at="b1+0.4" x="980" y="66" width="260" height="288" class="green" /><text data-at="b1+0.4" x="1110" y="48" text-anchor="middle" font-weight="500">95%</text><text x="1110" y="404" text-anchor="middle">Fall</text>
<path d="M80 354H1300" stroke="var(--text)" stroke-width="3" />
list plain
- @b2 __@b2b Almost nothing__ happened
- @b3 A chart can be right, __@b3b=yellow* and mislead you__
```

A dashboard is [ti1] a screen full of charts about a business. [h1] It can help you [h1b] see something in a second. [h2] It can also [h2b] fool you in a second. [cl] Here's one from Bear Co. It shows [ot] how many of its deliveries were on time. [a1] In the spring, 99%. [a2] In the summer, 97. [a3] In the fall, 95. It looks like they [ti2] fell off a cliff. [fl] Now here are [ti3] the same three numbers again. [b1] Nothing about them has changed, [b2] and now it looks like [b2b] almost nothing happened. [b3] So a chart can be right, and it can still [b3b] give you the wrong idea. [title] In this video, we'll look at [axis] the scale of a chart, [outputs] and at what each kind of chart can tell you. We'll read [trend] a jump in sales, [scatter] two things that move together, [outlier] and one number that doesn't fit. Then we'll check [data missing tests] the data under the chart, because that can fool you, too.

## Look at the scale first (axis)

```screen
# Look at __@ti1* where the scale starts__
svg h=560
<text data-at="s1" x="385" y="540" text-anchor="middle" font-weight="500" hl="s1b=yellow*">Starts at 94%</text>
<g data-at="s1"><column x="100" y="90" width="150" height="390" class="gray" /><column x="310" y="246" width="150" height="234" class="gray" /><column x="520" y="402" width="150" height="78" class="green" /><path d="M60 480H710" stroke="var(--text)" stroke-width="3" /></g>
<text data-at="s1" x="175" y="72" text-anchor="middle">99%</text><text data-at="s1" x="385" y="228" text-anchor="middle">97%</text><text data-at="s1" x="595" y="384" text-anchor="middle">95%</text>
<text data-at="s2" x="1165" y="540" text-anchor="middle" font-weight="500" hl="s2b*">Starts at 0%</text>
<g data-at="s2"><column x="880" y="90" width="150" height="390" class="gray" /><column x="1090" y="98" width="150" height="382" class="gray" /><column x="1300" y="106" width="150" height="374" class="green" /><path d="M840 480H1490" stroke="var(--text)" stroke-width="3" /></g>
<text data-at="s2" x="955" y="72" text-anchor="middle">99%</text><text data-at="s2" x="1165" y="80" text-anchor="middle">97%</text><text data-at="s2" x="1375" y="88" text-anchor="middle">95%</text>
--- @mt
# Then ask __@ti2 if the change matters__
[left 38]
image delivery-truck 1:1 w=460
[right]
table Out of 1,000 deliveries | On time | Late
- @d1 Spring | 990 | @d1 ((@d1b=black 10))
- @d2 Fall | 950 | @d2 ((@d2b 50))
text @d3 That is __@d3b=yellow* five times as many__ late ones
```

So what was different? [ti1] Where the scale starts. [s1] The first chart [s1b] started at 94%, so it only showed the very top of each bar. [s2] The second one [s2b] started at zero. Before you react to a chart, look at the numbers along the side. [mt] Then ask if the change matters. The picture can't tell you that. Out of 1,000 deliveries, [d1] [d1b] 10 were late in the spring. [d2] In the fall, [d2b] 50 were. [d3] That's [d3b] five times as many late ones. So for Bear Co., [ti2] it does matter, and the second chart made it look too small.

## What each output can tell you (outputs)

```screen
# A computer can give you __@ti1 three kinds of output__
cards h=230
- @c1 ![report] Reports ;; __@c1b Lists and comparisons__
- @c2 ![bar-chart] Visualizations ;; __@c2b Charts__
- @c3 ![calculator-tape] Statistical models ;; __@c3b Math to find a pattern__
--- @qa
# Start with __@ti2* the question__, then pick the output
table The question | What to use
- @q1 Who is paying us late? | @q1b __@q1c An aging schedule__
- @q2 Where did we miss the budget? | @q2b __@q2c A variance report__
- @q3 How did sales change? | @q3b __@q3c A trend line__
- @q4 Do two things move together? | @q4b __@q4c A scatter plot__
- @q5 What does one more order cost? | @q5b __@q5c A regression__
- @q6 Does any entry look strange? | @q6b __@q6c Anomaly detection__
--- @jd
# None of them will __@ti3=yellow* make the decision__
[left 38]
image boss 1:1 w=440
[right]
list
- (v@j1) @j1 The output shows __@j1b what happened__
- (x@j2) @j2 It does not know __@j2b why__
text @j3 Analytics __@j3b* supports judgment__. // It does not replace it
```

Analytic tools can give you [ti1] three kinds of output. [c1] There are reports, [c1b] which are lists and comparisons. [c2] There are visualizations, [c2b] which are charts. [c3] And there are statistical models, [c3b] which use math to find a pattern. [qa] The exam may ask which one fits. So start with [ti2] the question. [q1] Who's paying us late? [q1b] That's a report, called [q1c] an aging schedule. [q2] Where did we miss the budget? [q2b] That's another report, [q2c] a variance report. [q3] How did sales change over the year? [q3b] For that, you want a chart, and it's [q3c] a trend line. [q4] Do two things move together? [q4b] Also a chart, [q4c] a scatter plot. [q5] How much does one more order add to the shipping cost? [q5b] That needs a model, called [q5c] a regression. [q6] And does any entry look strange? [q6b] A model can look for that, too. It's called [q6c] anomaly detection. [jd] But none of them will [ti3] make the decision for you. [j1] They show you [j1b] what happened. [j2] They don't know [j2b] why. [j3] The exam puts it this way: analytics [j3b] supports judgment, and it doesn't replace it.

## Why did December jump? (trend)

```screen
# Bear Co.'s sales __@ti1 jumped in December__
chart h=520 x=1..12 y=0..160:40 $ xt="1 Jan, 4 Apr, 7 Jul, 10 Oct, 12 Dec"
- @l1 line green 1,80 2,82 3,85 4,88 5,86 6,90 7,92 8,91 9,94 10,96 11,98 12,148 at=7,130 ;; Sales a month
- @n1 dot dark 11,98 at=10.2,70 ;; $98
- @n2 dot green 12,148 at=11.2,152 ;; $148
small In thousands
--- @why
# One jump can have __@ti2 three explanations__
cards h=230
- @s1 ![gift] The season ;; __@s1b Every December__
- @s2 ![channel-stuffing-crates] Channel stuffing ;; __@s2b=yellow Stores got more // than they needed__
- @s3 ![receipts] A one-time order ;; __@s3b It may not come again__
text @s2c Channel stuffing takes sales __@s2d=yellow* from next year__
--- @ly
# First, look at __@ti3* the year before__
chart h=520 x=1..12 y=0..160:40 $ xt="1 Jan, 4 Apr, 7 Jul, 10 Oct, 12 Dec"
- line green 1,80 2,82 3,85 4,88 5,86 6,90 7,92 8,91 9,94 10,96 11,98 12,148 at=6.5,118 ;; This year
- @l2 line gray 1,72 2,73 3,76 4,78 5,77 6,80 7,82 8,83 9,85 10,87 11,90 12,138 at=5,52 ;; Last year
text @l3 Both times, December was up __@l3b* by about half__
--- @tell
# How can you __@ti4 rule out the other two__?
[left 38]
image january-returns 1:1 w=420
[right]
list numbers
- @k1 Look at __@k1b* January's returns__ ;; Extra goods come back
- @k2 Look at __@k2b* the payment terms__ ;; Extra time to pay is a warning
- @k3 Look for __@k3b* one very large invoice__ ;; That could be a one-time order
```

Let's use one. Bear Co. sells headphones to stores, and this is a trend line of [l1] its sales each month. Look at the end. They went from [n1] $98,000 in November [n2] to $148,000 in [ti1] December. So why did that happen? [why] There are [ti2] three good explanations. [s1] It could be the season. [s1b] People buy headphones as gifts every December, and that's normal. [s2] It could be something called channel stuffing. That's when a company [s2b] pushes extra goods onto its customers before the year ends, so that this year's sales look better. [s2c] The stores didn't need them yet, so those sales are [s2d] borrowed from next year. [s3] Or it could be one big order that [s3b] may not come again. [ly] So how can you tell? First, look at [ti3] the year before. [l2] Last year was smaller, but it did the same thing at the end. [l3] Both times, December was up [l3b] by about half. So this looks like the season. [tell] But it's easy to [ti4] check for the other two. [k1] Look at [k1b] January's returns. If the stores got too much, a lot of it will come back. [k2] Look at [k2b] the payment terms. A store that got four extra months to pay may have been talked into it. [k3] And look for [k3b] one very large invoice.

## Do the ads really work? (scatter)

```screen
# Polar Inc.: more ads, __@ti1 and more sales__
chart h=520 x=0..10 y=0..10:20 xt="1.2 Less advertising, 8.6 More advertising"
- @p1 dot gray 0.8,2.2
- @p1+0.1 dot gray 1.5,3.4
- @p1+0.2 dot gray 2,2.1
- @p1+0.3 dot gray 2.7,4.3
- @p1+0.4 dot gray 3.1,3
- @p1+0.5 dot gray 3.8,4.9
- @p1+0.6 dot gray 4.3,3.9
- @p1+0.7 dot gray 4.8,5.8
- @p1+0.8 dot gray 5.4,4.6
- @p1+0.9 dot gray 5.9,6.6
- @p1+1 dot gray 6.4,5.5
- @p1+1.1 dot gray 7,7.3
- @p1+1.2 dot gray 7.5,6.2
- @p1+1.3 dot gray 8.1,8.3
- @p1+1.4 dot gray 8.8,7.1
- @p1+1.5 dot gray 9.4,8.9
- @p2 line green 0.6,2 9.6,8.7
small Each dot is __@px a month__. Further right, __@py more ads__. Higher up, __@pz more sales__
--- @sup
# What does it prove? __@ti2* Only that they move together__
list
- (v@o1) @o1 The two __@o1b* move together__ ;; This is called correlation
- (x@o2) @o2 Ads __@o2b=yellow cause__ the sales
- (x@o3) @o3 Fewer ads __@o3b=yellow would cut__ the sales
- (x@o4) @o4 More sales __@o4b=yellow cause__ more ads
--- @sum
# Maybe __@ti3* something else__ moves them both
[left 38]
image ice-cream 1:1 w=420
[right]
list plain
- @w1 Polar Inc. sells __@w1b ice cream__
- @w2 In summer, __@w2b people buy more of it__
- @w3 In summer, __@w3b it runs more ads__
--- @rev
# Or maybe __@ti4=yellow it runs the other way__
[left 38]
image megaphone 1:1 w=400
[right]
list plain
- @v1 The ad budget could be // __@v1b* a percent of sales__
- @v2 To find out, try more ads // __@v2b* in one city only__, and compare
```

Next, [p1] a scatter plot. Each dot is [px] one month at Polar Inc. The further right it is, the more Polar spent [py] on ads. The higher it is, [pz] the more it sold. [p2] And the dots go up [ti1] together. So do the ads work? [sup] Be careful. The plot proves [ti2] only one thing. [o1] The two [o1b] move together, and that's called correlation. [o2] It doesn't prove that the ads [o2b] cause the sales. [o3] It doesn't prove that fewer ads [o3b] would mean fewer sales. That's the same claim, turned around. [o4] And it doesn't prove that the sales [o4b] cause the ads. On the exam, all of those go too far. [sum] Why? Because [ti3] something else may move them both. [w1] Polar sells [w1b] ice cream. [w2] In summer, [w2b] people buy more of it. [w3] And summer is also when [w3b] Polar runs more ads. [rev] Or maybe [ti4] it runs the other way. [v1] Polar might set its advertising budget [v1b] as a percent of its sales. Then the sales move the ads. [v2] To find out, Polar could run more ads [v2b] in one city, and not in another, and compare the two.

## One number that does not fit (outlier)

```screen
# One invoice is __@ti1* far away from the rest__
chart h=520 x=0..21 y=0..500000:100000 $
- @i1 dot gray 1,4800
- @i1 dot gray 2,5200
- @i1 dot gray 3,4500
- @i1 dot gray 4,6000
- @i1 dot gray 5,4200
- @i1 dot gray 6,5500
- @i1 dot gray 7,4700
- @i1 dot gray 8,5100
- @i1 dot gray 9,3900
- @i1 dot gray 10,5600
- @i1 dot gray 11,4400
- @i1 dot gray 12,4900
- @i2 dot green 13,480000 at=15.2,480000 ;; $480,000
- @i1 dot gray 14,5300
- @i1 dot gray 15,4600
- @i1 dot gray 16,5000
- @i1 dot gray 17,4300
- @i1 dot gray 18,5800
- @i1 dot gray 19,4900
- @i1 dot gray 20,4700
small Each dot is an invoice
--- @av
# It can __@ti2=yellow pull the average__ with it
table 100 invoices | The average
- @g1 100 at $4,800 | @g1b __@g1c $4,800__
- @g2 99 at $4,800, and one at $480,000 | @g2b ((@g2c=black $9,552))
--- @wh
# Do not delete it. __@ti3* Find out what it is__
buckets h=230
- @m1 ![calculator-tape] A mistake
  - @m2 Two extra zeros: it was __@m2b $4,800__
  - @m3 __@m3b* Fix it__
- @m4 ![magnifier] Something real
  - @m5 The biggest order of the year, // or __@m5b=yellow a fraud__
  - @m6 __@m6b* Keep it, and explain it__
text @m7 Delete it, and you lose __@m7b=yellow the one thing you had to see__
```

Sometimes, one number just doesn't fit. [i1] Most of Bear Co.'s invoices are for around $5,000. [i2] And then there's one for $480,000. A number [ti1] that far from the rest is called an outlier. [av] It matters, because it can [ti2] pull everything else with it. [g1] If 100 invoices are all for $4,800, [g1b] the average is [g1c] $4,800. [g2] Make just one of them $480,000, [g2b] and the average [g2c] almost doubles. [wh] So should you delete it? Not yet. First, [ti3] find out what it is. [m1] It could be a mistake. [m2] Maybe somebody typed two extra zeros, and it's really [m2b] $4,800. [m3] Then you [m3b] fix it. [m4] But it could be real. [m5] It could be the biggest order of the year, or [m5b] a fraud. [m6] Then you [m6b] keep it, and explain it. [m7] If you'd deleted it to make the chart look nicer, you'd have thrown away [m7b] the one thing that you needed to see.

## Is the data any good? (data)

```screen
# You work with __@ti1* an extract__
[left 38]
image database 1:1 w=420
[right]
list plain
- @x1 A copy of the data, __@x1b taken out of a system__
- @x2 Every chart is __@x2b built on it__
- @x3 So check the extract __@x3b* before the chart__
--- @tw
# Check it for __@ti2 two things__
buckets h=230
- @y1 ![filing-pile] Completeness
  - @y2 Every record is there
  - @y3 And it is there __@y3b* once__
- @y4 ![receipts] Accuracy
  - @y5 Each amount, date, and // customer __@y5b* is right__
```

So far, we've trusted the data. But where does it come from? [x1] Usually, somebody copies it [x1b] out of a system, such as the one that makes the invoices. That copy is called [ti1] an extract. [x2] Every chart is [x2b] built on it, [x3] so you check the extract [x3b] first. [tw] You check it for [ti2] two things. [y1] One is completeness. [y2] Is every record there, [y3] and is it there [y3b] only once? [y4] The other is accuracy. [y5] Is the amount, the date, and the customer on each one [y5b] right?

## Where did $60,000 go? (missing)

```screen
# The extract is __@ti1=yellow $60,000 short__
text @mq The question: __@mq1 which customers buy the most__?
stack max=9910000 Sales in the general ledger
- @e2 gray 9910000 __@e2b $9,910,000__
stack max=9910000 Sales in the extract
- @e1 gray 9850000 __@e1b $9,850,000__
- @e3 (hatch) 60000
text @e4 The difference: ((@e4b $60,000))
--- @gp
# The invoice numbers __@ti2 stop too soon__
[left 38]
image calendar 1:1 w=420
[right]
list plain
- @f1 The dates were set to end // on __@f1b=yellow December 30__
- @f2 The sales of __@f2b* December 31__ were left out
--- @so
# What would the chart __@ti3 have shown__?
[left 38]
image laptop 1:1 w=420
[right]
list
- (x@z1) @z1 Every customer billed on December 31 // __@z1b=yellow* looks smaller than it is__
- (x@z2) @z2 And the chart __@z2b* looks perfectly fine__
```

Here's how that looks at Bear Co. Somebody wants to know [mq] [mq1] which customers buy the most, so they pull all of last year's invoices. [e1] The extract adds up to [e1b] $9,850,000. But before they make a chart, they compare it with something else. [e2] The sales account in the general ledger says [e2b] $9,910,000. [e3] So the extract is short, [e4] and [e4b] $60,000 [ti1] is missing. [gp] Where did it go? They look at the invoice numbers, and the numbers in the extract [ti2] stop too soon. [f1] The dates had been set to end on [f1b] December 30. [f2] So the sales of [f2b] December 31 were left out. [so] And what if nobody had checked? [z1] Every customer who was billed on that last day would have [z1b] looked smaller than it is. [z2] And the chart would have [z2b] looked perfectly fine. Nothing on it [ti3] would have told you.

## Which check finds what? (tests)

```screen
# To test completeness, __@ti1* start outside the extract__
[left 38]
image photo-against-room 1:1 w=440
[right]
list ticks
- (v@t1) @t1 Compare its total and its count // with __@t1b the general ledger__
- (v@t2) @t2 Look for __@t2b gaps__ in the invoice numbers
- (v@t3) @t3 Look for a number that __@t3b shows up twice__
--- @ac
# To test accuracy, __@ti2* start with a record in it__
[left 38]
image notes-check 1:1 w=440
[right]
list ticks
- (v@r1) @r1 Compare it with __@r1b the shipping document__
- (v@r2) @r2 Multiply __@r2b quantity by price__ again
- (v@r3) @r3 See if the date is __@r3b in the right year__
--- @tp
# Can an accuracy test show that __@ti3 nothing is missing__?
[left 42]
image missing-invoice 1:1 w=500
[right]
list
- (v@u1) @u1 You pick 50 invoices __@u1b from the extract__, // and __@u1d all 50 are right__
- (x@u2) @u2 But __@u2c=yellow* you could not pick a missing one__
text @u3 To find it, __@u3b* start outside__
```

The exam likes to ask which check finds what. The secret is where the check starts. [t1] To test completeness, start with something [ti1] outside the extract. Compare its total, and its number of records, [t1b] with the general ledger. [t2] Look for [t2b] gaps in the invoice numbers. [t3] And since a record should be there only once, look for a number that [t3b] shows up twice. [ac] To test accuracy, start with [ti2] a record that's in it. [r1] Compare an invoice with [r1b] the shipping document. [r2] Multiply [r2b] the quantity by the price again. [r3] And see if the date is [r3b] in the right year. [tp] Here's the trap. [u1] Say that you pick 50 invoices [u1b] from the extract, and you compare them with the shipping documents. [u1d] All 50 are right. Does that prove that [ti3] nothing is missing? No. You could only pick from the ones that were there. [u2] A missing invoice [u2c] can't be picked. [u3] To find it, you have to [u3b] start outside.

## Before you trust a chart (recap)

```screen
# Before you trust a chart
recap
- @r1 :chart-column: The scale | @r1b Look at __@r1c* where it starts__
- @r2 :trending-up: A jump | @r2b Look at __@r2c* the year before__, and January
- @r3 :chart-scatter: Two things together | @r3b Correlation is __@r3c* not a cause__
- @r4 :search: An outlier | @r4b __@r4c* Find out__ before you delete it
- @r5 :files: Is it complete? | @r5b Start __@r5c* outside the extract__
- @r6 :list-checks: Is it accurate? | @r6b Start with __@r6c* a record in it__
```

So here's what to do before you trust a chart. [r1] Look at the scale, [r1b] and see [r1c] where it starts. [r2] If there's a jump, [r2b] look at [r2c] the year before, and at January. [r3] If two things move together, [r3b] that's correlation, and it's [r3c] not a cause. [r4] If there's an outlier, [r4b] [r4c] find out what it is before you delete it. [r5] To see if the data is complete, [r5b] start [r5c] outside the extract. [r6] And to see if it's accurate, [r6b] start with [r6c] a record that's in it.

## Where to go next (outro)

[links] A good chart is where your questions start. It isn't where they end. [next] In the next video, we'll compare a company with itself, and then with others. A factory buys a new machine, and every worker makes a lot more. So why does it save so little? [date] Keep an eye on the scale.
