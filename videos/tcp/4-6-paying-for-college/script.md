---
number: 4.6
title: Paying for college: // which dollar pays which bill
subtitle: The same $27,000, with $2,500 back
bear: graduate
voice: Boyd
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## One bill, three pots (hook)

```screen
# Paying for college: __@ti1* which dollar pays which bill?__
[left 42]
image university 1:1 w=450
[right]
table Felix's bill | 2027
- @t Tuition, fees, and books | $15,000
- @r Room and board | 12,000
- (total) @b The bill | ((@b2=black $27,000))
--- @pots
# There are __@ti2 three places__ to find the money
cards h=250
- @p1 ![graduate] A scholarship ;; __@p1b $8,000__
- @p2 ![coin-jar] A 529 plan ;; __@p2a For school costs__, // from Rosa: __@p2b $40,000__
- @p3 ![wallet] Savings ;; His mother Ada's own money
--- @easy
# The easy way __@ti3=yellow costs Ada $2,500__
[left 38]
image coin-jar 1:1 w=440
[right]
list plain
- @e1 Pay it all from the 529 plan: tax-free
- @e2 But then she gets __@e2b=yellow no credit__ for college
```

When you pay for college, [ti1] it matters which dollar pays for what. Let's see why. It's August of 2027, and Felix's bill is here. [t] It's $15,000 for tuition, fees, and books, [r] and $12,000 for his room and his meals. [b] That's [b2] $27,000. [pots] And there are [ti2] three places to find it. [p1] He has a scholarship, for [p1b] $8,000. [p2] His grandmother, Rosa, set up a 529 plan for him, which is [p2a] an account that's made for school costs, and there's [p2b] $40,000 in it. [p3] And his mother, Ada, has some savings of her own. [easy] [e1] The easy way is to pay everything that's left from the 529 plan. It's tax-free, and it takes five minutes. [e2] It would also [ti3] cost Ada a tax credit of $2,500, [e2b] so let's not do that. [title] In this video, we'll see [match] what each kind of money can pay for, [plan] and make a plan. Then we'll check [credit] the credit, [over] and see what happens if she takes out too much. [letter] We'll read a scholarship letter, [rules] go over the other rules for a 529 plan, [more] and look at savings bonds and student loans.

## What each one covers (match)

```screen
# Each kind of help has __@ti1 its own list__
table | Tuition and fees | Books | Room and board
- @s A tax-free scholarship | @s1 Yes | @s1 Yes | @s2 __@s3=yellow* No__
- @c The American opportunity credit | @c1 Yes | @c1 Yes | @c2 __@c3=yellow* No__
- @p A 529 plan | @p1 Yes | @p1 Yes | @p2 __@p3* Yes__
text @ht But only if he is in school __@ht2 at least half-time__
--- @one
# A dollar of the bill __@ti2=yellow counts only once__
[left 38]
image receipts 1:1 w=440
[right]
list plain
- @o1 Paid by the scholarship? // It can't __@o1b earn a credit__
- @o2 Paid by the 529 plan, tax-free? // It can't __@o2b earn a credit__, either
- @o3 So save some tuition for __@o3b Ada's own money__
```

Each kind of help has [ti1] its own list. [s] [s1] A scholarship is tax-free when it pays for tuition, fees, and books. [s2] If it pays for his room or his meals, [s3] that part is income. [c] Then there's the American opportunity credit, which is a tax credit for the first 4 years of college. [c1] It counts the same things, [c2] and [c3] never room and board. [p] [p1] A 529 plan covers all of those, [p2] and [p3] it covers room and board, too, [ht] as long as he's in school [ht2] at least half-time. So the 529 plan is the only one that can pay for his room with no tax. [one] And one more rule ties it all together. [ti2] You can't use the same dollar of the bill twice. [o1] If the scholarship paid for it, [o1b] it can't earn a credit. [o2] If tax-free money from the 529 plan paid for it, [o2b] it can't, either. [o3] So some of the tuition has to be paid with [o3b] Ada's own money.

