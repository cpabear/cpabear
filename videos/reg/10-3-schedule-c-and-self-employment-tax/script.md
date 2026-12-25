---
number: 10.3
title: Schedule C and // the self-employment tax
subtitle: One profit, taxed twice
bear: camera
---

## The tax she forgot (hook)

```screen
[left 44]
image wedding-photographer 4:3 ;; A bear with two cameras around the neck, photographing a wedding couple in a garden, a laptop open on a folding chair nearby
[right]
# What did Willa forget to save for?
table 2026 | Amount
- @a Profit from her business | $80,000
- @b Saved for income tax | $9,000
- (hl@c+0.6) @c Another tax on the same profit | $11,304
```

Willa quit her job, and now she's a wedding photographer. [a] In 2026, her business makes a profit of $80,000. [b] She did everything right, or so she thought. She saved up for her income tax. Then her accountant calls, [c] and there's another tax, for $11,304, on the very same profit. That's more than everything she saved. [title] That's the self-employment tax. In this video, you'll take Willa's records, find her profit, and work out where that number comes from.

## One profit, two taxes (map)

```screen
# The business has no return of its own
tree
- @sc Schedule C ;; The profit of the business
  - @one Income tax ;; The profit goes on her Form 1040
  - @two Self-employment tax ;; The profit goes to Schedule SE
```

Willa never set up a company. She just started taking pictures and sending bills. That makes her a sole proprietor, and to the tax law, she and the business are the same person. [sc] So the business doesn't file a return. It gets a form inside of hers, called Schedule C. Then the profit goes two ways. [one] It goes on her Form 1040, with the rest of her income. [two] And it goes to Schedule SE, for the self-employment tax. That's why this first number matters so much. Every dollar you get wrong on Schedule C is taxed wrong twice.

## What she can deduct (expenses)

```screen
# Which of these go on Schedule C?
table Willa paid for | Amount | Deduct
- @a Advertising and supplies | $11,500 | @a1! $11,500
- @w Her assistant's wages | 18,000 | @w1! 18,000
- @l Lunches with clients | 2,000 | @l1! 1,000
- @t Concert tickets for a client | 600 | @t1! 0
- @p Parking ticket at a wedding | 100 | @p1! 0
--- @meals
# Not every meal is half
columns h=400 lines=2 max=100
- @m1 gray Lunch with // a client | 50%
- @m2 green Holiday party // for all employees | 100%
- @m3 gray Free lunch // at the office | 0%
- @m4 gray Tickets // and golf | 0%
```

Start with what she spent. An expense has to be ordinary and necessary for the business. [a] The advertising and the supplies are easy. [a1] They count in full. [w] So do wages, [w1] as long as they're reasonable. [l] She took clients to lunch, and that's a business meal, [l1] so she gets half. [t] She gave a client concert tickets. That's entertainment, [t1] and she gets nothing. [p] And at one wedding, she got a parking ticket. She was working at the time, [p1] but you can't deduct a fine that you pay to a government. [meals] The exam likes to mix up the meals, so look at them side by side. [m1] A meal with a client, or on a business trip, is 50%. [m2] A holiday party for all of the employees is 100%. [m3] Lunches that you give your employees at the office, for your own convenience, are zero, starting in 2026. [m4] And entertainment is always zero.

## Her own bills (own)

```screen
# The business paid these, but they are not its expenses
table Paid from the business account | Amount | Where it goes
- @f Federal estimated tax | $9,000 | @f1! A payment of her tax
- @h Her own health insurance | 6,000 | @h1! Schedule 1, not Schedule C
- @li Life insurance, for her husband | 900 | @li1! Nowhere
```

Now for the ones that fool people. Willa paid these from the business account, too. [f] She sent in $9,000 of estimated tax. Federal income tax [f1] is never a business expense. It's just a payment of what she owes. [h] She paid $6,000 for her own health insurance. She can deduct that, [h1] but on Schedule 1, as an adjustment to income. It doesn't go on Schedule C, so it won't lower her self-employment tax. [li] And her life insurance would go to her husband, so it's personal, [li1] and it doesn't go anywhere.

## The room at home (home)

