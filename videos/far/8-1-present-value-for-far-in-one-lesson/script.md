---
number: 8.1
title: Present value for FAR, // in one lesson
subtitle: What a promise to pay is worth today
bear: hourglass
question: MCQ-FAR-01217
---

## Two offers for the same land (hook)

```screen
# Two offers for Kodiak's land
table Offer | Today | Year 1 | Year 2 | Year 3 | Total
- @one First | $250,000 | | | | $250,000
- @two Second | | $100,000 | $100,000 | $100,000 | $300,000
big @q Which one is worth more?
```

Kodiak is selling some land, and it has two offers. [one] The first buyer will pay $250,000 today. [two] The second will pay $100,000 at the end of each year for three years, or $300,000 in all. [q] Which offer is worth more? You can't tell by looking, because the money comes at different times. [title] In this video, you'll learn to bring any payment back to today, so you can compare them. That one skill is behind every note, bond, and lease in FAR.

## A dollar today beats a dollar later (today)

```screen
# Money today can earn more money
stack @fwd max=100 $100,000 a year from now, when money earns 10%
- @pv gray 90.909 $90,909 ;; Worth today
- @int green 9.091
eq @fwd2 Forward: $90,909 × 1.10 | **= $100,000**
eq @back Back: $100,000 ÷ 1.10 | @pv **= $90,909**
note @disc Discounting ;; Taking out the $9,091 of interest, which nobody has earned yet
```

Start with one payment. Money that you have today can earn something. Say that it earns 10% a year. [fwd] Then a year from now, $90,909 [fwd2] will have grown to $100,000. [back] Now run it backward. If someone promises you $100,000 a year from now, divide by {1.10|one point one}. [pv] It's worth $90,909 today. That's its present value. [int] The other $9,091 is interest, and nobody has earned it yet. [disc] Going backward like this is called discounting, and that's all it does. It takes the interest out.

## Fold each payment back (fold)

```screen
# Fold each payment back to today
svg h=610
<g data-at="start+0.4" data-fx="fade">
<path d="M60 300H1660" stroke="var(--text)" stroke-width="4" />
<path d="M200 287V313M640 287V313M1080 287V313M1520 287V313" stroke="var(--text)" stroke-width="4" />
<text x="200" y="358" text-anchor="middle" font-weight="500">Today</text><text x="640" y="358" text-anchor="middle" font-weight="500">Year 1</text><text x="1080" y="358" text-anchor="middle" font-weight="500">Year 2</text><text x="1520" y="358" text-anchor="middle" font-weight="500">Year 3</text>
<text x="640" y="262" text-anchor="middle">$100,000</text><text x="1080" y="262" text-anchor="middle">$100,000</text><text x="1520" y="262" text-anchor="middle">$100,000</text>
</g>
<g data-at="y1"><path d="M640 212C640 105 250 105 250 258" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M236 240L250 262L264 240" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text class="ax" x="640" y="408" text-anchor="middle">÷ 1.10 once</text></g>
<g data-at="y2"><path d="M1080 212C1080 50 200 50 200 258" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M186 240L200 262L214 240" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text class="ax" x="1080" y="408" text-anchor="middle">÷ 1.10 twice</text></g>
<g data-at="y3"><path d="M1520 212C1520 -45 150 -45 150 258" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M136 240L150 262L164 240" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text class="ax" x="1520" y="408" text-anchor="middle">÷ 1.10 three times</text></g>
<text data-at="y1n" x="280" y="420" text-anchor="end">$90,909</text>
<text data-at="y2n" x="280" y="468" text-anchor="end">$82,645</text>
<text data-at="y3n" x="280" y="516" text-anchor="end">$75,131</text>
<g data-at="sum"><path d="M112 534H288" stroke="var(--text)" stroke-width="3" /><text x="280" y="580" text-anchor="end" font-weight="500">$248,685</text></g>
<text data-at="vs" x="330" y="580">for the second offer, against $250,000 for the first</text>
--- @f0
# The exam gives you the factors
table Payment of $100,000 | Present value of $1 at 10% | Worth today
- @f1 Year 1 | 0.909091 | $90,909
- @f2 Year 2 | 0.826446 | $82,645
- @f3 Year 3 | 0.751315 | $75,131
- (total) @fsum All three, as an annuity | @fsum2 ==@fsum2+0.4 2.486852== | @fsum3 $248,685
note @ann An annuity ;; The same payment, at equal intervals
```

