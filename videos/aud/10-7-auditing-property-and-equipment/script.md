---
number: 10.7
title: Property and equipment: // work the rollforward
subtitle: Test what moved, and then look for what did not
bear: bicycle
voice: Gillian
spoken: shine
links: Auditing Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Most of it was here last year (hook)

```screen
# What is __@ti1* a rollforward__?
[left 38]
image three-trucks 1:1 w=500
[right]
big @ppe Property and equipment __@ppe2 stay for years__
text @mst Most of it was __@mst2 audited last year__
list plain
- @f1 Start with __@f1+0.4 last year's balance__
- @f2 Add what was __@f2+0.4 bought__
- @f3 Take off what was __@f3+0.5 sold__
- @f4 Do you get __@f4+0.3* this year's balance__?
--- @wc
# Two rollforwards that __@ti2=yellow didn't agree__
logo worldcom
[left 38]
image phone-tower 1:1 w=440
[right]
columns h=330 w=700
- @w1 gray Its auditor's | ((@w1b=black $2.7 billion))
- @w2 dark WorldCom's own | ((@w2b=black $5.6 billion))
text @w3 "...__@w3b=line a difference of $2.9 billion__"
small @cip Out of construction in progress, first nine months of 2001. // WorldCom, Report of the Special Investigative Committee, March 31, 2003
--- @ask
# __@ti3=yellow Nobody__ seems to have asked why
logo worldcom
[left 38]
image no-review 1:1 w=480
[right]
list
- (x@as1) @as1 No sign that anyone __@as1+0.7=yellow asked about it__
- (x@as2) @as2 No papers __@as2+0.4=yellow behind the additions__
- (x@as3) @as3 "__@as3b=line only a handful__" of projects tested
text @kn The report found __@kn+0.4* no evidence__ // that the auditor knew about the fraud
```

Trucks, buildings, and machines: [ppe] property and equipment [ppe2] stay with a company for years. So [mst] most of this year's balance was there last year, and it's [mst2] already been audited. That's why we work [ti1] a rollforward. [f1] We start with last year's balance, [f2] add what was bought, [f3] take off what was sold, [f4] and see if we get this year's balance. [wc] But it only helps if you follow up on it. WorldCom was a giant phone company. In 2001, it put ordinary expenses into [cip] its account for property that was still being built. [w1] Its auditor's rollforward had [w1b] $2.7 billion moving out of that account. [w2] The company's own had [w2b] $5.6 billion. So the two [ti2] didn't agree. A report for the company's board called it, quote, [w3] [w3b] "a difference of $2.9 billion." [ask] And [ti3] nobody seems to have asked why. [as1] The investigators found no sign of it. [as2] They also found no papers behind the costs that had been added, [as3] and they said that the auditor had tested, quote, [as3b] "only a handful" of the projects. [kn] They found no evidence that the auditor knew about the fraud. [title] In this video, we'll work the rollforward for a security company. We'll test [bought] what it bought, [both] ask if a repair is an asset, and test [sold] what it sold. We'll look for [gone] what nobody recorded, and ask [own] who owns it all. Then we'll check [dep] the depreciation, [imp] and see what to do when an asset loses its value.

## It adds up, and it's still wrong (roll)

```screen
# Sloth Security __@ti1 watches buildings__
[left 38]
image alarm-watch 1:1 w=500
[right]
big @cl Our client: Sloth Security
list plain
- @cl1 __@cl1+0.2 Cameras__ and screens
- @cl2 __@cl2+0.2 Vans__ for its guards
- @cl3 __@cl3+0.2 A building__ of its own
--- @br
# The rollforward __@ti2 adds up__
bridge h=440 max=2850000 $
- @b1 (start) Last year | 2400000
- @b2 Bought | +450000
- @b3 Sold, // at cost | -120000
- @b4 (total) green This year | 2730000
--- @ends
# What do we __@ti3 agree it to__?
table Sloth Security's rollforward | Our work
- @e1 Last year's balance, $2,400,000 | __@e1+1.4* Last year's audited statements__
- @e2 Bought, $450,000 | Test it
- @e2+0.3 Sold, at a cost of $120,000 | Test it
- @e3 This year's balance, $2,730,000 | __@e3+0.8* The general ledger__
text @e4 Accumulated depreciation, too: __@e5 add the expense__, // and take off what __@e6 went with the assets sold__
```

