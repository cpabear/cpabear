---
number: 6.8
title: Intangible assets: // recognize, amortize, impair
subtitle: Things you own but can't touch
bear: idea
voice: Boyd
spoken: shine
links: Intangible Assets: the chapter, practice questions, and a simulation
---

## What an intangible asset is (hook)

```screen
# Valuable things that you __@ti1 cannot touch__
cards h=250
- @pt ![umbrella-patent] __@pt+0.3 A patent__ ;; Protects an invention
- @tm ![paw-umbrella] __@tm+0.3 A trademark__ ;; Protects a name // or a symbol
- @fr ![cafe] __@fr+0.3 A franchise__ ;; Lets you use // another brand
--- @two
# The accounting turns on __@ti2 two questions__
buckets h=230
- @q1 ![handshake] Was it bought, or built?
  - @q1b Decides __@q1b+0.2* if it goes on // the balance sheet__
- @q2 ![hourglass] Does its life have an end?
  - @q2b Decides __@q2b+0.2* how it comes off__
--- @dis
# Disney has __@ti3 both kinds__
logo disney
table At October 3, 2026 | Before amortization | Amortized so far
- @fin Characters, copyrights, // and trademarks | ((@fin2=black $9.7 billion)) | ((@am $4.5 billion))
- @ind The ESPN, Pixar, and Marvel // names, and TV licenses | ((@ind2=black $1.8 billion)) | __@no=yellow* Nothing__
small Rounded, from Disney's Form 10-K for fiscal 2026
```

An intangible asset is something valuable that a company owns but [ti1] can't touch. [pt] It could be a patent, which protects an invention, [tm] a trademark, which protects a name or a symbol, [fr] or a franchise, which lets you use another company's brand. [two] The accounting turns on [ti2] two questions. [q1] Was it bought, or built inside the company? That decides [q1b] if it goes on the balance sheet. [q2] And does its life have an end? That decides [q2b] how it comes off. [dis] Disney has [ti3] both kinds. [fin] In 2026, it had [fin2] $9.7 billion of characters, copyrights, and trademarks whose lives do have an end. So it amortizes them, [am] $4.5 billion so far. [ind] But the {ESPN|E S P N}, Pixar, and Marvel names, and its {TV|T V} licenses, are another [ind2] $1.8 billion with no end in sight. [no] Disney doesn't amortize those at all. [title] In this video, we'll see [source] what goes on the books, and [sort] what never does. Then we'll [life] amortize a patent, and [forever] meet an asset with no end. We'll [test fail] see what happens when each one loses value, and finish with [pay] a franchise and [crypto] crypto.

## Did you buy it, or build it? (source)

```screen
# Two patents, and __@ti1 $160,000 spent on each__
buckets h=230
- @be ![umbrella-patent] Bear Co.
  - @be2 __@be2+0.2* Buys__ its patent from an inventor
- @cu ![umbrella-lab] Cub Co.
  - @cu2 __@cu2+0.2* Invents__ its own
--- @books
# The same spending, but __@ti2 not the same asset__
table | Bear Co. bought it | Cub Co. built it
- @r1 Paid to the inventor | ((@r1b $150,000)) |
- @r2 __@r2c $150,000__ of work in its own lab | | @r2 __@r2b=yellow* Expense__
- @r3 Legal fees __@r3c to register it__ | @r3 10,000 | @r3 ((@r3b $10,000))
- @tot (total) On the books | ((@t1 $160,000)) | ((@t2 $10,000))
--- @why
# Why is the lab work __@ti3 an expense__?
[left 42]
image umbrella-lab 4:3 w=540
[right]
list plain
- @w1 Its cost is mixed up with // __@w2 the cost of running the business__
- @w3 __@w3b* Buy it:__ an asset
- @w4 __@w4b=yellow* Build it:__ an expense
- @w5 Except __@w5b* the direct cost // of the legal right__
--- @sue
# Going to court __@ti4 over a patent__
buckets h=210
- @win ![shield] Bear Co. wins
  - @win2 The legal costs __@win3* go into the patent__
- @lose ![torn-contract] Bear Co. loses
  - @lose2 The legal costs are __@lose3 an expense__
  - @lose4 If the court cancels the patent, // __@lose5=yellow* write it off__, too
```

