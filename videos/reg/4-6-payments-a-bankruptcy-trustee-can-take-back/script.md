---
number: 4.6
title: Payments a bankruptcy trustee // can take back
subtitle: Preferences, insiders, and gifts to the family
bear: piggy
voice: Wren
spoken: shine
links: Debtor-Creditor Relationships: the chapter, its practice questions, and a simulation
---

## Who gets the last of the money? (hook)

```screen
# Who gets __@ti1 the last of the money__?
[left 38]
image hardware-shop 1:1 w=490
[right]
list plain
- @h1 A store is about to __@h1b go bankrupt__
- @h2 Maybe it pays the supplier // who __@h2b=yellow* threatens to sue__
- @h3 Or maybe it pays __@h3b=yellow* the owner's family__
--- @rea
# The trustee can __@ti2* reach back__
[left 38]
image trustee-clawback-hook 1:1 w=490
[right]
big @r1 The __@r1b bankruptcy trustee__ // collects what is left
list plain
- @r2 Some old payments // __@r2b* have to come back__
- @r3 Then the money is shared // __@r3b* in the order that the law sets__
--- @who
# What did __@ti3 Grizzly Hardware Inc.__ pay?
table Who got it | What | When
- @p1 Kodiak Supply Co. | @p1b $40,000 | August 15, 2026
- @p2 Polar Bank | @p2b $25,000 | August 20, 2026
- @p3 Victor, its president | @p3b $30,000 | March 1, 2026
- @p4 The owner's nephew | @p4b A $30,000 van | February 10, 2025
text @p5 It filed for bankruptcy on __@p5b* October 1, 2026__
```

Say that a store is [h1] about to [h1b] go bankrupt. Who gets [ti1] the last of the money? [h2] Maybe the supplier who [h2b] threatens to sue, [h3] or maybe [h3b] the owner's own family. That isn't fair to everybody else. [rea] So the law lets the trustee [ti2] reach back. [r1] The [r1b] bankruptcy trustee is the person who collects what's left. [r2] Some old payments [r2b] have to come back, [r3] and then the money is shared [r3b] in the order that the law sets. [who] Our store is [ti3] Grizzly Hardware. [p1] In its last two years, it paid a supplier, Kodiak, [p1b] $40,000. [p2] It paid its bank [p2b] $25,000. [p3] It paid its own president, Victor, [p3b] $30,000. [p4] And it gave the owner's nephew [p4b] a van. [p5] Then it filed for bankruptcy, on [p5b] October 1, 2026. Which of these come back? [title] In this video, we'll go through them one at a time. We'll start with [preference] the supplier, and [insiders] the president. Then we'll see [safe] which payments are safe, and what changes with [newvalue] new goods, or [loan] a new loan. And we'll finish with [fraud] the van, and [stay] the day that it files.

## The supplier's $40,000 (preference)

