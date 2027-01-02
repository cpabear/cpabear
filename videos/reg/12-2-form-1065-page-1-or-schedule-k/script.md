---
number: 12.2
title: Form 1065: page 1 // or Schedule K
subtitle: One total, and a list of everything else
bear: books
voice: Tegan
spoken: shine
links: General Partnership: the chapter, its practice questions, and a simulation
---

## A form with two places for a number (hook)

```screen
# Form 1065 has __@ti1 two places__ for a number
cards h=280
- @p1 ![register] __@p1+0.1 Page 1__ ;; The everyday business, // netted into __@p1b* one total__
- @sk ![checklist] __@sk+0.1 Schedule K__ ;; Everything else, // on __@skb* a line of its own__
--- @epd
# __@epd+0.8 Enterprise Products__ in 2025
logo enterprise-products
svg h=470
<g data-at="e1"><text x="0" y="36" font-weight="500">Earned before income taxes</text></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="72" width="1400" class="gray" /></g>
<g data-at="e1b"><text x="0" y="190" ring="e1b+0.3">$5.9 billion</text></g>
<g data-at="e2"><text x="0" y="316" font-weight="500">Income tax that it recorded</text></g>
<g data-at="e2" data-fx="fade"><rect x="0" y="352" width="6" height="52" fill="var(--green)" /></g>
<g data-at="e2b"><text x="0" y="470" ring="e2b+0.3">$23 million</text></g><g data-at="e3"><text class="ax" x="290" y="470" hl="e3+0.6">Less than half of 1%</text></g>
small Enterprise Products, Form 10-K for 2025, rounded
--- @rsn
# __@rsn+0.5 The reason__, in its own words
logo enterprise-products
[left 38]
image tax-return 1:1 w=460
[right]
big @qu "A partnership is // __@q1=line not a taxable entity__ // and incurs no federal // __@q2=line income tax liability__."
list plain
- @own The income goes to __@ownm the owners__
- @ow2 And __@ow2+0.3* they pay the tax__
small Enterprise Products, Form S-3, 2026
```

Form 1065 is a partnership's tax return, and it has [ti1] two places for a number. [p1] On page 1, the everyday business is netted into [p1b] one total. [sk] On Schedule K, everything else gets [skb] a line of its own. It matters, because the place can change how much tax a partner pays. [epd] Take Enterprise Products, a big pipeline business that's a partnership. [e1] In 2025, it earned [e1b] $5.9 billion before income taxes. [e2] And the income tax that it recorded was [e2b] $23 million. That isn't zero, [e3] but it's less than half of 1%. [rsn] Here's the reason, in its own words. [qu] Quote, "A partnership is [q1] not a taxable entity and incurs no federal [q2] income tax liability." [own] The income goes to [ownm] the owners, [ow2] and they pay the tax. [title] In this video, we'll [path] follow the numbers through the form, and see [why] why some can't be mixed in. We'll go through [same] page 1, [kinds] Schedule K, [pairs] the lines that look alike, and [nobody] the costs that nobody can deduct. Then, with [ask] three questions, we'll [deal] sort a whole year, [split] all the way to each partner.

## Where the numbers go (path)

```screen
# The return __@ti1 passes everything on__
svg h=310
<trail y="172" stops="p1 150, k 560, k1 970, own 1380" />
<g data-at="p1"><icon name="file-text" x="150" y="60" size="80" /><text x="150" y="242" text-anchor="middle" font-weight="500" hl="p1+0.2">Page 1</text><text x="150" y="290" text-anchor="middle" class="ax">One total</text></g>
<g data-at="k"><icon name="list" x="560" y="60" size="80" /><text x="560" y="242" text-anchor="middle" font-weight="500" hl="k+0.2">Schedule K</text><text x="560" y="290" text-anchor="middle" class="ax">Every line</text></g>
<g data-at="k1"><icon name="copy" x="970" y="60" size="80" /><text x="970" y="242" text-anchor="middle" font-weight="500" hl="k1m">Schedule K-1</text><text x="970" y="290" text-anchor="middle" class="ax">One partner's share</text></g>
<g data-at="own"><icon name="user" x="1380" y="60" size="80" /><text x="1380" y="242" text-anchor="middle" font-weight="500" hl="ownm">Form 1040</text><text x="1380" y="290" text-anchor="middle" class="ax">The partner's return</text></g>
text @obi The total on page 1 is __@obi+0.2* ordinary business income__
--- @due
# So it is __@ti2 due early__
timeline pad=0 0..12 h=400
- @due year gray 0..12 2027
- @mar 2.5 w=300 __@marm* March 15__ ;; Form 1065 // for 2026
- @apr 3.5 ^ w=420 __@apr+0.4 April 15__ ;; The partners' own returns
- @sep 8.5 w=360 __@sepm September 15__ ;; With six more months
text @tim The partners need __@tim+0.4 their K-1s__ in time
--- @meet
# Meet __@ti3 two partners__
[left 40]
image mini-golf 1:1 w=540 | @da Daphne | @ge Gerald
[right]
big @sun Sun Bear Partners
list plain
- @run Runs __@run+0.3 a mini golf course__
- @hal They own __@hal+0.4 half each__
- @yr Its 2026 has __@yrm a bit of everything__
```

