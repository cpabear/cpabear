---
number: 8.4
title: In or out: damages, gifts, // and canceled debt
subtitle: Money that isn't pay, and which of it is taxed
bear: birthday-cake
voice: Boyd
spoken: shine
links: Gross Income: the chapter, practice questions, and a simulation
---

## Money that isn't pay (hook)

```screen
# Money can come from __@ti1 outside a job__
cards h=220
- @a ![gavel] Damages // from a lawsuit
- @b ![gift] A gift
- @c ![loan] A debt that // is canceled
text @key The question each time: __@key2* is it income?__
--- @mc
# __@mc1 A jury's award__, __@ti2 cut by the judge__
logo mcdonalds
[left 38]
image hot-coffee 1:1 w=480
[right]
table For a customer who was burned |
- @m1 To make up for her burns | ((@m1b=black $160,000))
- @m2 To punish the company | ((@m2b $480,000))
- (total) @m3 In all | $640,000
small Liebeck v. McDonald's Restaurants, // state court in New Mexico, 1994
--- @tx
# One award, and __@ti3 two answers__
stack max=640000 If she had been paid the judge's figures
- @t1 gray 160000 __@t1b=black $160,000__ ;; Tax free
- @t2 green 480000 __@t2b $480,000__ ;; Income
list plain
- @t3 They settled in private, so nobody else // knows what was paid
- @t4 And __@t4b=yellow* no court decided the tax__
```

Sometimes, you get money that [ti1] isn't from a job. [a] It could be damages from a lawsuit. [b] It could be a gift. [c] Or somebody could cancel a debt that you owe. [key] So [key2] is it income? [mc] Here's a famous one. In 1994, [mc1] a jury said that McDonald's should pay a customer who was badly burned by its coffee, and then [ti2] the judge cut the award. [m1] That left [m1b] $160,000 to make up for her burns, [m2] and [m2b] $480,000 to punish the company, [m3] or $640,000 in all. [tx] Had she been paid the judge's figures, there would be [ti3] two answers. [t1] The first [t1b] $160,000 would be tax free. [t2] The other [t2b] $480,000 would be income. [t3] But they settled in private, so nobody else knows what was paid, [t4] and [t4b] no court ever decided the tax. [title] In this video, we'll start with [rule] the rule for all of it. Then we'll split up damages [hurt] with an injury, [calm] and without one. We'll look at [gifts] gifts and life insurance, and [debt short other] at debts that are canceled. At the end, we'll add up [year] a whole year.

## In, unless a rule lets it out (rule)

```screen
# Start with __@ti1* everything is in__
fork
- @f1 Did it make you richer? ;; Not a loan, because you owe it back | @f1n No > Not income
- @f2 Is there a rule that __@f2b lets it out__? | @f2y Yes > Not income
- @f3 (end) Then __@f3b it is income__
--- @no
# A lot of things have __@ti2=yellow no rule__ to let them out
cards h=200
- @u1 ![envelope] Unemployment // pay
- @u2 ![prize-bicycle] A prize ;; __@u2b What it is worth__
- @u3 ![card-table] Gambling // winnings
- @u4 ![torn-contract] Alimony ;; Papers from // __@u4b before 2019__
--- @gm
# You can __@ti3 break even__, and still be taxed
bridge h=380 $
- @g1 (start) Won | 5000
- @g2 90% of the // $5,000 lost | -4500
- @g3 (total) Still taxed | ((@g3b 500))
list plain
- @g2 Starting in 2026, 90% of the losses count
- @g4 And they only count __@g4b=yellow* if you itemize__
```

There's one rule for all of it. [ti1] Everything's in, unless a rule lets it out. [f1] So first, did the money make you richer? [f1n] A loan doesn't, because you have to pay it back. [f2] Then, is there a rule that [f2b] lets it out? [f2y] If there is, it's not income. [f3] And if there isn't, [f3b] it is. [no] A lot of things have [ti2] no rule to help them. [u1] Unemployment pay is all income. [u2] So is a prize, almost always, at [u2b] what it's worth, even if it isn't cash. [u3] So are gambling winnings. [u4] And so is alimony, if the divorce papers are from [u4b] before 2019. If they're newer, it isn't. [gm] Gambling has a trap. Say that you [ti3] win as much as you lose. [g1] You won $5,000, and you lost $5,000. [g2] Starting in 2026, only 90% of the losses count, so that's $4,500. [g3] You didn't make a dollar, and you're still taxed on [g3b] $500. [g4] And that's if you itemize. [g4b] If you don't, the losses don't count at all.