```screen
# Kodiak Supply Co. __@ti1=yellow wanted its money__
[left 38]
image bills 1:1 w=480
[right]
list plain
- @a1 The store owed it __@a1b=black $40,000__, // with no collateral
- @a2 The bill was __@a2b=yellow* six months late__
- @a3 Kodiak Supply Co. said // that it would __@a3b=yellow sue__
- @a4 On August 15, the store paid __@a4b* all of it__
--- @cmp
# What would it have gotten __@ti2 in Chapter 7__?
stack @b1 max=40000 On August 15
- @b1 green 40000 __@b1b* $40,000__ ;; Paid in full
stack @b2 max=40000 In Chapter 7, like the others: 25%
- @b2 gray 10000 __@b2b $10,000__ ;; 25 cents on the dollar
- @b2 (hatch) 30000 $30,000 ;; @b3 Ahead of the others __@b3b=yellow* by this much__
--- @five
# A __@ti3* preference__ has five parts
list ticks
- @c1 It went to __@c1b a creditor__
- @c2 It paid __@c2b an old debt__ ;; @c2c Also called an __@c2d antecedent debt__
- @c3 The debtor was __@c3b insolvent__ ;; @c3c It owed more than it owned
- @c4 It came __@c4b* within 90 days__ of the filing
- @c5 It paid __@c5b* more than Chapter 7 would__
--- @clk
# Is August 15 __@ti4 within 90 days__?
timeline pad=0 -185..14
- @d2 -90 w=240 __@d2b July 3__ ;; 90 days back
- @d1 0 w=240 October 1 ;; It files
- @d2 span green -90..0 90 days
- @d3 -47 w=240 __@d3b* August 15__ ;; 47 days before
- @d5 -153 w=240 __@d5b=yellow May 1__ ;; 153 days before
list plain
- @d4 August 15 is inside: __@d4b* the $40,000 comes back__
- @d6 May 1 would be __@d6b=yellow too early__, and safe
--- @bak
# Kodiak Supply Co. __@ti5 gets back in line__
[left 38]
image waiting-line 1:1 w=490
[right]
list plain
- @e1 It gives back __@e1b=black $40,000__
- @e2 So it is __@e2b* owed $40,000 again__
- @e3 So now it gets 25%, // __@e3b* like the others__
big @e4 It is __@e4b not a punishment__
```

Start with the supplier. Kodiak [ti1] wanted its money. [a1] The store owed it [a1b] $40,000, with no collateral. [a2] The bill was [a2b] six months late, [a3] and Kodiak said that it would [a3b] sue. [a4] So on August 15, the store paid [a4b] all of it. [cmp] What would Kodiak have gotten [ti2] in Chapter 7? [b1] It got [b1b] $40,000. [b2] In Chapter 7, creditors like Kodiak will get 25 cents on the dollar, and that's only [b2b] $10,000. [b3] So it got ahead of the others, [b3b] by $30,000. [five] That's called [ti3] a preference, and it has five parts. [c1] The payment went to [c1b] a creditor. [c2] It paid [c2b] an old debt. [c2c] On the exam, that's [c2d] an antecedent debt. [c3] When it paid, the store was [c3b] insolvent, [c3c] which means that it owed more than it owned. [c4] The payment came [c4b] within 90 days of the filing. [c5] And it gave the creditor [c5b] more than Chapter 7 would. [clk] So is August 15 [ti4] within 90 days? [d1] Count back from October 1, [d2] and 90 days takes you to [d2b] July 3. [d3] [d3b] August 15 is inside, [d4] so [d4b] the $40,000 comes back. [d5] What if the store had paid on [d5b] May 1? [d6] That's [d6b] too early, so Kodiak would keep it. [bak] Now Kodiak [ti5] gets back in line. [e1] It gives back [e1b] the $40,000, [e2] so it's [e2b] owed $40,000 again. [e3] So it gets 25%, [e3b] like the others. [e4] And that's [e4b] not a punishment. Kodiak did nothing wrong by asking for its money.

## The president's $30,000 (insiders)

```screen
# __@ti1 Victor__ was paid in March
[left 38]
image boss 1:1 w=490
[right]
list plain
- @f1 He is the store's __@f1b president__
- @f2 He had lent it __@f2b=black $30,000__, // with no collateral
- @f3 It paid him back // on __@f3b March 1, 2026__
- @f4 That is __@f4b=yellow* 214 days__ before it filed
--- @ins
# For an insider, it is __@ti2* one year__
timeline pad=0 -400..28
- @g1 0 w=240 October 1, 2026 ;; It files
- @g1 span green -90..0 90 days
- @g2 span row=2 gray -365..0 __@g2b* 1 year, for an insider__
- @g3 -214 w=280 __@g3b* March 1__ ;; Victor is paid
text @g4 So Victor's $30,000 __@g4b* comes back, too__
--- @wio
# Who is __@ti3 an insider__?
cards h=210
- @i1 ![boss] __@i1b* The people in charge__ ;; Officers and directors
- @i2 ![family] __@i2b* Their relatives__ ;; And the owner's
- @i3 ![office] __@i3b* Related companies__ ;; With the same owner
text @i4 They __@i4b* see the trouble first__
--- @out
# What if Victor were __@ti5 an outsider__?
table Paid on March 1, 2026 | Does it come back?
- @o3 The president | @o3b __@o3c* Yes, within 1 year__
- @o4 A supplier, with no ties | @o4b __@o4c=yellow* No, not within 90 days__
--- @prv
# Was it __@ti4 insolvent__ on that day?
buckets h=190
- @j1 ![calendar] __@j1b Within 90 days__
  - @j2 The law __@j2b* presumes it__
  - @j3 The creditor has to // show that it is wrong
- @j4 ![magnifier] __@j4b Before that__
  - @j5 The __@j5b* trustee has to prove it__
  - @j6 The store: insolvent // since January 2025
```

