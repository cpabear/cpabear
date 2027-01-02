---
number: 6.7
title: Walk one sale // through the system
subtitle: From the customer's order to the financial statements
bear: journal
voice: Tegan
spoken: shine
links: Business Processes and Walkthroughs: the chapter, practice questions, and simulations
---

## What a walkthrough is (hook)

```screen
# An auditor follows __@one one real sale__
[left 46]
image walk-beside 6:5 w=640
[right]
list plain
- @str From __@str+0.3* the moment it starts__
- @fin To __@fin* the financial statements__
- @pap With the same papers, // and __@pap+1.3* the same screens__
- @tlk Beside __@tlk+0.3* the people who do the work__
--- @two
# It answers __@two two questions__
cards h=230
- @q1 ![client-visit] Is it really done // __@q1+0.6* the way they told us__?
- @q2 ![checklist] Is each control // __@q2+0.6* really there__?
- @q3 ![old-inbox] Today, one of them // __@q3+0.6=yellow* is not__
```

A walkthrough is when an auditor follows [one] one real sale, or one real purchase, [str] from the moment it starts [fin] to the financial statements. You use [pap] the same papers and the same screens that the staff use, and [tlk] you talk to the people who do the work. It answers [two] two questions. [q1] Is this really done the way they told us? [q2] And is each control really there? [q3] Today, one of them isn't, and nobody at the company knows it. [title] In this video, we'll see [why] why asking isn't enough, and [pick] pick a sale. Then we'll follow it through [order credit ship report cash] every step, and see [proves] what one sale can't tell you.

## Why not just ask? (why)

```screen
# A good answer is not __@prf proof__
[left 38]
image phonecall 1:1 w=500
[right]
list plain
- @asc You ask a manager __@asc+0.5 how sales work__
- @sup You hear what is __@sup+0.9=yellow* supposed to happen__
- @nev Asking alone is __@nev+0.4=yellow* never enough__
--- @whi
# The AICPA's rules: __@whi+1 which controls__?
cards h=220
- @sig ![clear] Over __@sig+0.2* significant risks__
- @jnl ![ledger] Over __@jnl+0.2* journal entries__
- @rly ![magnifier] The ones you // __@rly+0.6* plan to test__
text @oth And __@oth+0.5* any others__ that you think matter
text @des For each: is it __@des+0.4* a good design__, and is it __@imp* in use__?
--- @mor
# You need something __@mor+0.6 more than asking__
cards h=220
- @ins ![report] __@ins Inspect__ ;; Look at the paper
- @obs ![typing] __@obs+0.3 Observe__ ;; Watch somebody do it
- @rep ![calculator-tape] __@rep+0.3 Reperform__ ;; Do it again yourself
text @enu A walkthrough is __@nrq=yellow* not required__, but it is __@enu* usually enough__
```

You could just ask a manager [asc] how sales work, and you'd get a good answer. But [sup] it's what's supposed to happen. That isn't [prf] proof, so [nev] asking alone is never enough. [whi] For a private company, the AICPA's rules tell you which controls to look at. [sig] The ones over significant risks. [jnl] The ones over journal entries. [rly] The ones that you plan to test, [oth] and any others that you think matter. [des] For each one, you decide if it's a good design, and [imp] if it's in use. And [mor] for that, you need more than asking. [ins] You inspect, so you look at the paper. [obs] You observe somebody doing it. [rep] Or you reperform it, so you do it again yourself. A walkthrough can do all three. It's [nrq] not required, but if it goes beyond asking, it's [enu] usually enough.

## Which sale do we follow? (pick)

```screen
# Bear Co. sells __@tnt tents and sleeping bags__
[left 38]
image camp-gear 1:1 w=500
[right]
list plain
- @sto To about __@sto+0.4 600 stores__
- @prv It is __@prv+0.3 a private company__
- @tdy Today is __@tdy+0.3* November 12__
- @typ We want an ordinary sale, // from __@ths* this year__
--- @sta
# Start __@bgn at the beginning__
svg h=400
<trail y="250" stops="sta+0.3 150, sta+0.7 520, sta+1.1 890, sta+1.5 1260" />
<picture name="form" x="150" y="215" width="210" height="190" /><picture name="truck" x="520" y="215" width="210" height="190" /><picture name="invoice" x="890" y="215" width="210" height="190" /><picture name="ledger" x="1260" y="215" width="210" height="190" />
<text x="150" y="324" text-anchor="middle" hl="bgn+0.8*">The order</text><text x="520" y="324" text-anchor="middle">The shipment</text><text x="890" y="324" text-anchor="middle">The invoice</text><text x="1260" y="324" text-anchor="middle" hl="ldg+0.2=yellow*">The ledger</text>
text @los A sale that got lost is __@los+0.9=yellow* not in the ledger__, so you would never pick it
```