Our client is [cl] Sloth Security. It [ti1] watches other companies' buildings. [cl1] It has cameras and screens, [cl2] vans for its guards, [cl3] and a building of its own. [br] [b1] Last year, all of that came to $2,400,000. [b2] This year, Sloth says that it bought $450,000, [b3] and sold vans that had cost $120,000. That's their cost, not their price. [b4] That makes $2,730,000. So it [ti2] adds up. And it's still wrong, in two places. We'll find both. [ends] First, [ti3] agree both ends. [e1] The balance that we start with has to be in last year's audited statements. [e3] And the balance at the end has to be in this year's general ledger. [e2] The two amounts in the middle are the ones that we test. [e4] Accumulated depreciation has its own rollforward, too. [e5] Add this year's expense, [e6] and take off what went with the assets that were sold.

## What did it buy? (bought)

```screen
# $450,000 for __@ti1 a control desk__
[left 54]
doc Vendor invoice ;; To Sloth Security
- @i1 Desk, screens, and cameras | __@i1+1.6 $425,000__
- @i2 Freight | __@i2+0.4 10,000__
- @i3 Installation | __@i3+0.6 15,000__
- (total) @i4 Total | ((@i4+0.4 $450,000))
[right]
note @i5 The cost of an asset ;; Everything it takes to get it __@i5+1.2* ready to use__
--- @three
# __@ti2 Three questions__ for each big purchase
cards h=250
- @q1 ![signs-report] Was it approved? ;; __@q1+1.4 A signed request__, or a vote
- @q2 ![invoice] What did it cost? ;; __@q2+1.0 The invoice__, and the payment
- @q3 ![control-gear] Is it there? ;; __@q3+0.8* Go and look__
text @q4 We start with what is on the books, so this tests __@q5* existence__
--- @life
# How is it __@ti3 set up in the books__?
[left 38]
image ledger 1:1 w=460
[right]
list ticks
- @l1 In the right __@l1+0.3 class__
- @l2 With __@l2+0.3 a sensible life__: // seven years, like its other cameras
- @l3 Depreciated from the day // it was __@l3+0.7* ready to use__
```

So what did Sloth buy? [i1] There's one big invoice, for [ti1] a new control desk, with its screens and cameras. The equipment was $425,000, [i2] the freight was $10,000, [i3] and it cost $15,000 to install. [i4] All $450,000 belongs in the asset, [i5] because its cost is everything it takes to get it ready to use. [three] For each big purchase, we ask [ti2] three questions. [q1] Was it approved? We look for a signed request, or a vote by the board. [q2] What did it cost? We vouch it to the invoice, and to the payment. [q3] And is it there? We go and look at it. [q4] We started with what's on the books, so this tests [q5] existence. [life] Then we check how it's [ti3] set up in the books. [l1] Is it in the right class? [l2] Does its life make sense? Sloth uses seven years, like it does for its other cameras. [l3] And did depreciation begin when the desk was ready to use?

## Is it an asset, or a repair? (both)

```screen
# __@ti1 The mistake__ can go both ways
table What went wrong | Assets | Income
- @s1 A repair, booked as an asset | @s1b __@s1b+0.3=yellow Too high__ | @s1c __@s1c+0.2=yellow Too high__
- @s2 An asset, booked as a repair | @s2b __@s2b+0.3=yellow Too low__ | @s2c __@s2c+0.2=yellow Too low__
text @s3 This year. Later, depreciation __@s3+0.8 turns it around__
--- @rule
# So which one __@ti2 is it__?
buckets h=200
- @u1 ![cooling-unit] An asset
  - @u2 It lasts __@u2+0.2* longer__
  - @u3 Or it can __@u3+0.2* do more__
  - @u4 Or it works __@u4+0.2* better__
- @u5 ![truck-repair] An expense
  - @u6 It only __@u6+0.3=yellow* keeps it running__
--- @list
# Look for repairs __@ti3 in the additions__
[left 54]
doc Additions this year ;; Grizzly Inc.
- @p1 New truck | $80,000
- @p2 New forklift | 40,000
- @p3 Engine repair, truck 3 | __@p3+0.7=yellow* 6,000__
[right]
note @p4 Not an asset ;; It keeps an old truck running, so it's __@p4+1.6* an expense__
--- @exp
# And look for assets __@ti4 in the repairs__
[left 54]
doc Repairs expense ;; Sloth Security
- @h1 Oil and filters | $2,100
- @h2 A door lock | 640
- @h3 Paint | 3,800
- @h4 Heating and cooling | __@h4+0.9=yellow* 75,000__
[right]
image cooling-unit 1:1 w=440
[full]
text @h5 An asset is missing from the books, so this tests __@h6* completeness__
--- @fix
# How do you __@ti5 fix it__?
journal December 31
- @j1 Dr __@j1+0.3 Building improvements__ | 75,000
- @j2 Cr __@j2+0.4 Repairs and maintenance expense__ | 75,000
text @j3 The new system needs __@j3+0.5* depreciation__, too
```

