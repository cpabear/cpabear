---
number: 4.6
title: Payments a bankruptcy trustee // can take back
subtitle: Preferences, insiders, safe harbors, and the 90 days before
bear: piggy
voice: Rob
spoken: shine
links: Debtor-Creditor Relationships: the chapter, its practice questions, and a simulation
---

## Stopping a last-minute rush (hook)

```screen
# Before filing, debtors try to pay __@ti1 favorite creditors__
[left 38]
image trustee-clawback-hook 1:1 w=480
[right]
big @h1 The trustee can __@h1b* reach back in time__
list plain
- @h2 Pull back unfair payments // made __@h2b* before bankruptcy__
- @h3 Undo gifts and bargain sales // to __@h3b* family and friends__
--- @wf
# Clawbacks protect __@ti2 the priority waterfall__
[left 46]
image bankruptcy-waterfall 16:9 w=640
[right]
big @w1 Bankruptcy is __@w1b* not a race__
list plain
- @w2 Recovered cash returns // to __@w2b* the bankruptcy estate__
- @w3 Then creditors share in __@w3b strict legal order__
```

Right before a failing company files for bankruptcy, owners often rush to pay [ti1] favorite creditors or shift assets to relatives. [h1] Federal bankruptcy law lets the trustee [h1b] reach back in time [h2] to pull back unfair payments made [h2b] before filing, [h3] and undo gifts or bargain transfers to [h3b] family and friends. [wf] Those clawbacks protect [ti2] the priority waterfall. [w1] Bankruptcy is [w1b] not a race to grab cash first. [w2] Recovered property goes straight back into [w2b] the bankruptcy estate, [w3] so creditors get paid in [w3b] strict statutory order. [title] In this video, we'll draw [clocks] the three look-back clocks, walk through [preference] the five elements of a preference, and extend the clock for [insiders] insiders. Then we'll test all six preference defenses across [defenses] routine safe harbors and [newvalue] new credit and 30-day loans, look back two years for [fraud] fraudulent transfers, and finish on filing day with [stay] the automatic stay and the rebuilt estate.

## Three look-back clocks (clocks)

```screen
# Grizzly Hardware Inc. files on __@ti1 October 1, 2026__
[left 38]
image closed-office 1:1 w=480
[right]
list plain
- @g1 Voluntary Chapter 7 bankruptcy
- @g2 __@g2b* Insolvent__ since January 2025: // debts exceed fair value of assets
- @g3 A trustee reviews every transfer // made __@g3b before October 1__
--- @tl
# Count back from __@ti2 October 1, 2026__
timeline pad=40 0..30
- @t3 1 w=260 __@t3b Oct 1, 2024__ ;; 2 years back
- @t2 10 w=260 __@t2b Oct 1, 2025__ ;; 1 year back
- @t1 19 w=260 __@t1b July 3, 2026__ ;; 90 days back
- @t0 29 w=220 __@t0b Oct 1, 2026__ ;; Files Ch. 7
- @s3 span row=3 gray 1..29 Fraudulent transfers: 2 years
- @s2 span row=2 gray 10..29 Insider preferences: 1 year
- @s1 span row=1 green 19..29 __@s1b* Ordinary: 90 days__
small Not to scale: each window counts back from October 1, 2026
--- @ins
# Insolvency is presumed only for __@ti3* the last 90 days__
buckets h=200
- @i1 ![hourglass] __@i1b* Inside 90 days__
  - @i2 Debtor is __@i2b* presumed insolvent__
  - @i3 Creditor must prove solvency // to escape
- @i4 ![magnifier] __@i4b* Day 91 to 1 year (insiders)__
  - @i5 __@i5b=yellow No presumption__
  - @i6 The trustee must __@i6b* prove insolvency__ // on the payment date
```

Meet Grizzly Hardware Inc., which files voluntary Chapter 7 bankruptcy on [ti1] October 1, 2026. [g1] [g2] It has been balance-sheet [g2b] insolvent since January 2025, with debts exceeding the fair value of its assets. [g3] Now a trustee reviews every transfer Grizzly made [g3b] before October 1. [tl] Draw three look-back clocks from [ti2] [t0] [t0b] October 1, 2026. [t1] [s1] Ninety days back reaches [t1b] July 3, 2026, for [s1b] ordinary preferences. [t2] [s2] One year back reaches [t2b] October 1, 2025, for insider preferences. [t3] [s3] Two years back reaches [t3b] October 1, 2024, for fraudulent transfers. [ins] Watch who proves insolvency: it is presumed only for [ti3] the last 90 days. [i1] [i1b] Inside 90 days, [i2] the debtor is [i2b] presumed insolvent, [i3] so the creditor must prove solvency to escape. [i4] From [i4b] Day 91 to one year for an insider, [i5] there is [i5b] no presumption, [i6] so the trustee must [i6b] prove insolvency on that date.

