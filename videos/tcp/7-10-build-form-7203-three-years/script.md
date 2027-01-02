---
number: 7.10
title: Build Form 7203 // over three years
subtitle: One bad year, one good year, and a loan paid back
bear: calculator
voice: Gillian
spoken: shine
links: S Corporations: the chapter, its practice questions, and a simulation
---

## Three years of basis (hook)

```screen
# Form 7203 __@ti1 keeps track of basis__
[left 38]
image tax-return 1:1 w=440
[right]
big @a0 The owner fills it in, __@a0b not the company__
list plain
- @a1 How much of a loss can she __@a1b* deduct__?
- @a2 How much cash can she take out __@a2b* tax-free__?
--- @te
# Tessa owns __@te1 all of Grizzly Inc.__
[left 38]
image full-lot 1:1 w=490
[right]
big @b0 It runs __@b0b a drive-in movie theater__
list plain
- @b1 2026: it __@b1b loses money__
- @b2 2027: it __@b2b makes money__
- @b3 2028: it __@b3b pays back half of her loan__
```

The owner of an S corporation can deduct its losses, but only up to her basis. [ti1] And basis changes every year, so somebody has to keep track of it. [a0] That's [a0b] the owner's job, not the company's, and she does it on Form 7203. [a1] It tells her how much of a loss she can [a1b] deduct, [a2] and how much cash she can take out [a2b] tax-free. [te] Tessa owns [te1] all of Grizzly Inc., [b0] which runs [b0b] a drive-in movie theater. We'll follow her for three years. [b1] In 2026, it rains all summer, and the company [b1b] loses money. [b2] In 2027, it [b2b] makes money again. [b3] And in 2028, it [b3b] pays back half of a loan that she made to it, and that payment has a surprise in it. [title] In this video, we'll [two] start with her two kinds of basis. We'll work through [bad] the bad year, and [split] split the loss that she can't use. Then comes [good] the good year, and [back] the loan. At the end, we'll see [paper] why the paper matters, and [when] when she has to send in the form.

## Two kinds of basis (two)

```screen
# Tessa has __@st1 two kinds of basis__
buckets h=230
- @c1 ![shares] __@c1b* Stock basis__
  - @c2 What she put into her stock
  - @c3 On January 1, 2026: __@c3b $20,000__
- @d1 ![friend-loan] __@d1b* Debt basis__
  - @d2 What she lent to the company herself
  - @d3 On January 1, 2026: __@d3b $40,000__
--- @gu
# The bank's loan __@gu1=yellow* gives her no basis__
[left 38]
image signature-is-not-a-loan 1:1 w=440
[right]
big @e0 Grizzly Inc. owes the bank $50,000
list plain
- @e1 Tessa only __@e1b guaranteed it__
- @e2 She has paid __@e2b=yellow $0__, // so her debt basis from it is __@e2c=yellow $0__
- @e3 If she has to pay the bank, // she gets basis __@e3b for what she pays__
--- @pa
# The form has __@pa1 three parts__
table Form 7203 | What it tracks
- @p1 Part I | __@p1b Her stock basis__
- @p2 Part II | __@p2b Her debt basis__, one loan at a time
- @p3 Part III | __@p3b The losses__: used now, or waiting
```

Tessa has [st1] two kinds of basis. [c1] One is [c1b] stock basis. [c2] That's what she put into her stock, and it starts 2026 at [c3] [c3b] $20,000. [d1] The other is [d1b] debt basis. [d2] She lent the company $40,000 of her own money, and there's a written note for it. So she has [d3] [d3b] $40,000 of debt basis. [gu] What about the bank? [e0] Grizzly also owes a bank $50,000, [e1] and Tessa [e1b] guaranteed that loan. But that's only a promise. [e2] She has paid nothing so far, [e2b] and that [gu1] gives her [e2c] no basis. [e3] If she ever has to pay the bank, she gets basis then, [e3b] for what she pays. [pa] So now look at the form. It has [pa1] three parts. [p1] Part one is [p1b] her stock basis. [p2] Part two is [p2b] her debt basis, one loan at a time. [p3] And part three is [p3b] the losses: how much she uses now, and how much has to wait.

## 2026: the bad year (bad)

