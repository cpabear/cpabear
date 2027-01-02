---
number: 12.12
title: Can another control // make up for it?
subtitle: Three tests for a second control, and four problems ranked
bear: rocket
voice: Wren
spoken: shine
links: Reporting on Internal Control: the chapter and its practice questions
---

## When a second control steps in (hook)

```screen
# Can __@ti1 another control__ make up for it?
[left 38]
image compensating-control-bridge 1:1 w=500
[right]
big @cf A control __@cf1=yellow does not work__
list plain
- @an "Another one __@an1 would catch it__"
- @cc That is a __@cc1* compensating control__
--- @nt
# It is like __@nt0 a fishing net__
[left 38]
image wrong-net-for-fish 1:1 w=500
[right]
list
- (v@n1) @n1 __@n1b* Small holes__: it catches the fish
- (x@n2) @n2 __@n2b=yellow Big holes__: they swim through
text @n3 So __@n3b* look at the net__ before you trust it
--- @lv
# It can __@lv0 move a problem down__
table Three levels | What it means
- @l1 __@l1b=yellow* Material weakness__ | @l1+0.3 A material mistake __@l1c could get through__
- @l2 __@l2b* Significant deficiency__ | @l2+0.3 Less severe, but __@l2c the board should know__
- @l3 __@l3b* Deficiency__ | @l3+0.3 A control __@l3c doesn't stop or find__ mistakes
```

Sometimes a control at a company [cf] [cf1] doesn't work. And its managers say, [an] "Don't worry. Another one [an1] would catch it." [cc] The exam calls that second one [cc1] a compensating control. [ti1] So can it make up for the first one? [nt] Think of [nt0] a fishing net. [n1] If it has [n1b] small holes, it catches the fish. [n2] If it has [n2b] big holes, they swim right through. [n3] So [n3b] look at the net before you trust it. [lv] Why does it matter? Because a good one can [lv0] move a problem down. There are three levels. [l1] At the top is a [l1b] material weakness. There's more than a remote chance that a material mistake [l1c] could get through. [l2] A [l2b] significant deficiency is less severe, but [l2c] the board should know about it. [l3] And a [l3b] deficiency is any control that [l3c] doesn't stop mistakes, or find them in time. [title] In this video, we'll learn [tests] three tests. Then we'll use them on four problems at one company: [bills] missing bills, [orders] orders that nobody signed, [cost] the wrong cost, and [card] a fuel card. We'll [rank] rank them, and see [next] what they do to our audit.

## Three tests (tests)

```screen
# Our client is __@a0 Polar Kayak Co.__
[left 38]
image kayak-mold 1:1 w=500
[right]
big @a1 It makes __@a1b plastic kayaks__
list plain
- @a2 It is __@a2b* a public company__, // so we follow __@a2c the PCAOB's standards__
- @a3 We give two opinions: on its statements, // and __@a3b* on its controls__
- @a4 Materiality: __@a4b* $400,000__
--- @fk
# A second control has to pass __@fk0 three tests__
fork
- @q1 Does it catch __@q1b* the same mistake__? | @q1n No > It doesn't count
- @q2 Does it __@q2b* really work__ when we test it? | @q2n No > It doesn't count
- @q3 Is it __@q3b* precise enough__? | @q3n No > It doesn't count
- @q4 (end) The problem is __@q4b less severe__
--- @st
# Less severe, __@st0=yellow but still there__
buckets h=210
- @s1 ![no-review] The first control
  - @s2 It is __@s2b=yellow still broken__
  - @s3 So we __@s3b still report it__
- @s4 ![magnifier] The second control
  - @s5 It makes a big mistake // __@s5b* less likely__
```

Our client is [a0] Polar Kayak Co. [a1] It makes [a1b] plastic kayaks. [a2] It's [a2b] a public company, so we follow [a2c] the PCAOB's standards. [a3] We give two opinions, one on its statements, [a3b] and one on its controls over them. [a4] And materiality is [a4b] $400,000. [fk] When Polar says that a second control makes up for a broken one, ask [fk0] three things. [q1] First, does it catch [q1b] the same mistake? [q1n] If not, it doesn't count. [q2] Second, does it [q2b] really work? We have to test it to know. [q2n] If nobody did it in March and April, it doesn't count. [q3] And third, is it [q3b] precise enough? That's the size of the holes in the net. Would it catch a mistake that could be material? [q3n] If not, it's no help. [q4] With three yeses, the problem is [q4b] less severe. [st] But it's [st0] still there. [s1] Look at the first control. [s2] It's [s2b] still broken, [s3] so we [s3b] still report it. [s4] All that the second one does [s5] is make a big mistake [s5b] less likely.

