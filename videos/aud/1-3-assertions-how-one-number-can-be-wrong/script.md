---
number: 1.3
title: Assertions: how one number // can be wrong
subtitle: One balance, four claims, and a test for each
bear: pie
voice: Reece
spoken: shine
links: Financial Statement Assertions: the chapter and its practice questions
---

## The claims inside a number (hook)

```screen
# An assertion is __@ti1 a claim inside a number__
[left 38]
image my-truck 1:1 w=500
[right]
big @say "My truck is worth $20,000"
list numbers
- @a __@a2 There is__ a truck
- @b It is __@b2 mine__
- @c Somebody would __@c2 pay that much__
--- @mg
# Financial statements are __@ti2 full of them__
[left 38]
image explains-books 3:2 w=560
[right]
list plain
- @mg1 __@mg2 Management__ gives you a number
- @mg3 It does not __@mg4 say the claims__ out loud
- @mg5 The auditor __@mg6* checks each one__
--- @lk
# One false claim: __@ti3=yellow these sales happened__
logo luckin-coffee
[left 38]
image hot-coffee 1:1 w=470
[right]
list plain
- @lk1 The SEC said that Luckin Coffee // __@lk2 made up sales__
- @lk3 More than __@lk4 $300 million__ of them // was __@lk7 in its books__
- @lk5 It agreed to pay __@lk6 $180 million__
small @lk1 SEC, press release on Luckin Coffee, // December 16, 2020
```

An assertion is [ti1] a claim that's inside a number. Say that a friend tells you, [say] "My truck is worth $20,000." That's really three claims. [a] [a2] There is a truck. [b] It's [b2] theirs. [c] And somebody would [c2] pay that much for it. Any one of them could be false, and the truck would still look great. [mg] Financial statements are [ti2] full of claims like that. [mg1] [mg2] Management gives you a number. [mg3] It doesn't [mg4] say the claims out loud, but they're in there. [mg5] And the auditor has to [mg6] check each one. [lk] So what does a false one look like? Luckin Coffee is a big chain of coffee shops from China. [lk1] In 2020, the SEC said that it had [lk2] made up sales, [lk3] more than [lk4] $300 million of them. The number was there, [lk7] in the books. But according to the SEC, the claim behind it was false: [ti3] those sales never happened. [lk5] The company agreed to pay [lk6] $180 million, without admitting or denying it. [title] In this video, we'll take one number from [who] a small company, and find four things wrong with it. [exist] Part of it isn't real, [rights] part of it belongs to somebody else, [comp] part of it is missing, [val] and part of it will never be paid. Then we'll look at [sales] a whole year of sales, [pres] and at the notes. And we'll see [test] which test finds which mistake.

## One number, four claims (who)

```screen
# Sloth Security puts in __@ti1 alarms__
[left 38]
image alarm-install 1:1 w=490
[right]
big Sloth Security
list plain
- @w1 On December 31, its customers // owe it __@w2 $400,000__
- @w3 That is __@w4* accounts receivable__
- @w5 We are __@w6 its auditors__
--- @tr
# What is management __@ti2 telling us__?
tree
- @tr Accounts receivable, $400,000
  - @t1 It is real ;; __@t1b* Existence__
  - @t2 It is ours ;; __@t2b* Rights and obligations__
  - @t3 It is all here ;; __@t3b* Completeness__
  - @t4 The amount is right ;; __@t4b* Valuation__
--- @wy
# One test __@ti3=yellow can't check all four__
[left 38]
image magnifier 1:1 w=480
[right]
list numbers
- @wy1 __@wy1b Which claim__ are you worried about?
- @wy2 __@wy2b Which test__ checks that one?
```

