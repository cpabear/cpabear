---
number: 9.4
title: Monetary unit sampling: // every dollar gets a number
subtitle: Pick the dollars, project the errors, and decide
bear: coins
question: MCQ-AUD-00645
links: Sampling for Substantive Tests: the chapter, practice questions, and simulations
---

## Which fifty? (hook)

```screen
# You can test 50. Which 50?
[left 50]
image list 4:3 ;; An auditor at a desk with a thick printed customer list, pencil in the air, not sure where to begin
[right]
table tight Grizzly Industries |
- @bal Accounts receivable | $1,000,000
- @cust Customers | 600
- @fifty You can test | 50
```

Grizzly Industries says that its customers owe it [bal] $1,000,000. [cust] There are 600 of them, [fifty] and you've got time to check about 50. So which 50? You could just draw names out of a hat. But then the customer who owes $400 is as likely to come up as the one who owes $40,000, and that isn't where you want to spend your time. [title] In this video, we'll give every dollar a number, and pick dollars. Then we'll take the mistakes we find, and work out what they say about the whole $1,000,000.

## Pick dollars, not customers (dollars)

```screen
# Give each dollar one chance, not each customer
table  | Owes $400 | Owes $40,000
- @hat Draw customers | @hat1 1 chance | @hat2 1 chance
- @mus Draw dollars | @mus1 400 chances | @mus2 40,000 chances
--- @row
# Put every dollar in one long line
svg h=400
<g data-at="row" data-fx="fade"><bar x="0" y="150" width="54" class="gray" /><text x="0" y="276" text-anchor="start" font-weight="600">1</text><text class="ax" x="0" y="322" text-anchor="start">$4,000</text></g>
<g data-at="c2" data-fx="fade"><bar x="84" y="150" width="159" class="gray" /><text x="188" y="276" text-anchor="middle" font-weight="600">2</text><text class="ax" x="188" y="322" text-anchor="middle">9,000</text></g>
<g data-at="c3" data-fx="fade"><bar x="273" y="150" width="642" class="gray" /><text x="594" y="276" text-anchor="middle" font-weight="600">3</text><text class="ax" x="594" y="322" text-anchor="middle">32,000</text></g>
<g data-at="c4" data-fx="fade"><bar x="945" y="150" width="180" class="gray" /><text x="1035" y="276" text-anchor="middle" font-weight="600">4</text><text class="ax" x="1035" y="322" text-anchor="middle">10,000</text></g>
<g data-at="c4" data-fx="fade"><bar x="1155" y="150" width="138" class="gray" /><text x="1224" y="276" text-anchor="middle" font-weight="600">5</text><text class="ax" x="1224" y="322" text-anchor="middle">8,000</text></g>
<g data-at="c4" data-fx="fade"><bar x="1323" y="150" width="327" class="gray" /><text x="1486" y="276" text-anchor="middle" font-weight="600">6</text><text class="ax" x="1486" y="322" text-anchor="middle">17,000</text></g>
note @pps One idea, three names ;; Monetary unit sampling, dollar unit sampling, and probability-proportional-to-size (PPS) sampling
```

Here's the idea. [hat] If you draw customers, [hat1] a small balance gets one chance, [hat2] and a big one gets one chance. [mus] If you draw dollars, [mus1] the small one gets 400 chances, [mus2] and the big one gets 40,000. So you end up looking where the money is. How do you draw dollars? [row] Put every dollar in one long line, and number them. The first customer owes $4,000, so that's dollars 1 through 4,000. [c2] The second owes $9,000. Those are the next 9,000 dollars, and they end at 13,000. [c3] The third one is big, $32,000. [c4] And so on, all the way to the millionth dollar. This is called monetary unit sampling. [pps] You'll also see it called dollar unit sampling, or probability-proportional-to-size sampling, which is PPS for short. It's all the same thing. And when you pick a dollar, you don't test one dollar. You test the whole balance that it's in.

## How far apart? (interval)

```screen
# Start with how much error you can tolerate
[left 50]
table tight
- @tm Tolerable misstatement | $60,000
- @rf Reliability factor, 95% | ÷ 3.00
- (total) @int Sampling interval | [g:$20,000]
[right]
table tight
- @rec Receivables | $1,000,000
- @by Sampling interval | ÷ 20,000
- (total) @size Sample size | 50
[full]
note @half Tolerate half as much ;; The interval is half as wide, and the sample is twice as big.
```

