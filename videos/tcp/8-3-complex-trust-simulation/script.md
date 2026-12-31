---
number: 8.3
title: Simulation: a complex trust's // distribution deduction
subtitle: Two checks, one limit, and a gain that nobody received
bear: books
strip: Accounting income | DNI | The deduction | What they report
links: This simulation, more like it, and the chapter
---

## Two checks (hook)

```screen
# Two people, one trust, and two checks
[left 50]
doc Paid to Lena Calloway ;; December 31, 2026
- @l1 Why | The trust says so
- @l2 How much | Half of its income
[right]
doc Paid to Theo Calloway ;; December 31, 2026
- @t1 Why | The trustee chose to
- @t2 How much | $50,000
[full]
text @q Part of one of these checks ==@q+1.4 is not income at all==
```

On the last day of the year, the Calloway Family Trust pays two people. [l1] Lena gets a check because the trust agreement says that she has to. [l2] It's half of the trust's income, every year. [t1] Theo gets one because the trustee felt that it was a good idea. [t2] His is for $50,000. It's the same trust, and the same day. But together, those checks are bigger than DNI, and in the last video, you saw that DNI is a limit. [q] So part of the money isn't income to them at all. The question is, which of them gets that part? [title] It isn't shared. In this simulation, you'll work out who gets it, what the trust deducts, and what goes on each person's return.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,230,936,992 ;; 1
- @cells box 1312,749,522,688 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @cells Column B ;; Eight amounts, in order
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view, and it's linked below the video. [exh] There are three exhibits along the top. [open] Click one, and it opens beside the task. This is the accounting summary, with everything that came in and went out. [cells] And here are the eight amounts to fill in. They're in a helpful order. Most of them use the ones before, so don't skip around. Below them, there's one question in words.

## What each exhibit is for (plan)

```screen
# Read the trust agreement first
[left 68]
table Exhibit | What it gives you
- @p1 Trust instrument excerpts | Who must be paid, and where each fee goes
- @p2 Fiduciary accounting summary | What came in, and what went out
- @p3 Preparer's notes | Which income the fees come out of
text @both The fees show up in ==@both+1.6 all three==
[right]
image banker 1:1 w=360
```