## What makes a payment a preference (preference)

```screen
# A preference needs __@ti1 five elements__
list numbers
- @e1 Transfer to or for __@e1b* a creditor__
- @e2 On an __@e2b* existing (antecedent) debt__
- @e3 Made while the debtor was __@e3b* insolvent__
- @e4 Within __@e4b* 90 days__ before filing (1 year for insiders)
- @e5 Gives the creditor __@e5b* more than Chapter 7__ would pay
--- @kod
# Kodiak Supply Co. gets paid __@ti2 $40,000__
[left 48]
doc Overdue invoice ;; Kodiak Supply Co.
- (hl@k1b) @k1 Paid | Aug 15 (47 days)
- (hl@k2b) @k2 Amount | $40,000 unsecured
- (hl@k3b) @k3 Status | 6 months overdue
[right]
list plain
- @k4 Paid after a threat to sue, // inside the __@k4b 90-day clock__
- @k5 General unsecured creditors // get only __@k5b 25%__ in Chapter 7
--- @stk
# Kodiak Supply Co. beat Chapter 7 by __@ti3 $30,000__
stack @c1 max=40000 What Kodiak Supply Co. grabbed on August 15
- @c2 green 40000 __@c2b* $40,000__ ;; Paid 100%
stack @c3 max=40000 What Chapter 7 would have paid (25%)
- @c4 gray 10000 __@c4b $10,000__ ;; Its pro-rata share
- @c5 (hatch) 30000 $30,000 ;; Unpaid shortfall
text @c6 All five elements met: trustee claws back __@c6b* all $40,000__
--- @bak
# Kodiak Supply Co. does not lose __@ti3b its whole claim__
[left 38]
image money-back 1:1 w=460
[right]
list plain
- @z1 A preference is __@z1b not a penalty__ // for collecting a real debt
- @z2 Kodiak Supply Co. returns the // __@z2b $40,000__ to the estate
- @z3 Then it rejoins the unsecured line // to collect its __@z3b* pro-rata share__
--- @may
# Change the date to __@ti4 May 1__
timeline pad=40 -170..15
- @m1 -153 w=300 __@m1b May 1, 2026__ ;; 153 days before
- @m2 -90 w=240 __@m2b July 3__ ;; 90-day line
- @m3 0 w=200 Oct 1 ;; Filing
- @m4 span green -90..0 90-day window
note @m5 Paid on May 1 to an unrelated supplier? __@m5b* Safe__: outside 90 days
```

What turns a real debt payment into a preference? Count [ti1] five elements. [e1] A transfer to [e1b] a creditor, [e2] on an [e2b] existing debt, [e3] while [e3b] insolvent, [e4] within [e4b] 90 days before filing or one year for an insider, [e5] giving the creditor [e5b] more than Chapter 7 would pay. [kod] Test Kodiak Supply Co. [k1] On [k1b] August 15, 47 days before filing, [k2] Grizzly paid Kodiak [ti2] [k2b] $40,000 on an unsecured invoice [k3] [k3b] six months overdue. [k4] It came right after a threat to sue, inside the [k4b] 90-day clock, [k5] while unsecured creditors get only [k5b] 25% in Chapter 7. [stk] Compare the bars. [c1] [c2] Kodiak took [c2b] all $40,000 on August 15. [c3] In Chapter 7, [c4] 25% is only [c4b] $10,000, [c5] so Kodiak beat the waterfall by [ti3] $30,000. [c6] All five elements fit, so the trustee claws back [c6b] all $40,000. [bak] Remember that Kodiak does not lose [ti3b] its whole claim. [z1] A preference is [z1b] not a punishment for collecting a real bill. [z2] Kodiak returns the [z2b] $40,000 to the estate, [z3] then files a general unsecured claim to share [z3b] pro rata with other vendors. [may] Shift one fact: move payment to [ti4] [m1] [m1b] May 1, 153 days before filing. [m2] [m3] [m4] Outside [m2b] July 3 for an unrelated supplier, [m5] it is [m5b] safe.

## One full year for insiders (insiders)

