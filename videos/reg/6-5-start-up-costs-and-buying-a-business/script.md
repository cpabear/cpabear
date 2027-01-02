---
number: 6.5
title: Start-up costs and buying a business
subtitle: What one price pays for, and what it costs to open the doors
bear: balloons
voice: Wren
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## Buying a business, or starting one (hook)

```screen
# How much can you deduct, __@ti1 and when__?
cards h=250
- @buy ![handover] __@buy2 You buy a business__ ;; One price, for many things
- @new ![openday] __@new2 You start one__ ;; You pay before you open
--- @in
# Intuit __@ti2 bought two companies__
logo intuit
stack @mc max=12 {mailchimp} $12 billion in all, 2021
- @mc gray 3.9 $3.9 billion ;; __@nm=black Everything else__
- @g1 green 8.1 __@g1b $8.1 billion__ ;; Goodwill
stack @ck max=12 {credit-karma} $7.2 billion in all, 2020
- @ck gray 3.3 $3.3 billion ;; Everything else
- @g2 green 3.9 __@g2b $3.9 billion__ ;; Goodwill
small Rounded, from Intuit's annual report (Form 10-K), fiscal 2022
--- @can
# Can Intuit __@ti3 deduct the goodwill__?
logo intuit
cards h=230
- @k1 ![envelope] {mailchimp} ;; "substantially all is __@k1b=line deductible__ // for income tax purposes"
- @k2 ![card] {credit-karma} ;; "is __@k2b=line non-deductible__ // for income tax purposes"
text @dep It depends on __@dep2* how the deal is set up__
small Intuit annual report (Form 10-K), fiscal 2022
```

When you spend money to get a business, how much can you deduct, [ti1] and when? [buy] If [buy2] you buy one, you pay a single price for a lot of different things. [new] If [new2] you start one, you spend money before you've even opened. Let's look at a big one first. [in] Intuit makes TurboTax. In 2020 and 2021, it [ti2] bought two companies. [mc] It paid $12 billion for Mailchimp, [g1] and [g1b] more than $8 billion of that was for goodwill, which is what you pay on top of [nm] everything that you can put a name on. [ck] It paid about $7 billion for Credit Karma, [g2] and [g2b] almost $4 billion was goodwill. [can] So can Intuit [ti3] deduct that? [k1] In its report, it says that Mailchimp's goodwill is nearly all [k1b] "deductible". [k2] And Credit Karma's is [k2b] "non-deductible". [dep] So the same buyer got two different answers. It depends on [dep2] how a deal is set up. [title] In this video, the buyer pays for the business's assets, so he can deduct the goodwill. We'll see [classes] how to split one price, [left] where goodwill comes from, [s197] how long it takes to deduct it, and [runs] what happens if part of it runs out. Then somebody else starts a business, so there's [before] the money you spend before you open, and [five] the first $5,000 of it. At the end, we'll do [loan] the cost of a loan, [research] research, and [which] a list where you have to choose the rule.

## One price, seven classes (classes)

```screen
# Hugo buys __@ti1 a toy store__
[left 40]
image hugo-store 1:1 w=520 | @hugo Hugo
[right]
big @pr He pays __@pr2 $500,000__
list plain
- @ret The owner is retiring
- @all So he gets __@all2* everything in it__
--- @what
# What does the price __@ti2 pay for__?
cards h=165
- @g1 ![cash] __@g1+0.3 Cash__ ;; $10,000
- @g2 ![bills] __@g2+0.3 Receivables__ ;; $24,000
- @g3 ![toys] __@g3+0.3 Toys__ ;; $100,000
- @g4 ![delivery-truck] __@g4+0.3 Equipment__ ;; $150,000
- @g5 ![customer-cards] __@g5+0.3 Customer list__ ;; $60,000
- @g6 ![handshake] __@g6+0.3 A promise__ ;; $36,000
text @cov The promise is __@cov+0.2* a covenant not to compete__
--- @ord
# Split the $500,000 __@ti3 in a fixed order__
table tight Class | What is in it | Hugo gets
- @c1 I | __@c1+0.3 Cash__ | $10,000
- @c2 II | __@c2+0.3 Stocks, certificates of deposit__ | 0
- @c3 III | __@c3+0.3 Receivables__ | 24,000
- @c4 IV | __@c4+0.3 Inventory__ | 100,000
- @c5 V | __@c5+0.3 Equipment, buildings, and land__ | 150,000
- @c6 VI | __@c6+0.3 Customer lists, names, promises__ | 96,000
- @c7 VII | __@c7+0.3* Goodwill__ | What is left
```

