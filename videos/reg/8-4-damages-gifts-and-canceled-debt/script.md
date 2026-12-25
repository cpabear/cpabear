---
number: 8.4
title: In or out: damages, gifts, // and canceled debt
subtitle: Money that isn't pay, and which of it is taxed
bear: birthday-cake
---

## A check for $250,000 (hook)

```screen
[left 46]
image courier 4:3 ;; A bear with a cast on one leg, sitting on the front steps with a check in one paw, and a bent bicycle leaning on the wall
[right]
# Does Nora owe tax on this?
doc Settlement ;; Paid to Nora
- @a For her injuries | 180,000
- @b To punish the van company | 70,000
- (total) @c Total | 250,000
```

Nora delivers packages by bicycle. Last year, a van ran a red light and broke her leg. She sued the company, and in 2026, it settled. The check is for $250,000. [a] $180,000 is for her injuries. [b] The other $70,000 is punitive damages. That means it's there to punish the company, because it knew that the van had bad brakes. [c] So does she owe tax on any of it? [title] By the end of this video, you'll be able to take money like this, one part at a time, and say if it's in, or out.

## What counts as income (glass)

```screen
# The Supreme Court took this up in 1955
stack @paid max=800000 Glenshaw Glass was paid about $800,000
- @paid gray 475470 $475,470 ;; Everything else
- @pun green 324530 $324,530 ;; Punitive, left off its return
list tight
- @t1 Is the company richer?
- @t2 Has that really happened?
- @t3 Can it use the money as it likes?
text @yes If the answer is yes, ==@yes it is income==
```

Start with a real case. In the 1940s, a company called Glenshaw Glass sued a firm that made glass machinery, for fraud, and for breaking the antitrust laws. [paid] They settled for about $800,000. [pun] Glenshaw left about $325,000 of that off its tax return. That part was punitive damages, and Glenshaw said that a windfall like that isn't income. In 1955, the case got to the Supreme Court. And the Court asked three things, more or less. [t1] Is the company richer? [t2] Has that really happened? [t3] And can it use the money however it likes? [yes] It was yes each time, so it was income. It doesn't have to be pay, and it doesn't have to be profit. So if something makes you richer, it's taxed, unless you can point to a rule that lets it out.

## Split the check (split)

```screen
# Ask what each part of the check is for
stack @all max=250000 Nora's $250,000
- @inj gray 180000 $180,000 ;; For her injuries: out
- @pun green 70000 $70,000 ;; To punish: in
table @c If she sued over something else | Taxed?
- @c Emotional distress, with no injury | @c1 Yes
- @d Back pay, or lost profits | @d1 Yes
```

So is there a rule for Nora? There's one for part of it. [all] [inj] Money for a physical injury isn't taxed. It makes up for what the injury cost her, whether that's her health, or her pay. So the $180,000 is out. [pun] The punitive part doesn't make up for anything. It's there to punish somebody else. So it's always taxed, even when the case is about an injury. Now change the case. [c] Say her old boss had harassed her, and she got money for the distress. That's real, but nobody hurt her body. [c1] So it's taxed. [d] [d1] And if nobody's hurt, and a lawsuit gets you your back pay, or your lost profits, that's taxed, because the pay would've been, too. So don't ask what kind of lawsuit it is. Ask what each part of the money is for.

## The rest of her year (gifts)

```screen
# A gift is out, but not from an employer
buckets
- @out Out
  - @o1 $20,000 from her grandmother
  - @o2 $100,000 from her father's life insurance
  - @o3 A holiday ham from work
- @in In
  - @i1 $400 of interest on the $20,000
  - @i2 A $100 gift card from work
  - @i3 A bicycle she won, worth $1,500
```

And people were kind to Nora that year. [out] [o1] Her grandmother gave her $20,000. A gift is out, and so is an inheritance. [in] [i1] But she put it in the bank, and it earned $400. The gift is out, and what it earns is in. [o2] Her father had died, and his life insurance paid her $100,000. That's out, too. If they'd paid it to her over a few years, with interest, she'd owe tax on the interest. [i2] At work, she got a gift card for $100. It came with a bow on it, but a gift from your employer is pay. Cash, and cards that work like cash, are always in. [o3] The ham was out, because it's small, and it's not worth keeping track of. [i3] And she won a new bicycle in a contest. A prize is in, at what it's worth, so that's $1,500.

## A debt that goes away (debt)

```screen
# When a debt goes away, she is richer
stack @o max=12000 Nora's card balance: $12,000
- @p gray 7000 $7,000 ;; She pays
- @g green 5000 $5,000 ;; Canceled: in
note @why She got $12,000 of things, and paid $7,000 ;; The other $5,000 is **income**, though no cash came in
```

Here's one that surprises people. [o] While Nora was off work, she ran up $12,000 on her credit card. [p] The bank agreed to take $7,000, [g] and to forget the other $5,000. She didn't get any money. So how can that be income? [why] Well, she bought $12,000 of things, and she only paid for $7,000 of them. She's $5,000 richer. So a canceled debt is in, unless there's a rule that lets it out. And there are a few.

## Which debts are out (rules)