Form 1065 is an information return. Its whole job is to [ti1] pass numbers on. [p1] Page 1 makes one total out of the everyday business, [obi] called ordinary business income. [k] Schedule K takes that total, and lists everything that page 1 left out. [k1] Each partner gets a [k1m] Schedule K-1, with a share of every line, [own] and puts those numbers on [ownm] a return of their own. [due] That's why this return is [ti2] due early. [mar] For a calendar year, it's [marm] March 15, [apr] a month before the partners' own returns, [tim] so they have their K-1s in time. [sep] If the partnership needs longer, it can have [sepm] six more months. [meet] Now, meet [ti3] two partners, [da] Daphne [ge] and Gerald. [sun] Their business is Sun Bear Partners, [run] a mini golf course, [hal] and they own half each. [yr] In 2026, it had [yrm] a bit of everything, and we'll find a place for all of it.

## One gain, two different taxes (why)

```screen
# Why not put it all __@ti1 on page 1__?
[left 38]
image share-price 1:1 w=470
[right]
big @stk Sun Bear Partners __@stk+0.9 sells some stock__
list plain
- @gn It held the stock __@inv as an investment__
- @gn2 A long-term gain of __@gn2m $10,000__
- @hf So __@hf+0.3 $5,000__ for each partner
--- @tax
# The tax on __@ti2 the same $5,000__
columns h=400 $
- @g1 gray Mixed into page 1 | ((@g1b=black 1200))
- @g2 green On a line of its own | ((@g2b 750))
small What Gerald pays, at 24% on ordinary income and 15% on a long-term gain
--- @d0
# Daphne has __@d0m a loss of her own__
[left 38]
image share-drop 1:1 w=470
[right]
table Daphne's return | Amount
- @d1 Her share of the gain | $5,000
- @d2 A loss on her own stock | ((@d2m=black (5,000)))
- (total) @d3 Taxed | ((@d3+0.3 $0))
text @d4 She has to know __@d4m* what kind of gain__ it is
--- @test
# The main test __@ti3 for any line__
[left 38]
image signpost 1:1 w=460
[right]
big @cou Could two partners' returns // __@coum* treat it differently__?
list plain
- @yes Yes: Schedule K, __@yesm* separately stated__
- @no No: __@nom* page 1__
```

So why not put it all [ti1] on page 1? [stk] Say that Sun Bear sells some stock, [gn] which it held [inv] as an investment. [gn2] It has a long-term gain of [gn2m] $10,000, [hf] so that's $5,000 for each partner. [tax] Now look at the tax on [ti2] that same $5,000. [g1] Gerald pays 24% on ordinary income. If the gain were mixed into page 1, he'd pay [g1b] $1,200. [g2] But he pays only 15% on a long-term gain. So on a line of its own, he pays [g2b] $750. [d0] And Daphne? This year, she had [d0m] a loss of her own. [d1] So she takes her share of the gain, [d2] and nets it with the [d2m] $5,000 that she lost on some other stock. [d3] She pays nothing. [d4] But she can only do that if she knows [d4m] what kind of gain it is. [test] So here's the main test [ti3] for any line. [cou] Could two partners' returns [coum] treat it differently? [yes] If they could, it goes on Schedule K, and it's called [yesm] separately stated. [no] If they couldn't, it goes on [nom] page 1.

## What stays on page 1 (same)

