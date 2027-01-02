---
number: 8.12
title: Planning and checking a group audit
subtitle: One chocolate company, planned and checked from start to finish
bear: journal
voice: Tegan
spoken: shine
links: Group Audits: the chapter, practice questions, and simulations
---

## 584 parts, and work at only 42 (hook)

```screen
# __@ti0 One audit__, __@ti1 584 parts__
logo unilever
svg h=590
<g data-at="uni"><text x="0" y="40" hl="uni+0.3">Dove soap, Hellmann's mayonnaise, and many more</text></g>
<many name="square" count="584" across="73" x="0" y="90" size="17" step="21.4" green="42" data-at="gr" />
<g data-at="all"><text x="0" y="335" font-weight="500" hl="al2">584 parts of the company</text></g>
<g data-at="gr"><text x="0" y="400" font-weight="500" hl="gr2">Audit work at 42 of them</text></g>
<text class="ax" x="0" y="490" data-at="all">KPMG's report on Unilever, Annual Report and Accounts 2025, March 4, 2026</text>
<text class="ax" x="0" y="540" data-at="all">An audit in the U.K., under international standards</text>
--- @why
# Why those 42? __@ti2 Mostly, the risk__
logo unilever
[left 38]
image soap-jar 1:1 w=480
[right]
table Picked for | Parts
- @w1 Their size | ((@w1b=black 2))
- @w2 A particular risk, // like __@w2b rebates to customers__ | ((@w2c 10))
- @w3 Other risks | ((@w3b 30))
- (total) Audit work | 42
--- @sas
# The AICPA starts __@ti3 from the risk__, too
[left 38]
image law-books 1:1 w=460
[right]
big @sas __@sas+0.5* Risk-based scoping__
list plain
- @sb Plan where to test across __@sb2 the whole group__
- @sc First the risk, __@sc2 then the size__
- @sd Set a __@sd2* lower materiality limit__ for each part
```

A group audit is [ti0] one audit of many businesses, and they don't all need the same work. Take Unilever, which makes [uni] Dove soap and Hellmann's mayonnaise. [all] Its auditor, {KPMG|K P M G}, divided the company into [ti1] [al2] 584 parts. [gr] And it did audit work at [gr2] 42. [why] So how did it choose? [w1] It picked [w1b] two of them for their size. [w2] It picked [w2c] ten more for a particular risk, like [w2b] the rebates that customers get, [w3] and [w3b] 30 for other risks. So it was [ti2] mostly about risk. [sas] That audit is British, and AICPA auditing standards take the same [ti3] risk-based approach. [sb] We plan where to test across [sb2] the whole group, [sc] starting with the risk, and then looking at [sc2] the size. [sd] And we set a [sd2] lower materiality limit for each part, so small mistakes can't add up. [title] In this video, we'll audit one group from start to finish. We'll name [parts] its parts, find [risks] the risks, and decide [work] how much work each part gets. We'll set [limit] the limits, [letters] give another firm its instructions, [weak] and find out that its work isn't good enough. Then we'll see [china] a real case, [add] and add it all up.

## Five parts of one company (parts)

```screen
# Moon Bear Chocolate Inc. has __@ti1 five parts__
cards h=165
- @c1 ![chocolate-line] __@c1b The factory__ ;; 70% of sales
- @c2 ![chocolate-shop] __@c2b 40 shops__ ;; 25% of sales
- @c3 ![ecuador-store] __@c3b Moon Bear // Ecuador__ ;; 5% of sales
- @c4 ![pay-window] __@c4b The service // center__ ;; No sales at all
- @c5 ![box-maker] __@c5b 30% of // Acorn Cartons__ ;; Makes boxes
--- @who
# __@ti2 We decide__ what counts as a part
table | Why it is __@co one component__
- @a1 The 40 shops | __@a1b Same system__, same manager
- @a2 The service center | __@a2b It sells nothing__, but it pays everyone
- @a3 Acorn Cartons | Not controlled, but __@a3b its income is in there__
small @who AICPA auditing standards
--- @acc
# Before we say yes: __@ti3 can we see everything__?
buckets h=190
- @b1 ![locked-files] __@b1+0.4 Management says no__
  - @b2 We can't give an opinion
  - @b3 So we __@b3b=yellow* don't take the job__
- @b4 ![statehouse] __@b4+0.4 A foreign law says no__
  - @b5 We find __@b5b* another way__
  - @b6 For example, we go there // and read the papers
```

