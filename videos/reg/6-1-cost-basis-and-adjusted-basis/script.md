---
number: 6.1
title: What it cost: cost basis // and adjusted basis
subtitle: One building, from the day she buys it to the day she sells it
bear: bicycle
voice: Tegan
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## What basis is, and what it decides (hook)

```screen
# Basis is __@ti1 what you have put into it__
[left 38]
image assets 1:1 w=480
[right]
big @own It decides two things
list plain
- @own While you own it: __@dp your depreciation__
- @sel When you sell it: __@gn your gain or loss__
- @err Get it wrong, and __@er=yellow both are wrong__
--- @nv
# In 2024, NVIDIA __@ti2 split its stock__
logo nvidia
[left 38]
image chip 1:1 w=480
[right]
big @ten One share became __@ten+0.6* ten__
list plain
- @same The company was __@same2 worth the same__
- @free And nobody __@free2 paid for the new shares__
--- @q0
# Your basis __@ti3 stays the same__, too
logo nvidia
stack @q0 max=500 Say that you had paid $500 for one share
- @five gray 500 __@five+0.3 $500__ ;; One share
stack @aft max=500 After the split
- @t1 green 50 __@fif $50__ ;; Each
- @t1+0.15 green 50
- @t1+0.3 green 50
- @t1+0.45 green 50
- @t1+0.6 green 50
- @t1+0.75 green 50
- @t1+0.9 green 50
- @t1+1.05 green 50
- @t1+1.2 green 50
- @t1+1.35 green 50
--- @quo
# Each new share gets __@ti3b a tenth of it__
logo nvidia
[left 38]
image form 1:1 w=460
[right]
text "each shareholder's __@q1=line total basis__ // and proportionate interest // in the Company __@q2=line remained the same__"
small NVIDIA, IRS Form 8937, June 2024
```

[ti1] Your basis in something is what you've put into it, for tax purposes. It decides two things. [own] While you own it, basis decides [dp] how much depreciation you can deduct. [sel] When you sell it, basis decides [gn] how big your gain is. [err] So if you get it wrong, [er] both of those are wrong, too. [nv] And basis follows your money, not the thing itself. Look at NVIDIA, which makes computer chips. In June 2024, it [ti2] split its stock, [ten] and every share became ten. [same] The company was [same2] still worth the same, [free] and nobody [free2] paid for the new shares. [q0] So say that you had one share, [five] and you'd paid $500 for it. What's your basis now? [aft] It's [ti3] still $500. [t1] It just gets spread over ten shares, [fif] $50 on each. [quo] So each share gets [ti3b] a tenth of the old basis. In a form for the IRS, NVIDIA said that [q1] the total basis [q2] "remained the same". [title] In this video, we'll follow one building. We'll see [cost] what counts as its cost, [ready] what counts for equipment, and [split] how to divide one price between land and a building. Then we'll sort [sort] repairs from improvements, and use [small] a shortcut for small things. After that, [adjusted] basis goes up and down, and we'll come back to [stock] shares that you get for free.

## More than the cash (cost)

```screen
# Tess buys __@ti1 a small building__
[left 40]
image tess-shop 1:1 w=520 | @tess Tess
[right]
list plain
- @bike It is for __@bike2 her bike shop__
- @ch She pays __@c17 $170,000__ in cash
- @m0 She takes over __@m8 the seller's mortgage__, // with $80,000 left to pay
--- @isit
# Her cost is __@ti2 more than the cash__
stack @isit max=260000 What Tess paid
- @c gray 170000 __@c2=black $170,000__ ;; Cash
- @m green 80000 __@m2 $80,000__ ;; The seller's mortgage
- @f gray 10000 $10,000 ;; Fees
eq @t $170,000 + $80,000 + $10,000 | @t = ((@t2 $260,000))
--- @why
# Why do __@ti3 the fees__ count?
cards h=230
- @w1 ![lawyer] __@w1+0.4 Legal fees__
- @w2 ![deed] __@w2+0.4 Recording fees__
- @w3 ![government] __@w3+0.4 Transfer taxes__
text @w4 If she has to pay it __@w4b* to get the building__, it is part of the cost
--- @sl
# Ignore __@ti4=yellow what the seller paid__
[left 38]
image keys 1:1 w=460
[right]
table | Basis
- @sl1 The seller, years ago | ((@sl2=black $90,000))
- @sl3 Tess | ((@sl4 $260,000))
text @sl5 Each owner has __@sl6 a cost of their own__
```

