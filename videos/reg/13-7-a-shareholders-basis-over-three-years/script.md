---
number: 13.7
title: A shareholder's basis // over three years
subtitle: Two accounts, stock and debt, side by side
bear: bicycle
voice: Rob
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Why the years matter (hook)

```screen
# Your basis in an S corporation __@ti1 moves every year__
[left 38]
image jar-pour 1:1 w=480
[right]
big @a0 You can have two accounts
list plain
- @a1 Stock basis: __@a1b* what you put into your stock__
- @a2 Debt basis: __@a2b* what you lent the company__
- @a3 A loss uses them up, // and __@a3b income brings them back__
--- @two
# Two owners lent their company __@ti2 $500,000 each__
[left 38]
image cash 1:1 w=460
[right]
big @b0 An S corporation in Alabama, 1997
list plain
- @b1 In two years, its losses __@b1b used up that basis__
- @b2 In January 1999, __@b2b it paid them back__
--- @irs
# The IRS called it __@ti3=yellow a gain__
[left 38]
image gavel 1:1 w=460
[right]
big @i1 One owner's loan, paid back: __@i1b $500,000__
list plain
- @i2 The gain, for the IRS: __@i2b=yellow* all of it__
- @i3 In 2005, the Tax Court __@i3b ruled for the owners__
small Brooks v. Commissioner, U.S. Tax Court, 2005
```

If you own an S corporation, your basis [ti1] moves every year. [a0] And you can have two accounts. [a1] Stock basis is [a1b] what you put into your stock. [a2] Debt basis is [a2b] what you lent to the company. [a3] A loss uses them up, and [a3b] income brings them back. So the order of the years matters. [two] Two owners of a company in Alabama found that out. In 1997, each of them lent it [ti2] $500,000. [b0] It was an S corporation, [b1] and in two years, its losses [b1b] used up all of that basis. [b2] In January 1999, the company [b2b] paid the loans back. [irs] That was their own money. But the IRS said that it was [ti3] a gain, [i1] and for one owner, that meant [i1b] all $500,000, [i2] or [i2b] every dollar. [i3] In 2005, the Tax Court [i3b] ruled for the owners. The rule has changed since then, and we'll see how. [title] In this video, we'll follow one owner, with [meet] two accounts, for three years. In [first] the first, a loss is bigger than both. We'll [change] change the facts twice, and then [second] income comes back. In [third] the third year, part of the loan is paid back, and [cash] a distribution makes a difference. And at the end, we'll see [kind] what kind of gain it is, and [form] where it all goes on the tax form.

## One owner, two accounts (meet)

```screen
# Ramona owns __@ti1 a sledding hill__
[left 38]
image ramona 1:1 w=520 | @ra Ramona
[right]
big @p1 Polar Inc., an S corporation
list plain
- @p2 She has __@p2b* all of the stock__
- @p3 She __@p3b works there__ all winter
--- @own
# She has __@ti2 $40,000 of basis__
stack @own max=40000 January 1, 2026
- @s1 gray 10000 __@s1b $10,000__ ;; Her stock
- @s2 green 30000 __@s2b $30,000__ ;; Her loan, for a new lift
text @s3 Polar Inc. gave her __@s3b* a written note__ for the loan
--- @ord
# Every year goes __@ti3* in this order__
list numbers
- @o1 Add __@o1b income__
- @o2 Take off __@o2b cash paid to her__
- @o3 Take off __@o3b expenses that nobody can deduct__
- @o4 Take off __@o4b losses__
text @o5 Losses come off __@o5b* the stock first__, // and then off the loan
```

[ra] This is Ramona, and she owns [ti1] a sledding hill. People buy a ticket, ride up on a small lift, and slide down. [p1] It's an S corporation, Polar Inc. [p2] Ramona has [p2b] all of the stock, [p3] and she [p3b] works there all winter. [own] At the start of 2026, she has [ti2] $40,000 of basis, in two accounts. [s1] She paid [s1b] $10,000 for her stock. [s2] And she lent the company [s2b] $30,000 to buy a new lift. [s3] It gave her [s3b] a written note, and that will matter later. [ord] Every year goes [ti3] in the same order. [o1] First, add [o1b] income. [o2] Then take off [o2b] cash paid to her, [o3] and [o3b] expenses that nobody can deduct, like fines. [o4] And last, take off [o4b] losses. [o5] They come off [o5b] the stock first, and then off the loan.