Our client, Bear Co., sells [tnt] tents and sleeping bags [sto] to about 600 stores. [prv] It's a private company, and [tdy] today is November 12. [typ] We want an ordinary sale, and it has to be from [ths] this year. [sta] And we start [bgn] at the beginning, with the customer's order. Why not start with [ldg] the ledger, and work back? Because [los] a sale that got lost on the way isn't in the ledger. If you start there, you'd never pick it.

## Paper one: the order (order)

```screen
# The order is for __@o3 $35,000__
[left 52]
svg h=378 w=780
<g data-at="ord" data-fx="fade"><rect x="4" y="4" width="760" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">Sun Bear Sporting: order</text><text x="728" y="62" class="ax" text-anchor="end">October 5</text>
<path class="gr" d="M40 88H728" />
<g data-at="o1"><text x="40" y="146">120 tents at $185</text><text x="728" y="146" text-anchor="end">$22,200</text></g>
<g data-at="o2"><text x="40" y="208">200 sleeping bags at $64</text><text x="728" y="208" text-anchor="end">$12,800</text></g>
<path class="gr" d="M40 238H728" />
<g data-at="o3"><text x="40" y="290" font-weight="500">Total</text><text x="728" y="290" text-anchor="end" font-weight="500" hl="o3+0.3*">$35,000</text></g>
</g></g>
[right]
note @clk The next day, __@clk+0.8 a clerk types it in__ ;; The prices come from __@prl* the price list__
note @agr What we check ;; __@agr+0.4* The order, the screen, and the list__ all say the same
--- @cng
# Can the clerk __@cng+0.5 change a price__?
[left 38]
image price-locked 1:1 w=500
[right]
list plain
- @try We ask the clerk __@try+0.4 to try__
- @lck The field is __@lck+0.2* locked__
- @pmg Only __@pmg+0.2* the pricing manager__ can change a price
- @wat We did not just hear about this control. // We __@wat+0.8* watched it work__
```

[ord] On October 5, Sun Bear Sporting sends an order. [o1] It wants 120 tents, [o2] and 200 sleeping bags, [o3] for $35,000. [clk] The next day, a clerk types it in, and the prices come from [prl] a price list in the system. [agr] We check that the order, the screen, and the price list all agree. But [cng] can the clerk change a price? We could ask. It's better to say, [try] "Could you try it for me?" [lck] And the field is locked. [pmg] Only the pricing manager can change a price, and we check that in the system, too. [wat] So we didn't just hear about this control. We watched it work.

## The credit check (credit)

```screen
# This order goes __@ovr=yellow over the limit__
stack @lim max=163400 Sun Bear Sporting's credit limit
- @lim gray 150000 $150,000
stack @owe max=163400 What it would owe
- @owe dark 128400 $128,400 ;; It owes this already
- @add green 35000 $35,000 ;; This order
eq @tot $163,400 - $150,000 | = ((@ovr+0.4 $13,400))
--- @sto2
# So why __@sto2+0.8=yellow didn't the system stop it__?
stack @new max=66 Sales to new customers, in their first 12 months
- @new green 4.25 $4.25 million ;; __@new+1.4* Checked__
stack @est max=66 Sales to everybody else
- @est (hatch) 61.75 $61.75 million, __@pct about 94%__ ;; __@est+1=yellow* Not checked__
text @mon The credit manager looks at who is late // __@mon+0.8 once a month__, and resets the limits __@yrl once a year__
--- @old2
# This one is __@old2+0.8=yellow* a problem with the design__
[left 38]
image customer-cards 1:1 w=500
[right]
list plain
- @wkd The system does __@wkd+0.2 what it was built to do__
- @bgp It leaves out __@bgp+0.2=yellow* most of the sales__
- @aye At year-end, we compare // __@aye+0.8* every balance with its limit__
- @wrd For now, we __@wrd+0.3* write it down__
```