Meet Moon Bear Chocolate. It isn't a public company, and we're the group auditor. It has [ti1] five parts. [c1] [c1b] The factory, in Ohio, brings in 70% of the sales. [c2] [c2b] 40 shops bring in 25. [c3] A company in [c3b] Ecuador buys cocoa beans, stores them, and ships them. That's 5%. [c4] [c4b] The service center pays everybody, for the whole group. [c5] And it owns [c5b] 30% of Acorn Cartons, which makes the boxes. [who] Each part is [co] a component, and [ti2] we decide what counts as one. [a1] The shops all use [a1b] the same system, with the same manager, so all 40 are one. [a2] The service center [a2b] sells nothing, and it's still one. [a3] Moon Bear doesn't control Acorn, but [a3b] its share of the income is in the statements. [acc] Before we take the job, we ask if we'll [ti3] be able to see everything. [b1] If Moon Bear's managers won't let us, [b2] and we couldn't give an opinion, [b3] we [b3b] don't take the job. [b4] If it's something they can't control, like a foreign law, [b5] we look for [b5b] another way. [b6] We might fly there, and read the papers.

## What could go wrong, and where? (risks)

```screen
# We start with __@ti1 what could go wrong__
doc Risk notes ;; Moon Bear Chocolate Inc., Year 1
- @n1 The factory | Sales recorded __@n1b too early__
- @n2 The 40 shops | __@n2b Not much__
- @n3 Moon Bear Ecuador | $2,700,000 of beans: __@n3b* are they there__?
- @n4 The service center | One mistake __@n4b reaches everyone__
- @n5 Acorn Cartons | Our share of its income
--- @vs
# Five times the sales, and __@ti2 less work__
[left 38]
image ecuador-store 1:1 w=500
[right]
table | 40 shops | Ecuador
- @v1 Sales | ((@v1b=black $20 million)) | ((@v1c $4 million))
- @v2 What is new? | @v2 Nothing | @v3 __@v3b All of it__
- @v4 Do we know it? | @v4 Yes | @v5 __@v5b=yellow* Never been there__
```

So where do we work? We ask [ti1] what could go wrong, part by part. [n1] The factory might record sales [n1b] too early. [n2] At the shops, there's [n2b] not much. The sales are small, and they all go through one system. [n3] Ecuador has $2.7 million of cocoa beans in a warehouse. [n3b] Are they really there? [n4] In the service center, one mistake [n4b] reaches the whole group. [n5] And for Acorn, our share of its income could be wrong. [vs] Now compare two. [v1] The shops sell [v1b] $20 million a year, and Ecuador sells [v1c] $4 million. [v2] But nothing's new at the shops. [v3] Moon Bear only bought the company in Ecuador in May, so [v3b] all of it is new. [v4] We know the shops, [v5] and nobody on our team [v5b] has ever been to that warehouse. So the shops have five times the sales, and they get [ti2] less work.

## How much work for each? (work)