[be] Bear Co. and Cub Co. both make umbrellas. [cu] Each one gets a patent on an umbrella that's safe in the wind, and each one [ti1] spends $160,000. But Bear [be2] buys its patent from an inventor, and Cub [cu2] invents its own. [books] [r1] Bear pays the inventor [r1b] $150,000. That's a real price, so nobody has to guess. [r2] Cub spends [r2c] $150,000 in its own lab, on salaries and materials. That's research and development, and it's [r2b] an expense right away. [r3] Then both of them pay $10,000 [r3c] to register the patent. That part is an asset, even for Cub, because the money [r3b] bought a legal right. [tot] So Bear has [t1] $160,000 on the books, and Cub has [t2] $10,000. [ti2] They spent the same, but they don't have the same asset. [why] Why is the lab work [ti3] an expense? [w1] Because its cost is mixed up with [w2] the cost of running the business. [w3] So if you [w3b] buy it, it's an asset. [w4] If you [w4b] build it, it's an expense, [w5] except for [w5b] the direct cost of the legal right. [sue] Now say that another company copies Bear's umbrella, and Bear [ti4] goes to court. [win] If it wins, [win2] the legal costs [win3] go into the patent. [lose] If it loses, [lose2] they're [lose3] an expense. [lose4] And if the court cancels the patent, Bear has to [lose5] write it off, too.

## Costs that never become assets (sort)

```screen
# A customer list: __@ti1 bought, or built__?
buckets h=230
- @cl1 ![customer-cards] Bear Co. buys a list
  - @cl1b __@cl1c* An asset__
- @cl2 ![phonecall] Bear Co. builds its own list
  - @cl2b Ads and phone calls: __@cl2c=yellow* an expense__
--- @mk
# The names that __@ti2 Disney bought__, and one it made
logo disney
[left 40]
image projector 1:1 w=460
[right]
big @mk1 Marvel and Pixar
text @mk1b Bought, so they are __@mk1c* on the balance sheet__
big @mk2 Mickey Mouse
text @mk2b Created by Disney, so the name is __@mk2c=yellow* not there__
--- @al
# They may help for years, but they are __@al0=yellow expenses__
cards h=250
- @al1 ![opening] __@al1+0.3* Start-up costs__ ;; Such as opening // a new office
- @al2 ![teacher] __@al2+0.2* Training__ ;; For the staff
- @al3 ![film-crew] __@al3+0.2* Advertising__ ;; It builds a brand
text @tax The tax law spreads part of the start-up costs. __@tax2 The books do not.__
--- @ad
# With ads, the question is __@ti3 when__
timeline pad=0 0..10
- @ad year green 0..6 Year 1
- @ad year gray 6..10 Year 2
- @ad1 1.4 w=360 November ;; __@ad1b Films an ad: $30,000__
- @ad2 4 ^ w=400 December ;; It runs for the first time
- @ad3 span green 4..6 TV: $20,000
- @ad3 span gray 6..8 TV: $20,000
- @ad4 6 w=400 __@ad4b December 31__ ;; Half of the TV time // is __@ad5* prepaid__
text @ad3 It pays __@ad6 $40,000__ for the TV time
```

Now take [ti1] a list of customers. [cl1] If Bear buys one, [cl1b] it's [cl1c] an asset. [cl2] If it builds its own, one phone call at a time, [cl2b] that's [cl2c] an expense. [mk] A brand works the same way. [ti2] Disney bought [mk1] Marvel and Pixar, [mk1b] so those names are [mk1c] on its balance sheet. [mk2] It created Mickey Mouse itself, [mk2b] so by the same rule, what that name is worth is [mk2c] not there. [al] And some costs may help for years, but they're [al0] always expenses: [al1] start-up costs, such as opening a new office, [al2] training, [al3] and advertising. [tax] The tax law lets a company spread part of its start-up costs. [tax2] Its books can't. [ad] With ads, the only question is [ti3] when. [ad1] Say that Bear [ad1b] films one for $30,000. Bear can expense that as it's made, [ad2] or the first time the ad runs. [ad3] Bear also pays [ad6] $40,000 for time on {TV|T V}, half in December and half in January. That's an expense when it runs. [ad4] So on [ad4b] December 31, the January half is still an asset, called [ad5] prepaid advertising.

