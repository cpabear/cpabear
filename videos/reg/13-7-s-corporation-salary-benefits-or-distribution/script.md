---
number: 13.7
title: Salary, benefits, // or distribution
subtitle: What an owner takes home, and what it's called
bear: scale
links: S Corporation: the chapter, its practice questions, and a simulation
---

## The same $100,000 (hook)

```screen
# Why would anybody call it a salary?
table What Ruby calls it | She gets | Payroll taxes
- @sal Salary | $100,000 | @salx $15,300
- @dis Distribution | $100,000 | @disx $0
text @law It's her company, so ==@law+0.8 who says that she can't?==
```

Ruby owns all of Koala Inc., an S corporation, and she runs its climbing gym full time. This year, she takes $100,000 out of the company. [sal] If she calls it a salary, [salx] the payroll taxes come to $15,300, counting her half and Koala's half. [dis] If she calls it a distribution, [disx] they're zero. She'd get the same money, from the same bank account. [law] It's her company. So who's going to stop her? [title] In this video, you'll see where the line is, what happens when an owner goes over it, and why even her health insurance has a special rule.

## The income tax is a tie (tie)

```screen
# She is taxed on $100,000 either way
stack @one max=100000 If it is a salary
- @a1 green 100000 $100,000 ;; Wages, on her W-2
stack @two max=100000 If it is a distribution
- @b1 gray 100000 $100,000 ;; Business income, on her K-1
note @pay The difference is payroll taxes: 15.3% of wages ;; 12.4% for Social Security, and 2.9% for Medicare
```

First, let's see what she isn't saving. Say that Koala has $100,000 left before it pays Ruby, and leave the payroll taxes out of it for a minute. [one] If that's a salary, Koala deducts it, and has nothing left. [a1] She reports $100,000 of wages. [two] If it's a distribution, Koala can't deduct it. So $100,000 of business income passes through to her. [b1] She reports that, whether she takes the cash or not. For income tax, it's the same $100,000. [pay] The difference is payroll taxes. That's Social Security and Medicare, and together they're 15.3%. They're only on wages. Business income from an S corporation isn't wages, and it isn't self-employment income, so it doesn't pay them. That's a big reason why people choose an S corporation. If Ruby just owned the gym herself, she'd pay self-employment tax on the profit.

## A fair salary first (fair)

```screen
# Pay for the work comes first
svg h=530
<g data-at="f1"><text x="0" y="34" font-weight="500">All salary</text><text class="ax" x="0" y="80">Payroll taxes: $15,300</text></g>
<g data-at="f1b" data-fx="fade"><bar x="560" y="0" width="1120" class="green" /><text x="560" y="116" font-weight="500">$100,000 <tspan font-weight="400" fill="var(--quiet)">salary</tspan></text></g>
<g data-at="f2"><text x="0" y="214" font-weight="500">A fair salary first</text><text class="ax" x="0" y="260">Payroll taxes: $10,710</text></g>
<g data-at="f2b" data-fx="fade"><bar x="560" y="180" width="776" class="green" /><text x="560" y="296" font-weight="500">$70,000 <tspan font-weight="400" fill="var(--quiet)">salary</tspan></text></g>
<g data-at="f2c" data-fx="fade"><bar x="1344" y="180" width="336" class="gray" /><text x="1344" y="296" font-weight="500">$30,000 <tspan font-weight="400" fill="var(--quiet)">distribution</tspan></text></g>
<g data-at="f3"><text x="0" y="404" font-weight="500">No salary</text><text class="ax" x="0" y="450">$0, until the IRS looks</text></g>
<g data-at="f3b" data-fx="fade"><bar x="560" y="370" width="1120" class="gray" /><text x="560" y="486" font-weight="500">$100,000 <tspan font-weight="400" fill="var(--quiet)">distribution</tspan></text></g>
```

So here's the line. If you work for your own S corporation, it has to pay you reasonable compensation for that work, before you take distributions. [f1] Ruby could take all of it as salary, [f1b] and pay the most. [f2] But let's say that a fair salary for running a gym like this one is $70,000. [f2b] Then she takes $70,000 as wages. [f2c] The other $30,000 is what she earns as the owner, so it can be a distribution. It may get the QBI deduction, too, but we'll leave that out of this one. The payroll taxes are $10,710, and nobody has a problem with that. [f3] What she can't do is work all year, and take no salary. [f3b] That's what the IRS watches for.

