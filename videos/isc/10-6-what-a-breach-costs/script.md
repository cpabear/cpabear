---
number: 10.6
title: What a breach costs, // and who pays
subtitle: A price before it happens, and the bills after
bear: piggy
question: MCQ-ISC-01102
---

## Paying for nothing to happen (hook)

```screen
# What does Bear get for the money?
[left 52]
image @img budget-meeting 4:3 ;; The end of a long budget meeting. One person stands by an empty chart, and another, with a calculator, sits with folded arms
[right]
note @h1 What security wants ;; $50,000 a year
note @h2 What happens if it works ;; Nothing
```

It's budget day at Bear Co. Marketing wants money, and it can show you a chart. The warehouse wants a new roof, and you can go and look at the old one. [img] Then the head of security stands up. [h1] She wants $50,000 a year. [h2] And if it works, nothing happens. So the CFO asks, how do I know that it's worth $50,000? That's a fair question, and there's a way to answer it. [title] In this video, we'll put a price on a breach before it happens. Then we'll look at one that did happen, and at a bill that the insurance company sent back.

## More than the cleanup (costs)

```screen
# The bill you forget is the biggest one
stack max=11.5 200,000 customers' payment records, in millions
- @c1 gray 3.5 $3.5 ;; Cleaning up
- @c3 dark 3 $3.0 ;; Penalty
- @c4 green 5 $5.0 and up ;; Customers who left
```

So what does a breach cost? Here's a company that lost the payment records of 200,000 customers. It had to write to all of them, and pay for somebody to watch their credit. That's $2 million. It had to find out what happened, and that's another million and a half. [c1] So $3.5 million, only to clean up. [c3] Then a regulator fined it $3 million. You could've guessed all of that. [c4] But over the next two years, people went somewhere else, and that cost more than $5 million. Nobody sends you a bill for that one. And there's more that's hard to see. Your systems are down, your people aren't doing their own jobs, and your insurance costs more next year.

## A price for each year (year)

```screen
# Turn one big loss into a cost for each year
note @y1 One breach: single loss expectancy, or SLE ;; @y2 $4,000,000 × 50% = **$2,000,000**
note @y4 One year: annualized loss expectancy, or ALE ;; @y5 $2,000,000 × 0.1 = ==@y6 $200,000==
text @y7 It's an estimate, in the same units as the $50,000
```

Now put a price on it before it happens. A breach is big, and it's rare. So do what you'd do with a roof. If a roof costs $20,000, and it lasts 20 years, it's costing you $1,000 a year, even in a year when it doesn't leak. [y1] Bear says that its customer database is worth $4 million. [y2] It thinks that a breach would cost half of that. So one breach costs $2 million. That's called the single loss expectancy. [y4] And how often? Bear thinks once in 10 years, [y5] so that's a tenth of a breach each year. [y6] That comes to $200,000 a year, and it's called the annualized loss expectancy. No year will ever cost exactly that. It's an estimate, and the parts of it are guesses. [y7] But now it's in the same units as the $50,000.

## Is it worth it? (worth)

```screen
# The control costs $50,000, and saves $120,000
stack max=200 Now: a loss of $200,000 a year
- @b1 gray 200 $200,000
stack max=200 With the control
- @b2 gray 80 $80,000 ;; Loss that's left
- @b3 dark 50 $50,000 ;; The control
- @b4 green 70 $70,000 ;; What Bear gains
```

[b1] So without the control, it's $200,000 a year. What does the head of security want to buy? She wants to encrypt the database, and she wants a tool that watches what leaves the laptops. She thinks that a breach would then come once in 25 years, and not once in 10. [b2] That takes the loss down to $80,000 a year. [b3] The control costs $50,000. [b4] And what's left is $70,000 a year that Bear is better off. That's her answer to the CFO. It isn't, trust me. It's, spend 50, and save 120.

## The better tool (better)

```screen
# A salesperson has a better one
[left 58]
list plain
- @t1 It costs $150,000 a year
- @t2 A breach once in 50 years
- @t3 One breach still costs $2,000,000
[right]
countdown Should Bear buy it?
--- @done
# Better is not the same as worth it
table A year | Her plan | The better tool
- @a1 Loss now | $200,000 | $200,000
- @a2 Loss that's left | (80,000) | @a2b (40,000)
- @a3 Cost of the control | (50,000) | @a3b (150,000)
- (total) @a4 What Bear gains | $70,000 | @a4b $10,000
```

Now a salesperson calls. He's got a better tool. [t1] It's $150,000 a year, [t2] and with that one, a breach comes only once in 50 years. [t3] One breach still costs $2 million. Should Bear buy it? [stop] Stop the video, and work it out. [pause 8] [done] [a1] You start from the same $200,000. [a2] Once in 50 years is 0.02 a year, [a2b] so the loss that's left is $40,000. That's half of hers. [a3] But look at what it costs. [a3b] $150,000. [a4] Her plan's worth $70,000 a year, [a4b] and his is worth 10. It is a better tool. It just isn't a better deal.

## What to do with the rest (rest)

```screen
# COSO has five answers to a risk
table The answer | <At Bear
- @r1 Reduce | <Encrypt it, so a breach is less likely
- @r2 Share | <Buy insurance for part of the cost
- @r3 Accept | <Live with what's left
- @r4 Avoid | <Stop keeping the data
- @r5 Pursue | <Take on more, to grow
```