## How a patent comes off the books (life)

```screen
# Spread the cost over __@ti1 the shorter life__
timeline 0..16 pad=60
- @leg 0 Bought
- @leg 16 __@leg2 Year 16__ ;; The law stops protecting it
- @use 8 __@use2* Year 8__ ;; The design is out of date
- @use span green 0..8 Amortize it
- @leg span gray 8..16 Still protected
eq @e1 $160,000 ÷ 8 years | @e2 = ((@e2+0.1 **$20,000 a year**))
--- @ent
# Each year, __@ti2 a part of the patent is used up__
journal December 31, Year 1
- @j1 Dr __@j1b Amortization expense__ | 20,000
- @j2 Cr __@j2b Accumulated amortization__ (patent) | 20,000
--- @bs
# On the balance sheet, __@ti4 one year later__
statement Bear Co. ;; Balance sheet | Year 1
- @b1 Patent | $160,000
- @b1 Accumulated amortization | (20,000)
- @b2 (total) Patent, net | __@b2+0.2 $140,000__
text @cr Some companies credit __@cr2* the patent itself__. The net is the same.
--- @res
# The residual value is __@ti3 usually zero__
[left 38]
image contract 1:1 w=450
[right]
table Worth $40,000 after 8 years? | To spread | Each year
- @g1 Bear Co. __@g2=yellow* thinks so__ | @g3 $160,000 | @g3 ((@g3b=black $20,000))
- @c1 A buyer __@c2* has signed__ | @c3 $120,000 | @c3 ((@c3b $15,000))
text @mkt Or there is __@mkt2 a market__ for such patents
```

How does Bear's patent come off the books? [leg] The law protects it for [leg2] 16 more years. [use] But Bear thinks that in [use2] 8 years, the design will be out of date. Use [ti1] the shorter life, because after that, the patent won't bring in any money. [e1] $160,000 over 8 years [e2] is $20,000 a year. [ent] So here's each year's entry. [j1] Debit [j1b] amortization expense for that, because [ti2] a part of the patent is used up, [j2] and credit [j2b] accumulated amortization. [bs] So [ti4] after one year, [b1] the $160,000 is still there, less $20,000, [b2] and the patent is at $140,000. [cr] Some companies credit [cr2] the patent itself instead. [res] Why spread the whole cost? Because the residual value is [ti3] usually zero. [g1] Say that Bear [g2] thinks it can sell the patent for $40,000 after 8 years. Its own guess doesn't count, [g3] so it's still [g3b] $20,000 a year. [c1] But if another company has [c2] signed a contract to buy it for $40,000, [c3] Bear spreads only $120,000. That's [c3b] $15,000 a year. [mkt] A price from [mkt2] a market counts, too, if the market should still be there by then.

## Intangibles with no end (forever)

```screen
# A trademark can __@ti1 last for as long as you use it__
[left 40]
image paw-umbrella 1:1 w=480
[right]
list plain
- @own Bear Co. bought it for __@own1 $80,000__
- @ren It can be renewed __@ren2 again and again__, // for very little money
- @ind That is __@ind2* an indefinite life__
--- @line
# With no end, there is __@ti2 nothing to spread__
chart h=560 x=0..8 y=0..160000:40000 $ xt="0 Bought, 4 Year 4, 8 Year 8"
- @pat line green 0,160000 8,0 at=1.9,146000 to=1.2 ;; Patent
- @flat line dark 0,80000 8,80000 at=6.2,106000 ;; Trademark
- @same dot dark 4,80000 at=4.1,94000 ;; $80,000
- @same2! ring 4,80000 w=54 h=54
--- @chk
# No amortization does not mean __@ti3=yellow no work__
[left 40]
image calendar 1:1 w=460
[right]
list plain
- @c1 Test it for impairment // __@c1b* at least once a year__
- @c5 It may look for __@c5b signs first__
- @c2 Ask again if it __@c2b still has no end__
- @c3 If it now has one, test it, // and __@c4* then amortize it__
--- @gw
# Goodwill is __@ti4 not amortized__, either
stack max=500000 Bear Co. buys a whole business for __@g1 $500,000__
- @g2 gray 400000 __@g2b $400,000__ ;; Identifiable net assets, at fair value
- @g3 green 100000 __@g3b $100,000__ ;; Goodwill
list plain
- @g4 Tested __@g4b* at least once a year__
- @g5 A private company may amortize it, // over __@g6* 10 years or less__
```

