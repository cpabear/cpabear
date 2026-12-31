---
number: 4.6
title: Paying for college: // which dollar pays which bill
subtitle: The same $27,000, with $2,500 back
bear: graduate
---

## One bill, three pots (hook)

```screen
# Which money should go first?
[left 42]
image university 1:1 w=430
[right]
table Felix's year | 2027
- @t Tuition, fees, and books | $15,000
- @r Room and board | 12,000
- (total) @b The bill | $27,000
--- @pots
# Three places to find $27,000
cards h=180
- @p1 ![gift-estate-vault] :award: Scholarship ;; $8,000
- @p2 ![roth-trad-buckets] :landmark: 529 plan ;; $40,000
- @p3 ![gift] :wallet: Ada's savings ;; Hers to spend
```

It's August of 2027. Felix has moved to a cheaper college, and the bill is here. [t] It's $15,000 for tuition, fees, and books, [r] and $12,000 for his room and his meals. [b] That's $27,000. [pots] [p1] He has an $8,000 scholarship. [p2] His grandmother, Rosa, set up a 529 plan for him, and there's $40,000 in it. [p3] And his mother, Ada, has some savings. The easy way is to pay everything that's left from the 529 plan. It's tax-free, and it's done in five minutes. [title] It would also cost Ada $2,500. In this video, we'll match each dollar to the part of the bill that it should pay.

## What each one covers (match)

```screen
# They don't all pay for the same things
table | Tuition and fees | Books | Room and board
- @s Tax-free scholarship | @s1 Yes | @s1 Yes | @s2 No
- @c College tax credit | @c1 Yes | @c1 Yes | @c2 No
- @p 529 plan | @p1 Yes | @p1 Yes | ==@p2 Yes==
text @once Each dollar of the bill ==@once2 counts only once==
```

Each kind of help has its own list. [s] [s1] A scholarship is tax-free when it pays for tuition, fees, and books. [s2] If it pays for his room, that part is income. [c] Then there's the credit for college costs. [c1] It counts the same three things, [c2] and never room and board. [p] [p1] A 529 plan covers those, [p2] and it also covers room and board, as long as he's in school at least half-time. So the 529 plan is the only one that can pay for his dorm without any tax. [once] And here's the rule that ties it together. [once2] You can't use the same dollar of the bill twice. If the scholarship paid for it, or the 529 plan did, it can't earn a credit.

## The plan (plan)

```screen
# Let the 529 plan pay for the dorm
[left 66]
stack max=27 Felix's bill: $27,000
- @b1 gray 15 $15,000 ;; Tuition, fees, and books
- @b2 gray 12 $12,000 ;; Room and board
stack max=27 Who pays it
- @s dark 8 $8,000 ;; Scholarship
- @c green 4 $4,000 ;; Savings
- @p gray 15 $15,000 ;; 529 plan
eq @sum From the 529 plan: $3,000 | + $12,000 | @free **= $15,000, tax-free**
[right]
image four-envelopes 1:1 w=370
```

So let's line them up. [b1] [b2] Here's the bill, in two parts. [s] The scholarship goes first, and it pays for $8,000 of the tuition. That leaves $7,000 of tuition and books. [c] Now Ada pays for $4,000 of that from her own savings. It feels wrong, with all that money in the 529 plan. But those are the dollars that earn the credit, and $4,000 is all that it needs. [p] Then the 529 plan pays for everything else. [sum] That's the last $3,000 of tuition and books, and all $12,000 for his room and meals. [free] So she takes out $15,000, and none of it is taxed.

## The credit (credit)

```screen
# $4,000 from savings brings back $2,500
[left 68]
table American opportunity credit | Ada's $4,000
- @a 100% of the first $2,000 | $2,000
- @b 25% of the next $2,000 | 500
- (total) @c The credit | $2,500
[right]
image foreign-tax-baskets 1:1 w=360
--- @inc
# Ada's credit fades out from $80,000
chart h=440 x=60..140 y=0..3000:1500 $ xt="60 $60K, 80 $80K, 90 $90K, 120 $120K, 140 $140K" right=200
- @l line gray 60,2500 80,2500 90,0 140,0
- @now dot green 70,2500 at=61.5,1960 ;; This year: $2,500
- @was dot dark 130,0 at=122,460 ;; Last year: $0
note @mj Married, filing jointly: $160,000 to $180,000 ;; @llc After 4 years, there's the lifetime learning credit
```

REG covered how the credit works, so here it is in one line. [a] It's 100% of the first $2,000, [b] and 25% of the next $2,000. [c] That's $2,500, and up to $1,000 of it comes back even if she owes no tax. If she'd paid it all from the 529 plan, she'd have no expenses left to claim. [inc] But check her income first. [l] Ada isn't married, so her credit starts to shrink at $80,000, and at $90,000 it's gone. [was] Last year, she made more than that, and she'd have gotten nothing. [now] This year she's working part-time, and she'll make $70,000, so she gets all of it. [mj] For a married couple who file together, the range is $160,000 to $180,000. And it's only for the first 4 years of college. [llc] After that, there's the lifetime learning credit, which is 20% of up to $10,000 for the whole family.

## Too much from the 529 (over)