Next is [ti1] Victor. [f1] He's the store's [f1b] president, [f2] and he had lent it [f2b] $30,000, with no collateral. [f3] The store paid him back on [f3b] March 1. [f4] That's [f4b] 214 days before it filed. [ins] [g1] So it's far outside the 90 days. Does he keep it? [g2] No. He's an insider, and for insiders, you look back [ti2] [g2b] one year. [g3] [g3b] March 1 is inside that, [g4] so Victor's $30,000 [g4b] comes back, too. [wio] Who is [ti3] an insider? [i1] It's [i1b] the people in charge, like officers and directors. [i2] It's [i2b] their relatives, [i3] and [i3b] related companies, with the same owner. [i4] They [i4b] see the trouble before anybody else does, so the law looks back further. [out] What if Victor were [ti5] an outsider? [o3] The president was paid on March 1, [o3b] and [o3c] his money comes back. [o4] If an ordinary supplier had been paid that same day, [o4b] [o4c] it would keep everything, because that's more than 90 days. [prv] But was the store [ti4] insolvent on that day? [j1] [j1b] Within the 90 days, [j2] the law [j2b] presumes that it was, [j3] and it's up to the creditor to show that that's wrong. [j4] [j4b] Before that, [j5] [j5b] the trustee has to prove it. [j6] Here, that's easy, because the store has owed more than it owned since January 2025.

## Which payments are safe? (safe)

```screen
# Within 90 days, Polar Bank was __@ti1* fully secured__
[left 38]
image bank 1:1 w=480
[right]
list plain
- @k1 The store paid it __@k1b=black $25,000__
- @k2 Its collateral was equipment // worth __@k2b* $35,000__
- @k3 In Chapter 7, it would // also be __@k3b* paid in full__
big @k4 So the payment __@k4b* is safe__
--- @und
# What if the collateral __@ti2=yellow is not enough__?
stack @l1 max=35000 The bank is owed $35,000
- @l1 gray 35000 __@l1b=black $35,000__
stack @l2 max=35000 The equipment is worth $20,000
- @l2 green 20000 __@l2b* $20,000__ ;; Secured
- @l3 (hatch) 15000 __@l3b=yellow* $15,000__ ;; Not secured
text @l4 Now a payment __@l4b=yellow* can be a preference__
--- @cod
# It paid Panda Lumber Inc. __@ti3* on the spot__
[left 38]
image scale 1:1 w=480
[right]
list plain
- @m1 The truck brought lumber, // and the driver got __@m1b=black $12,000__
- @m2 That is __@m2b* not an old debt__
- @m3 The store got __@m3b* something worth as much__
small @m4 Also called a contemporaneous exchange for new value
--- @ord
# It paid its __@ti4* usual bills__
[left 38]
image lightbulb 1:1 w=470
[right]
list plain
- @n1 The electric bill was __@n1b=black $6,000__
- @n2 It paid __@n2b* on time, like every month__
- @n3 That is the // __@n3b* ordinary course of business__
- @n4 Kodiak Supply Co. was paid __@n4b=yellow* late, // after a threat__: not ordinary
--- @dom
# A person's __@ti5* child support__ is safe, too
[left 38]
image parent-child 1:1 w=480
[right]
list plain
- @o1 This one is for // __@o1b people who go bankrupt__
- @o2 Alimony and child support // __@o2b* never come back__
```