Next, credit. [lim] Sun Bear can owe Bear Co. up to $150,000. [owe] It already owes $128,400. [add] And this order adds $35,000. [tot] So that's $163,400, and [ovr] it's $13,400 over the limit. [sto2] Did the system stop it? No. We ask the credit manager why, and then we look at the setting ourselves. [new] The system only checks new customers, in their first 12 months. [est] Everybody else goes through, and that's [pct] about 94% of this year's sales so far. [mon] The credit manager looks at who's late once a month, and [yrl] resets the limits once a year. So nothing's broken here. [old2] The problem is the design. [wkd] The system does what it was built to do, [bgp] and that leaves out most of the sales. [aye] So at the end of the year, we'll compare every customer's balance with its limit. [wrd] We write that down, and we keep walking.

## Shipped, and billed (ship)

```screen
# The warehouse sent __@sh2 a little less__
svg h=354
<g><rect x="4" y="4" width="720" height="264" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">The order</text><text x="688" y="62" class="ax" text-anchor="end">October 5</text>
<path class="gr" d="M40 88H688" />
<text x="40" y="146">Tents</text><text x="688" y="146" text-anchor="end">120</text>
<text x="40" y="208">Sleeping bags</text><text x="688" y="208" text-anchor="end">200</text>
</g></g>
<g data-at="bol" data-fx="fade"><rect x="780" y="4" width="760" height="326" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="816" y="62" font-weight="500">Shipping document</text><text x="1504" y="62" class="ax" text-anchor="end">October 8</text>
<path class="gr" d="M816 88H1504" />
<g data-at="s1"><text x="816" y="146">Tents</text><text x="1504" y="146" text-anchor="end">120</text></g>
<g data-at="s2"><text x="816" y="208">Sleeping bags</text><text x="1504" y="208" text-anchor="end" ring="s2+0.5*">190</text></g>
<g data-at="s3"><text x="816" y="270">To send later</text><text x="1504" y="270" text-anchor="end" hl="s3+0.3=yellow*">10 bags</text></g>
</g></g>
--- @bil
# So what should __@bil+0.6 the invoice__ say?
[left 52]
svg h=378 w=780
<g data-at="inv" data-fx="fade"><rect x="4" y="4" width="760" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">Bear Co. invoice</text><text x="728" y="62" class="ax" text-anchor="end">October 8</text>
<path class="gr" d="M40 88H728" />
<g data-at="i1"><text x="40" y="146">120 tents at $185</text><text x="728" y="146" text-anchor="end">$22,200</text></g>
<g data-at="i2"><text x="40" y="208">190 sleeping bags at $64</text><text x="728" y="208" text-anchor="end" hl="i2+0.4*">$12,160</text></g>
<path class="gr" d="M40 238H728" />
<g data-at="i3"><text x="40" y="290" font-weight="500">Sun Bear Sporting owes</text><text x="728" y="290" text-anchor="end" font-weight="500" ring="i3+0.3*">$34,360</text></g>
</g></g>
[right]
note @frm Billed from __@frm+0.6* the shipping document__ ;; Not from the order
note @lat The other 10 bags ;; Shipped October 20, on __@lat+1.2* an invoice of their own__
--- @ent
# And the system makes __@ent+0.8 the entry__
journal October 8
- @dr Dr Accounts receivable | 34,360
- @cr Cr Sales revenue | 34,360
text @sda Dated __@sda+0.2* the day it shipped__, so the sale lands in the right month
```

[bol] In the warehouse, we ask for the shipping document. [s1] 120 tents went out, [s2] and 190 sleeping bags. [sh2] That's 10 fewer than the order. [s3] They were out of stock, so they'll go later. [bil] So what should the invoice say, what was ordered, or what was shipped? [inv] What was shipped. [i1] The tents are $22,200, [i2] 190 bags are $12,160, and [i3] that's $34,360. [frm] The system makes each invoice from the shipping document, not the order. That's a good control, and it worked on our sale. [lat] The other 10 bags shipped on October 20, on an invoice of their own. [ent] And that night, the system makes the entry. [dr] Accounts receivable, [cr] and sales revenue, $34,360. [sda] It's dated the day the order shipped, so the sale lands in the right month.