```screen
# Who counts as an __@ti1* insider__?
cards h=200
- @n1 ![boss] __@n1b* Officers and // directors__ ;; People who run // the company
- @n2 ![family] __@n2b* Relatives__ ;; Family of the debtor // or its officers
- @n3 ![office] __@n3b* Affiliates__ ;; Related companies // or controlling owners
--- @vic
# President Victor gets repaid __@ti2 $30,000__
[left 38]
image boss 1:1 w=480
[right]
list plain
- @v1 March 1, 2026: __@v1b 214 days__ // before filing (about 7 months)
- @v2 Unsecured loan of __@v2b $30,000__ // repaid in full
- @v3 Outside 90 days, yet __@v3b=yellow inside 1 year__
--- @fk
# Test Victor's Day 214 payment
fork
- @q1 Is Victor an __@q1b* insider__ // paid within 1 year? | @q1c No > Safe (outside 90 days)
- @q2 Did the trustee prove // __@q2b* insolvency__ on March 1? | @q2c No > Safe from preference
- @q3 (end) Trustee claws back __@q3b* $30,000__
```

Insiders see trouble months before outside vendors do, so the clock stretches to one year. Who counts as an [ti1] insider? [n1] [n1b] Officers and directors who run the business. [n2] [n2b] Relatives of the debtor or its executives. [n3] And [n3b] affiliates like related companies or controlling owners. [vic] Look at Victor, Grizzly's president. [v1] On March 1, [v1b] 214 days before filing, [v2] Grizzly repaid Victor's [ti2] [v2b] $30,000 unsecured loan in full. [v3] An outside supplier paid on March 1 keeps it, yet Victor is an officer [v3b] inside one year. [fk] Walk down the path for Day 214. [q1] Is Victor an [q1b] insider paid within one year? [q1c] Yes. [q2] Because Day 214 sits past 90 days, did the trustee prove [q2b] insolvency on March 1? [q2c] Yes, Grizzly was insolvent since January 2025. [q3] So the trustee claws back [q3b] $30,000 from Victor.

## Payments the trustee cannot touch (defenses)

```screen
# First safe harbor: __@ti1* fully secured creditors__
[left 38]
image banker 1:1 w=480
[right]
list plain
- @d1 August 20: Grizzly Hardware Inc. pays // Polar Bank __@d1b $25,000__
- @d2 Loan is secured by equipment // worth __@d2b $35,000__
- @d3 Polar Bank would get __@d3b 100% anyway__ // in Chapter 7
big @d4 Not a preference: __@d4b* safe__
--- @und
# Watch out when a lender is __@ti1a=yellow undersecured__
[left 38]
image tilted-scale 1:1 w=460
[right]
list plain
- @u1 Suppose Polar Bank's loan is // __@u1b $35,000__, collateral only __@u1c $20,000__
- @u2 The extra __@u2b=yellow $15,000__ is unsecured
- @u3 Paying that unsecured slice inside // 90 days __@u3b=yellow* can be a preference__
--- @cod
# Second safe harbor: __@ti1b* contemporaneous exchange__
[left 38]
image cash 1:1 w=480
[right]
list plain
- @x1 September 10: Panda Lumber Inc. // receives __@x1b $12,000__ cash on delivery
- @x2 Fresh lumber enters the store // __@x2b at the same time__
- @x3 New value for cash, not // __@x3b=yellow an old debt__: safe
--- @ord
# Third safe harbor: __@ti2* ordinary course of business__
[left 38]
image bills 1:1 w=480
[right]
list plain
- @o1 September 15: Grizzly Hardware Inc. // pays its __@o1b $6,000__ electric bill
- @o2 Paid on its regular __@o2b 30-day cycle__
- @o3 Contrast Kodiak Supply Co.: // __@o3b=yellow 6 months late__, threat to sue
--- @dom
# Fourth safe harbor: __@ti2b* domestic support__
[left 38]
image family 1:1 w=460
[right]
list plain
- @f1 Applies to __@f1b individual debtors__
- @f2 Bona fide __@f2b* alimony and child support__ // can never be clawed back
- @f3 Protects families from losing // court-ordered support
--- @tbl
# Four 90-day checks, __@ti3 side by side__
table Creditor | Why it was paid | Clawed back?
- @r1 Kodiak Supply Co. ($40,000) | 6 months late; threat to sue | @r1b! __@r1c=yellow* Yes ($40,000)__
- @r2 Polar Bank ($25,000) | Fully secured ($35,000 gear) | @r2b! __@r2c* No__
- @r3 Panda Lumber Inc. ($12,000) | Cash on delivery for lumber | @r3b! __@r3c* No__
- @r4 Electric utility ($6,000) | Routine monthly bill | @r4b! __@r4c* No__
```

