---
number: 2.4
title: Accuracy // and fraud penalties
subtitle: When the return is on time and the tax on it is wrong
bear: calculator
links: Federal Tax Procedures: the chapter and its practice questions
---

## A shoebox and a cash drawer (hook)

```screen
# The same $20,000 is missing from both returns
[left 58]
table  | Hal | Rita
- @t On the return | $60,000 | $60,000
- @c Correct tax | 80,000 | 80,000
- (total) @m Missing | $20,000 | $20,000
- @why Why? | @w1 Lost box | @w2 Hid cash
[right]
image lost-box 1:1 ;; Two house painters, bears in overalls: one looks into an empty shoebox, and the other pushes a cash drawer shut
```

Hal and Rita both paint houses, and both of them filed on time. [t] Each return showed $60,000 of tax. [c] It should have been $80,000. [m] So each of them is $20,000 short. [why] But look at how it happened. [w1] Hal put a pile of invoices in a shoebox, lost the box, and never added them up. [w2] Rita was paid in cash all summer, and she left it out on purpose. They both owe the $20,000. After that, one of them pays a penalty of $4,000, and the other one pays $15,000. [title] In this video, we'll work out the penalties for a wrong return, and what the IRS has to prove for each one.

## Two slices of the same bar (slices)

```screen
# The penalty is a slice of the tax that was missing
stack max=80000 Correct tax, $80,000
- @shown gray 60000 $60,000 ;; On the return
- @miss green 20000 $20,000 ;; Missing
--- @zoom
# Careless is 20%, and fraud is 75%
stack max=20000 Hal's missing $20,000
- @hal green 4000 $4,000 ;; 20%
- (hatch) 16000
stack max=20000 Rita's missing $20,000
- @rita green 15000 $15,000 ;; 75%
- (hatch) 5000
```

Here's the correct tax, $80,000. [shown] $60,000 of it was on the return, [miss] and $20,000 was missing. That missing piece is called the underpayment, and it's what every one of these penalties is based on. Not the income they left out, and not the whole tax. [zoom] So let's look at only that piece. [hal] Hal was careless, so he pays 20% of it, which is $4,000. That's the accuracy penalty. [rita] Rita did it on purpose, and that's fraud. It costs 75%, so $15,000. And both of them still have to pay the $20,000, with interest.

## Two ways to get to 20% (ways)

```screen
# There are two common ways to the 20%
flow
- @a Was the taxpayer careless? | Yes > @a1 20%
- @b Is the missing tax large enough? | Yes > @b1 20%
- @c (end) Usually, no accuracy penalty
note @once If both are true ;; It's still 20%, not 40%
```

There are two common ways to end up with that 20%. [a] The first is to be careless, and the exam calls that negligence. Losing your records [a1] is a good example, so Hal's already there. [b] The second doesn't ask about carelessness at all. It only asks if the missing tax is [b1] large enough. [once] If both are true, you don't add them up. It's still 20%. [c] And if neither one is true, there's usually no accuracy penalty, even though the tax was wrong.

## How large is large enough? (large)

```screen
# The line decides if there is a penalty, not how much
table tight Hal's line |
- @p 10% of the correct tax | $8,000
- @five Or $5,000 | 5,000
- (total) @g The greater | $8,000
stack max=20000 Hal's missing $20,000
- @miss green 20000
- (mark) @g 8000 $8,000
text @whole 20% × $20,000 = **$4,000**, and not ~~@nx 20% × $12,000~~
--- @two
# Two returns get a different line
table  | Two numbers | Which one
- @per A person | 10% of the correct tax, or $5,000 | The greater
- @qbi With the QBI deduction | @qbi2 5% of the correct tax, or $5,000 | The greater
- @corp Most C corporations | @corp2 10%, but at least $10,000, or $10 million | @corp3 The lesser
```

