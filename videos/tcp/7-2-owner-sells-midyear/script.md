---
number: 7.2
title: An owner sells midyear: // who is taxed on the year
subtitle: By the day, or by the books
bear: balloons
voice: Tegan
spoken: shine
links: S Corporations: the chapter and its practice questions
---

## A form in the mail (hook)

```screen
# An owner sells __@ti1 in the middle of the year__
[left 38]
image year-cut-in-two 1:1 w=450
[right]
big @a1 The seller and the buyer // have to __@a2 split the year's income__
list
- @a3 Who pays tax on __@a4 which part__?
--- @may
# Faye owns __@ti2 half of Cub Corp.__
[left 38]
image shares 1:1 w=450
[right]
big @sold On __@sold2 May 26__, // she sells __@sold3 all of her shares__
list
- @sold4 __@sold5 Ivan__ buys them
--- @form
# Schedule K-1 tells an owner __@tell what to report__
[left 38]
image envelope 1:1 w=430
[right]
doc Schedule K-1 ;; Cub Corp., 2026
- Shareholder | Faye
- Shares sold | May 26
- @k Business income | ((@k2 $73,000))
--- @q
# Is that __@ti3=yellow a mistake__?
buckets h=230
- @q1 ![tax-return] __@q1b The form says__
  - @q2 __@q2b $73,000__ of income
- @q3 ![books-close] __@q3b The books say__
  - @q4 She earned __@q4b $25,000__ // by the day she left
```

When somebody sells their part of a business [ti1] in the middle of the year, [a1] the seller and the buyer have to [a2] split the year's income. [a3] So who pays tax on [a4] which part? [may] Take Faye. She owned [ti2] half of Cub Corp., an S corporation that builds furniture. [sold] On [sold2] May 26, she sold [sold3] all of her shares, [sold4] and [sold5] Ivan bought them. [form] The next spring, a Schedule K-1 comes in the mail. That's the form that tells an owner [tell] what to report. [k] Her share of Cub's income for the year is [k2] $73,000. [q] That can't be right, can it? [q1] [q1b] The form says [q2] [q2b] $73,000. [q3] But she knows [q3b] the books. [q4] Up to the day she left, her half of the income was [q4b] $25,000. So is it [ti3] a mistake? [title] It isn't. In this video, you'll see [daily] where the $73,000 came from, [close] how she could have had the $25,000 instead, [partner] and why a partnership starts from the other answer.

## What really happened (real)

```screen
# Most of the income came in __@ti1 after Faye left__
svg h=500
<g transform="translate(0 -86)"><g data-at="by+0.4"><text x="20" y="130" font-weight="500" hl="grn">Through May 26</text><text x="330" y="130" ring="by2">$50,000</text></g>
<g data-at="aft+0.4"><text x="614" y="130"><tspan font-weight="500">After May 26</tspan></text><text x="870" y="130" ring="aft2">$315,000</text></g>
<g data-at="by" data-fx="fade"><column x="14" y="479" width="93" height="51" class="green" /><column x="144" y="479" width="93" height="51" class="green" /><column x="274" y="466" width="93" height="64" class="green" /><column x="404" y="453" width="93" height="77" class="green" /><column x="534" y="434" width="76" height="96" class="green" /></g>
<g data-at="aft" data-fx="fade"><column x="614" y="434" width="13" height="96" class="gray" /><column x="664" y="389" width="93" height="141" class="gray" /><column x="794" y="338" width="93" height="192" class="gray" /><column x="924" y="274" width="93" height="256" class="gray" /><column x="1054" y="146" width="93" height="384" class="gray" /><column x="1184" y="146" width="93" height="384" class="gray" /><column x="1314" y="178" width="93" height="352" class="gray" /><column x="1444" y="242" width="93" height="288" class="gray" /></g>
<path d="M6 532H1560" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="60" y="580" text-anchor="middle">Jan</text><text class="ax" x="190" y="580" text-anchor="middle">Feb</text><text class="ax" x="320" y="580" text-anchor="middle">Mar</text><text class="ax" x="450" y="580" text-anchor="middle">Apr</text><text class="ax" x="580" y="580" text-anchor="middle">May</text><text class="ax" x="710" y="580" text-anchor="middle">Jun</text><text class="ax" x="840" y="580" text-anchor="middle">Jul</text><text class="ax" x="970" y="580" text-anchor="middle">Aug</text><text class="ax" x="1100" y="580" text-anchor="middle">Sep</text><text class="ax" x="1230" y="580" text-anchor="middle">Oct</text><text class="ax" x="1360" y="580" text-anchor="middle">Nov</text><text class="ax" x="1490" y="580" text-anchor="middle">Dec</text></g>
text The whole year: __@tot $365,000__. Faye's half of $50,000: __@obv2* $25,000__
```