```screen
# Only the growth can be taxed
[left 70]
stack max=40 Felix's 529 plan: $40,000
- @g1 gray 24 $24,000 ;; What Rosa put in: 60%
- @g2 green 16 $16,000 ;; Growth: 40%
table tight If Ada takes out $5,000 too much | Amount | Tax
- @x What Rosa put in | @x1 $3,000 | @x2 None
- @y Growth | @y1 $2,000 | @y2 Income
- @w Extra 10% on the growth | @w1 $200 | ==@w2 Waived==
[right]
image cabin 1:1 w=340
```

What if Ada takes out $20,000, not $15,000? Now $5,000 of it isn't covered by any part of the bill. Is all $5,000 taxed? [pause 1.5] No. [g1] Rosa put in $24,000, and she'd already paid tax on that. [g2] The other $16,000 is growth, and that's 40% of the account. Every withdrawal comes out in the same mix. [x] [x1] So $3,000 of the extra is just that money coming back, [x2] and it isn't taxed. [y] [y1] The other $2,000 is growth, [y2] and that's income. [w] Normally, there's also an extra 10% on the growth, [w1] and that would be $200. But Felix has a scholarship. [w2] The 10% doesn't apply up to the amount of a tax-free scholarship, and $5,000 is under his $8,000.

## Read the letter (letter)

```screen
# Not all of a scholarship is tax-free
[left 56]
doc Koala College ;; Award letter
- @a Tuition grant | $8,000
- (hl@m2) @m Meal allowance | $2,000
- (hl@j2) @j Lab work, required | $1,500
[right]
table Felix's income |
- @m3 Meals | $2,000
- @j3 Lab work | 1,500
- (total) @tot Taxable | $3,500
```

Now change one fact. Say that Felix's award letter has two more lines on it. [a] The $8,000 is for tuition, so that's tax-free. [m] The next line is $2,000 for meals. The college calls it a scholarship. Is it tax-free? [pause 1] [m2] No. It pays for food, [m3] so it's income. [j] Then there's $1,500 for helping in a lab, and everybody in his program has to do it. [j2] That's pay for work, no matter what the letter calls it. [j3] [tot] So Felix would have $3,500 of income. Two questions will get you through any of these. What does the money pay for, and does he have to work for it?

## If it isn't enough (more)

```screen
# Savings bonds and student loans
table | Savings bonds | Student loan
- @w The tax break | @w1 Interest is tax-free | @w2 Interest is deductible
- @f What it can pay for | @f1 Tuition and fees | @f2 The whole bill
- @n Who can't use it | @n1 Rosa, for Felix | @n2 A dependent
```

What if there wasn't a 529 plan? Families have two other places to go. [w] [w1] One is savings bonds, Series {EE|double E} or Series I. If Ada cashes hers in, and pays for college in the same year, the interest can be tax-free. [f] [f1] But only for tuition and fees. Books don't count, and neither does the dorm. [n] [n1] And it has to be for the owner, a spouse, or a dependent. So Rosa's own bonds wouldn't work for Felix. [w2] The other one is a student loan. [f2] It can pay for the whole bill, and later, up to $2,500 a year of the interest is deductible, unless their income is too high. [n2] Felix can't take that while his mother still claims him. So it's a small help, and it comes late.

## In order (recap)

```screen
# Match the bill, from the pickiest dollar down
[left 66]
recap
- @r1 Scholarship | @r1b Tuition, fees, and books
- @r2 Cash, up to $4,000 | @r2b More tuition, for the credit
- @r3 529 plan | @r3b What's left, and room and board
- @r4 Then check | @r4b No dollar of the bill used twice
[right]
image globe 1:1 w=360
```

So here's the order. [r1] The scholarship [r1b] goes to tuition, fees, and books. [r2] The next $4,000 comes from cash, [r2b] if the family's income is low enough for the credit. [r3] The 529 plan [r3b] picks up the rest, with the room and the meals. [r4] And before you finish, [r4b] make sure that nothing on the bill got used twice.

## One from the book (question)

Try this one from the chapter. Dana's money comes in several parts, like Felix's award letter. For each part, ask what it pays for, and whether Dana has to work for it. Then add up only what's taxed. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Dana is taxed on the room and the stipend
[left 54]
table Dana's money | Taxed
- @a Tuition and fees, $12,000 | $0
- @b Required books, $1,000 | 0
- @c Room and board | 7,000
- @d Teaching stipend | 5,000
- (total) @e Gross income | $12,000
[right]
answers
- @x1 $5,000 ;; Only the stipend
- @x2 $7,000 ;; Only the room and board
- @ok $12,000
- @x3 $13,000 ;; Taxes the books, too
```

[a] Tuition and fees are tax-free, [b] and so are the books, because the courses require them. [c] The $7,000 for room and board is income. [d] So is the $5,000 for teaching. It doesn't help that every student has to do it. [e] [ok] That's $12,000. [x1] $5,000 only counts the stipend, [x2] and $7,000 only counts the room and board. [x3] $13,000 taxes the books, and that's the one that people get wrong when they've forgotten the list.

## Where to go next (outro)

So it isn't only how much you have. It's which dollar goes where. [links] The full chapter is free on cpabear.com, along with more practice questions, and a simulation with education credits and student loan interest. [next] In the next video, Milo has a will that leaves everything to Ada, and an old form that says something else. We'll see which one wins. [date] See you there.
