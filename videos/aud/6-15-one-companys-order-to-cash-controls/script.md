---
number: 6.15
title: One company's // order-to-cash controls
subtitle: Which of the seven can we count on?
bear: camera
voice: Gillian
spoken: shine
links: Risk and Control Matrices: the chapter, practice questions, and simulations
---

## Two papers about one company (hook)

```screen
# From __@ti0 an order__ to __@ti0b the cash__
cards h=220
- @s1 ![typing] __@s1 An order__ // comes in
- @s2 ![delivery-truck] The company // __@s2 ships it__
- @s3 ![invoice] It __@s3 sends a bill__
- @s4 ![cash] And the customer // __@s4* pays__
--- @pp
# We have __@ti1 two papers__ about it
buckets h=200
- @pa ![notes] The client's own story
  - @pa+1.2 How it __@pa2 says__ // that it all works
- @pb ![audit] Our notes
  - @pb+0.8 What we saw when we // __@pb2 followed one sale__
--- @two
# You need __@ti2 two answers__ about each control
cards h=230
- @q1 ![checklist] __@q1+0.4* Would it work__, if everybody // did what it says?
- @q2 ![open-gate] __@q2+0.6* Is it in use__?
```

Order to cash is everything that a company does from [ti0] the moment a customer orders something until [ti0b] the money comes in. [s1] An order comes in. [s2] The company ships it, [s3] sends a bill, [s4] and gets paid. When you audit that process, [pp] you have [ti1] two papers about it. [pa] One is the client's own story, of how it [pa2] says that it all works. [pb] The other is your own notes, from the day that you [pb2] followed one sale all the way through. [two] And for each control, you need [ti2] two answers. [q1] Would it work, if everybody did what it says? [q2] And is it really in use? [title] In this video, we'll meet [seven] a company with seven controls. We'll go through [computer] the two that the system does, [credit] the credit check, [credits] what the clerks can do, [report] a report that nobody reads, and [lasttwo] the last two. Then we'll turn [sideways] our answers into a plan, and ask [size] how bad it could get.

## Meet Bear Co. (seven)

```screen
# Bear Co. sells __@ti1 to about 600 stores__
[left 38]
image camp-gear 1:1 w=500
[right]
list plain
- @y1 They all buy __@y1+0.3 on credit__
- @y2 $66 million of sales, // __@y2+1.4 January through October__
- @y3 A private company, // and __@y3+0.8 we are its auditors__
- @y4 Materiality: ((@y4+0.8* $400,000))
--- @all
# Seven things to __@ti2 look into__
table tight | What could go wrong? | What's supposed to stop it?
- @c1 1 | We bill __@c1+0.2 the wrong price__ | The system sets the price
- @c2 2 | A store __@c2+0.4 can't pay__ | A credit check
- @c3 3 | Credits that __@c3+0.7 nobody approved__ | Rules for the clerks
- @c4 4 | A bill, and __@c4+0.7 nothing shipped__ | The system bills what shipped
- @c5 5 | It shipped, and __@c5+0.6 no bill__ | A person reads a report
- @c6 6 | The accounts and the ledger __@c6+0.8 disagree__ | A monthly check
- @c7 7 | A wrong entry, __@c7+0.6 by hand__ | The controller approves it
```

Our company is Bear Co. It makes tents and sleeping bags, and it sells them [ti1] to about 600 stores. [y1] They all buy on credit. [y2] From January through October, it sold $66 million. [y3] It's a private company, and we're its auditors. [y4] Materiality is $400,000. Its process has seven controls, for [all] seven things [ti2] that could go wrong. [c1] It bills the wrong price. The system is supposed to stop that. [c2] It sells to a store that can't pay. For that, there's a credit check. [c3] A clerk gives a credit that nobody approved. There are rules for the clerks. [c4] It sends a bill, and nothing shipped. The system bills only what shipped. [c5] Or it shipped, and nobody sent a bill. For that, a person reads a report. [c6] The customers' accounts don't agree with the ledger. Somebody checks them every month. [c7] And somebody makes a wrong entry by hand. The controller has to approve it.

## The two that the system does (computer)

