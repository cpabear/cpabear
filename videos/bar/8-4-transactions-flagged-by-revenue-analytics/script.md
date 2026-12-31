---
number: 8.4
title: Simulation: the transactions // the data flagged
subtitle: Northgate Industrial Supply, five sales in one afternoon
bear: lantern
strip: Ardent | Belmont | Coastal | Delancey | Everton
links: This simulation, more like it, and the chapter
---

## Two sales that look the same (hook)

```screen
# The same flag, and two different answers
[left 70]
table | Ardent | Belmont
- @a Recorded | December 18 | December 27
- @b Invoiced? | Yes | Yes
- @c Shipped by year-end? | No | No
- (total) @d Year 2 revenue | @d1! $240,000 | @d2! $0
[right]
image contract 1:1 w=360
```

Look at two sales at Northgate Industrial Supply. [a] Both of them were recorded in December. [b] Both customers got an invoice. [c] And nobody can find a shipping record for either one, so a computer flagged them both. You might guess that both are mistakes. [d] But one is fine just the way it is, [d1] all $240,000 of it. [d2] And the other shouldn't be there at all. The data can't tell you which is which. You have to open the contract. [title] We'll do that five times in this simulation, and at the end, we'll see how much of Northgate's great quarter is left.

## What is on the screen (view)

```screen
# One table with two answers in each row
[left 68]
shot exam-view.png
- @exh (until@open) box 39,402,1911,204 ;; 1
- @open (until@cells) box 2010,230,934,1398 ;; 1
- @cells (until@zero) box 702,1316,1119,382 ;; 2
- @zero box 1443,1316,378,382 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @cells Your answers ;; A conclusion and an amount
- @zero Zero is an answer ;; Type it in
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits along the top. [open] Click one, and it opens beside the task, so you can read it while you work. [cells] The task is one table, with a row for each sale. In the first column, you pick a conclusion from a list. In the second, you type the revenue for Year 2. There are seven conclusions, and only five sales, so you won't need them all. [zero] And if the answer is nothing, type a zero. Don't leave the cell empty.

## What each exhibit is for (plan)

```screen
# The answers are in the last exhibit
[left 68]
table left Exhibit | What it's for
- @p1 Revenue dashboard | Shows that something is wrong
- @p2 Exceptions report | Names five sales, and why
- (hl@p3+0.6) @p3 Contract file notes | Tells you what each deal says
[right]
image dashboard-inspector 1:1 w=380
--- @dash
# The fourth quarter grew without new orders
[left 70]
table | Quarter 3 | Quarter 4
- @q1 Revenue, in thousands | $5,100 | $6,480
- @q2 Orders received | 398 | 405
- @q3 Days sales outstanding | 40 | 53
text @cred Credit checks: all five customers **approved**
[right]
image signing 1:1 w=360
```

Start with what each exhibit is for. [p1] The dashboard shows you that something is wrong. [p2] The exceptions report gives you five sales, and the test that caught each one. [p3] And the contract notes tell you what was agreed. That's where the answers are, so most of your time goes there. [dash] Take one quick look at the dashboard. [q1] Revenue is up 27% on the third quarter. [q2] Orders hardly moved, [q3] and it's taking 13 days longer to collect. You've seen that pattern in the last video. One more thing, at the bottom of the notes. [cred] Northgate checked the credit of all five customers, and approved them. So there's one conclusion that you can cross off now, the one that says collection isn't probable.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 15 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image packages 1:1 w=290
```

Now try it on your own first. You'll remember it much better. [go] Open it from the link below. [time] Give yourself about 15 minutes, [no] and fill in every cell before you look at the correct answers. For each sale, ask who had control on December 31. [stop] Stop the video here, and come back when you're done. [pause 8]

## Ardent asked Northgate to wait (one)

```screen
strip 1
strip done 1 @res $240,000
# Ardent's pumps never left, but they were sold
[left 68]
table To record a sale before it ships | Ardent
- @c1 The customer has a good reason | @c1a Yes
- @c2 The goods are set apart | @c2a Yes
- @c3 They're ready to go | @c3a Yes
- @c4 The seller can't use them | @c4a Yes
[right]
image delivery-truck 1:1 w=380
```

