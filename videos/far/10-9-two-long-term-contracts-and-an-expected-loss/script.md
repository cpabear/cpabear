---
number: 10.9
title: Simulation: two contracts // and an expected loss
subtitle: One gets better, and one goes bad
bear: calculator
strip: Revenue and profit | The loss entry | The balance sheet | New facts
links: This simulation, five more, and the chapter
---

## One year later (hook)

```screen
text Profit that Gillmoor expects on the whole contract
buckets
- @car Carraway ;; Rebuild a water treatment plant
  - @early A year ago: $1,500,000
  - @carn Now: **$1,600,000**
- @dun Dunholme ;; Clean up fuel under an airport
  - @early A year ago: $500,000
  - @dunn Now: **a $200,000 loss**
text @ask What does it report for Year 2?
```

Gillmoor has two big jobs, and each one takes years. [car] At Carraway, it's rebuilding a water treatment plant. [dun] At Dunholme, it's cleaning up fuel under an airport. [early] A year ago, both looked good. Then the news came in. [carn] The plant passed an early test, so now a bonus looks likely. [dunn] At the airport, the fuel goes twice as deep as anybody thought, and that job is going to lose money. [ask] So what does Gillmoor report for Year 2? And what happens to the profit that it already reported in Year 1? [title] We'll work it all out in this simulation, one contract at a time.

## What is on the screen (view)

```screen
# Two contracts, and four parts
[left 68]
shot exam-view.png
- @exh (until@open) box 36,400,1916,206
- @open (until@line) box 2008,228,940,1056
- @line (until@cells) box 2026,386,780,66
- @cum (until@cells) box 2394,468,172,652
- @cum (until@cells) box 2748,468,186,652
- @cells box 834,1190,1000,262
[right]
list numbers
- @exh Four exhibits ;; Prices, costs, a memo, policies
- @open Costs and billings ;; Totals to date
- @cells Answer cells ;; Six in part 1
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here's the simulation, in our practice exam view. It's linked below the video. [exh] There are four exhibits: the contract terms, the costs and billings, a memo from the project director, and the accounting policies. [open] This is the one you'll use the most. [line] Look at the line above the table. It says cumulative amounts since each contract began. [cum] So the Year 2 columns aren't for Year 2 alone. They're totals to date. [cells] And here are the answer cells for part 1. Scroll down, and there are three more parts.

## Read part 4 before part 1 (plan)

```screen
# Part 4 tells you what to look for in part 1
table Part | What it asks for
- @p1 1 | Revenue and gross profit, for each contract
- @p2 2 | The entry for the expected loss, if any
- @p3 3 | Three lines of the balance sheet
- (hl@first) @p4 4 | How each of **three new facts** affects Year 1 and Year 2
--- @where
# Each exhibit gives you one piece
cards
- @e1 :file-text: Contracts ;; The price, and each bonus
- @e2 :table: Report ;; Costs, bills, and cash to date
- @e3 :mail: Memo ;; What changed in Year 2
- @e4 :ruler: Policies ;; How to measure progress
```

Read all four parts first. [p1] Part 1 wants revenue and gross profit. [p2] Part 2 is an entry. [p3] Part 3 is three lines of the balance sheet. [p4] And part 4 lists three new facts, and asks what each one does. [first] That's the part to notice. You can't get part 1 right until you know what those facts change, so part 4 is really where you start. [where] Then decide what you need from each exhibit. [e1] The price comes from the contracts. [e2] Costs, billings, and cash come from the report. [e3] The memo tells you what changed. [e4] And the policies tell you how Gillmoor measures progress, which is by its costs. That matters, because the memo offers you another way.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Finish all four parts before you open **Show Correct Answer**
[right]
svg h=420 w=620
<g data-at="stop" data-fx="fade" data-hide="">
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--track)" stroke-width="16" />
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--green)" stroke-width="16" stroke-linecap="round" pathLength="1000" transform="rotate(-90 310 170)" style="stroke-dasharray:1000 1000" data-at="pause" data-fx="undraw" data-d="8" data-hide="" />
<path d="M284 124V216M336 124V216" stroke="var(--text)" stroke-width="22" stroke-linecap="round" />
<text x="310" y="376" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Stop the video</text>
</g>
```

It's your turn. [go] Open the simulation from the link below. [time] Give yourself about 20 minutes, [no] and finish all four parts before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Set the price first (price)