```screen
# Page 1: __@ti1* the same for every partner__
cards h=165
- @s1 ![register] __@s1+0.1 Sales__
- @s2 ![packages] __@s2+0.2 Cost of // goods sold__
- @s3 ![pay-stubs] __@s3+0.1 Wages__
- @s4 ![tool-cabinet] __@s4+0.1 Rent, taxes, // and repairs__
- @s5 ![factory-machine] __@s5+0.2 Depreciation__, // with bonus
- @s6 ![partners] __@s6+0.2 Guaranteed // payments__
--- @gp
# A guaranteed payment goes __@ti2* in both places__
table Daphne's $60,000 for running the course | What happens
- @gp1 __@gp1+0.2 Page 1__ | @gp1a __@gp1a+0.1 Deducted__, as a cost
- @gp2 __@gp2+0.2 Schedule K__ | Listed
- @gp3 __@gp3m Daphne's K-1__ | @gp3a __@gp3am* Income to her__
```

So page 1 has whatever is [ti1] the same for every partner. [s1] Sales. [s2] The cost of goods sold. [s3] Wages. [s4] Rent, taxes, and repairs. [s5] Regular depreciation, with bonus. [s6] And guaranteed payments, which are a partner's pay, set without looking at the profit. [gp] That last one goes [ti2] in both places. Daphne runs the course, and Sun Bear pays her $60,000 for it. [gp1] Page 1 [gp1a] deducts that, as a cost of the business. [gp2] Schedule K lists it, too, [gp3] and it goes on [gp3m] Daphne's K-1, [gp3a] because it's [gp3am] income to her.

## What gets a line of its own (kinds)

```screen
# There is __@ti1 always a reason__
[left 38]
image shares 1:1 w=450
[right]
big @k1 Some lines have // __@k1b* a rate of their own__
list plain
- @k1c __@k1c+0.1 Long-term gains__
- @k1d __@k1d+0.1 Qualified dividends__
--- @k2
# Some have __@k2b a limit for each partner__
[left 34]
image donation-jar 1:1 w=400
[right]
table The line | What limits it
- @k2c __@k2c+0.1 A gift to charity__ | The partner's __@k2c2* own income__
- @k2d __@k2d+0.1 Section 179__ | @k2d1 __@k2d1+0.1* Dollars__, and __@k2d2* income__
- @k2e __@k2em Investment interest__ | @k2e2 __@k2e2+0.1* Net investment income__
--- @k3
# And some lines are __@k3b* netted__
[left 38]
image scale 1:1 w=460
[right]
big @k3 With the partner's own
list plain
- @k3c __@k3c+0.1 Section 1231__ gains and losses
- @k3d __@k3dm Capital__ gains and losses
- @k3e The way __@k3em Daphne__ did
--- @mo
# And __@ti2 four more__ lines
table The line | Why it stands alone
- @m1 __@m1+0.1 Interest__ | @m1b __@m1b+0.2* Portfolio income__, not business income
- @m2 __@m2+0.1 Rent from real estate__ | @m2b Each partner's __@m2b+0.2* passive loss rules__
- @m3 __@m3+0.1 Foreign taxes__ | @m3b __@m3b+0.1* A credit or a deduction__
- @m4 __@m4+0.1 Tax-exempt interest__ | @m4b Not taxed, but it __@m4bm* raises basis__
```

Everything else is separately stated, and there's [ti1] always a reason. [k1] Some lines have [k1b] a rate of their own, such as [k1c] long-term gains, [k1d] and qualified dividends. [k2] Some have [k2b] a limit that each partner has to check. [k2c] A gift to charity is limited by the partner's [k2c2] own income. [k2d] Section 179 has [k2d1] a dollar limit and [k2d2] an income limit, and they apply again to each partner. [k2e] And a partner can deduct [k2em] investment interest only up to [k2e2] their own net investment income. [k3] Then there are lines that get [k3b] netted with the partner's own. [k3c] Section 1231 gains and losses are, [k3d] and so are [k3dm] capital gains and losses, [k3e] the way that [k3em] Daphne netted hers. [mo] And there are [ti2] four more. [m1] Interest is [m1b] portfolio income, even from the business's own savings account. [m2] Rent from real estate goes under [m2b] the passive loss rules. [m3] Foreign taxes can be [m3b] a credit or a deduction. [m4] And tax-exempt interest [m4b] isn't taxed, but it [m4bm] raises each partner's basis.

## Lines that look alike (pairs)