```screen
# Control one: __@ti1 the price__
svg h=400
<g><rect x="4" y="4" width="758" height="376" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="40" y="62" font-weight="500">Bear Co.'s story</text>
<path class="gr" d="M40 88H726" />
<text x="40" y="158" data-at="a1">Clerks enter each order</text>
<text x="40" y="220" data-at="a1">at the price on the list.</text>
<text x="40" y="282" data-at="a2" hl="a2">Only the pricing manager</text>
<text x="40" y="344" data-at="a2">can change the list.</text>
</g></g>
<g><rect x="822" y="4" width="758" height="376" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="858" y="62" font-weight="500">Our notes</text><text x="1544" y="62" class="ax" text-anchor="end">November 12</text>
<path class="gr" d="M858 88H1544" />
<text x="858" y="158" data-at="b1">We asked a clerk to change</text>
<text x="858" y="220" data-at="b1">a price on an order.</text>
<text x="858" y="282" data-at="b2" hl="b2+0.2">The field was locked.</text>
<text x="858" y="344" data-at="b3" hl="b3+0.8">One person can change the list.</text>
</g></g>
--- @fou
# Control four: it bills __@ti2 only what shipped__
[left 38]
image delivery-truck 1:1 w=500
[right]
table One sale | Sleeping bags
- @d1 Ordered | 200
- @d2 Shipped | __@d2 190__
- @d3 Billed | ((@d3 190))
text @d4 Both controls: __@d4+0.7* good, and in use__
text @d5 A system does __@d5+1.0* the same thing every time__
--- @one
# We may need __@ti3 only one test__
[left 38]
image servers 1:1 w=500
[right]
big @e1 If the general IT controls are good
list plain
- @e2 Only the right people // __@e2+0.4 can change the system__
- @e3 The one sale that we followed // can be __@e3+0.9* the test for the year__
```

Start with the two that the system does. Control one is [ti1] the price. [a1] Bear Co. says that clerks enter each order at the price on the list, and [a2] only the pricing manager can change it. [b1] So we asked a clerk to change a price. [b2] They couldn't. The field was locked. [b3] And in the system, we saw that only the pricing manager can change that list. [fou] Control four says that the system bills [ti2] only what shipped. We followed one sale. [d1] The store ordered 200 sleeping bags. [d2] The warehouse had 190, so that's what it shipped. [d3] And the bill was for 190. [d4] So both of these are good, and they're both in use. And here's some good news. [d5] A system does the same thing every time. So we may need [one] only [ti3] one test. [e1] If the general {IT|I T} controls are good, and [e2] only the right people can change the system, [e3] then that one sale can be our test for the whole year.

## The credit check (credit)

```screen
# Control two: __@ti1 the credit check__
svg h=462
<g><rect x="4" y="4" width="758" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="40" y="62" font-weight="500">Bear Co.'s story</text>
<path class="gr" d="M40 88H726" />
<text x="40" y="158" data-at="a1" hl="a3=yellow*">For new customers,</text>
<text x="40" y="220" data-at="a1">the system holds any order</text>
<text x="40" y="282" data-at="a1">that goes over the limit,</text>
<text x="40" y="344" data-at="a1">until the credit manager</text>
<text x="40" y="406" data-at="a1">says yes or no.</text>
</g></g>
<g><rect x="822" y="4" width="758" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="858" y="62" font-weight="500">Our notes</text><text x="1544" y="62" class="ax" text-anchor="end">November 12</text>
<path class="gr" d="M858 88H1544" />
<text x="858" y="158" data-at="b1">Sun Bear Sporting has been</text>
<text x="858" y="220" data-at="b1">a customer for seven years.</text>
<text x="858" y="282" data-at="b2" hl="b2+0.8">This order went $13,400</text>
<text x="858" y="344" data-at="b2">over its limit.</text>
<text x="858" y="406" data-at="b3" hl="b3+0.4=yellow*">The system did not hold it.</text>
</g></g>
--- @mat
# The two papers agree, and __@ti2=yellow it's still a no__
[left 38]
svg h=500 w=520
<many name="circle-dollar-sign" count="100" across="10" x="0" y="0" size="36" step="51" green="6" data-at="g2" />
[right]
big @g2 Of every $100 of sales, // it checks only __@g2+1.8=yellow $6__
list
- (v@g1) @g1 Is it in use? __@g1+0.6 Yes__ ;; It does what the story says
- (x@g3) @g3 Would it work? __@g3+0.6=yellow* No__ ;; It checks new customers only
--- @dec
# "We'll turn it on for everybody __@ti3 on December 1"__
[left 38]
image calendar 1:1 w=500
[right]
list
- (x@h1) @h1 What stores owe by then ;; Those sales __@h1+0.8=yellow already happened__
- (x@h2) @h2 The limits themselves ;; Clerks can __@h2+0.7=yellow* still change them__
--- @yea
# So we __@ti4 do it ourselves__
[left 38]
image limit-line 1:1 w=500
[right]
list numbers
- @i1 Check the limits against // __@i1+0.8 the credit manager's approvals__
- @i2 Compare every balance // __@i2+0.6* with its limit__
- @i3 See who __@i3+0.3 pays in January__
- @i4 Do more work on the __@i4+0.4 allowance__, // for what __@i5 stores won't pay__
```