```screen
# Some canceled debts are out
table tight The canceled debt | Out?
- @a Canceled in bankruptcy | @a1 All of it
- @b She owes more than she owns | @b1 Up to that difference
- @c Student loan, after death or total disability | @c1 Yes
- @d Student loan, for most other reasons | @d1 Not after 2025
- @e A home mortgage | @e1 Only if arranged before 2026
text @cost The first two are not free: she gives up past losses, or ==@cut basis==
```

[a] The first is bankruptcy. If a bankruptcy court wipes out the debt, [a1] none of it is income. [b] The second is when she's insolvent, which means that she owes more than she owns. [b1] Then it's out, but only up to the difference. [c] A student loan is out if it's canceled because the person died, or became totally and permanently disabled. [c1] That one's permanent. [d] [d1] But the wider break, for most other student loans, ended after 2025. [e] And so did the one for the mortgage on your own home, [e1] unless it was all agreed in writing before 2026. Those two dates are new, so expect to see them. [cost] And the first two aren't completely free. If she's bankrupt, or insolvent, she has to give something up, like some of her past losses, [cut] or the basis of what she owns.

## Work out Theo's (try)

```screen
# How much of Theo's debt is income?
[left 62]
table tight
- @a Loan canceled by the bank | $30,000
- @b Everything he owns, just before | $200,000
- @c Everything he owes, just before | $218,000
- @d Is he in bankruptcy? | No
[right]
countdown
--- @done
# Theo has $12,000 of income
eq @w1 $218,000 owed | @w2 - $200,000 owned | @w3 **= $18,000**
stack @w4 max=30000 Canceled: $30,000
- @w5 gray 18000 $18,000 ;; Out
- @w6 green 12000 $12,000 ;; In
note @why After $18,000, he is back to zero ;; From there on, he is getting richer
```

Your turn. Nora's friend Theo had a bakery, and it's in trouble. [a] His bank cancels a loan of $30,000. [b] Just before that, everything he owns is worth $200,000, [c] and he owes $218,000, with this loan in it. [d] He isn't in bankruptcy. How much of it is income? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] Take what he owes, [w2] less what he owns. [w3] He's $18,000 under water. [w4] So out of the $30,000, [w5] $18,000 is out, [w6] and $12,000 is in. [why] Think about why. The first $18,000 only gets him back to zero. After that, he owns more than he owes, so he's better off. And if this were a bankruptcy, all $30,000 would be out.

## Nora's return (form)

```screen
# $77,000 of it lands on her return
[left 54]
doc What is in ;; Nora, 2026
- @a Punitive damages | 70,000
- @b Interest on the gift | 400
- @c Gift card | 100
- @d Bicycle | 1,500
- @e Canceled card balance | 5,000
- (total) (hl@f+0.5) @f Income | 77,000
[right]
cap @no What is out
table @no
- @n1 Injury | $180,000
- @n2 Gift | 20,000
- @n3 Insurance | 100,000
```

So here's Nora's year. [a] $70,000 of punitive damages. [b] $400 of interest. [c] $100 for the gift card, [d] $1,500 for the bicycle, [e] and $5,000 for the debt. [f] That's $77,000 on her return, on top of her pay. [no] And look at what stays off it. [n1] [n2] [n3] $300,000, because each of those has a rule of its own.

## In, unless (recap)

```screen
# It is in, unless a rule lets it out
recap
- @r1 Money for a physical injury | @r1b Out
- @r2 Punitive damages | @r2b In, always
- @r3 A gift, or life insurance | @r3b Out, but what it earns is in
- @r4 A "gift" from an employer | @r4b In, if it is cash or a gift card
- @r5 A canceled debt | @r5b In, unless bankrupt or insolvent
```

So here's how to sort it. Money is in, unless a rule lets it out. [r1] If it's for a physical injury, [r1b] it's out. [r2] Punitive damages [r2b] are always in. [r3] A gift is out, and so is life insurance, [r3b] but what they earn is in. [r4] If the gift's from an employer, [r4b] cash and gift cards are in. [r5] And a canceled debt is in, [r5b] unless there's bankruptcy, or insolvency, or one of those few exceptions.

## Your turn (question)

Now you try one from the book. Four people have a debt canceled in 2026. Nobody's bankrupt, and nobody's insolvent, so you'll need the other rules. Watch the dates. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only Eve's canceled debt is out
[left 46]
table The debt | 2026
- @a Eve: disabled | Out
- @b Fay: credit card | In
- @c Gil: arranged in May 2026 | In
- @d Hal: 20 years of payments | In
[right]
answers
- @ok Eve's student loan...
- @x1 Fay's credit card balance... ;; No rule for card debt
- @x2 Gil's mortgage... ;; Too late: it had to be before 2026
- @x3 Hal's student loan... ;; That break ended after 2025
```

Go through them one by one. [a] Eve's student loan was canceled because she's totally and permanently disabled. That rule is permanent, [ok] so hers is out. [b] Fay settled a credit card for less than she owed. That's just like Nora, [x1] so it's in. [c] Gil's mortgage was changed in May of 2026. It's his own home, [x2] but he's five months too late. [d] And Hal made payments for 20 years, and then the rest of his student loan was forgiven. A year earlier, that would've been out. [x3] Now it's in.

## Where to go next (outro)

So it's all in, until you find the rule that lets it out. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort a couple's whole year. [next] In the next video, we'll follow one coin. It gets earned, held, swapped, and spent, and you'll see each time that it's taxed. [date] See you there.