Next, is it an asset, or a repair? [ti1] The mistake can go both ways. [s1] If you book a repair as an asset, [s1b] assets are too high, [s1c] and so is this year's income. [s2] If you book an asset as a repair, [s2b] assets are too low, [s2c] and so is income. [s3] In later years, the depreciation turns it around. [rule] So [ti2] which one is it? Ask what you got for the money. [u1] If the work makes something [u2] last longer, [u3] or lets it do more, [u4] or makes it work better, it's an asset. [u5] And if it [u6] only keeps it running the way it did before, it's an expense. [list] To find a repair in the assets, read [ti3] the additions, and the bills behind them. This list is from another client, Grizzly. [p1] A new truck is fine, [p2] and so is a forklift. [p3] But an engine repair, for $6,000? [p4] That only keeps an old truck running, so it's an expense. [exp] To find an asset in the repairs, read [ti4] the repairs, and look for anything big. At Sloth, there's [h1] oil, [h2] a door lock, [h3] some paint, [h4] and a new heating and cooling system, for $75,000. That will last for years. [h5] It's an asset that's missing from the books, so this tests [h6] completeness. And it's Sloth's first mistake. [fix] So how do you [ti5] fix it? [j1] Debit building improvements for $75,000, [j2] and credit repairs expense. [j3] The new system needs some depreciation, too, from the day it started running.

## What did it sell? (sold)

```screen
# Sloth Security sold __@ti1 its old vans__
[left 34]
image old-vans 1:1 w=450
[right]
table tight The vans | Amount
- @v1 Cost | $120,000
- @v2 Depreciation, to January 1 | -80,000
- @v3 Depreciation, this year | __@v3+0.8=yellow* -10,000__
- (total) @v4 Carrying amount | 30,000
- @v5 Sold for | 34,000
- (double) @v6 Gain | ((@v6+0.4 $4,000))
--- @ent
# Everything about them __@ti2 comes off the books__
journal The day of the sale
- @n1 Dr __@n1+0.2 Cash__ | 34,000
- @n2 Dr __@n2+0.3 Accumulated depreciation__ | 90,000
- @n3 Cr __@n3+0.2 Vans__ | 120,000
- @n4 Cr __@n4+0.3 Gain on sale of vans__ | 4,000
--- @skip
# What if it __@ti3=yellow forgets this year__?
table The same sale | With this year | Without it
- @k1 Carrying amount | $30,000 | __@k1b=yellow $40,000__
- @k2 Sold for | 34,000 | 34,000
- (total) @k3 Gain, or loss | __@k3+0.3* $4,000 gain__ | __@k3b=yellow* $6,000 loss__
text @k4 So we __@k4+0.3 work it out again__, and check who __@k4b approved the sale__
```

What did Sloth sell? [ti1] Its old vans. [v1] They cost $120,000. [v2] On January 1, they had $80,000 of depreciation. [v3] And they had another $10,000 this year, up to the day of the sale. [v4] So their carrying amount was $30,000. [v5] They sold for $34,000, [v6] and the gain is $4,000. [ent] In the entry, everything about the vans [ti2] comes off the books. [n1] Cash comes in, $34,000. [n2] All of their depreciation goes away, $90,000, [n3] and so does their cost, $120,000. [n4] And what's left, $4,000, is the gain. [skip] Now, what if Sloth [ti3] forgets this year's depreciation? [k1] Then the vans look like they're still at [k1b] $40,000. [k2] The price is the same, $34,000. [k3] So a $4,000 gain [k3b] turns into a $6,000 loss. [k4] That's why we work it out again ourselves. And we check [k4b] who approved the sale.

## What did nobody record? (gone)