Welcome back. The first one is Ardent. It bought 400 pumps, and they're still in Northgate's warehouse. Northgate sent the bill, but it's holding the goods. That's called bill-and-hold, and you met it in FAR. The seller can record the sale before it ships, but only if four things are true. [c1] The customer needs a good reason to wait. [c1a] Ardent asked for this in a letter, because its new distribution center opens in March. [c2] The goods have to be set apart. [c2a] These have Ardent's name on them, in their own locked bay. [c3] They have to be ready to go, [c3a] and they were finished on December 15. [c4] And the seller can't use them, or give them to somebody else. [c4a] The contract says so. That's four out of four. So this sale was recorded correctly, [res] and the answer is the full $240,000. Did the January payment date bother you? It doesn't matter here. Control passed in December.

## Belmont's valves go to other people (two)

```screen
strip 2
strip done 2 @res $0
# Belmont's valves were never really Belmont's
[left 70]
table | Ardent | Belmont
- @b1 A good reason to wait | Yes | @b1a Yes
- @b2 Set apart | Yes | @b2a No
- (hl@b4a+0.5) @b4 Kept from other customers | Yes | @b4a No
[right]
image graded-vesting-stairs 1:1 w=360
```

Belmont looks just the same at first. [b1] It asked for a later delivery too, [b1a] because its plant isn't finished. [b2] But look at where the valves are. [b2a] They're in the general warehouse, with everything else. [b4] And the note says that when stock runs short, [b4a] the manager gives them to other customers, and puts new ones back later. So on December 31, Northgate could do whatever it wanted with them. Belmont didn't control anything. The conclusion is that the bill-and-hold criteria aren't met, and the revenue comes on delivery, in February of Year 3. [res] So for Year 2, you type a zero.

## Coastal pays when it sells (three)

```screen
strip 3
strip done 3 @s1 $60,000
# Coastal owes nothing until it finds a buyer
stack 300 compressors at $500
- @s1 green 120 $60,000 ;; 120 resold by December 31
- @s2 (hatch) 180 $90,000 ;; 180 still Northgate's inventory
list tight
- @t1 It pays only when it resells
- @t2 It can send them back at any time
- @t3 Northgate can move them to another distributor
```

The third one did ship. Coastal is a distributor, and it has 300 compressors. So did Northgate sell them? Read the terms. [t1] Coastal pays only when it resells one. [t2] It can send them back whenever it likes. [t3] And Northgate can tell it to send them to somebody else. Those are the signs of a consignment. The compressors are sitting in Coastal's building, but they still belong to Northgate. So Northgate has revenue only when Coastal finds a buyer. [s1] By year-end, it had resold 120. At $500 each, that's $60,000. [s2] The other 180 go back into Northgate's inventory, at what they cost. If you typed $150,000, you counted what was shipped. Count what was sold.

## Delancey has to test it first (four)

```screen
strip 4
strip done 4 @res $0
# Northgate couldn't run this test at home
[left 60]
doc Contract with Delancey
- @u1 Speed | 1,200 packages an hour
- @u2 For how long | Five days in a row
- (hl@u3+0.6) @u3 Where | In Delancey's plant
- @u4 Right to payment | After acceptance
[right]
list
- @v1 December 22 ;; Shipped
- @v2 January 14 ;; Accepted, in Year 3
image store 1:1 w=310
```

The fourth is a packaging line for Delancey. [v1] It shipped on December 22. But there's an acceptance clause, so ask the question from 8.2. Could the seller have run the test before it shipped? [u1] The line has to run at 1,200 packages an hour, [u2] for five days in a row, [u3] in Delancey's own plant. Northgate can't do that at home, so the acceptance isn't a formality. Delancey gets control when it says yes, [v2] and that was January 14 of Year 3. [res] So this one is a zero, too. Did you think about recording it over time? [u4] It's a standard model, and Northgate can't collect anything before the customer accepts it. So no.