Here's Cub's year, month by month. [by] It was a slow spring. By May 26, Cub had made only [by2] $50,000. [aft] Then a hotel chain ordered new furniture for every room. [ti1] After Faye left, Cub made another [aft2] $315,000. That's [tot] $365,000 for the year. If you're Faye, the answer looks easy. You were there for [grn] the green part, and half of that is [obv2] $25,000.

## By the day (daily)

```screen
# The daily rule makes __@ti1 every day the same__
svg h=420
<g transform="translate(0 -166)"><g data-at="fl+0.4"><text x="20" y="250" font-weight="500">Faye's days</text></g>
<g data-at="fl2+0.4"><text x="664" y="250" font-weight="500">Ivan's days</text></g>
<g data-at="fl" data-fx="fade"><column x="14" y="332" width="93" height="198" class="green" /><column x="144" y="351" width="93" height="179" class="green" /><column x="274" y="332" width="93" height="198" class="green" /><column x="404" y="338" width="93" height="192" class="green" /><column x="534" y="332" width="76" height="198" class="green" /></g>
<g data-at="fl2" data-fx="fade"><column x="614" y="332" width="13" height="198" class="gray" /><column x="664" y="338" width="93" height="192" class="gray" /><column x="794" y="332" width="93" height="198" class="gray" /><column x="924" y="332" width="93" height="198" class="gray" /><column x="1054" y="338" width="93" height="192" class="gray" /><column x="1184" y="332" width="93" height="198" class="gray" /><column x="1314" y="338" width="93" height="192" class="gray" /><column x="1444" y="332" width="93" height="198" class="gray" /></g>
<path d="M6 532H1560" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="60" y="580" text-anchor="middle">Jan</text><text class="ax" x="190" y="580" text-anchor="middle">Feb</text><text class="ax" x="320" y="580" text-anchor="middle">Mar</text><text class="ax" x="450" y="580" text-anchor="middle">Apr</text><text class="ax" x="580" y="580" text-anchor="middle">May</text><text class="ax" x="710" y="580" text-anchor="middle">Jun</text><text class="ax" x="840" y="580" text-anchor="middle">Jul</text><text class="ax" x="970" y="580" text-anchor="middle">Aug</text><text class="ax" x="1100" y="580" text-anchor="middle">Sep</text><text class="ax" x="1230" y="580" text-anchor="middle">Oct</text><text class="ax" x="1360" y="580" text-anchor="middle">Nov</text><text class="ax" x="1490" y="580" text-anchor="middle">Dec</text></g>
--- @work
# __@ti2 Per share, per day__: $73,000 for Faye
eq $365,000 ÷ 365 | @q0 = __@q1 $1,000 a day__ | @q2 × 1/2 | @q3 = __@q4 $500 a day__
table Half of Cub Corp.'s shares | Days | Income
- @f1 Faye | __@f1b 146__ | ((@f1c $73,000))
- @f2 Ivan | __@f2b 219__ | __@f2c 109,500__
- (total) @f3 The year | 365 | __@f3b $182,500__
--- @who
# __@ti3 The day of the sale__ belongs to the seller
timeline 0..365 pad=60
- @d1 span green 0..146 Faye: 146 days
- @d2 span gray 146..365 Ivan: 219 days
- @day 146 w=520 May 26 ;; Still Faye's day
text @nx Ivan's first day is __@nx2 May 27__
--- @dec
# Every item is spread, even __@ti4=yellow one from December__
[left 38]
image farm-sold-in-december 1:1 w=450
[right]
table The land that Cub Corp. sells | Amount
- @l1 Gain in December | __@l1b $36,500__
- @l2 For each day of the year | __@l2b $100__
- @l3 For half of the shares | __@l3b $50__
- (total) @l4 Faye's 146 days | ((@l4b $7,300))
```