```screen
# Two deductions for __@ti1 the same machine__
[left 38]
image ice-cream-machine 1:1 w=480
[right]
table An ice cream machine | Goes on
- @d1 __@d1+0.2 Regular depreciation__ | Page 1
- @d2 __@d2m Bonus__ | @d2 Page 1
- @d3 __@d3+0.2 Section 179__ | @d3a __@d3a+0.1* Schedule K__
--- @tr
# An old truck, and __@ti2 a collector__
[left 38]
image collector-truck 1:1 w=520
[right]
table Sun Bear Partners' truck | Amount
- @t1 What it cost | ((@t1+0.6=black $20,000))
- @t2 Depreciation taken | ((@t2m=black (14,000)))
- (total) @t2b Its basis now | ((@t2b+0.6=black $6,000))
- @t3 The collector pays | ((@t3+0.8 $24,000))
--- @gain
# The gain __@ti3 splits in two__
stack max=18000 $24,000 - $6,000 = __@g18 $18,000__ of gain
- @g14 dark 14000 __@g14+0.4 $14,000__ ;; Page 1
- @g4 green 4000 __@g4+0.4 $4,000__ ;; Schedule K
buckets
- @rec __@rec+0.3* Section 1245 recapture__
  - @rec Up to the depreciation taken
  - @ord It is __@ord+0.3 ordinary income__
- @abv __@abvm* Section 1231 gain__
  - @abv Above __@abv+0.4 what the truck cost__
  - @ls A loss? __@lsm All of it goes here__
--- @ln
# __@ti4 Interest that you pay__ can go in either place
[left 38]
image banker 1:1 w=470
[right]
table The loan bought | The interest goes on
- @ln2 __@ln2m Equipment__ | @ln2b __@ln2b+0.1* Page 1__
- @ln3 __@ln3m Bonds to hold__ | @ln3b __@ln3b+0.1* Schedule K__
text @ln4 It does not matter // __@ln4m=yellow what secures the loan__
--- @ap
# __@ti5 The apartment__ over the snack bar
[left 38]
image flat-above 1:1 w=500
[right]
big @apr Sun Bear Partners rents it out
list plain
- @ap1 Not __@ap1+0.4=yellow other income__ on page 1
- @ap2 The rent and its costs: // __@ap2m Form 8825__
- @ap3 The net: __@ap3m* Schedule K__
```

The exam likes lines that look alike. Say that Sun Bear buys [ti1] a machine to make ice cream. [d1] Regular depreciation goes on page 1, [d2] and so does [d2m] bonus, because no partner has a limit on it. [d3] But Section 179 does have those limits, so it goes on [d3a] Schedule K. [tr] Or take an old truck, used for years, that [ti2] a collector wants. [t1] It cost $20,000, [t2] and Sun Bear deducted [t2m] $14,000 of depreciation, [t2b] so its basis is $6,000. [t3] The collector pays $24,000. [gain] That's a gain of [g18] $18,000, and it [ti3] splits in two. [g14] The first $14,000 goes on page 1. [rec] That's Section 1245 recapture, the depreciation coming back, [ord] and it's ordinary income. [g4] The last $4,000 goes on Schedule K. [abv] It's above what the truck cost, so it's a [abvm] Section 1231 gain. [ls] And a loss on the truck [lsm] would all go on Schedule K. [ln] Next, [ti4] interest that you pay goes by how the money was spent. [ln2] If the loan bought [ln2m] equipment, the interest is [ln2b] on page 1. [ln3] If it bought [ln3m] bonds to hold, it's [ln3b] on Schedule K. [ln4] It doesn't matter [ln4m] what secures the loan. [ap] And over the snack bar, there's [ti5] an apartment, [apr] which Sun Bear rents out. [ap1] That isn't other income on page 1. [ap2] The rent and its costs go on [ap2m] Form 8825 together, [ap3] and the net goes on [ap3m] Schedule K.

## Costs that nobody can deduct (nobody)

```screen
# Some costs __@ti1=yellow nobody can deduct__
[left 38]
image lunch-half 1:1 w=470
[right]
table A meal | Deducted
- @n1 __@n1+0.2 With customers__ | @n1b ((@n1b+0.2=black Half))
- @n0 Free, __@n0+0.5 for the staff__, // at work | @n0b __@n0b+0.2=yellow* None__
text @n0b Starting __@n0c* in 2026__
--- @n2
# __@n2+0.1 Tickets__, and __@n3+0.1 a fine__
cards h=300
- @n2 ![game-seats] Tickets to a game ;; __@n2b=yellow Even if you talk business__
- @n3 ![loud-music] A fine ;; For __@n3b breaking a law__
--- @n4
# __@ti3 Life insurance__, and __@n5m politics__
cards h=300
- @n4 ![insurance] Life insurance ;; The partnership __@n4b gets the money__
- @n5 ![statehouse] Political gifts ;; __@n5b And lobbying__, too
--- @nd
# But they still go __@ti2 on Schedule K__
[left 38]
image wallet 1:1 w=450
[right]
big @nd1 __@nd1+0.3* Nondeductible expenses__
list plain
- @nd2 The money __@nd2m is gone__
- @nd3 So each partner's basis __@nd3m* goes down__
```