[hugo] Meet Hugo. He's buying [ti1] a toy store, [pr] and he pays [pr2] $500,000 for it. [ret] The owner is retiring, [all] so Hugo gets [all2] everything in it. [what] What does that price [ti2] pay for? [g1] There's some cash in the bank. [g2] There are receivables, the bills that customers haven't paid yet. [g3] There are the toys, [g4] and the shelves and the truck. [g5] There's a list of customers. [g6] And the old owner promises not to open another toy store nearby. That's called [cov] a covenant not to compete. [ord] Now split the $500,000. The law gives you [ti3] a fixed order, in seven classes. [c1] Cash comes first. [c2] Then stocks and certificates of deposit, and Hugo gets none of those. [c3] Then receivables, [c4] then inventory, [c5] and then the equipment, with any buildings and land. [c6] Next are the intangibles, like the list and the promise. [c7] And goodwill is always last.

## Goodwill is what's left (left)

```screen
# Everything gets what it is worth, __@ti1 and no more__
bridge h=460 $
- @b0 (start) What he paid | ((@b0b=black 500000))
- @b1 Cash, receivables, // and toys | -134000
- @b2 Equipment | -150000
- @b3 List and // promise | -96000
- @b4 (total) green Goodwill | ((@b4b 120000))
text @b5 Nobody measures goodwill. It is __@b5b* whatever is left over__
--- @less
# What if he paid __@ti2 only $350,000__?
stack max=500000 He pays $500,000
- @less gray 284000 $284,000 ;; Classes I to V
- @less gray 96000 $96,000 ;; Class VI
- @less green 120000 $120,000 ;; Goodwill
stack @l0 max=500000 He pays $350,000
- @l1 gray 284000 __@l1b=black $284,000__ ;; Classes I to V
- @l2 gray 66000 __@l2b=yellow $66,000__ ;; Class VI
text @l3 There is __@l3b=yellow* no goodwill at all__
--- @form
# Both of them __@ti3 report the split__
[left 40]
image form 1:1 w=500
[right]
big @f1 They both use __@f1b* Form 8594__
table | Wants more of the price on
- @f2 Hugo | What he can __@f2b deduct sooner__
- @f4 The seller | What is __@f4b taxed at a lower rate__
text @f3 So they __@f3b* agree on the split__ in the contract
```

So how much is the goodwill? Everything else gets what it's worth, [ti1] and no more. [b0] Start with [b0b] $500,000. [b1] Take off the cash, the receivables, and the toys, [b2] then the equipment, [b3] and then the list and the promise. [b4] What's left is [b4b] $120,000, so that's the goodwill. [b5] You never measure goodwill on its own. It's [b5b] whatever is left over. [less] What if he'd paid [ti2] only $350,000? [l0] You still go in order. [l1] The first five classes take [l1b] $284,000. [l2] That leaves [l2b] $66,000 for the list and the promise, and they're worth $96,000. [l3] So they get less than they're worth, and there's [l3b] no goodwill at all. [form] Then Hugo and the seller both [ti3] report the split to the IRS, [f1] on [f1b] Form 8594. But they may disagree on what things are worth. [f2] Hugo would like more of the price on things that he can [f2b] deduct sooner, like the toys. [f4] The seller would like more of it on goodwill, because that gain is usually [f4b] taxed at a lower rate. [f3] So they usually [f3b] agree on the split in the contract, and then both forms match.

