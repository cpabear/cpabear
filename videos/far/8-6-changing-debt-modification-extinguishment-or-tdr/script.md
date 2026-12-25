---
number: 8.6
title: Changing debt: modification, // extinguishment, or TDR?
subtitle: Two questions, asked in order
bear: idea
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
question: MCQ-FAR-00432
---

## Good news from the bank (hook)

```screen
# The bank will take less
table Polar owes $1,000,000 at 10% | Gain today
- @a1 The bank cuts the rate to 7% | @a2 $0
- @b1 The bank cuts the rate to 6% | @b2 $66,243
- @c1 Polar is in trouble, and the bank cuts the principal | @c2 $140,000
big @q What makes the difference?
```

Polar Co. owes its bank $1 million at 10%, and the bank agrees to take less. That's good news. But is it a gain? [a1] If the bank cuts the rate to 7%, [a2] the gain is zero. [b1] If it cuts the rate to 6%, [b2] the gain is $66,243. [c1] And if Polar is in trouble, and the bank also cuts the principal, [c2] it could be $140,000, worked out in a completely different way. [q] So what makes the difference? [title] In this video, you'll learn two questions that sort any change in debt, and what to do with each answer.

## Two questions, in order (map)

```screen
# Ask these two questions, in this order
flow
- @q1 Is Polar in trouble, and did the bank make a concession? | @y1 Yes > Troubled debt restructuring // (TDR)
- @q2 Is the difference 10% or more? ;; Between the present values | @y2 Yes > Extinguishment ;; Old debt off, new debt on
- @m (end) Modification ;; Same debt, new interest rate
```

Here's the map. [q1] The first question is about Polar. Is it in financial difficulty, and did the bank give it something that it wouldn't normally give? [y1] If so, that's a troubled debt restructuring, and it has its own rules. [q2] If not, ask the second question. Are the new payments worth much less than the old ones, or much more? The line is 10%. [y2] At 10% or more, it's an extinguishment. Polar treats the old debt as paid off, and puts new debt in its place. [m] Under 10%, it's only a modification. It's the same debt, with a new interest rate. Get the order right, because each path measures the gain in its own way.

## Is it a troubled debt restructuring? (trouble)

```screen
# Trouble alone is not enough
table The borrower | The new effective rate | TDR?
- @s1 Is healthy | Lower than before | @s1n No
- @t1 Is in default | Higher than before | @t1n No
- @u1 Is in default | Lower than before | @u1n **Yes**
note @con What is a concession? ;; The effective rate on the new terms is lower than on the old debt.
```

Take the first question. It has two parts, and you need both. [s1] Say that Polar is healthy, and its bank lowers the rate to keep a good customer. [s1n] No trouble, so it isn't a troubled debt restructuring. [t1] Now say that Polar is in default. The bank gives it more time, but at a higher rate. [t1n] That's trouble, but nobody gave anything away. [u1] Now Polar is in default, and the bank lowers its rate. [u1n] That has both parts. [con] So look for two clues. One is trouble: a default, a bankruptcy, or nobody else who'll lend at a normal rate. The other is a concession, which means that the new effective rate is lower than the old one.

## The 10% test (ten)

```screen
# How far apart are the present values?
stack @old max=1000 The old payments, worth $1,000,000, cut to 7%
- @seven gray 904.904 $904,904
- @sevend (hatch) 95.096 9.5%
stack @six max=1000 The same payments, cut to 6%
- @six gray 873.205 $873,205
- @sixd green 126.795 12.7%
text @rate Discount both at the **original 10%**, not at today's rate
```

Now say that Polar is healthy, so it goes to the second question. The note has four years left. [old] At its original rate of 10%, the payments that remain are worth $1 million. [seven] If the bank cuts the rate to 7%, the new payments are worth $904,904. [sevend] That's 9.5% less, and it's under the line, so it's a modification. [six] If the bank cuts the rate to 6%, they're worth $873,205. [sixd] That's 12.7% less. It's over the line, so it's an extinguishment. [rate] The rate is the part to watch. You discount the new payments at the old 10%, and not at today's market rate. The test asks how much the payments changed, so the rate has to stay the same.

