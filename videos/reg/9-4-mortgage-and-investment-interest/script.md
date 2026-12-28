---
number: 9.4
title: Mortgage and // investment interest
subtitle: What the money was for, and how much of it counts
bear: chart
voice: Rob
spoken: shine
links: Adjustments and Deductions: the chapter, practice questions, and a simulation
---

## What was the money for? (hook)

```screen
# Interest: __@ti1* what was the money for__?
cards h=220
- @a ![house] Your home ;; __@a1 Often deductible__
- @b ![shares] Investments ;; __@b1 Up to a limit__
- @c ![wallet] Personal things ;; __@c1=yellow* Usually not__
--- @irs
# In 2018, the IRS __@ti2 had to explain it__
[left 36]
image builder 1:1 w=460
[right]
text @q "... interest on a home equity loan used to // __@q1=line build an addition__ to an existing home // is __@q2=line typically deductible__ ..."
text @r "... interest on the same loan used to pay // personal living expenses, such as // __@r1=line credit card debts, is not__"
small IRS, news release IR-2018-32, February 21, 2018
--- @num
# How many people __@ti3 deduct it__?
table For 2023 | Returns | Interest deducted
- @n1 Home mortgage interest | __@n1b 11.7 million__ | ((@n1c $172 billion))
- @n2 Investment interest | __@n2b 845,000__ | ((@n2c $36 billion))
text @n3 Both are __@n3b* itemized deductions__
small IRS, Publication 4801, tax year 2023, estimates
```

When you borrow money, you pay interest, and sometimes you can deduct it. It depends on [ti1] what the money was for. [a] If it was for your home, you [a1] often can. [b] If it was for investments, you can, [b1] up to a limit. [c] And if it was for something personal, you usually [c1] can't. [irs] In 2018, a new law had confused many homeowners, so the IRS [ti2] had to explain it. [q] If a home equity loan [q1] builds an addition, the interest is [q2] typically deductible. [r] If the same loan pays off [r1] credit cards, it isn't. [num] How many people [ti3] deduct interest? [n1] For 2023, about [n1b] 11.7 million returns deducted home mortgage interest, about [n1c] $172 billion of it. [n2] For investment interest, it was only about [n2b] 845,000 returns, and [n2c] $36 billion. [n3] And all of them itemized, because both kinds are [n3b] itemized deductions. [title] In this video, we'll see [home] which home loans count, [over two] and what happens when they're too large. Then we'll look at [points] points, [pmi] and mortgage insurance. After that, we'll [invest] borrow money to invest, [choice] make a choice about the tax on it, and [all] add up a whole year for two homes.

## Which home loans count (home)

```screen
# Clara and Boris __@ti1 bought a house__
[left 40]
image couple 1:1 w=500 | @cl Clara | @bo Boris
[right]
big @bt In 2022, with a large loan
list plain
- @bk The bank __@bk2 can take the house__ // if they do not pay
- @sc So the loan is __@sc2* secured by the home__
--- @stp
# A home loan has __@ti2 two tests__ to pass
stairs
- @q1 Is it __@q1b secured // by the home__? | @q1n No > Not home interest
- @q2 Did it __@q2b buy, build, // or improve it__? | @q2n No > Not home interest
- @q3 (end) __@q3b Acquisition // debt__
--- @hm
# It can be __@ti3 two homes__, but not three
cards h=220
- @h1 ![house] The main home ;; __@h1b Yes__
- @h2 ![cabin] One other home ;; __@h2b Yes__
- @h3 ![apartments] A third one ;; __@h3b=yellow* No__
--- @use
# One __@ti4 home equity loan__, used three ways
cards h=230
- @u1 ![sunroom] A new sunroom ;; __@u1b* Home interest__
- @u2 ![card] Old credit card debt ;; __@u2b=yellow* Personal interest__
- @u3 ![car] A car ;; __@u3b=yellow* Personal interest__
--- @chg
# What if the loan is __@ti5 not on this house__?
table The money builds the sunroom, and the loan is | Home interest?
- @g0 Secured by the house | Yes
- @g1 Secured by nothing | __@g1c=yellow No__
- @g2 Secured by the cabin | __@g2c=yellow No__
text @g3 The loan has to improve __@g3b* the same home that secures it__
```

