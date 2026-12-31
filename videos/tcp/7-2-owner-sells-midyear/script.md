---
number: 7.2
title: An owner sells midyear: // who is taxed on the year
subtitle: By the day, or by the books
bear: balloons
---

## A form in the mail (hook)

```screen
[left 44]
image mailbox 1:1 w=430
[right]
# Is this a mistake?
doc Schedule K-1 ;; Cub Corp., 2026
- Shareholder | Faye
- @sold Shares sold | May 26
- (hl@k+1.5) @k Business income | $73,000
```

Faye owned half of Cub Corp., an S corporation that builds furniture. [sold] On May 26, she sold all of her shares to Ivan, and she never went back. The next spring, a form comes in the mail. [k] It says that her share of Cub's income for the year is $73,000. That can't be right. She was only there until May, and she knows the books. Up to the day she left, her half of the profit was $25,000. So is it a mistake? [title] It isn't. In this video, you'll see where the $73,000 came from, how she could've had the $25,000 instead, and why a partnership does it the other way around.

## What really happened (real)

```screen
# Most of the money came in after Faye left
svg h=590
<g data-at="by+0.4"><text x="20" y="38"><tspan font-weight="500">Through May 26</tspan><tspan dx="16" class="ax">$50,000</tspan></text></g>
<g data-at="aft+0.4"><text x="1660" y="38" text-anchor="end"><tspan font-weight="500">After May 26</tspan><tspan dx="16" class="ax">$315,000</tspan></text></g>
<g data-at="by" data-fx="fade"><column x="20" y="479" width="100" height="51" class="green" /><column x="160" y="479" width="100" height="51" class="green" /><column x="300" y="466" width="100" height="64" class="green" /><column x="440" y="453" width="100" height="77" class="green" /><column x="580" y="434" width="82" height="96" class="green" /></g>
<g data-at="aft" data-fx="fade"><column x="666" y="434" width="14" height="96" class="gray" /><column x="720" y="389" width="100" height="141" class="gray" /><column x="860" y="338" width="100" height="192" class="gray" /><column x="1000" y="274" width="100" height="256" class="gray" /><column x="1140" y="146" width="100" height="384" class="gray" /><column x="1280" y="146" width="100" height="384" class="gray" /><column x="1420" y="178" width="100" height="352" class="gray" /><column x="1560" y="242" width="100" height="288" class="gray" /></g>
<path d="M10 532H1670" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="70" y="580" text-anchor="middle">Jan</text><text class="ax" x="210" y="580" text-anchor="middle">Feb</text><text class="ax" x="350" y="580" text-anchor="middle">Mar</text><text class="ax" x="490" y="580" text-anchor="middle">Apr</text><text class="ax" x="630" y="580" text-anchor="middle">May</text><text class="ax" x="770" y="580" text-anchor="middle">Jun</text><text class="ax" x="910" y="580" text-anchor="middle">Jul</text><text class="ax" x="1050" y="580" text-anchor="middle">Aug</text><text class="ax" x="1190" y="580" text-anchor="middle">Sep</text><text class="ax" x="1330" y="580" text-anchor="middle">Oct</text><text class="ax" x="1470" y="580" text-anchor="middle">Nov</text><text class="ax" x="1610" y="580" text-anchor="middle">Dec</text>
text @obv Faye's half of $50,000 is **$25,000**
```

Here's Cub's year, month by month. [by] It was a slow spring. By May 26, Cub had made only $50,000. [aft] Then a hotel chain ordered new furniture for every room, and Cub made another $315,000. That's $365,000 for the year. If you're Faye, it's obvious. You were there for the green part, [obv] and half of that is $25,000. The gray part belongs to Ivan.

## What the rule does (daily)

