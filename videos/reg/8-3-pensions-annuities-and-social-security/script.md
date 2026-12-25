---
number: 8.3
title: Pensions, annuities, // and Social Security
subtitle: How much of each payment is taxed
bear: knitting
---

## Five kinds of money (hook)

```screen
[left 42]
image last-lesson 4:3 ;; An older bear, a music teacher, waving goodbye to a class of cubs holding violins
[right]
# How much of $66,000 is taxed?
table tight
- @a Pension | $24,000
- @b Old 401(k) | $10,000
- @c Roth IRA | $6,000
- @d Annuity | $8,000
- @e Social Security | $18,000
- (total) @f In 2026 | $66,000
```

Alma taught music for 38 years, and now she's retired. She's 68, and single. In 2026, her money comes from five places. [a] A pension, from the school. [b] An old 401(k). [c] A Roth IRA. [d] An annuity that she bought herself. [e] And Social Security. [f] That's $66,000. If you taxed all of it, you'd be wrong, and if you taxed none of it, you'd be wrong, too. [title] In this video, we'll find the taxed part of each one. There's one idea that covers the first four, and Social Security has its own.

## Was it taxed before? (idea)

```screen
# Tax it once, and only once
table The money | When it went in | When it comes out
- @a Pension | @a1 Not taxed | @a2 $24,000 taxed
- @b Old 401(k) | @b1 Not taxed | @b2 $10,000 taxed
- @c Roth IRA | @c1 Taxed | @c2 $0 taxed
- @d Annuity | @d1 Part of it was | @d2 Part of it
text @five Alma has had the Roth for ==@five+5.5 at least 5 years==
```

Here's the idea. Income should be taxed once. So for each payment, ask if that money was taxed when it went in. [a] The school paid into Alma's pension, [a1] and she never paid tax on it. [a2] So all $24,000 is taxed now. [b] Her 401(k) came out of her paycheck before tax, [b1] [b2] so that's the same. [c] The Roth is the opposite. [c1] She paid tax first, and then put the money in. [c2] So it comes out free, and what it earned comes out free, too. [five] For that, she has to be 59 and a half, and she has to have had the account for at least 5 years. She has. [d] And the annuity is a mix. [d1] She paid for it with money from her savings, which she'd already been taxed on. [d2] But it pays back more than she put in.

## A little of each payment (annuity)

```screen
# Part of every payment is her own money
stack @tot max=160000 What Alma expects: $8,000 × 20 years = $160,000
- @own gray 100000 $100,000 ;; What she paid
- @inc green 60000 $60,000 ;; Income
eq @p $100,000 ÷ $160,000 | @p2 **= 62.5%**
stack @pay max=8000 One year: $8,000
- @x gray 5000 $5,000 ;; Not taxed
- @y green 3000 $3,000 ;; Taxed
```

So how do you split it? Look at the whole deal first. Alma paid $100,000 for the annuity, and it pays her $8,000 a year, for the rest of her life. Nobody knows how long that is, so the IRS has a table. Alma was 65 when the payments started, and for that age, it says 20 years. [tot] That's $160,000. [own] $100,000 of it is just her own money coming back. [inc] The other $60,000 is income. [p] So her share is 100 over 160, [p2] or 62.5%. Now use that on every payment. [pay] Out of $8,000, [x] $5,000 is her own money, so it isn't taxed. [y] $3,000 is.

## What if she lives longer? (long)

```screen
# The percentage stays the same until her cost runs out
timeline 0..30 pad=80
- @s 0 Year 1
- @e 20 Year 20 ;; $100,000 is back
- @sp1 span gray 0..20 $5,000 a year is not taxed
- @sp2 span green 20..30 All of it is taxed
note @die If she dies before year 20 ;; What she has not recovered is a deduction on her last return
note @plan A pension that she paid into with after-tax money ;; The same idea, but the IRS gives you the number of months
```

[s] Once you've set that percentage, it doesn't change, even if she lives longer than the table says. [sp1] Each year, she gets back $5,000 of her own money. [e] After 20 years, that's all $100,000. [sp2] So from then on, every dollar is taxed. [die] And if she dies before then? She never got all of her money back, so what's left is a deduction, on her last return. [plan] You might also see a pension that somebody paid into with money that was already taxed. The idea is the same. Divide what they paid by the number of months that the IRS gives you, and that much of each payment is free.

## Social Security has its own test (test)