Now take the second offer, and fold each payment back to today. [y1] The first one is a year away. Divide by {1.10|one point one} once, [y1n] and it's worth $90,909. [y2] The second is two years away, so divide twice. [y2n] $82,645. [y3] And the third, three times. [y3n] $75,131. The longer the wait, the less a payment is worth. [sum] Add them up, and the second offer is worth $248,685. [vs] The first offer was $250,000. So the first one wins, but only just. [f0] On the exam, you won't do all that dividing, because the question gives you factors. [f1] Each of these is the value today of a single dollar. [f2] Multiply it by the payment, [f3] and you're done. [ann] When every payment is the same, and they come at equal intervals, that's an annuity, and there's a shortcut. [fsum] Add up the three factors. [fsum2] The total is the annuity factor, about 2.49. [fsum3] Multiply it by one payment of $100,000, and you get the same $248,685 in one step.

## What that number means (proof)

```screen
# $248,685 is enough to make all three payments
chart h=580 x=0..3 y=0..300000:100000 $ xt="0 Today, 1 Year 1, 2 Year 2, 3 Year 3" right=190
- @open dot dark 0,248685 at=0.03,222000 ;; $248,685
- @a1 line dark 0,248685 1,273554 dur=1.6
- @b1 line green 1,273554 1,173554 dur=0.8
- @b1 dot dark 1,173554 at=0.85,146000 ;; $173,554
- @a2 line dark 1,173554 2,190909 dur=1.4
- @b2 line green 2,190909 2,90909 dur=0.8
- @b2 dot dark 2,90909 at=1.86,63000 ;; $90,909
- @a3 line dark 2,90909 3,100000 dur=1.4
- @b3 line green 3,100000 3,0 dur=0.8
- @b3 dot dark 3,0 at=3.04,8000 ;; $0
text @same $248,685 today and the three payments are **the same deal**
```

What does that number really mean? [open] Put $248,685 in an account that earns 10% a year. [a1] In a year, it earns about $25,000. [b1] Take out the first $100,000, and $173,554 is left. [a2] That earns interest, too, [b2] and you take out the second. [a3] By the end of year three, the account has grown to exactly $100,000. [b3] Take that out, and it's empty. [same] So $248,685 today and those three payments are the same deal, for anyone who can earn 10%. That's what present value means.

## When does the first payment come? (due)

```screen
# The first payment decides the factor
cap Ordinary annuity: paid at the end of each year
timeline @ord 0..3 pad=140 w=240
- @ord 0 ^ Today
- @ord+0.3 1 ^ $100,000
- @ord+0.5 2 ^ $100,000
- @ord+0.7 3 ^ $100,000
cap @duet Annuity due: paid at the start of each year
timeline @duet 0..3 pad=140 w=240
- @duet 0 ^ $100,000
- @duet+0.2 1 ^ $100,000
- @duet+0.4 2 ^ $100,000
- @duet+0.6 3 ^ Year 3
--- @cmp
# Paying a year sooner is worth $24,869
table Three payments of $100,000 | Factor at 10% | Worth today
- @cmp Ordinary annuity | 2.486852 | $248,685
- @cmp2 Annuity due | 2.735537 | @cmp3 $273,554
list
- @rent **Rent** is often due at the start of the period
- @bond **Bond interest** is paid at the end of the period
```

Now the second buyer calls back with a small change. They'll make the first payment today, and the others a year apart. Does that matter? [ord] The original offer paid at the end of each year. That's called an ordinary annuity. [duet] The new one pays at the start of each year. That's an annuity due. It's still three payments of $100,000, but each one comes a year sooner, so each one is worth more. [cmp] The factor was about 2.49. [cmp2] For an annuity due, it's about 2.74, [cmp3] and the offer is worth $273,554. Now the second buyer wins. So before you pick a factor, find the date of the first payment. [rent] Rent is often due at the start. [bond] Bond interest is paid at the end.