## 2026: a loss bigger than both (first)

```screen
# In 2026, __@ti1 it hardly snows__
[left 38]
image bare-hill 1:1 w=500
[right]
big @l0 Hardly anybody buys a ticket
text @l1 Polar Inc. loses __@l1b* $60,000__ in its business
--- @old
# It also sells __@tj the old lift__ at a loss
[left 38]
image old-lift 1:1 w=500
[right]
big @l2 A Section 1231 loss of __@l2b* $20,000__
list plain
- @l3 Both losses together: __@l3b $80,000__
- @l4 Her basis: only __@l4b=yellow* $40,000__
--- @half
# Each kind of loss gets in __@ti2* by half__
table 2026 | The loss | Gets in | Waits
- @h1 Business loss | $60,000 | __@h1b $30,000__ | __@w1 $30,000__
- @h2 Section 1231 loss | 20,000 | __@h2b 10,000__ | __@w2 10,000__
- (total) @h3 Total | $80,000 | ((@h3b $40,000)) | ((@w3=black $40,000))
--- @acc
# Both of her accounts __@ti3 are empty__
columns h=430 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @c1 Start of 2026 | 10000 | 30000
- @c2 End of 2026 | ((@c2b=black 0)) | ((@c2c=black 0))
--- @own
# But the loan __@tk is still there__
[left 38]
image loan 1:1 w=460
[right]
big @c3 Polar Inc. still owes her __@c3b* $30,000__
list plain
- @c4 Her basis in the loan is __@c4b=yellow* $0__
- @c5 She __@c5b deducted it already__
```

In 2026, [ti1] it hardly snows, [l0] and hardly anybody comes. [l1] The business loses [l1b] $60,000. [old] Polar also sells [tj] the old lift, [l2] for [l2b] $20,000 less than its basis. That's a Section 1231 loss, so it's listed on its own. [l3] The two losses come to [l3b] $80,000, [l4] and she has only [l4b] $40,000 of basis. [half] So which loss gets in? You might use the business loss first. But her basis is half of the losses, so each kind gets in [ti2] by half. [h1] That's [h1b] 30,000 of the business loss, [h2] and [h2b] 10,000 of the other. [h3] Together, that's [h3b] $40,000, which she can deduct. The rest waits: [w1] 30,000 of one, [w2] and 10,000 of the other. [w3] Each keeps its own kind, and there's no time limit. [acc] And now, both of her accounts [ti3] are empty. [c1] She started with 10,000 and 30,000. [c2] Her stock is at [c2b] zero, and her loan's basis is at [c2c] zero. [own] But the loan [tk] is still there. [c3] Polar still owes her [c3b] all $30,000. [c4] It's only her basis in the loan that's [c4b] gone, [c5] because she [c5b] deducted it already. Remember that for year three.

## What if the facts were different? (change)

```screen
# What if she had __@ti1 guaranteed a loan__?
[left 38]
image bank 1:1 w=460
[right]
big @g0 A bank lends Polar Inc. $50,000, // and Ramona guarantees it
list plain
- @g1 The guarantee gives her __@g1b=yellow* no basis__
- @g2 Then she pays the bank __@g2b $8,000__
- @g3 That much __@g3b* is debt basis__
--- @more
# Then __@ti2 more of each loss__ gets in
table What gets in | Business loss | Section 1231 loss | Basis
- @m1 If she pays nothing | $30,000 | $10,000 | __@m1b $40,000__
- @m2 If she pays $8,000 | __@m3 36,000__ | __@m3b 12,000__ | ((@m2b 48,000))
text @m4 $48,000 of the $80,000 of losses: __@m4b* 60% of each kind__
--- @sale
# What if she __@ti3 sold all of her stock__?
[left 38]
image waiting-suitcase 1:1 w=460
[right]
big @x0 The $40,000 that waits
list plain
- @x1 She __@x1b=yellow* loses it__
- @x2 The buyer __@x2b does not get it__
- @x3 It does not __@x3b lower her gain__
- @x4 It moves only with stock that goes // to __@x4b a spouse, or in a divorce__
```

