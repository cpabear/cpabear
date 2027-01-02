---
number: 8.1
title: Who is who in a trust, // and who pays the tax
subtitle: One trust, and four ways to write it
bear: piggy
voice: Tegan
spoken: shine
links: Trusts: the chapter, its practice questions, and a simulation
---

## Three people, one tax bill (hook)

```screen
# A trust holds property __@ti1* for somebody else__
cards h=230
- @a ![endowment-gift] __@a1 Ruth__ ;; Gives the property
- @b ![banker] __@b1 Black Bear Bank__ ;; Looks after it
- @c ![rent-and-orchard-income] __@c1 Clara__ ;; Gets the income
--- @rt
# Ruth put bonds __@rt1 in a trust__
[left 38]
image bond 1:1 w=480
[right]
big @bo They are worth ((@bo1=black $1,500,000))
table What the trust pays out | Who gets it
- @cl The interest, for life | __@cl1 Clara__
- @lo The bonds, after that | __@lo1 Louis__
text @in Interest in 2026: ((@in1 $60,000))
--- @wh
# Who pays __@wh1 the tax__ on that $60,000?
cards h=230
- @x1 ![endowment-gift] __@x1b Ruth?__ ;; Gave the bonds away
- @x2 ![rent-and-orchard-income] __@x2b Clara?__ ;; Gets the checks
- @x3 ![safe] __@x3b The trust?__ ;; Isn't a person
```

A trust is a way to hold property [ti1] for somebody else. [a] One person gives the property, and writes the rules. That's [a1] Ruth. [b] Somebody looks after it, and follows those rules. Here, it's [b1] a bank. [c] And somebody else gets the good of it. That's Ruth's sister, [c1] Clara. [rt] Last year, Ruth put her bonds [rt1] in a trust, [bo] and they're worth [bo1] $1.5 million. [cl] Clara gets the interest [cl1] for as long as she lives. [lo] After that, the bonds go to [lo1] Louis, who is Ruth's grandson. [in] In 2026, the bonds pay [in1] $60,000. [wh] So who pays [wh1] the tax on that? [x1] [x1b] Ruth gave the bonds away. [x2] [x2b] Clara gets the checks, but she can't touch the bonds. [x3] And [x3b] the trust isn't even a person. [title] It could be any one of the three. In this video, we'll see [who] who is who, and then [conduit] the basic rule. We'll look at [types] two kinds of trust, and [cost] what it costs to keep money in one. Then we'll get to [grantor strings] the trusts that the law ignores, [living] the living trust, and [order] two questions that sort them all out.

## Who is who (who)

```screen
# Everybody in a trust __@ti1 has a job__
svg h=560
<building x="560" y="0" width="520" height="500" />
<g data-at="r"><picture name="endowment-gift" x="140" y="330" width="230" height="230" /><text x="140" y="392" text-anchor="middle" font-weight="500">Ruth</text><text class="ax" x="140" y="442" text-anchor="middle" hl="r2*">Grantor</text></g>
<road y="230" from="275" to="530" data-at="r+1" />
<g data-at="b"><text x="820" y="176" text-anchor="middle" font-weight="500">Black Bear Bank</text><text class="ax" x="820" y="226" text-anchor="middle" hl="b2*">Trustee</text></g>
<g data-at="p"><icon name="scroll-text" x="820" y="298" size="64" class="green" /><text x="820" y="394" text-anchor="middle" font-weight="500">The bonds</text><text class="ax" x="820" y="444" text-anchor="middle" hl="p2*">Corpus, or principal</text></g>
<road y="110" from="1110" to="1290" data-at="c" />
<g data-at="c"><picture name="rent-and-orchard-income" x="1400" y="190" width="190" height="180" /><text x="1400" y="232" text-anchor="middle" font-weight="500">Clara</text><text class="ax" x="1400" y="278" text-anchor="middle" hl="c2*">Income beneficiary</text></g>
<road y="390" from="1110" to="1290" data-at="l" />
<g data-at="l"><picture name="trustee-gives-painting" x="1400" y="480" width="190" height="180" /><text x="1400" y="522" text-anchor="middle" font-weight="500">Louis</text><text class="ax" x="1400" y="556" text-anchor="middle" hl="l2*">Remainderman</text></g>
--- @tr
# Think of __@tr1 a fruit tree__
[left 42]
image permanent-principal 1:1 w=540
[right]
list plain
- @f1 __@f1b The fruit is income__ ;; Interest, dividends, and rent
- @f2 __@f2b The tree is corpus__ ;; The bonds themselves
--- @ga
# What if the bank __@ga1 sells a bond at a gain__?
buckets h=220
- @g1 ![rent-and-orchard-income] Clara
  - @g2 Would like __@g2b more income__ now
- @g3 ![trustee-gives-painting] Louis
  - @g4 Would like __@g4b bonds that grow__
text @g5 Usually, the gain is __@g5b* part of the corpus__. It stays in, for Louis.
```

