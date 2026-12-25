---
number: 6.6
title: Walk one sale // through the system
subtitle: One order, five stops, and two controls that did not work
bear: journal
strip: Order | Credit | Ship and bill | Unbilled | Close
question: MCQ-AUD-00376
links: Controls in Business Processes: the chapter, practice questions, and simulations
---

## Nobody stopped it (hook)

```screen
# This order went straight through
[left 52]
doc Sales order SO-48213 ;; Bear Co., October 6
- @cust Customer | Sun Bear Sporting
- @amt Order | $35,000
- @owed Already owed | $128,400
- @lim Credit limit | $150,000
- @held Held for approval? | No
[right]
note @over $13,400 over the limit ;; And nobody approved it
```

In October, Bear Co. got an order from a customer called [cust] Sun Bear Sporting, [amt] for $35,000. [owed] Sun Bear already owed $128,400, [lim] and its credit limit is $150,000. So this order put it over. [over] By $13,400. [held] And it went straight through. Nobody held it, and nobody approved it. Did somebody break a rule? [title] In this video, we're the auditors, and we'll walk that one order through the whole company. We'll find out why nobody stopped it, and we'll find something worse on the way.

## How to walk (how)

```screen
# Ask at every stop, and then see it for yourself
[left 46]
image clerk 4:3 ;; An auditor with a notepad beside a customer service clerk, both looking at the clerk's screen
[right]
list numbers
- @pick One typical sale ;; From this year
- @orig Begin with the customer's order ;; Not with the ledger
- @fwd Follow it forward ;; With the people who do the work
- @see Ask, and then check ;; Look, watch, or try it
```

This is called a walkthrough. [pick] You pick one typical sale from this year. [orig] You begin where it began, with the customer's order. [fwd] And you follow it forward, step by step, sitting down with the people who really do the work. [see] At every stop, you ask what's supposed to happen. Then you check. You look at the document, you watch somebody do it, or you try it yourself. That last part matters, because asking is never enough. People tell you how it should work, and they usually believe it.

## The order (order)

```screen
strip 1
# The clerk cannot change a price
[left 55]
doc Purchase order SB-7731 ;; From Sun Bear Sporting
- @tents 120 tents at $185 | $22,200
- @bags 200 sleeping bags at $64 | 12,800
- (total) @tot Total | $35,000
[right]
list
- @agree It agrees with the sales order
- @prices The prices agree with the price file
- @try We asked the clerk to change one ;; @lock The field was locked
strip done 1 @ok Works
```

Stop one is the order. [tents] Sun Bear asked for 120 tents, [bags] and 200 sleeping bags. [tot] That's $35,000. [agree] We compare its purchase order with the sales order that Bear's clerk typed in, and they agree. [prices] We compare the prices with the company's price file, and those agree, too. The clerk tells us that nobody at this desk can change a price. So what do we do? [try] We ask the clerk to try. Type in a different price, and see what happens. [lock] The field is locked. [ok] So here's a control that's designed well, and we saw it work.

## The credit check (credit)

```screen
strip 2
# Why did nobody hold the order?
stack max=180000 What Sun Bear would owe: $163,400
- @had 128400 $128,400 ;; Already owed
- @new green 35000 $35,000 ;; This order
- (mark) @lim 150000 Limit: $150,000
flow
- @ask Is the customer in its first 12 months? | @no No > No credit check at all
--- @share
strip done 2 @gap A gap in the design
# The credit check covers 6.4% of sales
stack max=100
- @est 93.6 93.6% ;; Established, and never checked
- @kind green 6.4 6.4% ;; New
[left 50]
note Is it in use? ;; @did Yes
[right]
note Is it well designed? ;; @des No
```

Stop two is credit, and this is the one we came for. [had] Sun Bear owed $128,400. [new] Add this order, and it's $163,400. [lim] The limit is $150,000. So why didn't the system stop it? We ask the credit manager, and then we look at the setting. [ask] The system only checks new customers, in their first 12 months. [no] Sun Bear has been buying from Bear for years, so nobody checked. The credit manager looks at past-due balances once a month, and that's after the goods are gone. [share] How big is this hole? [kind] New customers are only 6.4% of Bear's sales. [est] The other 93.6% never get checked. So what kind of problem is that? Did the control fail? [pause 1.5] [did] No. It held every order that it was told to hold. [des] It just wasn't told to hold enough of them. [gap] That's a gap in the design. Nobody broke a rule. The rule was too small.