Not every 90-day check comes back. Four routine safe harbors protect fair payments. [d1] First, a [ti1] fully secured creditor. On August 20, Grizzly paid Polar Bank [d1b] $25,000 [d2] on a loan backed by [d2b] $35,000 of equipment. [d3] Polar Bank would collect [d3b] 100% from its collateral in Chapter 7 anyway, [d4] so it is [d4b] safe. [und] Watch out if a lender is [ti1a] undersecured. [u1] If Polar Bank were owed [u1b] $35,000 on equipment worth only [u1c] $20,000, [u2] the extra [u2b] $15,000 is unsecured, [u3] and paying that unsecured portion inside 90 days [u3b] can be a preference. [cod] Second, a [ti1b] contemporaneous exchange for new value. [x1] On September 10, Grizzly paid Panda Lumber Inc. [x1b] $12,000 cash on delivery. [x2] Fresh lumber arrived [x2b] at the same time, [x3] not paying [x3b] an old debt, so the estate stayed whole. [ord] Third, the [ti2] ordinary course of business. [o1] On September 15, Grizzly paid its [o1b] $6,000 electric bill [o2] on its normal [o2b] 30-day cycle: safe. [o3] Contrast Kodiak Supply Co., paid [o3b] six months late after threatening to sue. [dom] Fourth, [ti2b] domestic support. [f1] For an [f1b] individual debtor, [f2] bona fide [f2b] alimony and child support stay safe, [f3] protecting family support. [tbl] Review [ti3] all four 90-day checks. [r1] Kodiak? [r1b] [r1c] Clawed back. [r2] Polar Bank? [r2b] [r2c] Safe. [r3] Panda Lumber? [r3b] [r3c] Safe. [r4] Electric utility? [r4b] [r4c] Safe.

## New credit and the 30-day loan rule (newvalue)

```screen
# Fifth defense: __@ti1 Kodiak Supply Co.__ ships new goods
[left 38]
image packages 1:1 w=480
[right]
list plain
- @n1 August 15: receives __@n1b $40,000__ // preferential payment
- @n2 September 1: ships __@n2b* $15,000__ // of new unpaid inventory on credit
- @n3 The new goods replenished // __@n3b the bankruptcy estate__
--- @nv
# __@ti2* Subsequent new value__ reduces the clawback
bridge h=410 $
- @b1 (start) August 15 preference | ((@b1b=black 40,000))
- @b2 Sept 1 unpaid new inventory | ((@b2b -15,000))
- @b3 (total) Net trustee clawback | ((@b3b 25,000))
text @b4 Order matters: the new credit must come __@b4b* after__ the preference
--- @pm1
# Sixth defense: an __@ti3* enabling loan (PMSI)__
[left 38]
image loader 1:1 w=480
[right]
list plain
- @k1 Koala Finance Corp. lends __@k1b $20,000__ // so Grizzly Hardware Inc. buys a loader
- @k2 Takes a __@k2b* purchase money // security interest__ (PMSI) in the loader
- @k3 The new asset adds fresh value // to the business
small PMSI: Purchase money security interest
--- @pm2
# Perfect the PMSI within __@ti3b* 30 days__ of possession
timeline pad=40 0..45
- @p1 5 w=240 __@p1b Aug 5__ ;; Receives loader
- @p2 25 w=300 __@p2b Aug 25__ ;; Day 20: perfected
- @p3 35 w=240 __@p3b Sept 4__ ;; Day 30 limit
- @p4 span green 5..35 __@p4b* 30-day PMSI safe harbor__
note @p5 Perfected on Day 20: __@p5b* safe__; waiting 40 days exposes the lien
small PMSI: Purchase money security interest
```