Sloth Security [ti1] puts in alarms. [w1] On December 31st, its customers owe it [w2] $400,000, [w3] and that number is on the balance sheet as [w4] accounts receivable. [w5] We're [w6] the auditors. [tr] So what is management [ti2] telling us with that one line? Four things. [t1] The money is real, so somebody owes it. That claim is called [t1b] existence. [t2] It's ours, and not somebody else's. That's [t2b] rights and obligations. [t3] It's all here, and nothing is missing. That's [t3b] completeness. [t4] And the amount is right. That's [t4b] valuation. [wy] Why do these names matter? Because one test [ti3] can't check all four. So first you ask, [wy1] [wy1b] which claim am I worried about? [wy2] And then, [wy2b] which test checks that one?

## Is it real? (exist)

```screen
# Existence: do these customers __@ti1 owe the money__?
[left 58]
doc Who owes Sloth Security
- @l1 Honey Entertainment | __@l1b $80,000__
- @l3 Moonlight Motel | __@l3b 30,000__
- @l4 Billed for Kodiak Alarms | 40,000
- @l5 Everybody else | 250,000
- (total) @l2 Total | __@l2b $400,000__
[right]
big The claim
text @cl "Recorded assets, // liabilities, and equity // interests __@cl2=line exist__"
--- @mo
# One letter __@ti2 comes back__
[left 38]
image no-motel 1:1 w=490
[right]
list plain
- @m1 We __@m1b write to the customers__
- @m2 There is no Moonlight Motel // __@m2b=yellow at that address__
- @m3 So $30,000 __@m3b=yellow* does not exist__
```

Let's start with [ti1] existence. The claim is simple. [cl] Whatever is recorded [cl2] exists. Here's the list of customers. [l1] Honey Entertainment owes [l1b] $80,000, [l3] the Moonlight Motel owes [l3b] $30,000, [l4] [l5] and so on, [l2] down to [l2b] $400,000. How do you check that they're real? [mo] [m1] You [m1b] write to them, and ask what they owe. Most of them write back, and say yes. But one letter [ti2] comes back unopened. It was for a customer called Moonlight Motel. [m2] And there's no motel [m2b] at that address. There never was. Somebody at Sloth made up a customer. [m3] So that $30,000 [m3b] doesn't exist. You worry about this claim when something on the books might not be real.

## Is it theirs? (rights)

```screen
# Rights: whose money is it?
svg h=400
<trail y="150" stops="s1 190, s2 790, s3 1390" />
<g data-at="s1"><icon name="users" x="190" y="66" size="46" /><text x="190" y="226" text-anchor="middle" font-weight="500" hl="s1b">Customers</text><text class="ax" x="190" y="278" text-anchor="middle" hl="s1c">Owe $40,000</text></g>
<g data-at="s2"><icon name="mail" x="790" y="66" size="46" /><text x="790" y="226" text-anchor="middle" font-weight="500" hl="s2b">Sloth Security</text><text class="ax" x="790" y="278" text-anchor="middle">Sends the bills,</text><text class="ax" x="790" y="326" text-anchor="middle">and collects the money</text></g>
<g data-at="s3"><icon name="wallet" x="1390" y="66" size="46" /><text x="1390" y="226" text-anchor="middle" font-weight="500" hl="s3b*">Kodiak Alarms</text><text class="ax" x="1390" y="278" text-anchor="middle">Owns the money</text></g>
--- @ask
# A true answer to __@ti2=yellow the wrong question__
[left 38]
image contract 1:1 w=470
[right]
list
- (v@q1) @q1 Do the customers __@q1b owe__ $40,000?
- (x@q2) @q2 Do they owe it __@q2b to Sloth Security__?
text @q3 The answer was __@q3b* in the contract__
--- @rd
# Rights and obligations __@ti3 goes both ways__
buckets h=190
- @as ![coins] What a company has
  - @as2 It "holds __@as3=line the rights__ to its assets"
- @li ![bills] What a company owes
  - @li2 "Its liabilities are __@li3=line its obligations__"
  - @li4 Not __@li5=yellow the owner's car loan__
```