```screen
# The work comes in __@ti1 three sizes__
buckets h=180
- @s1 ![chocolate-line] __@s1b All of its numbers__
  - @s1c The factory: most of the group
- @s2 ![ecuador-store] __@s2b A few accounts__
  - @s2c Ecuador: __@s2d the inventory__
  - @s2e Service center: // payables, and payroll
- @s3 ![warehouse] __@s3b Specific procedures__
  - @s3c Chocolate stored in // __@s3d a rented warehouse__
--- @shp
# 40 shops, and __@ti2 one test__
[left 38]
image chocolate-shop 1:1 w=480
[right]
list
- (v@h1) @h1 The records are __@h1b in one place__
- (v@h2) @h2 They have __@h2b the same controls__
- (v@h3) @h3 The sales are __@h3b all alike__
text @h4 So we test them __@h4b* as one population__
--- @cub
# For Acorn Cartons, we read __@ti3 its audited statements__
bridge h=400 $
- @k1 (start) Our 30% // of its equity | ((@k1b 2,100,000))
- @k2 Its land is worth // more than its cost | ((@k2b=black +300,000))
- @k3 (total) In Moon Bear // Chocolate Inc.'s books | ((@k3b 2,400,000))
text @k4 We have to be able to __@k4b* explain the difference__
```

Next, how much work does each one get? It comes in [ti1] three sizes. [s1] The biggest is [s1b] all of its numbers. [s1c] That's for the factory, since it's most of the group. [s2] Then there's [s2b] a few accounts. [s2c] In Ecuador, it's [s2d] the inventory. [s2e] In the service center, it's payables and payroll. [s3] And the smallest is [s3b] specific procedures, which means just one or two steps. [s3c] Some chocolate is in [s3d] a rented warehouse, so somebody goes and counts it. [shp] And for the shops, [ti2] one test is enough. [h1] Their records are [h1b] in one place, [h2] they have [h2b] the same controls, [h3] and their sales are [h3b] all alike. [h4] So we test them [h4b] as one population. [cub] That leaves Acorn. It has its own auditor, so we read [ti3] its audited statements. [k1] Our 30% of its equity is [k1b] $2.1 million. [k3] But Moon Bear's books say [k3b] $2.4 million. [k4] So we have to [k4b] explain the difference, [k2] and here it's [k2b] $300,000 for land that's worth more than it cost.

## A lower limit for each part (limit)

```screen
# Each part gets __@ti1 a lower limit__ than the group
columns h=390 $
- @m1 Group materiality // (1% of $80 million) | ((@m1b=black $800,000))
- @m2 Group performance // materiality (75%) | ((@m2b=black 600,000))
- @m3 green The factory's | ((@m3b 450,000))
- @m4 green Moon Bear // Ecuador's | ((@m4b 250,000))
--- @sl
# They can __@ti2 add up to more__ than the group's
stack max=800000 The two limits
- @l1 green 450000 $450,000 ;; The factory
- @l2 green 250000 $250,000 ;; Moon Bear Ecuador
- (mark) @l4 600000 $600,000 for the group
text @l3 Together, $700,000: __@l3b* that is allowed__
--- @std
# There is __@ti3=yellow no formula__
table AICPA standards say | They do not say
- @d1 Each limit is __@d1b lower than the group's__ | @d2 __@d2b=yellow How much__ lower
- @d3 __@d3b* We set it__, not the other firm | @d4 That every part gets __@d4b the same__
--- @sm
# The very small mistakes: __@ti4 a cutoff__
[left 38]
image coin-grate 1:1 w=460
[right]
eq $800,000 × 5% | @d5 **= $40,000**
list plain
- @d6 Over that, __@d6b* we want to hear about it__
- @d7 It can't be more than // __@d7b clearly trivial__ to the group
```

Then we set the limits. [m1] The group sells $80 million a year, and we take 1% of that, [m1b] $800,000, as group materiality. [m2] To leave some room for mistakes that nobody finds, we plan our tests with 75% of it, [m2b] $600,000. That's group performance materiality. [m3] And each component has to get [ti1] less than that, because small mistakes can add up. The factory gets [m3b] $450,000, since it's most of the group. [m4] Ecuador gets only [m4b] $250,000, because we don't know yet how good its records are. [sl] Now, add them up. [l1] $450,000, [l2] and $250,000. [l3] That's $700,000, [l4] and we only had $600,000 for the group. But [l3b] that's allowed. [ti2] The limits aren't slices of the group's, so together they can be higher. [std] So what are the rules? [d1] Each limit has to be [d1b] lower than the group's. [d2] But the standard doesn't say [d2b] how much lower, so there's [ti3] no formula. [d3] And we set it, [d3b] not the other firm. [d4] The parts don't all need [d4b] the same one, either. That's up to our judgment. [sm] We also pick [ti4] a cutoff, for mistakes that are too small to report. [d5] Here, it's 5% of $800,000, or $40,000. [d6] The other firm has to [d6b] tell us about anything over that. [d7] Everything under it has to be [d7b] clearly trivial.