## Damages, with an injury (hurt)

```screen
# A ladder breaks __@ti1 under Carl__
[left 38]
image carl 1:1 w=480 | @ca Carl
[right]
big He washes windows
list plain
- @l1 He breaks his leg
- @l2 The ladder's maker // __@l2b knew about the problem__
- @l3 So Carl gets a settlement
--- @hh
# The maker pays him __@h4b $200,000__
[left 38]
image ladder 1:1 w=480
[right]
table What it is for |
- @h1 For his broken leg | $120,000
- @h2 For the wages he lost | 30,000
- @h3 To punish the company | 50,000
- (total) @h4 In all | $200,000
--- @sp
# Ask __@ti2* what the money is for__
stack max=200000 Carl's $200,000
- @s1 gray 120000 __@s1b=black $120,000__ ;; The leg: out
- @s2 gray 30000 __@s2b=black $30,000__ ;; Wages: out
- @s3 green 50000 __@s3b $50,000__ ;; Punishment: in
text @s4 He lost those wages __@s4b* because of the injury__, so they go with it
--- @og
# Money to punish is __@ti3 always in__
[left 38]
image courthouse 1:1 w=480
[right]
big @o1 A family won ((@o1b $10 million)) // in punitive damages
list plain
- @o2 They paid the tax, // and __@o2b asked for it back__
- @o3 The Supreme Court __@o3b=yellow* said no__
small O'Gilvie v. United States, // U.S. Supreme Court, 1996
--- @md
# One part can __@ti4 come back in__
buckets h=200
- @d1 ![hospital] Last year
  - @d1 He __@d1b deducts__ his medical bills
- @d2 ![check] This year
  - @d2 The settlement __@d2b pays for them__
  - @d3 So that part __@d3b* is income__
small @d3b As far as the deduction lowered his tax
```

First, damages. [ca] Carl washes windows. One day, [ti1] a ladder breaks under him, [l1] and so does his leg. [l2] The ladder's maker [l2b] knew about the problem. [l3] So Carl sues, and they settle. [hh] [h1] He gets $120,000 for his broken leg, [h2] $30,000 for the wages that he lost while it healed, [h3] and $50,000 to punish the company. [h4] That's [h4b] $200,000. [sp] Now ask [ti2] what each part is for. [s1] The [s1b] $120,000 is for a physical injury, and that's out. [s2] What about the [s2b] $30,000? Wages are normally taxed. [s4] But he lost these [s4b] because of the injury, so they're out. [s3] The [s3b] $50,000 is in. [og] Money that's meant to punish is called punitive damages, and it's [ti3] always in, even when somebody was hurt. [o1] One family won [o1b] $10 million of it from a company. [o2] They paid the tax, and then they [o2b] asked for it back. [o3] The Supreme Court [o3b] said no. That money was there to punish, not to make up for an injury. [md] And watch for one part that can [ti4] come back in. [d1] Say that Carl [d1b] deducted his medical bills last year, [d2] and this year, the settlement [d2b] pays for them. [d3] He already had a tax break on those, so now that part [d3b] is income, as far as the deduction lowered his tax.

## Damages, with no injury (calm)

```screen
# Glen was fired, but __@ti1 not hurt__
[left 38]
image glen 1:1 w=480 | @gl Glen
[right]
table He wins his case |
- @n1 The pay that he missed | $40,000
- @n2 Emotional distress | 25,000
- @n3 To punish the company | 15,000
- (total) @n4 All of it is in | ((@n4b $80,000))
--- @gr
# The same words, __@ti2 two answers__
table What it is for | With a physical injury, // or a sickness | Without one
- @w1 Lost wages | Out | __@w1b* In__
- @w2 Emotional distress | Out | __@w2b* In__
- @w3 To punish | __@w3b* In__ | __@w3c* In__
text @w4 Still out: __@w4a what he paid to treat the distress__, __@w4b* if he never deducted it__
```

[gl] Now here's Glen. He was fired for a reason that the law doesn't allow, and he sued. But he [ti1] wasn't hurt. [n1] He gets $40,000 for the pay that he missed, [n2] $25,000 for emotional distress, [n3] and $15,000 to punish the company. [n4] There's no physical injury, so all [n4b] $80,000 is income. [gr] Put the two of them side by side, because the exam likes [ti2] the same words in a different case. [w1] Lost wages are out if a physical injury or a sickness caused them. Without one, [w1b] they're in. [w2] Emotional distress works the same way. If it comes from the injury, it's out. If it comes from losing a job, [w2b] it's in. [w3] And punitive damages are [w3b] in, [w3c] every time. [w4] There's one small exception for Glen. Say that he [w4a] paid a doctor to treat the distress. The money that covers it is out, [w4b] if he never deducted it.

