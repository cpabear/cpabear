---
number: 5.2
title: Inherent risk: // place it on the spectrum
subtitle: How easily could this number be wrong?
bear: painting
question: MCQ-AUD-00247
---

## The big one or the small one? (hook)

```screen
# Which number would you worry about more?
[left 46]
image shop 4:3 ;; A mechanic in an electric bike shop holds a new battery up to the light, with rows of shiny bikes behind them
[right]
stack @pay max=14 Payroll
- @pay 14 $14 million
stack @war max=14 Battery warranty
- @war 2 $2 million
text @q Worry about the ==@q small one==
```

Koala Inc. sells electric bikes. [pay] It paid its people $14 million this year. [war] And it expects to spend $2 million fixing batteries, under a warranty that it's never offered before. You're the auditor. Which one would you worry about more? Most people go for the big one. [q] But payroll is one of the safest numbers in the whole company, and the little one should keep you up at night. [title] In this video, we'll take five of Koala's accounts, and place each one on a scale from low to high. Then you'll see what happens to the ones at the top.

## Before any controls (before)

```screen
# Inherent risk is judged before any controls
svg h=206
<bar x="0" y="84" width="1680" height="56" class="gray" />
<text class="ax" x="0" y="190">Lower</text><text class="ax" x="1680" y="190" text-anchor="end">Higher</text>
[left 50]
note @like How likely is a mistake?
[right]
note @size How big could it be?
[full]
text @no "Three of us check that number" does not count here
```

So what's inherent risk? It's how easily a number could be wrong, before you think about any controls. The standard calls this scale a spectrum, from lower to higher. To place something on it, you ask two questions together. [like] How likely is a mistake here? [size] And if there is one, how big could it be? Notice what I'm not asking. [no] Suppose Koala's CFO tells you that three people check the warranty number every month. That's great, and it matters later, when you assess control risk. But it doesn't move the number on this scale. Inherent risk is assessed by itself.

## Five things that make a number harder (factors)

```screen
# Five things make a number easier to get wrong
table The factor | Ask | Such as
- @f1 Complexity | Is it hard to work out? | Derivatives
- @f2 Subjectivity | Does it take judgment? | Fair values
- @f3 Change | Is something new? | A new system
- @f4 Uncertainty | Can anyone know it yet? | A lawsuit
- @f5 Bias or fraud | Does somebody gain? | A bonus target
```

And how do you judge whether a mistake is likely? There are five things to look for. These are the inherent risk factors. [f1] Complexity. Is the number hard to work out, like the value of a derivative? [f2] Subjectivity. Does somebody have to use judgment, like picking a fair value? [f3] Change. Is something new this year, like a system, an accounting standard, or a company that they bought? [f4] Uncertainty. Is it something that nobody can know yet, like how a lawsuit will come out? [f5] And the last one is bias or fraud. Does somebody gain if the number's wrong? That could be a bonus that depends on it, or something that's easy to steal.

## Two easy ones (low)

```screen
# Payroll is big, and it is still low
svg h=206
<bar x="0" y="84" width="1680" height="56" class="gray" />
<text class="ax" x="0" y="190">Lower</text><text class="ax" x="1680" y="190" text-anchor="end">Higher</text>
<g data-at="ins" data-fx="fade" data-hide="1"><path d="M90 64V146" stroke="var(--text)" stroke-width="6" /><text x="90" y="42" text-anchor="middle" font-weight="500">Insurance</text></g>
<g data-at="pay" data-fx="fade" data-hide="1"><path d="M330 64V146" stroke="var(--text)" stroke-width="6" /><text x="330" y="42" text-anchor="middle" font-weight="500">Payroll</text></g>
table Koala's account | Amount | What we found
- @i Insurance paid ahead | $1.2 million | <One policy, one bill
- @p Payroll | $14 million | <Same people, same pay, every month
```

Let's place them. [i] Koala paid $1.2 million for insurance that covers next year. There's one policy and one bill. Nothing's complex, nothing's new, and nobody has to guess. [ins] That goes near the lower end. [p] Now the $14 million of payroll. It's the same people, with the same pay, every month. There's nothing to judge, and nothing changed. [pay] So it goes down here, too. It's a lot of money, but size by itself doesn't make a number risky. A mistake here isn't very likely, and if there is one, it's probably one paycheck, and not $14 million.

## One in the middle (mid)

```screen
# Batteries are easy to count, and easy to steal
svg h=206
<bar x="0" y="84" width="1680" height="56" class="gray" />
<text class="ax" x="0" y="190">Lower</text><text class="ax" x="1680" y="190" text-anchor="end">Higher</text>
<g><path d="M90 64V146" stroke="var(--text)" stroke-width="6" /><text x="90" y="42" text-anchor="middle" font-weight="500">Insurance</text></g>
<g><path d="M330 64V146" stroke="var(--text)" stroke-width="6" /><text x="330" y="42" text-anchor="middle" font-weight="500">Payroll</text></g>
<g data-at="bat" data-fx="fade" data-hide="1"><path d="M800 64V146" stroke="var(--text)" stroke-width="6" /><text x="800" y="42" text-anchor="middle" font-weight="500">Batteries</text></g>
[left 50]
table tight Batteries in the stores |
- @n In stock | 3,000
- @v Each one costs | $800
- @t On the books | $2.4 million
[right]
note @fac Is there a gain in it? ;; Small, valuable, and easy to sell
```