## What the two firms tell each other (letters)

```screen
# We write __@ti1 the instructions__
doc Instructions ;; To our component auditor in Ecuador
- @i1 Your work | Go to the count on __@i1b December 31__
- @i2 What to count | __@i2b* You pick__ the lots
- @i3 Your limit | __@i3b $250,000__
- @i4 Tell us about | Any mistake over __@i4b $40,000__
- @i5 A related party | The __@i5b warehouse manager's family__ has a farm
- @i6 Report to us by | February 10
--- @tk
# Then we __@ti2 keep talking__
[left 38]
image phonecall 1:1 w=480
[right]
big @t0 Call us right away if you find
list plain
- @t1 __@t1b A related party__ that we missed
- @t2 __@t2b Any sign of fraud__
- @t3 __@t3b Far more mistakes__ than we expected
note @t4 Then your limit may be __@t4b=yellow too high__
--- @rp
# On February 10, __@ti3 their report comes in__
[left 57]
doc Inventory report ;; From our component auditor
- @p1 Lots counted | __@p1b 40__
- @p2 Sacks of beans | __@p2b 4,500__
- @p3 At $600 each | __@p3b $2,700,000__
- @p4 Mistakes | __@p4b* None__
[right]
note @p5 It looks perfect ;; Are we done?
```

A firm in Ecuador will help us. It's independent, and it knows its job. We send it [ti1] instructions. [i1] Go to the count on [i1b] December 31. [i2] And [i2b] you pick the lots to count. [i3] Your limit is [i3b] $250,000, [i4] and tell us about any mistake over [i4b] $40,000, even if it's been fixed. [i5] There's a related party: a farm that belongs to [i5b] the warehouse manager's family. [i6] And your report's due on February 10. [tk] After that, we [ti2] keep talking. [t0] They call us right away if they find [t1] [t1b] a related party that we missed, [t2] or [t2b] any sign of fraud, [t3] or [t3b] far more mistakes than we expected. [t4] Then their limit may be [t4b] too high. [rp] On February 10, [ti3] their report comes in. [p1] They counted [p1b] 40 lots. [p2] There are [p2b] 4,500 sacks, [p3] at $600 each, or [p3b] $2.7 million, like in the books. [p4] And they found [p4b] no mistakes. [p5] Are we done?

## When the work isn't good enough (weak)

```screen
# We __@ti1 open their papers__
[left 38]
image picks-lots 1:1 w=500 | @q0 The manager
[right]
table Who did it? |
- @q1 Picked the 40 lots | __@q1b=yellow The manager__
- @q2 Filled in the count sheets | __@q2b=yellow The manager__
text @q3 So the count __@q4=yellow* is not evidence__
--- @opt
# Now __@ti2 what can we do__?
list
- (x@o1) @o1 __@o1b=yellow Warn the readers__ in our report
- (x@o2) @o2 Say that the other firm __@o2b=yellow answers for it__
- (v@o3) @o3 Have __@o3b* more work__ done, by them or by us
--- @cnt
# This time, __@ti3 we pick the lots__
[left 38]
image own-count 1:1 w=500 | @cnt+0.6 Our own staff
[right]
list
- (v@a1b) @a1 __@a1b Our own people__
- (v@a2+0.6) @a2 Our own choice of lots
- (v@a3b) @a3 Counted in February, // then __@a3b worked back__ to December 31
--- @gap
# 900 sacks of beans __@ti4=yellow are missing__
columns h=400
- @u1 In the books | ((@u1b=black 4,500))
- @u2 green In the warehouse | ((@u2b 3,600))
text @u4 900 sacks × $600 = __@u4b* $540,000__
```