## The plan (plan)

```screen
# The scholarship __@ti1 goes first__
stack max=27 Felix's bill: $27,000
- @b1 gray 15 $15,000 ;; Tuition, fees, and books
- @b2 gray 12 $12,000 ;; Room and board
stack @sa max=27 The $15,000 of tuition, fees, and books
- @s0 dark 8 $8,000 ;; Scholarship
- @s7 (hatch) 7 $7,000 ;; Still to pay
--- @own
# Next, $4,000 of __@ti4* Ada's own money__
[left 38]
image wallet 1:1 w=430
[right]
list plain
- @w1 It feels wrong, with __@w1b $40,000__ in the 529 plan
- @w2 But these dollars __@w2b earn the credit__
- @w3 And __@w3b $4,000__ is all that it needs
--- @who
# The 529 plan pays for __@ti5 everything else__
stack max=27 Who pays the $27,000
- @s dark 8 $8,000 ;; Scholarship
- @c green 4 $4,000 ;; Ada's savings
- @p gray 15 $15,000 ;; 529 plan
--- @sch
# Ada can take __@ti2* $15,000 out tax-free__
[left 64]
table What the 529 plan can pay for | 2027
- @k1 The whole bill | $27,000
- @k2 Paid by the scholarship | (8,000)
- @k3 Saved for the credit | (4,000)
- (total) @k4 Tax-free from the 529 plan | ((@k5* $15,000))
[right]
image calculator-tape 1:1 w=390
--- @ck
# And nothing is __@ti3 used twice__
table Who pays | Tuition, fees, and books | Room and board
- @m1 Scholarship | $8,000 | $0
- @m2 Ada's savings | 4,000 | 0
- @m3 529 plan | 3,000 | @m3b 12,000
- (total) @m4 The bill | $15,000 | $12,000
```

So let's make a plan. [b1] Here's the bill. It's $15,000 for tuition, fees, and books, [b2] and $12,000 for room and board. [ti1] The scholarship goes first. [sa] [s0] It pays for $8,000 of the tuition, [s7] and that leaves $7,000 of tuition and books. [own] Next, [ti4] Ada pays for $4,000 of that from her own savings. [w1] It feels wrong, with [w1b] $40,000 in the 529 plan. [w2] But those are the dollars that [w2b] earn the credit, [w3] and [w3b] $4,000 is all that it needs. [who] So that's [s] the scholarship, [c] and Ada's savings. [p] And the 529 plan pays for [ti5] everything else. [sch] So how much can she take out of it, with no tax? [k1] Start with the whole bill, $27,000. [k2] Take off the $8,000 scholarship. [k3] Take off the $4,000 that she's saving for the credit. [k4] And what's left is [k5] $15,000. [ti2] She can take that out tax-free. [ck] You can check it. [m1] The scholarship pays for $8,000 of tuition, [m2] Ada pays for $4,000, [m3] and the 529 plan pays for the last $3,000, [m3b] and all $12,000 for his room and meals. [m4] It all adds up, [ti3] and nothing is used twice.

## The credit (credit)