## Fifteen years, whatever it is (s197)

```screen
# All of these take __@ti1* 15 years__
cards h=230
- @i1 ![customer-cards] __@i1b The list__ ;; $60,000
- @i2 ![handshake] __@i2b The promise__ ;; $36,000
- @i3 ![waiting-line] __@i3b Goodwill__ ;; $120,000
text @sec Together, $216,000 of __@sec2* Section 197 intangibles__
--- @grp
# What __@ti1b else__ is in that group?
buckets h=200
- @in1 ![shop] __@in1b In the group__
  - @in2 The name of __@in2b the business__
  - @in3 A __@in3b franchise__
  - @in4 A __@in4b patent__ that came with it
- @out1 ![laptop] __@out1b=yellow Not in the group__
  - @out2 Software that __@out2b anybody can buy__
  - @out3 Something that __@out3b you made yourself__
--- @mon
# He starts __@ti2 the month he buys it__
blocks 12 ;; January | December
- @mon gray 6
- @jul green 6
eq @div $216,000 ÷ 180 months | @div+0.5 = ((@div2 $1,200 a month))
eq @six $1,200 × 6 months | @six+0.5 = ((@six2 $7,200 this year))
--- @mch
# What if it was __@ti2b Mailchimp's goodwill__?
logo mailchimp
[left 38]
image envelope 1:1 w=480
[right]
big $8.1 billion of goodwill
list plain
- @mch1 Divide it by __@mch1b 15 years__
- @mch2 That is about __@mch2b $540 million a year__
- @mch3 It is the same rule __@mch4 as the toy store's__
small Rounded, from Intuit's annual report // (Form 10-K), fiscal 2022
```

Now, how does he deduct [i1] [i1b] the list, [i2] [i2b] the promise, [i3] and [i3b] the goodwill? It takes [ti1] 15 years. [sec] The tax law puts them in one group, called [sec2] Section 197 intangibles, and it's $216,000 in all. [grp] What [ti1b] else is [in1] [in1b] in that group? [in2] There's the name of [in2b] the business. [in3] There's [in3b] a franchise, [in4] and [in4b] a patent, if it came with a business that you bought. [out1] And what [out1b] isn't in it? [out2] Software that [out2b] anybody can buy, [out3] and most things that [out3b] you made yourself. [mon] He starts in [ti2] the month he buys the store. [div] Divide $216,000 by 180 months, and it's [div2] $1,200 a month. [jul] He bought it in July, [six] so this year, he gets six months of it, [six2] $7,200. [mch] The size doesn't matter. If you did this with [ti2b] Mailchimp's goodwill, you'd take $8.1 billion, [mch1] and divide it by [mch1b] 15 years. [mch2] That's a deduction of [mch2b] about $540 million a year. [mch3] So a giant company follows the same rule [mch4] as a toy store.

## When one of them runs out (runs)

```screen
# The promise lasts __@ti3=yellow only 3 years__
timeline 0..15 pad=60
- 0 ^ He buys the store
- @t1 3 The promise ends
- @t2 15 Year 15
- @t1 span gray 0..3 3 years
- @t2b span green 3..15 He is still deducting it
text @t3 It is __@t3b* 15 years__, however long it really lasts
--- @gone
# The list is __@ti4=yellow worthless after 5 years__
stack @gone max=60000 The list: $60,000
- @n1 gray 20000 __@n1b=black $20,000__ ;; Deducted so far
- @n2 (hatch) 40000 __@n2b=yellow $40,000__ ;; Not a loss that he can deduct
text @n3 It __@n3b* joins the promise and the goodwill__, // so he deducts it with them
```

