---
number: 14.1
title: Consolidation 1: when, and the worksheet
subtitle: How two sets of books become one
bear: high-five
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## Whose equipment is it? (hook)

```screen
# Grizzly Inc. buys 80% of Cub Entertainment
text @books Cub's books show equipment of **$360,000**
big @q How much of it does the group report?
columns h=330 $
- @a 80% of it | 288,000
- @b All of it | 360,000
- @c! green More than all of it | 460,000
```

Grizzly Inc. buys 80% of Cub Entertainment. [books] In Cub's own books, there's $360,000 of equipment. [q] Now Grizzly has to report the two of them together. How much of that equipment goes in? [a] You might say 80% of it, since that's what Grizzly owns. That's $288,000. [b] Or maybe all of it, $360,000. [c] The answer is $460,000, more than Cub's own books show. [title] In this video, you'll learn when one company has to consolidate another, and how the worksheet gets you to that number, one column at a time.

## Control decides (when)

```screen
# Consolidate what you control
timeline 0..100 pad=60
- @f span gray 0..20 Fair value
- @e span gray 20..50 Equity method
- @k span green 50..100 Consolidate
- @f 0 0%
- @e 20 20%
- @k 50 50%
- @k 100 100%
text @why More than 50% is presumed to mean **control**
--- @odd
# Does Grizzly still consolidate it?
table It owns most of the stock, but the company... | Consolidate?
- @o1 Is in a completely different business | @y1! **Yes**
- @o2 Will be sold next year | @y2! **Yes**
- @o3 Is in reorganization, run by a bankruptcy court | @y3! **No**
- @o4 Is under severe foreign government controls | @y4! **No**
```

First, when do you have to do this at all? It usually comes down to how much of the voting stock you own. [f] Below 20%, you normally report the shares at fair value. [e] From 20 to 50%, you're presumed to have significant influence, so it's the equity method. [k] And above 50%, you consolidate. [why] That's because more than half of the votes is presumed to mean control. Control is the word that matters. So test it. [odd] Say that Grizzly owns most of a company's stock. Does it consolidate in each of these cases? [o1] The company is in a completely different business. [pause 1.5] [y1] Yes. [o2] Grizzly plans to sell it next year. [y2] Yes. Until then, it still has control. [o3] The company is in reorganization, and a bankruptcy court is in charge. [y3] No. The court has control, not Grizzly. [o4] Or a foreign government has put such severe limits on it that there's real doubt about who's in control. [y4] No, again.

## What Grizzly bought (bought)

```screen
# Cub is worth more than its books say
table On January 1 | Cub's books | Fair value
- @r1 Other assets | $140,000 | @r1 $140,000
- @r2 (hl@r2b) Equipment | 360,000 | @r2b 460,000
- @r3 Liabilities | (100,000) | @r3 (100,000)
- @r4 (total) Net assets | $400,000 | @r4b $500,000
text @step The extra $100,000 is called the **step-up**
--- @deal
# All of Cub goes in, and the rest is goodwill
stack max=600000 What all of Cub is worth: $600,000
- @p green 480000 $480,000 ;; Grizzly paid this for 80%
- @n gray 120000 $120,000 ;; The other 20%
stack max=600000 What is inside
- @bk gray 400000 $400,000 ;; Net assets, in Cub's books
- @up gray 100000 $100,000 ;; Step-up
- @gw green 100000 $100,000 ;; Goodwill
eq @gweq $600,000 - $500,000 **= $100,000 of goodwill**
```

Back to Cub, on the day of the deal. [r1] Its other assets are worth what the books say. [r2] Its equipment is on the books at $360,000, [r2b] but it's worth $460,000. [r3] It owes $100,000. [r4] So Cub's books show $400,000 of net assets, [r4b] and at fair value, it's $500,000. When you buy a company, you bring in what it has at fair value, as if you'd bought each thing that day. [step] That extra $100,000 is called the step-up. And there's our answer from the start. [deal] Now the price. [p] Grizzly pays $480,000 in cash for 80% of Cub. [n] Other people still own the rest, and their 20% has a fair value of $120,000. That's the noncontrolling interest. So all of Cub is worth $600,000. What's inside it? [bk] $400,000 of net assets in the books, [up] the $100,000 step-up, [gw] and another $100,000 that nobody can point to. That's goodwill. [gweq] To compute it, take what all of Cub is worth, and subtract its net assets at fair value. And notice that nothing got cut down to 80%. Grizzly controls all of Cub, so all of Cub goes in.