## Everton rents a name (five)

```screen
strip 5
strip done 5 @e1 $30,000
# A name needs its owner, and a film doesn't
table What the license is for | The customer gets | Revenue
- @n1 A name or a logo | @n1b A right to access | @n1a Over the license period
- @n2 Finished software, or a film | @n2b A right to use | @n2a When the license begins
--- @name
# Everton has had the name for three months
[left 64]
blocks 36 ;; October, Year 2 | September, Year 5
- @m green 3
eq @e $360,000 × 3/36 | @e1 **= $30,000**
note @l The other $330,000 is a contract liability ;; Even though the fee is nonrefundable
[right]
image shop 1:1 w=400
```

The last one is a license. Everton paid $360,000 to put Northgate's name on its own tools for three years. There are two kinds of license. [n1] A name or a logo is worth something only as long as the owner keeps it in good shape. Northgate keeps advertising it, so Everton has [n1b] a right to access. [n1a] The revenue is spread over the license period. [n2] Now, finished software is different, and so is a film. They work without any more help from the owner, so [n2b] that's a right to use, [n2a] and the revenue usually comes at the start. [name] This is a name. [m] By December 31, three of the 36 months have gone by. [e] So take three thirty-sixths of $360,000, [e1] and that's $30,000. [l] The other $330,000 is a contract liability. The note also says that the fee is nonrefundable. That's there to tempt you. Northgate gets to keep the cash, but it hasn't earned it yet.

## What is left of the quarter (total)

```screen
# Only $330,000 of $1,250,000 belongs in Year 2
table tight | On the books | Year 2 revenue
- @t1 Ardent | $240,000 | $240,000
- @t2 Belmont | 180,000 | 0
- @t3 Coastal | 150,000 | 60,000
- @t4 Delancey | 320,000 | 0
- @t5 Everton | 360,000 | 30,000
- (total) @t6 Total | $1,250,000 | $330,000
--- @back
# The great quarter was a normal one
[left 68]
columns h=430 $ max=6900
- @w1 gray Quarter 3 | 5,100
- @w2 gray Quarter 4, on the books | 6,480
- @w3 green Quarter 4, corrected | 5,560
small Revenue in thousands
[right]
image option-shares 1:1 w=380
```

Here are all five. [t1] Ardent stays. [t2] Belmont goes out, [t3] Coastal keeps $60,000, [t4] Delancey goes out, [t5] and Everton keeps $30,000. [t6] Northgate had recorded $1,250,000, and only $330,000 of it belongs in Year 2. That's $920,000 too much. The simulation doesn't ask for this, but look at what it does to the dashboard. [back] [w1] The third quarter was about $5.1 million. [w2] The fourth looked like 6.5, and that was 27% more. [w3] Take out the $920,000, and it's less than 5.6. So the quarter grew by 9%. That's much closer to what the orders told us.

## Read each file the same way (recap)

```screen
# The question is always who had control
recap
- @k1 Billed, but still in the warehouse | @k1b Is it really the customer's?
- @k2 Shipped to a distributor | @k2b When does it have to pay?
- @k3 Shipped with a test | @k3b Could you run the test yourself?
- @k4 Paid up front for a license | @k4b Is it a name, or a finished product?
```

When you get one of these on the exam, don't let the flag decide for you. [k1] If it's billed but still in the warehouse, [k1b] ask if the goods are really the customer's. [k2] If it went to a distributor, [k2b] ask when the distributor has to pay. [k3] If there's a test, [k3b] ask if you could have run it yourself. [k4] And if somebody paid for a license, [k4b] ask if it's a name, or a product that's already finished. Then count only what the customer had by December 31.

## Where to go next (outro)

That's one whole simulation, and it all came down to a few lines in a file. [links] It's free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, a company pays its people without spending any cash, and it still has to record a cost. It's stock options, from the first day to the last. [date] See you there.