That rule has a trap in it. The old owner's promise lasts [ti3] only three years. [t1] So does he deduct it over three? [t2] No. [t2b] He's still deducting it long after it ends. [t3] It's [t3b] 15 years for everything in this group. [gone] And what if the customer list is [ti4] worthless after five years? [n1] He's deducted [n1b] $20,000 of it by then. [n2] The other [n2b] $40,000 isn't a loss that he can take, as long as he keeps the rest. [n3] It [n3b] joins the promise and the goodwill, and he goes on deducting it with them.

## Before the doors open (before)

```screen
# Wren opens a climbing gym __@ti1 on April 1__
[left 40]
image wren-gym 1:1 w=520 | @wren Wren
[right]
list plain
- @w1 She is starting __@w1b from nothing__
- @w2 She has spent money __@w2b* for months__
- @w3 Nobody has paid her yet
--- @two
# That money goes into __@ti2 two piles__
buckets h=200
- @o ![law-books] __@o0* Organizational costs__
  - @o1 A lawyer to __@o1b write the charter__
  - @o2 The state's __@o2b filing fee__
  - @o3 An accountant to __@o3b set it up__
- @s ![gym-training] __@s0* Start-up costs__
  - @s1 __@s1b Market research__
  - @s2 Help __@s2b choosing the place__
  - @s3 __@s3b Training__ the staff
  - @s4 __@s4b Ads__ for the opening
--- @nev
# One cost goes __@ti3=yellow in neither pile__
[left 38]
image shares 1:1 w=480
[right]
big @v1 A fee to __@v1b sell the company's shares__
list plain
- @v2 She can __@v2b=yellow* never__ deduct it
- @v3 It is the same in a partnership
```

Now let's start one from nothing. [wren] Wren is opening a climbing gym [ti1] on April 1. [w1] She isn't buying a business, so [w1b] nothing's there yet. [w2] But she's been spending money [w2b] for months, [w3] and nobody has paid her a dollar. [two] That money goes into [ti2] two piles. [o] The first one is [o0] organizational costs. They pay for the company itself. [o1] That's a lawyer to [o1b] write its charter, [o2] the state's [o2b] filing fee, [o3] and an accountant to [o3b] set it up. [s] The other pile is [s0] start-up costs. They get the gym ready to open. [s1] That's [s1b] market research, [s2] help [s2b] choosing the place, [s3] [s3b] training the staff, [s4] and [s4b] ads for the opening. [nev] And one cost goes [ti3] in neither pile. [v1] If she pays somebody to [v1b] sell shares in the company, [v2] she can [v2b] never deduct that. [v3] It's the same for selling interests in a partnership.

## The first $5,000 (five)

```screen
# Each pile gets __@ti1 its own $5,000__
[left 38]
image coins 1:1 w=480
[right]
big @r1 First, up to __@r1b $5,000 right away__
text @r1c That is in the year that she opens
big @r2 Then the rest, __@r2b* over 180 months__
text @r3 She starts with __@r3b the month that she opens__
--- @big
# Over $50,000, __@ti2 the $5,000 shrinks__
chart h=500 x=0..60 y=0..6000:2000 $ xt="0 $0, 20 $20, 40 $40, 60 $60 thousand" right=170
- @a1 line green 0,5000 50,5000 dur=1.8
- @a2 line green 50,5000 55,0 dur=1.0
- @a3 line gray 55,0 60,0 dur=0.4
- @a1b (hl@a1b+0.3) note 25,5600 ;; Deducted right away
- @a4! arrow 40,1300 55,0 ;; Gone at $55,000
- @a7 (ring@a6) dot green 51.8,3200 at=44,3100 ;; $3,200
small What she deducts right away, by what the pile cost
eq @a5 __@a5a=black $51,800__ - $50,000 | @a5b-0.3 = ((@a5b=black $1,800)) over
--- @org
# Her organizational costs are __@ti3 $8,600__
blocks 12 ;; January | December
- @org gray 3
- @apr green 9
table @m1 First year |
- @m1 Right away | $5,000
- @m2 $3,600 ÷ 180 = __@m2a $20 a month__, for 9 months | ((@m2b=black 180))
- (total) @m3 Deducted | ((@m3b $5,180))
--- @stu
# Her start-up costs are __@ti4 $51,800__
[left 38]
image wren-gym 1:1 w=480
[right]
table First year |
- @u1 Right away | ((@u1b=black $3,200))
- @u2 $48,600 ÷ 180 = __@u2a $270 a month__, // for 9 months | ((@u2b=black 2,430))
- (total) @u3 Deducted | ((@u3b $5,630))
--- @mix
# Never __@ti5=yellow add the piles together__
columns h=440 $
- @x1 green Apart | ((@x1b 10810))
- @x2 Together | ((@x2b=black 3020))
text @x3 $8,600 + $51,800 = $60,400, so __@x3b=yellow the $5,000 is gone__
```

