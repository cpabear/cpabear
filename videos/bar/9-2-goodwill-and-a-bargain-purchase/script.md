---
number: 9.2
title: Goodwill, and the deal // that was a bargain
subtitle: Two bars, and a name for the gap between them
bear: coins
question: MCQ-BAR-01548
---

## Twice what the books say (hook)

```screen
# Grizzly paid more than twice what the books say
[left 54]
doc Moon Bear Boats ;; Balance sheet
- @a1 Boats and parts | $250,000
- @a1 Shipyard | 450,000
- @a1 Goodwill | 120,000
- @a1 Debt | (250,000)
- (hl@a2) @a2 Equity | $570,000
[right]
cap @a3 What Grizzly paid
big @a3 $1,260,000
image city-bond 1:1 w=310
```

Moon Bear Boats makes small wooden boats, and it's for sale. [a1] Here's its balance sheet. The boats, the shipyard, some goodwill, and a loan. [a2] It adds up to $570,000 of equity. [a3] And Grizzly Inc. just paid $1,260,000 for it. That's more than double. So did Grizzly make a terrible deal? Not really. It just isn't buying what's on this page. [title] In this video, we'll measure what Grizzly paid, and then what it really got. Those are two bars, and most of the time there's a gap between them.

## The first bar (paid)

```screen
# The first bar: everything the seller gets
[left 68]
stack max=1400 What Grizzly paid: $1,260,000
- @b1 gray 800 $800,000 ;; Cash
- @b2 gray 400 $400,000 ;; Shares
- @b3 gray 60 $60,000 ;; Earn-out
table Not in the bar | Where it goes
- @b4 Bankers and lawyers, $50,000 | @b4b Expense
- @b5 Cost of issuing the shares, $10,000 | @b5b Less paid-in capital
[right]
image working-capital-pipes 1:1 w=380
```

Start with the price. It's everything that Grizzly gives to the seller, and you measure it on the day that Grizzly takes control. [b1] There's $800,000 in cash. [b2] There are 10,000 shares of Grizzly, at $40 each. That's what they trade for on that day, not on the day that they signed the deal. [b3] And if the boats sell well in the next two years, the seller gets more. That promise is worth $60,000 today, so it counts today. Now watch what's not in the bar. [b4] Grizzly paid $50,000 to its bankers and lawyers. The seller didn't get that. [b4b] So it's an expense. [b5] It also cost $10,000 to issue the new shares. [b5b] That one comes out of paid-in capital.

## The second bar (got)

```screen
# The second bar: fair value, piece by piece
table What Grizzly got | On the old books | At fair value
- @c1 Boats and parts | $250,000 | @c1b $300,000
- @c2 Shipyard | 450,000 | @c2b 700,000
- @c3 The name and the patents | - | @c3b 350,000
- @c4 Old goodwill | 120,000 | @c4b -
- @c5 Debt | (250,000) | @c5b (250,000)
- (total) @c6 Net assets | $570,000 | @c6b $1,100,000
```

Now what did Grizzly get? Go line by line, and forget the old amounts. [c1] The boats and parts were on the books at cost. [c1b] They're worth $300,000. [c2] The shipyard is on a lake, and the land was bought 30 years ago. [c2b] Today, it's worth $700,000. [c3] Then there's something that wasn't on the books at all. Moon Bear built up its own name, and it has patents on its designs. [c3b] Those are worth $350,000, and Grizzly records them, even though Moon Bear never did. [c4] What about the goodwill from the old books? [c4b] Leave it out. That was for some deal that Moon Bear did years ago. [c5] And the debt [c5b] is still $250,000. [c6] So the books said $570,000, [c6b] and what Grizzly got is worth $1,100,000.

## Can you point at it? (identify)

```screen
# It needs a legal right, or a buyer of its own
[left 44]
image ship 1:1 w=440
[right]
table The asset | On its own line?
- @d1 The name | Yes, a legal right
- @d2 The patents | Yes, a legal right
- @d3 A customer list | Yes, it can be sold
- (hl@d4b) @d4 The crew | @d4b No, it is in goodwill
```

How do you know what gets its own line? There are two ways in. [d1] One is a contract or a legal right. The name has that, [d2] and so do the patents. [d3] The other is that you could sell it by itself. If Moon Bear had a customer list that somebody would buy, it'd count. You only need one of the two. [d4] So what about the crew? These people have built boats together for 20 years. They may be the best part of the whole deal. [d4b] But you can't sell them, and they can leave. So a workforce never gets its own line. What Grizzly paid for them is inside the goodwill.

## The gap (gap)

```screen
# The gap is goodwill
[left 66]
stack max=1400 What Grizzly paid: $1,260,000
- @e1 gray 1260 $1,260,000 ;; To the seller
stack max=1400 What Grizzly got: $1,100,000
- @e2 gray 1100 $1,100,000 ;; Net assets at fair value
- @e3 green 160 $160,000 ;; Goodwill
text @e4 Goodwill is only **what is left over**
[right]
image funded-research-lab 1:1 w=380
--- @m0
# Every mistake ends up in goodwill
[left 68]
table If you | Goodwill comes out at
- @m1 Put the bankers in the price | $210,000
- @m2 Miss the name and the patents | $510,000
- @m3 Count the old goodwill | $40,000
- (total) @m4 Get both bars right | $160,000
[right]
image currency-option-floor 1:1 w=380
```

Now put the two bars together. [e1] Grizzly paid $1,260,000. [e2] It got net assets worth $1,100,000. [e3] The gap is $160,000, and that's goodwill. [e4] You never go out and measure goodwill. You measure everything else, and goodwill is what's left over. [m0] So if you make a mistake anywhere else, it ends up in here. [m1] Put the $50,000 for the bankers in the price, and goodwill is $210,000. [m2] Miss the name and the patents, because they weren't on the old books, and it jumps to $510,000. [m3] Count the old goodwill as something that you got, and it drops to $40,000. That's how the wrong answers on the exam are made. [m4] So get both of the bars right first, and the goodwill will take care of itself.