```screen
# $4,000 of savings __@ti1* brings back $2,500__
[left 62]
table The American opportunity credit | Ada's $4,000
- @a 100% of the first $2,000 | $2,000
- @b 25% of the next $2,000 | 500
- (total) @c The credit | ((@c2* $2,500))
list plain
- @rf Up to __@rf2 $1,000__ back, even with no tax to pay
- @nc All from the 529 plan: __@nc2=yellow no credit__
[right]
image tax-return 1:1 w=390
--- @inc
# But check __@ti2 her income__ first
svg h=420
<path d="M100 330H1560" stroke="var(--line)" stroke-width="3" />
<path d="M100 100H520L700 330H1560" fill="none" stroke="var(--text)" stroke-width="6" data-at="l" data-fx="fade" />
<g data-at="l"><text class="ax" x="0" y="60">The credit</text><text class="ax" x="1560" y="390" text-anchor="end">Her income</text></g>
<text data-at="l8" x="520" y="390" text-anchor="middle" font-weight="500" hl="l8">$80,000</text><text data-at="l9" x="710" y="390" text-anchor="middle" font-weight="500" hl="l9">$90,000</text>
<g data-at="was" data-fx="fade"><circle cx="1330" cy="330" r="13" fill="var(--text)" /><text x="1330" y="230" text-anchor="middle" font-weight="500">Last year: $130,000</text><text class="ax" x="1330" y="282" text-anchor="middle">No credit</text></g>
<g data-at="now" data-fx="fade"><circle cx="330" cy="100" r="13" fill="var(--green)" /><text x="330" y="170" text-anchor="middle" font-weight="500">This year: $70,000</text><text class="ax" x="330" y="222" text-anchor="middle">All $2,500</text></g>
text @mj Married, filing jointly: __@mj2 $160,000 to $180,000__
--- @llc
# After 4 years, there is __@ti3 a smaller credit__
[left 38]
image student 1:1 w=440
[right]
list plain
- @n0 The __@n0b lifetime learning credit__
- @n1 __@n1b 20%__ of up to $10,000, for the whole family
- @n1c At most $2,000, and __@n1d=yellow none is refunded__
- @n2 Any year of college, // or a class for work
- @n3 The __@n3b same income limits__
```

So what does that $4,000 earn? [a] The credit is 100% of the first $2,000, [b] and 25% of the next $2,000. [c] So [ti1] it's [c2] $2,500. [rf] And up to [rf2] $1,000 of that comes back to her, even if she owes no tax. [nc] If she'd paid it all from the 529 plan, [nc2] there'd be no credit at all. [inc] But [ti2] check her income first. [l] Ada isn't married, so her credit starts to shrink [l8] at $80,000, and [l9] at $90,000, it's gone. [was] Last year, she made $130,000, so she'd have gotten nothing. [now] This year, she's working part-time, and she'll make $70,000, so she gets all of it. [mj] For a married couple who file together, the range is [mj2] $160,000 to $180,000. [llc] And what if Felix has already used up his 4 years? Then there's [ti3] a smaller credit. [n0] It's called [n0b] the lifetime learning credit. [n1] It's [n1b] 20% of up to $10,000 of costs, for the whole family. [n1c] So it's $2,000 at most, and [n1d] none of it comes back if you owe no tax. [n2] It works for any year of college, or even one class for work, [n3] with [n3b] the same income limits.

## Too much from the 529 (over)

```screen
# What if Ada __@ti1=yellow takes out too much__?
[left 64]
stack max=20 She takes out $20,000
- @x1 gray 15 $15,000 ;; For the bill
- @x2 green 5 $5,000 ;; Not for the bill
text @xq Is __@xq2 all $5,000__ taxed?
[right]
image jar-over 1:1 w=390
--- @mix
# Every withdrawal __@ti2* is the same mix__
stack max=40 Felix's 529 plan: $40,000
- @g1 gray 24 $24,000 ;; What Rosa put in: __@g1b 60%__
- @g2 green 16 $16,000 ;; Growth: __@g2b 40%__
stack @y max=5 The extra $5,000
- @y1 gray 3 $3,000 ;; Rosa's money: no tax
- @y2 green 2 $2,000 ;; Growth: income
--- @ten
# The scholarship __@ti3* saves her the extra 10%__
[left 38]
image graduate 1:1 w=450
[right]
list plain
- @w1 Extra tax: 10% of the $2,000 // of growth, or __@w1b $200__
- @w2 But money taken out, up to a tax-free // scholarship, __@w2b skips it__
- @w3 $5,000 is under his __@w3b $8,000__
- @w4 She still owes __@w4b income tax__ on the growth
```