## Which rate? (rate)

```screen
# Two rates, and only one of them discounts
buckets
- @st Stated rate ;; Written in the contract
  - @st2 Tells you what the **payments** are
- @mk Market rate ;; What lenders want for the same risk
  - @mk2 **Discounts** those payments back to today
note @half Match the rate to the payments ;; 8% for 5 years, paid twice a year, is 4% for 10 periods.
```

There's one more choice to make, and that's the rate. A note or a bond often has a rate written on it. [st] That's the stated rate, [st2] and its only job is to tell you how big the payments are. [mk] The rate that brings them back to today is the market rate. That's what lenders want for the same risk, on the day the debt is issued. [mk2] In FAR, long-term debt goes on the books at the present value of its payments, at that market rate. The higher the rate, the less those payments are worth. [half] Just match the rate to the payments. If interest is paid twice a year, then 8% for five years becomes 4%, for ten periods. A question will often give you the factors for both.

## The same two tools all over FAR (where)

```screen
# The same two tools all over FAR
table | <One amount // [q:Present value of $1] | <Equal payments // [q:Annuity factor]
- @w1 Noninterest-bearing note | <The face amount |
- @w2 Installment note | | <The installments
- @w3 Lease | | <The rent
- @w4 Bond | <@w4a The face value | <@w4b The interest
```

You'll use this for the rest of the course, and it comes down to the same two tools: one amount, or a string of equal payments. [w1] A noninterest-bearing note is one amount: the face, at the end. [w2] An installment note is all equal payments, like a car loan. [w3] So is the rent on a lease. Just check whether it's due at the start. [w4] And a bond is both. [w4a] The face value is one amount at the end, [w4b] and the interest is an annuity. Value each part, and add them together.

## The whole thing on one screen (recap)

```screen
# Any payment, brought back to today
recap
- @r1 One amount | @r1 Present value of $1
- @r2 Equal payments, at the end | @r2 Ordinary annuity
- @r3 Equal payments, at the start | @r3 Annuity due
- @r4 The rate | @r4b Market rate, per period
- @r5 A longer wait, or a higher rate | @r5b A smaller present value
```

Here it is on one screen. [r1] For one amount, use the present value of $1. [r2] For equal payments at the end of each period, use the ordinary annuity factor. [r3] If they come at the start, use the annuity due factor. [r4] The rate is [r4b] the market rate, for one period. [r5] And the longer the wait, or the higher the rate, [r5b] the smaller the present value.

## Your turn (question)

Now you try one from the book. Polar Co. borrows with a note that pays nothing until the end. The effective interest method means that interest builds on what the note is worth, like the account that you just saw. And they're asking about Year 2, so pick your factor with care. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Year 2's interest is $13,717
[left 56]
table fit The note | Factor | Worth
- @d0 Day one ;; 3 years to go | 0.793832 | $158,766
- @d1 Start of Year 2 ;; 2 years to go | @d1f 0.857339 | @d1n $171,468
eq @i $171,468 × 8% | @ok **= $13,717**
[right]
answers
- @ok $13,717
- @x1 $13,745 ;; The same interest every year
- @x2 $14,815 ;; Uses the value at the end of Year 2
- @x3 $16,000 ;; 8% of the $200,000
```

There's one payment, $200,000, so this is one amount and one factor. [d0] On day one, it's three years away, and it's worth $158,766. That's the cash that Polar gets. [d1] By the start of Year 2, it's only two years away. [d1f] So use the factor for two periods, [d1n] and it's worth $171,468. That's what Polar owes when Year 2 begins. [i] It pays 8% on that, [ok] and the interest is $13,717. Now the wrong answers. [x1] $13,745 takes all of the interest, and splits it evenly over three years. But Polar owes a little more each year, so the interest grows, too. [x2] $14,815 folds the payment back only one year. That's what the note is worth at the end of Year 2, and interest builds on what you owed during the year. [x3] And $16,000 is 8% of $200,000. Polar won't owe that much until the last day.

## Where to go next (outro)

That's present value. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll put it to work on notes payable, starting with a truck that comes with 0% financing. [date] See you there.