## When the IRS changes it (irs)

```screen
# One label changes, and the rest follow
table Koala's year | As Ruby filed it | After the IRS
- @i1 Wages to Ruby | $0 | @i1b $70,000
- @i2 Business income, on her K-1 | 100,000 | @i2b 30,000
- @i3 Distributions | 100,000 | @i3b 30,000
- (hl@i4b+0.5) @i4 Payroll taxes | 0 | @i4b 10,710
```

Suppose that she tries it anyway, and the IRS wins. It takes $70,000 of those distributions, and calls it what it was, which is wages. Then a few things change. [i1] Her wages go from zero [i1b] to $70,000. [i2] Koala gets to deduct them, so the business income on her K-1 drops [i2b] to $30,000. [i3] And the distributions drop, too, [i3b] because $70,000 of them weren't distributions. If you add up her income, it's still $100,000, before any payroll taxes. [i4] But now they have to be paid, [i4b] on the $70,000. On the exam, don't forget that second row. People move the money to wages, and forget that Koala deducts it.

## Her health insurance (health)

```screen
# For benefits, she is treated like a partner
table Koala pays $12,000 for health insurance | An employee | Ruby
- @h1 Added to wages on the W-2 | @h1a No | @h1b $12,000
- @h2 Deducted on her own return | @h2a No | @h2b $12,000
- @h3 Group-term life insurance | @h3a Can be tax free | @h3b Taxed
- @h4 Meals and lodging at work | @h4a Can be tax free | @h4b Taxed
```

Now, the benefits. Koala pays $12,000 for each person's health insurance. For an employee who doesn't own any stock, that's tax free. But if you own more than 2% of an S corporation, you're treated like a partner. [h1] So the $12,000 isn't added to the employee's wages, [h1a] but it is added to Ruby's. [h1b] [h2] Then she can deduct it on her own return, as self-employed health insurance, [h2a] [h2b] as long as she isn't eligible for a plan from another employer. In and out, so for income tax it's a wash. The mistake is to do only half of it. [h3] Other benefits work like that, too, but without the deduction. An employee can get group-term life insurance tax free, [h3a] or meals and lodging at work. [h4] [h4a] For Ruby, [h3b] [h4b] they're both taxed.

## Who counts as an owner? (try)

```screen
# How much of this goes on a W-2?
[left 66]
table Who | Stock | Premiums
- @p1 Ruby | 95% | $12,000
- @p2 Max, her son | None | 6,000
- @p3 Jo, her sister | None | 8,000
- @p4 Theo, no relation | 2% | 5,000
- @p5 Ana, no relation | 3%, now 1% | 7,000
[right]
countdown
```

So who's over 2%? Let's say that a few years go by, and Koala has some other owners. All of these people work there, and Koala pays for their health insurance. [p1] There's Ruby. [p2] There's Max, her son. He doesn't own any stock. [p3] Neither does her sister, Jo. [p4] Theo isn't related to anybody, and he owns exactly 2%. [p5] And Ana had 3%, until she sold some of it in June. Now she has 1%. How much of these premiums has to be added to somebody's wages? [stop] Stop the video here, and work it out. [pause 8]

## Family counts, and so does one day (who)