Then there are costs that [ti1] nobody can deduct. Start with meals. [n1] A meal with customers is [n1b] half deducted, and the other half is lost. [n0] Free meals for the staff, served at work because that suits the business, used to be the same. [n0b] Starting [n0c] in 2026, none of that cost is deducted. [n2] Tickets to a game aren't, either, [n2b] even if you talk business there. [n3] And a fine isn't, like the one that [n3b] the city gave Sun Bear, for loud music at night. [n4] The same goes for [ti3] life insurance on a partner, when [n4b] the partnership gets the money, [n5] and for [n5m] political gifts [n5b] and lobbying. [nd] So they aren't on page 1. But they still go [ti2] on Schedule K, [nd1] as nondeductible expenses, [nd2] because the money [nd2m] is gone, [nd3] so each partner's basis [nd3m] goes down.

## Three questions for any line (ask)

```screen
# Ask __@ti1 three questions__ about any line
fork
- @f1 Is it income, or an expense? | @f1n No > A distribution
- @f2 Does it count for tax? | @f2n No > Listed, for basis
- @f3 Is it the same for every partner? | @f3n No > Separately stated
- @f4 (end) Page 1
```

So here are [ti1] three questions that sort any line. [f1] First, is it income, or an expense? If the partners just took out cash, [f1n] it's neither. It's a distribution. [f2] Second, does it count for tax? A fine doesn't, and tax-exempt interest doesn't, [f2n] so those are listed only for basis. [f3] And third, is it the same for every partner? If it isn't, [f3n] it's separately stated. [f4] Three times yes, and it goes on page 1.

## Sort the whole year (deal)

```screen
# What does __@ti1 page 1__ come to?
bridge h=430 $
- @a (start) Sales | 400000
- @b Snacks sold | -50000
- @c Wages | -120000
- @d Daphne's // pay | -60000
- @e Depreciation | -40000
- @f Meals | ((@fm=black -4000))
- @g green Truck | ((@g+1.6 +14000))
- @h! (total) Ordinary income | ((@h+0.6 140000))
text @f Meals with customers cost __@f+0.8 $8,000__, and __@fm half__ comes off
--- @rest
# The rest goes __@ti2 on Schedule K__
[left 50]
doc Schedule K ;; Separately stated
- (hl@i1) @i1 Long-term gain | $10,000
- (hl@i2) @i2 Section 1231 gain | 4,000
- (hl@i3) @i3 Interest earned | 2,000
- (hl@i4) @i4 Net rent | 12,000
- (hl@i5) @i5 Section 179 | 30,000
- (hl@i6) @i6 Gift to a hospital | 6,000
[right]
doc Schedule K ;; For the partners' basis
- (hl@i7) @i7 Nondeductible | $7,000
- (hl@i8) @i8 Distributions | 50,000
list plain
- @j6 The partnership __@j6m=yellow has no // charitable deduction__
--- @x0
# Four ways that __@ti3 page 1 goes wrong__
table The mistake | Page 1 says
- @x0 None | $140,000
- @x1 Deduct __@x1m the gift__ | @x1b __@x1b+0.1=yellow $134,000__
- @x2 Deduct __@x2+0.4 Section 179__ | @x2b __@x2b+0.1=yellow $110,000__
- @x3 Deduct __@x3+0.4 the cash paid out__ | @x3b __@x3b+0.1=yellow $90,000__
- @x4 Leave out __@x4+0.4 Daphne's pay__ | @x4b __@x4b+0.1=yellow $200,000__
```