```screen
# The __@reg register__ __@ti1=yellow says they're here__
[left 38]
image new-cameras 1:1 w=490
[right]
big @c1 Old cameras: they cost $60,000
list
- (v@c2) @c2 On __@c2+0.2 the register__
- (x@c3) @c3 On __@c3+0.2=yellow* the wall__
text @c4 From the register to the floor tests __@c4+1.0* existence__
--- @clue
# What would __@ti2 make you look__?
[left 38]
image scrap-cameras 1:1 w=490
[right]
list numbers
- @d1 __@d1+0.2 New equipment__, in the old one's place
- @d2 $1,500 of __@d2+0.7 scrap money__ in other income
- @d3 The people there: __@d3+0.8* just ask them__
--- @rev
# Then __@ti3 go the other way__
[left 38]
image control-gear 1:1 w=490
[right]
list plain
- @x1 Pick something __@x1+0.3 on the floor__
- @x1b Find it __@x1b+0.3 in the register__
text @x2 That tests __@x2+0.4* completeness__
--- @new
# Now __@ti4* it's right__
bridge h=440 max=2850000 $
- @y1 (start) What Sloth // Security had | 2730000
- @y2 The heating // and cooling | +75000
- @y3 The old // cameras | -60000
- @y4 (total) green The right // cost | 2745000
```

Sloth's second mistake is harder to find, because nobody recorded anything. Sloth has [reg] a register, a list of everything that it owns. [c1] It has some old cameras on it, which cost $60,000, so the register [ti1] says they're here. [c2] They're on the list. [c3] But we go and look at the wall, and there are only new ones. [c4] Going from the register to the floor tests existence. [clue] And what would [ti2] make you look? [d1] New equipment, in a place where there used to be something else. [d2] Some scrap money in other income. Here, it was $1,500. [d3] And the people who work there. Just ask them what's gone. [rev] Then [ti3] go the other way. [x1] Pick something on the floor, such as the new desk, [x1b] and find it in the register. [x2] That tests completeness. [new] So let's fix the total. [y1] Sloth had $2,730,000. [y2] Add the $75,000 for the heating and cooling. [y3] Take off $60,000 for the cameras, and take off their depreciation, too. [y4] The right cost is $2,745,000, and [ti4] now it's right.

## Who owns it? (own)

```screen
# Seeing it doesn't prove __@ti1 who owns it__
[left 34]
image deed 1:1 w=430
[right]
table tight To test rights | We look at
- @o1 A building | __@o1+0.6* The deed__, and the tax bill
- @o2 A van | __@o2+0.6* The certificate of title__
- @o3 Equipment | __@o3+0.4* A paid invoice__ in its name
--- @lease
# And some of it may be __@ti2=yellow leased__
[left 38]
image contract 1:1 w=460
[right]
list
- (x@le1) @le1 It isn't __@le1+0.6=yellow owned property__
- (v@le2) @le2 It's a __@le2+0.3* right-of-use asset__
text @le3 So we read __@le3+0.4 the leases__, and look through __@le3b rent expense__
```

There's one more thing that a visit can't tell you. You can see it, but [ti1] who owns it? [o1] For a building, we look at the deed, and the property tax bill. [o2] For a van, it's the certificate of title. [o3] And for equipment, it's a paid invoice in Sloth's name. [lease] Some of it may be [ti2] leased. [le1] Then it isn't owned property. [le2] It's a right-of-use asset, which goes in its own place. [le3] So we read the leases, and we look through [le3b] rent expense for payments on something that we've just seen.

## Does the depreciation make sense? (dep)

```screen
# __@ti1 One class__, and one quick test
[left 48]
big @gz Grizzly Inc.
table tight Office equipment | Amount
- @t1 Cost | $500,000
- @t2 Fully depreciated | __@t2+0.7=yellow* -100,000__
- (total) @t3 Still depreciating | $400,000
small A life of five years, and __@t1b no salvage value__
[right]
eq @t4 $400,000 | @t5 ÷ 5 years | @t6 = ((@t6+0.4 **$80,000**))
text @t6b __@t6b+0.3 What we expect__
--- @bk
# The books say __@ti2=yellow $20,000 more__
stack max=100000 Grizzly Inc.'s depreciation expense, office equipment
- @bk1 green 80000 $80,000 ;; What we expect
stack max=100000
- @bk2 gray 80000 $100,000 ;; What the books say
- @bk3 dark 20000 __@bk3+0.3=yellow $20,000__ ;; On assets with nothing left
--- @liv
# Were __@ti3 the lives__ any good?
table What we see, year after year | The lives may be
- @g1 Gains when assets are sold | __@g1+0.8* Too short__
- @g2 Losses when assets are sold | __@g2+0.6* Too long__
- @g3 Old assets, fully depreciated, still in use | __@g3+1.8* Too short__
text @g4 A new life changes __@g4+0.5 this year and later years__, not the past
```