The rule is the same for both piles, and [ti1] each one gets its own $5,000. [r1] [r1c] In the year that she opens, she deducts [r1b] up to $5,000 of a pile right away. [r2] She spreads the rest [r2b] over 180 months, [r3] starting with [r3b] the month that she opens. [big] But if a pile is too big, [ti2] the $5,000 shrinks. [a1] Up to $50,000 of costs, [a1b] she gets all of it. [a2] After that, she loses a dollar for every dollar over, [a3] so at $55,000, [a4] it's gone. [a5] Wren's start-up costs are [a5a] $51,800, so she's [a5b] $1,800 over, [a7] and she only gets [a6] $3,200. [org] So here's her first year. Her organizational costs are [ti3] $8,600. [m1] She deducts $5,000 right away. [m2] Divide the other $3,600 by 180 months, and that's [m2a] $20 a month. [apr] She opens in April, so that's nine months, [m2b] $180. [m3] In all, [m3b] $5,180. [stu] Her start-up costs are [ti4] $51,800. [u1] She gets [u1b] $3,200 right away. [u2] The rest is [u2a] $270 a month, and nine months of that is [u2b] $2,430. [u3] In all, [u3b] $5,630. [mix] What if she [ti5] added the piles together? [x1] Apart, she deducts [x1b] $10,810 this year. [x2] Together, it's only [x2b] $3,020, [x3] because a pile of $60,400 is so big that [x3b] the $5,000 is gone.

## What it costs to borrow (loan)

```screen
# The bank charges Wren __@ti1 $7,200 in fees__
[left 38]
image loan 1:1 w=480
[right]
list plain
- @l1 It is __@l1b=yellow not a start-up cost__
- @l2 The loan is for __@l2b* 5 years__, or 60 months
- @l3 So she deducts __@l3b $120 a month__
--- @early
# She pays it off __@ti2 after 2 years__
stack @early max=7200 The fees: $7,200
- @e1 gray 2880 __@e1b=black $2,880__ ;; Deducted by then
- @e2 green 4320 __@e2b $4,320__ ;; Deducted now
text @e3 The loan is over, so there is __@e3b* nothing left to spread__
```

Wren borrowed money to build the walls, and the bank charged her [ti1] $7,200 in fees. [l1] That [l1b] isn't a start-up cost. The fees belong to the loan, so she spreads them over the loan. [l2] It's for [l2b] five years, [l3] so she deducts [l3b] $120 a month. [early] Now say that she pays it all back [ti2] after two years. [e1] By then, she's deducted [e1b] $2,880. [e2] The other [e2b] $4,320 comes off all at once, [e3] because there's [e3b] no loan left to spread it over.

## Research, here or abroad (research)