Next, [s1] there's a line for $40,000 that says "billed for Kodiak Alarms." [s1b] We write to those customers, and they're real. They say, yes, [s1c] we owe this. So are we done? No. We read the contract. [s2] [s2b] Sloth only sends out the bills, and collects the money. [s3] The money belongs to another company, [s3b] Kodiak Alarms. It's as if your friend's truck were real, and parked right there, but rented. [ask] Now look at what our letters told us. [q1] Do the customers [q1b] owe this money? Yes. [q2] But do they owe it [q2b] to Sloth? No. We got a true answer to [ti2] the wrong question. [q3] The right one was [q3b] in the contract. [rd] And this claim goes [ti3] both ways. [as] [as2] A company [as3] has the rights to its assets. [li] [li2] And its debts are [li3] really its own. [li4] Say that the owner buys a family car. If [li5] that loan is on the company's books, the claim is false.

## Is it all here? (comp)

```screen
# Completeness: what is __@ti1 not on the list__?
[left 38]
image forgotten-sheet 1:1 w=490
[right]
big The claim
text @cc "Everything that should be recorded // or disclosed __@cc2=line has been__"
list plain
- @no1 A name that is missing from the list // __@no2=yellow can't be found on the list__
--- @job
# So we start from __@ti2 the job sheets__
timeline 0..10 pad=170
- @j1 1.5 __@j1b December 18__ ;; Alarm put in
- @j2 5.6 December 31 ;; Year-end
- @j3 8.5 __@j3b January 9__ ;; Bill sent
- @j4 span green 1.5..8.5 Owed, and not on the list
text @j5 $25,000 is __@j5b=yellow* missing__
--- @dir
# Two directions, for __@ti3 two claims__
svg h=560
<trail y="268" stops="pap 190, bks 1400" />
<g data-at="pap"><icon name="files" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle" hl="pa2">The papers</text></g>
<g data-at="bks"><icon name="book-text" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle" hl="bk2">The books</text></g>
<arrow x="152" y="430" width="1250" class="gray" way="back" data-at="vou" text="Vouching: is it real?" />
<arrow x="190" y="20" width="1250" class="green" data-at="tra" text="Tracing: is anything missing?" />
--- @mon
# Completeness counts for __@ti4 what a company owes__, too
logo monsanto
[left 38]
image weed-killer 1:1 w=470
[right]
list plain
- @mn1 It makes weed killer, and promised // two distributors __@mn2 money back__
- @mn3 The SEC found __@mn4 $44.5 million__ of it // missing from its books for fiscal 2009
- @mn5 A missing debt makes // profit __@mn6=yellow too high__
small @mn3 SEC, order against Monsanto, February 9, 2016. // Monsanto neither admitted nor denied the findings
```

Now the hard one. [ti1] Is anything missing? [cc] The claim is that everything that should be there [cc2] is there. [no1] And you could check every name on that list all day, and never find the problem, [no2] because it isn't on the list. So you start somewhere else. [job] We take [ti2] the job sheets that Sloth's workers fill out, and we look for each one in the books. [j1] And here's an alarm that they put in on [j1b] December 18th. [j3] The bill didn't go out until [j3b] January 9th. [j2] So at the end of the year, [j4] a customer owed Sloth $25,000, [j5] and it was [j5b] missing. [dir] That gives you two directions, for [ti3] two different claims. [bks] If you start from [bk2] the books, [vou] and look for the papers, that's vouching. It tells you if something is real. [pap] If you start from [pa2] the papers, [tra] and look in the books, that's tracing. It tells you if something is missing. [mon] And completeness matters even more for [ti4] what a company owes. [mn1] Monsanto, which is now part of Bayer, had promised two distributors of its weed killer [mn2] some money back. [mn3] The SEC found that it left [mn4] $44.5 million of that out of its books for fiscal 2009. [mn5] And when a debt is missing, profit looks [mn6] too high. Monsanto settled, without admitting or denying it.