What if Ada [ti1] takes out $20,000? [x1] $15,000 of it is for the bill, so that part is tax-free. [x2] The other $5,000 isn't for anything on the bill. [xq] So is [xq2] all $5,000 taxed? It isn't, and here's why. [mix] Look inside the account. [g1] Rosa put in $24,000, which is [g1b] 60% of it, and she'd already paid tax on that money. [g2] The other $16,000 is growth, and that's [g2b] 40%. Every withdrawal comes out in [ti2] the same mix. [y] So split the extra $5,000 the same way. [y1] $3,000 is Rosa's money coming back, and it isn't taxed. [y2] $2,000 is growth, and that's income. [ten] Normally, there's an extra tax, too. [w1] It's 10% of the growth, so that would be [w1b] $200. But Felix has a scholarship, [ti3] and that saves it. [w2] Money that's taken out, up to the amount of a tax-free scholarship, [w2b] skips the extra 10%. [w3] And $5,000 is under his [w3b] $8,000. [w4] The regular [w4b] income tax on the growth is still owed, though.

## Read the letter (letter)

```screen
# Not every scholarship __@ti1=yellow is tax-free__
[left 58]
doc Koala College ;; Award letter
- @a Tuition grant | $8,000
- @m Meal allowance | $2,000
- (hl@j2) @j Lab work, required | $1,500
[right]
list plain
- @a2 Tuition: __@a3* tax-free__
- @m2 Meals: __@m3=yellow* income__
- @j3 Pay for work: __@j4=yellow* income__
- @tot Taxable: ((@tot2=black $3,500))
--- @ask
# Ask __@ti2* two questions__
[left 38]
image lab 1:1 w=450
[right]
list plain
- @q1 What does the money __@q1b pay for__?
- @q2 Does he have to __@q2b work for it__?
```

Now change one fact. Say that Felix's letter has two more lines on it. [a] The $8,000 is a grant for tuition, [a2] so that's [a3] tax-free. [m] The next line is $2,000 for meals. It's part of the same award, [m2] but it pays for food, so [m3] [ti1] it's income. [j] Then there's $1,500 for helping in a lab, and everybody in his program has to do it. [j2] That's pay for work, no matter what the letter calls it. [j3] So it's [j4] income, too. [tot] Altogether, Felix would have [tot2] $3,500 of income. [ask] So for any of these, [ti2] ask two questions. [q1] What does the money [q1b] pay for? [q2] And does he have to [q2b] work for it?

## More rules for a 529 plan (rules)

```screen
# Rosa's money __@ti1 was a gift__
[left 38]
image gift 1:1 w=430
[right]
list plain
- @h1 No federal __@h1b=yellow deduction__, // but some states give one
- @h2 It gets the __@h2b annual exclusion__
- @h3 She can put in __@h3b 5 years at once__: // 5 x $20,000 = __@h3c $100,000__ in 2027
--- @lf
# What if there's __@ti2 money left over__?
[left 38]
image jar-pour 1:1 w=430
[right]
list plain
- @u1 Change it to __@u1b another family member__
- @u2 Or move up to __@u2b $35,000__ to Felix's Roth IRA, // once the plan is __@u2c 15 years old__
- @u3 Or use it before college: up to __@u3b $20,000__ // a year, from kindergarten to 12th grade
```

There are a few more rules for a 529 plan. When Rosa put money in, [ti1] it was a gift to Felix. [h1] There's no federal [h1b] deduction for that, but some states give one. [h2] It does get the [h2b] annual exclusion. [h3] And she can choose to put in [h3b] 5 years of exclusions at once. At $20,000 a year, that's [h3c] $100,000 in 2027, with no taxable gift. [lf] And what if there's [ti2] money left over? [u1] The plan can be changed to [u1b] somebody else in the family. [u2] Or some of it can move to Felix's own Roth IRA, up to [u2b] $35,000 over his life, once the plan is [u2c] 15 years old. Each year, he can only move as much as the Roth limit allows. [u3] And for a younger child, it can pay for school before college, up to [u3b] $20,000 a year.

