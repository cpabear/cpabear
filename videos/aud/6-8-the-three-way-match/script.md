---
number: 6.8
title: Buying and paying: // the three-way match
subtitle: An honest-looking bill that's $1,000 too high
bear: high-five
question: MCQ-AUD-00730
---

## Nothing's wrong with this bill (hook)

```screen
# Would you pay this?
[left 54]
doc Invoice 9031 ;; Prairie Mills, to Moon Bear Bakery
- @a Flour | 300 bags
- @b Price | $22 a bag
- (total) @c Please pay | $6,600
[right]
image flour 4:3 ;; A person with a clipboard counting sacks of flour on a pallet at a bakery's back door
```

This bill just came to Moon Bear Bakery. It's from a real company, one that the bakery's used for years. [a] It's for flour, and the bakery really did order flour. [b] 300 bags, at $22 each. [c] And that's $6,600. The math is right. So would you pay it? If you do, you'll lose $1,000. And you could look at this piece of paper all day, and never see why. [title] In this video, we'll put it next to two other pieces of paper, and find the thousand dollars. Then we'll ask what the match can't catch.

## Five people for one bag of flour (people)

```screen
# Five people, so that no one can do it alone
svg h=400
<trail y="190" stops="p1 150, p2 495, p3 840, p4 1185, p5 1530" />
<g data-at="p1"><icon name="hand-coins" x="150" y="102" size="50" /><text x="150" y="256" text-anchor="middle">The kitchen</text><text x="150" y="306" text-anchor="middle" class="ax">Asks for it</text></g>
<g data-at="p2"><icon name="clipboard-list" x="495" y="102" size="50" /><text x="495" y="256" text-anchor="middle">Purchasing</text><text x="495" y="306" text-anchor="middle" class="ax">Orders it</text></g>
<g data-at="p3"><icon name="package" x="840" y="102" size="50" /><text x="840" y="256" text-anchor="middle">Receiving</text><text x="840" y="306" text-anchor="middle" class="ax">Counts it</text></g>
<g data-at="p4"><icon name="files" x="1185" y="102" size="50" /><text x="1185" y="256" text-anchor="middle">Payables</text><text x="1185" y="306" text-anchor="middle" class="ax">Matches it</text></g>
<g data-at="p5"><icon name="signature" x="1530" y="102" size="50" /><text x="1530" y="256" text-anchor="middle">The treasurer</text><text x="1530" y="306" text-anchor="middle" class="ax">Pays for it</text></g>
```

First, who touches a bag of flour? [p1] The kitchen needs some, so it asks. That's a requisition. [p2] Purchasing picks the vendor, and sends a purchase order. The orders are numbered, so one can't quietly disappear. [p3] When the truck comes, somebody in receiving counts the bags, and writes a receiving report. [p4] The bill goes to accounts payable, and that's where the papers meet. [p5] And the treasurer signs the payment. It looks like a lot of people for some flour. But look at what nobody can do. The person who orders it can't say that it came. The person who counts it can't pay for it.

## Three papers (three)

```screen
# Put the three papers side by side
svg h=500
<g data-at="d1" data-fx="fade"><rect x="0" y="0" width="480" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Purchase order</text><text x="40" y="114" class="ax">What we agreed to</text><path class="gr" d="M40 144H440" /></g></g>
<g data-at="m1" style="font-family:'Source Serif 4',serif"><text x="40" y="216">Flour</text></g>
<g data-at="m2" style="font-family:'Source Serif 4',serif"><text x="40" y="300">300 bags</text></g>
<g data-at="m3" style="font-family:'Source Serif 4',serif"><text x="40" y="384">$20</text></g>
<g data-at="d2" data-fx="fade"><rect x="600" y="0" width="480" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="640" y="68" font-weight="500">Receiving report</text><text x="640" y="114" class="ax">What came</text><path class="gr" d="M640 144H1040" /></g></g>
<g data-at="m1" style="font-family:'Source Serif 4',serif"><text x="640" y="216">Flour</text></g>
<rect data-at="bags" data-fx="sweep" x="635.5" y="287.4" width="149.4" height="14.8" fill="var(--marker)" />
<g data-at="m2" style="font-family:'Source Serif 4',serif"><text x="640" y="300">280 bags</text></g>
<g data-at="d2" style="font-family:'Source Serif 4',serif"><text x="640" y="384" class="ax">No price here</text></g>
<g data-at="d3" data-fx="fade"><rect x="1200" y="0" width="480" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1240" y="68" font-weight="500">Invoice</text><text x="1240" y="114" class="ax">What they want</text><path class="gr" d="M1240 144H1640" /></g></g>
<g data-at="m1" style="font-family:'Source Serif 4',serif"><text x="1240" y="216">Flour</text></g>
<g data-at="m2" style="font-family:'Source Serif 4',serif"><text x="1240" y="300">300 bags</text></g>
<rect data-at="price" data-fx="sweep" x="1236" y="371.4" width="66" height="14.8" fill="var(--marker)" />
<g data-at="m3" style="font-family:'Source Serif 4',serif"><text x="1240" y="384">$22</text></g>
```