This is [cl] Clara, and this is [bo] Boris. [bt] In 2022, they [ti1] bought a house, and most of the money came from a bank. [bk] If they don't pay, the bank [bk2] can take the house. [sc] That's what it means when a loan is [sc2] secured by the home. [stp] For its interest to count, a home loan has to pass [ti2] two tests. [q1] Is it [q1b] secured by the home? [q1n] If not, it's out. [q2] And did the money [q2b] buy, build, or substantially improve that home? [q2n] If not, it's out, too. [q3] A loan that passes both is called [q3b] acquisition debt. [hm] It can be [ti3] two homes. [h1] That's your [h1b] main home, [h2] and [h2b] one other, such as a cabin. [h3] A third one [h3b] doesn't count. [use] Now say that they borrow another $100,000 against the house. The bank calls that [ti4] a home equity loan. [u1] If it builds a sunroom, it's [u1b] home interest. [u2] If it pays off credit cards, it's [u2b] personal. [u3] And if it buys a car, it's [u3b] personal, too. [chg] What if they build the sunroom, but the loan is [ti5] not on this house? [g0] [g1] A loan that's secured by nothing [g1c] fails the first test. [g2] A loan on their cabin [g2c] fails, too. [g3] It has to improve [g3b] the same home that secures it.

## A loan over the limit (over)

```screen
# There is __@ti1* a limit__ on the debt
[left 40]
image height-bar 1:1 w=520
[right]
big @l1 ((@l1b $750,000))
list plain
- @l2 For __@l2b* all the home loans together__
- @l3 On separate returns: __@l3b $375,000__ each
--- @s0
# So the interest is __@ti2* cut in the same place__
stack @s0 max=900000 What they owe: $900,000, on average
- @s1 green 750000 __@s1b $750,000__ ;; Counts
- @s2 (hatch) 150000 __@s2b $150,000__ ;; Over the limit
stack @i0 max=54000 Their interest for 2026: $54,000
- @i1 green 45000 __@i1b $45,000__ ;; Deducted
- @i2 (hatch) 9000 __@i2b=yellow $9,000__ ;; Lost
eq @e1 $54,000 × __@e1b ($750,000 ÷ $900,000)__ | @i1 = $45,000
--- @nb
# The neighbor deducts __@ti3 all of it__
[left 40]
image twin-houses 1:1 w=520 up=170 | @nb1 Nate
[right]
table | Clara and Boris | Nate
- @n1 Loan | $900,000 | $900,000
- @n2 Interest | $54,000 | $54,000
- @n3 Deducted | $45,000 | __@n3b $54,000__
- @n4 Signed in | 2022 | __@n4b* May 2017__
--- @tl
# __@ti4 The day of the loan__ sets the limit
timeline pad=0 0..24
- @tl year gray 0..12 2017
- @tl year gray 12..24 2018
- @t1 11.5 ^ w=420 __@t1b* December 15, 2017__
- @t2 span gray 0..11.5 __@t2b Up to $1,000,000__
- @t3 span green 11.5..24 __@t3b Up to $750,000__
text @t4 On separate returns, __@t4b half of either one__
```

There's also [ti1] a limit. [l1] For most loans today, interest counts on up to [l1b] $750,000 of debt. [l2] That's for [l2b] all of your home loans together, [l3] and if a married couple files separately, it's [l3b] $375,000 each. [s0] Clara and Boris owe more than that. Their average balance in 2026 is $900,000. [s1] So [s1b] $750,000 counts, [s2] and [s2b] $150,000 is over the limit. What happens to the interest? [ti2] You cut it in the same place. [i0] They paid $54,000. [e1] Multiply it by [e1b] the share of the loan that counts, [i1] and they deduct [i1b] $45,000. [i2] The other [i2b] $9,000 is lost. [nb] Now look next door. [nb1] That's Nate. [n1] He owes the same amount, [n2] and pays the same interest. [n3] But he deducts [ti3] all of it, the whole [n3b] $54,000. Why? [n4] He signed in [n4b] May 2017. [tl] [ti4] The day of the loan sets the limit. [t1] A loan made on or before [t1b] December 15, 2017, [t2] keeps an older limit of [t2b] $1 million. [t3] After that date, it's [t3b] $750,000. [t4] And both of them are [t4b] cut in half for separate returns.