Let's change the facts twice. First, [ti1] a guarantee. [g0] Say that a bank had also lent Polar $50,000, and Ramona guaranteed the loan. [g1] That gives her [g1b] no basis, because Polar owes the bank, and not her. [g2] But then Polar misses a payment, and before the end of the year, she pays the bank [g2b] $8,000 of her own money. [g3] Now Polar owes her that much, so [g3b] it's debt basis. [more] And [ti2] more of each loss gets in. [m1] She had [m1b] $40,000 of basis. [m2] Now it's [m2b] $48,000. [m4] That's [m4b] 60% of the losses, in place of half, so she can deduct [m3] 36,000 of one, and [m3b] 12,000 of the other. [sale] Now take the guarantee away, and say that she [ti3] sold all of her stock at the end of 2026. [x0] What happens to the 40,000 that waits? [x1] She [x1b] loses it. [x2] The buyer [x2b] doesn't get it, [x3] and it doesn't [x3b] lower her gain on the sale. [x4] A waiting loss moves with the stock only when it goes to [x4b] a spouse, or in a divorce.

## 2027: income comes back (second)

```screen
# In 2027, __@ti1 it snows__
[left 38]
image snow-day 1:1 w=500
[right]
big @i1 Polar Inc. earns __@i1b $60,000__
list plain
- @i2 The old losses still wait: __@i2b $40,000__
- @i3 Her loan's basis is still at __@i3b $0__
- @i4 She takes out __@i4b no cash__
--- @ne
# What comes back is __@ti2* the net increase__
bridge h=440 $
- @n1 (start) Income | ((@n1b=black 60000))
- @n2 Old losses | ((@n2b=black -40000))
- @n3 (total) Net increase | ((@n3b 20000))
--- @tax
# The old losses __@tj get in__ this year
table Ramona's tax return for 2027 | Amount
- @v1 Income from Polar Inc. | __@v1b $60,000__
- @v2 Business loss, from 2026 | __@v2b (30,000)__
- @v3 Section 1231 loss, from 2026 | __@v3b (10,000)__
- (total) @v4 What is left | ((@v4b $20,000))
text @v5 __@v5b* Nothing is waiting__ anymore
--- @fill
# It goes to __@ti3* the loan first__
columns h=430 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @c1 Start of 2026 | 10000 | 30000
- @c2 End of 2026 | 0 | 0
- @c3 End of 2027 | ((@c3b=black 0)) | ((@c3c 20000))
text @c4 The loan could go up to __@c4b $30,000__, and no further
```

But Ramona keeps her stock, and in 2027, [ti1] it snows. [i1] Polar earns [i1b] $60,000. [i2] Now, two things have been waiting for income: [i2b] the old losses, [i3] and [i3b] the loan's basis. [i4] And she takes out [i4b] no cash this year. [ne] What comes back to her basis is [ti2] the year's net increase. [n1] Start with the income, [n1b] 60,000. [n2] Take off the losses, and the IRS form counts the old ones, too, [n2b] so that's 40,000. [n3] The net increase is [n3b] $20,000. [tax] There's room now, so the old losses [tj] get in, and she deducts them in 2027. [v1] Against [v1b] 60,000 of income, [v2] she has [v2b] 30,000 from the business, [v3] and [v3b] 10,000 from the lift. [v4] That leaves [v4b] $20,000, [v5] and [v5b] nothing is waiting anymore. [fill] And where does the 20,000 go? A loss takes the stock first, but a net increase goes to [ti3] the loan first. [c1] She started with both. [c2] A year later, she had nothing. [c3] Now her stock is still at [c3b] zero, and the loan has [c3c] $20,000 of basis. [c4] It could go up to [c4b] $30,000, which is what she's owed, and no further.

## 2028: part of the loan is paid (third)

```screen
# In 2028, __@ti1 three things happen__
cards h=230
- @y1 ![sled-hill] Income ;; Polar Inc. earns // __@y1b $12,000__
- @y2 ![cash] Distribution ;; It pays Ramona // __@y2b $8,000__ as the owner
- @y3 ![loan] Repayment ;; In March, it pays back // __@y3b $10,000__ of her loan
--- @up
# First, bring the loan's basis __@ti2* up to date__
table The loan in 2028 | Basis
- @u1 At the start of the year | __@u1b $20,000__
- @u2 Net increase: $12,000 of income, less $8,000 of cash | __@u2b 4,000__
- (total) @u3 Just before the repayment | ((@u3b $24,000))
text @u4 She is owed $30,000, so __@u4b* 80% of it is basis__
--- @sp
# The repayment __@ti3 splits the same way__
stack max=30000 The loan: $30,000
- @p1 gray 24000 __@p1b $24,000__ ;; Her basis, 80%
- @p1 (hatch) 6000 $6,000 ;; Deducted already, 20%
stack max=30000 The repayment: $10,000
- @p2 gray 8000 __@p2b $8,000__ ;; Tax free
- @p3 dark 2000 __@p3b $2,000__ ;; Gain
--- @lf
# What is __@ti4 left at the end of 2028__?
table December 31, 2028 | Polar Inc. owes | Her basis
- @q2 Before the repayment | $30,000 | $24,000
- @q2 The repayment | __@q2b (10,000)__ | __@q2c (8,000)__
- (total) @q3 The loan | ((@q3b $20,000)) | ((@q3c $16,000))
text @q4 Her stock basis: $12,000 - $8,000 - $4,000 = __@q4b $0__
```

