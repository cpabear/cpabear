---
number: 4.3
title: Who gets the collateral: // priority and default
subtitle: Two lenders, one machine, and not enough money
bear: coins
---

## First, and still second (hook)

```screen
# Two lenders have a claim on one machine
timeline 0..41 pad=110
- @k1 0 ^ January 10 ;; Kodiak lends
- @b1 22 February 1 ;; The bank files
- @k2 31 ^ February 10 ;; Kodiak files
- @b2 41 February 20 ;; The bank lends
table | Kodiak | The bank
- @k1 Panda owes | @k1 $25,000 | @o $30,000
text @s After the costs, the sale leaves **$45,000** for both
```

Panda Industries has a machine that cuts bamboo, and two lenders have a claim on it. [k1] Kodiak lends Panda $25,000 on January 10, and Panda signs the machine over as collateral. [b1] On February 1, Panda signs an agreement with a bank, too, and the bank files right away. [k2] Kodiak files on February 10. [b2] And on February 20, the bank finally lends its money. [o] $30,000. Then Panda stops paying everybody. [s] The machine is sold, and after the costs, there's $45,000 for both of them. That isn't enough. So who gets paid first? Kodiak lent first. It was even perfected first. And it still comes in second. [title] In this video, you'll see why, and then we'll pour out the money from the sale, a dollar at a time.

## First to file or perfect (first)

```screen
# The earlier of two dates is what counts
table | Kodiak | The bank
- @a It attached on | January 10 | February 20
- @f It was filed on | February 10 | February 1
- @p It was perfected on | @p1 February 10 | @p2 February 20
- (total) @w First to file or perfect | @w1! February 10 | @w2! ==@w2+0.5 February 1==
--- @why
# Why does a form beat a real loan?
[left 46]
image empty-drawer 4:3 ;; A banker, a polar bear, at a records office, looking into an empty file drawer
[right]
table The date | Who is on file
- @n1 January 10 | Nobody
- (hl@look+0.5) @look February 1 | The bank
- @n3 February 10 | Kodiak, too
```

Both of these interests are perfected, so here's the rule. The first one to file or to perfect wins. That's two dates for each lender, and you use the earlier one. [a] Kodiak's interest attached on January 10, when it lent the money. The bank's had to wait for its loan, on February 20. [f] Kodiak filed on February 10, and the bank filed on February 1. [p] So Kodiak was perfected [p1] on February 10. The bank couldn't be perfected before it lent, [p2] so that's February 20. [w] Now take the earlier date for each one. For Kodiak, [w1] it's February 10. For the bank, [w2] it's February 1, the day it filed. So the bank is first. [why] Why should a form beat a real loan? Because anybody can look up a form. [n1] In January, Kodiak had a claim on the machine, and it hadn't told anybody. [look] When the bank looked, on February 1, there was nothing there, so it filed. [n3] By the time Kodiak did, it was second.

## Change the facts (change)

```screen
# What if somebody never files?
table | First in line | Why
- @c1 Both of them file | The bank | It filed first
- @c2 Only Kodiak files | @c2b! Kodiak | @c2b! Perfected beats unperfected
- @c3 Neither one files | @c3b! Kodiak | @c3b! First to attach
```

[c1] That was with both of them on file. Let's change it. [c2] Say that the bank never filed, and Kodiak did. Now one is perfected, and the other isn't. [c2b] Perfected always beats unperfected, so it's Kodiak. [c3] And what if neither one ever filed? [pause 1] [c3b] Then you go by who attached first, and that's Kodiak, too, on January 10. That's the only time when attachment decides it. So look at who's perfected before you look at any dates.

## Cutting in line (pmsi)

```screen
# The seller of something new can go first
timeline 0..30 pad=90
- @m1 0 June 3 ;; Panda gets the saw
- @m2 15 June 18 ;; Sloth files
- @m3 20 June 23
- @m4 span green 0..20 20 days for equipment
table What Sloth sold | It beats the bank if
- @e Equipment | It is perfected within 20 days
- @i Inventory | It is perfected, and has told the bank, by delivery
```

There's one way to cut in line. Say that Panda needs a new saw, and Sloth Tools sells it one on credit. [m1] It arrives on June 3, and Sloth keeps a claim on it for the price. That's a purchase money security interest. The bank's agreement covers all of the equipment that Panda ever gets, and the bank filed back in February. So the bank should win, right? Not here. [m4] For equipment, Sloth has 20 days after delivery to get perfected. [m2] It files on June 18, [e] so it goes ahead of the bank. That's fair, because without Sloth's credit, there'd be no saw. [m3] If it waits past June 23, it loses that. [i] And if Panda were going to resell the saws, they'd be inventory, and it's harder. By the time they arrive, Sloth would have to be perfected, and it'd have to have told the bank.

## Can a lender take it from a buyer? (buyers)