## Two loans, one limit (two)

```screen
# They build __@ti1 the sunroom__
[left 40]
image sunroom 1:1 w=520
[right]
table The second loan, on the house |
- @b1 What they borrow | __@b1b $100,000__
- @b2 Interest in 2026 | __@b2b $8,000__
text @b3 It improves the home, so __@b3b it counts__
--- @ad
# Add the loans __@ti2* before you cut__
table | They owe | Interest
- @a1 Mortgage | $900,000 | $54,000
- @a2 Sunroom loan | 100,000 | 8,000
- (total) @a3 Together | __@a3b=black $1,000,000__ | __@a3c=black $62,000__
- (total) @a4 __@a4a 75% counts__ | $750,000 | ((@a4b $46,500))
--- @tr
# Do not give __@ti3=yellow each loan its own limit__
columns h=360 $ bare lines=2
- @w1 gray Cut one, add the other // __@w1b=yellow $53,000__ | 53000
- @w2 green Add first, then cut // __@w2b $46,500__ | 46500
--- @sm
# So what did __@ti4 the new loan__ add?
stack max=8000 They paid $8,000 more interest
- @m1 green 1500 __@m1b $1,500__ ;; More deducted
- @m2 (hatch) 6500 __@m2b=yellow $6,500__ ;; Lost
text @m3 If the money had bought a car, they would deduct __@m3b* $45,000, as before__
```

What if they do build [ti1] that sunroom? [b1] They borrow [b1b] $100,000 more against the house, [b2] and the interest is [b2b] $8,000. [b3] It improves the home, so [b3b] it counts. [ad] Now there are two loans, but only one limit, so [ti2] add them first. [a1] There's the mortgage, [a2] and there's the new loan. [a3] Together, they owe [a3b] $1 million, and paid [a3c] $62,000. [a4] $750,000 is [a4a] 75% of that, so they deduct 75% of the interest, [a4b] $46,500. [tr] The common mistake is to give [ti3] each loan its own limit. [w1] If you cut the mortgage alone, and then add all $8,000, you get [w1b] $53,000. [w2] But the right answer is [w2b] $46,500. [sm] And look at what [ti4] the new loan did. They paid $8,000 more in interest, [m1] and only [m1b] $1,500 more is deducted. [m2] The other [m2b] $6,500 is lost. [m3] If they'd bought a car with the money, that loan would be out, and they'd be [m3b] back at $45,000.

## Points on a loan (points)

```screen
# __@ti1 Points__ are interest, paid early
[left 40]
image closing-day 1:1 w=500
[right]
list plain
- @p1 Paid to the bank __@p1b on the first day__
- @p2 Usually, for __@p2b a lower rate__
- @p3 Normally deducted // __@p3b* over the life of the loan__
--- @wh
# To buy a main home, it is __@ti2* all at once__
buckets h=210
- @w1 ![house] To buy, build, or improve // your main home
  - @w1 Deducted __@w1b in the year you pay__
  - @w2 If __@w2b points are normal there__, // and so is the amount
- @w3 ![cabin] To refinance, or to // buy a second home
  - @w3 __@w3b* A little each month__
--- @ex
# You refinance, and pay __@ti3 $7,200 of points__
table A 15-year loan, from April 1 |
- @x1 Months in the loan | 180
- @x2 Points for each month: $7,200 ÷ 180 | __@x2b $40__
- @x3 Months in the first year | __@x3b 9__
- (total) @x4 Deducted in the first year | ((@x4b $360))
--- @so
# What if you __@ti4 sell the home__ after 5 years?
stack max=7200 The points: $7,200
- @y1 gray 2400 __@y1b $2,400__ ;; Deducted by then
- @y2 green 4800 __@y2b $4,800__ ;; Deducted in the year you pay off the loan
```

