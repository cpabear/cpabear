---
number: 12.8
title: Loans inside a family, // and the interest nobody paid
subtitle: A gift one way, and interest the other
bear: birthday-cake
links: Related Party Transactions: the chapter, its practice questions, and a simulation
---

## A loan, or a gift? (hook)

```screen
[left 44]
image farm-loan 4:3 ;; A Florida farm at sunrise, with a pickup truck by the gate and rows of crops behind it
[right]
# Is this loan a gift?
table The loans, 1971 to 1976 | Amount
- @a Son owes Paul, at least | $144,715
- @b And at most | $342,915
- @c Interest, on nearly all | $0
note @d The Supreme Court, 1984 ;; @d2 Yes, but only the use of the money
```

This is another real case. In the 1970s, Paul and Esther Dickman lent money to their son, Lyle, and to a farm company that the family owned. What Lyle owed Paul varied [a] from about $145,000 [b] to about $343,000. [c] Nearly all of the loans had no interest, and his parents could ask for the money back at any time. Then the IRS sent a bill for gift tax. For what? It was a loan, and he had to pay it back. [d] In 1984, the Supreme Court agreed with the IRS. [d2] The money itself wasn't the gift. But using it for free is worth something, and that was. [title] Today, there's a section of the law for this, {7872|seventy-eight seventy-two}. In this video, you'll use it on a family loan, and see who gets taxed on interest that nobody paid.

## The money goes around (loop)

```screen
# Two payments that never happened
svg h=556
<g style="font-size:44px">
<icon name="user-round" x="200" y="180" size="96" /><text x="200" y="336" text-anchor="middle" font-weight="500">Jack, the lender</text>
<g data-at="n"><icon name="user-round" x="1480" y="180" size="96" /><text x="1480" y="336" text-anchor="middle" font-weight="500">Nell, his daughter</text></g>
<path data-at="g" d="M290 180C560 60 1120 60 1380 174" stroke="var(--green)" stroke-width="5" stroke-dasharray="18 14" fill="none" />
<path data-at="g" d="M1374 146L1388 178L1354 186" stroke="var(--green)" stroke-width="5" fill="none" />
<path data-at="i" d="M1388 380C1120 494 560 494 300 384" stroke="var(--green)" stroke-width="5" stroke-dasharray="18 14" fill="none" />
<path data-at="i" d="M306 412L292 380L326 372" stroke="var(--green)" stroke-width="5" fill="none" />
<g data-at="g"><text x="840" y="44" text-anchor="middle">As if he gave her $9,600</text></g>
<g data-at="i"><text x="840" y="544" text-anchor="middle">As if she paid it back, as interest</text></g>
<g data-at="l"><text x="840" y="244" text-anchor="middle">A $240,000 loan with no interest</text></g>
<g data-at="r"><text x="840" y="314" text-anchor="middle">$240,000 × 4% <tspan data-at="f" font-weight="500">= $9,600</tspan></text></g>
</g>
```

Jack lends his daughter, Nell, some money to buy a sailboat. [n] [l] It's $240,000, with no interest, and he can ask for it back at any time. [r] The IRS publishes the lowest rate that it'll accept. It's called the applicable federal rate, and say that it's 4%. [f] So that's $9,600 a year that he didn't charge. You've seen what happens next, with a company and its owner. The law acts as if that money went around in a circle. [g] First, it's as if Jack gave Nell the $9,600. Between a company and an owner, that was a dividend. Here, it's a gift. [i] Then it's as if she paid it right back to him, as interest. And not one dollar has moved.

## Who pays for it? (taxed)

```screen
# Jack pays tax on money he never saw
table One year | Jack | Nell
- @g The gift | @g1 $9,600, given | @g2 Not income
- @i The interest | @i1 ==@i1+1 $9,600 of income== | @i2 No deduction
small @e The gift is under the $19,000 annual exclusion, if he gives her nothing else in 2026
```

So let's do both of their taxes. [g] Start with the gift. [g1] Jack gave her $9,600. [e] That's under the annual exclusion, so if it's his only gift to her this year, there's no gift tax. [g2] And Nell isn't taxed on a gift. [i] Then there's the interest. [i1] Jack has $9,600 of income, and he pays tax on it, even though he never got it. Can Nell deduct it? Only if it's a kind of interest that she could deduct anyway, such as on a mortgage, or an investment. This was for a sailboat, [i2] so no. That's why these loans surprise people. He was only being nice, and he's the one who gets the bill.

## What if she pays a little? (partial)