Year three. In 2028, [ti1] three things happen. [y1] Polar earns [y1b] $12,000. [y2] It pays Ramona a distribution of [y2b] $8,000. [y3] And in March, it pays back [y3b] $10,000 of her loan. Is that 10,000 tax free? [up] First, bring the loan's basis [ti2] up to date. [u1] It starts the year at [u1b] 20,000. [u2] The net increase is income, less the cash paid to her as an owner, so that's only [u2b] 4,000. It counts just before the first repayment of the year, even one in March. [u3] So the basis is [u3b] $24,000. [u4] She's owed 30,000, so [u4b] 80% of the loan is basis. [sp] And the repayment [ti3] splits the same way. [p1] [p1b] 80% is basis, and the rest is what she deducted already. [p2] So [p2b] $8,000 is tax free, [p3] and [p3b] $2,000 is a gain. [lf] What's [ti4] left? [q2] The debt goes down by [q2b] 10,000, but her basis only by [q2c] 8,000. [q3] So Polar owes her [q3b] $20,000, and her basis is [q3c] $16,000. That's still 80%. [q4] And her stock? Income of 12,000 came in, 8,000 went out as cash, and 4,000 went to the loan. So it's [q4b] at zero again.

## What the distribution cost her (cash)

```screen
# What if she takes __@ti1 no distribution__?
[left 38]
image wallet 1:1 w=460
[right]
list plain
- @d6 The same income: __@d6b $12,000__
- @d7 The same repayment: __@d7b $10,000__
- @d8 But __@d8b* no cash as an owner__
--- @dd
# Then the repayment __@ti2* is all tax free__
table 2028 | With $8,000 of cash | With no cash
- @d1 Net increase | $4,000 | __@d1b $12,000__
- @d2 The loan's basis goes up to | 24,000 | __@d2b 30,000__
- @d3 Tax free, of the $10,000 repayment | 8,000 | __@d3b 10,000__
- (total) @d4 Gain on the loan | ((@d4b=black $2,000)) | ((@d4c $0))
text @d5 The $8,000 __@d5b=yellow* used up most of the net increase__
```

Now watch what the distribution did. What if there had been [ti1] none? [d6] We keep [d6b] the same income, [d7] and [d7b] the same repayment, [d8] but Polar pays her [d8b] no cash as an owner. [dd] [d1] Then the net increase is [d1b] the whole 12,000. [d2] The loan needs only 10,000 of that, so its basis goes back up to [d2b] 30,000, all that she's owed. [d3] So [ti2] the repayment is [d3b] all tax free, [d4] and the gain goes from [d4b] $2,000 to [d4c] nothing. [d5] The $8,000 was tax free itself, but it [d5b] used up most of the net increase, and that's what left a gain on the loan.

## What kind of gain is it? (kind)

```screen
# What kind of gain? __@ti1 Look for a note__
buckets h=200
- @k1 ![contract] A written note
  - @k1 __@k1b* Capital gain__
  - @k2 Each repayment // __@k2b counts by itself__
- @k3 ![ledger] No note: an open account
  - @k3 __@k3b=yellow* Ordinary income__
  - @k4 A year's loans and repayments // are __@k4b added up at year-end__
--- @al
# That is how the owners in Alabama __@ti2 won__
timeline 0..12
- @t0 0.6 Jan 1999 ;; $500,000 paid back
- @t1 5 Dec 31, 1999 ;; $800,000 lent
- @t2 6.4 ^ Jan 3, 2000 ;; $800,000 paid back
- @t3 11 Dec 29, 2000 ;; $1.1 million lent
text @t4 For the court, the new loans // __@t4b covered the repayments__
small Brooks v. Commissioner, U.S. Tax Court, 2005
--- @now
# Since 2008, that has __@ti3* a limit__
[left 38]
image calendar 1:1 w=440
[right]
big @z1 __@z1b $25,000__ at the end of the year
list plain
- @z2 Over that, from the next year on, // each repayment __@z2b* counts by itself__
- @z3 The gain is __@z3b=yellow still ordinary income__
```