A new loan may also come with [ti1] points. [p1] That's money you pay the bank [p1b] on the first day, [p2] usually to get [p2b] a lower rate. So it's really interest, paid early. [p3] Normally, you deduct it [p3b] over the life of the loan. [wh] But there's an exception. [w1] If the loan is to buy, build, or improve your main home, you deduct [ti2] all of the points [w1b] in the year you pay them, [w2] if [w2b] points are normal in that area, and so is the amount. [w3] If you're refinancing, or it's for a second home, you deduct [w3b] a little each month. [ex] Say you refinance on April 1, for 15 years, and pay [ti3] $7,200 of points. [x1] That's 180 months, [x2] so it's [x2b] $40 a month. [x3] The first year has [x3b] nine of them, [x4] and you deduct [x4b] $360. [so] What if you [ti4] sell the home after five years, and pay off the loan? [y1] By then, you've deducted [y1b] $2,400. [y2] The other [y2b] $4,800 comes off in the year of the sale.

## Mortgage insurance (pmi)

```screen
# __@ti1 Mortgage insurance__ counts again
[left 38]
image bank-umbrella 1:1 w=480
[right]
list plain
- @m1 It protects __@m1b the bank__, // and the owner pays for it
- @m2 __@m2b* From 2026__, it counts as // home interest again
- @m3 But it goes away __@m3b as income goes up__
--- @fd
# Above $100,000, you lose __@ti2* 10% at a time__
blocks 10
- @f4 green 6
- @gone gray 4
table AGI of $103,200, and premiums of $1,500 |
- @f1 Over $100,000 by | __@f1b $3,200__
- @f2 Steps of $1,000, or part of one | __@f2b* 4__
- @gone Lost | __@f3b=yellow 40%__
- (total) @f4 Deducted: 60% of $1,500 | ((@f4b $900))
--- @ed
# Even __@ti3 one dollar__ makes a step
table AGI | Lost | Deducted
- @d1 $100,000 | None | $1,500
- @d2 $100,001 | __@d2b=yellow 10%__ | $1,350
- @d3 $109,001 | __@d3b=yellow 100%__ | $0
small @d4 On separate returns, it starts at __@d4b $50,000__, with steps of $500
```

Some owners also pay for [ti1] mortgage insurance. [m1] It protects [m1b] the bank, in case they stop paying. [m2] Starting [m2b] in 2026, it counts as home interest again. [m3] But the deduction goes away [m3b] as your income goes up. [fd] Say your AGI is $103,200, and you paid $1,500 for the insurance. [f1] You're [f1b] $3,200 over the line, which is $100,000. You lose [ti2] 10% for every $1,000, or part of $1,000. [f2] So that's [f2b] four steps, [gone] and [f3b] 40% is lost. [f4] You deduct [f4b] $900. [ed] Watch the edges here, because even [ti3] one dollar makes a step. [d1] At exactly $100,000, you keep it all. [d2] One dollar more costs you [d2b] 10%. [d3] And from $109,001, [d3b] nothing's left. [d4] On separate returns, it starts at [d4b] $50,000, with steps of $500.

## Borrowing to invest (invest)