```screen
# It rains all summer, and Grizzly Inc. __@ra1 loses money__
[left 38]
image rainy-lot 1:1 w=460
[right]
table What is on her 2026 K-1 | Amount
- @f1 Tax-exempt interest | $4,000
- @f2 Cash to Tessa | $12,000
- @f3 A fine from the city | $2,000
- @f4 Losses | ((@f4b=black $75,000))
--- @on
# Part I: __@on1* the losses go last__
table Stock basis, 2026 | Amount
- @g0 January 1 | $20,000
- @g1 1. Add __@g1a income__, even if it isn't taxed | 4,000
- @g2 2. Take out __@g2a distributions__ | (12,000)
- @g3 3. Take out __@g3a expenses nobody can deduct__ | (2,000)
- (total) @g4 Left for the losses | ((@g4b $10,000))
- @g5 4. Take out __@g5a losses__ | __@g5b (10,000)__
--- @ca
# Her note __@ca1=yellow doesn't help with cash__
stack max=30000 What if she had taken out __@ca2 $30,000__?
- @ca3 gray 24000 __@ca3b $24,000__ ;; Her stock basis, // with the interest
- @ca4 green 6000 __@ca4b* $6,000__ ;; Taxed as a gain
text @ca5 Debt basis is only __@ca5b* for losses__
--- @tw
# Part II: the rest __@tw1 goes to her note__
stack max=75000 The losses: __@h0 $75,000__
- @h1 gray 10000 __@h1b $10,000__ ;; Stock basis
- @h2 green 40000 __@h2b $40,000__ ;; Debt basis
- @h3 (hatch) 25000 __@h3b=yellow* $25,000__ ;; Has to wait
--- @ow
# Her basis is gone, __@ow1* but the loan isn't__
buckets h=230
- @h4 ![coin-jar] Her debt basis
  - @h4a Now __@h4b=yellow $0__
- @h5 ![friend-loan] What Grizzly Inc. owes her
  - @h5a Still __@h5b $40,000__
text @h6 Keep that in mind __@h6b for 2028__
```

Here's 2026. [ra1] It rains all summer, and almost nobody comes. [f1] Her K-1 shows $4,000 of tax-exempt interest. [f2] She took out $12,000 in cash. [f3] The city fined the company $2,000, [f4] and there are losses of [f4b] $75,000. Now build part one, [on] and [on1] keep the losses for last. [g0] She starts with $20,000. [g1] First, add [g1a] the income, even the interest that isn't taxed. [g2] Second, take out [g2a] the distributions. That's her $12,000 in cash, and there's enough basis, so it's tax-free. [g3] Third, take out [g3a] the expenses that nobody can deduct, like the fine. [g4] That leaves [g4b] $10,000. [g5] And only now, [g5a] the losses. They use up [g5b] all of it. [ca] One warning about that cash. What if she'd taken out [ca2] $30,000? [ca3] Her stock basis, with the interest, covers [ca3b] $24,000. [ca4] The other [ca4b] $6,000 is taxed as a gain. Her note has $40,000 of basis, but [ca1] it doesn't help. [ca5] Debt basis is only [ca5b] for losses. [tw] Now back to what really happened. The losses are [h0] $75,000, [h1] and her stock covered [h1b] $10,000. [tw1] So go to part two. [h2] Her note covers the next [h2b] $40,000. [h3] And the last [h3b] $25,000 has to wait. [ow] So on December 31, she has no stock basis, [h4] and [h4a] her debt basis is [h4b] zero, too. [h5] But [h5a] the company still owes her [h5b] the whole $40,000. [ow1] The loan didn't get smaller. Only her basis in it did. [h6] Keep that in mind [h6b] for 2028.

## Which loss has to wait? (split)

```screen
# She can't choose. __@sp1* Each loss gets the same part__
text @i0 Her basis covers __@i0b $50,000 of $75,000__, which is __@i0c* two-thirds__
stack max=60000 Ordinary loss: $60,000
- @i2 green 40000 __@i2b $40,000__ ;; Used now
- @i3 (hatch) 20000 __@i3b $20,000__ ;; Has to wait
stack max=60000 Long-term capital loss: $15,000
- @i4 green 10000 __@i4b $10,000__ ;; Used now
- @i5 (hatch) 5000 __@i5b $5,000__ ;; Has to wait
--- @wa
# The $25,000 __@wa1 waits for Tessa__
[left 38]
image wait-for-next-year 1:1 w=440
[right]
list
- @j1 It waits __@j1b as long as it has to__
- @j2 If she sells all of her stock, // __@j2b=yellow* the buyer doesn't get it__
- @j3 The other $50,000 still has to pass // __@j3b the at-risk and passive rules__
```