## Gifts, and what people leave (gifts)

```screen
# A gift is out, but __@ti1 what it earns__ is in
buckets h=200
- @e1 ![will] From his aunt: $30,000
  - @e2 An inheritance: __@e2b* out__
- @e3 ![bank] What the bank pays on it: $900
  - @e4 Interest: __@e4b* in__
--- @li
# She also had __@li2 life insurance__
buckets h=200
- @p1 ![check] $100,000, all at once
  - @p1 __@p1b* Out__
- @p2 ![calendar] $28,000 a year, for 4 years
  - @p2 That is __@p2b $112,000__ in all
  - @p3 So __@p3b* $12,000 is interest__
--- @l0
# Life insurance is out, but __@ti2 interest__ is in
eq @l1 $100,000 ÷ 4 payments | @l1+0.8 = ((@l2=black $25,000))
stack @l3 max=28000 What he gets each year: $28,000
- @l4 gray 25000 $25,000 ;; Insurance: out
- @l5 green 3000 __@l5b $3,000__ ;; Interest: in
--- @bu
# What if somebody __@ti3=yellow bought__ the policy?
bridge h=430 $
- @b1 (start) Paid at // the death | 100000
- @b2 Price of // the policy | -25000
- @b3 Premiums // after that | -10000
- @b4 (total) Income | ((@b4b 65000))
--- @sc
# A scholarship can be __@ti4 a little of both__
table For a student who is earning a degree | Out | In
- @c1 Tuition | $12,000 |
- @c2 Books that the classes require | 1,000 |
- @c3 A room, and meals | | __@c3b=yellow* $7,000__
- (total) @c4 Together | $13,000 | $7,000
text @c5 Pay for the student's work: __@c5b* in, too__
```

Next, gifts. [e1] The same year, Carl's aunt dies, and she leaves him $30,000. [e2] Gifts and inheritances are [e2b] out. [e3] But he puts it in the bank, and [ti1] it earns $900. [e4] That's interest, so it's [e4b] in. [li] She also had [li2] life insurance. [p1] If Carl takes the $100,000 all at once, [p1b] none of it's taxed. [p2] But he takes 4 yearly payments of $28,000, which comes to [p2b] $112,000. [p3] So the insurance company's paying him [p3b] $12,000 of interest. [l0] To tax it, [l1] split the $100,000 over the 4 payments, [l2] and it's $25,000 a year. [l3] So from each payment, [l4] $25,000 is the insurance, and it's out. [l5] The other [l5b] $3,000 is [ti2] interest. [bu] What if an investor had [ti3] bought that policy from her? Then it's treated as an investment. [b1] The investor gets $100,000, [b2] and takes off the $25,000 price [b3] and $10,000 of premiums. [b4] The other [b4b] $65,000 is income. [sc] And a scholarship can be [ti4] a little of both. [c1] Tuition is out, [c2] and so are the books that the classes require. [c3] But money for [c3b] a room and meals is in, [c4] so here, $7,000 is taxed. [c5] And if the school pays the student to teach or to help in a lab, that's pay, [c5b] and it's in, too.

## When a debt is canceled (debt)

```screen
# Why is a canceled debt __@ti0 income__?
stack max=100 You borrow $100
- @bb1 gray 60 __@bb1b=black $60__ ;; You pay it back
- @bb2 green 40 __@bb2b $40__ ;; You keep it
text @bb3 When you borrowed it, it was not income, // because __@bb3b* you owed it back__
--- @kir
# Pay back less, and __@ti1 you are richer__
[left 38]
image sawmill 1:1 w=480
[right]
big @k0 Kirby Lumber, in 1923
list plain
- @k1 It borrowed __@k1b=black about $12 million__, // by selling bonds
- @k2 It bought some back, // for ((@k2b $137,521)) less
- @k3 The Supreme Court: it // "made __@k3b=line a clear gain__"
small United States v. Kirby Lumber Co., // U.S. Supreme Court, 1931
--- @cd
# Carl's credit card __@ti2 works the same way__
[left 38]
image card 1:1 w=480
[right]
table After the accident |
- @r1 He owed the bank | $9,000
- @r2 It agreed to take | 6,000
- (total) @r3 Canceled, and income | ((@r3b $3,000))
--- @fm
# The bank sends __@ti3 Form 1099-C__
[left 38]
image form 1:1 w=480
[right]
table For 2023 |
- @q1 Forms sent | 5.5 million
- @q2 Debt that was canceled | ((@q2b=black $26.6 billion))
text @q3 It does not mean // that __@q3b=yellow* all of it is taxed__
small IRS, Publication 5385, tax year 2023
```