## The question that finds it (report)

```screen
# The best questions start with __@wif "what if"__
list plain
- @p1 "What if __@p1+0.4* the papers do not match?"__
- @p2 "Who does this __@p2+0.6* when you are on vacation?"__
- @p3 "Can anybody change this __@p3+0.8* after it is approved?"__
- @p4 "What if something ships, and __@p4+1.2=yellow* never gets billed?"__
--- @rpt
# There is __@rpt+0.4 a report__ for that
[left 38]
image old-inbox 1:1 w=500
[right]
list plain
- @evm Every morning, it lists what // __@evm+0.9 shipped and was not billed__
- @spv A supervisor clears it, and __@spv+0.8 initials it__
- @see "Could we see __@see+0.4* the last one?"__
--- @ini
# Nobody has read it __@ini+0.8=yellow since August__
timeline 0..112
- @ini 20 w=300 __@ini+1.2 August 21__ ;; The last initials
- @nst 44 w=330 __@nst September 14__ ;; A new supervisor starts
- @wht 103 w=300 __@wht+0.4 November 12__ ;; Today
- @eml span gray 20..103 It still goes to the old supervisor's email
text @wh2 "__@wh2=line* What report?"__
text @nou The design is good, and __@nou+1=yellow* nobody is using it__
--- @run
# So we run it __@run+0.4 today__
stack @run2 max=212450 Shipped, and never billed: __@run2+0.5 46 shipments__
- @age gray 63550 $63,550 ;; 30 days or less
- @age+0.4 dark 88100 $88,100 ;; 31 to 60 days
- @age+0.8 (hatch) 60800 $60,800 ;; More than 60 days
eq @sum $63,550 + $88,100 + $60,800 | = ((@sum+0.4 $212,450))
text @mis Sales and receivables are __@mis+0.8=yellow* too low__: that is __@cmp* completeness__
--- @dow
# So what do we do __@dow+0.4 about it__?
cards h=220
- @d1 ![invoice] Ask Bear Co. // __@d1+0.8* to bill the 46__
- @d2 ![delivery-truck] Match __@d2+0.4* every shipment__ // this year to an invoice
- @d3 ![calendar] Test more sales // __@d3+0.6* close to December 31__
text @avg It ships about __@avg+0.6* $304,000__ on an average weekday, // so one bad night in December __@bad+0.3=yellow* could matter a lot__
--- @blt
# __@blt+1 In Baltimore__, the list had __@tk2=yellow 8,650__ open tickets
[left 30]
image water-meter 1:1 w=400
[right]
text @cty A ticket for each account __@cty+0.8 with a problem__
stack @tk1 max=11747 __@tk1+0.8 11,747 tickets__ in three years
- @tk1 gray 3097
- @tk2 dark 8650 8,650 still open
text @unw Senior officials: // __@unw+0.6=line* "unaware of the 8,650 open tickets"__
text @lhp A list helps only if __@lhp+0.7* somebody works through it__
small Baltimore City and Baltimore County Inspectors General, joint report, December 2020
```

Now we get to the most useful part of a walkthrough, the questions. The best ones start with [wif] "what if." [p1] What if the papers don't match? [p2] Who does this when you're on vacation? [p3] Can anybody change this after it's approved? [p4] And here's ours. What if something ships, and never gets billed? [rpt] There's a report for that. [evm] Every morning, it lists what shipped and wasn't billed. [spv] The billing supervisor clears every line, and initials it. That's a good design. [see] So could we see the last one? [ini] The last initials are from August 21. That was the old supervisor's last day. [nst] The new one started on September 14, [wht] and today, we ask about the report. [wh2] "What report?" [eml] It's been going to the old supervisor's email the whole time. So this one isn't like the credit check. [nou] The design is good, and nobody's using it. [run] So we run it now. [run2] There are 46 shipments that nobody billed. [age] Some are a few days old, and some are more than two months old. [sum] Together, that's $212,450. [mis] So sales and receivables are too low, and that's [cmp] completeness. [dow] What do we do about it? [d1] We ask Bear Co. to bill the 46. [d2] We match every shipment this year to an invoice. [d3] And we test more sales that are close to December 31. [avg] Bear Co. ships about $304,000 on an average weekday, so if the billing fails on [bad] one night at the end of December, that could matter a lot. [blt] It happens in real life, too. The city of Baltimore also bills homes in the county around it for water. When the county [cty] saw a problem with one of those accounts, it sent the city a ticket. [tk1] In three years, it sent 11,747 of them. [tk2] In November 2020, 8,650 were still open. [unw] And a report found that senior officials didn't know. [lhp] A list only helps if somebody works through it.

