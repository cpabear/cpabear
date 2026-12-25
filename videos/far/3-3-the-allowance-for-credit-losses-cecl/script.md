---
number: 3.3
title: The allowance for // credit losses (CECL)
subtitle: From the aging schedule to the entry
bear: watering-can
question: MCQ-FAR-00185
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## A bad debt that costs nothing (hook)

```screen
# A customer fails, owing Bear Co. $3,000
list plain
- @q What does the write-off do to net income?
- @q2 What does it do to net receivables?
big @zero Nothing, and nothing
```

A customer owes Bear Co. $3,000. In November, the customer goes out of business, and Bear writes off the account. [q] So how much does that take off net income? [q2] And how much does it take off net receivables? Say your answers before I do. [pause 1.5] [zero] Nothing, both times. Bear already took the loss, months earlier, before it had any idea which customer would fail. [title] In this video, you'll learn how it does that, with one account called the allowance for credit losses.

## The loss comes before the bad news (why)

```screen
# Which year should bear the loss?
timeline 0..24
- @sale 10 Sale in Year 1 ;; Revenue: $3,000
- @fail 22 November, Year 2 ;; The customer fails
- @sale span row=1 gray 0..12 Year 1
- @fail span row=1 gray 12..24 Year 2
table
- @direct Wait for the failure: **direct write-off** | @y2 The wrong year
- @allow Estimate at the sale: **allowance** | @y1 The same year as the revenue
--- @cecl
# CECL: expected losses, from the first day
cards
- @life :infinity: Lifetime ;; Every loss expected before the receivables are collected
- @day :calendar: Day one ;; Recorded as soon as the receivable is
- @look :binoculars: Looking ahead ;; Past losses, adjusted for today and for a reasonable forecast
```

Start with the timing. [sale] Bear sells on credit in Year 1, and records the revenue. [fail] The customer fails in November of Year 2. [direct] Bear could wait for the failure, and record the loss then. That's called the direct write-off method. But it puts the loss [y2] in the wrong year, and until then, the receivables look like they'll all be collected. So when the amounts are material, it isn't allowed. [allow] Instead, Bear estimates its losses, and records them [y1] in the same year as the revenue. [cecl] The rule is called CECL, for current expected credit losses. [life] It covers the whole life of the receivables, [day] and it starts on the day that Bear records them. Nothing has to go wrong first. [look] And the estimate looks ahead. It starts with past losses, then adjusts for conditions today, and for what Bear can reasonably forecast.

## Estimate the balance (aging)

```screen
# Older receivables get a higher rate
table tight How late | Owed | Loss rate | Expected loss
- @a1 Not yet due | $150,000 | @a1b 1% | @a1c $1,500
- @a2 1 to 30 days | 30,000 | @a2 5% | @a2 1,500
- @a3 31 to 90 days | 15,000 | @a3 20% | @a3 3,000
- @a4 Over 90 days | 5,000 | @a4 40% | @a4 2,000
- @a5 (double) Total | $200,000 | | $8,000
text @need The $8,000 is ==@need+0.5 a balance, not an expense==.
```

How do you make the estimate? One way is to sort the receivables by how late they are. It's called an aging schedule. [a1] Bear is owed $150,000 that isn't due yet. [a1b] It expects to lose 1% of that, [a1c] or $1,500. [a2] The later a customer is, the worse the odds, so the rate goes up, to 5%, [a3] then 20%, [a4] then 40%. [a5] Bear is owed $200,000 in all, and it expects to lose $8,000 of it. [need] Now, this is the most important thing in the video. That $8,000 is a balance. It's what the allowance has to be at the end of the year. It isn't the expense, at least not yet.

## Shortcuts and exceptions (rates)

```screen
# The exam changes the estimate in three ways
cards
- @one :percent: One rate for everything ;; @one2 Still gives a balance
- @apart :user-x: A bankrupt customer ;; @apart2 Estimated on its own
- @exp :clock: No forecast ;; @exp2 Assume that today's conditions last
```