## If it isn't enough (more)

```screen
# Savings bonds can be tax-free, __@ti1 with a short list__
[left 38]
image bond 1:1 w=430
[right]
list plain
- @v1 Series EE or I, __@v1b cashed in that year__
- @v2 For __@v2b tuition and fees only__
- @v3 For the owner, a spouse, // or a dependent: __@v3b=yellow not a grandchild__
- @v4 The owner was __@v4b at least 24__ // when they were issued
- @v5 And it is gone __@v5b=yellow at a higher income__
--- @part
# Only __@ti2 part of the interest__ may be tax-free
table Ada cashes in bonds | 
- @z1 What she gets, with $3,000 of interest | $12,000
- @z2 Tuition and fees that she pays | $8,000
- @z3 The part that counts: 8,000 / 12,000 | 2/3
- (total) @z4 Tax-free interest: 2/3 of $3,000 | ((@z5* $2,000))
text @z6 The other __@z7=yellow $1,000__ is income
--- @ln
# A student loan helps __@ti3 later__
[left 38]
image loan 1:1 w=430
[right]
list plain
- @l1 Up to __@l1b $2,500__ of interest // is deductible each year
- @l2 The loan can pay for __@l2b the whole bill__
- @l3 __@l3b=yellow Not for a dependent__, or at a high income
- @l4 An employer can pay up to __@l4b $5,400__ // of it in 2027, tax-free
```

What if there wasn't a 529 plan? Families have two other places to go. [v1] One is savings bonds, Series {EE|double E} or Series I. If Ada [v1b] cashes hers in, and pays for college in the same year, the interest can be tax-free. [v2] But it's [ti1] only for [v2b] tuition and fees. Books don't count, and neither does his room. [v3] And it has to be for the owner, a spouse, or a dependent, [v3b] so Rosa's own bonds wouldn't work for Felix. [v4] The owner also had to be [v4b] at least 24 when the bonds were issued. [v5] And, like the credit, it goes away [v5b] when your income is too high. [part] So say that Ada pays this way. [z1] She gets $12,000 for her bonds, and $3,000 of that is interest. [z2] She pays $8,000 of tuition and fees. [z3] That's two thirds of what she got, so [ti2] two thirds of the interest is tax-free. [z4] And that's [z5] $2,000. [z6] The other [z7] $1,000 is income. [ln] The second place is a student loan, [ti3] and that one helps later. [l1] Up to [l1b] $2,500 a year of the interest is deductible, [l2] and the loan can pay for [l2b] the whole bill. [l3] But Felix can't deduct it [l3b] while his mother still claims him, and nobody can if their income is too high. [l4] And once he has a job, his employer can pay up to [l4b] $5,400 of his loan in 2027, tax-free.

## In order (recap)

```screen
# Start with __@ti1* the pickiest dollar__
recap
- @r1 :award: The scholarship | @r1b __@r1c* Tuition__, fees, and books
- @r2 :wallet: Savings, up to $4,000 | @r2b More tuition, __@r2c* for the credit__
- @r3 :piggy-bank: The 529 plan | @r3b What's left, and __@r3c* room and board__
- @r4 :list-checks: Then check | @r4b __@r4c* No dollar of the bill__ used twice
```

So here's the order. Start with [ti1] the pickiest dollar. [r1] The scholarship [r1b] goes to [r1c] tuition, fees, and books. [r2] The next $4,000 comes from savings, [r2b] [r2c] for the credit, if the family's income is low enough. [r3] The 529 plan [r3b] picks up what's left, [r3c] with the room and the meals. [r4] And before you finish, [r4b] make sure that [r4c] nothing on the bill got used twice.

## Where to go next (outro)

[links] So it isn't only how much you have. It's which dollar goes where. [next] In the next video, Milo has a will that leaves everything to Ada, and an old form that says something else. We'll see which one wins.