Control two is [ti1] the credit check. That's supposed to stop a store from buying more than it can pay for. [a1] The story says that for new customers, the system holds any order that goes over the limit, until the credit manager says yes or no. [b1] We followed an order from Sun Bear Sporting, which has been a customer for seven years. [b2] The order went $13,400 over its limit, [b3] and the system didn't hold it. Did you notice [a3] the word "new"? [mat] So the two papers agree, and [ti2] it's still a no. [g1] It's in use, because the system does just what the story says. [g2] But out of every $100 of sales, it checks only about $6. [g3] So the design is bad. Now, management says, no problem. [dec] We'll turn it on for everybody [ti3] on December 1. Is that enough? It isn't. [h1] It does nothing about what the stores already owe. [h2] And as we'll see in a minute, clerks can change the limits. [yea] So we [ti4] do it ourselves, at the end of the year. [i1] We check the limits against what the credit manager approved. [i2] Then we compare every balance with its limit. [i3] We see who pays in January, [i4] and we do more work on the allowance, which is the part that [i5] Bear Co. doesn't expect to collect.

## What the clerks can do (credits)

```screen
# Control three: the clerks __@ti1 can do too much__
cards h=230
- @j1 ![customer-cards] Change __@j1+0.7=yellow* a credit limit__
- @j2 ![mailbox] Change __@j2+0.4=yellow* an address__
- @j3 ![form] Give a credit, // __@j3+0.9=yellow* up to $2,500__
text @j4 And __@j4+0.2=yellow* nobody__ looks at what they changed
text @j5 In use, and __@j5+0.9=yellow* a bad design__
--- @siz
# How big are the credits __@ti2 that nobody approved__?
columns h=430
- @k1 Up to // $500 | 480
- @k2 $501 to // $1,000 | 300
- @k3 $1,001 to // $1,500 | 110
- @k4 $1,501 to // $2,000 | 42
- @k5 green $2,001 to // $2,500 | ((@k6 120))
small January through October: __@k0 1,052 credits__ with no approval
--- @jus
# 120 credits are __@ti3=yellow just under the limit__
[left 38]
image slip-split 1:1 w=500
[right]
list plain
- @l1 On average, __@l1+0.6 $2,400 each__
- @l2 In all, __@l2+0.2* $288,000__
- @l3 It could be __@l3+0.4=yellow stealing__
- @l4 Or one credit for $4,800, // __@l4+1.6=yellow* split in two__
--- @pat
# It is a pattern, __@ti4=yellow and not proof__
table So we ask | And we look at
- @m1 Who? | The clerk, and __@m1+0.6 the customer__
- @m2 When? | Two on __@m2+0.4 the same day__, or just after year-end
- @m3 What for? | __@m3+0.4 The return__, or the dispute
- @m4 What else changed? | __@m4+0.8* The address__, or the limit
--- @adr
# Don't get the address __@ti5=yellow from Bear Co.__
[left 38]
image postbox 1:1 w=500
[right]
list plain
- @n1 We write to stores, to ask // __@n1+1.0 what they owe__
- @n2 A clerk may have __@n2+0.8=yellow changed the address__
- @n3 So we look it up __@n3+0.4* somewhere else__
```