```screen
# The daily rule makes every day the same
svg h=590
<g data-at="fl+0.4"><text x="20" y="38"><tspan font-weight="500">Faye</tspan><tspan dx="16" class="ax">146 days</tspan></text></g>
<g data-at="fl2+0.4"><text x="1660" y="38" text-anchor="end"><tspan font-weight="500">Ivan</tspan><tspan dx="16" class="ax">219 days</tspan></text></g>
<g data-at="fl" data-fx="fade"><column x="20" y="332" width="100" height="198" class="green" /><column x="160" y="351" width="100" height="179" class="green" /><column x="300" y="332" width="100" height="198" class="green" /><column x="440" y="338" width="100" height="192" class="green" /><column x="580" y="332" width="82" height="198" class="green" /></g>
<g data-at="fl2" data-fx="fade"><column x="666" y="332" width="14" height="198" class="gray" /><column x="720" y="338" width="100" height="192" class="gray" /><column x="860" y="332" width="100" height="198" class="gray" /><column x="1000" y="332" width="100" height="198" class="gray" /><column x="1140" y="338" width="100" height="192" class="gray" /><column x="1280" y="332" width="100" height="198" class="gray" /><column x="1420" y="338" width="100" height="192" class="gray" /><column x="1560" y="332" width="100" height="198" class="gray" /></g>
<path d="M10 532H1670" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="70" y="580" text-anchor="middle">Jan</text><text class="ax" x="210" y="580" text-anchor="middle">Feb</text><text class="ax" x="350" y="580" text-anchor="middle">Mar</text><text class="ax" x="490" y="580" text-anchor="middle">Apr</text><text class="ax" x="630" y="580" text-anchor="middle">May</text><text class="ax" x="770" y="580" text-anchor="middle">Jun</text><text class="ax" x="910" y="580" text-anchor="middle">Jul</text><text class="ax" x="1050" y="580" text-anchor="middle">Aug</text><text class="ax" x="1190" y="580" text-anchor="middle">Sep</text><text class="ax" x="1330" y="580" text-anchor="middle">Oct</text><text class="ax" x="1470" y="580" text-anchor="middle">Nov</text><text class="ax" x="1610" y="580" text-anchor="middle">Dec</text>
--- @work
# Per share, per day
[left 70]
eq $365,000 ÷ 365 | @q2 × 1/2 | @q3 **= $500 a day**
table Half of Cub's shares | Days | Income
- @f1 Faye, ==@day through May 26== | 146 | $73,000
- @f2 Ivan, from May 27 | 219 | 109,500
- (total) @f3 The year | 365 | $182,500
[right]
image scorp-basis-waterfall 1:1 w=340
```

But an S corporation doesn't look at that, unless somebody asks it to. [fl] It takes the whole year's income, and it spreads it out evenly, as if every day were the same. [fl2] Then it counts days. [work] It's called per share, per day. Cub made $365,000, so that's $1,000 a day, [q2] and half of the shares [q3] get $500. [f1] Faye owned them for 146 days. That's $73,000, and there's the number on her form. [f2] Ivan has the other 219 days. Now look at how the days are counted, because that's a favorite trap. Who gets May 26? [day] Faye does. The seller is treated as the owner on the day of the sale, and the buyer starts the next morning. [f3] So the days add up to 365, and nobody's counted twice.

## What it does to her sale (sale)

```screen
# What is Faye's gain on the sale?
[left 60]
table Faye's shares | Amount
- @b1 Basis on January 1 | $60,000
- @b2 Her income through May 26 | 73,000
- (total) @b3! Basis on the day she sells | $133,000
[right]
table The sale | Amount
- @s1 Price | $200,000
- @s2! Her basis | (133,000)
- (total) @s3! Gain | ==@s3+0.6 $67,000==
[full]
note @iv Ivan starts at what he paid ;; $200,000, plus his own $109,500 for the rest of the year
```

That income has another job. It changes her basis. [b1] Say that her basis was $60,000 on January 1, [b2] and here's the income from the form. [s1] Ivan pays her $200,000. So what's her gain? [pause 2] [b3] The income goes in first, before you look at the sale. That makes her basis $133,000, [s2] [s3] and her gain is $67,000. If she'd taken any cash out during the year, that would come off her basis, too. The mistake is to use the basis from January 1. That would tax the same $73,000 twice. [iv] Ivan does it in reverse. He starts with what he paid, and his share of the income goes on top. By December 31, he's at $309,500.

## Close the books instead (close)

```screen
# Less income leaves her with less basis
table Faye's shares | By the day | Books closed
- @d1 Basis on January 1 | $60,000 | $60,000
- @d2 Her income through May 26 | 73,000 | @d2b 25,000
- (total) @d3 Basis on the day she sells | $133,000 | @d3b $85,000
--- @both
# The total is the same, and the kind of income changes
[left 70]
table Faye reports | By the day | Books closed
- @c1 Business income | $73,000 | $25,000
- @c2 Gain on her shares | 67,000 | @c2b 115,000
- (total) @c3 Total | $140,000 | @c3b $140,000
text @mv $48,000 moves from income to gain
text @want Faye wants the books closed, and ==@iv Ivan may not==
[right]
image partnership-basis-stepup 1:1 w=340
```

So how does Faye get the $25,000? Cub can close the books. That means you stop the year on May 26, count what was really earned by then, and start again. [d1] [d2] [d2b] Her income drops to $25,000. [d3] But watch her basis. Less income went in, [d3b] so it's only $85,000. [both] [c1] Now put the income and the sale together. [c2] With less basis, [c2b] her gain goes up to $115,000. [c3] And when you add up each column, [c3b] it's $140,000 both ways. So the choice doesn't change how much she reports. It changes the kind. [mv] $48,000 moves out of business income, and into capital gain. She's held these shares for years, so that's usually a lower rate. [want] So she wants the books closed. [iv] But that $48,000 of business income doesn't disappear. It goes to Ivan.

## Who has to agree (agree)

```screen
# When can an S corporation close its books?
flow
- @a Did the seller's whole interest end? | No > By the day
- @b Do Cub and every affected owner agree? | No > By the day
- @c (end) Close the books on the day of the sale
```