[tess] Meet Tess. She's opening [bike] [bike2] a bike shop, so she buys [ti1] a small building for it. [ch] She pays [c17] $170,000 in cash. [m0] She also takes over [m8] the seller's mortgage, which still has $80,000 left to pay. [isit] What's her basis? [c] You might say [c2] $170,000. [m] But the seller walked away from [m2] an $80,000 debt, and now Tess has to pay it. So her cost is [ti2] more than the cash. [f] Then there are $10,000 of fees. [t] Add it all up, and her basis is [t2] $260,000. [why] Why do [ti3] the fees count? [w1] Tess had to pay a lawyer. [w2] She had to pay to have the deed recorded, [w3] and she had to pay a transfer tax. [w4] Did she have to pay it [w4b] to get the building? That's a good test for any cost. [sl] A question may also tell you [ti4] what the seller paid. [sl1] Say it was [sl2] $90,000, years ago. You don't need it. [sl3] Tess paid [sl4] $260,000, [sl5] and every owner has [sl6] a cost of their own.

## Getting equipment ready to use (ready)

```screen
# A bike lift costs __@ti1 more than its price__
[left 40]
image bike-lift 1:1 w=520
[right]
doc Invoice ;; One bike lift
- @p1 Price | ((@p1b=black $2,900))
- @p2 __@p2+0.3 Sales tax__ | $180
- @p3 __@p3+0.3 Freight__ | $70
- @p4 __@p4+0.3 Installation__ | $50
text @p5 Her basis is __@p5b* $3,200__
--- @rdy
# Once it is ready, __@ti2=yellow the costs change__
timeline 0..10 pad=40
- @rdy 0 She buys the lift
- @rdy+0.5 5 __@rdm It is ready to use__
- @g1 span green 0..5 Price, tax, freight, installation
- @g2 span gray 5..10 Oil, and __@cab a new cable__
text @k1 Paid to __@k1b get it ready__: add it to basis
text @k2 Paid to __@k2b=yellow keep it running__: deduct it now
```

Equipment works the same way. Tess buys a lift that holds a bike up while she fixes it. [p1] The price is [p1b] $2,900. [p2] She also pays $180 of sales tax, [p3] $70 for the freight to get it to her shop, [p4] and $50 to have it installed. [ti1] All of that is part of the cost, [p5] so her basis is [p5b] $3,200. [rdy] And once it's ready to use, [ti2] the costs change. [g1] Everything up to [rdm] that day is part of basis. [g2] After that, she pays to have it oiled, and she buys [cab] a new cable for it. An exam question may put all of these in one list, so ask what each one was for. [k1] If it was to [k1b] get the lift ready, it goes into basis. [k2] If it was to [k2b] keep it running, she deducts it now.

## One price, two assets (split)

```screen
# One price, but __@ti1 two assets__
cards h=270
- @ld ![farmland] __@ld+0.4 The land__ ;; You __@ld2=yellow never depreciate it__
- @bd ![brick-shop] __@bd+0.4 The building__ ;; You __@bd2 depreciate it__ every year
--- @val
# Split the cost __@ti2 by what each one is worth__
stack @val max=260000 What they are worth: __@vv $250,000__
- @vl gray 100000 __@vl2 40%__ ;; Land, $100,000
- @vb gray 150000 __@vb2 60%__ ;; Building, $150,000
stack @paid max=260000 What Tess paid: __@pd2 $260,000__
- @l green 104000 __@l2 $104,000__ ;; Land
- @b green 156000 __@b2 $156,000__ ;; Building
--- @wr
# Two easy ways to __@ti3=yellow get it wrong__
table The building's basis |
- @e1 60% of __@e1b=yellow the cash alone__ | $102,000
- @e2 __@e2b=yellow The appraiser's value__ | 150,000
- (total) @e3 60% of __@e3a* everything she paid__ | ((@e3b $156,000))
```