```screen
# Some Charles Schwab customers __@ti1 borrow to invest__
[left 36]
image shares 1:1 w=440
[right]
list plain
- @sc1 Schwab __@sc1b lends them money__
- @sc2 The loan is secured by // __@sc2b the shares and bonds in their accounts__
- @sc3 That is __@sc3b* a margin loan__
--- @gr
# In one year, those loans __@ti6 grew by a third__
columns h=300 $
- (legend) gray Margin loans to Schwab's customers, in billions
- @y1 End of 2024 | ((@y1b=black 84))
- @y2 End of 2025 | ((@y2b 112))
text @sq The money can buy "additional securities," // or pay for "__@sq1=line short-term financial needs__"
small Charles Schwab, annual report (Form 10-K), 2025, rounded
--- @na
# Nate uses __@ti2 a margin loan__ to invest
[left 40]
image laptop 1:1 w=500 | @na1 Nate
[right]
table Nate's investments in 2026 |
- @v1 Interest he pays | __@v1b $11,000__
- @v2 Bond interest he gets | __@v2b $4,500__
- @v3 Short-term gains | 2,500
- @v4 __@v4b Qualified dividends__ | 3,000
- @v5 Long-term gains | 6,000
--- @ic
# The limit is __@ti3* net investment income__
buckets h=200
- @c1 ![coins] Counts: ((@c1b $7,000))
  - @c2 Taxable interest: $4,500
  - @c3 Short-term gains: $2,500
  - @c4 Less __@c4b any deductible expenses__
- @c5 ![scale] Left out: $9,000
  - @c6 Qualified dividends, // and long-term gains
  - @c7 They already get __@c7b=yellow* a lower rate__
--- @po
# The rest __@ti4* waits for next year__
[left 38]
image pitcher 1:1 w=480
[right]
stack max=11000 Nate's interest: $11,000
- @o1 green 7000 __@o1b $7,000__ ;; Deducted in 2026
- @o2 (hatch) 4000 __@o2b $4,000__ ;; Carried forward
text @o3 It can wait __@o3b* as long as it has to__
--- @ny
# So 2027 starts with __@ti5 $4,000__
table Nate | 2026 | 2027
- @z1 Interest he pays | $11,000 | $5,000
- @z2 Carried from the year before | | 4,000
- (total) @z6 Together | $11,000 | __@z2b=black $9,000__
- @z3 Net investment income | $7,000 | $8,000
- (total) @z4 Deducted | $7,000 | ((@z4b $8,000))
- @z5 Carried forward | $4,000 | __@z5b $1,000__
```

Now, what if you borrow [ti1] to invest? [sc1] Charles Schwab, the broker, [sc1b] lends money to its customers. [sc2] A mortgage is secured by the house, and this loan is secured by [sc2b] the shares and bonds in their accounts. [sc3] That's called [sc3b] a margin loan. [gr] [y1] At the end of 2024, Schwab's customers owed about [y1b] $84 billion on those loans. [y2] A year later, it was [y2b] $112 billion, [ti6] a third more. [sq] The money can buy more investments, but it can also pay for [sq1] short-term needs. So here, too, ask what the money was for. [na] [na1] Nate has [ti2] a margin loan, too, and he spends all of it on investments that he pays tax on. [v1] The interest is [v1b] $11,000. [v2] His investments pay [v2b] $4,500 of interest, [v3] and he has a short-term gain, [v4] some [v4b] qualified dividends, [v5] and a long-term gain. [ic] The limit here isn't on the loan. It's his [ti3] net investment income. [c2] The interest he gets counts, [c3] and so does the short-term gain. [c4] Take off [c4b] any deductible expenses, and he has none. [c1] So he has [c1b] $7,000. [c5] [c6] The qualified dividends and the long-term gain are left out, [c7] because they already get [c7b] a lower rate. [po] So he deducts [o1] [o1b] $7,000. [o2] The other [o2b] $4,000 isn't lost. [ti4] It waits for next year, [o3] and it can wait [o3b] as long as it has to. [ny] So in 2027, he starts with [ti5] that $4,000. [z1] He pays $5,000 more, [z2] [z6] which makes [z2b] $9,000. [z3] His income is $8,000 that year, [z4] so he deducts [z4b] $8,000, [z5] and [z5b] $1,000 moves on again.

## Nate has a choice (choice)