So what kind of gain is her $2,000? [ti1] Look for a note. [k1] Ramona has a written note, so it's [k1b] a capital gain, [k2] and each repayment [k2b] counts by itself. [k3] Without a note, the loan is called an open account. Then the gain is [k3b] ordinary income, [k4] and all of a year's loans and repayments are [k4b] added up at the end of the year. [al] That's how the two owners in Alabama [ti2] won. They had no note, and they went on lending. [t0] After those $500,000 loans were paid back, [t1] each one lent $800,000, on the last day of the year. [t2] Three days later, it was paid back. [t3] And that December, each one lent $1.1 million. [t4] The court said that the new loans [t4b] covered the repayments, so there was no gain. [now] But the rule was changed because of that case. Since 2008, it has [ti3] a limit. [z1] If the company owes the owner more than [z1b] $25,000 at the end of a year, [z2] then from the next year on, each repayment [z2b] counts by itself, as if there were a note. [z3] And the gain is [z3b] still ordinary income.

## Where it goes on the form (form)

```screen
# She files __@ti1 Form 7203__ with her return
[left 58]
doc Form 7203, 2028 ;; Ramona's basis in Polar Inc.
- @f1 Stock basis at the end | __@f1b $0__
- @f2 Debt basis that came back | __@f2b $4,000__
- @f3 Debt basis at the end | __@f3b $16,000__
- @f4 Gain on the repayment | __@f4b* $2,000__
[right]
list plain
- @f5 With a note: Form 8949, // __@f5b then Schedule D__
- @f6 Without one: __@f6b Form 4797__
--- @all
# Three years, __@ti2 two accounts__
columns h=430 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @a1 Start of 2026 | 10000 | 30000
- @a2 End of 2026 | 0 | ((@a2b=black 0))
- @a3 End of 2027 | 0 | ((@a3b=black 20000))
- @a4 End of 2028 | 0 | ((@a4b 16000))
```

Ramona keeps all of this on [ti1] Form 7203, which she files with her own return. This is the one for 2028. [f1] It shows her stock basis at the end, [f1b] zero. [f2] It shows the debt basis that came back, [f2b] $4,000, [f3] and what the loan has at the end, [f3b] $16,000. [f4] And it works out the gain, [f4b] $2,000. [f5] With a note, that goes on Form 8949, [f5b] and then Schedule D. [f6] Without one, it goes on [f6b] Form 4797. [all] And here are all three years, and her [ti2] two accounts. [a1] She started with both. [a2] A year with no snow [a2b] emptied them. [a3] A good year [a3b] brought the loan back, part of the way. [a4] And at the end, she has [a4b] $16,000, on a loan of $20,000.

## Three years on one screen (recap)

```screen
# Keep both accounts __@ti1 side by side__
recap
- @r1 :trending-down: A big loss | Each kind gets in __@r1b* by the same share__
- @r2 :hourglass: The rest | Waits, unless she __@r2b=yellow* sells all of her stock__
- @r3 :trending-up: A net increase | Goes to __@r3b* the loan first__
- @r4 :banknote: A distribution | Makes the net increase __@r4b=yellow* smaller__
- @r5 :undo-2: A repayment | Is a gain for the part __@r5b* without basis__
- @r6 :file-text: A written note | Makes that gain __@r6b* capital__
```

So keep both accounts [ti1] side by side. [r1] When a loss is bigger than both, each kind gets in [r1b] by the same share. [r2] The rest waits, unless she [r2b] sells all of her stock. [r3] A net increase goes to [r3b] the loan first. [r4] A distribution makes the net increase [r4b] smaller. [r5] A repayment is a gain for the part [r5b] without basis. [r6] And with a written note, that gain is [r6b] capital.

## Where to go next (outro)

So don't look at a loan by itself. Bring it up to date first, one year at a time. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, an S corporation used to be a C corporation, and it pays cash to its owner. We'll see why some of that cash is tax free, and some of it is a dividend. [date] See you there.