```screen
strip 1
# A bonus counts once it is ==@prob probable==
table | Bonus | Price, Year 1 | Price, Year 2
- @c Carraway | @cb 600,000 | @c1 8,000,000 | @c2 **8,600,000**
- @d Dunholme | 250,000 | @d1 5,000,000 | @d2 5,000,000
text @dt Dunholme gets its bonus only if it meets the deadline
timeline 0..12
- @due 6 June 30: deadline
- @fin 10.5 November: finished
```

Welcome back. Before anything else, set the price. [c] Carraway pays $8,000,000, [cb] plus a $600,000 bonus if the plant passes its tests the first time. When does the bonus count? [prob] When Gillmoor will probably earn it, and probably won't have to take that revenue back. [c1] At the end of Year 1, it couldn't say that, so the price was $8,000,000. [c2] In Year 2, the first half of the plant passed easily. Now it's probable, so the price is $8,600,000. [d] Dunholme has a bonus, too. [dt] But the work has to be finished by [due] June 30 of Year 3, [fin] and it won't be done before November. [d1] So the price was $5,000,000 in Year 1, [d2] and it still is.

## Measure progress one way (progress)

```screen
strip 1
# Progress is cost to date over total expected cost
table Progress | ==@h1 Cost to date== | ==@h2 Total expected== | Done
- @c1 Carraway, Year 1 | 1,950,000 | 6,500,000 | @c1p 30%
- @c2 Carraway, Year 2 | 4,900,000 | 7,000,000 | @c2p 70%
- @d1 Dunholme, Year 1 | 900,000 | 4,500,000 | @d1p 20%
- @d2 Dunholme, Year 2 | 3,120,000 | 5,200,000 | @d2p 60%
--- @eng
# The engineer's 75% is a different measure
stack max=100 Carraway at December 31, Year 2
- @ours green 70 70% by cost
- gray 30
- (mark) @eng 75 Engineer: 75%
text @one One performance obligation, one method
```

Next, progress. Gillmoor measures it by cost. [h1] Take the cost to date, [h2] and divide by the total that you now expect. The report gives you the cost still to come, so add the two to get that total. [c1] For Carraway in Year 1, that's $1,950,000 out of $6,500,000. [c1p] 30%. [c2] In Year 2, it's $4,900,000 out of $7,000,000. [c2p] 70%. [d1] Dunholme was [d1p] 20% done. [d2] Then the fuel turned out to be deeper, and the total went up to $5,200,000. [d2p] So now it's 60% done. [eng] But the memo says that the district's engineer put Carraway at 75%. Do you use that? [pause 1.5] [ours] No. Gillmoor measures progress by cost. The engineer measured something else, the work that's finished. [one] This contract is one performance obligation, so it gets one method, from start to finish.

## Revenue to date, less Year 1 (revenue)

```screen
strip 1
# Work out the total to date, then take away Year 1
table tight Revenue | Carraway | Dunholme
- @y1 Year 1 | @y1c 2,400,000 | @y1d 1,000,000
- @pr Price now | 8,600,000 | 5,000,000
- @pg Done | 70% | 60%
- (line) @tdc To date, end of Year 2 | @tdc 6,020,000 | @tdd 3,000,000
- @less Less Year 1 | (2,400,000) | (1,000,000)
- (total) (hl@y2+0.5) @y2 Year 2 | 3,620,000 | 2,000,000
```

Now revenue is quick. [y1] Year 1 first. Carraway was 30% done, on a price of $8,000,000. [y1c] That's $2,400,000. Don't use the new price here. In Year 1, there was no bonus in it. Dunholme was 20% done, on $5,000,000. [y1d] That's $1,000,000. For Year 2, find the total to date first. [pr] Take today's price, [pg] and today's progress. [tdc] For Carraway, 70% of $8,600,000 is $6,020,000. [tdd] For Dunholme, 60% of $5,000,000 is $3,000,000. [less] Then take away what Year 1 already recorded. [y2] That leaves $3,620,000 for Carraway, and $2,000,000 for Dunholme.

## Profit on one, a loss on the other (profit)