```screen
# Some buyers take the goods free and clear
svg h=626
<g data-at="r1"><text x="0" y="32" font-weight="500">Bought from the store</text></g>
<g data-at="r1" data-fx="fade"><icon name="store" x="70" y="92" size="140" /><icon name="house" x="1610" y="92" size="140" /><text x="70" y="272" text-anchor="middle">Store</text><text x="1610" y="272" text-anchor="middle">Ben</text></g>
<road y="162" from="170" to="1510" around="840" data-at="r1" />
<g data-at="r1+0.4" data-fx="left"><icon name="sofa" x="840" y="92" size="140" /></g>
<g data-at="k1"><text x="1680" y="32" text-anchor="end">Ben keeps it</text></g>
<g data-at="r2"><text x="0" y="372" font-weight="500">Bought from Ben</text></g>
<g data-at="r2" data-fx="fade"><icon name="house" x="70" y="432" size="140" /><icon name="house-heart" x="1610" y="432" size="140" /><text x="70" y="612" text-anchor="middle">Ben</text><text x="1610" y="612" text-anchor="middle">Ava</text></g>
<road y="502" from="170" to="1510" around="840" data-at="r2" />
<g data-at="r2+0.4" data-fx="left"><icon name="sofa" x="840" y="432" size="140" /></g>
<g data-at="k2"><text x="1680" y="372" text-anchor="end">Ava keeps it, if nothing was filed</text></g>
```

Lenders also lose to some buyers. [r1] Ben buys a sofa from a store, and the store's bank has a perfected claim on everything in there. Can the bank take Ben's sofa? [k1] No. He's a buyer in the ordinary course of business, so he takes it free of the store's lender, even if it filed. You couldn't shop any other way. [r2] Now Ben, who bought that sofa on credit, sells it to his neighbor, Ava. The store still has a claim on it, and as you saw last time, it's perfected with no filing. [k2] If Ava buys it for her own home, and doesn't know about the claim, she keeps it. The store could have stopped that, but only by filing.

## From default to sale (default)

```screen
# The lender can act without going to court
svg h=400
<trail y="188" stops="c1 150, c2 495, c3 840, c4 1185, c5 1530" />
<g data-at="c1"><icon name="calendar-x" x="150" y="104" size="46" /><text class="sm" x="150" y="252" text-anchor="middle" font-weight="500">Default</text><text class="sm ax" x="150" y="298" text-anchor="middle">Panda stops<tspan x="150" dy="42">paying</tspan></text></g>
<g data-at="c2"><icon name="truck" x="495" y="104" size="46" /><text class="sm" x="495" y="252" text-anchor="middle" font-weight="500">Repossess</text><text class="sm ax" x="495" y="298" text-anchor="middle">No breach of<tspan x="495" dy="42">the peace</tspan></text></g>
<g data-at="c3"><icon name="mail" x="840" y="104" size="46" /><text class="sm" x="840" y="252" text-anchor="middle" font-weight="500">Notice</text><text class="sm ax" x="840" y="298" text-anchor="middle">Reasonable,<tspan x="840" dy="42">to Panda</tspan></text></g>
<g data-at="c4"><icon name="gavel" x="1185" y="104" size="46" /><text class="sm" x="1185" y="252" text-anchor="middle" font-weight="500">Sale</text><text class="sm ax" x="1185" y="298" text-anchor="middle">Commercially<tspan x="1185" dy="42">reasonable</tspan></text></g>
<g data-at="c5"><icon name="banknote" x="1530" y="104" size="46" /><text class="sm" x="1530" y="252" text-anchor="middle" font-weight="500">Payout</text><text class="sm ax" x="1530" y="298" text-anchor="middle">In a set<tspan x="1530" dy="42">order</tspan></text></g>
```

Now back to the machine. [c1] Panda is in default. [c2] The bank can go and get the machine. It doesn't need a court, as long as it can do it without a breach of the peace. No threats, and no fights. [c3] It gives Panda reasonable notice, [c4] and then it sells the machine in a commercially reasonable way, like an auction that it really advertised. [c5] And then the money goes out, in a set order.

## Pour out the money (pour)

```screen
# The machine sells for $50,000
stack @sale max=50000 Who gets the $50,000
- @p1 gray 5000 $5,000 ;; Costs
- @p2 green 30000 $30,000 ;; The bank
- @p3 gray 15000 $15,000 ;; Kodiak
text @dem Kodiak has to **ask for it**, in a signed demand
text @q3 Kodiak is still owed $25,000 - $15,000 = ==@q4 $10,000==
```

[sale] The machine sells for $50,000. [p1] The first $5,000 pays for getting it back, and for selling it. [p2] The bank is next, with its $30,000, and it's paid in full. [p3] That leaves $15,000, and it goes to Kodiak. [dem] But only if Kodiak asks. A lender that's second in line has to send a signed demand before the money goes out. [q3] Kodiak was owed $25,000. [q4] So Panda still owes it $10,000, and that's called a deficiency. Selling the machine doesn't wipe out the rest of the debt.