```screen
# In 2026, Koala Inc. pays for research __@ti1 in two places__
cards h=250
- @q1 ![lab] __@q1b In the United States__ ;; $600,000
- @q2 ![globe] __@q2b In Germany__ ;; $90,000
--- @old
# The rule for U.S. research __@ti1b has changed__
timeline 2022..2027 pad=70
- @old 2022 2022
- @o2 2025 2025
- @o1 span gray 2022..2025 Spread over 5 years
- @o2+0.3 span green 2025..2027 Deducted right away
text @o3 What was left from the old years: // __@o3b all in 2025, or over two years__
--- @ded
# What it can deduct __@ti2 in 2026__
table | What it spent | First year
- @d1 In the United States | $600,000 | ((@d1b $600,000))
- @d2 In Germany, over 15 years | 90,000 | ((@d2b=black 3,000))
- (total) @d3 Total | $690,000 | ((@d3b $603,000))
text @d2c $90,000 ÷ 15 = __@d2d $6,000 a year__, but the first year is __@d4b=yellow* only half__
```

Research has rules of its own, and it matters [ti1] where it's done. Say that in 2026, Koala spends [q1] [q1b] $600,000 on research here, [q2] and [q2b] $90,000 in Germany. Writing new software counts, too. [old] The rule for U.S. research [ti1b] has changed. [o1] Starting in 2022, a company had to spread it over five years. [o2] Since 2025, it deducts all of it right away, unless it chooses to spread it out. [o3] And if it still had some left from the old years, it could take that [o3b] all in 2025, or over two years. [ded] So how much can Koala deduct [ti2] in 2026? [d1] For research in the United States, it's [d1b] all $600,000. [d2] Research abroad is spread over 15 years. [d2c] That's [d2d] $6,000 a year. But the first one is [d4b] only half a year, so it's [d2b] $3,000. [d3] In all, that's [d3b] $603,000.

## Which rule is it? (which)

```screen
# Which rule __@ti1 does each one get__?
table What they paid for | When they deduct it
- @y1 Wren trains her staff in March | __@y1b It joins the start-up costs__
- @y2 Wren trains her staff in June | __@y2b Right away__
- @y3 The name of Hugo's store | __@y3b 15 years__
- @y4 A fee for a loan | __@y4b The life of the loan__
- @y5 A fee for selling shares | __@y5b=yellow Never__
```

So let's try a few, and [ti1] say which rule they get. [y1] Wren trains her staff in March, before she opens. That's a start-up cost, so it [y1b] joins that pile, and gets spread out with the rest. [y2] She trains them again in June. Now the gym is open, so she deducts it [y2b] right away. [y3] The name of the toy store came with the business, so Hugo needs [y3b] 15 years. [y4] A fee for a loan goes over [y4b] the life of the loan. [y5] And a fee for selling shares is [y5b] never deducted.

## The whole thing on one screen (recap)

```screen
# How much can you deduct, __@ti1 and when__?
recap
- @r1 :store: One price for a business | __@r1b* In order__, and goodwill is last
- @r2 :users: Lists, promises, goodwill | __@r2b* 15 years__
- @r3 :landmark: Setting up the company | __@r3b* Up to $5,000__, then 180 months
- @r4 :megaphone: Getting ready to open | __@r4b* Its own $5,000__, then 180 months
- @r5 :banknote: Loan fees | __@r5b* The life of the loan__
- @r6 :flask-conical: Research | __@r6b* Right away__, or 15 years if abroad
```

Here's the whole thing. [ti1] [r1] Split the price of a business [r1b] in order, and goodwill gets what's left. [r2] Lists, promises, and goodwill take [r2b] 15 years. [r3] Setting up the company gets you [r3b] up to $5,000 now, and the rest over 180 months. [r4] Getting ready to open has [r4b] a $5,000 of its own. [r5] Loan fees follow [r5b] the loan. [r6] And research is deducted [r6b] right away, unless it's done abroad.

## Where to go next (outro)

[links] So before you deduct anything, ask what the money bought, and when it was spent. [next] In the next video, we take a whole year of gains and losses, and net them until there's one number left.