## What each answer does (result)

```screen
# Same debt, or new debt?
table | Modification | Extinguishment
- @o1 The old note | @o1a Stays, at $1,000,000 | @o1b Comes off
- @n1b The new note | None | @n1b Goes on at fair value ;; $933,757
- @g1a Gain today | @g1a **None** | @g1b **$66,243**
- @i1a Interest from now on | @i1a A new effective rate | @i1b Today's market rate
--- @fees
# Fees go opposite ways
table What Polar pays | Modification | Extinguishment
- @f1 A fee to the lender | @f1a Spread over the loan | @f1b Part of the gain or loss
- @f2 A fee to a lawyer | @f2a Expense now | @f2b Cost of issuing the new debt
```

So what happens next? Start with the modification, at 7%. [o1] [o1a] The old note stays right where it is, at $1 million. [g1a] There's no gain. [i1a] Polar will just pay less interest from now on, so it uses a new, lower effective rate. Here, that's 7%. Now the extinguishment, at 6%. [o1b] The old note comes off the books. [n1b] The new one goes on at its fair value, and this is where today's market rate comes in. If that's 8%, the new note is worth $933,757. [g1b] Polar takes off $1 million, puts on $933,757, and has a gain of $66,243. [i1b] After that, interest runs at 8%. [fees] The exam also likes to add some fees. [f1] A fee that Polar pays the bank [f1a] is spread over the loan in a modification, [f1b] and it's part of the gain or loss in an extinguishment. [f2] A fee to anyone else, like a lawyer, goes the other way. [f2a] It's an expense in a modification, [f2b] and a cost of issuing the new debt in an extinguishment.

## When Polar is in trouble (terms)

```screen
# In a TDR, just add up the payments
stack @owes max=1100 What Polar owes: $1,100,000
- @owes gray 1000 $1,000,000 ;; Note
- @owes gray 100
stack @p1 max=1100 What it will pay: $960,000
- @p1 gray 800 $800,000 ;; Principal
- @p2 gray 160 $160,000 ;; Interest
- @gain green 140 $140,000 ;; Gain
text @undis Use the plain total, with **no discounting**
--- @after
# If the payments are more, there is no gain
table Total of the new payments | Gain | Interest after that
- @less Less than the $1,100,000 debt | @less The difference | @less2 None
- @more More than the debt | @more1 None | @more2 A new effective rate
```

Now go back to the first question, and say that Polar is in trouble. It hasn't paid this year's interest, [owes] so it owes the $1 million note, plus $100,000 of accrued interest. That's $1,100,000. The bank forgives the interest. [p1] It cuts the principal to $800,000, [p2] and it lowers the rate to 5% for the last four years. That's $40,000 a year, or $160,000 in all. In a troubled debt restructuring, you just add those up. [undis] You don't discount them. Polar will pay $960,000. [gain] That's $140,000 less than it owes, so that's the gain. The 10% test uses present values, but this one doesn't. [after] [less] After a gain like this, [less2] there's no more interest expense, because every payment is already counted in the new balance. [more] And if the payments had added up to more than the debt, [more1] there would be no gain at all, [more2] only a new effective rate.

## Paying with land instead (land)

```screen
# Two gains, not one
stack max=1100 The debt, with interest: $1,100,000
- @book gray 750 $750,000 ;; Land, on the books
- @g1 dark 150 $150,000 ;; Gain
- @g2 green 200 $200,000 ;; Gain
table The land is worth $900,000 | How | Gain
- @g1 Disposition of land | $900,000 - $750,000 | $150,000
- @g2 Restructuring | $1,100,000 - $900,000 | $200,000
--- @stock
# Stock, or a mix of both
table The bank accepts | What to do
- @stock Shares of stock | Use the fair value of the shares
- @both Land, and new terms | Take the land's fair value off the debt first ;; Then add up the payments
```