## Try a better price (try)

```screen
# What if it sells for $63,000?
[left 58]
table tight In this order | Amount
- @t1 Costs of the sale | $5,000
- @t2 The bank | $30,000
- @t3 Kodiak, which sent its demand | $25,000
- @t4 Panda | ?
[right]
countdown
--- @ans
# Panda gets what nobody else is owed
bridge h=440 $
- @a1 (start) Sale | 63000
- @a2 Costs | -5000
- @a3 The bank | -30000
- @a4 Kodiak | -25000
- @a5 (total) Panda | 3000
text @a6 That is the ==@a6 surplus==
```

Your turn. Say that the machine sells for $63,000. [t1] The costs are the same, [t2] and the bank is owed the same, [t3] and so is Kodiak, which did send its demand. [t4] What does Panda get? [stop] Stop the video here, and work it out. [pause 8] [ans] Start with [a1] $63,000. [a2] Take out the costs, [a3] and then the bank. [a4] This time there's enough for Kodiak's whole $25,000. [a5] And $3,000 is left, so it goes to Panda. [a6] That's the surplus. The bank can't keep it. It gets what it's owed, and nothing more.

## Buying it back (redeem)

```screen
# Until the sale, Panda can redeem the machine
[left 56]
table To get it back | Amount
- @r1 The whole loan, now due | $30,000
- @r2 The bank's costs so far | 1,500
- (total) @r3 Panda pays | $31,500
[right]
note @r4 Only until the sale ;; After that, it's too late
[full]
text @r0 The $2,000 that it missed isn't enough
--- @keep
# Can the lender just keep the collateral?
table The lender wants to keep it | Can it?
- @k1 For the whole debt | @k1b! Yes, unless the debtor objects in 20 days
- @k2 For part of the debt | @k2b! Only if the debtor agrees
- @k3 Consumer goods, 60% paid | @k3b! No, it has to sell within 90 days
```

What if Panda wants its machine back? Until it's sold, Panda can redeem it. [r0] Say it missed $2,000 of payments. Is that enough? Usually not. A loan agreement often lets the bank call the whole loan when you miss a payment. [r1] If it did, all $30,000 is due. [r2] Add what the bank has spent so far, $1,500 on the repossession. [r3] So Panda pays $31,500. [r4] And once the machine is sold, it's too late. [keep] One more question. Can a lender skip the sale, and keep the thing? [k1] It can offer to keep it and cancel the whole debt. [k1b] That works, unless the debtor objects within 20 days. [k2] If it wants to keep it and still collect the rest, [k2b] the debtor has to agree. [k3] And for consumer goods that are 60% paid for, [k3b] it can't keep them. It has to sell within 90 days, because a sale protects the buyer, who may have some money coming back.

## All of it on one screen (recap)

```screen
# First the line, then the money
recap
- @r1 Who is first? | @r1b Perfected, then first to file or perfect
- @r2 Seller of a new thing | @r2b 20 days, or notice for inventory
- @r3 Buyer from a store | @r3b Keeps it
- @r4 The money goes to | @r4b Costs, lenders, then the debtor
- @r5 To redeem | @r5b The whole debt, plus costs
```

So you work in two steps. First the line, and then the money. [r1] Who's first? [r1b] A perfected lender, and between two of those, the first to file or perfect. [r2] Somebody who sold the debtor a new thing on credit can go ahead, [r2b] if it's quick, or, for inventory, if it gives notice, too. [r3] Somebody who buys from a store [r3b] keeps what they bought. [r4] Then the money pays [r4b] the costs, the lenders in order, and the debtor last. [r5] And to redeem, [r5b] it's the whole debt, plus the costs.

## One from the book (question)

Here's one from the practice set. Grizzly's equipment has been repossessed, and it wants it back before the sale. You'll get more numbers than you need, so decide which ones belong. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly has to pay all of it
[left 52]
table
- @a The loan, all of it due | $40,000
- @b Repossession | 2,500
- @c Advertising the sale | 1,000
- (total) @d To redeem | $43,500
[right]
answers
- @x1 $9,500 ;; Only the missed payments, plus costs
- @x2 $40,000 ;; Leaves out the costs
- @ok $43,500
- @x3 $55,000 ;; What the equipment is worth
```

The bank called the whole loan, [a] so all $40,000 is due. [b] Add the $2,500 that it cost to repossess the equipment, [c] and the $1,000 for the advertising. [d] That's $43,500, [ok] and that's what it takes. [x1] If you got $9,500, you used the missed payments. They stopped mattering when the bank called the loan. [x2] $40,000 forgets what the bank has already spent. [x3] And $55,000 is what the equipment is worth. That's why Grizzly wants it back, but it isn't what Grizzly owes.

## Where to go next (outro)

So before you follow the money, get the line right. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with one debtor and four lenders. [next] In the next video, there's hardly anything to sell. Somebody can't pay anyone, and we'll see what bankruptcy lets them keep. [date] See you there.