Bear also bought a trademark, [own] the paw on its umbrellas, for [own1] $80,000. [ren] It can be renewed [ren2] again and again, so it lasts [ti1] as long as Bear uses it. [ind] That's called [ind2] an indefinite life. [line] [pat] The patent goes down every year. [flat] The trademark stays flat, because with no end, there's [ti2] nothing to spread it over. [same] After four years, both are at [same2] $80,000. [chk] But that doesn't mean there's [ti3] no work. [c1] Bear tests the trademark for impairment, a loss of value, [c1b] at least once a year. [c5] It may look for [c5b] signs first. If a loss isn't likely, it can stop there. [c2] It also asks if the life [c2b] still has no end. [c3] If Bear now plans to stop using the paw in five years, it tests it, and [c4] then amortizes it over those five years. [gw] Goodwill [ti4] isn't amortized, either. It only comes from buying [g1] a whole business. [g2] First, record the assets and debts that you can [g2b] identify, at fair value. [g3] The rest of the price is [g3b] goodwill. [g4] It's tested [g4b] at least once a year, too. [g5] But a private company may choose to amortize it, over [g6] 10 years or less.

## When both lose value (test)

```screen
# Then somebody makes __@ti1 a better umbrella__
[left 40]
image better-umbrella 1:1 w=480
[right]
table End of Year 4 | Patent | Trademark
- @bk On the books | ((@bk1=black $80,000)) | $80,000
- @fv Fair value now | ((@fv1 $70,000)) | $70,000
--- @s1
# Step 1: does __@ti2 the cash__ cover what is on the books?
chart h=560 x=0..12 y=0..120000:40000 $ xt="0 Now, 4 Four years, 8 Eight years, 12 Twelve years"
- @s1b hline gray 80000 On the books
- @p1 line green 0,0 4,90000
- @p2 dot green 4,90000 at=2.3,107000 ;; Patent: $90,000
- @t1 line dark 0,0 12,120000 at=9.6,68000 ;; Trademark
- @t2! ring 8,80000 w=50 h=50
- @p2b! ring 4,90000 w=50 h=50
--- @out
# __@ti3 The same drop__, and two answers
buckets
- @r1 The patent has an end
  - @r1b $90,000 of cash // covers $80,000
  - @r1c __@r1d* No loss__
- @r2 The trademark has no end
  - @r2b __@r2c* Skip step 1.__ Use fair value
  - @r2d $80,000 - $70,000 // = a loss of __@r2e* $10,000__
text @still The trademark is __@still2=yellow* still not amortized__
```

At the end of Year 4, another company brings out [ti1] a better umbrella, and both of Bear's assets lose value. [bk] Both are on the books at [bk1] $80,000, [fv] and both are worth only [fv1] $70,000. [s1] The patent has an end, so it gets the same two-step test as a machine. Step one asks if [ti2] the cash that it'll bring in [s1b] covers the $80,000. [p1] Bear expects cash for four more years, [p2] and it adds up to [p2b] $90,000, with no discounting. That's enough. [t1] But the trademark's cash never stops, [t2] so sooner or later, it nearly always gets past the line, and step one can't tell you anything. [out] So [ti3] the same drop gets two answers. [r1] For the patent, [r1b] the cash covers it, [r1c] so there's [r1d] no loss, even though it's worth less. [r2] For the trademark, [r2b] you [r2c] skip step one, and go straight to fair value. [r2d] The loss is [r2e] $10,000. [still] And it's [still2] still not amortized. A loss doesn't give it an end.

## When the patent fails the test (fail)