Now let's sort the whole year, starting with [ti1] page 1. [a] The course took in $400,000. [b] The snacks that it sold cost $50,000. [c] Wages were $120,000, [d] and Daphne's pay was $60,000. [e] Depreciation, with bonus, was $40,000. [f] It spent $8,000 on meals with customers, [fm] so half of that comes off. [g] The truck's $14,000 of recapture goes in. [h] That makes $140,000 of ordinary business income. [rest] Everything else goes [ti2] on Schedule K. [i1] The gain on the stock. [i2] The last part of the gain on the truck. [i3] Interest on its savings. [i4] Rent from the apartment, after its costs. [i5] Section 179, for the ice cream machine. [i6] And a gift to a children's hospital. [j6] A partnership gets [j6m] no charitable deduction of its own. Its partners do. [i7] The nondeductible expenses are the other $4,000 of meals, the fine, and some tickets. [i8] And the partners took out $50,000 in cash. [x0] So here's how [ti3] page 1 goes wrong. [x1] Deduct [x1m] the gift there, and $140,000 turns into [x1b] $134,000. [x2] Deduct Section 179, and it's [x2b] $110,000. [x3] Deduct the cash that the partners took, and it's [x3b] $90,000. [x4] And leave out Daphne's pay, and it's too high, [x4b] $200,000.

## Two partners, two K-1s (split)

```screen
# Schedule K splits into __@ti1 two K-1s__
table | Schedule K | Daphne | Gerald
- @o Ordinary business income | $140,000 | @o1 ((@o1+0.5 $70,000)) | $70,000
- @gp Guaranteed payment | 60,000 | @gp1 ((@gp1+0.2 60,000)) | 0
- @lg Long-term gain | 10,000 | 5,000 | 5,000
- @ch __@ch+0.2* Gift to a hospital__ | 6,000 | 3,000 | 3,000
text @oth And every other line __@othm splits the same way__
--- @nn
# Two lines __@ti2 only change basis__
table | Schedule K | Daphne | Gerald
- @n8 __@n8+0.1 Nondeductible expenses__ | $7,000 | @n8b __@n8b+0.1 $3,500__ | $3,500
- @di __@di+0.1 Distributions__ | 50,000 | @dib __@dib+0.1 25,000__ | 25,000
text @low Each partner's basis __@low+0.4* goes down__ by both
--- @cs
# __@ti3 Taxed on the share__, not on the cash
[left 38]
image gerald-mail 1:1 w=500
[right]
table Gerald's K-1 | Amount
- @c1 Ordinary business income | ((@c1m $70,000))
- @c2 Cash that he took out | ((@c2m=black 25,000))
text @c3 If the cash had all stayed in, // he would __@c3b* still be taxed__
```

Last step. Schedule K splits into [ti1] two K-1s. [o] Each partner gets half of the $140,000, [o1] which is $70,000. [gp] The guaranteed payment is [gp1] all Daphne's. [lg] The long-term gain splits, too, and it's still a long-term gain. [ch] And the gift is still a gift, so Gerald can deduct his half, under his own limit. [oth] Every other line [othm] works the same way. [nn] And two lines [ti2] only change basis. [n8] One is the nondeductible expenses, [n8b] $3,500 each. [di] The other is the distributions, the cash that they took out, [dib] $25,000 each. [low] Each partner's basis goes down by both. [cs] And look at what Gerald is [ti3] taxed on. [c1] His share of the business income is [c1m] $70,000. [c2] He took out only [c2m] $25,000. [c3] Even if all of the cash had stayed in Sun Bear, he'd [c3b] still be taxed on his share.

## The whole form on one screen (recap)

```screen
# Where does it __@ti1 go__?
recap
- @r1 :file-text: Page 1 | What is __@r1b* the same for every partner__
- @r2 :list: Schedule K | Its own __@r2b* rate, limit, or netting__
- @r3 :copy: Both places | __@r3b* Guaranteed payments__
- @r4 :truck: Gain on equipment | __@r4b* Recapture__ on page 1, and __@r4c* the rest__ on Schedule K
- @r5 :ban: Nobody can deduct it | Listed, because __@r5b* basis goes down__
- @r6 :wallet: Cash to the partners | __@r6b=yellow* Never deducted__
```

So [ti1] here's the whole thing. [r1] Page 1 nets what's [r1b] the same for every partner. [r2] Schedule K lists anything with [r2b] its own rate, limit, or netting. [r3] [r3b] Guaranteed payments go in both places. [r4] When equipment is sold at a gain, [r4b] the recapture is on page 1, and [r4c] anything above the cost is on Schedule K. [r5] A cost that nobody can deduct is still listed, because [r5b] basis goes down. [r6] And cash that goes out to the partners is [r6b] never deducted.

## Where to go next (outro)

[links] So before you put a number on page 1, ask if it could matter to one partner and not to another. [next] In the next video, a partner gets paid before anybody looks at the profit, and we'll see what that does to two partners, and to their self-employment tax. [date] Let this one sink in first.