```screen
strip 1
# Carraway: use the costs of Year 2 alone
stack max=3620 Revenue in Year 2: $3,620,000
- @cw gray 2950 $2,950,000 costs
- @g green 670 $670,000 profit
table
- @c Costs to date | 4,900,000
- @cy Less Year 1's costs | (1,950,000)
- (total) @cw Costs in Year 2 | 2,950,000
--- @dun
# Dunholme: Year 2 has to get to the whole loss
eq @pr $5,000,000 | @ct - $5,200,000 | @tot = ==@all a $200,000 loss==
svg h=330 w=1640
<line x1="80" y1="200" x2="1560" y2="200" stroke="var(--text)" stroke-width="3" />
<g stroke="var(--text)" stroke-width="3"><path d="M160 186V214M620 186V214M1080 186V214M1540 186V214" /></g>
<g font-size="36" fill="var(--quiet)" text-anchor="middle"><text x="620" y="262">-100,000</text><text x="1080" y="262">0</text></g>
<g data-at="was" data-fx="fade"><circle cx="1540" cy="200" r="13" fill="var(--text)" /><text x="1560" y="262" text-anchor="end" font-size="36" font-weight="600" fill="var(--text)">100,000</text><text x="1560" y="310" text-anchor="end" font-size="36" fill="var(--quiet)">After Year 1</text></g>
<g data-at="whole" data-fx="fade"><circle cx="160" cy="200" r="13" fill="var(--text)" /><text x="80" y="262" font-size="36" font-weight="600" fill="var(--text)">-200,000</text><text x="80" y="310" font-size="36" fill="var(--quiet)">The whole loss, now</text></g>
<g data-at="move" data-fx="fade"><path d="M1540 170C1400 60 300 60 172 164" fill="none" stroke="var(--green)" stroke-width="6" /><path d="M196 132L168 168L212 170" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><text data-at="lossv" x="850" y="60" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Year 2: a $300,000 loss</text></g>
```

The last row is gross profit for Year 2. Carraway's revenue was $3,620,000. [c] Now the costs. Remember, the report shows totals to date. [cy] So take away Year 1's costs, [cw] and Year 2 alone cost $2,950,000. [g] Gross profit is $670,000. [dun] Dunholme is different. The price is [pr] $5,000,000, and it'll cost [ct] $5,200,000, [tot] so the whole job will lose $200,000. Once you expect a loss, you record [all] all of it right away, even though the job is only 60% done. So here's how to think about it. [whole] At the end of Year 2, the contract has to show a loss of $200,000. [was] But at the end of Year 1, it showed a profit of $100,000. That's 20% of the $500,000 that Gillmoor expected back then. [move] So how far does Year 2 have to go? From $100,000 above zero, to $200,000 below it. [lossv] That's a loss of $300,000. If you put $200,000, you forgot to take back Year 1's profit.

## Only the part that is missing (provision)

```screen
strip done 1 @start 670,000 and -300,000
strip 2
# Most of the loss is ==@al already in the accounts==
stack @whole max=200 The whole loss: $200,000
- @in gray 120 $120,000 already recorded ;; @sixty 60% of the loss
- @miss green 80 $80,000 to add ;; @forty The other 40%
journal
- @dr Dr Contract costs | 80,000
- @cr Cr Liability for contract losses | 80,000
```

Part 2 asks for the entry for the expected loss. [whole] It's tempting to write $200,000. But look at the instructions. The year's costs and revenue have already been recorded. [al] So part of the loss is already there. How much? To date, Dunholme's costs are $3,120,000, and its revenue is $3,000,000. [in] That's $120,000 of loss, already in the accounts. [miss] You only need the rest, $80,000. There's another way to see it. The job is 60% done, so [sixty] 60% of the loss came in with the work. [forty] The entry adds the other 40%, for work that hasn't been done yet. [dr] The policies tell you which accounts to use. Debit contract costs, [cr] and credit the liability for contract losses.

## Three lines, and no netting (balances)

```screen
strip done 2 @start $80,000
strip 3
# A receivable is billed, but not collected
table To date | Carraway | Dunholme | Report
- @b Billed | 6,300,000 | 2,600,000 |
- @k Collected | (5,900,000) | (2,350,000) |
- (total) (hl@ar+1) @ar Accounts receivable | 400,000 | 250,000 | 650,000
--- @next
# Then compare the billing with the work
table To date | Carraway | Dunholme
- @rv Revenue | 6,020,000 | 3,000,000
- @bl Billed | (6,300,000) | (2,600,000)
- (line) @ca Contract asset | | @cav 400,000
- @cl Contract liability | @clv 280,000 |
text @net Two contracts, so do not net them to **~~120,000~~**
```

Part 3 is the balance sheet, for both contracts together. Accounts receivable first. [b] That's what you've billed, [k] less what you've collected. [ar] $400,000 from Carraway, and $250,000 from Dunholme, so report $650,000. Now leave cash out of it. [next] For the other two lines, compare the revenue with the billing. [rv] Revenue is the work you've done. [bl] And here's what you've billed for it. [ca] At Dunholme, the work is ahead of the billing, [cav] by $400,000. That's a contract asset. [cl] Carraway is the other way around. The district was billed for more than Gillmoor has done, [clv] so it owes the district $280,000 of work. That's a contract liability. [net] And don't subtract one from the other. You net inside one contract, never between two of them. So the balance sheet shows both.

