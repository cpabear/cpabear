---
number: 6.1
title: Which method? // A map of investments
subtitle: Three questions for any investment
bear: globe
question: MCQ-FAR-00281
links: Investments: the chapter, practice questions, and simulations
---

## The same bond, two right answers (hook)

```screen
# Panda Industries buys a bond
[left 52]
chart h=560 x=0..12 y=60000..100000:20000 $ xt="0 Bought, 12 A year later"
- line dark 0,100000 12,80000 dur=2.6 at=4.4,96500 ;; Fair value
- @fall dot dark 12,80000
[right]
big @q How much of the drop // is in net income?
list plain
- @all All $20,000?
- @none None of it?
- @both **Either one can be right**
```

Panda Industries buys a bond at its face value, $100,000. Over the next year, interest rates go up, and [fall] the bond's value drops to $80,000. [q] So how much of that $20,000 does Panda report as a loss in net income? [all] It could be all of it. [none] It could be none of it. [both] And both of those can be right, for the very same bond. [title] In this video, you'll learn the three questions that pick the method for any investment. Together they make a map, and we'll use it for the next four videos.

## What did Panda buy? (kind)

```screen
# Start with what the company bought
tree
- @buy What did Panda buy?
  - @debt Debt ;; Someone owes Panda money
    - @plan What is the plan for it?
  - @own Equity ;; Panda owns part of a company
    - @say How much influence does it have?
```

[buy] The first question is always the same. What did the company buy? [debt] If it's a government bond, a corporate bond, or commercial paper, it's debt. Panda is a lender, and somebody owes it money. [own] If it's stock, it's equity. Nobody owes Panda anything. It owns a piece of a company. That split matters, because the second question isn't the same for both. [plan] For debt, the question is what Panda plans to do with it. A bond pays back a set amount on a set date. So if Panda is going to wait for that date, the price along the way doesn't matter much. [say] Stock has no date like that. For stock, the question is how much influence Panda has over the company.

## Debt: what is the plan? (debt)

```screen
# Debt: what is the plan?
cards
- @t :repeat: Trading ;; Buy and sell for // short-term profit
- @a :hourglass: Available for sale ;; Hold it, but maybe sell
- @h :lock: Held to maturity ;; Keep it until // it is paid back
note @two Held to maturity takes two things ;; The intent to hold it, and the ability to hold it
--- @same
# One bond, reported three ways
stack @tr max=100 Trading
- @tr gray 80 Fair value, $80,000
- @trn green 20 Net income, $20,000
stack @af max=100 Available for sale
- @af gray 80 Fair value, $80,000
- @afo dark 20 OCI, $20,000
stack @ht max=100 Held to maturity
- @ht gray 100 Amortized cost, $100,000
--- @cause
# Why did the price fall?
buckets
- @cause Interest rates went up ;; Panda still expects every dollar
  - @cause+1.5 Report it as you just saw
- @credit A credit loss ;; Panda expects to collect less
  - @reach In **net income** for all three
```

Take debt first. There are three plans, and Panda has to pick one when it buys the bond. [t] Trading means that it wants a quick profit from the price. [a] Available for sale means that it'll hold the bond, but it may sell. [h] And held to maturity means that it'll keep the bond until it's paid back. [two] That last one is the hardest to earn. Panda has to really intend to hold it, and it has to be able to. If it would sell the bond to raise cash, then it's available for sale. [same] Now go back to the bond that fell to $80,000, and try all three. [tr] As a trading security, it's on the balance sheet at fair value, [trn] and the whole $20,000 loss goes in net income. Panda bought it to profit from the price, so every move in the price counts. [af] Available for sale is at fair value too. [afo] But the loss goes to other comprehensive income, or OCI. It stays out of net income, because Panda might hold the bond until the price comes back. [ht] And held to maturity stays at amortized cost, which is still $100,000. Panda is waiting to be paid in full, so it doesn't record the drop at all. That's how both answers can be right. [cause] One more thing about that drop. It came from interest rates, and Panda still expects to collect every dollar. [credit] A credit loss is different. That's when Panda expects to collect less than it's owed. [reach] A credit loss reaches net income in all three categories, and the next two videos show you how.

## Equity: how much influence? (equity)

```screen
# Equity: how much influence?
timeline 0..100
- @zero 0 0%
- @tw 20 20%
- @fi 50 50%
- @hu 100 100%
- @fv span gray 0..20 Fair value
- @em span green 20..50 Equity method
- @co span dark 50..100 Consolidate
note @noplan The plan does not matter here ;; @never Equity has no available-for-sale or held-to-maturity category.
--- @clue
# The percentage is a clue, not the rule
table Stake | What else is true | Method
- @c1 15% | Board seats, and the company // depends on Panda's technology | @c1m! **Equity method**
- @c2 25% | The company successfully // opposes Panda's influence | @c2m! **Fair value**
note @signs Other signs of influence ;; Setting policy, large transactions, shared managers
```

Now the other side of the map: equity. How much influence does Panda have? The first clue [zero] is how much of the company it owns. Under [tw] 20%, it usually can't tell the company what to do. [fv] So the stock is at fair value, and every change goes in net income. If the stock has no ready market price, there's an alternative, and that's in video 6.4. [em] From 20% [fi] to 50%, we presume that Panda has significant influence. That means a real say, but not control. It uses the equity method, and records its share of what the company earns. [co] Above 50%, [hu] we presume that Panda has control. Then it consolidates, and the two companies report as one. [noplan] Did you notice what's missing? The plan. Panda could promise to keep that stock for ten years, and nothing would change. [never] Stock can't be available for sale, and it can't be held to maturity. The exam likes to offer you both. [clue] Be careful with the percentages, too. They're where you start, but the facts can overrule them. [c1] Say that Panda owns 15%. It also has seats on the board, and the company depends on Panda's technology. [c1m] That's significant influence, so use the equity method, even under 20%. [c2] Now say that Panda owns 25%, but the company has fought off every attempt to influence it. [c2m] The presumption fails, and Panda is back to fair value. [signs] Watch for the other signs of influence, too. Panda might help set the company's policies, do a lot of business with it, or share managers with it.