## Ship it and bill it (ship)

```screen
strip 3
# Bear bills what it shipped, not what was ordered
table  | Ordered | Shipped | Billed
- @t Tents, at $185 | 120 | @ts 120 | @tb $22,200
- @b Sleeping bags, at $64 | 200 | @bs ==190== | @bb 12,160
- (total) @inv Invoice | | | $34,360
text @why The quantity and the date come from the shipment.
strip done 3 @ok Works
```

Stop three is the warehouse. [t] Sun Bear ordered 120 tents, [ts] and 120 went out on October 8. [b] It ordered 200 sleeping bags, [bs] but only 190 were on the shelf. The other 10 went out later. So what should the invoice say? [tb] 120 tents, [bb] and 190 bags, not 200. [inv] That's $34,360, and that's exactly what we find. [why] The system takes the quantity from the shipment, not from the order, and it uses the ship date. [ok] So this one works, and our order turned out to be a good one to pick. If everything had shipped, we couldn't have seen the difference.

## The report nobody reads (unbilled)

```screen
strip 4
# Bear has a control for missed invoices
[left 60]
doc Shipments with no invoice ;; Emailed every morning
- @who Goes to | Billing supervisor
- @clr What to do | Clear every item
- @ini Proof | Initials in the log
[right]
note @ask Show us October 8 ;; @initials With the initials on it
--- @log
# Nobody has read this report since August
timeline 0..83 pad=170
- @last 0 August 21 ;; The last initials
- @newsup 24 September 14 ;; A new supervisor starts
- @ship 48 October 8 ;; Our sale ships
- @today 83 November 12 ;; We ask for the report
- @span span green 0..83 The report goes to an old email address
strip done 4 @bad Not in use
--- @run
# So 46 shipments were never billed
[left 67]
columns h=400 $
- @c1 0 to 30 days | 63,550
- @c2 31 to 60 days | 88,100
- @c3 Over 60 days | 60,800
[right]
note @sum $212,450 ;; Shipped, and not recorded
note @mat Materiality ;; $400,000
```

Stop four. What happens if a shipment never makes it to billing? Bear has a control for that, and it's a good one. Every morning, the system makes a list of shipments that have no invoice. [who] It goes to the billing supervisor, [clr] who clears each one, [ini] and initials the report. [ask] So we ask to see the one for October 8, the day our order shipped, [initials] with the initials on it. [log] There isn't one. [last] The last initials in the log are from August 21. That was the old supervisor's last day. [newsup] The new one started on September 14, and has never heard of the report. [span] It still goes out every morning, to an email address that nobody opens. [ship] So nobody was checking when our sale shipped, [today] and nobody has checked since. [bad] The design is fine. It just isn't being used. [run] We run the report ourselves, and there are 46 shipments on it that were never billed. [c1] Some are recent, [c2] but most of them have been sitting there for over a month, [c3] and a few of them for over two. [sum] That's $212,450, [mat] more than half of materiality. And notice this. Our own sale was billed just fine. If we'd only looked at our own invoice, we'd have missed all of it. We found it because we asked to see the proof.

## Into the statements (close)

```screen
strip 5
# The books agree, and 46 sales are still missing
[left 54]
journal October 8
- @dr Dr Accounts receivable | 34,360
- @cr Cr Sales revenue | 34,360
[right]
list
- @paid Sun Bear paid on November 6
- @rec Customer accounts agree with the ledger
- @miss The 46 shipments are in neither one
strip done 5 @ok Works
```

The last stop is the close. [dr] The invoice went into receivables, [cr] and into sales. [paid] Sun Bear paid it on November 6. [rec] Every month, an accountant compares the customer accounts with the general ledger, and the controller signs it. We look at October. There's no difference, [ok] and that control works. So does that make you feel better about those 46 shipments? [pause 1.5] [miss] It shouldn't. They aren't in the customer accounts, and they aren't in the ledger, so the two agree perfectly. A control can work, and still have nothing to say about your problem.

## Two ways to be wrong (two)