Let's get the names straight first, because [ti1] everybody has a job. [r] Ruth is [r2] the grantor. That's the person who sets up the trust, and puts something in it. [b] The bank is [b2] the trustee. It runs things, and it has to follow the agreement that Ruth signed. [p] The property inside is called [p2] the corpus, or the principal. [c] Clara gets the income, so she's [c2] the income beneficiary. [l] And Louis is waiting. He gets what's left when the trust ends, so he's [l2] the remainderman. [tr] If you mix up income and corpus, think of [tr1] a fruit tree. [f1] The fruit is [f1b] the income. That's the interest, the dividends, and the rent. [f2] The tree is [f2b] the corpus. [ga] Now, what if the bank [ga1] sells a bond at a gain? Whose money is that? [g1] Clara [g2] would like [g2b] more income today. [g3] Louis [g4] would like [g4b] the bonds to grow. [g5] Usually, the gain is [g5b] part of the corpus, so it stays in the trust, for Louis.

## What goes out, and what stays (conduit)

```screen
# A trust is taxed only on __@ti1* what it keeps__
buckets h=230
- @o1 ![rent-and-orchard-income] What goes out
  - @o2 Taxed to __@o2b the person who gets it__
- @k1 ![locked-fund] What stays in
  - @k2 Taxed to __@k2b the trust__
--- @al
# Say that the bank __@al1 has to pay out__ all the income
[left 62]
stack max=60 The $60,000 of interest
- @all green 60 ((@all1 $60,000)) ;; Paid to Clara
text @al2 Clara is taxed on __@al3 all of it__
[right]
image rent-and-orchard-income 1:1 w=400
--- @so
# Now say that it __@so1 may hold some back__
[left 62]
stack max=60 The $60,000 of interest
- @some green 40 ((@some1 $40,000)) ;; Paid to Clara
- @kept gray 20 ((@kept1=black $20,000)) ;; Kept in the trust
text @so2 Each of them is taxed __@so3 on one part__
[right]
image locked-fund 1:1 w=400
--- @de
# Nobody is __@de1 taxed twice__
table What each return shows | The trust | Clara
- @d1 Interest | $60,000 | @d3 $40,000
- @d2 Deduction for paying Clara | ((@d2b (40,000))) | @d3
- @d4 (total) Taxed | ((@d4b=black $20,000)) | @d5 ((@d5b=black $40,000))
text @kone The trust sends Clara a __@kone1* Schedule K-1__ with her share
```