## Is the amount right? (val)

```screen
# Honey Entertainment __@ti1=yellow is closing__
[left 38]
image sale 1:1 w=480
[right]
list
- (v@h1) @h1 It is __@h1b a real customer__
- (v@h2) @h2 It owes __@h2b $80,000__ to Sloth Security
- (x@h3) @h3 It is __@h3b=yellow nine months late__
--- @vv
# How much will Sloth Security __@ti2 really get__?
stack max=80000 Honey Entertainment owes $80,000
- @g1 green 25000 __@g1b $25,000__ ;; What it can expect
- (hatch) @g2 55000 __@g2b=yellow $55,000__ ;; What it will not get: // it needs an allowance
text @g3 "Balances are stated at __@g4=line appropriate amounts__"
text @g5 __@g5b* Accuracy, valuation, and allocation__
--- @br
# Four mistakes __@ti3 in one number__
bridge h=440 $
- @b0 (start) On the books | 400,000
- @b1 Not real | -30,000
- @b2 Not theirs | -40,000
- @b3 Missing | +25,000
- @b4 Will not pay | -55,000
- @b5 (total) Really | ((@b6 300,000))
```

The last claim is about the amount. Honey Entertainment is [h1] [h1b] a real customer. [h2] It really does owe [h2b] $80,000. [h3] But it's [h3b] nine months late, and [ti1] it's closing its doors. [vv] So how much will Sloth [ti2] really get? We look at how late each customer is, and at who has paid since the year ended. [g1] For Honey, we'd expect about [g1b] $25,000. [g2] The other [g2b] $55,000 isn't coming, so Sloth needs an allowance for it. [g3] A balance has to be [g4] at the right amount, which is what you expect to collect. [g5] The full name for this claim is [g5b] accuracy, valuation, and allocation. [br] So let's fix the number. [b0] Sloth said $400,000. [b1] Take out the motel, [b2] and the money that belongs to Kodiak Alarms. [b3] Add the missing job. [b4] And take out what Honey won't pay. [b5] That leaves [b6] $300,000. One number had [ti3] four mistakes in it, and no single test could find all four.

## Now a whole year of sales (sales)

```screen
# Some of the names __@ti1 change__
table The question | For a balance | For the year's sales
- @n1 Is it real? | @n1b Existence | @n1c __@n1d* Occurrence__
- @n2 Is it all here? | @n2b Completeness | @n2c Completeness
- @n3 Is the amount right? | @n3b Accuracy, valuation, // and allocation | @n3c __@n3d* Accuracy__
- @n4 Is it ours? | @n4b Rights and obligations | @n4c __@n4d* Occurrence__, too
--- @oc
# Occurrence: did these sales __@ti2 really happen__?
logo luckin-coffee
[left 46]
columns h=430
- @oc1 Period to // June 30, 2019 | ((@oc2 28%))
- @oc3 green Period to // Sept. 30, 2019 | ((@oc4 45%))
[right]
big How much too high its sales // were, the SEC said
text @oc5 "Recorded transactions // and events __@oc6=line actually happened__"
small @oc1 SEC, press release of December 16, 2020
--- @ac
# Accuracy: a real sale, and __@ti3=yellow the wrong amount__
[left 50]
doc The bill to a customer
- Alarm, and one day of work
- (total) @ac1 Total | ((@ac4=black $2,500))
[right]
doc In the books
- @ac2 The same sale
- (total) @ac2 Total | ((@ac3 $5,200))
--- @cu
# Cutoff: a real sale, in __@ti4=yellow the wrong period__
timeline 0..10 pad=170
- @cu 2 __@cu1 December__ ;; Sale recorded
- @cu+0.3 5 December 31 ;; Year-end
- @cu2 7 __@cu3 January 3__ ;; Alarm put in
text @cu4 "Transactions are recorded in __@cu5=line the correct period__"
text @cu6 This year's sales are __@cu7 too high__, and next year's will be __@cu8 too low__
--- @cs
# Classification: in __@ti5=yellow the wrong account__
[left 34]
image cash 1:1 w=440
[right]
table Cash comes in: $20,000 | The other side
- @cs2 What somebody recorded | __@cs3=yellow Sales__
- @cs4 What it really was | __@cs5* Loan from the owner__
text @cs6 "Recorded in the __@cs7=line proper accounts__"
```