Next, the spare batteries in Koala's stores. [n] It has 3,000 of them, [v] and each one costs $800, [t] so that's $2.4 million on the books. Are they hard to count? No. Hard to price? No. [fac] But a battery fits in a backpack, and you could sell it by tonight. That's the last factor. If batteries are walking out the door, they're on the books, and they're not on the shelf. [bat] So we'd put this one around the middle. You might put it a little higher, and that's fine. It's a judgment. What matters is that you can say why.

## Unlikely, but huge (huge)

```screen
# One sale can be unlikely to be wrong, and still be high
svg h=206
<bar x="0" y="84" width="1680" height="56" class="gray" />
<text class="ax" x="0" y="190">Lower</text><text class="ax" x="1680" y="190" text-anchor="end">Higher</text>
<g><path d="M90 64V146" stroke="var(--text)" stroke-width="6" /><text x="90" y="42" text-anchor="middle" font-weight="500">Insurance</text></g>
<g><path d="M330 64V146" stroke="var(--text)" stroke-width="6" /><text x="330" y="42" text-anchor="middle" font-weight="500">Payroll</text></g>
<g><path d="M800 64V146" stroke="var(--text)" stroke-width="6" /><text x="800" y="42" text-anchor="middle" font-weight="500">Batteries</text></g>
<g data-at="city" data-fx="fade" data-hide="1"><path d="M1372 64V146" stroke="var(--text)" stroke-width="6" /><text x="1372" y="42" text-anchor="middle" font-weight="500">City sale</text></g>
[left 50]
table tight The city sale |
- @s Amount | $6 million
- @d Signed | December 30
- @m Materiality | $1 million
[right]
note @q1 How likely? ;; Not very
note @q2 How big? ;; 6 times materiality
```

Here's one that people get wrong. [d] On December 30, Koala signed a contract to sell bikes to a city, [s] for $6 million. The worry is that it went into the wrong year. [q1] Is that likely? Not very. The terms are standard, and Koala has done this before. So does it go in the middle? [pause 1.5] Look at the other question. [m] Materiality is $1 million. [q2] If this one's wrong, it's wrong by 6 times that. [city] So it can go up here, near the upper end. It doesn't have to be both likely and large. If a mistake is fairly unlikely, but it would be enormous, that can be enough.

## The little one (war)

```screen
# The $2 million estimate goes at the top
svg h=150
<bar x="0" y="84" width="1680" height="56" class="gray" />
<g><path d="M90 64V146" stroke="var(--text)" stroke-width="6" /><text x="90" y="42" text-anchor="middle" font-weight="500">Insurance</text></g>
<g><path d="M330 64V146" stroke="var(--text)" stroke-width="6" /><text x="330" y="42" text-anchor="middle" font-weight="500">Payroll</text></g>
<g><path d="M800 64V146" stroke="var(--text)" stroke-width="6" /><text x="800" y="42" text-anchor="middle" font-weight="500">Batteries</text></g>
<g><path d="M1372 64V146" stroke="var(--text)" stroke-width="6" /><text x="1372" y="42" text-anchor="middle" font-weight="500">City sale</text></g>
<g data-at="top" data-fx="fade" data-hide="1"><path d="M1592 64V146" stroke="var(--text)" stroke-width="6" /><text x="1592" y="42" text-anchor="middle" font-weight="500">Warranty</text></g>
table tight What we found | The factor
- @w1 The battery is new | Change
- @w2 Out for 4 months, covered for 5 years | Uncertainty
- @w3 The engineers have to guess | Subjectivity
- @w4 Bonuses depend on profit | Bias
```

And now the warranty. [w1] The battery is new, and so is the warranty. That's change. [w2] Koala has been selling it for four months, and it's promised to fix it for five years. Nobody knows how many will fail. That's uncertainty. [w3] So Koala's engineers have to guess, and that's subjectivity. [w4] And the managers get a bonus that depends on profit, so a low guess is good for them. That's bias. We've got four factors, and they're all pointing the same way. [top] So the little $2 million goes above everything else.

## What makes a risk significant (sig)

```screen
# Close to the upper end means significant
svg h=206
<bar x="0" y="84" width="1284" height="56" class="gray" />
<g data-at="zone" data-fx="fade"><bar x="1302" y="84" width="378" height="56" class="green" /></g>
<text class="ax" x="0" y="190">Lower</text><text class="ax" x="1680" y="190" text-anchor="end">Higher</text>
<g><path d="M90 64V146" stroke="var(--text)" stroke-width="6" /><text x="90" y="42" text-anchor="middle" font-weight="500">Insurance</text></g>
<g><path d="M330 64V146" stroke="var(--text)" stroke-width="6" /><text x="330" y="42" text-anchor="middle" font-weight="500">Payroll</text></g>
<g><path d="M800 64V146" stroke="var(--text)" stroke-width="6" /><text x="800" y="42" text-anchor="middle" font-weight="500">Batteries</text></g>
<g><path d="M1372 64V146" stroke="var(--text)" stroke-width="6" /><text x="1372" y="42" text-anchor="middle" font-weight="500">City sale</text></g>
<g><path d="M1592 64V146" stroke="var(--text)" stroke-width="6" /><text x="1592" y="42" text-anchor="middle" font-weight="500">Warranty</text></g>
cap @rule And some are significant wherever you would put them
list tight
- @r1 Fraud risks, such as management override
- @r2 Fraud risk in revenue recognition, unless it does not apply
- @r3 Big related party deals outside normal business
```