```screen
# Jack's interest income, either way
[left 58]
columns h=430 $ stacked
- (legend) green Nobody paid it
- (legend) gray Nell paid it
- @z No interest | 9600
- @o 1% interest | 7200 | 2400
[right]
eq @e1 4% - 1% | @e2 **= 3%**
eq @e3 $240,000 × 3% | @e4 **= $7,200**
note @t $9,600 of income ;; In both cases
```

What if she does pay him something? [z] With no interest, he had $9,600 of income, and nobody paid it. [o] Now say that he charges her 1%, and she really does pay it. That's $2,400. [e1] The rate's 4%, so he's [e2] 3% short. [e3] And 3% of $240,000 [e4] is $7,200. That's the part that goes around in the circle. [t] So Jack's income is still $9,600. Some of it is real this time, and the rest isn't. People often forget one or the other. They report only what was paid, or only what wasn't.

## Which rate? (rate)

```screen
# The rate depends on how long the loan is
svg h=330
<g style="font-size:44px">
<path d="M100 170H1540" stroke="var(--text)" stroke-width="3" />
<g data-at="s"><rect x="104" y="94" width="352" height="74" fill="var(--building)" /><text x="280" y="44" text-anchor="middle" font-weight="500">Short-term</text><text class="ax" x="280" y="296" text-anchor="middle">3 years or less</text></g>
<g data-at="m"><rect x="464" y="94" width="712" height="74" fill="var(--tint)" /><text x="820" y="44" text-anchor="middle" font-weight="500">Mid-term</text><text class="ax" x="820" y="296" text-anchor="middle">Over 3, up to 9 years</text></g>
<g data-at="g"><rect x="1184" y="94" width="352" height="74" fill="var(--building)" /><text x="1360" y="44" text-anchor="middle" font-weight="500">Long-term</text><text class="ax" x="1360" y="296" text-anchor="middle">Over 9 years</text></g>
<path d="M100 170V188" stroke="var(--text)" stroke-width="3" /><text x="100" y="236" text-anchor="middle">0</text>
<path d="M460 170V188" stroke="var(--text)" stroke-width="3" /><text x="460" y="236" text-anchor="middle">3</text>
<path d="M1180 170V188" stroke="var(--text)" stroke-width="3" /><text x="1180" y="236" text-anchor="middle">9</text>
</g>
table Terms of the loan | Which rate | When the gift counts
- @d He can ask at any time | @d1 Short-term | @d2 Year by year
- @t Five years, set in writing | @t1 Mid-term | @t2 All at once, at the start
```

Where does the 4% come from? The IRS puts out three rates every month. [s] The short-term one is for loans of 3 years or less. [m] The middle one goes up to 9 years, [g] and the long-term one is for anything longer. [d] What about Jack's loan? He can ask for it at any time, so it doesn't have a length. [d1] It uses the short-term rates, [d2] and you figure out the gift year by year. [t] But suppose that he gave her five years to pay it back. [t1] Then it's the middle rate. [t2] And for gift tax, all five years of free interest are one gift, at its present value, on the day that he makes the loan. His interest income still comes a year at a time.

## When the loan is small (small)

```screen
# Add up everything he has lent her
table Gift loans to Nell | The interest | The gift
- @a $10,000 or less | @a1 Ignored | @a2 Ignored
- @b Up to $100,000 | @b1 No more than her investment income | @b2 All of it
- @c Over $100,000 | @c1 All of it | @c2 All of it
small @x1 The first line is lost if she buys something that earns income
small @x2 The second is lost if avoiding tax is a main reason for the loan
```

You're probably thinking of somebody you've lent money to. Don't worry. The law leaves small loans alone. First, add up everything that he's lent her. [a] If it's $10,000 or less, [a1] [a2] you can usually ignore all of this. [x1] But that doesn't work if she buys something that earns income, such as stock. [b] Up to $100,000, there's a break on the interest. [b1] It can't be more than her net investment income for the year, such as dividends. And if she has $1,000 or less of that, you treat it as zero. So Jack might have no income at all. [x2] He can't use that if a main reason for the loan is to avoid tax. [b2] And look at the gift. It gets no break. [c] Over $100,000, [c1] [c2] everything counts.

## You try it (try)