## Problem 1: missing bills (bills)

```screen
# Problem 1: __@b0 bills may be missing__
[left 38]
image waiting-bill 1:1 w=500
[right]
big @b1 In December, __@b1b=yellow nobody checked__ // that every bill was recorded
list plain
- @b2 The second control: the finance chief // __@b2b reviews the costs__ every month
- @b3 The chief asks about any difference // __@b3b* over $1,500,000__
--- @hl
# The holes __@hl0=yellow are too big__
stack max=2000000 How much is missing?
- @h1 gray 400000 __@h1b Up to $400,000__ ;; Not material
- @h2 (hatch) 1100000 __@h2b=yellow* Up to $1,500,000__ ;; Material, and __@h2c=yellow nobody asks__
- @h3 green 500000 __@h3b Over that__ ;; The chief asks
text @h4 A missing bill of __@h4b=yellow* $900,000__ would get through
--- @tr
# What makes it __@tr0 more precise__?
table They say | More precise?
- @t1 "The __@t1b finance chief__ does it" | @t1c __@t1d=yellow No__
- @t2 "We do it __@t2b every month__" | @t2c __@t2d=yellow No__
- @t3 "We ask about __@t3b anything over $100,000__" | @t3c __@t3d* Yes__
--- @bk
# But only __@bk0 $70,000__ is on the books
svg h=380
<g data-at="u1"><bar x="0" y="76" width="130" height="64" class="gray" /></g>
<g data-at="u1"><text x="0" y="46" hl="u1b">If $70,000 is too high: $70,000 at the most</text></g>
<arrow x="0" y="256" width="1400" class="green" data-at="u2!" />
<g data-at="u2+0.3"><text x="0" y="212" hl="u2b=yellow">If it is too low: no limit</text></g>
text @u3 This is a __@u3b=yellow* material weakness__
```

Here's the first problem. [b0] Some bills may be missing. [b1] In December, [b1b] nobody checked that every bill was recorded. [b2] But Polar says that there's a second control. The finance chief [b2b] reviews the costs every month. [b3] And the chief asks about any difference [b3b] over $1,500,000. Does that make up for it? [hl] Look at the holes in this net. [h1] A missing bill [h1b] under $400,000 isn't material. [h3] And [h3b] over $1,500,000, the chief asks. [h2] But between them, [h2b] it's material, and [h2c] nobody asks. [h4] So a missing bill of [h4b] $900,000 would get through. [hl0] The holes are too big. [tr] What would make it [tr0] more precise? [t1] Not that [t1b] the finance chief does it. [t1c] [t1d] An important person can still miss it. [t2] And not that it's [t2b] every month. [t2c] [t2d] It has the same holes each time. [t3] A lower limit would, like [t3b] $100,000. [t3c] [t3d] That's a smaller hole. [bk] Now Polar says that [bk0] only $70,000 of unpaid bills is on the books, so how could this be material? [u1] Well, if the $70,000 is too high, it can only be wrong by [u1b] $70,000. [u2] But if bills are missing, there's [u2b] no limit. Nobody knows how many aren't there. [u3] So this one is a [u3b] material weakness.

## Problem 2: orders that nobody signed (orders)