## The entry that replaces the investment (entry)

```screen
# One entry replaces the investment
table CAR IN BIG | Debit | Credit
- @c1 **C**ommon stock of Cub | $50,000
- @c1+0.8 **A**dditional paid-in capital of Cub | 100,000
- @c1+1.6 **R**etained earnings of Cub | 250,000
- @i1 **I**nvestment in Cub | | $480,000
- @n1 **N**oncontrolling interest | | 120,000
- @b1 **B**ook value to fair value: the step-up | 100,000
- @b2 **I**dentifiable intangibles: none here | 0
- @g1 **G**oodwill | 100,000
- @t1 (total)(double) | $600,000 | $600,000
```

In its own books, Grizzly has one line for all of this: a $480,000 investment. The worksheet swaps that line for what it stands for. The entry has a memory aid, {CAR IN BIG|car in big}. [c1] C, A, R. Debit Cub's common stock, its additional paid-in capital, and its retained earnings. That takes out all $400,000 of Cub's equity, because a group can't own shares in itself. [i1] I. Credit the investment. [n1] N. Credit the noncontrolling interest, at its fair value. [b1] B is for book value. Bring it up to fair value. Here, that's the step-up, so debit the equipment. [b2] I is for identifiable intangibles, such as a customer list that Cub never recorded. There aren't any here. [g1] And G. Debit goodwill. [t1] Both sides come to $600,000: all of Cub, once.

## The worksheet (sheet)

```screen
# The worksheet: assets
table In thousands | Grizzly | Cub | Eliminate | Group
- Other assets | @g $320 | @c $140 | | @t $460
- (hl@eqp) Equipment | @g 900 | @c 360 | @e1 100 | @t 1,360
- Investment in Cub | @g 480 | | @e2 (480) | @t 0
- Goodwill | | | @e3 100 | @t 100
- (total) Total | @g $1,700 | @c $500 | @e3+0.6 ($280) | @t $1,920
--- @side
# The worksheet: liabilities and equity
table In thousands | Grizzly | Cub | Eliminate | Group
- Liabilities | @g2 $500 | @g2+0.5 $100 | | @t2 $600
- Grizzly's equity | @g2 1,200 | | | @t2 1,200
- Cub's equity | | @g2+0.5 400 | @e4 (400) | @t2 0
- Noncontrolling interest | | | @e5 120 | @t2 120
- (total) Total | @g2 $1,700 | @g2+0.5 $500 | @e5+0.6 ($280) | @t2 $1,920
```

Now put the entry to work. A worksheet has four columns. [g] The first is Grizzly, straight from its own books, with the $480,000 investment in it. [c] The second is Cub, straight from its books, at the old amounts. The third is for eliminations. [e1] Equipment goes up by the $100,000 step-up. [e2] The investment comes out. [e3] And goodwill goes in. [t] Then add across, and that's the group. [eqp] Look at the equipment. Grizzly's $900,000 stays at its old amount, because nobody bought Grizzly. Cub's comes in at $460,000. [side] The other side works the same way. [g2] Bring in both companies. [e4] Take out all of Cub's equity. [e5] And put in the noncontrolling interest. It's part of equity. It isn't a liability. [t2] Add across, and the two sides agree. So the group's equity is Grizzly's own, plus one line for the other owners. Cub's old retained earnings are gone. Cub earned those for its former owners, not for this group.

## What the two owe each other (between)

```screen
# A group cannot owe itself money
table At the end of the year | Grizzly's books | Cub's books | Group
- @l1 The loan to Cub | $50,000 receivable | $50,000 payable | @x1 **$0**
- @l2 Interest on the loan | 2,000 revenue | 2,000 expense | @x2 **0**
- @l3 Goods Cub has not paid for | 30,000 receivable | 30,000 payable | @x3 **0**
text @full Take out **100%**, even though Grizzly owns 80%
small @books Only in the worksheet: neither company's own books change
```