But an S corporation doesn't look at that, unless somebody asks it to. [fl] It takes the whole year's income, and it spreads it out [ti1] as if every day were the same. [fl2] Then it counts days. [work] The rule is called [ti2] per share, per day. Cub made $365,000, [q0] so that's [q1] $1,000 a day, [q2] and half of the shares [q3] get [q4] $500. [f1] Faye owned them for [f1b] 146 days. That's [f1c] $73,000, and there's the number on her form. [f2] Ivan has the other [f2b] 219 days, and [f2c] $109,500. [f3] Together, they have half of Cub's year, [f3b] $182,500. [who] There's a trap in the counting. Who gets May 26, [ti3] the day of the sale? [d1] [day] Faye does. The seller counts as the owner for that whole day. [d2] [nx] And the buyer starts [nx2] the next morning. So all 365 days are counted once. [dec] And it isn't only business income. Say that Cub also sells some land, [ti4] in December, when Faye is long gone. [l1] The gain is [l1b] $36,500. [l2] By the day, that's [l2b] $100, [l3] and half of it is [l3b] $50. [l4] Times 146 days, Faye reports [l4b] $7,300 of it. Now go back to the year without that land.

## What it does to her gain (sale)

```screen
# The income goes into __@ti1 her basis first__
[left 38]
image coin-jar 1:1 w=430
[right]
table Faye's shares | Amount
- @b1 Basis on January 1 | __@b1b $60,000__
- @b2 Her income through May 26 | __@b2b 73,000__
- (total) @b3 Basis on the day she sells | ((@b3b $133,000))
text @dis Cash she took out // would __@dis2 come off__, too
--- @gain
# So her gain is __@ti2 $67,000__
table The sale | With the income | Without it
- @s1 Price | __@s1b $200,000__ | $200,000
- @s2 Her basis | __@s2b (133,000)__ | @w2 __@w2b (60,000)__
- (total) @s3 Gain | ((@s3b $67,000)) | @w3 __@w3b=yellow $140,000__
text @tw The second column taxes // __@tw2=yellow the same $73,000 twice__
--- @buy
# Ivan __@ti3 starts at his price__
bridge h=420 $
- @i1 (start) What he paid | ((@i1b=black 200000))
- @i2 His income, // May 27 to December 31 | ((@i2b +109500))
- @i3 (total) December 31 | ((@i3b 309500))
```

That income has another job. It changes [ti1] her basis, which is what she has in the shares for tax purposes. [b1] Say that it was [b1b] $60,000 on January 1. [b2] Her income goes in, [b2b] $73,000, [b3] and that brings her to [b3b] $133,000 on the day she sells. [dis] If she'd taken any cash out during the year, that would [dis2] come off. [gain] Now look at the sale. [s1] Ivan pays her [s1b] $200,000. [s2] Subtract [s2b] $133,000, [s3] and [ti2] her gain is [s3b] $67,000. The mistake is to leave the income out. [w2] Then her basis would still be [w2b] $60,000, [w3] and her gain would be [w3b] $140,000. [tw] She'd be taxed on [tw2] the same $73,000 twice. [buy] What about Ivan? [i1] He [ti3] starts at his price, [i1b] $200,000. [i2] Then his own share of the income goes in, [i2b] $109,500. [i3] So on December 31, he's at [i3b] $309,500.

## By the books (close)

```screen
# __@ti1 Close the books__, and use what was really earned
[left 36]
image closing-books-funnel 1:1 w=430
[right]
table Faye's basis | By the day | By the books
- @d1 January 1 | $60,000 | @d1b $60,000
- @d2 Her income | 73,000 | ((@d2b 25,000))
- (total) @d3 May 26 | $133,000 | ((@d3b $85,000))
--- @both
# __@ti0 The total stays the same__, and __@ti2 the kind of income changes__
table Faye reports | By the day | By the books
- @c1 __@c1x Business income__ | @c1a $73,000 | @c1b __@c1c $25,000__
- @c2 __@c2x Gain on her shares__ | @c2a 67,000 | @c2b __@c2c 115,000__
- (total) @c3 Total | @c3a __@c3c $140,000__ | @c3b __@c3d $140,000__
text @mv __@mv2* $48,000__ moves from income to gain
--- @want
# They want __@ti3 different answers__
buckets h=230
- @w1 ![nell-sells] __@w1b Faye wants the books__
  - @w3b A capital gain usually // has __@w3c a lower rate__
- @w4 ![pocket] __@w4b Ivan wants the days__
  - @w5 __@w5b=yellow $48,000 more__ income // would land on him
```