## Into the financial statements (cash)

```screen
# The money comes in, and __@mch it matches__
table What happens | When | What we look at
- @py1 Sun Bear Sporting pays $34,360 | November 6 | __@py1+1* The bank's file__
- @py2 The system finds the invoice | The same day | __@py2+1* The match on the screen__
- @py3 __@py3+2.6 Balances agree__ with the ledger | November 7 | __@sgn* The controller's signature__
- @py4 Sales go into the statements | Year-end | __@py4+1* Net sales, and the notes__
--- @fnd
# Would that check find __@fnd+0.6 the 46 shipments__?
table | On customers' accounts | In the ledger
- @our Our sale | Yes | Yes
- @mss The 46 shipments | __@mss+0.6=yellow* No__ | __@mss+1.4=yellow* No__
text @agw Both sides leave them out, so both sides __@agw+1=yellow* still agree__
--- @all
# One sale, and __@all+0.6 all of its papers__
svg h=330
<g data-at="a1" data-fx="fade"><rect x="4" y="4" width="280" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="34" y="66" font-weight="500">The order</text><text x="34" y="116" class="ax">October 5</text><path d="M34 156H254M34 186H194" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><text x="34" y="256" font-weight="500">$35,000</text></g></g>
<g data-at="a2" data-fx="fade"><rect x="316" y="4" width="280" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="346" y="66" font-weight="500">Shipped</text><text x="346" y="116" class="ax">October 8</text><path d="M346 156H566M346 186H506" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><text x="346" y="256" font-weight="500">190 bags</text></g></g>
<g data-at="a3" data-fx="fade"><rect x="628" y="4" width="280" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="658" y="66" font-weight="500">Invoice</text><text x="658" y="116" class="ax">October 8</text><path d="M658 156H878M658 186H818" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><text x="658" y="256" font-weight="500" hl="a3+0.4*">$34,360</text></g></g>
<g data-at="a4" data-fx="fade"><rect x="940" y="4" width="280" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="970" y="66" font-weight="500">Payment</text><text x="970" y="116" class="ax">November 6</text><path d="M970 156H1190M970 186H1130" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><text x="970" y="256" font-weight="500" hl="a4+0.4*">$34,360</text></g></g>
<g data-at="a5" data-fx="fade"><rect x="1252" y="4" width="280" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1282" y="66" font-weight="500">The ledger</text><text x="1282" y="116" class="ax">October</text><path d="M1282 156H1502M1282 186H1442" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><text x="1282" y="256" font-weight="500" hl="a5+0.4*">$34,360</text></g></g>
text @cmf Now go back, and __@cmf+0.6* correct your flowchart__
```

Let's finish the walk. [py1] Sun Bear pays on November 6, and we see it in the bank's file. [py2] The system finds the invoice, and [mch] it matches. [py3] At the end of the month, somebody checks that all of the customers' balances agree with the ledger, and [sgn] the controller signs it. [py4] And from the ledger, we follow the sale into net sales, and into the notes. [fnd] Now think about that monthly check. Would it find the 46 shipments? [our] Our sale is on both sides. [mss] But those were never billed, so they're not on the customers' accounts, and they're not in the ledger. [agw] Both sides leave them out, so they still agree. That's why the report matters so much. [all] So here's our sale. [a1] An order, [a2] a shipping document, [a3] an invoice, [a4] a payment, [a5] and the ledger. [cmf] Now go back to your flowchart, and correct it, because it had a step that nobody was doing.

## What one sale can't tell you (proves)