So here's what's on the desk in accounts payable. [d1] The purchase order says what we agreed to. [d2] The receiving report says what came. [d3] And the invoice says what they want us to pay. Now go across, one line at a time. [m1] Flour, flour, and flour. Good. [m2] The order says 300 bags, and the invoice says 300 bags. But receiving counted 280. [bags] So 20 bags never got here, and they billed us anyway. [m3] Now the price. We agreed to $20. [price] The invoice says $22. Two of the three lines don't match. And did you see that it takes all three papers? Without the receiving report, you'd miss the bags. Without the order, you'd miss the price.

## So what do we pay? (pay)

```screen
# Pay for what came, at the price we agreed to
bridge h=440 $
- @b1 (start) Invoice | 6600
- @b2 20 bags at $22 | -440
- @b3 $2 on 280 bags | -560
- @b4 (total) green What we pay | 5600
```

So what's the right number? [b1] They want $6,600. [b2] Take off the 20 bags that never came, at $22. That's $440. [b3] Then take off the extra $2 a bag, on the 280 that did. That's $560. [b4] So we pay $5,600. Or you can go straight there. 280 bags came, and we agreed to $20. Pay for what arrived, at the price on the order. And nobody just fixes the number and pays it. Somebody has to call Prairie Mills, and settle the difference, before the money goes out.

## Would these three pass? (try)

```screen
# Your turn: pay it, or stop it?
table | Ordered | Received | Billed | Pay it?
- @q1 Sugar | 40 at $30 | 40 | 40 at $30 | @a1! Yes
- @q2 Butter | No order | 25 | 25 at $90 | @a2! Stop
- @q3 Vanilla | 6 at $210 | None | 6 at $210 | @a3! Stop
countdown What would you do with each one?
```

Try three more. [q1] The sugar. 40 ordered, 40 received, and 40 billed, and the price is the same. [q2] The butter came, and it's a fair price, but nobody can find an order. [q3] And the vanilla was ordered, and it's been billed, but receiving has nothing. Which ones do you pay? [stop] Stop the video here, and work it out. [pause 8] [a1] The sugar's fine. [a2] The butter, you hold. It's here, but nobody agreed to buy it, so somebody has to find out why it came. [a3] And you hold the vanilla, because there's nothing to show that it ever arrived. It might come tomorrow. When it does, you'll pay.

## The same bill, again (twice)

```screen
# In June, the bill for the sugar comes back
svg h=520
<rect x="0" y="0" width="480" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Purchase order</text><path class="gr" d="M40 98H440" /><text x="40" y="168">Sugar, 40 at $30</text></g>
<g data-at="stamp+0.0" data-fx="pop" data-hide="1"><text x="240" y="284" text-anchor="middle" font-weight="500" transform="rotate(-7 240 270)" style="fill:var(--green);font-size:68px;letter-spacing:3px">Paid</text></g>
<rect x="600" y="0" width="480" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="640" y="68" font-weight="500">Receiving report</text><path class="gr" d="M640 98H1040" /><text x="640" y="168">Sugar, 40</text></g>
<g data-at="stamp+0.25" data-fx="pop" data-hide="1"><text x="840" y="284" text-anchor="middle" font-weight="500" transform="rotate(-7 840 270)" style="fill:var(--green);font-size:68px;letter-spacing:3px">Paid</text></g>
<rect x="1200" y="0" width="480" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1240" y="68" font-weight="500">Invoice</text><path class="gr" d="M1240 98H1640" /><text x="1240" y="168">Sugar, 40 at $30</text></g>
<g data-at="stamp+0.5" data-fx="pop" data-hide="1"><text x="1440" y="284" text-anchor="middle" font-weight="500" transform="rotate(-7 1440 270)" style="fill:var(--green);font-size:68px;letter-spacing:3px">Paid</text></g>
<g data-at="agree" data-fx="fade"><text x="0" y="432" font-weight="500">All three still agree</text></g>
<g data-at="agree" data-fx="fade"><text x="0" y="482" class="ax">So the match says yes, for the second time</text></g>
```

Now, here's something that the match can't see. Take the sugar. Everything agreed, and Moon Bear paid for it in May. In June, another copy of the same bill comes in the mail. Maybe somebody over there missed the payment. So you get out the order, and the receiving report. [agree] And all three agree. Of course they do. They agreed the first time, too. The match asks if this is a good bill. It doesn't ask if you've already paid it. So who stops it? The treasurer. [stamp] When the treasurer signs the payment, all three papers get stamped as paid, right there. That's called canceling the documents. And when the second copy comes, there's nothing left to match it to.

## Three papers, one person (fake)