```screen
# Now the cash is __@ti1=yellow not enough__
columns h=430 $
- @w0 gray On the books | 80,000
- @w1 dark The cash that // it will bring in | ((@w1b=black 60,000))
- @w2 green Fair value | ((@w2b 48,000))
eq @w3 $80,000 - $48,000 | @w3b = ((@w3b+0.1 **a loss of $32,000**))
--- @j0
# The loss goes __@ti2 to net income__
journal December 31, Year 4
- @j1 Dr __@j1b Impairment loss__ | 32,000
- @j2 Cr __@j2b Accumulated amortization__ (patent) | 32,000
text @tr The $60,000 of cash decides __@tr1* if there is a loss__
text @trb Fair value decides __@tr2* how big it is__
--- @new
# After the loss, __@ti3 $48,000 is the new cost__
chart h=520 x=0..8 y=0..160000:40000 $ xt="0 Bought, 4 Year 4, 8 Year 8"
- @new line gray 0,160000 4,80000
- @new line dark 4,80000 4,48000
- (hl@n1b) @n1 line green 4,48000 8,0 at=6.2,62000 ;; $12,000 a year
- @n2! note 2.4,128000 ;; It was $20,000 a year
- @up! note 5.5,120000 ;; Never written back up
```

Now change one fact. [w0] The patent is on the books at $80,000, [w1] but Bear expects only [w1b] $60,000 of cash. That's [ti1] not enough, so it fails step one. [w2] Step two uses fair value, [w2b] $48,000. [w3] So the loss is [w3b] $32,000. [j0] [j1] Debit [j1b] an impairment loss, which goes [ti2] to net income, [j2] and credit [j2b] accumulated amortization. [tr] Don't use the $60,000 to measure the loss. The cash only decides [tr1] if there is a loss. [trb] Fair value decides [tr2] how big it is. [new] After that, [ti3] $48,000 is the patent's new cost. [n1] It has four years left, so Bear amortizes [n1b] $12,000 a year. [n2] Before the loss, it was $20,000. [up] And what if the patent is worth more later? Then nothing happens. It's never written back up.

## A franchise paid for over time (pay)

```screen
# A franchise, __@ti1 paid for over four years__
[left 38]
image cafe 1:1 w=460
[right]
big @fr Koala Inc. gets a cafe chain's name // __@fr2 for 20 years__
list plain
- @fee1 $10,000 __@fee1b today__
- @fee2 $10,000 at the end of // __@fee2b each of the next 4 years__
- @fee3 __@fee3b $50,000__ in all
--- @pv
# The asset is __@ti2 what the payments are worth today__
stack max=50000 The $50,000 fee, at 8%
- @p1 dark 10000 $10,000 ;; Paid today
- @p2 green 33121 __@p2b $33,121__ ;; What the next four are worth today
- @p3 (hatch) 6879 __@p3b $6,879__ ;; Interest
eq @s1 $10,000 + $33,121 | @s2 = ((@s2+0.1 **$43,121**))
list plain
- @a1 $43,121: amortized __@a1b* over 20 years__
- @a2 $6,879: interest expense __@a2b* over 4 years__
```

Some intangibles are [ti1] paid for over several years. [fr] Koala Inc. buys a cafe franchise [fr2] for 20 years. [fee1] It pays $10,000 [fee1b] today, [fee2] and $10,000 at the end of [fee2b] each of the next four years. [fee3] That's [fee3b] $50,000. [pv] But the asset isn't $50,000. It's [ti2] what those payments are worth today. [p1] The first one is worth $10,000. [p2] At 8%, the other four are worth [p2b] $33,121. [s1] Together, [s2] that's $43,121, [a1] and Koala amortizes it [a1b] over the 20 years. [p3] The other [p3b] $6,879 is interest, [a2] an expense [a2b] over the four years of payments.

## Crypto assets (crypto)