```screen
# Only 300 square feet can count
[left 34]
svg h=470
<g data-at="house" data-fx="fade"><rect x="0" y="0" width="500" height="330" fill="var(--building)" /></g>
<g data-at="office" data-fx="fade"><rect x="0" y="157" width="172" height="173" fill="var(--tint)" /><icon name="camera" x="86" y="210" size="66" /></g>
<g data-at="office"><text x="0" y="392">Office: 360 square feet</text></g>
<g data-at="house"><text x="0" y="440" class="ax">Home: 2,000 square feet</text></g>
[right]
table | Simplified | Regular
- @m1 She takes | $5 a square foot | @reg 18% of the costs
- @m3 Left over | @m3b Lost | @m3 Carried forward
eq @m2 300 × $5 | @m2b **= $1,500**
text @use Used regularly, and only for the business
```

One more. Willa edits her pictures at home. [house] Her home is 2,000 square feet, [office] and one room, 360 square feet, is her office. [use] To count, she has to use it regularly, and only for the business. If the kids do their homework in there, it's out. And it's her main place of business, so it passes. [m1] The simplified method gives her $5 for each square foot. [m2] But it stops at 300, so she doesn't get $1,800. [m2b] She gets $1,500. [reg] The regular method takes 18% of her real costs, like utilities and insurance, because the office is 18% of the home. Either way, there's a limit, based on what the business makes. [m3] With the regular method, what's left over carries forward. [m3b] With the simplified one, it's lost. Willa picks the simplified method.

## Fill in Schedule C (form)

```screen
# Schedule C, line by line
[left 56]
doc Schedule C ;; Willa, photography, 2026
- @g Gross receipts | 112,000
- @e1 Advertising, supplies | (11,500)
- @e3 Wages | (18,000)
- @e4 Deductible meals | (1,000)
- @e5 Business use of home | (1,500)
- (total) (hl@np+0.5) @np Net profit | 80,000
[right]
doc Schedule SE ;; Willa, 2026
- (hl@go+0.5) @go Net profit | 80,000
- @go+0.6 Tax rate | 15.3%
```

So fill it in. [g] Clients paid her $112,000 this year. That's all income, even if nobody sends her a form. [e1] Take off the advertising and the supplies. [e3] The wages. [e4] Half of the lunches. [e5] And $1,500 for the office. What isn't here matters just as much. There are no tickets, no fine, and nothing that was really Willa's own bill. [np] That leaves a net profit of $80,000. [go] And that number goes straight to Schedule SE.

## Schedule SE (se)

```screen
# The tax starts from 92.35% of the profit
stack max=80000 Net profit: $80,000
- @k green 73880 $73,880 ;; Taxed: 92.35%
- @o (hatch) 6120 $6,120 ;; Not taxed
table Schedule SE | Rate | Tax
- @s1 Social Security, up to $184,500 | 12.4% | $9,161
- @s2 Medicare, with no limit | 2.9% | 2,143
- (total) @s3 Self-employment tax | 15.3% | $11,304
small @min No tax if the earnings are under $400
```

When Willa had a job, she paid half of the Social Security and Medicare tax, and her boss paid the other half. Now she's the worker and the boss, so she pays both. But a boss gets to deduct that half. So, to be fair, [k] she takes 92.35% of the profit, [o] and the rest isn't taxed. If you skip that step, there's a wrong answer waiting for you. [s1] Social Security is 12.4%, but only up to a limit, and for 2026, it's $184,500. She's far below that. [s2] Medicare is 2.9%, and it never stops. [s3] Together, that's 15.3%, and it comes to $11,304. There's your number from the start. [min] And if those earnings were under $400, she wouldn't owe any of it.

## Half of it comes off (half)

```screen
# Two deductions that stay off Schedule C
table Willa's Form 1040 | Amount
- @a Profit from Schedule C | $80,000
- (hl@b+0.8) @b Half of the self-employment tax | (5,652)
- @c Her health insurance | (6,000)
- (total) @d Adjusted gross income | $68,348
text @no Neither one lowers the self-employment tax
```

Back to her Form 1040. [a] The $80,000 is income there. [b] And now she can deduct half of the self-employment tax, $5,652. It's an adjustment to income, on Schedule 1. She doesn't have to itemize. [c] Her health insurance goes in the same place. [d] If that's all she has, her adjusted gross income is $68,348. [no] But notice which way things go. These two make her income tax lower. They don't go back and change Schedule C, so the self-employment tax stays the same.

