---
number: 9.4
title: Mortgage and // investment interest
subtitle: What the money was for, and how much of it counts
bear: chart
---

## Two houses, one difference (hook)

```screen
[left 44]
image twin-houses 4:3 ;; Two neighbors, a brown bear and a panda, each on the porch of an identical small house, looking across the fence at each other's mail
[right]
# Same house, same loan, same interest
table | Grace | Walt
- @a Loan | $1,000,000 | $1,000,000
- @b Interest | $56,000 | $56,000
- (hl@why) @c Deducted | $42,000 | $56,000
```

Grace and Walt live next door to each other. Their houses are the same, and so are their loans. [a] Each of them owes a million dollars, [b] and each of them paid $56,000 of interest in 2026. [c] Walt can deduct all of it. Grace can deduct $42,000. [why] They're both single, they both itemize, and nobody made a mistake. The only thing that's different is the day they signed. [title] In this video, you'll see which loans count, where the line is, and what happens to the interest when a loan goes over it. Then we'll do the same for money that's borrowed to invest.

## What was the money for? (use)

```screen
# The loan has to be for this home
flow
- @q1 Is it secured by the main home, or one other? | No > Not home interest
- @q2 Did it buy, build, or improve that home? | @q2+0.8 No > Not home interest
- @q3 (end) It is home interest
--- @line
# Three home equity loans, and only one counts
table Each one is $50,000, on the house | Home interest?
- @k :hammer: A new kitchen | @k2 Yes
- @c :credit-card: Paying off credit cards | @c2 No
- @s :plane: A trip to Japan | @s2 No
```

Start with what counts at all. There are two questions. [q1] First, is the loan secured by your main home, or by one other home? If you have a house, a cabin, and a condo, the third one is out. [q2] Second, what did you do with the money? It has to buy, build, or substantially improve the home that secures the loan. [q3] If it passes both, it's home interest. The second question is where people slip, because of home equity loans. [line] Say that Grace borrows another $50,000 against her house. [k] If she puts in a new kitchen, [k2] it counts. [c] If she pays off her credit cards, [c2] it doesn't. [s] And if she takes a trip to Japan, she'll have a good time, [s2] but it still doesn't count. The bank calls all three of them a home equity loan. The name doesn't matter. Follow the money.

## Over the line (limit)

```screen
# Cut the interest where you cut the loan
stack @loan max=1000000 Grace's loan
- @in green 750000 $750,000 ;; Counts
- @out (hatch) 250000 $250,000 ;; Over
stack @int max=56000 Her interest
- @iin green 42000 $42,000 ;; Deducted
- @iout (hatch) 14000 $14,000 ;; Lost
eq @eq $56,000 × ($750,000 ÷ $1,000,000) | @eq2 **= $42,000**
--- @date
# The day the loan began sets the line
table When you borrowed | The most debt that counts
- @old By December 15, 2017 | $1,000,000
- @new After that | $750,000
- @mfs Married, filing separately | Half of either one
```

Now the line. [loan] Grace owes $1,000,000. [in] Interest counts on up to $750,000 of debt, [out] so $250,000 is over. What do you do with the interest? [int] You cut it in the same place. [eq] Three quarters of the loan is under the line, so she gets three quarters of the interest. [iin] [eq2] That's $42,000, [iout] and the other $14,000 is lost. The balance here is the average for the year, because she's paying the loan down. [date] So why does Walt get all of it? [old] He signed on December 8, 2017. Loans up to December 15 of that year keep the old line, a million dollars. [new] Grace signed five weeks later, and the line had moved to $750,000. [mfs] And if a married couple files separately, each of them gets half.

## Your turn with an addition (try)

```screen
# How much interest can they deduct?
[left 62]
table Rosa and Phil, a joint return | Balance | Interest
- @f1 Mortgage, from 2021 | $800,000 | $38,000
- @f2 Home equity loan, for a new wing | $200,000 | $14,000
[right]
countdown
--- @work
# Both loans count, so add them first
[left 62]
table | Balance | Interest
- @w1 Mortgage | $800,000 | $38,000
- @w2 Home equity loan | 200,000 | 14,000
- (total) @w3 Together | $1,000,000 | $52,000
- (total) @w4 75% counts | $750,000 | $39,000
[right]
list plain
- (x) @x1 $35,625 ;; Left out the new wing
- (x) @x2 $49,625 ;; Cut only the mortgage
```

Here's one with two loans. [f1] Rosa and Phil bought their house in 2021. They owe $800,000, and paid $38,000 of interest. [f2] Then they borrowed $200,000 more against the house, and built a new wing. The interest on that was $14,000. How much can they deduct together? [stop] Stop the video here, and work it out. [pause 8] [work] The new wing improves the house, so both loans count. [w1] [w2] That means they share one line. [w3] Together, they owe a million, and the interest is $52,000. [w4] $750,000 of it is under the line, so they get 75%, or $39,000. [x1] If you got $35,625, you left out the second loan. [x2] And $49,625 is what you get when you cut the mortgage down, and then add all of the other interest. There's one limit for everything, and not one for each loan.