The bank might take something other than cash. Say that it takes some land, and calls the whole debt settled. [book] The land is on Polar's books at $750,000, but its fair value is $900,000. That gives you two gains, and the exam wants them apart. [g1] First, bring the land up to fair value. That's a $150,000 gain on the land, as if Polar had sold it. [g2] Then compare that $900,000 with the $1,100,000 debt. The other $200,000 is the gain on restructuring. [stock] If Polar gives the bank stock, use the fair value of the shares. [both] And if the bank takes some land and changes the terms, too, take the land's fair value off the debt first, and then add up the payments.

## Buying back the debt (retire)

```screen
# Paying off debt early
table Polar buys back bonds at 102 | $500,000 of face value
- @r1 Net carrying amount | $490,000
- @r2 Price paid | (510,000)
- (total) @r3 Loss on extinguishment | $(20,000)
list
- (v@v1) @v1 Polar pays the holders, or is legally released
- (x@x1) @x1 Polar puts money in a trust to pay them later
```

One more way to end a debt: buy it back. This one is short. Say that Polar has $500,000 of bonds, and pays 102 to get them back. [r1] They're on the books at $490,000, after the discount and the issue costs. [r2] Polar pays $510,000. [r3] So it has a $20,000 loss, and that goes in income from continuing operations. [v1] The debt is gone, because Polar paid the holders. It'd also be gone if Polar were legally released. [x1] But putting money in a trust to pay the bonds later doesn't count, even if the money can't be touched. Polar still owes them, so they stay on the books.

## The whole thing on one screen (recap)

```screen
# Two questions, four results
recap
- @r1 A TDR, with new terms | @r1b Debt - total payments
- @r2 A TDR, paid with assets or stock | @r2b Debt - fair value
- @r3 Not a TDR, under 10% | @r3b No gain
- @r4 Not a TDR, 10% or more | @r4b Old debt - fair value of the new
```

Here it is on one screen. [r1] In a troubled debt restructuring with new terms, [r1b] compare the debt with the total payments, not discounted. If the payments are less, there's a gain. [r2] If Polar gives up land or stock instead, [r2b] use the fair value. [r3] If either part is missing, the trouble or the concession, compare present values at the original rate. Under 10%, it's a modification, [r3b] with no gain. [r4] At 10% or more, it's an extinguishment, [r4b] and the gain is the old debt minus the fair value of the new one.

## Your turn (question)

Now you try one from the book. Panda Industries is in trouble, and its bank takes some land and calls the debt settled. There are two gains hiding in there. Read the last sentence, and make sure that you give them the right one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The restructuring gain is $180,000
[left 56]
stack max=660 The debt, with interest: $660,000
- @book gray 350 $350,000 ;; Land
- @g1 dark 130 $130,000 ;; Gain
- @g2 green 180 $180,000 ;; Gain
table fit How |
- @g1 $480,000 - $350,000 | $130,000
- @g2 $660,000 - $480,000 | **$180,000**
[right]
answers
- @x1 $120,000 ;; Forgets the interest it owes
- @x2 $130,000 ;; The gain on the land
- @ok $180,000
- @x3 $310,000 ;; Both gains together
```

Panda is in financial difficulty, and it's giving up an asset, so use the fair value. Start with what it owes. The note is $600,000, and there's $60,000 of interest, so that's $660,000. [book] The land is on Panda's books at $350,000. [g1] First, bring it up to its fair value of $480,000. That's a $130,000 gain on the land. [g2] Then compare that $480,000 with the debt. The other $180,000 is the gain on restructuring, [ok] and that's the one they asked for. Now the wrong answers. [x1] $120,000 leaves out the $60,000 of interest. Panda owed that, too, and now it doesn't. [x2] $130,000 is a real gain, but it's the one on the land. [x3] And $310,000 adds the two together. They're reported separately, so keep them apart.

## Where to go next (outro)

That's how to sort out a change in debt. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that puts several of these changes side by side. [next] In the next video, we'll look at the promises that come with a loan, and what happens when a company breaks one without missing a payment. [date] See you there.