Now the basic rule. A trust is taxed only on [ti1] what it keeps. [o1] What goes out [o2] is taxed to [o2b] the person who gets it. [k1] What stays in [k2] is taxed to [k2b] the trust. [al] Let's try that. Say that the agreement tells the bank [al1] to pay out all the income, every year. To keep it simple, we'll leave out the bank's fee. [all] Then Clara gets [all1] $60,000, [al2] and she's taxed on [al3] all of it. [so] Now change one line. Say that the bank [so1] may hold some back. [some] It sends Clara [some1] $40,000, [kept] and it keeps [kept1] $20,000. [so2] Each of them is taxed [so3] on one part. [de] And [de1] nobody is taxed twice. Here's how that works. [d1] The trust's return starts with the whole $60,000. [d2] Then it takes [d2b] a deduction for the $40,000 that it paid out. [d4] So the trust is taxed on [d4b] $20,000. [d3] That same $40,000 goes on Clara's return, [d5] and she's taxed on [d5b] $40,000. [kone] She finds out her share from a form that the trust sends her, [kone1] {Schedule K-1|Schedule K one}.

## Simple or complex (types)

```screen
# A simple trust __@ti1* passes three tests__
cards h=230
- @t1 ![rent-and-orchard-income] __@t1b All the income__ ;; The agreement says // it must be paid out
- @t2 ![donation-jar] __@t2b No charity__ ;; It gives nothing // to one this year
- @t3 ![permanent-principal] __@t3b No corpus__ ;; None is paid out // this year
text @cx If it fails one, it is __@cx1* a complex trust__
--- @dr
# Run the tests again __@ti2 every year__
table tight The agreement says | The bank pays Clara | The trust is
- @y1 Pay out all the income | The income | @a1 __@a1b Simple__
- @y2 Pay out all the income | @y2b The income, and __@y2c $9,000 of corpus__ | @a2 __@a2b Complex__
- @y3 The bank may hold some back | @y3b All the income, anyway | @a3 __@a3b=yellow Complex__
--- @ru
# Look at what the agreement __@ru1* requires__
[left 38]
image old-contract 1:1 w=480
[right]
big @ru2 Can the bank keep income?
list plain
- @ru3 If it can, the trust __@ru4 is complex__
- @ru5 Even if the bank __@ru6=yellow pays out every dollar__
--- @ex
# The exemption goes by __@ex1 the agreement__, too
table The agreement says | The trust's exemption
- @e1 Pay out all the income | ((@e1b $300))
- @e2 The bank may hold some back | ((@e2b=black $100))
text @e3 In the year of the $9,000, it's complex, __@e4* but still gets $300__
```

Those two agreements have names. [ti1] A simple trust passes three tests. [t1] The agreement says that [t1b] all the income must be paid out, every year. [t2] Nothing goes [t2b] to charity. [t3] And [t3b] no corpus is paid out this year. [cx] If a trust fails even one of those, it's [cx1] a complex trust. [dr] You run the tests again [ti2] every year, so let's try three years. [y1] First, the bank has to pay out all the income, and it does. [a1] That's [a1b] simple. [y2] The next year, it also gives Clara [y2b] [y2c] $9,000 of corpus, to fix her roof. [a2] So for that year, the trust is [a2b] complex. [y3] In the last one, the agreement is different. The bank may hold some income back. [y3b] But it pays out every dollar anyway. [a3] That's still [a3b] complex. [ru] Why? Because you look at what the agreement [ru1] requires, and not at what the bank happened to do. [ru2] Ask if the bank can keep income. [ru3] If it can, the trust [ru4] is complex, [ru5] even in a year when it [ru6] pays out every dollar. [ex] Every trust gets a small deduction called an exemption, and that goes by [ex1] the agreement, too. [e1] If all the income must go out, it's [e1b] $300. [e2] If the bank may hold some back, it's [e2b] $100. [e3] So in the year of the new roof, the trust is complex, [e4] but it still gets $300.

## What it costs to keep money in (cost)