That was a balance, on one day. Now take [ti1] a whole year of sales. A sale isn't a thing that you have. It's something that happened, so some of the names change. [n1] [n1b] Existence [n1c] becomes [n1d] occurrence. Did this sale really happen? [n2] [n2b] [n2c] Completeness keeps its name. [n3] [n3b] Valuation [n3c] becomes just [n3d] accuracy. [n4] And there's no separate [n4b] rights claim for a sale. [n4c] It's part of [n4d] occurrence: the sale happened, and it was ours. [oc] That's the claim in the Luckin case. The SEC said that many of its sales [ti2] never happened, [oc1] so the total was too high by about [oc2] 28% in one period, [oc3] and by about [oc4] 45% in the next. [oc5] The claim is that what you recorded [oc6] actually happened. But even a real sale can be wrong. [ac] [ac1] Say that the bill was for [ac4] $2,500, [ac2] and somebody typed [ac3] $5,200. The customer is real, and so is the sale. Only the amount is wrong, and that's [ti3] accuracy. [cu] Or say that a sale is in the books for [cu1] December, [cu2] and the alarm went in on [cu3] January 3rd. That's [ti4] cutoff. [cu4] It has to be in [cu5] the correct period. [cu6] Here, this year's sales are [cu7] too high, and next year's will be [cu8] too low. [cs] And say that the owner lends the company $20,000. The cash is real. [cs2] But somebody records it as [cs3] sales. [cs4] It should have been [cs5] a loan. That's [ti5] classification. [cs6] Things have to be in [cs7] the proper accounts, and that goes for a balance, too.

## The notes make claims, too (pres)

```screen
# A note can be __@ti1 wrong in the same ways__
[left 38]
image notes 1:1 w=470
[right]
list plain
- @o1 The loan payments __@o1b do not add up__ ;; Accuracy
- @o2 A big contract is __@o2b not mentioned__ ;; Completeness
- @o3 Nobody can __@o3b understand it__ ;; __@o3c* Presentation__
--- @prs
# Presentation: can a reader __@ti2 use it__?
[left 50]
big @y1 Hard to follow
text @y1 "Certain indebtedness is // subject to customary financial // maintenance covenants, // __@y1b=yellow as defined therein__."
[right]
big @y2 __@y2b* Clear__
text @y2 The company has to __@y3 keep $1 million__ // in cash, or the bank can // __@y4 ask for its loan back__.
[full]
text @y5 Sales and balances have to be // __@y6* grouped and described__ clearly, too
--- @two
# The AICPA has __@ti3 two lists__
table __@l1* Transactions and events__ in the year | __@l2* Account balances__ at its end
- @a1 Occurrence | @b1 Existence
- @a2 Completeness | @b2 Completeness
- @a3 Accuracy | @b3 Accuracy, valuation, and allocation
- @a4 Cutoff | @b4 Rights and obligations
- @a5 Classification | @b5 Classification
- @a6 Presentation | @b6 Presentation
text @l4 Each list covers __@l4+0.6* its notes__, too
```