Next, how far apart should the dollars be? [tm] That starts with tolerable misstatement, how much could be wrong in this account before we'd have a problem with it. For us, it's $60,000. [rf] Divide that by a reliability factor. It comes from a table, and it depends on how sure you want to be. For 95% confidence, when you don't expect any misstatements, it's 3.00. [int] $60,000 divided by 3 is $20,000. That's the sampling interval, so we pick one dollar out of every 20,000. [rec] There's $1,000,000 in receivables. [by] Divide by the interval, [size] and we have a sample of 50. [half] What if we could only tolerate half as much? Then the interval would be half as wide, and we'd need to test twice as many.

## Pick them (picking)

```screen
# A random start, and then every 20,000th dollar
svg h=400
<g><bar x="0" y="150" width="54" class="gray" /><text x="0" y="276" text-anchor="start" font-weight="600">1</text><text class="ax" x="0" y="322" text-anchor="start">$4,000</text></g>
<g><bar x="84" y="150" width="159" class="gray" /><text x="188" y="276" text-anchor="middle" font-weight="600">2</text><text class="ax" x="188" y="322" text-anchor="middle">9,000</text></g>
<rect data-at="h1+0.4" data-fx="fade" x="78" y="146" width="171" height="84" fill="#ffffff" /><g data-at="h1+0.4" data-fx="fade"><bar x="84" y="150" width="159" class="green" /></g>
<g><bar x="273" y="150" width="642" class="gray" /><text x="594" y="276" text-anchor="middle" font-weight="600">3</text><text class="ax" x="594" y="322" text-anchor="middle">32,000</text></g>
<rect data-at="h2+0.4" data-fx="fade" x="267" y="146" width="654" height="84" fill="#ffffff" /><g data-at="h2+0.4" data-fx="fade"><bar x="273" y="150" width="642" class="green" /></g>
<g><bar x="945" y="150" width="180" class="gray" /><text x="1035" y="276" text-anchor="middle" font-weight="600">4</text><text class="ax" x="1035" y="322" text-anchor="middle">10,000</text></g>
<rect data-at="h3+0.4" data-fx="fade" x="939" y="146" width="192" height="84" fill="#ffffff" /><g data-at="h3+0.4" data-fx="fade"><bar x="945" y="150" width="180" class="green" /></g>
<g><bar x="1155" y="150" width="138" class="gray" /><text x="1224" y="276" text-anchor="middle" font-weight="600">5</text><text class="ax" x="1224" y="322" text-anchor="middle">8,000</text></g>
<g><bar x="1323" y="150" width="327" class="gray" /><text x="1486" y="276" text-anchor="middle" font-weight="600">6</text><text class="ax" x="1486" y="322" text-anchor="middle">17,000</text></g>
<rect data-at="h4+0.4" data-fx="fade" x="1317" y="146" width="339" height="84" fill="#ffffff" /><g data-at="h4+0.4" data-fx="fade"><bar x="1323" y="150" width="327" class="green" /></g>
<g data-at="h1" data-fx="fade"><path d="M147 62V234" stroke="var(--text)" stroke-width="6" /><text x="147" y="40" text-anchor="middle" font-weight="600">$7,000</text></g>
<g data-at="h2" data-fx="fade"><path d="M567 62V234" stroke="var(--text)" stroke-width="6" /><text x="567" y="40" text-anchor="middle" font-weight="600">27,000</text></g>
<g data-at="h3" data-fx="fade"><path d="M987 62V234" stroke="var(--text)" stroke-width="6" /><text x="987" y="40" text-anchor="middle" font-weight="600">47,000</text></g>
<g data-at="h4" data-fx="fade"><path d="M1407 62V234" stroke="var(--text)" stroke-width="6" /><text x="1407" y="40" text-anchor="middle" font-weight="600">67,000</text></g>
<g data-at="every" data-fx="fade"><path d="M161 96H553" stroke="var(--quiet)" stroke-width="3" /><rect x="252" y="74" width="210" height="44" fill="#ffffff" /><text class="ax" x="357" y="109" text-anchor="middle">20,000</text><path d="M581 96H973" stroke="var(--quiet)" stroke-width="3" /><rect x="672" y="74" width="210" height="44" fill="#ffffff" /><text class="ax" x="777" y="109" text-anchor="middle">20,000</text><path d="M1001 96H1393" stroke="var(--quiet)" stroke-width="3" /><rect x="1092" y="74" width="210" height="44" fill="#ffffff" /><text class="ax" x="1197" y="109" text-anchor="middle">20,000</text></g>
[left 50]
note @big Customer 3 was certain to be picked ;; It is bigger than the interval
[right]
note @skip Customers 1 and 5 were skipped ;; No selected dollar landed there
```