## New facts belong to the new year (facts)

```screen
strip done 3 @start 650,000, 400,000, 280,000
strip 4
# A new estimate never changes last year
table tight New fact in Year 2 | Year 1 | Year 2
- @f1 Carraway's bonus is probable | @f1a Unchanged | @f1b The whole effect to date
- @f2 Dunholme's fuel is deeper | @f2a Unchanged | @f2b The whole effect to date
- @f3 The engineer says 75% | @f3a No effect | @f3a No effect
stack @bon max=420 The bonus in Year 2 revenue: $420,000
- @s1 green 180 $180,000 for Year 1's work
- @s2 gray 240 $240,000 for Year 2's work
```

Part 4 is what you've been using all along. [f1] The bonus became probable in Year 2. Was Year 1 wrong? [f1a] No. It was right, for what anybody knew at the time. So Year 1 stays as it is, [f1b] and Year 2 takes the whole effect to date. Here's what that means. By now, 70% of the bonus is in revenue. [bon] That's $420,000, all of it in Year 2. [s1] And $180,000 of that is for work done back in Year 1. That's the catch-up. [s2] The rest is for this year's work. [f2] The deeper fuel works the same way. It's a new estimate, not an error. [f2a] Leave Year 1 alone, [f2b] and Year 2 takes all of it, even giving back Year 1's profit. [f3] And the engineer's 75% [f3a] doesn't change anything, because Gillmoor doesn't measure progress that way.

## Prove it (check)

```screen
strip done 4 @tie2 Year 1 unchanged
# Do two years add up to the whole contract?
table Gross profit | Carraway | Dunholme
- @g1 Year 1 | 450,000 | 100,000
- @g2 Year 2 | 670,000 | (300,000)
- (total) @g3 To date | ==@ties 1,120,000== | @gd ==@tie2 (200,000)==
- @tie Whole contract | @tiev 70% of 1,600,000 | @tie2 All of (200,000)
--- @cash
# Does the balance sheet add up, too?
[left 50]
table Earned, not collected | Amount
- @w1 Revenue to date | 9,020,000
- @w2 Cash collected | (8,250,000)
- (total) (hl@w6) @w3 Still to come | 770,000
[right]
table Your three lines | Amount
- @w4 Receivable | 650,000
- @w5 Contract asset | 400,000
- @w5b Contract liability | (280,000)
- (total) (hl@w6) @w6 Together | 770,000
```

Now prove it, starting with profit. [g1] Carraway made $450,000 in Year 1, [g2] and $670,000 in Year 2. [g3] Together, that's $1,120,000. [tie] Is it what it should be? The whole contract will make $1,600,000, and it's 70% done. [tiev] 70% of $1,600,000 is $1,120,000. [ties] It ties. For Dunholme, a $100,000 profit and a $300,000 loss [gd] make a loss of $200,000. [tie2] That's the whole loss, just as it should be. [cash] Now the balance sheet. [w1] The two contracts have earned $9,020,000 to date, [w2] and collected $8,250,000. [w3] The difference is $770,000. Your three lines have to explain it. [w4] Add the receivable [w5] and the contract asset, [w5b] and take away the contract liability. [w6] $770,000. If you'd left one of them out, or put it on the wrong side, this wouldn't work.

## The habits to keep (recap)

```screen
# Five habits for a long-term contract
recap
- @r1 Read every part first | @r1 Part 4 before part 1
- @r2 Set the price, then the progress | @r2 $8,600,000, and 70%
- @r3 Start from the total to date | @r3 Then take away Year 1
- @r4 Keep the contracts apart | @r4 No netting
- @r5 Prove the total | @r5 770,000 both ways
```

Here are the habits. [r1] Read every part first. This time, the last part told you what to look for in the first one. [r2] Set the price, then measure the progress, and use the latest estimate of each. [r3] Start from the total to date, then take away what's already been recorded. That's how you got the revenue, the loss, and the entry. [r4] Keep the contracts apart. [r5] And prove the total, from the cash if you can.

## Where to go next (outro)

That's the end of revenue. [links] This simulation is free on cpabear.com, along with five more on revenue, and the full chapter. [next] In the next video, we'll start on leases, with the first question you have to answer: is it a lease at all, and which kind? [date] See you there.