```screen
# Problem 2: __@c0 one signature is missing__
[left 38]
image form 1:1 w=480
[right]
big @c1 Orders over $10,000 need __@c1b two signatures__
list plain
- @c2 Many have __@c2b=yellow only one__
- @c3 Polar Kayak Co. orders __@c3b $5,000,000__ a year
- @c4 The second control: the controller // __@c4b* checks every order__, every month
--- @ps
# This one __@ps0 passes all three__
list ticks
- @p1 The same mistake: __@p1b an order that // nobody should have placed__
- @p2 It works: we __@p2b tested it__, // and no month was missed
- @p3 Precise: it looks at __@p3b* every order__, // and not only at the large ones
--- @dn
# So the problem __@dn0 moves down__
buckets h=200
- @d1 ![clear] By itself
  - @d2 __@d2b=yellow* Material weakness__
- @d3 ![second-partner-review] With the monthly check
  - @d4 __@d4b* Significant deficiency__
text @d5 It is __@d5b=yellow* not gone__: orders still go out with one signature
--- @ak
# What if we __@ak0=yellow only asked__?
[left 38]
image review-talk 1:1 w=480
[right]
list
- (x@e1) @e1 "Do you check every order?" // __@e1b=yellow "Yes, I do."__
- (x@e2) @e2 We tested it, and // __@e2b=yellow two months were missed__
- (v@e3) @e3 We looked at the papers, // or __@e3b* did the check again__
```

The second problem is about orders. [c0] One signature is missing. [c1] Any order over $10,000 needs [c1b] two, [c2] and many have [c2b] only one. [c3] Polar orders [c3b] $5,000,000 a year, so a lot could go wrong. [c4] But there's a second control. The controller [c4b] checks every order, every month, against the budget and the list of suppliers. [ps] Try the tests. [p1] Is it the same mistake? Yes. We're worried about [p1b] an order that nobody should've placed, and this finds one. [p2] Does it work? We [p2b] tested it, and no month was missed. [p3] Is it precise? It looks at [p3b] every order, and not only at the large ones. [ps0] So it passes all three. [dn] And the problem [dn0] moves down. [d1] By itself, it would've been a [d2] [d2b] material weakness. [d3] With the monthly check, [d4] we call it a [d4b] significant deficiency. [d5] It's [d5b] not gone. Orders still go out with one signature, and the board should know. [ak] Now change one fact. What if we [ak0] only asked? [e1] "Do you check every order?" [e1b] "Yes, I do." That's not enough. [e2] And it doesn't pass if we tested it, and [e2b] two months were missed. [e3] We have to see the papers, or [e3b] do the check again ourselves. Without that, the second control doesn't count.

## Problem 3: the wrong cost (cost)

```screen
# Problem 3: __@f0 nobody checks the costs__
[left 38]
image price-tag 1:1 w=460
[right]
big @f1 The system has __@f1b the cost of each kayak__
list plain
- @f2 One kind cost __@f2b $300__ to make
- @f3 The system __@f3b=yellow says $500__
- @f4 The second control: "We __@f4b count // every kayak__ at year-end"
--- @qn
# The count answers __@qn0=yellow another question__
buckets h=200
- @g1 ![watched-count] The count
  - @g2 __@g2b How many__ are there?
  - @g3 The exam says __@g3b* existence__
- @g4 ![kayak-worth-more] The problem
  - @g5 __@g5b What did__ each one __@g5c cost__?
  - @g6 The exam says __@g6b* valuation__
--- @mt
# A perfect count, __@mt0=yellow and a wrong number__
table Polar Kayak Co. has 2,500 of them | Each | All
- @i1 What the system says | @i1b __@i1c $500__ | @i1d __@i1e $1,250,000__
- @i2 What they really cost | @i2b __@i2c 300__ | @i2d __@i2e 750,000__
- @i3 (total) Too high by | @i3b $200 | @i3c ((@i3c+0.3 $500,000))
text @i4 More than $400,000, so it is __@i4b=yellow* a material weakness__
```

The third problem is the cost of the kayaks, and [f0] nobody checks it. [f1] The system has [f1b] a cost for each kind. [f2] One of them cost [f2b] $300 to make, [f3] but somebody typed [f3b] $500. [f4] And what's the second control? Polar says, "We [f4b] count every kayak at the end of the year." So is that the same mistake? [qn] No. The count answers [qn0] another question. [g1] [g2] It tells us [g2b] how many there are. [g3] The exam's word for that is [g3b] existence. [g4] Our problem is [g5] [g5b] what each one [g5c] cost. [g6] That's [g6b] valuation. [mt] Say that Polar has 2,500 of those kayaks, and the count gets every one right. [i1] The system says [i1b] [i1c] $500 each, [i1d] so that's [i1e] $1,250,000. [i2] They really cost [i2b] [i2c] $300 each, [i2d] and that's only [i2e] $750,000. [i3] So inventory is [i3b] [i3c] $500,000 too high. [mt0] It's a perfect count, and a wrong number. [i4] That's more than $400,000, and nothing would've caught it. So it's [i4b] a material weakness.