No. We [ti1] open their working papers, and look at how they did it. [q0] There's a problem. [q1] Who picked the 40 lots? [q1b] The warehouse manager. [q2] Who filled in the count sheets? [q2b] The manager did that, too. [q3] If sacks were missing, that's exactly who could hide it. So the count [q4] isn't evidence. [opt] [ti2] What can we do now? [o1] We can't use the work, and just [o1b] warn the readers in our report. [o2] We can't say that the other firm [o2b] answers for it, because it hasn't signed a report of its own on Ecuador. [o3] We have to get [o3b] more work done, and we choose who does it. [cnt] So the beans are counted again. [a1] This time, [a1b] our own people go there, [a2] and [ti3] we pick the lots. [a3] By now, it's February. So we take the sacks that came in and went out since then, and [a3b] work back to December 31. [gap] [u1] The books said [u1b] 4,500 sacks. [u2] There were only [u2b] 3,600. [u4] So 900 are [ti4] missing, and at $600 each, that's [u4b] $540,000.

## It happened in China (china)

```screen
# The SEC found that __@ti1 clients picked the samples__
logo deloitte
[left 38]
image checklist 1:1 w=460
[right]
list plain
- @e0 At Deloitte's __@e0b firm in China__
- @e1 In __@e1b 12 audits__
- @e2 Nine were __@e2b parts of U.S. audits__
- @e3 In one of them, __@e3b* at least 21 times__
small @e1 SEC order, September 29, 2022 // (Release No. 34-95938). __@e4 Settled // without admitting or denying__
--- @quo
# Why is that __@ti2 so bad__?
logo deloitte
text @g1 "...__@g1b=line clients could strategically choose only supported samples__..."
list plain
- @g2 The firm paid __@g2b $20 million__
- @g3 The work was done again: __@g3b no big mistakes__
- @g4 But a sample that the client picks // __@g4b* proves very little__
--- @pub
# For a public company, __@ti3 get it in writing__
table Under PCAOB standards |
- @x1 We tell the other firm | Its work, the risks, and __@x1b its limit__
- @x2 It tells us | __@x2b How__ it will do the work
- @x3 At the end, it states | It __@x3b* did what we asked__, or why not
```

Does that really happen? In 2022, the SEC found that people at [e0] Deloitte's [e0b] firm in China had asked [ti1] clients to pick the samples, and even to fill in the papers. [e1] It found this in [e1b] 12 audits. [e2] Nine of them were [e2b] parts of bigger audits by Deloitte's American firm. [e3] In one of those, it happened [e3b] at least 21 times. [e4] The firm settled, without admitting it or denying it. [quo] [ti2] Why is it so bad? [g1] The SEC said that it created a risk, that [g1b] "clients could strategically choose only supported samples." [g2] The firm paid [g2b] $20 million. [g3] The work was done again, with [g3b] no big mistakes. [g4] Still, a sample that the client picks [g4b] proves very little. [pub] Those were public companies, and there, the PCAOB wants more of this [ti3] in writing. [x1] Before the work starts, we write down what it is, the risks, and [x1b] the limit. [x2] The other firm writes back, and says [x2b] how it plans to do it. [x3] And at the end, it states that it [x3b] did what we asked, or says what it didn't.

## Adding it all up (add)