```screen
# Three of the five are over 2%
svg h=440
<g data-at="w1"><icon name="user-round" x="130" y="0" size="90" class="green" /><text x="130" y="156" text-anchor="middle" font-weight="500">Ruby</text></g>
<g data-at="w1a"><text class="ax" x="130" y="204" text-anchor="middle">95%</text></g>
<g data-at="w1b"><text x="130" y="290" text-anchor="middle" font-weight="500">$12,000</text></g>
<g data-at="w2"><icon name="user-round" x="485" y="0" size="90" class="green" /><text x="485" y="156" text-anchor="middle" font-weight="500">Max</text></g>
<g data-at="w2a"><text class="ax" x="485" y="204" text-anchor="middle">His mother's</text></g>
<g data-at="w2b"><text x="485" y="290" text-anchor="middle" font-weight="500">$6,000</text></g>
<g data-at="w3"><icon name="user-round" x="840" y="0" size="90" class="gray" /><text x="840" y="156" text-anchor="middle" font-weight="500">Jo</text></g>
<g data-at="w3a"><text class="ax" x="840" y="204" text-anchor="middle">Only a sister's</text></g>
<g data-at="w3b"><text x="840" y="290" text-anchor="middle" font-weight="500">$0</text></g>
<g data-at="w4"><icon name="user-round" x="1195" y="0" size="90" class="gray" /><text x="1195" y="156" text-anchor="middle" font-weight="500">Theo</text></g>
<g data-at="w4a"><text class="ax" x="1195" y="204" text-anchor="middle">Exactly 2%</text></g>
<g data-at="w4b"><text x="1195" y="290" text-anchor="middle" font-weight="500">$0</text></g>
<g data-at="w5"><icon name="user-round" x="1550" y="0" size="90" class="green" /><text x="1550" y="156" text-anchor="middle" font-weight="500">Ana</text></g>
<g data-at="w5a"><text class="ax" x="1550" y="204" text-anchor="middle">3% until June</text></g>
<g data-at="w5b"><text x="1550" y="290" text-anchor="middle" font-weight="500">$7,000</text></g>
text @w6 Added to their wages: ==@w6+0.6 $25,000==
```

[w1] Ruby is easy. [w1a] [w1b] [w2] Max is the surprise. The law treats you as owning the stock of your husband or wife, your children, your grandchildren, and your parents. [w2a] So Max is treated as owning his mother's 95%, [w2b] and his $6,000 is wages. [w3] But a sister's stock doesn't count, [w3a] so Jo's insurance is still tax free. [w3b] [w4] Theo owns 2%, and the test is more than 2%, [w4a] so he's fine. [w4b] [w5] And Ana? She's at 1% now. [w5a] But if you're over 2% on any day of the year, it counts for the whole year, [w5b] so hers is wages, too. [w6] That's $25,000.

## All of it on one screen (recap)

```screen
# Paying an owner who works there
recap
- @r1 Salary | @r1b Comes first, and it has to be fair
- @r2 Distribution | @r2b No payroll taxes, no deduction
- @r3 Health insurance | @r3b Wages, then her own deduction
- @r4 More than 2% | @r4b Family counts, on any day
```

Let's go over it. [r1] The salary comes first, [r1b] and it has to be fair pay for the work. [r2] After that, she can take distributions. [r2b] They don't have payroll taxes, and the company doesn't get a deduction. [r3] Her health insurance [r3b] goes into her wages, and then she deducts it. [r4] And that's for anybody over 2%, [r4b] counting close family, on any day of the year.

## Your turn (question)

Now you try one from the book. Lin owns all of Panda. He gets paid a fair salary, and he takes the rest as a distribution. How much of it has Social Security and Medicare taxes? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one part of Lin's $200,000 is wages
[left 50]
columns h=290 $
- @w green Wages | 90000
- @d gray Distribution | 110000
[right]
answers
- @x1 $0 ;; Skips the wages, too
- @ok $90,000
- @x2 $110,000 ;; Taxes the wrong part
- @x3 $200,000 ;; Treats him like a sole proprietor
```

[w] Lin's wages are $90,000, and the question says that's reasonable. [ok] Social Security and Medicare taxes are on wages, so $90,000 is the answer. [d] The other $110,000 passes through to him as business income. He pays income tax on it, but not those. [x1] $0 would be right if nothing he got was wages. But he works there, and he's paid like anybody else. [x2] $110,000 has it backward. [x3] And $200,000 is what you'd get if Lin just owned the business himself, with no corporation. Then all of his profit would be self-employment income.

## Where to go next (outro)

So when an owner works in the business, pay for the work first. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on pay and benefits. [next] In the next video, Koala's tax return is almost ready to send, and the software has a list of complaints. We'll clear them, one at a time. [date] See you there.