## The fair value option (option)

```screen
# One election can overrule the map
flow
- @ask Did it elect the fair value option? ;; Generally when it buys | @yes Yes > Fair value, // in net income
- @no (end) Use the map
list
- @one One investment at a time
- @eqm For any debt security, or in place of the equity method
- @back **Cannot be reversed**
```

The third question is quick, but it can overrule the other two. [ask] Did the company elect the fair value option? It can choose to measure an investment at fair value, generally on the day it first records it. [yes] From then on, every change goes in net income, whatever the plan was. [no] Without the election, you use the map as usual. [one] Panda can elect it for one bond, and not for the next one. [eqm] It works for any of the three kinds of debt, and it can take the place of the equity method, though not of consolidation. [back] But there's no way back. Once Panda elects it, that investment stays at fair value. So on the exam, ask this question first. If there's an election, the plan doesn't matter anymore.

## Say the method first (sort)

```screen
# Say the method before I do
table What Panda buys | Method
- @s1 Bonds, to resell within days | @m1! **Trading**
- @s2 Bonds it would sell if it needed cash | @m2! **Available for sale**
- @s3 3% of a listed company, to keep for ten years | @m3! **Fair value, in net income**
- @s4 30% of a supplier | @m4! **Equity method**
- @s5 80% of a competitor | @m5! **Consolidate**
```

Let's practice. I'll name an investment, and you say the method before I do. [s1] Bonds that Panda wants to resell within days. [pause 1.5] [m1] Trading. [s2] Bonds that it would sell if it needed cash. [pause 1.5] [m2] Available for sale. It has no plan to sell yet, but it might. [s3] 3% of a listed company, to keep for ten years. [pause 1.5] [m3] Fair value, in net income. The ten years are there to fool you. [s4] 30% of a supplier. [pause 1.5] [m4] The equity method, unless the facts say that Panda's influence isn't significant. [s5] And 80% of a competitor. [pause 1.5] [m5] Consolidate it.

## The whole map (recap)

```screen
# The whole map
tree
- @top Fair value option elected? ;; Yes: fair value, net income
  - @no No: what did it buy?
    - @d Debt ;; What is the plan?
      - @d1 Trading ;; Fair value, // net income
      - @d2 Available // for sale ;; Fair value, // OCI
      - @d3 Held to // maturity ;; Amortized // cost
    - @e Equity ;; How much influence?
      - @e1 Not // significant ;; Fair value, // net income
      - @e2 Significant ;; Equity // method
      - @e3 Control ;; Consolidate
```

Here's the whole map, from the top. [top] Did the company elect the fair value option? If it did, you're done: fair value, through net income. [no] If it didn't, ask what it bought. [d] For debt, ask about the plan. [d1] Trading is at fair value, through net income. [d2] Available for sale is at fair value, through OCI. [d3] And held to maturity is at amortized cost. [e] For equity, ask about influence. [e1] If it isn't significant, use fair value, through net income. [e2] If it is, use the equity method. [e3] And if there's control, consolidate.

## Your turn (question)

Now you try one from the book. Bear Co. has four investments, and only one of them can be reported at amortized cost. The question takes care of the fair value option for you, so use the rest of the map. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Put each one on the map
table Investment | What is it? | The plan | Method
- @a1 Treasury notes | Debt | @a2 Hold to maturity | @a3 **Amortized cost**
- @b1 Listed stock | Equity | @b2 Doesn't matter | @b3 Fair value
- @c1 Corporate bonds | Debt | @c2 May sell for cash | @c3 Fair value
- @d1 Municipal bonds | Debt | @d2 Short-term profit | @d3 Fair value
--- @ans
# Bear: the Treasury notes
answers
- @ok Treasury notes... ;; It has the intent and the ability
- @x1 Listed common stock... ;; Stock is never held to maturity
- @x2 Corporate bonds... ;; Available for sale
- @x3 Municipal bonds... ;; Trading
```

There's only one spot on the map with amortized cost, and that's held to maturity. So take the four investments, one at a time. [a1] Treasury notes are debt. [a2] Bear intends to hold them until they mature, and it's able to. [a3] That's both halves of held to maturity, so they're at amortized cost. [b1] The common stock is equity, [b2] so the plan doesn't matter. [b3] It's at fair value, in net income. [c1] The corporate bonds are debt, [c2] but Bear would sell them if it needed the cash. [c3] So they're at fair value. [d1] And the municipal bonds are debt, too, [d2] but Bear wants a quick profit. [d3] Fair value again. [ans] [ok] So the answer is the Treasury notes. Now the wrong answers. [x1] Ten years sounds like a long time to hold a stock, but stock has no maturity date. So it can't be held to maturity. [x2] The corporate bonds are available for sale, because Bear might need to sell them. [x3] And the municipal bonds are trading securities. Did you notice that three of the four were debt? What it is only gets you halfway. Then you need the plan.

## Where to go next (outro)

That's the map. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll take the first two stops on it, trading and available for sale, with the entries for each. [date] See you there.