```screen
# Crypto has __@ti1 rules of its own__
[left 38]
image digital-coin 1:1 w=440
[right]
big @b1 A crypto asset, such as bitcoin
list plain
- @b2 Not cash, and __@b2b nothing to touch__: // __@b3* an intangible asset__
- @ru It is at __@ru1* fair value__ if it passes // six conditions
- @ru2 Changes go to __@ru3* net income__
--- @str
# Strategy's bitcoin, __@ti2 one day apart__
stack max=41.8 December 31, 2024: at cost, less impairment
- @s1 gray 23.9 __@s1b $23.9 billion__
stack max=41.8 January 1, 2025: at fair value
- @s2 green 41.8 __@s2b $41.8 billion__
small Rounded, from Strategy's Form 10-K for 2025
--- @s4
# Two changes in value, and __@s4x two places to go__
table Strategy's bitcoin | Amount | Where it went
- @s4 The jump on January 1, 2025 | ((@s4t=black $17.9 billion)) | __@s4b* Equity__
- @s3 The loss in 2025 | ((@s3b=black ($5.4 billion))) | __@s3c* Net income__
small Rounded, before tax, from its Form 10-K for 2025
--- @own
# A gain, __@ti3 before anything is sold__
text @o0 Bear Co. buys __@o0b 5 bitcoin at $30,000__ each
eq @o1 5 bitcoin × ($35,000 - $30,000) | @o1b = ((@o1b+0.1 **$25,000**))
journal December 31
- @o2 Dr __@o2b Crypto assets__ | 25,000
- @o3 Cr __@o3b Unrealized gain on crypto assets__ | 25,000
--- @nft
# Not every __@ti4=yellow digital asset__ passes
[left 38]
image digital-art 1:1 w=440
[right]
big @n0 An NFT, or non-fungible token
list plain
- @n1 One of the six: any unit can be // __@n1b swapped for any other__
- @n2 There is __@n2b=yellow only one of this__
- @n3 So it stays at __@n3b* cost, less impairment__
```

One kind of intangible has [ti1] rules of its own. [b1] A crypto asset, such as bitcoin, [b2] isn't cash, and there's [b2b] nothing to touch. So it's [b3] an intangible asset. [ru] If it passes six conditions, it's measured at [ru1] fair value, [ru2] with changes in [ru3] net income. [str] Look at Strategy, a company that holds a lot of bitcoin. [s1] At the end of 2024, it still used the old rule, cost less impairment, and its bitcoin was on the books at [s1b] $23.9 billion. [s2] [ti2] The next day, it changed to fair value, and the same coins were at [s2b] $41.8 billion. [s4] Was that jump, [s4t] $17.9 billion, a profit? No. It came from a new rule, so it went straight to [s4b] equity. [s3] But then the price fell, and that year's loss, [s3b] $5.4 billion, went through [s3c] net income. [s4x] That's where every change goes from then on. [own] [o0] Now say that Bear buys [o0b] 5 bitcoin at $30,000 each. [o1] At year-end, each one is worth $35,000, [o1b] so that's a gain of $25,000. [o2] Debit [o2b] crypto assets, [o3] and credit [o3b] an unrealized gain, in net income. [ti3] Bear records it before anything is sold. [nft] But [ti4] not every digital asset passes. [n0] Take an {NFT|N F T}, or non-fungible token, like digital art. [n1] One condition is that any unit can be [n1b] swapped for any other, [n2] and there's [n2b] only one of this. [n3] So it stays at [n3b] cost, less impairment.

## The whole thing on one screen (recap)

```screen
# Bought or built, and with an end or without
recap
- @r1 :shopping-cart: Bought | __@r1b* An asset__, with the legal fees
- @r2 :flask-conical: Built inside the company | __@r2b=yellow* An expense__, but not the legal fees
- @r3 :hourglass: Its life has an end | Amortize over the __@r3b* shorter life__
- @r4 :infinity: Its life has no end | __@r4b* Test it__ at least once a year
- @r5 :trending-down: It loses value | With an end, __@r5b* cash first__. // With no end, __@r5c* fair value only__
- @r6 :bitcoin: Crypto | __@r6b* Fair value__, in net income
```

Here it is on one screen. [r1] If you buy it, it's [r1b] an asset, with the legal fees. [r2] If you build it, it's [r2b] an expense, apart from the legal fees. [r3] If its life has an end, amortize it over [r3b] the shorter life. [r4] If it doesn't, [r4b] test it at least once a year. [r5] When it loses value, an asset with an end gets [r5b] the cash test first, and one with no end goes [r5c] straight to fair value. [r6] And crypto that passes the conditions is at [r6b] fair value.

## Where to go next (outro)

[links] So the next time you see a famous name, ask if the company bought it or built it. [next] In the next video, we'll look at software: which costs are assets when you buy it, and which ones when you rent it.