So what's large? For a person, you take two numbers. [p] 10% of the correct tax, which is $8,000 here. [five] And $5,000. [g] You use the greater one, so Hal's line is at $8,000. [miss] He's missing $20,000, so he's well over it. [whole] And now the 20% applies to all of the $20,000. Don't take only [nx] the $12,000 above the line. That's a favorite wrong answer. The line decides if there's a penalty, not how much. [two] And some returns get a different line. [per] A person has 10%, or $5,000. [qbi] If the return claims the QBI deduction, [qbi2] it's 5% instead of 10%, so it's easier to go over. [corp] And for most C corporations, [corp2] one number is 10% of the correct tax, or $10,000 if that's more, and the other is $10 million. [corp3] They use the lesser one.

## When the value is wrong (value)

```screen
# Divide what they claimed by what it was worth
timeline 100..250 pad=70
- 100 100% ;; Correct
- @s span gray 150..200 20%
- @o 150 150%
- @g span green 200..250 40%
- @t 200 200%
- @hers 225^ 225% ;; Rita's painting
table tight
- @e $90,000 claimed ÷ $40,000 correct | @e2 225%
- @min Missing tax, over the $5,000 minimum | @min2 $15,000
- (total) @pen 40% × $15,000 | $6,000
```

A third way is to put the wrong value on something. Say Rita also gives an old painting to a museum. [e] She claims that it's worth $90,000, and it's really worth $40,000. Divide the first by the second, [e2] and you get 225%. Now find it on the line. [o] From 150%, [s] it's the usual 20%. [t] From 200%, [g] it doubles to 40%. [hers] So the painting is in the worst part. Be careful with the word percent. 150% means one and a half times the correct value. It doesn't mean 150% too much. [min] There's also a minimum. For a person, the missing tax from the wrong value has to be more than $5,000. [min2] Say it's $15,000. [pen] Then the penalty is 40% of that, so $6,000. One more rate, because it's new. If you take the standard deduction and overstate the cash you gave to charity, it's 50%.

## What the IRS has to prove (proof)

```screen
# The bigger the penalty, the better the proof
svg h=560
<path d="M0 541.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="p1"><column x="0" y="400" width="300" height="140" class="gray" /><text x="0" y="292" font-weight="500">Preponderance of evidence</text><text x="0" y="344" class="ax">Rita, to clear a part of it</text></g>
<g data-at="p2"><column x="600" y="270" width="300" height="270" class="green" /><text x="600" y="162" font-weight="500">Clear and convincing</text><text x="600" y="214" class="ax">The IRS, for the 75%</text></g>
<g data-at="p3"><column x="1180" y="130" width="300" height="410" class="gray" /><text x="1180" y="42" font-weight="500">Beyond a reasonable doubt</text><text x="1180" y="94" class="ax">The government, for a crime</text></g>
```

75% is a lot, so the IRS has to earn it. For most questions in tax, it's the taxpayer who has to prove things. Fraud is different. [p2] The IRS has to prove it, with clear and convincing evidence. A bad mistake isn't enough. It has to show that Rita meant to do it. [p3] And if the government wants to send her to prison, the bar goes up again. Tax evasion is a crime, with up to five years, and it has to be proved beyond a reasonable doubt. So she could lose the case about the 75% and still win the criminal one. [p1] The lowest bar here is just more likely than not, and the law calls it a preponderance of the evidence. That one is for Rita, as you're about to see.

## Part fraud, part mistake (mixed)

```screen
# If one part is fraud, she has to clear the rest
stack max=20000 Rita's missing $20,000
- @f green 12000 $12,000 ;; The IRS proves fraud
- @n gray 8000 $8,000 ;; She proves it was careless
table
- @a 75% × $12,000 | $9,000
- @b 20% × $8,000 | 1,600
- (total) @t Both | $10,600
```

Say the IRS proves that $12,000 of Rita's $20,000 is [f] fraud. What about the rest? This surprises people. Once any part is fraud, all of it is treated as fraud, unless she proves otherwise. So now, the job is hers. [n] Say she shows that the other $8,000 was a careless mistake. [a] Then she pays 75% of $12,000, which is $9,000. [b] And 20% of $8,000, which is $1,600. [t] That's $10,600. The two penalties can sit side by side, but never on the same dollars.