```screen
# A trust reaches the top rate __@ti1* very fast__
[left 38]
image tax-bracket-steep-stairs 1:1 w=500
[right]
table In 2026 | The 37% rate starts at
- @p1 A single person | @p1b about $640,000
- @p2 A trust | ((@p2b $16,000))
text @p3 These amounts __@p3b change every year__
--- @tw
# So what does the __@tw1 $20,000__ cost in the trust?
[left 62]
eq $20,000 | @ex - $100 exemption | @ta = __@ta1 $19,900__
stack max=19.9 The rates on it
- @low gray 16 $16,000 ;; 10%, 24%, and 35%
- @top green 3.9 ((@top1 $3,900)) ;; 37%
text @niit The 3.8% tax on investment income __@niit1 hits the same $3,900__
[right]
image locked-fund 1:1 w=360
--- @cm
# Paying it out can __@cm1 cut the tax__
[left 52]
columns h=360 max=6000 $
- @c1 gray Kept in // the trust | ((@c1b=black 5442))
- @c2 green Paid to // Clara | ((@c2b 2400))
[right]
text @c3 Say that Clara's rate is __@c3b 12%__
text @c4 The same $20,000 costs __@c4b* less than half__ as much
--- @sx
# The bank gets __@sx1* 65 extra days__ to decide
timeline 0..12 pad=170 w=480
- @s1 year gray 0..6 2026
- @s2 year green 6..12 2027
- @s3 6 ^ December 31 ;; The year ends
- @s4 10.5 __@s4b March 6__ ;; Day 65
text @s5 It can choose to count a payment in those days __@s5b as paid in 2026__
```

So is it a good idea to keep money in a trust? For tax, usually not. A trust reaches the top rate [ti1] very fast. [p1] In 2026, a single person pays the top rate, 37%, only on income over [p1b] about $640,000. [p2] A trust pays it on everything over [p2b] $16,000. [p3] Those amounts [p3b] change every year, so you don't have to memorize them. Just remember how low the trust's is. [tw] Our trust kept [tw1] $20,000. [ex] Take off its $100 exemption, [ta] and it's taxed on [ta1] $19,900. [low] The first $16,000 goes through the lower rates. [top] The last [top1] $3,900 is taxed at 37%. [niit] And the 3.8% tax on investment income [niit1] hits the same $3,900. [cm] So [cm1] paying it out can cut the tax. [c1] Kept in the trust, the $20,000 costs [c1b] $5,442. [c3] Now say that Clara's own tax rate is [c3b] 12%. [c2] If the bank sends the money to her, she pays [c2b] $2,400. [c4] That's [c4b] less than half as much. [sx] The bank even gets [sx1] 65 extra days to decide. [s1] [s3] The year ends on December 31. [s2] But a complex trust can make a payment as late as [s4] [s4b] March 6, [s5] and choose to count it [s5b] as paid in 2026.

## When the law ignores the trust (grantor)

```screen
# What if Ruth still __@ti1 has a say__?
[left 38]
image plan-booklet-readers 1:1 w=480
[right]
big @g1 Add one line to the agreement
list plain
- @g2 Every year, Ruth chooses __@g2b who gets the income__
- @g3 And who gets __@g3b the bonds__
- @g4 She can't take __@g4b any of it__ herself
--- @sv
# The money goes to Clara, __@ti2=yellow and the bill to Ruth__
svg h=430
<building x="570" y="0" width="480" height="330" />
<g><text x="810" y="186" text-anchor="middle" font-weight="500">The trust</text><text class="ax" x="810" y="236" text-anchor="middle">$60,000 of interest</text></g>
<g data-at="ru"><picture name="endowment-gift" x="140" y="330" width="220" height="220" /><text x="140" y="392" text-anchor="middle" font-weight="500" hl="bill2">Ruth</text></g>
<g data-at="cash"><picture name="rent-and-orchard-income" x="1450" y="330" width="220" height="220" /><text x="1450" y="392" text-anchor="middle" font-weight="500">Clara</text></g>
<road y="180" from="1080" to="1320" around="1200" data-at="cash" />
<g data-at="cash"><icon name="banknote" x="1200" y="180" size="68" /><text class="ax" x="1200" y="270" text-anchor="middle">The money</text></g>
<road y="180" from="540" to="280" around="410" data-at="bill" class="green" />
<g data-at="bill"><icon name="receipt-text" x="410" y="180" size="68" class="green" /><text class="ax" x="410" y="270" text-anchor="middle">The tax bill</text></g>
--- @lo
# It is called __@lo1* a grantor trust__
table What happened in the trust | Ruth reports | Clara reports
- @h1 $60,000 of interest | ((@h1b $60,000)) | @h1c ((@h1d=black $0))
- @h2 A gain on a bond, too | @h2b __@h2c All of it__ | $0
text @h3 It's as if Ruth __@h3b still owned the bonds__, and sent Clara a gift
```