There are two kinds of loss on that K-1. [i0] Her basis covers [i0b] $50,000 of the $75,000, and that's [i0c] two-thirds. So which loss does she get to use? [sp1] She can't choose. Each one gets the same part. [i2] For the ordinary loss, two-thirds is [i2b] $40,000, [i3] and [i3b] $20,000 has to wait. [i4] For the capital loss, it's [i4b] $10,000 now, [i5] and [i5b] $5,000 later. That's part three of the form. [wa] So what happens to the $25,000 that's left? [wa1] It waits for Tessa. [j1] And it waits [j1b] as long as it has to, until she has basis again. [j2] But it belongs to her. If she sells all of her stock, [j2b] the buyer doesn't get it. [j3] And the $50,000 that got through isn't done yet. It still has to pass [j3b] the at-risk rules and the passive loss rules, which come after basis.

## 2027: the good year (good)

```screen
# In 2027, __@gs the sun is back__
[left 38]
image full-lot 1:1 w=490
[right]
big @ga Grizzly Inc. earns __@gab $65,000__
text @gb Her basis __@gbb goes up again__
text @gc Will it be her stock, __@gcb or the loan__?
--- @fi
# Which basis __@go1 fills up first__?
[left 38]
image refill-the-first-bucket 1:1 w=450
[right]
list plain
- @k1 The loss used up __@k1b her stock first__, // and then the loan
- @k2 The way back goes __@k2b the other way__
- @k3 __@k3b* The loan fills up first__, // and then her stock
--- @ne
# How much goes __@ne1 back into the loan__?
table Grizzly Inc., 2027 | Amount
- @l1 Ordinary income | $65,000
- @l2 Cash to Tessa | (10,000)
- @l3 The losses that waited, __@l3c used now__ | __@l3b=yellow (25,000)__
- (total) @l4 __@l4a* The net increase__ | ((@l4b $30,000))
text @l5 So her debt basis goes from $0 to __@l5b $30,000__
--- @re
# The rest of the income __@re1 goes to her stock__
bridge h=380 $
- @m0 (start) January 1 | 0
- @m1 The other income | ((@m1b=black +35000))
- @m2 Cash | ((@m2b=black -10000))
- @m3 The old losses | ((@m3b=black -25000))
- @m4 (total) December 31 | ((@m4b=black 0))
text @m5 The cash is tax-free, and she deducts __@m5b* all $25,000__
--- @wi
# What if it had earned __@wi1 $80,000__?
stack max=45000 The net increase: __@n0 $45,000__
- @n1 green 40000 __@n1b $40,000__ ;; Into the loan, // until it is full
- @n2 gray 5000 __@n2b $5,000__ ;; Into her stock
```

In 2027, [gs] the sun is back, [ga] and Grizzly earns [gab] $65,000. [gb] So her basis [gbb] goes up again. [gc] But where does it go first, to her stock [gcb] or to the loan? [fi] Think about [go1] how it ran out. [k1] The loss used up [k1b] her stock first, and then the loan. [k2] The way back goes [k2b] the other way around. [k3] [k3b] The loan fills up first, and then her stock. [ne] How much goes [ne1] back into the loan? [l1] Start with the income, $65,000. [l2] Take off the $10,000 of cash that she took out. [l3] And take off [l3b] the $25,000 of losses that waited, because [l3c] they count as this year's losses now. [l4] What's left is called [l4a] the net increase, and it's [l4b] $30,000. [l5] So her debt basis goes from zero to [l5b] $30,000. [re] That used $30,000 of the income. The other $35,000 [re1] goes to her stock. [m0] It started the year at zero. [m1] Add [m1b] the $35,000. [m2] Take out [m2b] the $10,000 of cash. [m3] And take out [m3b] the old losses, $25,000. [m4] That's [m4b] zero again. [m5] But the cash was tax-free, and she finally got to deduct [m5b] all of that $25,000. [wi] And what if it had been [wi1] an even better year, with $80,000 of income? [n0] Then the net increase is $45,000. [n1] The loan takes [n1b] $40,000, and then it's full, because that's what she lent. [n2] The last [n2b] $5,000 goes to her stock.