## Points and insurance (extras)

```screen
# Points: all at once, or a little each month
table A 15-year loan from July 1 | To buy the home | To refinance it
- @p0 Points paid | $5,400 | $5,400
- @p15 Deducted over | @buy One year | @refi 180 months
- @mo A month | | $30
- (total) @six Deducted for 2026 | $5,400 | $180
--- @pmi
# Mortgage insurance fades out above $100,000
blocks 10
- @keep green 6
- @gone gray 4
table If AGI is $103,200 | For 2026
- @calc Over $100,000 by | $3,200
- @step Steps of $1,000 | 4
- @calc2 Lost, at 10% a step | 40%
- (total) @prem Deducted, if the premiums are $1,500 | $900
```

Two smaller things come with a mortgage. One is points. That's money you pay the bank on the first day, to get a lower rate. [p0] Say it's $5,400, on a 15-year loan. [p15] [buy] If the loan is to buy or improve your main home, you usually deduct all of it this year. If you're refinancing, you spread it over the loan. [refi] That's 180 months, [mo] or $30 each. [six] The loan started on July 1, so 2026 gets six of them, $180. A loan on a second home is spread out, too. [pmi] The other one is mortgage insurance, and it counts again, starting in 2026. [keep] But it fades out. You lose 10% for every $1,000 of AGI above $100,000, and part of a thousand counts as a whole one. [calc] So at $103,200, [step] that's four steps, [gone] [calc2] and 40% is gone. [prem] $1,500 of premiums turns into $900.

## Borrowing to invest (invest)

```screen
# Investment interest stops at investment income
columns h=540 $
- @paid gray Interest he paid | 9000
- @inc green Net investment income | 6000
- @q gray Qualified dividends | 4000
--- @elect
# What does not fit moves to next year
table Walt's $9,000 of interest | As it is | If he chooses
- @i1 Net investment income | $6,000 | @j1 $9,000
- @ded Deducted in 2026 | $6,000 | @j2 $9,000
- @car Carried to 2027 | $3,000 | @j3 $0
```

Now for the other kind. Walt also borrows from his broker to buy stocks and bonds. [paid] In 2026, that costs him $9,000 of interest. For this kind, there's no limit on the loan. The limit is what his investments earned. [inc] He has $6,000 of taxable interest, after any expenses that he can deduct. [q] He also has $4,000 of qualified dividends, but those don't count. They're already taxed at a lower rate. [elect] [i1] So with $6,000 of income, [ded] he deducts $6,000, [car] and carries the other $3,000 to next year. It never expires. Walt does have a choice. He can say, tax $3,000 of those dividends at the regular rate. [j1] Then his investment income is $9,000, [j2] and he deducts everything now. [j3] What he gives up is the lower rate on that $3,000. Long-term gains work the same way. And what about credit cards, or a loan for a vacation? That's personal interest, and none of it counts.

## Three questions for any loan (recap)

```screen
# Can you deduct the interest?
recap
- @r1 What was the money for? | @r1 This home, or an investment
- @r2 When did the home loan begin? | @r2 Sets the line: $750,000 or $1,000,000
- @r3 Is the balance over the line? | @r3 Cut the interest the same way
- @r4 Is it an investment? | @r4 Up to net investment income
- @r5 Is it for anything personal? | @r5 None of it counts
```

So here's how to look at any loan. [r1] Follow the money. [r2] If it's a home, look at the day the loan began, and find the line. [r3] Add up the loans, and if they're over, cut the interest in the same proportion. [r4] If it's an investment, stop at the investment income, and carry the rest. [r5] And if it's for something personal, like that trip, none of it counts.

## Your turn (question)

Here's one from the book. Ben and Carla have a large mortgage, and a second loan on the same house. Before you touch a number, ask what each loan was for, and when it began. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Drop the car, and then cut the interest
[left 60]
table Ben and Carla | Amount
- @a Interest on the mortgage | $60,000
- @b Share that counts: 750 ÷ 1,200 | 62.5%
- (total) @c Deducted | $37,500
- @d Interest on the car | $0
[right]
answers
- @ok $37,500
- @x1 $40,500 ;; Adds the car
- @x2 $50,000 ;; The old line
- @x3 $60,000 ;; No line at all
```

Start with the second loan. [d] It's secured by the house, but it bought a car. So that $3,000 is personal interest, and it's out. There's a newer deduction for interest on a car loan, but that loan has to be secured by the car. [a] The mortgage bought the house, so its $60,000 counts. But they borrowed in 2022, so the line is $750,000, [b] and that's 62.5% of the balance. [c] $60,000 times 62.5% is $37,500. [ok] That's the answer. [x1] $40,500 puts the car loan back in. [x2] $50,000 uses the million-dollar line, and that's only for loans made by December 15, 2017. [x3] And $60,000 has no line at all.

## Where to go next (outro)

So before you deduct any interest, follow the money. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you fix somebody's draft of Schedule A. [next] In the next video, we'll go farther down that form, with gifts to charity, and a storm. [date] See you there.