Now, does the depreciation make sense? Go back to [gz] Grizzly, and take [ti1] one class, its office equipment. [t1] It cost $500,000, and Grizzly uses a life of five years, with [t1b] no salvage value. [t2] But $100,000 of it is fully depreciated, so take that out. [t3] That leaves $400,000. [t4] Divide it [t5] by five years, [t6] [t6b] and we expect $80,000. [bk] [bk1] But [bk2] the books say $100,000. That's [ti2] $20,000 too much. [bk3] Grizzly is still taking depreciation on assets that have none left to take. [liv] And were [ti3] the lives any good? [g1] If a company keeps selling things at a gain, the lives may be too short. [g2] If it keeps selling at a loss, they may be too long. [g3] And if a lot of old equipment is fully depreciated, and still in use, that's too short again. [g4] A new life is a change in an estimate, so it changes this year and later years, not the past.

## When an asset loses its value (imp)

```screen
# __@ti1 What would warn you__?
[left 38]
image shut-cannery 1:1 w=490
[right]
list plain
- @sg1 A plant that __@sg1+0.4 stands idle__
- @sg2 A big drop in its __@sg2+0.5 market price__
- @sg3 __@sg3+0.2 Losses__, year after year
--- @step
# __@ti2 Two steps__, and two different numbers
columns h=330 $
- @p1 gray Panda Industries' // plant, on the books | 900000
- @p2 gray Cash that it will // bring in, undiscounted | 700000
- @p3 green Its // __@p5* fair value__ | 550000
list numbers
- @p2b Will it bring back what's on the books? __@p2c=yellow* No__
- @p3b Write it down to fair value: __@p4* a $350,000 loss__
--- @wrong
# What if you __@ti3=yellow use the wrong one__?
table Panda Industries' plant, $900,000 on the books | The loss
- @z1 Down to the cash, $700,000 | __@z1b=yellow* $200,000__
- @z2 Down to fair value, $550,000 | __@z2b* $350,000__
text @z3 If the cash were __@z3+1.6 $950,000__, it would __@z5 pass step one__: __@z4* no loss at all__
```

Last, an asset can lose its value. [ti1] What would warn you? [sg1] A plant that stands idle, [sg2] a big drop in its market price, [sg3] or losses, year after year. [step] Then the company tests it, in [ti2] two steps, and we check both. [p1] Say that Panda Industries has a plant on its books at $900,000. [p2] Step one: how much cash will it bring in? Don't discount it. It's $700,000. [p2b] So it won't bring back what's on the books, [p2c] and it fails. [p3] Step two uses a different number, [p5] its fair value, $550,000. [p3b] So Panda writes it down to that, [p4] and the loss is $350,000. [wrong] What if you [ti3] use the wrong number? [z1] If you stop at the cash, you get [z1b] $200,000, and that's too small. [z2] It has to be [z2b] $350,000. [z3] Now change one fact: the plant will bring in $950,000. That's more than what's on the books, [z5] so it passes step one. [z4] Then there's no loss at all, even though its fair value is lower.

## Recap (recap)

```screen
# Test what moved, and __@ti1 look for what did not__
recap
- @r1 :arrow-left-right: The rollforward | __@r1b* Agree both ends__, and test the middle
- @r2 :shopping-cart: Bought | Approved, vouched, and __@r2b* seen__
- @r3 :wrench: Asset, or repair? | Read __@r3b* the additions, and the repairs__
- @r4 :truck: Sold | Depreciation __@r4b* to the day of the sale__
- @r5 :trash-2: Gone, and not recorded | __@r5b* From the register to the floor__
- @r6 :key-round: Whose is it? | __@r6b* Deeds, titles, and invoices__
```

So test what moved, and then [ti1] look for what didn't. [r1] In a rollforward, [r1b] agree both ends, and test the middle. [r2] What was bought should be approved, vouched, [r2b] and seen. [r3] For assets and repairs, read [r3b] both lists. [r4] When something is sold, take depreciation [r4b] to the day of the sale. [r5] To find what's gone, go [r5b] from the register to the floor. [r6] And to see whose it is, look at [r6b] deeds, titles, and invoices.

## Send-off (outro)

[links] Sloth's schedule added up, and it was still wrong twice. So check the math, and then go for a walk. [next] In the next video, we'll look at how companies fake their revenue, and at the numbers that give them away.