By the end of the year, there's more to take out, because the two companies have been doing business with each other. [l1] Grizzly lent Cub $50,000. Grizzly has a receivable, and Cub has a payable. But put them together, and it's one company that owes money to itself. [x1] So both come out. [l2] The same goes for the interest: $2,000 of revenue on one side, and $2,000 of expense on the other. [x2] Out. Net income doesn't change, since you take the same amount from both. [l3] And Cub still owes Grizzly $30,000 for some goods. [x3] Out. [full] Here's the trap. You take out all of it, not 80% of it. Nobody owes 80% of a debt to themselves. [books] And remember where you're working. These entries are only in the worksheet. Neither company ever posts them, so next year you start over from the two sets of books.

## A year later (later)

```screen
# Next year, do it all again
table On the worksheet | January 1 | Year 1 | Year 2
- @s1 Equipment step-up, over 10 years | $100,000 | @s2 $90,000 | @s3 $80,000
- @w1 Goodwill, not amortized | 100,000 | @w2 100,000 | @w2 100,000
eq @d Extra depreciation: $100,000 ÷ 10 **= $10,000 a year**
small @imp A step-up in land stays. Goodwill is tested for impairment.
```

And the step-up doesn't just sit there. [s1] Say that Cub's equipment has 10 years left. [d] Then the group has $10,000 of depreciation a year that Cub's own books don't show, because Cub is still using the old amount. [s2] So after a year, there's $90,000 of the step-up left, [s3] and after two, $80,000. Each year's worksheet has to catch up on all of it, not only this year's. [w1] Goodwill is different. [w2] A public company like Grizzly doesn't amortize it. [imp] It tests it for impairment. And if part of the step-up had been for land, that part would never be depreciated.

## The whole thing on one screen (recap)

```screen
# From two sets of books to one
recap
- @r1 When? | @r1b You have control, // usually more than 50%
- @r2 How much of the subsidiary? | @r2b All of it, at fair value
- @r3 The other owners | @r3b One line in equity
- @r4 The investment | @r4b Replaced by what it stands for
- @r5 What they owe each other | @r5b Out, 100%
```

Here it is on one screen. [r1] When do you consolidate? [r1b] When you have control, and that's usually more than half of the votes. [r2] How much of the subsidiary goes in? [r2b] All of it, starting from fair value on the day you bought it. [r3] The other owners [r3b] get one line, in equity. [r4] The investment [r4b] comes out, and what it stands for goes in. [r5] And whatever the two owe each other [r5b] comes out, all of it.

## Your turn (question)

Now you try one from the book. Bear Co. owns 70% of Polar Co., and it owes Polar some money. You want the group's accounts payable. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Accounts payable: $340,000
[left 48]
table Accounts payable | 
- @a1 Bear | $250,000
- @a2 Polar, all of it | 120,000
- @a3 Bear owes Polar | (30,000)
- @a4 (total)(double) The group | $340,000
[right]
answers
- @w1 $304,000 ;; Only 70% of Polar's payables
- @a4 $340,000
- @w2 $349,000 ;; Takes out only 70% of the debt
- @w3 $370,000 ;; Takes out nothing
```

Use the worksheet. [a1] Bear's payables are $250,000. [a2] Add all of Polar's, $120,000. Bear owns 70%, but the whole amount goes in. [a3] Then take out the $30,000 that Bear owes Polar. All of it. [a4] The group owes $340,000 to outsiders. Now the wrong answers. [w1] $304,000 brings in only 70% of Polar's payables. The other owners don't get a part of each account. They get one line in equity. [w2] $349,000 takes out only 70% of the $30,000. [w3] And $370,000 just adds the two together, so the group still owes money to itself. You never needed the 70%.

## Where to go next (outro)

That's the worksheet. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you make the elimination entries yourself. [next] In the next video, the parent sells goods to its own subsidiary, and books a profit. Is it real? [date] See you there.