## Problem 4: the fuel card (card)

```screen
# Problem 4: __@j0 one fuel card__
[left 38]
image fuel-tax-for-roads 1:1 w=500
[right]
big @j1 One shop has a card __@j1b to buy fuel__
list plain
- @j2 Nobody __@j2b=yellow approves__ what it buys
- @j3 It spends __@j3b $15,000__ a year
- @j4 There is __@j4b=yellow no second control__
--- @sm
# Do we __@sm0 need one__?
stack max=400000 Materiality
- @k1 gray 400000 __@k1b $400,000__
stack max=400000 The card, for a whole year
- @k2 green 15000 __@k2b $15,000__
text @k3 It can't be material, so it is __@k3b* a deficiency__
--- @bo
# Unless __@bo0=yellow a senior manager__ did it
[left 38]
image boss 1:1 w=480
[right]
big @m1 Fraud by senior management, __@m1b=yellow* of any size__
list plain
- @m2 It is __@m2b=yellow* an indicator__, or a strong sign, // of a material weakness
- @m3 You can't trust __@m3b controls // that they are in charge of__
```

The fourth problem is [j0] a fuel card. [j1] One of Polar's shops uses it [j1b] to buy fuel for its van. [j2] Nobody [j2b] approves what it buys. [j3] It spends [j3b] $15,000 a year, [j4] and there's [j4b] no second control at all. [sm] So do we [sm0] need one? [k1] Materiality is [k1b] $400,000. [k2] The card can't spend more than about [k2b] $15,000. [k3] So even if all of it is wrong, it can't be material. This is only [k3b] a deficiency. [bo] There's one exception. What if [bo0] a senior manager used the card to steal? [m1] Fraud by senior management, [m1b] of any size, is never small. [m2] It's [m2b] an indicator of a material weakness. [m3] If you can't trust the people at the top, you can't trust [m3b] the controls that they're in charge of.

## Rank all four (rank)

```screen
# The four problems, __@r0 ranked__
table The problem | The second control | The level
- @r1 1. Missing bills | @r1b Holes __@r1c=yellow too big__ | @r1d __@r1e=yellow* Material weakness__
- @r2 3. The wrong cost | @r2b Another __@r2c=yellow question__ | @r2d __@r2e=yellow* Material weakness__
- @r3 2. Orders | @r3b Passes __@r3c all three__ | @r3d __@r3e* Significant deficiency__
- @r4 4. The fuel card | @r4b __@r4c Not needed__ | @r4d __@r4e* Deficiency__
--- @pr
# And when it is __@pr0 a close call__
[left 38]
image shrug 1:1 w=460
[right]
big @v1 Would __@v1b* a careful manager__ // be satisfied with this control?
list plain
- @v2 The PCAOB says __@v2b "prudent officials"__
- @v3 If they might not be, it is another // __@v3b=yellow* indicator__ of a material weakness
```

Now [r0] rank them. [r1] The missing bills had a second control, [r1b] and its holes were [r1c] too big. [r1d] That's a [r1e] material weakness. [r2] The wrong cost had one, [r2b] and it answered [r2c] another question. [r2d] That's a [r2e] material weakness, too. [r3] For the orders, [r3b] the second control passed [r3c] all three tests. [r3d] So that's a [r3e] significant deficiency. [r4] And the fuel card [r4b] [r4c] didn't need one. [r4d] It's [r4e] a deficiency. [pr] And what if it's [pr0] a close call? Then imagine [v1] [v1b] a careful manager, running their own business. Would this control be good enough for them? [v2] The PCAOB calls them [v2b] prudent officials. [v3] If they might not be satisfied, treat it as [v3b] an indicator of a material weakness.

## What it does to our audit (next)