## What if she kept her job? (job)

```screen
# Wages use up the Social Security limit first
stack @lim max=184500 Social Security limit: $184,500
- @wg gray 150000 $150,000 ;; Wages from her job
- @lf green 34500 $34,500 ;; Room left
table Schedule SE | On | Tax
- @t1 Social Security, 12.4% | $34,500 | $4,278
- @t2 Medicare, 2.9% | $73,880 | 2,143
- (total) @t3 Self-employment tax | | $6,421
```

Now change one fact. Willa still takes pictures on weekends, for the same profit, but she never quit her job, and it pays her $150,000. [lim] There's just one Social Security limit for the year, [wg] and her wages go in first. [lf] That leaves room for $34,500. So look at each part on its own. [t1] Social Security goes only on the $34,500. [t2] Medicare doesn't have a limit, so it still goes on all $73,880. [t3] Now the tax is $6,421. That's a lot less, for the very same profit.

## One person at a time (person)

```screen
# Add up her businesses, but never her husband's
table On a joint return | Income tax | SE tax
- @p1 Her photography | $80,000 | @p1b $80,000
- @p2 Her print shop | (10,000) | @p2b (10,000)
- @h1 Her husband's food truck | (8,000) | @h1b ==@h1b+0.5 His own==
- (total) @t Total | $62,000 | @tb $70,000
```

One last thing. What if there's more than one business? [p1] [p1b] Say that along with the photography, [p2] Willa runs a print shop, and it loses $10,000. [p2b] She adds up all of her own businesses, so that loss lowers her self-employment tax. [h1] Her husband has a food truck, and it loses $8,000. They file a joint return, so for income tax, [t] all three go together. But self-employment tax goes person by person. [h1b] His loss is his own. [tb] So Willa is taxed on $70,000, times 92.35%. She can't use his loss, and he can't use hers.

## From records to tax (recap)

```screen
# From her records to the tax
recap
- @r1 Keep only business expenses | @r1b Meals: half
- @r2 Send her own bills elsewhere | @r2b Health insurance: Schedule 1
- @r3 Take 92.35% of the net profit | @r3b Her businesses together
- @r4 Let wages use the limit first | @r4b Only for the 12.4%
- @r5 Deduct half of the tax | @r5b Schedule 1
```

Here's the whole trip. [r1] On Schedule C, keep only what belongs to the business, [r1b] with half of the meals. [r2] Send the owner's own bills [r2b] where they belong. [r3] Take 92.35% of the net profit, [r3b] for all of that person's businesses together. [r4] If there are wages, they use up the limit first, [r4b] but only for the 12.4% part. [r5] And then deduct half of the tax, [r5b] on Schedule 1.

## Your turn (question)

Here's one from the book. Ivy has a job, and a business on the side. You get her wages, her profit, and the limit for Social Security. Take it in two parts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ivy has two parts, on two different amounts
[left 60]
table | Amount
- @a $50,000 × 92.35% | $46,175
- @b Room: $184,500 - $160,000 | $24,500
- @c 12.4% of $24,500 | $3,038
- @d 2.9% of $46,175 | 1,339
- (total) @e Self-employment tax | $4,377
[right]
answers
- @ok $4,377
- @x1 $4,433 ;; Adds the 0.9% tax
- @x2 $4,488 ;; Skips the 92.35%
- @x3 $7,065 ;; Forgets her wages
```

[a] Start with 92.35% of the $50,000. That's $46,175. [b] Her wages used $160,000 of the limit, so there's room for $24,500. [c] The 12.4% goes on that, and it's $3,038. [d] The 2.9% goes on all of her $46,175, and that's $1,339. [e] Together, [ok] it's $4,377. Now the wrong answers. [x1] $4,433 adds a 0.9% tax, because her earnings are over $200,000. That tax is real, but it isn't part of this one. It has a form of its own. [x2] $4,488 uses the whole $50,000 for Medicare. [x3] And $7,065 forgets that she has a job, and takes 15.3% of everything.

## Where to go next (outro)

So get the profit right first, because it's taxed twice. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a whole ledger to sort. [next] And that 0.9%? In the next video, one couple owes it, and another surtax, too, and neither one of their bosses saw it coming. [date] See you there.