So does every payment in the 90 days come back? No, and the bank is the first example. Polar Bank was [ti1] fully secured. [k1] The store paid it [k1b] $25,000, [k2] and its collateral was equipment worth [k2b] $35,000. [k3] So in Chapter 7, the bank would [k3b] be paid in full anyway. It didn't get ahead of anybody, [k4] and the payment [k4b] is safe. [und] What if the collateral [ti2] isn't enough? [l1] Say that the bank is owed [l1b] $35,000, [l2] and the equipment is worth only [l2b] $20,000. [l3] The other [l3b] $15,000 isn't secured, [l4] so now a payment [l4b] can be a preference. [cod] The store also paid Panda Lumber, [ti3] on the spot. [m1] A truck brought lumber, and the driver got [m1b] $12,000. [m2] That's safe, because it's [m2b] not an old debt. [m3] The store got [m3b] something worth just as much, at the same time. [m4] The exam calls that a contemporaneous exchange for new value. [ord] And the store paid its [ti4] usual bills. [n1] The electric bill was [n1b] $6,000. [n2] It paid [n2b] on time, like every month. [n3] That's the [n3b] ordinary course of business, and it's safe. [n4] Kodiak was paid [n4b] late, after a threat, so that wasn't ordinary. [dom] The last one is [ti5] for a person. [o1] When [o1b] somebody goes bankrupt who pays [o2] alimony or child support, those payments [o2b] never come back.

## Kodiak sends more goods (newvalue)

```screen
# Kodiak Supply Co. __@ti1* ships again__
[left 38]
image packages 1:1 w=490
[right]
list plain
- @q0 It was paid __@q0b=black $40,000__
- @q1 Say that two weeks later, // it sends __@q1b* $15,000__ of goods
- @q2 It has __@q2b=black no collateral__, // and it is never paid
- @q3 So the others // __@q3b* have more to share__
--- @net
# It gives back only __@ti2 the difference__
bridge h=400 $
- @s1 (start) Paid on // August 15 | ((@s1b=black 40,000))
- @s2 New goods // after that | ((@s2b -15,000))
- @s3 (total) Comes // back | ((@s3b 25,000))
text @s5 This is __@s5b* subsequent new value__: it came later
text @s4 Goods that came __@s4b=yellow* before__ the payment do not count
```

What if Kodiak [ti1] ships again? [q0] It was paid [q0b] $40,000. [q1] Now say that two weeks later, it sends [q1b] $15,000 of new goods, [q2] with [q2b] no collateral, and it's never paid for them. [q3] Now there's [q3b] more for the others to share. [net] So Kodiak gives back only [ti2] the difference. [s1] Take the [s1b] $40,000, [s2] subtract [s2b] $15,000, [s3] and [s3b] $25,000 comes back. [s5] On the exam, that's called [s5b] subsequent new value, and subsequent means later. It's there so that suppliers keep shipping to a store in trouble. [s4] Goods that came [s4b] before the payment don't count.

## A loan to buy something (loan)

```screen
# __@ti1 Collateral__ can be a preference, too
[left 38]
image loader 1:1 w=490
[right]
list plain
- @t1 Koala Finance Corp. lends $20,000 // __@t1b to buy this loader__
- @t2 The loader is __@t2b* its collateral__: // a purchase money security interest
- @t3 It has to put that on record: // __@t3b* perfect it__
--- @thi
# It has __@ti2* 30 days__
timeline pad=0 -8..50
- @v1 0 w=240 __@v1b August 5__ ;; The loader arrives
- @v2 span green 0..30 30 days
- @v2 30 w=240 __@v2b September 4__
- @v3 20 w=240 __@v3b* August 25__ ;; It perfects
- @v4 40 w=240 __@v4b=yellow September 14__ ;; What if?
list plain
- @v5 Within 30 days: __@v5b* its collateral is safe__
- @v6 On September 14: __@v6b=yellow* the trustee can take it away__
```