Now back to the building. Tess paid one price, but she bought [ti1] two things. [ld] There's the land, and you [ld2] never depreciate land. [bd] And there's the building, which [bd2] you do depreciate. So each one needs a basis of its own. [val] You split the cost [ti2] by what each one is worth. An appraiser says that the two are worth [vv] $250,000. [vl] That's $100,000 for the land, [vb] and $150,000 for the building. So it's [vl2] 40%, and [vb2] 60%. [paid] Now use those percentages on [pd2] what she really paid. [l] The land gets 40% of $260,000. That's [l2] $104,000. [b] The building gets the other 60%, [b2] $156,000. [wr] There are [ti3] two easy ways to get this wrong. [e1] One is to take 60% of [e1b] the cash alone, and forget the mortgage and the fees. [e2] The other is to copy [e2b] the appraiser's value. But that's what the building is worth, not what it cost her. [e3] Always split [e3a] everything she paid, and you get [e3b] $156,000.

## Fix it, or make it better? (sort)

```screen
# Later, she spends __@ti1 more money on it__
buckets h=210
- @i ![builder] __@i0* An improvement__
  - @i1 __@i1b Betters__ the building
  - @i2 __@i2b Restores__ a big part of it
  - @i3 Or __@i3b adapts__ it to a new use
  - @i4 Capitalize it: __@i4b* add it to basis__
- @r ![broken-pipe] __@r0* A repair__
  - @r1 Keeps it __@r1b working as before__
  - @r2 Expense it: __@r2b* deduct it now__
--- @four
# Four things that Tess pays for
cards h=190
- @s1 ![new-roof] __@s1+0.4 A new roof__ ;; $20,000
- @s2 ![wall-paint] __@s2+0.4 Fresh paint__ ;; $3,000
- @s3 ![workshop] __@s3+0.4 A workshop__ ;; $4,000
- @s4 ![broken-pipe] __@s4+0.4 A fixed pipe__ ;; $500
--- @done
# Two of them __@ti2 go into basis__
table Over six years | Add to basis | Deduct now
- @a1 A new roof | ((@a1b $20,000)) |
- @a2 Fresh paint | | ((@a2b=black $3,000))
- @a3 A new workshop | ((@a3b 4,000)) |
- @a4 A fixed pipe | | ((@a4b=black 500))
- (total) @a5 Total | ((@a5b $24,000)) | ((@a5c=black $3,500))
--- @pt
# What if she only __@ti3 patches the roof__?
[left 38]
image new-roof 1:1 w=480
[right]
table The same roof |
- @pt0 A whole new one | Add to basis
- @pt1 A patch over one leak | __@pt1b* Deduct now__
text @pt2 Do not ask what she worked on. // Ask __@pt3* what the work did__
```

So Tess owns it, and over the next six years, [ti1] she keeps spending money on it. There are two kinds of cost. [i] The first is [i0] an improvement. [i1] It [i1b] makes the building better, [i2] or [i2b] restores a big part of it, [i3] or [i3b] gets it ready for a new use. [i4] You capitalize that, which means that [i4b] you add it to basis. [r] The other kind is [r0] a repair. [r1] It just [r1b] keeps things working, [r2] and [r2b] you deduct it now. [four] So here's what Tess does. [s1] She replaces the whole roof, for $20,000. [s2] She has the walls painted, for $3,000. [s3] She adds a workshop at the back, for $4,000. [s4] And she gets a broken pipe fixed, for $500. [done] Which ones [ti2] go into basis? [a1] The new roof restores a big part of the building, so [a1b] that's in. [a2] Fresh paint only keeps it looking the way it should, so [a2b] she deducts that. [a3] The workshop is an addition, so [a3b] it's in. [a4] And the pipe is [a4b] a repair. [a5] That's [a5b] $24,000 for basis, and [a5c] $3,500 to deduct. [pt] Now change one fact. [pt0] A whole new roof went into basis. [pt1] But say that there's only one leak, and she just [ti3] patches it. It's the same roof, but this time, it's a repair, so [pt1b] she deducts the cost now. [pt2] So don't ask what she worked on. Ask [pt3] what the work did.