```screen
strip done 5 @start+0.1 Works
# A control needs a good design, and somebody using it
table  | Good design? | In use?
- @a Locked prices | @a1 Yes | Yes
- @b Credit check | @b1 **No** | @b2 Yes
- @c Bill what shipped | @c1 Yes | Yes
- @d Unbilled shipments report | @d1 Yes | @d2 **No**
- @e Monthly reconciliation | @e1 Yes | Yes
--- @next
# What we do about it at year-end
table  | What we do | Why
- @n1 Credit check | Compare every balance with its limit | @w1 Customers who cannot pay
- @n2 Unbilled report | Match a year of shipments to invoices | @w2 Sales that were left out
```

So that's five stops, and at each one we had two questions. Is this control designed well enough to do its job? And is anybody using it? [a] The locked prices [a1] pass both. [b] The credit check [b1] fails the first one. They use it every day, [b2] but it can't do the job. [c] Billing [c1] passes both. [d] The report on unbilled shipments [d1] is well designed, [d2] but nobody is using it. [e] And the reconciliation [e1] passes. Those two problems look alike, but we handle each of them in its own way. [next] For credit, [n1] we'll compare every customer's balance with its limit, [w1] since we're worried about customers who can't pay. For the report, [n2] we'll match the whole year's shipments to the invoices, [w2] since we're worried about sales that were left out. And we'll ask Bear to bill those 46 shipments now.

## What one sale cannot tell you (limits)

```screen
# One walk shows design and use, not a whole year
list
- (v) @v1 Is the control designed well?
- (v) @v2 Is somebody using it?
- (x) @x1 Did it work all year? ;; That takes a test of controls
note @x1+13.5 One exception, under AICPA standards ;; Some automated controls, if the general IT controls work
```

One more thing before you try this. We walked one sale. What can we really say? [v1] We can say whether the control is designed well. [v2] We can say whether somebody is using it. [x1] But we can't say that it worked all year. If you watch a supervisor check one report in October, that tells you nothing about March. To rely on it, you'd have to test it, and that's a different job. There's one exception, for some automated controls, and it only works if the company's general {IT|I T} controls are good.

## The walk (recap)

```screen
# How to walk a sale
recap
- @r1 Pick one real sale | Typical, and from this year
- @r2 Begin with the customer | And go forward, to the statements
- @r3 Ask, and then check | Asking is never enough
- @r4 Ask two things about each control | Good design? In use?
- @r5 Know what you have | One sale, not the whole year
```

So here's how you walk a sale. [r1] Pick a real one, a typical one, from this year. [r2] Begin with the customer's order, and go forward until you're in the financial statements. [r3] At every stop, ask, and then check. [r4] For each control, ask if it's designed well, and if anybody is using it. [r5] And remember that it's one sale, not the whole year.

## Your turn (question)

Here's a short one from the book. Polar's auditor is planning a walkthrough of its sales process, and you get four ways to do it. Only one of them does everything that we just did. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A real sale, from this year, going forward
[left 36]
list
- (v@k1) @k1 From this year
- (v@k2) @k2 A real sale
- (v@k3) @k3 Begins with the order
- (v@k4) @k4 Goes forward
[right]
answers
- @x2 Select a sale from the prior year... ;; Last year's process
- @x3 Review Polar's flowchart... ;; A map, not a sale
- @x1 Select a sale from the revenue account... ;; Goes backward
- @ok Select a current-year sale...
```

Check each choice against what we did. [k1] We used a sale from this year, [x2] so last year's sale is out. It would show you how things worked then. [k2] We followed a real sale, with the people who handled it. [x3] A flowchart is only a map, and going over it with the sales manager is just asking. [k3] We began with the customer's order, [k4] and we went forward. [x1] Picking a sale out of the revenue account and going back is a good test for something else. It's vouching. [ok] So it's the one that takes a sale from this year, and follows it forward from the customer's order.

## Where to go next (outro)

So nobody broke a rule on that order. You only find that out by walking it. [links] The full chapter is free on cpabear.com, and this case is in it, with a lot more to find. Look at who can change a customer's credit limit. [next] In the next video, you'll get a set of controls, and decide which ones have a bad design, and which ones just aren't being used. [date] See you there.