That's why it takes an agreement. There are two things to check. [a] First, did the seller give up everything? Faye sold all of her shares, so yes. If she'd kept some of them, she couldn't use this election. [b] Second, does everyone who's affected agree? That's Cub, and Faye, and Ivan, too. [c] If they all do, they elect to close the books. So Faye should ask for it before she signs the sale, while Ivan still wants something from her.

## Now make it a partnership (partner)

```screen
# A partnership starts from the other rule
table Faye sells half of the business | S corporation | Partnership
- @p1 If nobody does anything | By the day | @p1b ==@p1b+0.6 Books closed==
- @p2 So her income is | $73,000 | @p2b $25,000
- @p3 With everyone's agreement | Books closed | @p3b By the day
- @p4 Then her income is | $25,000 | @p4b $73,000
```

Now take the same business, the same sale, and the same numbers, and make it a partnership. [p1] In an S corporation, if nobody does anything, it goes by the day. [p1b] In a partnership, if nobody does anything, the books are closed. It's called the interim closing method. [p2] So Faye would have [p2b] her $25,000 without asking. [p3] And if the partners like the other way better, [p3b] they can agree to spread it by the day. That's called proration. [p4] [p4b] Then she's back at $73,000. So before you pick up a calculator, look for two things. What kind of business is it, and did anybody agree to anything?

## A partner who joins late (late)

```screen
# A new partner cannot buy a loss that already happened
timeline 0..12
- @t1 0 ^ January 1
- @t2 9 ^ October 1 ;; Nadia joins, at 25%
- @t3 span gray 0..9 $120,000 lost
- @t4 span green 9..12 $40,000 lost
text @n0 The partners agree: Nadia takes 25% of the whole year
--- @n1
# Her share starts on the day she joins
[left 70]
table Nadia's share of the loss | 25% of | Amount
- @n1 What the partners agreed | $160,000 | $40,000
- @n2 What the tax law allows | $40,000 | ==@n2b $10,000==
[right]
image basis-two-way-tanks 1:1 w=340
```

There's one thing that partners can't agree to. [t1] Say that a partnership has a bad year. It loses $160,000. [t2] On October 1, Nadia puts in some cash, and she gets a 25% interest. [t3] By then, $120,000 of the loss has already happened, [t4] and there's $40,000 to come. [n0] But the other partners want her money, so they put it in writing: Nadia gets 25% of the loss for the whole year. [n1] That's $40,000 to deduct. And the tax law won't follow it. It's called a retroactive allocation. A new partner shares only in what happens after she joins. [n2] The books are closed on the day she comes in, so she gets 25% of the last $40,000, [n2b] and that's $10,000.

## The whole thing (recap)

```screen
# Which rule, and which days?
[left 66]
recap
- @r1 S corporation | @r1b By the day, unless they elect
- @r2 Partnership | @r2b Books closed, unless they agree
- @r3 The day of the sale | @r3b Belongs to the seller
- @r4 The seller's income | @r4b Goes into basis before the gain
- @r5 The buyer's basis | @r5b Price, plus income after the sale
[right]
image one-van 1:1 w=360
```

Here it is. [r1] An S corporation goes [r1b] by the day, unless they elect to close the books. [r2] A partnership closes the books, [r2b] unless the partners agree to go by the day. [r3] When you count days in an S corporation, [r3b] the day of the sale belongs to the seller. [r4] The seller's income goes into basis [r4b] before you work out the gain. [r5] And the buyer starts with the price, [r5b] and adds the income from after the sale.

## One from the book (question)

Now one from the book. This time you're on the buyer's side. Kim buys a quarter of an S corporation in August. They give you the number of the day, so be careful about who gets it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kim's share starts the day after
[left 54]
text @a1 $1,460,000 ÷ 365 = $4,000 a day
text @a3 365 - 221 = 144 days
table Kim's shares | Amount
- @a4 What she paid | $400,000
- @a2 Her quarter: 144 × $1,000 | 144,000
- (total) @a6 Basis on December 31 | $544,000
[right]
answers
- @x0 $400,000 ;; Leaves out her income
- @ok $544,000
- @x1 $545,000 ;; Gives her the day of the sale
- @x2 $765,000 ;; Gives her the whole year
```

[a1] The company makes $1,460,000, so that's $4,000 a day. Kim has a quarter of the shares, so she gets $1,000 a day. [a3] The sale is on day 221, and that day belongs to the seller. So she has the other 144. [a4] She starts with the $400,000 that she paid, [a2] and she adds $144,000 of income. [a6] [ok] That's $544,000. Now the wrong answers. [x0] $400,000 stops at the price. [x1] $545,000 gives her the day of the sale, and it's only off by one day. [x2] And $765,000 gives her income from before she owned anything.

## Where to go next (outro)

So the form that Faye got was right. She just didn't ask in time. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll sit on the reviewer's side of the desk. Somebody hands you a shareholder's basis form, and it's your job to find what's wrong with it. [date] See you there.