```screen
# To the group, the beans just __@ti1 moved__
svg h=390
<picture name="ecuador-store" x="250" y="250" width="250" height="230" data-at="f1" />
<picture name="chocolate-line" x="1330" y="250" width="250" height="230" data-at="f2" />
<road y="150" from="430" to="1150" around="790" data-at="f2" />
<text x="790" y="162" text-anchor="middle" data-at="f3" hl="f3b">$600,000</text>
<text x="250" y="310" text-anchor="middle" font-weight="500" data-at="f1">Moon Bear Ecuador</text>
<text class="ax" x="250" y="354" text-anchor="middle" data-at="f1">Sold the beans, at a profit of 20%</text>
<text x="1330" y="310" text-anchor="middle" font-weight="500" data-at="f2">The factory</text>
<text class="ax" x="1330" y="354" text-anchor="middle" data-at="f3">Still has them</text>
--- @f4
# One more mistake, __@ti5 in nobody's books__
[left 38]
image three-folders 1:1 w=460
[right]
eq $600,000 × 20% | @f4b **= $120,000**
list plain
- @f5 A profit that nobody // has __@f5b=yellow earned yet__
- @f7 So we __@f7b* test the consolidation__
--- @one
# With the first count, __@ti2 everything looks fine__
stack max=900000 What we found
- @y1 gray 160000 $160,000 ;; The factory
- @y2 gray 120000 $120,000 ;; The profit
- (mark) @y3 800000 $800,000 is material
text @y4 $160,000 + $120,000 = __@y4b $280,000__
--- @two
# With the new one, __@ti3=yellow it doesn't__
stack max=900000 What we found
- @j1 gray 160000 $160,000 ;; The factory
- @j2 gray 120000 $120,000 ;; The profit
- @j3 green 540000 $540,000 ;; The missing sacks
- (mark) @j5 800000 $800,000 is material
text @j4 $280,000 + $540,000 = ((@j4b $820,000))
--- @nx
# So we take it __@ti4 to the board__
[left 38]
image board 1:1 w=500
[right]
list numbers
- @z1 Ask management to correct __@z1b all three__
- @z2 Ask __@z2b who took the beans__
- @z3 Tell the board: it __@z3b=yellow* could be fraud__
```

Every part of a group can be right, and the group can still be wrong. [f1] Ecuador sold beans [f2] to the factory, at a profit of 20%. [f3] At the end of the year, the factory still had [f3b] $600,000 of them. For the group, those beans just [ti1] moved to another building. [f4] So 20% of that, or [f4b] $120,000, [f5] is profit that nobody [f5b] has earned yet. Moon Bear forgot to take it out, and that mistake is [ti5] in nobody's books. [f7] So we have to [f7b] test the consolidation, too. [one] Now add it up. [y1] At the factory, we found $160,000 of sales that were recorded too early. [y2] The profit on the beans adds $120,000. [y4] That's [y4b] $280,000, [y3] far below $800,000. So with the first count, [ti2] everything looks fine. [two] But with the new one, [ti3] it doesn't. [j1] We have the same two mistakes, [j2] and then [j3] $540,000 of missing sacks. [j4] That's [j4b] $820,000, [j5] and now it matters, though no single mistake was that big. [nx] So we ask management to correct [z1] [z1b] all three. [z2] We ask [z2b] who took the beans. [z3] And we [ti4] tell the board, because this [z3b] could be fraud.

## From the plan to the total (recap)

```screen
# One group audit, in six steps
recap
- @r1 :boxes: The parts | __@k1* We decide__ what counts as a component
- @r2 :map-pin: Where to work | __@k2* The risk__ first, then the size
- @r3 :ruler: The limits | Lower than the group's, with __@k3=yellow* no formula__
- @r4 :messages-square: The other firm | Clear instructions, and __@k4* talk both ways__
- @r5 :folder-open: Its work | __@k5* Open the papers__. Not good enough? Do more
- @r6 :sigma: The total | __@k6* Every mistake__, against the group's materiality
```

So let's put it together. [r1] You decide [k1] what the components are. [r2] You start [k2] with the risk, and then you look at the size. [r3] Each component gets a lower limit than the group, and there's [k3] no formula for it. [r4] You give the other firm clear instructions, [k4] and you keep talking, both ways. [r5] When its report comes in, you [k5] open the papers, and if they aren't good enough, you get more done. [r6] Then you add up [k6] every mistake, and compare the total with what matters to the group.

## Where to go next (outro)

[links] So the next time a report says that nothing's wrong, ask who picked the sample. [next] In the next video, we'll go back to testing controls, and see what the results do to the rest of the audit. [date] Before you go, say today's main idea out loud.