Bear's still got a risk of $80,000 a year. What can it do with that? COSO has five answers. [r1] It's already reduced the risk. [r2] It can share it, and that's what insurance is. Some companies call that transferring it. [r3] It can accept what's left, if that's no more than the board is willing to live with. [r4] It could avoid it, and stop keeping the data at all. [r5] And sometimes a company goes the other way, and takes on more risk on purpose. Say that it starts an app, because the sales are worth it. That's called pursuing it.

## Who wants the money? (party)

```screen
# Ask who is making the demand
svg h=330
<g data-at="p1" data-fx="fade"><icon name="receipt-text" x="300" y="0" size="84" /><text x="300" y="140" text-anchor="middle" font-weight="500">Polar's own bills</text><text x="300" y="190" text-anchor="middle" class="ax">It has to clean up</text></g>
<g data-at="p2" data-fx="fade"><icon name="building-2" x="840" y="0" size="84" /><text x="840" y="140" text-anchor="middle" font-weight="500">Polar</text></g>
<g data-at="p3" data-fx="fade"><icon name="scale" x="1380" y="0" size="84" /><text x="1380" y="140" text-anchor="middle" font-weight="500">Somebody else's claim</text><text x="1380" y="190" text-anchor="middle" class="ax">They say it owes them</text></g>
<path data-at="p1" data-fx="fade" d="M560 42h140m-22 -20l22 20l-22 20" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path data-at="p3" data-fx="fade" d="M1120 42h-140m22 -20l-22 20l22 20" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g data-at="q1" data-fx="fade"><text x="300" y="290" text-anchor="middle" style="fill:var(--green-text)">First-party cover</text></g>
<g data-at="q3" data-fx="fade"><text x="1380" y="290" text-anchor="middle" style="fill:var(--green-text)">Third-party cover</text></g>
```

So say you've shared it. Now meet Polar, which bought a cyber policy with a limit of $5 million. One Monday, there's ransomware on its accounting systems, and the bills come in. There are two kinds. [p2] [p1] Some are Polar's own. It pays somebody to find out what happened, and it loses money while it's closed. [q1] That's first-party cover. [p3] And some come from outside. Customers sue, or a regulator opens a case. [q3] That's third-party cover. Don't ask who it helps. Ask who's making the demand.

## The bill that came back (claim)

```screen
# Polar claimed $1,600,000, and was paid $1,200,000
stack max=1600 What the attack cost Polar
- @m1 gray 400 $400,000 ;; Investigation, letters
- @m2 gray 800 $800,000 ;; Business lost
- @m4 (hatch) 400 $400,000 ;; Restoring the data
note @m5 Why wasn't it paid? ;; @m6 The policy said, ==keep offline backups==
```

Here's what Polar sent to its insurer. [m1] $250,000 for the investigation, and $150,000 for the letters to customers. [m2] And $800,000 for the business that it lost. The insurer paid all three. [m4] Then there's what it cost to get the data back. Say that's another $400,000. [m5] The insurer sent that one back. Why? [pause 1.5] [m6] Because the policy said that Polar had to keep offline backups, and Polar hadn't. So it paid for a policy, and it didn't do its half. If you're checking a company that has one of these, read it like a list of controls. Does it ask for backups? Go and see them. Does it want to be told right away? See if that's in the response plan. And remember that insurance shares the bill, and not the blame. It's still Polar that has to answer to its customers.

## Before and after (recap)

```screen
# A price first, and then the policy
recap
- @s1 One breach | What it's worth, times the share you'd lose
- @s2 One year | One breach, times how often
- @s3 A control | Worth it if it saves more than it costs
- @s4 First-party | Your own bills
- @s5 Third-party | Somebody else's claim on you
```

So let's put that together. [s1] For one breach, take what the thing is worth, and the share that you'd lose. [s2] For one year, multiply that by how often it happens. [s3] A control's worth it if it takes more off that number than it costs. [s4] Then in the policy, first-party is your own bills, [s5] and third-party is what somebody else wants from you.

## One from the book (question)

Here's one from the practice set. Kodiak lost the records of 8,000 customers, and it's got four bills. For each one, ask who's making the demand. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three are Kodiak's own, and one is a claim
[left 34]
note @w1 Kodiak decided to pay it ;; First-party
note @w2 Somebody came after Kodiak ;; ==@w3 Third-party==
[right]
answers
- @x1 Credit monitoring that Kodiak offers to the affected customers ;; It helps them, but they didn't demand it
- @x2 Outside counsel's advice on which notice laws apply ;; Kodiak asked for the advice
- @x3 Fees of the forensic firm that investigates the attack ;; Kodiak hired the firm
- @ok Legal costs of defending a state regulator's investigation
```

[w1] Three of these are things that Kodiak decided to pay for, [w2] and one is somebody coming after it. [x1] Credit monitoring is the one that gets people. It's for the customers, so it sounds like theirs. But they didn't demand it. Kodiak offered it. [x2] The lawyers are giving Kodiak advice, because it asked, [x3] and Kodiak hired the firm that's looking into it. [ok] Then there's the regulator. It opened a case against Kodiak, and Kodiak has to defend itself. [w3] That's a claim from outside, so it's third-party.

## Where to go next (outro)

So the next time somebody asks for money so that nothing happens, ask what the nothing is worth. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, it's 10 o'clock on a Monday morning, and a hospital finds out that it's been robbed. From that minute, three clocks start, and they don't run out on the same day. [date] See you there.