## The entry (entry)

```screen
# Both bars go into one entry
[left 66]
journal Grizzly buys Moon Bear Boats
- @j1 Dr Identifiable assets | 1,350,000
- (hl@j2) @j2 Dr Goodwill | 160,000
- @j3 Cr Debt | 250,000
- @j4 Cr Cash | 800,000
- @j5 Cr Common stock and paid-in capital | 400,000
- @j6 Cr Earn-out liability | 60,000
[right]
image bond 1:1 w=380
```

Here's the entry. [j1] Debit the assets at fair value. That's the boats, the shipyard, the name, and the patents, $1,350,000. [j2] Debit goodwill, $160,000. [j3] Grizzly takes over the debt. [j4] Then credit what it paid. The cash, [j5] the shares, at $40 each, [j6] and the earn-out, because Grizzly may still have to pay that. The $50,000 for the bankers has an entry of its own.

## A seller in a hurry (try)

```screen
# Is it goodwill, or something else?
[left 62]
table tight Grizzly buys a small marina | Amount
- @f1 Price, all cash | $600,000
- @f2 Assets at fair value | $900,000
- @f3 Liabilities | $200,000
- @f4 Repairs promised to customers, found later | $30,000
[right]
countdown
image bank 1:1 w=290
--- @done
# This time, the gap is on the other side
[left 66]
stack max=760 What Grizzly got: $670,000
- @g1 gray 670 $670,000 ;; $900,000 - $230,000
stack max=760 What Grizzly paid: $600,000
- @g2 gray 600 $600,000 ;; Cash
- @g3 green 70 $70,000 ;; Gain
text @g4 It is called a **bargain purchase**
[right]
image cash 1:1 w=380
--- @g5
# Check again before you take the gain
[left 66]
list numbers
- @g6 Look again ;; Did you miss something that it owes?
- @g7 Then take what is left ;; In income, on the first day
journal Grizzly buys the marina
- @k1 Dr Identifiable assets | 900,000
- @k2 Cr Liabilities | 230,000
- @k3 Cr Cash | 600,000
- (hl@k4) @k4 Cr Gain on bargain purchase | 70,000
[right]
image coins 1:1 w=380
```

Now a different deal. The owner of a marina is sick, and has to sell it fast. [f1] Grizzly pays $600,000 in cash. [f2] The assets are worth $900,000, [f3] and the marina owes $200,000. [f4] Then Grizzly looks through everything one more time, and it finds $30,000 of repairs that the marina had promised to its customers. What does Grizzly record? [stop] Stop the video here, and work it out. [pause 8] [done] The marina really owes $230,000, [g1] so Grizzly got $670,000 of net assets. [g2] It only paid $600,000. [g3] The gap is $70,000, but now it's on the other side. There's no such thing as negative goodwill. [g4] It's a gain, and the deal is called a bargain purchase. [g5] But before you can take the gain, [g6] you have to look again. Why? Because nobody likes to sell something for less than it's worth. If it looks like you got a bargain, maybe you missed something that it owes. Here, Grizzly did. Without that second look, the gain would've been $100,000. [g7] Whatever is left goes straight to income, on the first day. [k1] So the entry has the assets at $900,000, [k2] the liabilities at $230,000, with the repairs, [k3] and the cash. [k4] And the gain makes it balance.

## Before you answer (recap)

```screen
# Two bars, and one gap
recap
- @r1 What you paid | @r1b Cash, shares, and earn-out
- @r2 Bankers and lawyers | @r2b An expense
- @r3 What you got | @r3b Net assets at fair value
- @r4 You paid more | @r4b Goodwill
- @r5 You paid less | @r5b Check again, then a gain
```

So you have two bars. [r1] What you paid [r1b] is the cash, the shares, and any earn-out, at fair value. [r2] The bankers and the lawyers [r2b] stay out. [r3] What you got [r3b] is the net assets at fair value, with the ones that nobody recorded, and without the old goodwill. [r4] If you paid more, [r4b] the gap is goodwill. [r5] If you paid less, [r5b] check again, and then it's a gain.

## One from the practice set (question)

This one's from the practice set. Bear buys all of Polar, for cash. You get the old books, the fair values, and some goodwill that Polar already had. Draw the two bars before you look at the choices. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Use fair value, and leave the old goodwill out
[left 52]
table Bear and Polar | Amount
- @w1 Assets at fair value | $1,600,000
- @w2 Liabilities | (400,000)
- (total) @w3 What Bear got | $1,200,000
- @w4 What Bear paid | $1,500,000
- (total) @w5 Goodwill | $300,000
[right]
answers
- @x1 $150,000 ;; Counts the old goodwill
- @ok $300,000
- @x2 $450,000 ;; Adds the old goodwill
- @x3 $500,000 ;; Uses the old books
```

[w1] Start with what Bear got. The assets are worth $1,600,000, [w2] less $400,000 of liabilities. [w3] That's $1,200,000. [w4] Bear paid $1,500,000. [w5] So the goodwill is $300,000, [ok] and that's the answer. The other ones are all about what you did with the old books. [x1] $150,000 counts Polar's old goodwill as something that Bear got. [x2] $450,000 adds it on top. [x3] And $500,000 uses the old amount for the assets, $1,400,000, and not what they're worth.

## Where to go next (outro)

So measure what you paid, measure what you got, and let the gap tell you what it is. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] But Grizzly bought all of Moon Bear. In the next video, the buyer only takes 80%, and somebody else keeps the rest. [date] See you there.