```screen
# Nate can __@ti1* choose the higher rate__
[left 38]
image signpost 1:1 w=460
[right]
list plain
- @k1 An election: he pays __@k1b ordinary rates__ // on $4,000 of his long-term gain
- @k2 Then that $4,000 __@k2b counts__
- @k3 So he deducts __@k3b* all $11,000__ now
--- @cs
# What does __@ti2 the choice__ do?
table On that $4,000 of gain | No choice | He chooses
- @s1 Tax on the gain, at __@s1a 15% or 24%__ | __@s1c $600__ | __@s1b=black $960__
- @s2 Tax saved by $4,000 more interest | 0 | __@s2b (960)__
- (total) @s3 Tax for 2026 | $600 | ((@s3b $0))
- @s4 Interest carried to 2027 | $4,000 | __@s4b=yellow $0__
text @s5 It works for __@s5b qualified dividends__, too
```

If Nate doesn't want to wait, he has [ti1] a choice, which the exam calls an election. [k1] He can pay [k1b] ordinary rates on part of that long-term gain. [k2] Then that part [k2b] counts as investment income. [k3] He only needs $4,000, and then he deducts [k3b] all $11,000 now. [cs] What does [ti2] the choice do? [s1] Say his gains are taxed at [s1a] 15%, and his other income at 24%. The tax on that $4,000 goes from [s1c] $600 to [s1b] $960. [s2] But $4,000 more of interest saves him [s2b] $960. [s3] So for 2026, the $600 of tax becomes [s3b] zero. [s4] What he gives up is the $4,000 for 2027, because now [s4b] nothing moves on. [s5] And the same choice works for [s5b] qualified dividends.

## What everybody deducts (all)

```screen
# __@ti1=yellow Personal interest__ gets nothing
cards h=220
- @r1 ![card] Credit cards
- @r2 ![cash] A personal loan
- @r3 ![too-late] Charges for // paying late
- @r4 ![commuter] A car loan ;; __@r4b* A separate rule__, // for some new cars
--- @fi
# The whole year, __@ti2 for both houses__
table Interest for 2026 | Paid | Deducted
- (label) @f1 Clara and Boris
- @f1 Two home loans | $62,000 | ((@f1b $46,500))
- @f2 Credit cards | 1,800 | __@f2b=yellow 0__
- (label) @f3 Nate
- @f3 A home loan from 2017 | $54,000 | ((@f3b $54,000))
- @f4 A margin loan | 11,000 | ((@f4b 7,000))
```

That leaves [ti1] personal interest, and you can't deduct it. [r1] That's credit cards, [r2] a personal loan, [r3] and what you're charged for paying late. [r4] A car loan is personal, too, but through 2028, there's [r4b] a separate deduction for some new cars, which is in the video on adjustments. [fi] So here's the whole year [ti2] for both houses. [f1] On their two home loans, Clara and Boris deduct [f1b] $46,500 out of $62,000. [f2] For their credit cards, [f2b] nothing. [f3] Nate deducts [f3b] all of his home interest, because his loan is from 2017. [f4] And for his margin loan, it's [f4b] $7,000, unless he makes that choice.

## Six questions for a loan (recap)

```screen
# Can you deduct the interest?
recap
- @r1 :search: What did the money pay for? | __@k1* How you used it__, not the loan's name
- @r2 :house: Is it a home loan? | __@k2* The same home__ has to secure it
- @r3 :scissors: Is it over the limit? | Add the loans, and __@k3* cut the interest__
- @r4 :calendar-days: Are there points? | __@k4* All now__, to buy a main home
- @r5 :chart-line: Is it for investments? | Up to __@k5* net investment income__
- @r6 :credit-card: Is it personal? | __@k6=yellow* Usually nothing__
```

So here's how to look at any loan. [r1] Don't go by its name. What counts is [k1] how the money was used. [r2] For a home loan, the money has to buy, build, or improve [k2] the same home that secures it. [r3] If the loans are over the limit, add them up, and [k3] cut the interest in the same proportion. [r4] Points are deducted [k4] all at once to buy a main home, and slowly for most other loans. [r5] For investments, stop at [k5] net investment income, and carry the rest. [r6] And for anything personal, it's usually [k6] nothing.

## Where to go next (outro)

The bank gives a loan its name, but what you do with the money decides the tax. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you correct somebody's Schedule A. [next] In the next video, we'll stay on that form, with gifts to charity, and the damage from a disaster. [date] See you there.