It isn't only payments. Giving somebody [ti1] collateral can be a preference, too. [t1] Koala Finance lends the store $20,000 [t1b] to buy a loader, [t2] and the loader is [t2b] its collateral. That's a purchase money security interest. [t3] To be safe, Koala has to [t3b] perfect it, usually by filing a paper with the state. [thi] In bankruptcy, it has [ti2] 30 days for that. [v1] The loader arrives on [v1b] August 5, [v2] so Koala has until [v2b] September 4. [v3] It perfects on [v3b] August 25. [v5] That's in time, and [v5b] its collateral is safe. [v4] What if it had waited until [v4b] September 14? [v6] Then [v6b] the trustee can take the collateral away, and Koala waits in line with Kodiak.

## The nephew's van (fraud)

```screen
# __@ti1 The nephew__ never lent a dollar
[left 38]
image one-van 1:1 w=490
[right]
list plain
- @w1 He got a __@w1b=black $30,000__ van, __@w1c=yellow* for free__
- @w2 He is __@w2b not a creditor__, // so it is not a preference
- @w3 It is a __@w3b* fraudulent transfer__
--- @two
# The trustee looks back __@ti2* two years__
timeline pad=0 -800..50
- @x1 0 w=240 October 1, 2026 ;; It files
- @x1 span gray -365..0 1 year
- @x2 span row=2 green -730..0 __@x2b* 2 years__
- @x3 -598 w=300 __@x3b February 10, 2025__ ;; The van
text @x4 About 20 months before: __@x4b* the van comes back__
--- @knd
# There are __@ti3 two kinds__
buckets h=190
- @y1 ![safe] __@y1b Actual fraud__
  - @y2 __@y2b* On purpose__: to keep // things from creditors
  - @y6 Even if it was __@y6b* not insolvent__
- @y3 ![cheap-truck] __@y3b Constructive fraud__
  - @y4 For __@y4b* much less than it is worth__, // while it was insolvent
  - @y5 __@y5b Nobody has to mean it__
--- @thr
# What if he had __@ti4 paid something__?
table The $30,000 van | Does it come back?
- @z1 A gift | @z1b __@z1c=yellow* Yes__
- @z2 Sold for $3,000 | @z2b __@z2c=yellow* Yes, far too little__
- @z3 Sold for $30,000 | @z3b __@z3c* No, a fair price__
```

That leaves the van. [ti1] The nephew never lent the store a dollar. [w1] He got a [w1b] $30,000 van [w1c] for free. [w2] So he's [w2b] not a creditor, and this isn't a preference. [w3] It's [w3b] a fraudulent transfer. [two] So how far back does the trustee look? [x1] One year isn't enough to reach the van. [x2] But for a fraudulent transfer, it's [ti2] [x2b] two years. [x3] He got the van on [x3b] February 10, 2025. [x4] That's about 20 months before the store filed, so [x4b] the van comes back. [knd] There are [ti3] two kinds. [y1] One is [y1b] actual fraud. [y2] Somebody does it [y2b] on purpose, to keep things from creditors. [y6] That counts [y6b] even if the company could pay its debts. [y3] The other is [y3b] constructive fraud. [y4] The company gives something away for [y4b] much less than it's worth, while it's insolvent, [y5] and [y5b] nobody has to mean any harm. [thr] So what if the nephew had [ti4] paid something? [z1] A gift [z1b] [z1c] comes back. [z2] If he paid $3,000 for it, [z2b] that's [z2c] far too little, so it comes back, too. [z3] If he paid all $30,000, [z3b] that's [z3c] a fair price, and he keeps it.