Now, debt. When one's canceled, no money comes in. So why is it [ti0] income? Say that you borrow $100. [bb1] You pay back [bb1b] $60, [bb2] and the bank lets you keep [bb2b] $40. [bb3] It wasn't income when you borrowed it, because [bb3b] you owed it back. Now you don't. [kir] There's an old case about that. [k0] In 1923, Kirby Lumber [k1] borrowed [k1b] about $12 million by selling bonds. [k2] Then it bought some of them back for [k2b] $137,521 less. [ti1] So it was richer. [k3] The Supreme Court said that it made [k3b] a clear gain, and that's income. [cd] The same goes for [ti2] Carl. [r1] He owed $9,000 on a credit card, [r2] and the bank agreed to take $6,000. [r3] The other [r3b] $3,000 is income. [fm] The bank reports it on [ti3] {Form 1099-C|Form ten ninety-nine C}, and he gets a copy. [q1] For 2023, there were about 5.5 million of those, [q2] for [q2b] $26.6 billion. [q3] But a form doesn't mean that [q3b] it's all taxed, because some debt has a rule that lets it out.

## If you owe more than you own (short)

```screen
# Hope's bank cancels __@ti1 $50,000__
[left 38]
image hope 1:1 w=480 | @ho Hope
[right]
table Just before that |
- @i1 What she owes | $330,000
- @i2 What she owns is worth | 300,000
- (total) @i3 She is short by | ((@i3b $30,000))
text @i4 That is called being __@i4b* insolvent__
--- @j0
# Only __@ti2* what she is short__ is out
stack max=50000 The $50,000 that was canceled
- @j1 gray 30000 __@j1b=black $30,000__ ;; Out
- @j2 green 20000 __@j2b $20,000__ ;; Income
eq @j3 After it: owns $300,000 - owes $280,000 | @j3+1 = ((@j4 $20,000))
--- @x0
# What if __@ti3 she owes__ more, or less?
table She owes | Short by | Out | In
- @x1 $290,000 | $0 | $0 | __@x1b $50,000__
- @x2 $330,000 | $30,000 | $30,000 | __@x2b $20,000__
- @x3 $380,000 | $80,000 | __@x3c $50,000__ | __@x3b $0__
text @x4 What is out can never be __@x4b=yellow* more than what was canceled__
--- @y0
# In __@ti4 bankruptcy__, there is no limit
buckets h=200
- @y1 ![gavel] In a bankruptcy case
  - @y2 __@y2b* All $50,000__ is out
- @y3 ![letter] The bank just agrees to it
  - @y4 Only __@y4b* what she is short__
```

[ho] This is Hope. She has a small bookstore, and business is bad, so [ti1] her bank cancels $50,000 of her loan. [i1] Just before that, she owes $330,000 in all. [i2] And everything she owns is worth $300,000. [i3] So she's short by [i3b] $30,000. [i4] That's called being [i4b] insolvent. [j0] There's a rule for that, but it only lets out [ti2] what she's short. [j1] So [j1b] $30,000 is out, [j2] and [j2b] $20,000 is income. [j3] Now she owes $280,000, and she owns $300,000. [j4] So the bank left her $20,000 ahead, and that's the part that's taxed. [x0] What if [ti3] she owed something else? [x1] At $290,000, she isn't short at all, so [x1b] all $50,000 is in. [x2] At $330,000, it's [x2b] what we just did. [x3] And at $380,000, she's short by $80,000. So [x3c] all $50,000 is out, [x3b] and nothing's taxed. [x4] What's out can't be [x4b] more than what was canceled. [y0] What if she's in [ti4] bankruptcy? [y1] Say that she files a case, and the debt is canceled there. [y2] Then [y2b] all $50,000 is out, and it doesn't matter how short she is. [y3] But if the bank just agrees to cancel it, with no case, [y4] then only [y4b] what she's short is out.

## Debts with rules of their own (other)