So far, Ruth has let go of everything. [ti1] What if she still has a say? [g1] Add one line to the agreement. [g2] Every year, Ruth chooses [g2b] which of her relatives gets the income, [g3] and even [g3b] the bonds. [g4] She can't take [g4b] any of it herself. [sv] [ru] This year, Ruth picks Clara, [cash] and the bank sends Clara the money. [bill] But [ti2] the tax bill goes to Ruth, [bill2] because she never really let go. [lo] This is called [lo1] a grantor trust. For income tax, the law looks right through it. [h1] Ruth reports [h1b] all $60,000, [h1c] and Clara reports [h1d] nothing. [h2] If the bank sells a bond at a gain, [h2b] [h2c] Ruth is taxed on the gain, too. [h3] It's as if she [h3b] still owned the bonds, and sent Clara a gift.

## Five strings (strings)

```screen
# Five strings, and __@ti1* any one is enough__
cards h=165
- @s1 ![open-gate] __@s1b Take it back__ ;; She can cancel the trust
- @s2 ![sorting] __@s2b Choose__ ;; She picks who gets it
- @s3 ![cycle] __@s3b Get it back later__ ;; A chance worth over 5%
- @s4 ![couple] __@s4b Income__ ;; For her or her spouse
- @s5 ![friend-loan] __@s5b Easy terms__ ;; A loan with no security
--- @ir
# "Irrevocable" __@ir1=yellow does not settle it__
[left 38]
image law-and-lock 1:1 w=480
[right]
big @ir2 She can't take the property back
list plain
- @ir3 That cuts __@ir4 only one string__
- @ir5 If she still chooses who gets the income, __@ir6* she still pays the tax__
```

What counts as not letting go? There are five things, and [ti1] any one is enough. Think of each one as a string, tied to the property, with Ruth holding the other end. [s1] She can cancel the trust, and [s1b] take everything back. [s2] She can [s2b] choose who gets the money, like we just saw. [s3] The property might [s3b] come back to her someday. That one counts if her chance is worth more than 5% of the trust. [s4] Then there's [s4b] income. If it can go to her, or to her spouse, that's a string. [s5] And the last one is [s5b] a deal that no stranger would get, like a loan from the trust with no security. [ir] Here's a trap. Some trusts are called "irrevocable," and [ir1] that doesn't settle it. [ir2] It means that she can't take the property back. [ir3] But that cuts [ir4] only one string. [ir5] If she still chooses who gets the income, [ir6] she still pays the tax.

## A living trust (living)

```screen
# A living trust __@ti1 is the most common kind__
timeline 0..10 pad=170 w=420
- @made 0 __@made1 Ruth sets it up__ ;; She can take it back
- @life span gray 0..6 Ruth is taxed
- @dies 6 __@dies1 Ruth dies__ ;; Nobody can take it back
- @own span green 6..10 Taxed on its own
--- @wy
# So __@wy1 why do people do it__?
cards h=230
- @prob ![courthouse] __@prob1* No probate__ ;; The court process // for a will
- @est ![estate] __@est1=yellow* Still in her estate__ ;; It can be subject // to the estate tax
- @bas ![heirs-get-a-fresh-price] __@bas1* A new basis__ ;; The value on the day // that she died
```