Financial statements also have notes, which explain the numbers. And notes [ti1] make claims, too. [o1] Say that a table of loan payments [o1b] doesn't add up. That's accuracy again. [o2] Or a big contract should be in there, and it's [o2b] not. That's completeness. [o3] Or it's all there, and it's true, and [o3b] nobody can understand it. That one is called [o3c] presentation. [prs] Here's the same fact, [ti2] written twice. [y1] The first one is full of [y1b] legal words, and most readers would give up. [y2] [y2b] The second one just says it. The company has to [y3] keep $1 million in cash, or the bank can [y4] ask for its loan back. [y5] And it's the same for sales and balances. They have to be [y6] grouped, and described, so that a reader can use them. [two] So here are [ti3] the AICPA's two lists. [l1] One is for transactions and events, which is what happened during the year. It has six. [a1] Occurrence, [a2] completeness, [a3] accuracy, [a4] cutoff, [a5] classification, [a6] and presentation. [l2] The other is for account balances, at the end of the year, and it has six, too. [b1] Existence, [b2] completeness, [b3] valuation, [b4] rights, [b5] classification, [b6] and presentation. [l4] And each list covers its notes.

## Pick the test that fits (test)

```screen
# Each claim has __@ti1 its own test__
table If you worry about | You can
- @z1 Existence | @z1b __@z1c Write to customers__, or go and count
- @z2 Rights | @z2b __@z2c Read the contracts__
- @z3 Completeness | @z3b Start __@z3c from the papers__, // or look at bills paid after year-end
- @z4 Valuation | @z4b See __@z4c who is late__, and who has paid since
- @z5 Cutoff | @z5b Check the days __@z5c around year-end__
--- @pc
# The PCAOB has __@ti2 five groups__
[left 38]
image pcaob-board 1:1 w=470
[right]
list numbers
- @p1 __@p1b Existence or occurrence__
- @p2 __@p2b Completeness__
- @p3 __@p3b Valuation or allocation__
- @p4 __@p4b Rights and obligations__
- @p5 __@p5b Presentation and disclosure__
small @pc PCAOB standards, for public companies. // The AICPA's two lists are in GAAS
```

So here's what the exam wants you to do. It gives you a worry, and you pick [ti1] the test. [z1] Worried that something isn't real? [z1b] [z1c] Write to the customers, or go and count it. [z2] That it isn't theirs? [z2b] [z2c] Read the contracts. [z3] That something is missing? [z3b] Start [z3c] from the papers. For what a company owes, look at the bills that it paid after the year ended. [z4] That the amount is wrong? [z4b] See [z4c] who's late, and who has paid since. [z5] And for cutoff, [z5b] check the sales [z5c] in the days around the end of the year. [pc] And for a public company, the PCAOB sorts the same ideas into [ti2] five groups. [p1] [p1b] Existence or occurrence, [p2] [p2b] completeness, [p3] [p3b] valuation or allocation, [p4] [p4b] rights and obligations, [p5] and [p5b] presentation and disclosure.

## The questions to ask (recap)

```screen
# For any number, __@ti1 ask these questions__
recap
- @r1 :eye: Is it real? | __@r1b* Existence__, or occurrence for a sale
- @r2 :key-round: Is it theirs? | __@r2b* Rights and obligations__
- @r3 :puzzle: Is it all here? | __@r3b* Completeness__
- @r4 :calculator: Is the amount right? | __@r4b* Accuracy, valuation, and allocation__
- @r5 :calendar: The right time and place? | __@r5b* Cutoff, and classification__
- @r6 :book-open-text: Can a reader use it? | __@r6b Presentation__
```

So for any number, [ti1] ask these questions. [r1] Is it real? That's [r1b] existence, or occurrence for a sale. [r2] Is it theirs? That's [r2b] rights and obligations. [r3] Is anything missing? That's [r3b] completeness. [r4] Is the amount right? That's [r4b] accuracy, valuation, and allocation. [r5] Is it in the right period, and the right account? Those are [r5b] cutoff and classification. [r6] And can a reader use it? That's [r6b] presentation.

## Where to go next (outro)

[links] So the next time that you see a number on a balance sheet, try to hear everything that it's telling you. [next] In the next video, we'll take mistakes where two assertions both look right, and five questions will tell you which one it is.