So how does Faye get the $25,000? Cub can [ti1] close the books. That means it stops the year on May 26, counts what was really earned by then, and starts again. [d1] [d1b] Her January basis is the same. [d2] But now, her income is [d2b] $25,000. [d3] Less income went into her basis, so it's only [d3b] $85,000. [both] Put the income and the sale together. [c1] By the day, she has [c1a] $73,000 of business income, [c2] and [c2a] $67,000 of gain. [c1b] By the books, it's [c1c] $25,000 of income. [c2b] And with less basis, her gain goes up to [c2c] $115,000. [c3] Add up each column. [c3a] It's [c3c] $140,000, [c3b] and [c3d] $140,000. Each dollar that leaves [c1x] her income leaves her basis, too, so it comes back [c2x] as gain. So the choice doesn't change [ti0] how much she reports. It changes [ti2] the kind. [mv] [mv2] $48,000 moves out of business income, and into capital gain. [want] So [ti3] they want different answers. [w1] [w1b] Faye has held these shares for years, [w3b] so her gain usually gets [w3c] a lower rate. She'd like the books closed. [w4] But [w4b] Ivan wouldn't. [w5] That [w5b] $48,000 of business income doesn't disappear. It goes to him.

## Who has to agree (agree)

```screen
# When can an S corporation __@ti1 close its books__?
flow
- @a Did the seller's __@a2 whole interest__ end? | No > By the day
- @b Does everyone affected __@b2 agree__? | No > By the day
- @c (end) Close the books on the day of the sale
--- @sign
# __@ti2 Three of them__ have to agree
[left 38]
image three-signers 1:1 w=450
[right]
list plain
- @x1 :armchair: __@x1b Cub Corp.__, which makes the election
- @x2 :user: __@x2b Faye__, who sold her shares
- @x3 :user: __@x3b Ivan__, who bought them
text @x4 The owner of the other half // __@x4b does not have to__
text @x5 Ask __@x5b before the sale__ is signed
```

That's why it takes an agreement. To [ti1] close the books, there are two things to check. [a] First, did the seller give up [a2] everything? Faye sold all of her shares, so yes. [b] Second, does everyone who's affected [b2] agree? [c] If so, they elect to close the books. [sign] Here, that's [ti2] three of them. [x1] [x1b] Cub has to agree, [x2] and [x2b] Faye, [x3] and so does [x3b] Ivan. [x4] And the owner of the other half? That share of the income is the same either way, so that owner [x4b] doesn't have to. [x5] So Faye should ask for this [x5b] before she signs the sale, while Ivan still wants something from her.

## If she keeps some of her shares (some)

```screen
# What if Faye sells only __@ti1 10 of her 50 shares__?
svg h=300
<g data-at="g1" data-fx="fade"><many name="file-badge" count="10" across="10" x="40" y="60" size="56" step="62" data-at="g1" /><text x="347" y="180" text-anchor="middle" hl="g1b">50 shares</text><text class="ax" x="347" y="230" text-anchor="middle">Faye, through May 26</text></g>
<g data-at="g2" data-fx="fade"><many name="file-badge" count="8" across="8" x="760" y="60" size="56" step="62" data-at="g2" /><text x="1005" y="180" text-anchor="middle" hl="g2b">40 shares</text><text class="ax" x="1005" y="230" text-anchor="middle">Faye, from May 27</text></g>
<g data-at="g3" data-fx="fade"><many name="file-badge" count="2" across="2" x="1370" y="60" size="56" step="62" gray="2" data-at="g3" /><text x="1429" y="180" text-anchor="middle" hl="g3b">10 shares</text><text class="ax" x="1429" y="230" text-anchor="middle">Ivan, from May 27</text></g>
text @g4 __@g4a $1,000 a day__ for 100 shares // is __@g4b $10 a share__, each day
--- @cnt
# Count her days __@ti2 twice__
table Faye's shares | Shares × days | At $10
- @h1 50 shares | __@h1b 50 × 146__ | __@h1c $73,000__
- @h2 40 shares | __@h2b 40 × 219__ | __@h2c 87,600__
- (total) @h3 Faye's income | | ((@h3b $160,600))
text @h4 She still owns shares, so there is // __@h4b=yellow no closing the books__ this way
```

Now change one thing. Say that Faye sells only [ti1] 10 of her 50 shares. [g1] She has [g1b] all 50 through May 26. [g2] After that, she has [g2b] 40, [g3] and Ivan has [g3b] 10. [g4] Cub makes [g4a] $1,000 a day, and it has 100 shares in all, so each share earns [g4b] $10 a day. [cnt] Now count her days [ti2] twice. [h1] First, [h1b] 50 shares for 146 days. At $10 each, that's [h1c] $73,000, the same as before. [h2] Then [h2b] 40 shares for 219 days. That's [h2c] $87,600. [h3] So she reports [h3b] $160,600. [h4] And she's still an owner, so this is the case where that election [h4b] isn't open to her.

## Now make it a partnership (partner)