```screen
# Two opinions, __@w0 two answers__
buckets h=200
- @w1 ![safe] On the controls
  - @w2 One material weakness // __@w2b is enough__
  - @w3 The opinion is __@w3b=yellow* adverse__
- @w4 ![report] On the statements
  - @w5 We __@w5b test more__
  - @w6 The opinion __@w6b* can still be clean__
--- @fx
# What if the net __@fx0 gets smaller holes__?
timeline 0..13.5 pad=0
- @o0 year gray 0..12 Year 2
- @o1 8 w=330 __@o1b September 1__ ;; The limit drops // to $100,000
- @o2 12 w=330 __@o2b* December 31__ ;; The opinion on the // controls is for this day
- @o3 span green 8..12 __@o3b* We test it__
text @o4 The bills are __@o4b* no longer a material weakness__
--- @mo
# What do we __@mo0 test more__?
[left 38]
image audit 1:1 w=480
[right]
list plain
- @x1 Bills: what did it __@x1b* pay after year-end__, // and what was that for?
- @x2 Costs: do they match __@x2b* the records // of what was spent__?
- @x3 No mistakes? The control // is __@x3b=yellow still broken__
--- @wh
# A private company gets __@wh0 the same three tests__
table | Public | Private
- @y1 Whose standards | __@y1b PCAOB__ | __@y1c AICPA__
- @y2 Top two levels, in writing | __@y2b* Before__ the report is issued | By __@y2c* 60 days after__ its release
- @y3 Every smaller one | To management, __@y3b in writing__ | If it matters, __@y3c and talking is fine__
```

So what does this do to our audit? [w0] [w1] On the controls, [w2] one material weakness [w2b] is enough, and Polar has two. [w3] If they're still there at the end of the year, our opinion is [w3b] adverse. [w4] On the statements, [w5] we [w5b] test more. [w6] If the numbers are right in the end, that opinion [w6b] can still be clean. [fx] And what if Polar [fx0] makes the holes smaller before the end of the year? [o0] [o1] Say that on [o1b] September 1, the chief starts to ask about anything over $100,000. [o2] Our opinion on the controls is for one day, [o2b] December 31. [o3] So we test the new limit [o3b] from September on. If it works, [o4] the missing bills are [o4b] no longer a material weakness. [mo] So what do we [mo0] test more? [x1] For the bills, we look at what Polar [x1b] paid after the end of the year, and ask if it belonged in December. [x2] For the costs, we compare them with [x2b] the records of what was spent. [x3] And say that we find no mistakes at all. That's good for the statements, but the control is [x3b] still broken, and its level doesn't change. [wh] What if Polar were private? It gets [wh0] the same three tests. [y1] We'd follow the [y1b] [y1c] AICPA, and not the PCAOB. [y2] The top two levels go to the board and management, in writing. At a public company, that's [y2b] before our report is issued. At a private one, it's no later than [y2c] 60 days after the report is released. [y3] And a public company's management gets every smaller one [y3b] in writing, when we audit its controls. At a private one, we only bring up the ones that matter, [y3c] and we can just say it.

## The whole thing on one screen (recap)

```screen
# Can another control make up for it?
recap
- @z1 :copy: Test 1 | @z1b It catches __@z1c* the same mistake__
- @z2 :check: Test 2 | @z2b We tested it, __@z2c* and it works__
- @z3 :crosshair: Test 3 | @z3b It would catch __@z3c* a material mistake__
- @z4 :trending-down: If it passes | @z4b Less severe, __@z4c=yellow* and still reported__
- @z5 :receipt: Missing bills | @z5b __@z5c=yellow* No limit__ on the mistake
- @z6 :user: Top fraud | @z6b An indicator, __@z6c=yellow* at any size__
```

Here's all of it on one screen. A second control has three tests. [z1] One, [z1b] it catches [z1c] the same mistake. [z2] Two, [z2b] we tested it, [z2c] and it works. [z3] And three, [z3b] it's precise enough to catch [z3c] a material mistake. [z4] If it passes, [z4b] the problem is less severe, [z4c] and we still report it. [z5] When something may be missing, [z5b] there's [z5c] no limit on how wrong it is. [z6] And fraud by the people at the top [z6b] is an indicator [z6c] at any size.

## Where to go next (outro)

[links] So when somebody tells you that another control would catch it, look at the holes in the net. [next] In the next video, we'll read a draft of the letter that management signs for us, and fix what's wrong with it.