```screen
# What does Jack report?
[left 56]
table A loan to Nell all year | Amount
- @l Loan, with no interest | $80,000
- @r Applicable federal rate | 4%
- @y1 Her investment income, year 1 | $700
- @y2 Her investment income, year 2 | $2,300
[right]
countdown Interest and gift, for each year
--- @done
# The interest has a limit, and the gift doesn't
[left 60]
table $80,000 × 4% = $3,200 | Year 1 | Year 2
- @n Her investment income | $700 | $2,300
- @i Jack's interest income | @i1 $0 | @i2 ==@i2+1 $2,300==
- @g Jack's gift to Nell | @g1 $3,200 | @g2 $3,200
[right]
note @w1 Year 1 ;; $1,000 or less is zero
note @w2 Year 2 ;; $2,300 is under $3,200
```

Let's make the loan smaller. [l] This time, it's $80,000, with no interest, and he can ask for it at any time. It's the only loan between them, and nobody's trying to avoid tax. [r] The rate is still 4%. [y1] In the first year, Nell has $700 of net investment income, [y2] and in the second, $2,300. For each year, how much interest does Jack report, and how big is the gift? [stop] Stop the video here, and work it out. [pause 8] [done] 4% of $80,000 is $3,200. That's where both years start. [n] [i] [w1] In the first year, she has less than $1,000, [i1] so his interest is zero. [w2] In the second, she's over that, so now there's a limit, [i2] and it's $2,300. [g] And the gift? [g1] [g2] It's $3,200 in both years. The break was only for income tax.

## Who's on the other side? (kinds)

```screen
# The first half of the circle has three names
svg h=460
<g style="font-size:44px">
<icon name="house" x="40" y="0" size="76" /><icon name="briefcase" x="40" y="160" size="76" /><icon name="chart-pie" x="40" y="320" size="76" />
<g data-at="a"><text x="150" y="54">To a child</text><text x="730" y="54" font-weight="500">Gift</text><text class="ax" x="1090" y="54">Gift tax rules</text></g>
<path class="gr" d="M150 118H1560" />
<g data-at="b"><text x="150" y="214">To an employee</text><text x="730" y="214" font-weight="500">Pay</text><text class="ax" x="1090" y="214">Company deducts it</text></g>
<path class="gr" d="M150 278H1560" />
<g data-at="c"><text x="150" y="374">To a shareholder</text><text x="730" y="374" font-weight="500">Dividend</text><text class="ax" x="1090" y="374">No deduction</text></g>
</g>
```

So the second half of that circle is always interest. It's the first half that changes, and it depends on who the borrower is. [a] When it's your child, it's a gift. [b] When a company lends to somebody who works there, it's pay. The company can deduct that, so it usually cancels out the interest income. [c] And when it lends to a shareholder, it's a dividend, as long as there are earnings and profits, and there's no deduction. So before you do any math, ask why this person got such a good deal.

## In order (recap)

```screen
# When a loan looks too kind
list numbers
- @r1 Add up the loans ;; $10,000, and then $100,000
- @r2 Find the missing interest ;; The federal rate, less what was charged
- @r3 Send it around the circle ;; Out as a gift, and back as interest
- @r4 Do two taxes ;; Income tax may have a limit, and the gift doesn't
```

So when a client says, "It's only a loan to my son," [r1] add up everything they've lent him. [r2] Find the interest that's missing. [r3] Send it around the circle, out as a gift and back as interest. [r4] And remember that you're doing two taxes. The limit is for one of them, and not for the other.

## One from the book (question)

Here's one from the chapter. This time, a company is lending to its owner, and they'd like to stay out of all this. Three of these sound like they'd work. Ask what each one really changes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# What each choice changes
answers
- @x1 Making it a demand loan... ;; Uses the short-term rate
- @x2 Making the loan payable... ;; Uses the short-term rate, too
- @x3 Keeping the loan at... ;; A line for sellers, not lenders
- @ok Charging interest at least... ;; No interest is missing
--- @more
# Set it up like a real loan
list
- @m1 A note, in writing
- @m2 Dates for the payments
- @m3 Payments that really happen
```

If it's a demand loan, you use the short-term rate, [x1] but you still use one. A shorter loan does the same thing. [x2] It changes which rate, and that's all. And $250,000 or less? That number's real, but it belongs somewhere else. It's for somebody who sells property, and lets the buyer pay later. [x3] It picks between two other sections. For a loan like this, the line that matters is $10,000. So what's left is to charge enough. [ok] If Bear charges at least the federal rate, there's no missing interest, and nothing goes around the circle. [more] And if you're helping them set it up, don't stop there. [m1] Put it in writing, [m2] with dates for the payments. [m3] And then make sure that he pays.

## The end of the series (outro)

And that's the last video in the TCP series. We started with Dana's stock options, and we've ended with interest that nobody paid. If there's a topic that you're still not sure about, go back to its video, and then do its questions. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with four family loans in it. [date] Good luck on the exam.