## 2028: the loan comes back (back)

```screen
# Grizzly Inc. pays back __@ba1 half of the loan__
[left 38]
image shareholder-term-loan 1:1 w=450
[right]
table Tessa's loan, 2028 | Amount
- @o1 Grizzly Inc. owes her | $40,000
- @o2 Her basis in the loan | __@o2b=yellow $30,000__
- @o3 It pays her | $20,000
text @o4 Is that all tax-free? __@o4b=yellow* No.__
--- @qu
# __@qu1* A quarter__ of every dollar is gain
stack max=40000 The whole loan: $40,000
- @q1 gray 30000 $30,000 ;; Her basis: __@q1b three-quarters__
- @q2 green 10000 $10,000 ;; No basis: __@q2b a quarter__
stack max=40000 What she gets: $20,000
- @q3 gray 15000 __@q3b $15,000__ ;; Tax-free
- @q4 green 5000 __@q4b $5,000__ ;; Gain
text @q5 She is still owed $20,000, and her basis in that is __@q5b $15,000__
--- @ea
# If it earns money that year, __@ea1 the loan fills up first__
table Income in 2028 | Her basis before the payment | Gain on $20,000
- @s1 $0 | __@s1a $30,000__ | __@s1b=yellow $5,000__
- @s2 $6,000 | __@s2a $36,000__, which is 90% | __@s2b $2,000__
- @s3 $10,000 | __@s3a $40,000__, all of it | __@s3b* $0__
text @s4 This works __@s4b even if the payment came first__, // so it can pay to __@s4c* wait for a good year__
--- @yr
# Tessa's form, __@yr1 year by year__
table At the end of | Stock basis | Debt basis | Losses that wait
- @x0 2025 | $20,000 | $40,000 | $0
- @x1 2026 | $0 | $0 | __@x1b=yellow $25,000__
- @x2 2027 | $0 | __@x2b* $30,000__ | $0
- @x3 2028 | $0 | __@x3b* $15,000__ | $0
```

Now it's 2028, and [ba1] here's the surprise. Grizzly breaks even this year, and it pays back half of Tessa's loan. [o1] The company owes her $40,000, [o2] but her basis in the loan is only [o2b] $30,000, because part of it never came back. [o3] She gets $20,000. That's less than her basis, so you might think that it's all tax-free. [o4] [o4b] It isn't. [qu] Look at the whole loan. [q1] [q1b] Three-quarters of it has basis, [q2] and [q2b] a quarter doesn't. [qu1] So a quarter of every dollar that she gets is gain. [q3] Out of the $20,000, [q3b] $15,000 is tax-free, [q4] and [q4b] $5,000 is taxed. [q5] The company still owes her $20,000, and her basis in that is [q5b] $15,000. [ea] Can she avoid that gain? It depends on the year. [s1] With no income, her basis [s1a] stays at $30,000, and the gain is [s1b] $5,000. But if the company earns money in 2028, [ea1] that income fills up the loan first. [s2] With $6,000, her basis goes up to [s2a] $36,000. That's 90% of the loan, so only 10% of the payment is gain, [s2b] $2,000. [s3] With $10,000, the loan is [s3a] full again, and there's [s3b] no gain at all. [s4] And that works [s4b] even if the company paid her in March, and earned the money in July. So it can pay to [s4c] wait for a good year. [yr] Here's her form, [yr1] year by year. [x0] She came in with $20,000 and $40,000. [x1] The bad year took both of them to zero, and left [x1b] $25,000 of losses. [x2] The good year used those losses, and put [x2b] $30,000 back into the loan. [x3] And after the payment, [x3b] $15,000 is left.

## Why the paper matters (paper)