Two more defenses catch candidates who stop early. [n1] Suppose after [ti1] Kodiak received [n1b] $40,000 on August 15, [n2] it shipped [n2b] $15,000 of fresh unpaid inventory on credit on September 1. [n3] Those goods replenished [n3b] the bankruptcy estate, encouraging suppliers to keep shipping to troubled firms. [nv] Under [ti2] subsequent new value, [b1] start with [b1b] $40,000, [b2] subtract [b2b] $15,000 of unpaid new inventory, [b3] and the net clawback drops to [b3b] $25,000. [b4] Watch the order: goods shipped before August 15 never count; new credit must come [b4b] after the preference. [pm1] The sixth defense covers an [ti3] enabling loan, a PMSI. [k1] Koala Finance Corp. lends [k1b] $20,000 so Grizzly buys a new skid-steer loader, [k2] taking a [k2b] purchase money security interest in it. [k3] Because the loan brings a new asset in, bankruptcy protects timely perfection. [pm2] Watch the [ti3b] 30-day bankruptcy window from possession. [p1] Grizzly takes delivery on [p1b] August 5. [p4] The [p4b] 30-day safe harbor runs to [p3] [p3b] September 4. [p2] Koala files on [p2b] August 25, Day 20, [p5] so the lien is [p5b] safe; waiting 40 days lets the trustee avoid that late perfection.

## Two years for fraudulent transfers (fraud)

```screen
# A gift 20 months earlier is still __@ti1 inside 2 years__
[left 38]
image cheap-truck 1:1 w=480
[right]
list plain
- @f1 February 10, 2025: __@f1b nearly 20 months__ // before filing
- @f2 Outside 90 days, and // __@f2b outside 1 year__
- @f3 Grizzly Hardware Inc. gives a // __@f3b $30,000__ van to the owner's nephew
big @f4! Trustee recovers the van: // __@f4b* fraudulent transfer__
--- @pvf
# Preference versus __@ti1b* fraudulent transfer__
svg h=380
<g data-at="x1"><picture name="invoice" x="280" y="210" width="210" height="190" /><text x="280" y="270" text-anchor="middle" font-weight="500" hl="x1b*">Preference</text><text class="ax" x="280" y="314" text-anchor="middle">Pays real debt (90d / 1y)</text></g>
<g data-at="x2"><picture name="cheap-truck" x="1220" y="210" width="210" height="190" /><text x="1220" y="270" text-anchor="middle" font-weight="500" hl="x2b*">Fraudulent transfer</text><text class="ax" x="1220" y="314" text-anchor="middle">Drains value (2 years)</text></g>
<road y="120" from="450" to="1050" data-at="x3" />
<text data-at="x3" x="750" y="76" text-anchor="middle" hl="x3b">Different wrongs, different clocks</text>
--- @two2
# Two ways a transfer is __@ti2* fraudulent__
buckets h=200
- @u1 ![handcuffs] __@u1b* Actual fraud__
  - @u2 Intent to hinder, delay, // or defraud creditors
  - @u3 Counts __@u3b* even if solvent__
- @u4 ![scale] __@u4b* Constructive fraud__
  - @u5 __@u5b* Less than reasonably // equivalent value__
  - @u6 Made while __@u6b* insolvent__ // (no evil intent needed)
--- @ftb
# Three 2025 transfers, __@ti3 three answers__
table Transfer made 20 months before filing | Value received | Clawed back?
- @a1 Gift of $30,000 van to nephew | $0 | @a1b! __@a1c=yellow* Yes__
- @a2 Sale of $30,000 van to nephew for $3,000 | $3,000 (far below value) | @a2b! __@a2c=yellow* Yes__
- @a3 Sale of warehouse at full market value | Full fair value | @a3b! __@a3c* No__
```

Now look past the one-year clock. [f1] On February 10, 2025, [f1b] nearly 20 months before filing, [f2] well [f2b] outside one year, [f3] Grizzly gave a [f3b] $30,000 van to the owner's nephew for nothing. [f4] Because it sits [ti1] inside two years, the trustee recovers it as a [f4b] fraudulent transfer. [pvf] Keep [ti1b] these two wrongs apart. [x1] A [x1b] preference pays a real creditor on a real debt inside 90 days or one year. [x2] A [x2b] fraudulent transfer drains value out of the business inside two years. [x3] [x3b] Different wrongs carry different clocks. [two2] A two-year transfer is [ti2] fraudulent in two ways. [u1] [u1b] Actual fraud means [u2] intent to hinder, delay, or defraud creditors, [u3] and counts [u3b] even if the debtor was solvent. [u4] [u4b] Constructive fraud catches family gifts and bargain sales without proving bad intent: [u5] [u5b] less than reasonably equivalent value [u6] while [u6b] insolvent. [ftb] Test [ti3] three 2025 transfers while insolvent. [a1] Gifting the $30,000 van for zero? [a1b] [a1c] Clawed back. [a2] Selling it for $3,000? Far below fair value, so [a2b] [a2c] clawed back. [a3] Selling an old warehouse to a good-faith buyer at full market value? [a3b] [a3c] Safe, because full fair value replaced the asset.

## The automatic stay and the estate (stay)