Control three is a set of rules for the clerks who take the orders. And they [ti1] can do too much. [j1] They can change a store's credit limit. [j2] They can change its address. [j3] And they can give a credit of up to $2,500, with no approval. [j4] Nobody looks at what they changed. [j5] So it's in use, and the design is bad. [siz] By October, the clerks had given [k0] 1,052 credits that [ti2] nobody approved. Let's sort them by size. [k1] There are 480 small ones, [k2] then 300, [k3] then 110, [k4] then only 42. That's what you'd expect. But look at the last group. [k5] It goes back up, [k6] to 120. [jus] Those are all [ti3] just under the limit. [l1] They're about $2,400 each, [l2] and $288,000 in all. [l3] A clerk could be stealing, with a customer's help. [l4] Or a clerk could be splitting one big credit in two, so that a customer doesn't have to wait. [pat] It's a pattern, [ti4] and not proof. So we ask four questions. [m1] Who? Look at the clerk who gave it, and the customer who got it. [m2] When? Two on the same day would be odd. So would one just after year-end. [m3] What was it for? There should be a return, or a dispute. [m4] And what else changed for that customer, such as the address, or the limit? [adr] One more thing. At the end of the year, [n1] we'll write to the stores, and ask what they owe. So where do we get the address? [ti5] Not from Bear Co. [n2] A clerk may have changed it. [n3] We look it up somewhere else.

## A report that nobody reads (report)

```screen
# Control five: __@ti1 what never got billed__
svg h=462
<g><rect x="4" y="4" width="758" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="40" y="62" font-weight="500">Bear Co.'s story</text>
<path class="gr" d="M40 88H726" />
<text x="40" y="158" data-at="a1">Each morning, the billing</text>
<text x="40" y="220" data-at="a1">supervisor gets a report of</text>
<text x="40" y="282" data-at="a1">what shipped with no bill,</text>
<text x="40" y="344" data-at="a3">clears every item,</text>
<text x="40" y="406" data-at="a2" hl="a2*">and initials the report.</text>
</g></g>
<g><rect x="822" y="4" width="758" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif;font-size:1.1em">
<text x="858" y="62" font-weight="500">Our notes</text><text x="1544" y="62" class="ax" text-anchor="end">November 12</text>
<path class="gr" d="M858 88H1544" />
<text x="858" y="158" data-at="b1" hl="b1+0.6=yellow*">Last initials: August 21</text>
<text x="858" y="220" data-at="b1">The supervisor left that day.</text>
<text x="858" y="282" data-at="b2">The new one had never</text>
<text x="858" y="344" data-at="b2" hl="b2+1.6=yellow*">heard of the report.</text>
</g></g>
--- @sma
# Is it __@ti2 too small to matter__?
stack max=400 46 shipments with no bill
- @o1 green 212.45 ((@o1+1.4 $212,450))
stack max=400 Materiality
- @o2 gray 400 $400,000
text @o6 That's only __@o6+0.5=yellow* what we found__
--- @wor
# What __@ti4 could get past it__?
[left 38]
image two-nights 1:1 w=500
[right]
list plain
- @o3 Every night, the warehouse // __@o3+1.2 sends its shipments__ to billing
- @o5 If two nights fail // __@o5+0.6 in late December__
stack max=608
- @o4 dark 608 ((@o4+0.3=black* $608,000))
text @o7 That's __@o7+0.8=yellow* more than materiality__
--- @mis
# So we __@ti3 look for them all__
[left 38]
image every-box 1:1 w=500
[right]
list numbers
- @p1 Is __@p1+0.3 the warehouse's list__ complete?
- @p2 Match every shipment // of the year __@p2+0.6* to a bill__
- @p3 Look harder at the days // __@p3+0.6 around December 31__
```