The first string is the most common one. You've probably heard of [ti1] a living trust. It's also called a revocable trust. [made] Ruth [made1] would put her property in, but she could take it back at any time. [life] So as long as she's alive, she's taxed on all of it. [dies] When [dies1] she dies, nobody can take it back anymore. [own] From then on, it's a taxpayer of its own, simple or complex. [wy] So [wy1] why do people do it? [prob] The property doesn't go through [prob1] probate, which is the court process for a will. [est] But it's [est1] still in her estate. A living trust doesn't save any estate tax. [bas] And because it's in her estate, it gets [bas1] a new basis, which is its value on the day that she died.

## Two questions, in order (order)

```screen
# Ask __@ti1 two questions__, in this order
fork
- @q1 Did the grantor // let go of everything? | @q1n No > The grantor pays
- @q2 Did the income // go out? | @q2n No > The trust pays
- @q3 (end) The beneficiary pays
--- @sm
# The same $60,000, __@sm1 under four agreements__
table Who is taxed on it? | Ruth | Clara | The trust
- @a1 It all goes to Clara | $0 | @a1b __@a1c $60,000__ | $0
- @a2 The bank may hold some back | 0 | @a2b __@a2c 40,000__ | @a2d __@a2e 20,000__
- @a3 Ruth chooses who gets it | @a3b __@a3c 60,000__ | 0 | 0
- @a4 Ruth can take it all back | @a4b __@a4c 60,000__ | 0 | 0
```

So how do you sort out any trust? Ask [ti1] two questions, in this order. [q1] First, did the grantor let go of everything? [q1n] If not, the grantor pays, and you're done. [q2] If so, follow the money. Did the income go out? [q2n] What didn't go out is taxed to the trust. [q3] And what did go out is taxed to the beneficiary. [sm] Now look at the same $60,000, [sm1] under four agreements. [a1] If it all has to go to Clara, [a1b] [a1c] she's taxed. [a2] If the bank may hold some back, [a2b] [a2c] she's taxed on what she gets, [a2d] [a2e] and the trust is taxed on the rest. [a3] If Ruth chooses who gets it, [a3b] [a3c] Ruth is taxed on everything. [a4] And if Ruth can take it all back, [a4b] [a4c] it's the same.

## The whole thing on one screen (recap)

```screen
# Who pays the tax on a trust's income?
recap
- @r1 :users-round: The people | @r1b Grantor, trustee, __@r1c* beneficiaries__
- @r2 :arrow-right-left: The rule | @r2b A trust is taxed on __@r2c* what it keeps__
- @r3 :list-checks: Simple or complex | @r3b What the agreement __@r3c* requires__
- @r4 :trending-up: The cost of keeping | @r4b 37% starts at __@r4c* a low amount__
- @r5 :link: Any of five strings | @r5b __@r5c* The grantor__ is taxed on all of it
- @r6 :scroll-text: A living trust | @r6b No probate, but __@r6c* still in the estate__
```

Here it all is on one screen. [r1] A trust has [r1b] a grantor, a trustee, and [r1c] beneficiaries. [r2] The trust is taxed [r2b] only on [r2c] what it keeps. [r3] It's simple or complex by [r3b] what the agreement [r3c] requires, and not by what the trustee does. [r4] Keeping income is expensive, [r4b] because the top rate starts at [r4c] a low amount. [r5] If the grantor keeps any one of five strings, [r5b] [r5c] the grantor is taxed on all of it. [r6] And a living trust [r6b] skips probate, but it's [r6c] still in the estate.

## Where to go next (outro)

[links] So before you work out a trust's tax, read the agreement, and look for strings. [next] In the next video, Ruth has let go, and the bank has its receipts for the year. We'll work out how much of Clara's check is taxable income. [date] Thanks for listening.