```screen
# What if one person could make all three?
[left 56]
doc Vendor file: a new vendor ;; Meadow Flour Supply
- @v1 Added by | Accounts payable
- @v2 Street address | None
- @v3 First bill | $4,800
- (hl@v4) @v4 Approved by | Nobody
[right]
list
- @w1 Somebody else approves every change ;; New vendors, addresses, and bank accounts
- @w2 The people who pay can't make one
```

And here's something else that it can't see. What if the vendor isn't real? Say that somebody in accounts payable could add a new vendor. [v1] They make one up. [v2] There's no such place. [v3] Then they send the bakery a bill. If the same person could also write the order, and sign for the goods, all three papers would match perfectly. And they'd all be fake. [v4] So the list of vendors needs its own control. [w1] Somebody else approves every new vendor, and every new address or bank account. [w2] And the people who handle the bills and the payments can't make those changes themselves.

## Let the computer do it (auto)

```screen
# The computer matches it. How close is close enough?
svg h=430
<path d="M100 220H1600" stroke="var(--text)" stroke-width="3" />
<g data-at="t10" data-fx="sweep"><bar x="150" y="118" width="1150" class="gray" lines="60" /></g>
<g data-at="t2" data-fx="sweep"><bar x="150" y="246" width="230" class="green" lines="14" /></g>
<g data-at="t10" data-fx="fade"><text x="150" y="88">Within 10%: up to $22</text></g>
<g data-at="t2" data-fx="fade"><text x="150" y="374">Within 2%: up to $20.40</text></g>
<g data-at="bill" data-fx="fade"><circle cx="1300" cy="220" r="13" fill="var(--text)" /><text x="1300" y="282" text-anchor="middle">This bill: $22</text></g>
```

These days, a computer usually does the matching. It checks every bill, and it never gets tired. But somebody has to tell it how close is close enough. We agreed to $20. [bill] The bill says $22. [t10] Say that the setting allows a price to be off by 10%. Then $22 goes right through. [t2] If it's set at 2%, anything over $20.40 stops, and somebody looks at it. It's the same control, and one of them would've let the wrong price through. So an auditor asks two things. What's the setting? And who can change it? If the general IT controls are good, you can test an automated match once. If they aren't, once doesn't tell you much.

## Which control would you test? (key)

```screen
# Which one would have caught our $1,000?
[left 52]
table tight The budget, in May | Flour
- @b1 Budget | $24,000
- @b2 Actual | 25,000
- (total) @b3 Over | $1,000
[right]
list
- @k1 The budget review ;; Would anybody ask about 4%?
- @k2 The match ;; Every bill, every line
```

One more, and then it's your turn. Moon Bear has another control. Every month, a manager compares what each department spent with its budget. Let's say we'd paid that bill in full. [b1] The budget for flour was $24,000, [b2] and they spent $25,000. [b3] They're $1,000 over. [k1] Would anybody ask about that? Probably not. It's 4%, and maybe they baked more bread. [k2] The match looks at every bill, one line at a time. So if you can only test one, which one do you want? The match. It goes right at the risk. When two controls cover the same thing, you don't have to test both of them.

## Before you answer (recap)

```screen
# What each control can stop
recap
- @r1 A wrong price, or goods that never came | The three-way match
- @r2 The same bill, twice | Cancel the papers when you pay
- @r3 A vendor that isn't real | Someone else approves the vendor file
- @r4 An order that disappears | Numbered purchase orders
```

So ask what went wrong, and then pick the control that would see it. [r1] If the price or the goods are wrong, it's the match. [r2] If the same bill gets paid twice, it's canceling the papers. [r3] If the vendor isn't real, it's the approval over the vendor file. [r4] And if an order goes missing, it's the numbers on the purchase orders.

## Your turn again (question)

This one's from the book, and it's about Bear Co. All four choices are good controls, and you'd want every one of them. But only one stops the problem that the auditor is worried about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The bill is real. It's just the second time.
[left 40]
table A second copy | Problem?
- @k1 A real order? | No
- @k2 Goods received? | No
- @k3 A real vendor? | No
- @k4 Paid already? | **Yes**
[right]
answers
- @x1 Accounting for the sequence... ;; Finds a missing order
- @x2 Matching each invoice... ;; They still match
- @x3 Approving all additions... ;; The vendor is real
- @ok Canceling the supporting documents...
```

What's wrong with a second copy? [k1] There was an order, so [x1] checking the numbers on the purchase orders won't find anything. [k2] The goods came. [x2] So the match says yes again, the same way it did the first time. That's the choice that catches people, because the match sounds like the answer to everything. [k3] It's a real vendor, [x3] so approving new ones doesn't help. [k4] The only thing wrong with it is that Bear already paid. [ok] So you cancel the papers when the payment gets signed. Then the second copy has nothing to match.

## Where to go next (outro)

So the bill was real, and it was still $1,000 too high. It took two more pieces of paper to see it. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll open a simulation, and walk through a payroll process, one control at a time. [date] See you there.