```screen
# A partnership starts from __@ti1 the other rule__
table Half of the business is sold | S corporation | Partnership
- @p1 If nobody does anything | @p1a __@p1c By the day__ | @p1b __@p1d* By the books__
- @p2 Then Faye's income is | @p2a $73,000 | @p2b __@p2c $25,000__
- @p3 If they all agree | @p3a By the books | @p3b __@p3c By the day__
- @p4 Then Faye's income is | @p4a $25,000 | @p4b __@p4c $73,000__
--- @debt
# A partner's basis also __@ti4 counts debt__
buckets h=230
- @e1 ![shares] __@e1b Ivan buys shares__
  - @e2 He starts at __@e2b his price__
- @e3 ![partners-share-the-load] __@e3b Ivan buys a partnership interest__
  - @e4 His price, plus __@e4b his share // of the partnership's debts__
```

Now take the same business and the same sale, and make it a partnership. It starts from [ti1] the other rule. [p1] If nobody does anything, [p1a] an S corporation goes [p1c] by the day. [p1b] A partnership goes [p1d] by the books. That's called interim closing. [p2] So in the partnership, [p2a] [p2b] Faye would have [p2c] her $25,000 without asking. [p3] [p3a] And if the partners like the other way better, [p3b] they can agree to go [p3c] by the day. That's called proration. [p4] [p4a] [p4b] Then she's back at [p4c] $73,000. [debt] There's one more difference. A partner's basis [ti4] counts debt, and a shareholder's doesn't. [e1] When Ivan [e1b] buys shares, [e2] he starts at [e2b] his price. [e3] When he [e3b] buys a partnership interest, [e4] he adds [e4b] his share of the partnership's debts.

## A partner who joins late (late)

```screen
# Nadia joins __@ti1 on October 1__
text @yr The partnership loses __@yr2 $160,000__ this year
timeline 0..12
- @t1 0 ^ January 1
- @t2 9 ^ October 1 ;; Nadia joins, at 25%
- @t3 span gray 0..9 $120,000 lost
- @t4 span green 9..12 $40,000 lost
text @n0 The partners agree: she takes 25% of __@n0b=yellow the whole year's loss__
--- @n1
# A new partner __@ti2=yellow* cannot buy an old loss__
[left 38]
image newcomer-midyear 1:1 w=450
[right]
table Nadia's share | 25% of | Loss
- @m1 What they agreed | __@m1b $160,000__ | __@m1c=yellow $40,000__
- @m2 What the law allows | __@m2b $40,000__ | ((@m2c $10,000))
```

There's one thing that partners can't agree to. Here's another partnership, in a bad year. [yr] It loses [yr2] $160,000. [t1] [t2] [ti1] On October 1, Nadia puts in some cash, and she gets a 25% interest. [t3] By then, $120,000 of the loss has already happened, [t4] and there's $40,000 to come. [n0] But the others want her money, so they put it in writing: Nadia gets 25% of [n0b] the whole year's loss. [n1] [m1] On [m1b] $160,000, that's [m1c] $40,000 to deduct. And the tax law won't follow it. [ti2] A new partner can't buy a loss that came before her. It's called a retroactive allocation. [m2] So she gets 25% of the last [m2b] $40,000, and that's [m2c] $10,000.

## The whole thing (recap)

```screen
# __@ti1 Which business__ is it, and __@ti2 did anybody agree__?
recap
- @r1 :calendar-days: S corporation | @r1b __@r1c* By the day__, unless they elect
- @r2 :book-open: Partnership | @r2b __@r2c* By the books__, unless they agree
- @r3 :sunset: The day of the sale | @r3b Belongs to __@r3c* the seller__
- @r4 :arrow-up-right: The seller's income | @r4b Goes into basis __@r4c* before the gain__
- @r5 :user-plus: The buyer's basis | @r5b __@r5c* Price__, plus income after the sale
```

So before you pick up a calculator, ask two things. [ti1] What kind of business is it, and [ti2] did anybody agree to anything? [r1] An S corporation goes [r1b] [r1c] by the day, unless they elect to close the books. [r2] A partnership goes [r2b] [r2c] by the books, unless the partners agree to go by the day. [r3] When you count days, [r3b] the day of the sale belongs to [r3c] the seller. [r4] The seller's income goes into basis [r4b] [r4c] before you work out the gain. [r5] And the buyer starts with [r5b] [r5c] the price, and adds the income from after the sale.

## Where to go next (outro)

[links] So the form that Faye got was right. She just didn't ask in time. [next] In the next video, we'll sit on the reviewer's side of the desk. Somebody hands you a shareholder's basis form, and it's your job to find what's wrong with it. [date] See you soon.