```screen
# On October 1, __@ti1* the automatic stay__ stops collection
[left 38]
image shield 1:1 w=480
[right]
list ticks
- (x@s1) @s1 Lawsuits, calls, and __@s1b collection letters__
- (x@s2) @s2 __@s2b* Repossessions__ and foreclosures // (even secured Polar Bank)
- (x@s3) @s3 Existing judgments and __@s3b wage garnishments__
--- @exc
# Two actions the stay __@ti1b=yellow never stops__
cards h=230
- @e1 ![handcuffs] __@e1b* Criminal cases__ ;; Criminal prosecutions // continue without permission
- @e2 ![family] __@e2b* Domestic support__ ;; Alimony and child support // collection keeps going
--- @br
# Clawbacks rebuild __@ti2 the bankruptcy estate__
bridge h=420 $
- @b1 (start) Estate cash on filing day | ((@b1b=black 50,000))
- @b2 Kodiak Supply Co. preference | ((@b2b +40,000))
- @b3 Victor insider loan | ((@b3b +30,000))
- @b4 Nephew's van recovered | ((@b4b +30,000))
- @b5 (total) Total estate for waterfall | ((@b5b 150,000))
--- @flw
# Now every dollar flows __@ti3 in legal order__
[left 46]
image bankruptcy-waterfall 16:9 w=640
[right]
list plain
- @w1 Secured collateral paid first
- @w2 Priority claims paid next, // __@w2b* in full by rank__
- @w3 General unsecured creditors // share what remains __@w3b* pro rata__
```

Finally, watch filing day. The instant Grizzly files on October 1, without a court order, [ti1] the automatic stay halts collection. [s1] Lawsuits, calls, and [s1b] collection letters stop at once. [s2] [s2b] Repossessions and foreclosures stop too, even for secured Polar Bank until the court grants relief. [s3] Existing judgments and [s3b] wage garnishments freeze as well. [exc] Narrow exceptions [ti1b] keep going without court permission: [e1] [e1b] criminal prosecutions, [e2] and [e2b] domestic support like alimony and child support, plus routine tax audits. [br] Now see how clawbacks [ti2] rebuild the estate, using our original transfers. [b1] Grizzly started with [b1b] $50,000 in cash. [b2] Pulling back Kodiak's [b2b] $40,000 preference, [b3] Victor's [b3b] $30,000 insider loan, [b4] and the nephew's [b4b] $30,000 van [b5] triples the estate to [b5b] $150,000. [flw] That $150,000 flows down the waterfall [ti3] in legal order: [w1] secured claims from collateral, [w2] priority claims [w2b] in full by statutory rank, [w3] and general unsecured creditors sharing what remains [w3b] pro rata.

## Trustee clawbacks, on one screen (recap)

```screen
# Check the clock, the insider, and __@ti1 the six defenses__
recap
- @r1 :clock: Ordinary preference | Within __@r1b* 90 days__ (insolvency presumed)
- @r2 :user: Insider preference | Within __@r2b* 1 year__ (trustee proves)
- @r3 :shield: Safe 90-day payments | __@r3b* Secured__, cash, ordinary, support
- @r4 :package: New value and PMSI | __@r4b* Later credit__ offsets; PMSI in __@r4c* 30 days__
- @r5 :alert-triangle: Fraudulent transfer | Within __@r5b* 2 years__: fraud or under value
- @r6 :hand: Automatic stay | Halts collection; __@r6b* criminal & support__ go on
small PMSI: Purchase money security interest
```

Put every rule on one screen: check the clock, check for insiders, and check [ti1] the six defenses. [r1] Ordinary preferences look back [r1b] 90 days with insolvency presumed. [r2] Insider preferences look back [r2b] one year, with the trustee proving insolvency past 90 days. [r3] Inside 90 days, payments to [r3b] fully secured creditors, cash exchanges, ordinary bills, and domestic support stay safe. [r4] [r4b] Subsequent unpaid credit offsets a preference, and a PMSI stays safe if perfected within [r4c] 30 days. [r5] Fraudulent transfers reach back [r5b] two years for actual fraud or less than equivalent value while insolvent. [r6] And on filing day, the automatic stay halts collection while [r6b] criminal cases and domestic support keep going.

## Where to go next (outro)

Before you label any pre-bankruptcy payment a clawback, check which clock it sits on and run through the six defenses. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Next, we leave bankruptcy behind and look at how federal law tells an employee from an independent contractor, and who pays the payroll tax. [date] See you there.