Start with the trust instrument, which is just another name for the agreement. [p1] It tells you who has to be paid, where the capital gain goes, and which side pays each fee. [p2] The accounting summary has the amounts. Lena's isn't there, and that's on purpose, since you have to work it out. [p3] The preparer's notes tell you how to split the fees for tax. [both] So the fees are in all three exhibits, and most of the mistakes in this one come from the fees. Keep them straight, and you'll be fine.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image check 1:1 w=280
```

Now you try it. [go] Open the link below the video. [time] Give yourself about 18 minutes, [no] and fill in every cell before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Accounting income (income)

```screen
strip 1
# Two fees, and they are split differently
bridge h=400 $
- @a (start) Interest // and dividends | 72000
- @b Tax-exempt // interest | +18000
- @c Half of the // trustee's fees | -4000
- @d All of the tax // return fee | -2000
- @e (total) Accounting // income | 84000
eq $84,000 ÷ 2 | @lena **= $42,000 for Lena**
strip done 1 @e $84,000
```

Welcome back. The first amount is accounting income, and the agreement decides it. [a] The taxable interest and the dividends come to $72,000. [b] The tax-exempt interest counts, too, and that's $18,000. The $30,000 gain doesn't, because the agreement says it's principal. Now the fees. [c] The trustee's fees are $8,000, and only half of that is charged to income. [d] But the fee for the tax return is different. The agreement charges all of it to income, so the whole $2,000 comes off. [e] That's $84,000. If you got $85,000, you split both fees in half. And now you know what Lena's check was for. It's half, [lena] so $42,000.

## DNI (dni)

```screen
strip 2
# DNI has three kinds of income in it
table | Came in | Fees | In DNI
- @i1 Taxable interest | $34,000 | @i2 ($8,000) | @i3 $26,000
- @q1 Qualified dividends | 38,000 | @q2 0 | @q3 38,000
- @x1 Tax-exempt interest | 18,000 | @x2 (2,000) | @x3 16,000
- (total) @t Total | $90,000 | ($10,000) | $80,000
text @g The $30,000 gain ==@g+1 is not in here==
strip done 2 @t $80,000
```

Next is DNI. Build this one a kind of income at a time, because you'll need the pieces later. All $10,000 of the fees come off now, no matter which side paid, and the notes tell you where. [i1] The taxable interest is $34,000, [i2] and the notes put $8,000 of the fees against it. [i3] That leaves $26,000. [q1] The dividends [q2] don't lose anything, [q3] so they stay at $38,000. [x1] The tax-exempt interest [x2] takes the last $2,000, [x3] and that leaves $16,000. [t] Add those up, and DNI is $80,000. [g] The gain stays out, because the agreement keeps it in principal, and nobody received it.

## Who goes first (tiers)

```screen
strip 3
# Lena goes first, and Theo gets what is left
svg h=440
<g data-at="dn"><text x="0" y="40" font-weight="500">DNI: $80,000</text></g>
<bar x="0" y="66" width="767" class="dark" data-at="dn" />
<bar x="779" y="66" width="682" class="gray" data-at="dn" />
<g data-at="ck"><text x="0" y="236" font-weight="500">The two checks: $92,000</text></g>
<bar x="0" y="262" width="767" class="dark" data-at="le" />
<g data-at="le"><text x="0" y="384" font-weight="500">$42,000</text><text class="ax" x="0" y="430">Lena, first tier</text></g>
<bar x="779" y="262" width="682" class="gray" data-at="th" />
<g data-at="th"><text x="779" y="384" font-weight="500">$38,000</text><text class="ax" x="779" y="430">Theo, second tier</text></g>
<bar x="1473" y="262" width="207" class="green" data-at="fr" />
<g data-at="fr"><text x="1473" y="384" font-weight="500">$12,000</text><text class="ax" x="1473" y="430">Principal</text></g>
text @pro Sharing the DNI by size would give Theo ~~$43,478~~
small @same Share by size only when two people are in the same tier
```

Now the part that we came for. [dn] There's $80,000 of DNI, [ck] and $92,000 of checks. Who gets taxed? The law makes two lines. The first tier is income that has to be paid out every year. [le] That's Lena. She takes her $42,000 of DNI right off the top. The second tier is everything else, like a payment that the trustee chose to make. [th] That's Theo, and he gets whatever DNI is left. It's $38,000. [fr] So the other $12,000 of his check is principal, and it's tax-free. It isn't tax-exempt interest. It just isn't income to him. [pro] Now, you might have wanted to share the DNI by the size of the checks. That would put $43,478 on Theo, and it's wrong. [same] You only share by size when two people are in the same tier, and these two aren't.

## The trust's deduction (deduct)

```screen
strip 3
# The deduction, and what the trust is taxed on
[left 50]
table The trust's deduction | Amount
- @c1 Both checks | $92,000
- @c2 The part over DNI | (12,000)
- @c3 Tax-exempt interest | (16,000)
- (total) @c4 Deduction | $64,000
[right]
table The trust's return | Amount
- @r1 Interest and dividends | $72,000
- @r2 Capital gain | ==@who 30,000==
- @r3 Deductible fees | (8,000)
- @r4 Exemption | (100)
- @r5 Deduction | (64,000)
- (total) @r6 Taxable income | ==@look $29,900==
strip done 3 @c4 $64,000
```

Now the trust's deduction, and it's the same steps as last time. [c1] The checks add up to $92,000. [c2] Take off the $12,000 that's over DNI, [c3] and the $16,000 of tax-exempt interest. It's all of it, because all of DNI went out. [c4] That leaves $64,000. If you got $80,000, you forgot that last step. Next is the trust's own taxable income. [r1] It has $72,000 of interest and dividends, [r2] and here's where the gain comes in. [r3] $8,000 of the fees is deductible. [r4] The exemption is $100, not $300, because only half of the income has to go out. [r5] Then take off the $64,000. [r6] That's $29,900. [look] Look at what it is: the $30,000 gain, less the $100. And that answers the question at the bottom. [who] Who's taxed on the gain? The trust is. Theo did get some principal, but that doesn't make it a gain.

## What each one reports (kone)

```screen
strip 4
# Each one gets a slice of every kind
table | In DNI | Lena, 52.5% | Theo, 47.5%
- @k1 Taxable interest | $26,000 | $13,650 | ==@k1b $12,350==
- @k2 Qualified dividends | 38,000 | ==@k2b $19,950== | 18,050
- @k3 Tax-exempt interest | 16,000 | ==@k3b $8,400== | 7,600
- (total) @k4 DNI carried out | $80,000 | @k4 $42,000 | @k4 $38,000
eq @p $42,000 ÷ $80,000 | @p2 **= 52.5%**
```

The last three amounts are about what each person reports. Lena doesn't get to say that hers was all tax-exempt. Everybody gets the same mix that's in DNI. [p] So divide. Lena has $42,000 of the $80,000, [p2] and that's 52.5%. Theo has the other 47.5%. [k2] Take 52.5% of the dividends, [k2b] and Lena reports $19,950. [k3] The same share of the tax-exempt interest [k3b] is $8,400, and it's still tax-exempt on her return. [k1] Then Theo's share of the taxable interest [k1b] is $12,350. Use the $26,000 for that, not the $34,000, because the fees have already come off. [k4] The simulation only asks for those three, but fill in the rest anyway, and check that the columns add up.

## Prove it (check)

```screen
strip 4
# Everything the trust deducted shows up somewhere
[left 68]
table Taxable income | Amount
- @v1 Lena: interest and dividends | $33,600
- @v2 Theo: interest and dividends | 30,400
- (total) @v3 What they report | $64,000
text @v4 The trust's deduction: ==@v4+1 $64,000==
strip done 4 @v4 Agrees at $64,000
[right]
image will 1:1 w=360
```

Here's a good way to prove it. The trust deducted $64,000. Somebody has to report that. [v1] Lena's taxable interest and dividends come to $33,600. [v2] Theo's come to $30,400. [v3] Together, that's $64,000. [v4] It agrees with the deduction, to the dollar. If it doesn't, the usual reason is that somebody left the tax-exempt interest in on one side, and took it out on the other.

## The habits to keep (recap)

```screen
# Five habits for a complex trust
[left 66]
recap
- @h1 Read who pays each fee | @h1b One was split, and one was not
- @h2 Build DNI by kind | @h2b You need the pieces later
- @h3 Pay the first tier first | @h3b Lena had to be paid
- @h4 Take out tax-exempt income | @h4b $80,000 became $64,000
- @h5 Match the deduction | @h5b To what they report
[right]
image gift-estate-vault 1:1 w=360
```

So take these with you. [h1] Read which side pays each fee, [h1b] because they're not always split the same way. [h2] Build DNI one kind of income at a time. [h2b] You'll need the pieces. [h3] The people who have to be paid go first, [h3b] and they use up DNI before anybody else does. [h4] Take the tax-exempt income out of the deduction. [h4b] That's the step that's easiest to miss. [h5] And match the deduction [h5b] to what the beneficiaries report.

## Where to go next (outro)

That's a whole trust return, from the bank's records to both of their tax returns. [links] The simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll leave trusts, and look at organizations that usually don't pay income tax. We'll see how they win that, and we'll start with a famous one that lost it. [date] See you there.