```screen
# The paper decides __@pp1 what kind of gain__ it is
buckets h=230
- @t1 ![contract] __@t1b A written note__
  - @t2 Her $5,000 is __@t2b* capital gain__
- @u1 ![coins] __@u1b An open account__
  - @u2 Small loans, with no note
  - @u3 The gain is __@u3b=yellow* ordinary income__
--- @sm
# Small loans __@sm1 can count as one__
timeline 0..12 pad=60
- @w0 span gray 0..12 The open account
- @w1 4.5 ^ $3,000 ;; May
- @w2 7.5 ^ $5,000 ;; August
- @w3 12 ^ __@w3b $8,000__ ;; December 31
text @u4 They count as one loan, while the total on December 31 // is __@u4b* $25,000 or less__
```

What kind of gain is that $5,000? [pp1] It depends on the paper. [t1] Tessa has [t1b] a written note, [t2] so her gain is [t2b] a capital gain. [u1] But many owners just put in money when it's needed, and never write anything down. That's called [u1b] an open account: [u2] small loans, with no note. [u3] When the company pays one back, and basis is missing, the gain is [u3b] ordinary income, which can be taxed at a higher rate. [sm] There's one more rule for [sm1] those small loans. [w0] [w1] Say that she puts in $3,000 in May, [w2] and another $5,000 in August. [w3] On December 31, that's [w3b] $8,000. [u4] The law counts all of it as one loan, as long as the total on that day is [u4b] $25,000 or less. But writing a note costs her nothing.

## When does she send in the form? (when)

```screen
# She attaches Form 7203 __@wn1 for any of four reasons__
table Her reason | 2026 | 2027 | 2028
- @v1 She __@v1b deducts a loss__ from the company | @v1c Yes | @v1d Yes |
- @v2 She __@v2b takes out cash__ that is not a dividend | @v2c Yes | @v2d Yes |
- @v3 She __@v3b sells stock__ | | |
- @v4 She __@v4b is paid back__ on a loan | | | @v4c Yes
--- @qy
# In a quiet year, __@qy1* she still keeps track__
[left 38]
image old-folder 1:1 w=450
[right]
list plain
- @y1 She doesn't __@y1b have to send it in__
- @y2 But next year's form __@y2b starts where this one ends__
```

When does Tessa have to send in this form? [wn1] There are four reasons, and one is enough. [v1] She [v1b] deducts a loss from the company, and a loss that waited counts, too. So that's [v1c] 2026, [v1d] and 2027. [v2] She [v2b] takes out cash, and it isn't a dividend. That's [v2c] [v2d] the same two years. [v3] She [v3b] sells stock, even at no gain. She didn't. [v4] Or she [v4b] is paid back on a loan, and that's [v4c] 2028. So she attaches it every year. [qy] What about a quiet year, with some income and nothing else? [y1] Then she doesn't [y1b] have to send it in. [qy1] But she still keeps track, [y2] because next year's form [y2b] starts where this one ends.

## The whole thing (recap)

```screen
# Tessa's three years
recap
- @r1 :cloud-rain: 2026, the loss | @r1b It uses __@z1* stock first, then the loan__
- @r2 :divide: What is left over | @r2b Each loss waits __@z2* in the same part__
- @r3 :sun: 2027, the income | @r3b __@z3* The loan fills up first__
- @r4 :banknote: 2028, the payment | @r4b Missing basis __@z4* makes part of it a gain__
- @r5 :file-pen-line: The paper | @r5b With a note, __@z5* a capital gain__
- @r6 :landmark: A guarantee | @r6b No basis, __@z6* until she pays__
```

Here are her three years. [r1] In the bad year, the loss [r1b] used up [z1] her stock first, and then the loan. [r2] There wasn't enough basis, so each loss [r2b] had to wait [z2] in the same part. [r3] In the good year, [r3b] [z3] the loan filled up first. [r4] When the loan was paid back, [r4b] the missing basis [z4] made part of it a gain. [r5] Because she had a note, [r5b] it was [z5] a capital gain. [r6] And the bank loan that she guaranteed [r6b] gave her nothing, [z6] until she pays on it.

## Where to go next (outro)

[links] So if you lend money to your own company, write a note, and check your basis before it pays you back. [next] In the next video, we'll go back to partnerships, where a bank loan does count. Somebody puts in a warehouse that still has a mortgage on it. [date] Hope to see you there.