Control five is for [ti1] what shipped, and never got billed. [a1] Every morning, the billing supervisor gets a report of those shipments, [a3] clears each one, and [a2] initials it. It's a good design. [b1] But the last initials are from August 21. That's when the old supervisor left. [b2] The new one started in September, and had never heard of the report. [sma] So [o1] 46 shipments, for $212,450, were never billed. [o2] Materiality is $400,000. So is that [ti2] too small to matter? [o6] That's only what we found. [wor] You have to ask what [ti4] could get past it. [o3] Every night, the warehouse sends its shipments to billing. [o5] If that fails on just two nights in late December, [o4] $608,000 of sales would be missing. [o7] That's more than materiality, and nobody would be reading the report. [mis] So we [ti3] look for them all. [p1] First, we test that the warehouse's list is complete. [p2] Then we match every shipment of the year to a bill. [p3] And we look harder at the days around December 31.

## The last two (lasttwo)

```screen
# Control six: do the accounts __@ti1 agree with the ledger__?
doc Receivables, October 31 ;; Bear Co.
- @r1 Customers' accounts and ledger | __@r1+0.8 No difference__
- @r2 Signed by the controller | __@r2+0.4* November 7__
- @r3 Shipments with no bill | __@r3+1.0=yellow* In neither one__
--- @thr
# Control seven: entries __@ti2 made by hand__
[left 38]
image signs-report 1:1 w=500
[right]
list plain
- @s1 Three in October, and // __@s1+0.8* the controller approved them all__
- @s2 Six and seven: __@s2+0.4* good, and in use__
- @s3 But people do them, and // we saw __@s3+0.9=yellow* only one month__
- @s4 To rely on them, // __@s4+0.6* test more of the year__
```

Two more, and they're quick. Control six asks if the customers' accounts [ti1] agree with the ledger. [r1] In October they did, [r2] and the controller signed it on November 7. That one's good. But it can't help us with control five. [r3] If a sale was never billed, it isn't in either one, so they still agree. [thr] Control seven is for entries [ti2] made by hand. [s1] There were three in October, and the controller approved all three. [s2] So six and seven are both good, and in use. [s3] But people do them, and we've only seen one month. [s4] To rely on them, we'd have to test more of the year.

## From answers to a plan (sideways)

```screen
# Four out of seven: __@ti1 did it pass__?
table tight Control | Would it work? | Is it in use? | So
- @t1 1. The price; 4. The bill | Yes | Yes | __@t1+0.4* Good__
- @t2 2. The credit check | __@t2+0.3=yellow No__ | Yes | Bad design
- @t3 3. The clerks | __@t3+0.3=yellow No__ | Yes | Bad design
- @t4 5. The report | Yes | __@t4+0.4=yellow No__ | Not in use
- @t5 6. The accounts; 7. By hand | Yes | Yes | __@t5+0.4* Good__
--- @asr
# Now turn it sideways, and go __@ti2 by assertion__
table About sales | Good controls | Control risk
- @u1 Did they __@u1+0.2 happen__? | 4, 7 | __@u2* Lower__, if tests pass
- @u3 The __@u3+0.3 right amount__? | 1, 4, 6, 7 | __@u3+0.8* Lower__, if tests pass
- @u4 Are they __@u4+0.2 all there__? | 6, which can't see it | __@u5=yellow* The maximum__
- @u6 The __@u6+0.3 right year__? | 4, 7, if it was billed | __@u6+1.0=yellow* The maximum__
- @u7 Will stores __@u7+0.2 pay__? | None | __@u7+0.8=yellow* The maximum__
--- @per
# A good design only means __@ti3 you may test it__
[left 38]
image magnifier 1:1 w=500
[right]
list plain
- @v1 Did it work __@v1+0.4 all year__?
- @v2 We presume a risk of fraud in revenue, // so we __@v2+2.2* test this year__
- @v3 And we still __@v3+0.5 look at some sales__
--- @dir
# The holes push __@ti4 different ways__
cards h=230
- @w1 ![customer-cards] No credit check: // receivables __@w1+1.2=yellow* too high__
- @w2 ![delivery-truck] Nobody reads the report: // sales __@w2+1.0=yellow* too low__
- @w3 ![form] The clerks: // __@w3+0.6=yellow* either one__
```