## The shortcut for small things (small)

```screen
# There is a shortcut for __@ti1 small things__
[left 40]
image tool-cabinet 1:1 w=500
[right]
big @sh0 __@sh0+0.4* The de minimis safe harbor__
list plain
- @sh1 She __@sh1b elects it__ for the year
- @sh2 She expenses them __@sh2b in her books__, too
- @sh3 Each item costs __@sh3b* $2,500 or less__
--- @sup
# Supplies have __@ti1b a rule of their own__
cards h=250
- @u1 ![coins] __@u1b $200 or less__ ;; For each item
- @u2 ![calendar] __@u2b 12 months or less__ ;; That is how long it lasts
text @u3 Either one is __@u3b* enough to deduct it__
--- @lim
# The limit __@ti2=yellow is not an allowance__
table Tess buys | Cost | Deduct now | Add to basis
- @a A tool cabinet | $2,400 | ((@a2 $2,400)) | $0
- @b The bike lift | ((@b0=black 3,200)) | ((@b2=black 0)) | ((@b3 3,200))
text @ov Over $2,500, __@ov2=yellow* none of it__ qualifies
--- @bg
# With audited statements, __@ti3 the limit is $5,000__
[left 38]
image laptops 1:1 w=480
[right]
table 20 laptops, $3,200 each | Deduct now
- @lp3 Tess: up to $2,500 | ((@lp4=black $0))
- @lp Polar Inc.: up to $5,000 | ((@lp2 $64,000))
text @wp Polar Inc. also needs __@wp2 a written policy__
text @it Count __@it2* item by item__, not the total
```

There's a shortcut for [ti1] small things. It's called [sh0] the de minimis safe harbor. [sh1] Tess has to [sh1b] elect it for the year, [sh2] and she has to expense the items [sh2b] in her own books, too. [sh3] Then she can deduct anything that costs [sh3b] $2,500 or less, for each item or invoice. [sup] Supplies, like chain oil and gloves, have [ti1b] a rule of their own. [u1] If something costs [u1b] $200 or less, [u2] or it won't last more than [u2b] 12 months, [u3] [u3b] that's enough to deduct it. [lim] Back to the $2,500. She buys a tool cabinet, for $2,400. [a] She deducts [a2] all of it. [b] What about the bike lift, for [b0] $3,200? Can she deduct the first $2,500? No. [ti2] The limit isn't an allowance. [ov] Once an item goes over it, [ov2] none of it qualifies. [b2] She deducts nothing this way, [b3] and capitalizes all $3,200. [bg] If a company has audited financial statements, [ti3] the limit is $5,000, [wp] but it needs [wp2] a written policy for this from the start of the year. [lp] Say that Polar buys 20 laptops, at $3,200 each. [lp2] It can deduct all $64,000, because [it] you count [it2] item by item. [lp3] If Tess bought the same laptops, she'd deduct [lp4] nothing this way.

## How basis goes up and down (adjusted)