```screen
# First, work out her provisional income
bridge h=440 $
- @a (start) Pension and 401(k) | 34000
- @b Annuity | 3000
- @c Tax-exempt interest | 1000
- @d Half her benefits | 9000
- @e (total) Provisional income | 47000
text @f The city bonds count here. ==@f+1 The Roth does not.==
```

Now Social Security, and this one has nothing to do with what went in. It depends on how much other income she has. So first, you work out a number called provisional income. [a] Start with everything that's taxed. The pension and the 401(k) are $34,000. [b] The annuity adds $3,000. [c] Then add her tax-exempt interest. Alma also owns some city bonds, and they paid her $1,000, on top of the $66,000. It isn't taxed, but it counts here, and the exam loves to hide it in the facts. [d] And add half of her benefits, which is $9,000. [e] That's $47,000. [f] The Roth isn't in there at all.

## Two lines (lines)

```screen
# Then see how far it goes past two lines
svg h=250
<g data-at="base" data-fx="sweep"><bar x="0" y="86" width="893" height="60" class="gray" /></g>
<g data-at="mid" data-fx="sweep"><bar x="899" y="86" width="315" height="60" class="dark" /></g>
<g data-at="top" data-fx="sweep"><bar x="1220" y="86" width="460" height="60" class="green" /></g>
<text data-at="base" x="0" y="52">None of it taxed</text>
<text data-at="l1" x="896" y="204" text-anchor="middle" font-weight="500">$25,000</text>
<text data-at="l2" x="1217" y="204" text-anchor="middle" font-weight="500">$34,000</text>
<text data-at="mid" x="1056" y="52" text-anchor="middle">Up to 50%</text>
<text data-at="top" x="1450" y="52" text-anchor="middle">Up to 85%</text>
<text data-at="you" x="1680" y="204" text-anchor="end" font-weight="500">$47,000</text>
table If you are | First line | Second line
- @sg Single, or head of household | $25,000 | $34,000
- @mar Married, filing jointly | $32,000 | $44,000
--- @work
# $15,300 of her $18,000 is taxed
table @w1
- @w1 85% of the $13,000 over the second line | $11,050
- @w2 Half of the $9,000 between the lines | 4,500
- @w3 Together | $15,550
- (total) @w4 But no more than 85% of $18,000 | $15,300
stack @w5 max=18000 Alma's Social Security: $18,000
- @w5 green 15300 $15,300 ;; Taxed
- @w5 gray 2700 $2,700 ;; Not taxed
```

Then compare it with two lines. [sg] For somebody who's single, [l1] the first line is at $25,000. [base] Under that, none of her benefits are taxed. [l2] The second is at $34,000. [mid] In between, up to half of them can be. [top] And past that, up to 85%. [mar] For a married couple who file jointly, the lines are higher. [you] Now, Alma's at $47,000, so she's $13,000 over the second line. [work] So [w1] take 85% of that $13,000, and it's $11,050. [w2] Then add $4,500 for the part in the middle. That's half of the $9,000 between the lines. If half of her benefits were less than that, you'd use it instead. [w3] That gives you $15,550. [w4] But no more than 85% of her benefits can ever be taxed, and that's $15,300. [w5] So $15,300 is taxed.

## Work it out for Bruno (try)

```screen
# How much of Bruno's benefits is taxed?
[left 60]
table tight
- @a Pension, all taxed | $21,000
- @b City bond interest | $2,000
- @c Social Security | $12,000
- @d First line, if you are single | $25,000
- @e Second line | $34,000
[right]
countdown
[full]
note @h Between the lines, take the smaller ;; Half of what is over the first line, or half of the benefits
--- @done
# Bruno is in the middle, so take the smaller half
eq @w1 $21,000 + $2,000 + $6,000 | @w2 **= $29,000**
table Take the smaller | Amount
- @w3 Half of what is over $25,000 | $2,000
- (quiet) @w4 Half of his benefits | $6,000
note @w5 $1,000, if you forget the bond interest ;; He would be only $2,000 over the first line
```

Your turn. Alma's friend Bruno is single, too. [a] He has a pension of $21,000. [b] His city bonds pay $2,000. [c] And he gets $12,000 of Social Security. [d] [e] The two lines are the same. How much of his Social Security is taxed? [h] If he's between them, it's half of what's over the first line, or half of his benefits, whichever's smaller. [stop] Stop the video here, and work it out. [pause 8] [done] First, his provisional income. [w1] It's $21,000, plus the $2,000, plus half of his benefits. [w2] That's $29,000, so he's in the middle. [w3] He's $4,000 over the first line, and half of that is $2,000. [w4] Half of his benefits is $6,000. So $2,000 is taxed. [w5] If you got $1,000, you left out the interest from the bonds.