So why bother placing them? Because of what happens at this end. [zone] When inherent risk is close to the upper end, it's called a significant risk. For Koala, that's the city sale and the warranty. [rule] But there's a second way in, and the exam loves this one. Some risks are significant because a standard says so, and it doesn't matter where you'd put them. [r1] Every fraud risk is one, and that always includes the risk that management overrides the controls. If you think that somebody could steal enough batteries to matter, that's one, too, right there in the middle. [r2] So is the fraud risk that you presume in revenue, unless you conclude that it doesn't apply, and you write down why. [r3] And so are significant deals with related parties, when they're outside the normal course of business.

## More work at the top (work)

```screen
# A significant risk gets more work
table  | Nonissuer | Issuer
- @c1 Its controls | <Well designed, in place? | <Well designed, in place?
- @c2 Your procedures | <Aimed at that risk | <Aimed at that risk
- @c3 Tests of details | <If only substantive | <@always ==@always Always==
- @c4 Controls you rely on | <Test them this year | <Test them this year
```

What do you have to do with a significant risk? [c1] First, look at the controls over it, even if you don't plan to rely on them. Are they designed well, and are they really in place? [c2] Then your procedures have to be aimed at that one risk. A general test of the account isn't enough. [c3] And you need tests of details, where you look at the items themselves. Under AICPA standards, for a company like Koala that isn't public, that's when you're doing only substantive work. [always] For a public company, the PCAOB wants them every time, even if you also test the controls. [c4] And if you do rely on a control over this risk, you test it this year. Last year's test doesn't count.

## Stand back (stand)

```screen
# Then look at what you left off
[left 56]
doc Material, but not significant ;; Koala Inc., planning file
- @l1 Payroll | $14.0 million
- @l2 Insurance | $1.2 million
- (hl@new) @l3 Customer deposits | $1.3 million
[right]
note @ask Is that still right? ;; @new Deposits moved to a new system in October
note @any If it is significant ;; @every Some substantive work, always
```

There's one last step, and it's easy to forget. You've decided which accounts are significant. That's a lower bar than a significant risk. It only takes a reasonable chance of a material mistake. Now stand back, and look at the big ones that you left off. Take each one, and ask again. [ask] Are we still sure? [l1] Payroll. Yes. [l2] Insurance. Yes. [l3] Customer deposits, $1.3 million. Hold on. [new] Koala moved those to a new system in October. That's change, and we walked right past it. So we take another look. [any] And if we do call it significant, we can't lean on the controls alone. [every] Every significant class of transactions, balance, and disclosure gets some substantive procedures, however good the controls are.

## Before you answer (recap)

```screen
# From an account to a place on the scale
recap
- @r1 Before any controls | Ignore them for now
- @r2 How likely, and how big? | Either can move it up
- @r3 Five factors | Each one can push it up
- @r4 Close to the upper end | A significant risk
- @r5 Fraud and override | Significant wherever they fall
```

So here's the whole thing. [r1] Judge it before any controls. [r2] Ask how likely a mistake is and how big it could be, and remember that a very big one can be enough. [r3] Look for the five factors. [r4] If it's close to the upper end, it's a significant risk. [r5] And fraud risks are significant wherever you'd put them.

## Your turn (question)

Here's one from the book. You'll see four risks at Bear Co., and one of them is significant no matter where it falls on the scale. So don't look for the biggest number. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One of them is significant by rule
[left 38]
note @a Close to the upper end? ;; Nothing here says so
note @b A standard says so? ;; @b1 One of them
[right]
answers
- @x1 The valuation of a large but routine... ;; Size is not enough
- @x2 Payroll accuracy, where an outside... ;; Routine, and high volume
- @ok The risk that management will override controls
- @x3 Depreciation of standard equipment... ;; A simple calculation
```

There are two ways to be significant. [a] One is to be close to the upper end, and nothing here says that any of them is. [b] The other is that a standard says so. [b1] And that's true of just one of these. [ok] The risk that management will override the controls is a fraud risk, it's there in every company, and it's always significant. [x1] The accounts payable balance is large, but it's routine. That's Koala's payroll all over again. [x2] Bear's payroll goes through an outside service, but it's still routine. [x3] And straight-line depreciation on ordinary equipment is about as simple as accounting gets.

## Where to go next (outro)

So don't start with the biggest number. Start with the one that somebody had to guess. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] Now you know where the risks are. In the next video, we'll decide what to do about them, and we'll meet an auditor who did twice the work, and learned nothing. [date] See you there.