```screen
# Basis __@ti1 moves__ while she owns the building
chart h=600 x=0..6 y=120000..180000:20000 $ xt="0 She buys it, 2 After 2 years, 4 After 4 years, 6 She sells it"
- @s (ring@s1) dot dark 0,156000 at=0.42,162500 ;; $156,000
- @l1 line dark 0,156000 2,146000 dur=1.6
- @l2 line green 2,146000 2,166000 dur=0.8
- @l2b! (hl@l2b+0.2) note 2.5,172500 ;; A new roof
- @l3 line dark 2,166000 4,156000 dur=1.2
- @l3b! (hl@l3b+0.2) note 2.55,152500 ;; Depreciation
- @l4 line green 4,156000 4,160000 dur=0.5
- @l4b! (hl@l4b+0.2) note 4.6,166500 ;; The workshop
- @l5 line dark 4,160000 6,150000 dur=1.4
- @e6 (ring@e6b) dot green 6,150000 at=5.75,142500 ;; $150,000
--- @br
# What she ends with is her __@ti1c* adjusted basis__
bridge h=440 $
- @br (start) At the start | ((@br1=black 156000))
- @im Improvements | ((@im1 +24000))
- @d Depreciation | ((@d1=black -30000))
- @t (total) Adjusted basis | ((@t1 150000))
--- @wd
# Why does __@ti2 depreciation__ take it down?
stack @wd max=180000 Everything she put into the building: $180,000
- @wd1 (hatch) 30000 __@wd1b $30,000__ ;; Deducted
- @wd2 green 150000 __@wd2b $150,000__ ;; Not deducted yet
text @wd4 Other deductions do the same: amortization, a casualty loss, // and __@wd5 Section 179__
--- @zr
# A basis can go __@ti3 all the way to zero__
[left 40]
image bike-lift 1:1 w=500
[right]
table If she deducts all of it at once |
- @z1 What the lift cost | $3,200
- @z2 Section 179 | (3,200)
- (total) @z3 Adjusted basis | ((@z3b $0))
text @z4 Sell it for $1,500, and // __@z4b=yellow* all $1,500 is gain__
--- @sale
# Tess sells the place for __@ti4 $300,000__
stack @sale max=300000 What she gets
- @lnd gray 104000 __@lnd1 $104,000__ ;; Land
- @b gray 150000 __@b1 $150,000__ ;; Building
- @g green 46000 $46,000 ;; Gain
eq @g $300,000 - $254,000 | @g+0.5 = ((@g1 $46,000))
--- @nt
# From a quick guess to __@ti5 her real gain__
bridge h=460 $
- @nt (start) $300,000 less // $170,000 | ((@nt1=black 130000))
- @n2 Mortgage | -80000
- @n3 Fees | -10000
- @n4 Improvements | -24000
- @n5 Depreciation | +30000
- @n6 (total) green Gain | ((@n7 46000))
```

Now let's put it together, because basis [ti1] keeps moving. [s] The building starts at [s1] $156,000. [l1] Every year, depreciation takes that down a little. [l2] Then [l2b] the new roof brings it back up. [l3] Then it's [l3b] depreciation again, [l4] until [l4b] the workshop, [l5] and then down until the day she sells. [e6] By then, it's [e6b] $150,000. [br] And here it is as a sum. She started with [br1] $156,000. [im] The improvements added [im1] $24,000. [d] And say that depreciation took away [d1] $30,000 in all. [t] That leaves [t1] $150,000, and this is called her [ti1c] adjusted basis. [wd] Why does [ti2] depreciation take it down? She put $180,000 into the building. [wd1] She's already deducted [wd1b] $30,000 of that, and she can't use it twice. [wd2] So her basis is the part that she [wd2b] hasn't deducted yet. [wd4] It's the same with amortization, with a casualty loss, and with [wd5] Section 179, which lets a business deduct the cost of equipment right away. [zr] So a basis can go [ti3] all the way to zero. [z1] Say Tess deducts the whole bike lift that way. [z2] Take off the $3,200, [z3] and [z3b] nothing is left. [z4] If she sells it later for $1,500, [z4b] all of that is gain. [sale] And now she sells the land and the building, for [ti4] $300,000. [lnd] The land is still at [lnd1] $104,000. [b] The building is at [b1] $150,000. [g] So her gain is [g1] $46,000. [nt] If you'd only subtracted the $170,000 in cash, you'd have said [nt1] $130,000. [n2] But the mortgage was part of her cost, [n3] and so were the fees, [n4] and the money she spent later. [n5] The depreciation goes the other way, because she's deducted that already. [n6] And there's [ti5] her real gain, [n7] $46,000.

## More shares, but no more basis (stock)