The exam has a few variations. [one] A question may give you one rate, such as 4% of receivables, in place of a whole schedule. [one2] It works the same way, and it gives you the balance that the allowance needs. [apart] Next, a customer that has filed for bankruptcy doesn't belong with the others anymore. [apart2] Take it out of the schedule, and estimate its loss on its own. [exp] And for receivables like these, a company can skip the forecast. It's a practical expedient. [exp2] The company assumes that the conditions on the balance sheet date will last. But it still has to adjust its past losses for those conditions.

## Writing one off (writeoff)

```screen
# The write-off uses up part of the allowance
journal November 12
- @w1 Dr Allowance for credit losses | 3,000
- @w2 Cr Accounts receivable | 3,000
note @no There is no expense here ;; Bear recorded the loss when it built the allowance.
--- @g
# Net receivables do not move
table | Before | After
- Accounts receivable | $180,000 | $177,000
- @al Allowance for credit losses | (6,000) | (3,000)
- @net (total) (hl@net+0.8) Net receivables | $174,000 | $174,000
--- @back
# If the customer pays after all, take two steps
journal The $500 recovery
- @b1 Dr Accounts receivable | 500
- @b2 Cr Allowance for credit losses | 500
- @b3 Dr Cash | 500
- @b4 Cr Accounts receivable | 500
note @b5 There is no gain, and no income ;; The money goes back into the allowance.
```

Now, back to that customer in November. [w1] The entry debits the allowance, [w2] and credits accounts receivable. [no] There's no expense in it, because Bear already recorded one. [g] Receivables go down by $3,000, [al] and so does the allowance that was subtracted from them. [net] So net receivables don't move. The allowance was put there for exactly this. [back] What if a customer pays after all? Say that $500 comes in from someone Bear wrote off earlier. Take it in two steps. [b1] First, undo the write-off. Put the $500 back in receivables, [b2] and back in the allowance. [b3] Then record the cash, [b4] and the receivable is gone again. [b5] There's no gain here. All that a recovery does is raise the allowance.

## The allowance tells you the expense (account)

```screen
# The expense is whatever gets you to $8,000
tacct Allowance for credit losses
- @t1 right January 1 | 6,000
- @t2 left Write-offs | 5,500
- @t3 right Recovery | 500
- @t5 right ==@t5+0.4 Expense== | 7,000
- @t4 right (total) December 31 | 8,000
--- @entry
# The adjustment is the expense
journal December 31
- @entry Dr Credit loss expense | 7,000
- @e2 Cr Allowance for credit losses | 7,000
statement Bear Co. ;; Balance sheet
- @gross Accounts receivable | $200,000
- @less Less: allowance for credit losses | (8,000)
- @netr (total) Accounts receivable, net | $192,000
```

So where does the expense come from? Look at the allowance for the whole year. [t1] It opened at $6,000, a credit balance. [t2] Write-offs used up $5,500, [t3] and a recovery put $500 back. That leaves just $1,000. [t4] But the aging schedule says that it has to end at $8,000. [t5] So Bear needs $7,000 more, and that's the credit loss expense for the year. [entry] Debit credit loss expense, [e2] and credit the allowance. [gross] On the balance sheet, the $200,000 of receivables [less] shows up with the $8,000 allowance subtracted, [netr] and the net is $192,000. That's what Bear expects to collect. And this account works backward, too. If the exam gives you the expense, you can solve for the write-offs.

## When the allowance runs dry (debit)