Now we pick. You need a random place to start, somewhere in the first 20,000. Let's say it's 7,000. [h1] Dollar number 7,000 belongs to customer 2, so customer 2 is in. [every] Then we go up by 20,000 each time. [h2] 27,000 lands on customer 3. [h3] 47,000 is customer 4. [h4] And 67,000 is customer 6. [big] Look at customer 3. It owes $32,000, and that's more than the interval, so we couldn't have stepped over it. A balance that big always gets picked, wherever you start. [skip] The others need some luck. Customers 1 and 5 didn't get picked, because none of our dollars landed on them.

## Three mistakes (found)

```screen
# Three balances are too high
table Customer | Recorded | Audited | Overstated by
- @f1 3 | $32,000 | $31,000 | @g1 $1,000
- @f2 4 | 10,000 | 9,000 | @g2 1,000
- @f3 38 | 800 | 400 | @g3 400
- (total) @sum | | | $2,400
```

So we send out our 50 confirmations, we look at the invoices, and 47 of the balances are fine. Three are too high. [f1] Customer 3 really owes $31,000, [g1] so that one's off by $1,000. [f2] Customer 4 owes $9,000, [g2] and that's another $1,000. [f3] And farther down the list, customer 38 is on the books for $800, and only owes $400. [g3] [sum] Altogether, that's $2,400. Out of $1,000,000, that sounds like nothing. But what about the 550 customers that we didn't look at?

## Project each one (project)

```screen
# The same $1,000 error can count two ways
svg h=330
<g data-at="big"><text x="0" y="36" font-weight="600">Customer 3: $32,000, bigger than the interval</text><bar x="0" y="58" width="1130" class="gray" /></g>
<g data-at="bigres" data-fx="fade"><text x="1180" y="110">As found: $1,000</text></g>
<g data-at="small"><text x="0" y="214" font-weight="600">Customer 4: $10,000, smaller than the interval</text><bar x="0" y="236" width="353" class="gray" /></g>
<g data-at="stands" data-fx="fade"><bar x="371" y="236" width="335" class="hatch" /><text x="724" y="288" class="ax">Stands for $20,000</text></g>
<text data-at="res" x="1180" y="288">10% of $20,000: $2,000</text>
[left 50]
note @why1 No projection needed ;; Every dollar in it was tested
[right]
note @why2 Project the percentage ;; This is called tainting
```

So we project each mistake, and there are two ways to do it. [big] Customer 3 is bigger than the interval. [why1] Every balance that size gets tested, so there's nobody out there that it's standing in for. [bigres] We found $1,000, and we use $1,000. [small] Customer 4 is different. It's smaller than the interval, [stands] so when we picked it, it stood in for a whole stretch of 20,000 dollars. And it was off by $1,000 out of $10,000, or 10%. So we figure that 10% of the whole stretch is wrong. [res] That's $2,000. [why2] That percentage is called the tainting. It's the same $1,000 mistake, and it counts for twice as much.

## The small one (small)

```screen
# A small balance can project the most
table Customer | Overstated by | Tainting | Projected
- @p1 3 | $1,000 | As found | $1,000
- @p2 4 | 1,000 | 10% | 2,000
- @p3 38 | 400 | @p3a 50% | @p3b! 10,000
- (total) @tot | $2,400 | | [g:$13,000]
```

Let's put them together. [p1] $1,000 for customer 3, [p2] and $2,000 for customer 4. [p3] Now try customer 38. The books said $800, and it should've been $400. What do we project? [pause 1.5] [p3a] Half of it was wrong. So we take half of the interval, [p3b] and that's $10,000, from a $400 mistake. The size of the mistake isn't what matters. It's how wrong the balance was. [tot] So the total is $13,000. That's our best guess of what's wrong in the whole account.

## Add room for bad luck (limit)

```screen
# The sample could be wrong, so add an allowance
table  | How | Amount
- @one Projected misstatement | <The three errors | $13,000
- @two Basic precision | <@twoa 3.00 × $20,000 | @twob 60,000
- @three Incremental allowance | <@threea $10,000 × 0.75, and $2,000 × 0.55 | @threeb 8,600
- (total) @four Upper misstatement limit | | $81,600
```

But a best guess comes from a sample, and a sample can be unlucky. So we add an allowance for that. [one] We start with the $13,000. [two] Then we add basic precision. That's the reliability factor times the interval, [twoa] 3 times $20,000, [twob] so $60,000. You'd add that even if you hadn't found a single mistake. [three] Then there's a little more, because each mistake that we did find makes us less sure. It's called the incremental allowance. Leave out customer 3, since we tested all of it, and take the other two, with the bigger one first. [threea] The multipliers come from the same table. Each one is how much the factor goes up for one more mistake, minus one. [threeb] So we add $8,600. [four] All together, it's $81,600. That's the upper misstatement limit.