```screen
# For a home loan, __@ti1 check the date__
timeline pad=0 0..24
- @z0 year gray 0..12 2025
- @z0 year gray 12..24 2026
- @z1 span gray 0..12 __@z1b Can be out__
- @z2 span green 12..24 __@z2b In, with two exceptions__
- @z3 12 January 1, 2026
list plain
- @z4 It is out if it was __@z4b* agreed to in writing__ before 2026
- @z5 It is out if the owner is insolvent, __@z5b* in any year__
--- @v0
# Some other debts __@ti2 can be out__, too
table The debt | When
- @v1 For a farm, or business real estate | If it meets the tests
- @v2 A student loan | __@v2b* Death, or total and // permanent disability__
text @v3 A wider rule for student loans __@v3b=yellow ended after 2025__
--- @p0
# Keeping it out __@ti3=yellow has a price__
[left 38]
image scale 1:1 w=480
[right]
big @p1 Hope kept $30,000 out
list plain
- @p2 Her __@p2b losses from other years__ // go down
- @p3 Or __@p3b the basis__ of what she owns
- @p4 So some of the tax __@p4b* is only late__
```

A few debts have rules of their own. [z0] If it's the loan on somebody's main home, [ti1] check the date. [z1] Canceled before 2026, it [z1b] can be out. [z3] Starting in 2026, [z2] being a home loan isn't enough. It's [z2b] in, with two exceptions. [z4] It's out if the deal was [z4b] agreed to in writing before then. [z5] And it's out if the owner's insolvent, because that rule works [z5b] in any year. [v0] Some other debts [ti2] can be out, too. [v1] There's a rule for farms, and one for business real estate, and each has its own tests. [v2] And there's one for a student loan that's canceled [v2b] because of death, or a total and permanent disability. [v3] A wider rule for student loans [v3b] ended after 2025. [p0] But keeping it out [ti3] has a price. [p1] Hope kept $30,000 out of her income. [p2] In return, she usually has to cut [p2b] the losses that she's carrying from other years, [p3] or [p3b] the basis of what she owns. [p4] So later, she has less to deduct, and some of the tax [p4b] is only late.

## Carl's whole year (year)

```screen
# So what is __@ti1 taxed__?
table Carl's year | Out | In
- @a1 The settlement | $150,000 | __@a1b $50,000__
- @a2 From his aunt | 30,000 | __@a2b 900__
- @a3 Life insurance | 25,000 | __@a3b 3,000__
- @a4 The credit card | 0 | __@a4b 3,000__
- (total) @a5 In all | $205,000 | ((@a5b $56,900))
--- @wh
# Change one fact, and __@ti2 the answer changes__
table What if ... | Then
- @w1 The case was about his job, // and he was not hurt | All $200,000 __@w1b* is in__
- @w2 The aunt's money was from his employer | The $30,000 __@w2b* is pay__
- @w3 He was insolvent by $3,000 or more | The $3,000 __@w3b* is out__
```

Let's put Carl's year together, and see what's [ti1] taxed. [a1] From the settlement, only the [a1b] $50,000 that punished the company is in. [a2] From his aunt, it's [a2b] the $900 of interest. [a3] From the life insurance, it's [a3b] $3,000. [a4] And from the credit card, it's [a4b] $3,000 more. [a5] So $205,000 is out, and [a5b] $56,900 is income, on top of his pay. [wh] On the exam, one small fact can [ti2] change the answer. [w1] What if the case had been about his job, and he was never hurt? Then all $200,000 [w1b] is in. [w2] What if the $30,000 had come from his boss? An employer's gift of money [w2b] is pay. [w3] And what if he was insolvent by $3,000 or more? Then what the bank canceled [w3b] is out.

## Six things to keep (recap)

```screen
# In, unless a rule lets it out
recap
- @r1 :bandage: Physical injury | __@k1* Out__, with the wages it cost
- @r2 :briefcase: No physical injury | __@k2* In__, distress included
- @r3 :gavel: To punish | __@k3=yellow* Always in__
- @r4 :gift: Gifts and inheritances | Out, but __@k4* what they earn is in__
- @r5 :credit-card: Canceled debt | __@k5* In__, unless a rule lets it out
- @r6 :scale: Insolvent | Out, __@k6=yellow* up to what you are short__
```

So what should you keep? [r1] Money for a physical injury is [k1] out, along with the wages that it cost. [r2] With no physical injury, it's [k2] in, and that goes for emotional distress, too. [r3] Money to punish is [k3] always in. [r4] Gifts, inheritances, and life insurance are out, but [k4] what they earn is in. [r5] Canceled debt is [k5] in, unless a rule lets it out. [r6] And if you're insolvent, it's out [k6] only up to what you're short.

## Where to go next (outro)

[links] When money shows up, don't ask how lucky somebody was. Ask what it was for, and whether a rule lets it out. [next] In the next video, it's digital assets. We'll follow one set of coins, and see when it's taxed, and when it isn't. [date] Bye for now.