```screen
# One day is __@oned=yellow not a year__
timeline 0..12
- @oc8 9.25 w=300 __@oc8 October 8__ ;; We saw it work
- @mar 2.5 w=300 __@mar=yellow* March__ ;; We do not know
- @oc8 year gray 0..12 The year we audit
text @dsu It shows __@dsu+0.2* the design__, and that it is __@dsu+1.2* in use__
text @exc The AICPA's exception: __@exc+2.4* an automated control__, tested properly, // if __@gic* good general IT controls__ keep it the same
--- @chg
# What if the system __@chg+0.8 changed in July__?
cards h=220
- @olds ![old-computer] The old system ;; Look at a sale __@olds+0.7* from March__
- @mov ![packages] The move ;; Did __@mov+0.4* everything arrive__?
- @news ![servers] The new system ;; Walk a sale __@news+0.7* from November__
--- @pub
# Public company: the PCAOB wants __@pub+3 four things__
list numbers
- @g1 __@g1+0.3* How each sale flows__, for every assertion that matters
- @g2 __@g2+0.3* Where it could go wrong__, by mistake or by fraud
- @g3 __@g3+0.3* The controls__ over those points
- @g4 The controls that __@g4+0.4* protect the assets__
text @slf Do it __@slf+0.3* yourself__, or supervise whoever helps you
text @low For a lower-risk control, it __@low+1.4* might be enough of a test__
--- @wrt
# Then __@wrt+0.3 write it down__
[left 38]
image notes 1:1 w=500
[right]
list plain
- @n1 __@n1* The number__ on each paper
- @n2 __@n2+0.3* Who__ you talked to
- @n3 __@n3+0.2* What you did__ at each step
- @n4 __@n4+0.3* What you decided__ about each control
```

So what does this tell us? [dsu] We know how each control was designed, and if somebody's using it. [oc8] But we saw one sale, on October 8. [mar] That says nothing about March. One day [oned] isn't a year, so it isn't a test of the whole year. [exc] Under the AICPA's rules, there's one exception, a control that's automated. If you test it properly, and [gic] good general {IT|I T} controls keep it the same, once can be enough. [chg] What if the company changed its system in July? Then there were two processes this year. [olds] Look at a sale from March in the old one, [mov] check that everything arrived in the move, and [news] walk a sale through the new one. [pub] In a public company, when you give an opinion on controls, too, the PCAOB wants four things. [g1] You know how each sale flows. [g2] You know where it could go wrong, by mistake or by fraud. [g3] You know the controls over those points, and [g4] the ones that protect the assets. A walkthrough is often the best way to do it. [slf] And you do it yourself, or you supervise whoever helps you. [low] For a lower-risk control, the PCAOB says that it might even be enough of a test. [wrt] Then write it down. [n1] The numbers of the papers, [n2] who you talked to, [n3] what you did, and [n4] what you decided.

## The whole thing on one screen (recap)

```screen
# Walk one sale, and ask at every step
recap
- @r1 :footprints: Follow | One real sale, __@z1* from the order__ to the statements
- @r2 :eye: Do more than ask | __@z2* Inspect, observe,__ or __@z3* reperform__
- @r3 :file-check: Compare | Do the papers __@z4* agree__?
- @r4 :circle-question-mark: Ask "what if" | Then ask to see __@z5* the last one__
- @r5 :list-x: Never billed | A check of __@z6* recorded sales__ cannot find it
- @r6 :calendar: One day | Design and use, __@z7* not the whole year__
```

Let's put it all together. [r1] Follow one real sale, [z1] from the order to the financial statements. [r2] Don't just ask. [z2] Inspect, observe, [z3] or reperform. [r3] At each step, see if the papers [z4] agree. [r4] Ask "what if," and then ask to see [z5] the last one. [r5] And if something was never billed, a check of [z6] recorded sales can't find it. [r6] And remember, one sale shows you the design, and that it's in use. It [z7] doesn't show the whole year.

## Where to go next (outro)

[links] We followed one sale for $34,360, and it led us to 46 that nobody had billed. [next] In the next video, we'll take three controls, and decide which one is good, which one was built wrong, and which one nobody's using. [date] See if you can guess the answer first.