```screen
# Koala Inc. gives Tess __@ti1 50 new shares__
[left 38]
image shareholders 1:1 w=480
[right]
list plain
- @hv She has 100 shares, which cost __@hv2 $4,500__
- @new For every two, __@ti1b she gets a new one__
- @sd It is __@sd1* a stock dividend__
- @sd2 It is __@sd3 not income__
--- @old
# Spread __@ti1c the same $4,500__ over 150 shares
stack max=4500 100 shares, at __@old1 $45 each__
- @old gray 4500 $4,500 ;; What she paid
stack @spr max=4500 150 shares, at __@sp1 $30 each__
- @o1 gray 3000 $3,000 ;; The 100 old shares
- @o2 green 1500 __@o2b $1,500__ ;; The 50 new ones
--- @sn
# Then she sells __@ti2 the new ones__
[left 38]
image shares 1:1 w=480
[right]
table 50 shares |
- @x1 Sold for | $2,000
- @x2 Basis, at $30 each | ((@x2b=black (1,500)))
- (total) @x3 Gain | ((@x3b $500))
text @x4 The new shares are __@x4b* as old as the old ones__
--- @pf
# What if she gets __@ti3 preferred stock__?
stack @pf1 max=10000 What each is worth that day
- @pc gray 8000 80% ;; Common, $8,000
- @pp gray 2000 20% ;; Preferred, $2,000
stack @pb max=4500 Her basis: $4,500
- @pb1 gray 3600 __@pb1b=black $3,600__ ;; Common
- @pb2 green 900 __@pb2b $900__ ;; Preferred
--- @tx
# A few stock dividends __@ti4 are taxed__
table | Most of them | If she could take cash instead
- @tx1 Income | None | @tx1b __@tx1c=yellow What the shares are worth__
- @tx2 Basis | Part of the old basis | @tx2b __@tx2c What the shares are worth__
```

That's one building. Now the free shares. [hv] Tess has 100 shares of Koala, which cost her [hv2] $4,500. [new] Then Koala gives its shareholders [ti1b] a new share for every two that they own, so she gets [ti1] 50 more. [sd] This is called [sd1] a stock dividend, [sd2] and [sd3] it isn't income. [old] So her old shares started at [old1] $45 each. [spr] Now spread [ti1c] the same $4,500 over 150 shares, and it's [sp1] $30 each. [o1] The old shares keep $3,000, [o2] and the new ones take [o2b] $1,500. [sn] The next week, she sells [ti2] the new ones. [x1] She gets $2,000. [x2] Her basis in them is [x2b] $1,500, [x3] so her gain is [x3b] $500. [x4] And it's long-term, if she's had the old shares for more than a year, because [x4b] their time counts for the new ones. [pf] What if Koala gives her [ti3] preferred stock? Then the shares aren't alike, so you can't just count them. [pf1] You split her basis by value, like the land and the building. [pc] Her common stock is worth $8,000 that day, [pp] and the preferred, $2,000. [pb] So 80% of her $4,500 [pb1] [pb1b] stays with the common, [pb2] and the preferred gets [pb2b] $900. [tx] Most stock dividends work like that. But a few of them [ti4] are taxed. Say that Koala let her choose, the shares or cash. If she could've taken the cash, [tx1] [tx1b] the shares are [tx1c] income, at what they're worth. [tx2] [tx2b] And that same value [tx2c] becomes their basis.

## The whole thing on one screen (recap)

```screen
# What is it now, and why?
recap
- @r1 :receipt: Cost | __@r1b* Cash, debt, and fees__
- @r2 :split: Two assets, one price | Split it __@r2b* by value__
- @r3 :hammer: Improvements | Basis __@r3b* goes up__
- @r4 :wrench: Repairs | __@r4b=yellow* Deducted__, and basis stays put
- @r5 :trending-down: Depreciation | Basis __@r5b* goes down__
- @r6 :copy: More shares | __@r6b* The same basis__, spread out
```

Here's the whole thing. [r1] Cost is [r1b] the cash, the debt that you take over, and the fees. [r2] When one price buys two things, split it [r2b] by what they're worth. [r3] Improvements [r3b] take basis up. [r4] Repairs are [r4b] deducted, so they don't touch it. [r5] Depreciation [r5b] takes it down. [r6] And new shares share [r6b] the same basis.

## Where to go next (outro)

[links] So when somebody tells you what they sold a thing for, ask what they put into it, and how much of that they've already deducted. [next] In the next video, somebody gets property without paying for it at all, and sometimes it comes with two numbers for basis. [date] One video at a time.