## Decide (decide)

```screen
# Compare the limit with what you can tolerate
stack max=100000 Three errors: a limit of $81,600
- @lim green 13000 $13,000 ;; Projected
- 60000 $60,000 ;; Basic precision
- (hatch) 8600 $8,600 ;; Incremental
- (mark) @tol 60000 Tolerable: $60,000
stack max=100000 No errors: a limit of $60,000
- @none 60000 $60,000 ;; Basic precision
- (mark) @none+0.4 60000 
--- @cant
# Over the limit, so we cannot accept the balance
cards
- @fix :search: Investigate ;; Grizzly looks into it, and corrects the balance
- @more :list-plus: Test more ;; We look at more balances
- @adj :pencil: Adjust ;; We propose an adjustment
```

Now we decide. [lim] The limit is $81,600. [tol] We can tolerate $60,000. So it's over. We only found $2,400, and we projected $13,000, and both of those are under $60,000. But it's the limit that you compare. [none] What if we hadn't found any mistakes? Then the limit would be just the basic precision, exactly $60,000, and we could've accepted the balance. We planned for no mistakes, so there wasn't any room for them. [cant] But we found three. So at 95% confidence, we can't say that receivables are fairly stated. What happens now? [fix] Grizzly can look into it, and correct the balance. [more] We can test more. [adj] Or we can propose an adjustment.

## What it cannot see (blind)

```screen
# A dollar that is not recorded has no number
list
- (v) @good Receivables that might not be real ;; Every recorded dollar can be picked
- (v) @large A few large balances ;; They are always tested
- (x) @low Balances that are too low ;; Too few dollars to be picked
- (x) @unrec Payables that were left out ;; No dollars at all
```

There's one more thing to know. We gave a number to every dollar on the books. [good] So this works well when you're worried that something on the books isn't real, or is too high. [large] And it always gets the biggest balances. But what if a balance is too low? [low] It doesn't have many dollars, so it probably won't be picked. [unrec] And if somebody left out a bill, there aren't any dollars to pick. So if you're testing accounts payable for completeness, this is the wrong tool.

## Six steps (recap)

```screen
# From tolerable misstatement to a decision
recap
- @r1 Find the interval | Tolerable misstatement ÷ factor
- @r2 Pick the dollars | Random start, then every interval
- @r3 Test the whole balance | Not just one dollar
- @r4 Project each error | As found, or tainting × interval
- @r5 Add the allowance | Upper misstatement limit
- @r6 Compare | Is the limit above tolerable?
```

[r1] Tolerable misstatement, divided by the reliability factor, gives you the interval. [r2] Start at a random dollar in the first one, and go up by the interval each time. [r3] Test the whole balance behind each dollar. [r4] Project the mistakes. If the balance is at least as big as the interval, use what you found. If it's smaller, use the percentage. [r5] Add the allowance to get the upper limit, [r6] and compare that with what you can tolerate.

## Your turn (question)

Here's one from the book. It has four tests, and it uses the longer name, probability-proportional-to-size sampling. It wants the test where this method fits the least. So for each one, ask what the auditor is worried about, and whether there's a dollar there to pick. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It can only pick a dollar that is on the books
[left 38]
table A dollar | Can be picked?
- @a On the books | Yes
- @b Left out | No
[right]
answers
- @ok Testing the completeness... ;; A missing bill has no dollars
- @x1 Testing the existence... ;; Every recorded dollar has a chance
- @x2 Testing a population... ;; The allowance stays small
- @x3 Testing inventory pricing... ;; The large items are always tested
```

What does this method need? A dollar that it can pick. [a] If it's on the books, it can come up. [b] If somebody left it out, it can't. So look for the test that's worried about something missing. [ok] That's the completeness of accounts payable. A bill that was never recorded has no dollars, and one that was recorded for too little probably won't come up. [x1] The existence of receivables is just the opposite. There, you're worried that something on the books isn't real, and every one of those dollars has a chance. [x2] What if you expect only a few mistakes? That's when this method works best. Every mistake adds to the allowance, so with a lot of them, the limit goes up fast. [x3] And when a few large items make up most of the balance, they get picked without any extra work.

## Where to go next (outro)

So you pick the dollars, you project what you find, and you compare the limit, not the mistakes. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you do all of this yourself. [next] In the next video, we'll estimate a whole account from a sample, in three different ways. [date] See you there.