## The way out (out)

```screen
# An honest reason can take away the 20%
[left 50]
list
- @a Did they try to get it right?
- @b Was it a hard question?
- @c Did they trust a good CPA, // who had all the facts?
[right]
note @d The name for it ;; Reasonable cause and good faith
note @e What it doesn't fix ;; Fraud
```

Is there a way out of the 20%? There is, if there was a good reason, and the person acted in good faith. [d] It's called reasonable cause. [a] The IRS looks at how hard they tried, [b] at how hard the question was, [c] and at whether they trusted a competent professional who had all the facts. That last part matters. Hal can't blame his CPA for invoices that the CPA never saw. [e] And it won't save Rita. You can't cheat on purpose and in good faith.

## Try one (try)

```screen
# What is Omar's accuracy penalty?
[left 60]
table tight Omar's return |
- @s Tax on the return | $45,000
- @c Correct tax | $52,000
[right]
countdown
[full]
table tight
- @u! Missing tax | $7,000
- @g! The greater of $5,200 and $5,000 | $5,200
- (total) @p! 20% × $7,000 | $1,400
```

Your turn. Omar was careful, he has no QBI deduction, and he doesn't have a good reason for the mistake. [s] His return showed $45,000, [c] and the correct tax was $52,000. What's the penalty? [stop] Stop the video here, and work it out. [pause 8] [u] He's $7,000 short. [g] 10% of the correct tax is $5,200, and that's more than $5,000. $7,000 is over the line, [p] so it's 20% of all $7,000, which is $1,400.

## All of it on one screen (recap)

```screen
# When the tax on the return is wrong
recap
- @r1 Careless | @r1b 20% of the missing tax
- @r2 Large enough | @r2b Over 10% of the tax, and $5,000
- @r3 Value at 150% or more | @r3b 20%, and 40% from 200%
- @r4 Fraud | @r4b 75%, and the IRS proves it
- @r5 An honest reason | @r5b Clears the 20%, not the 75%
```

Here's all of it. [r1] Careless [r1b] is 20% of the missing tax. [r2] So is a large mistake, [r2b] over 10% of the correct tax, and over $5,000. [r3] A value of 150% or more [r3b] is 20%, and from 200%, it's 40%. [r4] Fraud [r4b] is 75%, and the IRS has to prove it. [r5] And an honest reason [r5b] clears the 20%, but not the 75%.

## Your turn (question)

Now one from the book. Casey gave away some land, and claimed too much for it. Start with a division. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 180% is over the first line, not the second
[left 50]
table tight
- @c Claimed | $270,000
- @w Correct | $150,000
- @d $270,000 ÷ $150,000 | 180%
- (total) @p 20% × $30,000 | $6,000
[right]
answers
- @x1 $0 ;; Reads it as 150% too much
- @ok $6,000 ;; 20% of the missing tax
- @x2 $12,000 ;; 40% needs 200%
- @x3 $24,000 ;; 20% of the wrong base
```

[c] Casey claimed $270,000, [w] and the land was worth $150,000. [d] That's 180%. So it's over the first line and under the second, and the rate is 20%. [p] The missing tax is $30,000, which is well over $5,000, and 20% of it is [ok] $6,000. Now the others. [x1] Zero comes from thinking that the claim has to be 150% too high. [x2] $12,000 uses 40%, but that starts at 200%. [x3] And $24,000 is 20% of the extra $120,000 in value. The penalty is on the missing tax, never on the value.

## Where to go next (outro)

So first find the missing tax, and then ask why it's missing. [links] The chapter on cpabear.com is free, and it has more of these, with every choice explained. [next] In the next video, we'll use everything from the last two videos in one exam simulation. There are three clients, seven amounts, and a lot of numbers that you don't need. [date] See you there.