So here are our answers. [t1] One and four, the price and the bill, are good. [t2] Two, the credit check, wouldn't work, even though it's in use. [t3] It's the same for three, the clerks. Those are both a bad design. [t4] Five, the report, would work, but nobody uses it. [t5] And six and seven are good. That's four out of seven. So [ti1] did it pass? That's the wrong question. We don't plan an audit by control. [asr] We plan it [ti2] by assertion. [u1] Did these sales happen? Four and seven cover that, [u2] so control risk can go down, if they pass our tests. [u3] Are the amounts right? One, four, six, and seven help there, so it can go down, too. [u4] But are all the sales there? Six is for that, and it can't see what was never billed. [u5] So control risk is at the maximum. [u6] Are they in the right year? Four and seven only see what was billed, so that's the maximum, too. [u7] And will the stores pay? No good control covers that one. [per] And a good design only means that [ti3] you may test it. [v1] You still have to find out if it worked all year. [v2] And because we presume a risk of fraud in revenue, we have to test it this year. We can't use last year's tests. [v3] Then we look at some of the sales, too. [dir] Also, the holes push [ti4] different ways. [w1] With no credit check, receivables may be too high. [w2] With no report, sales are too low. [w3] And the clerks could do either one. So don't hope that they cancel out.

## How bad could it get? (size)

```screen
# Put two holes __@ti1=yellow together__
[left 38]
image raised-bar 1:1 w=500
[right]
table Sun Bear Sporting |
- @x1 It owes | $163,400
- @x2 Its limit | $150,000
- @x3 If a clerk raises the limit | __@x3+0.8=yellow $200,000__
- @x4 Then it looks | __@x4=yellow* Fine__
--- @wri
# Write down __@ti2 what you found__
doc Control five ;; Our conclusion
- @z1 Would it work? | Yes
- @z2 Is it in use? | __@z2+0.3=yellow* Not since August 21__
- @z3 Does anything else cover it? | __@z3+2.0 No__
- @z4 So we will | __@z4+0.4* Match every shipment to a bill__
--- @who
# And tell __@ti3 the people in charge__
buckets h=190
- @aa1 ![letter] The serious ones
  - @aa1+1.4 Significant deficiencies, // and material weaknesses
  - @aa5 __@aa5+0.2* In writing__, to management, and // those charged with governance
- @aa2 ![office] If it were a public company
  - @aa3 They would count against // __@aa3+1.4=yellow* our opinion on its controls__
  - @aa4 Unless fixed and tested // __@aa4+1.2* before year-end__
```

How bad could it get? Look at two of the holes [ti1] together. [x1] With this order, Sun Bear owes $163,400, [x2] and its limit is $150,000. [x3] Now say that a clerk raises the limit to $200,000. [x4] Then it looks fine. That's why we check the limits first. [wri] Then write down [ti2] what you found. Here's control five, the report. [z1] Would it work? Yes. [z2] Is it in use? Not since August 21. [z3] Does any other control cover that risk? No. [z4] So say what you'll do about it. We'll match every shipment to a bill. [who] Then we tell [ti3] the people in charge. [aa1] The serious ones are significant deficiencies, or material weaknesses. [aa5] They go in writing, to management, and to those charged with governance, such as the board. [aa2] And what if Bear Co. were a public company? [aa3] Then these three would count against our opinion on its controls, [aa4] unless they were fixed and tested before the end of the year.

## Recap (recap)

```screen
# __@ti1 Seven controls__, two answers for each
recap
- @rr1 :file-text: The client's story | It can be __@rz1* true, and still bad__
- @rr2 :cpu: The system does it | __@rz2* One test__ may be enough
- @rr3 :user: A person does it | Is it __@rz3* still in use__?
- @rr4 :rows-3: Your plan | Go __@rz4* by assertion__, not by control
- @rr5 :moon: How bad is it? | What __@rz5* could__ get past it
```

So that's [ti1] seven controls, with two answers for each. [rr1] The client's story can be [rz1] true, and the control can still be bad. [rr2] If the system does it, [rz2] one test may be enough. [rr3] If a person does it, ask if it's [rz3] still in use. [rr4] Then make your plan [rz4] by assertion, and not by control. [rr5] And ask what [rz5] could get past it, not only what did.

## Send-off (outro)

[links] So when a client tells you its story, follow one sale, and see. [next] In the next video, we go back to COSO, and to the three parts of it that people tend to forget: risk assessment, information, and monitoring. [date] That's plenty for one sitting.