## Too early (early)

```screen
# Before 59 1/2, there is 10% more
table No extra 10% for | IRA | 401(k)
- @a Death, or disability | @a1 Yes | @a2 Yes
- @b Leaving a job in the year you turn 55, or later | @b1 No | @b2 Yes
- @c College costs | @c1 Yes | @c2 No
- @d A first home, up to $10,000 | @d1 Yes | @d2 No
text @e The money is ==@e1 still income==, even with an exception
```

One more trap. Alma's 68, so she can take out what she likes. But if you take money out before you're 59 and a half, there's an extra tax of 10%, on the part that's income. There are some ways around it, and this is where people get caught. [a] If it's because of a death, or a disability, there's no extra tax, [a1] [a2] from either kind of account. [b] If you leave your job in the year that you turn 55, or later, [b2] you can use that job's 401(k). [b1] But not an IRA. [c] For college, [c1] it has to be an IRA, [c2] and not a 401(k). [d] And it's the same for a first home, [d1] [d2] up to $10,000. [e] An exception only takes away the extra 10%. [e1] The money itself is still income.

## Alma's return (all)

```screen
# $52,300 of the $66,000 is taxed
stack @t max=66000 Alma's $66,000
- @p gray 37000 $37,000 ;; Pension, 401(k), annuity
- @ss green 15300 $15,300 ;; Social Security
- @no (hatch) 13700 $13,700 ;; Not taxed
table What is not taxed | Amount
- @n1 Her Roth | $6,000
- @n2 Her own money in the annuity | 5,000
- @n3 15% of her Social Security | 2,700
```

So let's put Alma's year together. [t] $66,000 came in. [p] The pension and the 401(k) are all taxed, and with $3,000 of the annuity, that's $37,000. [ss] And Social Security adds $15,300. That's $52,300 of income. [no] The other $13,700 isn't taxed. [n1] That's the whole Roth, [n2] the part of the annuity that was already hers, [n3] and the last 15% of her benefits.

## The steps (recap)

```screen
# Tax it once, and test Social Security
recap
- @r1 Was it taxed going in? | @r1b If not, all of it is taxed now
- @r2 A Roth, at 59 1/2, after 5 years | @r2b Comes out free
- @r3 An annuity | @r3b What she paid ÷ what she expects
- @r4 Social Security | @r4b City bonds count, and half the benefits
- @r5 The most that can be taxed | @r5b 85% of the benefits
```

Here's the short version. [r1] Was the money taxed going in? [r1b] If it wasn't, it's all taxed now. [r2] A Roth was, [r2b] so once she's 59 and a half, and it's been 5 years, it comes out free. [r3] An annuity is a mix, [r3b] so divide what she paid by what she expects to get. [r4] For Social Security, [r4b] add up the other income, the tax-exempt interest, and half of the benefits. Then see how far it goes past the lines. [r5] And [r5b] never tax more than 85% of it.

## Your turn (question)

Now you try one from the book. Rhea buys an annuity, and it starts to pay her part of the way through the year. So find her percentage first, and then count the payments. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 80% of each payment is her own money
[left 56]
table Rhea's annuity | Amount
- @a $500 × 12 × 17.5 years | $105,000
- @b $84,000 ÷ $105,000 | 80%
- @c 11 payments of $500 | $5,500
- @d 80% of it: her own money | 4,400
- (total) @e Taxed in 2026 | $1,100
[right]
answers
- @ok $1,100
- @x1 $1,200 ;; Counts 12 payments
- @x2 $4,400 ;; That is the part she keeps tax free
- @x3 $5,500 ;; Taxes all of it
```

Start with the whole deal. [a] $500 a month, for 17 and a half years, is $105,000. [b] She paid $84,000, so 80% of every payment is her own money. [c] Payments start in February, so she gets 11 of them this year, and that's $5,500. [d] 80% of that is $4,400, and it isn't taxed. [e] The rest is, [ok] and that's $1,100. [x1] $1,200 counts 12 payments. [x2] $4,400 is the right split, but the wrong half. [x3] And $5,500 forgets that she ever paid for it.

## Where to go next (outro)

So tax the money once, and give Social Security a test of its own. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a pension, an annuity, a few IRAs, and a married couple's Social Security. [next] In the next video, somebody gets hurt, sues, and gets a check. We'll go through it, one part at a time, and see what's income. [date] See you there.