```screen
# A debit balance makes the expense larger
svg h=470
<g><line x1="360" y1="70" x2="360" y2="450" style="stroke:var(--quiet);stroke-width:3;stroke-dasharray:10 10" /><text x="360" y="45" text-anchor="middle" style="fill:var(--quiet)">Zero</text></g>
<g><line x1="1640" y1="70" x2="1640" y2="450" style="stroke:var(--quiet);stroke-width:3;stroke-dasharray:10 10" /><text x="1680" y="45" text-anchor="end" style="fill:var(--quiet)">Needed: $8,000</text></g>
<g data-at="cr"><text x="520" y="130">Starts at a $1,000 credit</text><circle cx="520" cy="190" r="14" style="fill:var(--text)" /></g>
<g data-at="cr2"><bar x="546" y="152" width="1080" class="green" /><text x="1626" y="130" text-anchor="end" font-weight="500">Expense: $7,000</text></g>
<g data-at="dr"><text x="385" y="330">Starts at a $1,000 debit</text><circle cx="200" cy="390" r="14" style="fill:var(--text)" /></g>
<g data-at="dr2" data-hide="1"><bar x="222" y="352" width="1404" class="green" /><text x="1626" y="330" text-anchor="end" font-weight="500">Expense: $9,000</text></g>
```

Here's the trap. [cr] Bear had a $1,000 credit left before the adjustment, [cr2] so it needed $7,000 more to reach $8,000. But what if it had written off $2,000 more during the year? [dr] Then the account would start from a debit balance of $1,000, below zero, because the write-offs were larger than the allowance. The aging schedule still says $8,000, so how much is the expense now? [pause 1.5] [dr2] It's $9,000. It takes $1,000 to get back to zero, and then another $8,000. So before you subtract, check which side the balance is on.

## The whole thing on one screen (recap)

```screen
# Only one of these is an expense
recap
- @r1 Aging, or one rate | @r1b The balance the allowance needs
- @r2 Write-off | @r2b Less allowance, and no expense
- @r3 Recovery | @r3b More allowance, and no income
- @r4 Adjustment at year-end | @r4b Credit loss expense
```

Here it is on one screen. [r1] An aging schedule, or a single rate, [r1b] gives you the ending balance. [r2] A write-off [r2b] takes away from the allowance. [r3] A recovery [r3b] adds to it. Neither one touches income. [r4] And the adjustment at the end of the year [r4b] is the expense. It's whatever it takes to go from the balance you have to the balance you need.

## Your turn (question)

Now you try one from the book, with no numbers this time. It has two parts: when does Bear Co. first record a loss, and how much of the loss? Both parts of your answer have to be right. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Four choices, and four moments
timeline 0..10
- @d1 0 The sale ;; Bear records a receivable
- @d2 3.5 Past due ;; 30 days later
- @d3 6.8 Probable ;; A loss is likely
- @d4 10 Failure ;; Bear writes it off
- @life span green 0..10 Lifetime expected losses, recorded on day one
text @same The sale and its expected losses land in **the same year**
--- @ans
# When the receivable is recognized
answers
- @x1 When a loss on the receivable becomes probable... ;; The rule before CECL
- @x2 When the customer fails to pay... ;; The direct write-off method
- @x3 When the receivable becomes past due... ;; The right losses, but too late
- @ok When the receivable is recognized... ;; Lifetime losses, from day one
```

Each choice is really a moment in the life of one receivable, so put them on a line. [d1] Bear makes a sale, and records a receivable. [d2] If the customer doesn't pay in 30 days, it's past due. [d3] After a while, a loss looks probable. [d4] And in the end, the customer fails, and Bear writes off the account. CECL doesn't wait for any of that. [life] On the very first day, Bear records the losses that it expects over the receivable's whole life, [same] so they land in the same year as the sale. [ans] So here are the choices. [x1] Waiting for a loss to become probable was the old rule. CECL has no such test. [x2] Waiting for the customer to fail is the direct write-off method, and that puts the loss in the wrong year. [x3] The third one has the right amount, lifetime losses, but the wrong day. By the time an account is past due, Bear should have recorded a loss already. [ok] And that leaves the last one: on the day it's recognized, for the losses over its lifetime. Even a receivable that isn't due yet gets an allowance. That's why the first row of the aging schedule had a 1% rate.

## Where to go next (outro)

That's the allowance for credit losses. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with an aging schedule, write-offs, and a recovery. [next] In the next video, a customer signs a note, and Bear takes it to the bank before it's due. [date] See you there.