## The day it files (stay)

```screen
# Everybody __@ti1=yellow has to stop__
[left 38]
image shield 1:1 w=480
[right]
big @aa0 It is called __@aa0b* the automatic stay__
list
- (x@aa1) @aa1 Lawsuits, letters, and calls
- (x@aa2) @aa2 Taking the collateral
- (x@aa3) @aa3 Taking money from pay
--- @not
# What does the stay __@ti2 not stop__?
cards h=230
- @bb1 ![handcuffs] __@bb1b* Criminal cases__ ;; They go on
- @bb2 ![parent-child] __@bb2b* Child support and alimony__ ;; Still paid
--- @rel
# What if the bank __@ti4=yellow cannot wait__?
[left 38]
image bank 1:1 w=480
[right]
list plain
- @dd7 The equipment sits in a closed store, // and it __@dd7b=yellow loses value__
- @dd8 So the bank __@dd8b* asks the court__
- @dd9 That is called __@dd9b* relief from the stay__
--- @all
# What does the trustee __@ti3 have now__?
bridge h=430 $
- @cc1 (start) Cash | ((@cc1b=black 50,000))
- @cc2 From the // supplier | ((@cc2b +40,000))
- @cc3 Victor | ((@cc3b +30,000))
- @cc4 The van | ((@cc4b +30,000))
- @cc5 (total) For the // creditors | ((@cc5b 150,000))
```

On the day that the store files, [ti1] everybody has to stop. [aa0] That's called [aa0b] the automatic stay, and no judge has to order it. [aa1] Lawsuits stop, and so do letters and calls. [aa2] Nobody can take the collateral, not even the bank. [aa3] And when a person goes bankrupt, nobody can take money from their pay. [not] What does it [ti2] not stop? [bb1] [bb1b] Criminal cases go on, even against the same person. [bb2] And [bb2b] child support and alimony still have to be paid. [rel] What if the bank [ti4] can't wait? [dd7] The equipment is sitting in a closed store, and every month, it [dd7b] loses value. [dd8] The bank can't just take it, but it can [dd8b] ask the court. [dd9] That's called [dd9b] relief from the stay. [all] So what does the trustee [ti3] have now? [cc1] There was [cc1b] $50,000 of cash. [cc2] Kodiak gives back [cc2b] $40,000, [cc3] and Victor [cc3b] $30,000. [cc4] The van is worth [cc4b] $30,000. [cc5] That's [cc5b] $150,000 for the creditors, three times as much as before.

## On one screen (recap)

```screen
# __@ti1 Who got it__, and how long ago?
recap
- @dd1 :store: A creditor | __@dd1b* 90 days__, for an old debt
- @dd2 :user: An insider | __@dd2b* 1 year__
- @dd3 :gift: A gift, or far too little | __@dd3b* 2 years__
- @dd4 :shield-check: Safe | __@dd4b* Fully secured, on the spot, or a usual bill__
- @dd5 :package: New goods later | __@dd5b* Subtract them__
- @dd6 :file-text: Collateral for a new loan | Perfect it within __@dd6b* 30 days__
```

So ask [ti1] who got it, and how long ago. [dd1] For a creditor with an old debt, look back [dd1b] 90 days. [dd2] For an insider, it's [dd2b] a year. [dd3] For a gift, or a sale for far too little, it's [dd3b] two years. [dd4] A payment is safe when the creditor was [dd4b] fully secured, was paid on the spot, or got a usual bill paid as usual. [dd5] If a creditor ships new goods later, [dd5b] subtract them. [dd6] And when a loan buys something, the lender has [dd6b] 30 days to perfect.

## Where to go next (outro)

[links] So Kodiak and Victor get back in line, and the nephew gives back the van. [next] In the next video, we'll leave bankruptcy, and ask when somebody who works for you is an employee, when they're a contractor, and who pays the payroll tax. [date] See you there.
