---
number: 5.1
title: Property for stock: // Section 351 with boot and debt
subtitle: One deed, three things in return, and two bases
bear: flag
voice: Boyd
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Three things for one deed (hook)

```screen
# __@ti1* Section 351__: the tax on a gain can wait
[left 42]
image section-351-control 1:1 w=500
[right]
list plain
- @x1 Somebody puts __@x1b property__ // into a corporation
- @x2 They get back __@x2b its stock__
- @x3 The tax on their gain __@x3b* can wait__
--- @one
# Polar Inc. gives her __@ti2 three things for one deed__
[left 36]
image signing 1:1 w=430 | @mar Marisol
[right]
text Her land is worth __@lw $200,000__, // and Polar Inc. will be __@ow all hers__
table What she gets for it | Amount
- @s Polar Inc.'s stock | ((@s2 $120,000))
- @c Cash | ((@c2 30,000))
- @d Her mortgage, taken over | ((@d2 50,000))
- (total) @t In all | ((@t2 $200,000))
--- @tax
# Which of the three __@ti3 is taxed__?
cards h=230
- @q1 ![shares] The stock ;; __@q1b Not taxed__
- @q2 ![cash] The cash ;; __@q2b=yellow Taxed__
- @q3 ![mortgage-comes-along] The mortgage ;; __@q3b It depends__
```

[ti1] Section 351 is a rule for people who start a company. [x1] When somebody puts [x1b] property into a corporation, [x2] and gets back [x2b] its stock, [x3] the tax on their gain [x3b] can wait. [one] Take [mar] Marisol. She has some land that's [lw] worth $200,000. She's putting it into a new company, Polar Inc., and [ow] she'll own the whole thing. In return, she gets [ti2] three things. [s] One is the stock, worth [s2] $120,000. [c] Then there's [c2] $30,000 in cash, which Polar borrowed from a bank. [d] And Polar takes over the [d2] $50,000 that she still owes on the land. [t] That's [t2] $200,000 in all, so it's a fair trade. [tax] But [ti3] which of the three is taxed? [q1] The stock [q1b] isn't. [q2] The cash [q2b] is. [q3] And for the mortgage, [q3b] it depends on how much she owed, and why. [title] In this video, we'll see [wait] why the gain can wait, [boot] what cash does to it, [debt] and what a mortgage does. Then we'll find [bases] the basis on both sides, which is what a lot of questions ask for. After that, we'll change [why] the reason for the loan, [two] put in two assets at once, [loss] and put in something that has lost value.

## Why the gain can wait (wait)

```screen
# Say that she gets __@ti0 only stock__
[left 38]
image land-with-old-price 1:1 w=440
[right]
table Marisol's land | Amount
- @v What it is worth now | ((@v2 $200,000))
- @b What it cost her | ((@b2=black (60,000)))
- (total) @g Her gain | ((@g2 $140,000))
text @u A trade is __@u2 usually taxed__
--- @chg
# What has __@ti1 really changed__?
svg h=545
<g data-at="own1"><text x="0" y="130" font-weight="500">Before</text><picture name="brown-portrait" x="420" y="210" width="210" height="200" /><path d="M560 120H1120" stroke="var(--line)" stroke-width="5" /><picture name="empty-lot" x="1310" y="210" width="290" height="200" /></g>
<g data-at="own2"><text x="0" y="410" font-weight="500">After</text><picture name="brown-portrait" x="420" y="490" width="210" height="200" /><path d="M560 400H730" stroke="var(--line)" stroke-width="5" /><picture name="office" x="840" y="490" width="200" height="210" /><path d="M950 400H1120" stroke="var(--line)" stroke-width="5" /><picture name="empty-lot" x="1310" y="490" width="290" height="200" /></g>
<g data-at="own1"><text class="sm" x="420" y="254" text-anchor="middle">Marisol</text><text class="sm" x="1310" y="254" text-anchor="middle">The land</text></g>
<g data-at="own2"><text class="sm" x="420" y="534" text-anchor="middle">Marisol</text><text class="sm" x="840" y="534" text-anchor="middle" hl="own3">Polar Inc.</text><text class="sm" x="1310" y="534" text-anchor="middle">The land</text></g>
text @ca She has __@ca1 no new money__ from the trade. // It's like __@pt1 putting land into a partnership__.
--- @rule
# The rule has __@ti2 one big condition: control__
[left 40]
image four-of-five-blocks 4:3 w=520
[right]
list plain
- @k1 Take everybody who // __@k1b puts in property__
- @k2 Look __@k2b right after__ the trade
- @k3 Together, they need // __@k3b* at least 80%__ of the stock
text @k4 Marisol has __@k4b 100%__
--- @pl
# Now her gain waits __@ti3 in two places__
stack max=200 Marisol's stock: worth $200,000
- @p1 gray 60 __@p1b $60,000__ ;; The land's old basis
- @p2 green 140 __@p2b $140,000__ ;; Gain, not taxed yet
stack @c max=200 Polar Inc.'s land: worth $200,000
- @c1 gray 60 __@c1b $60,000__ ;; The land's old basis
- @c2 green 140 __@c2b $140,000__ ;; Gain, not taxed yet
list plain
- @se1 If she sells the stock, __@se1b she is taxed__
- @se2 If Polar Inc. sells the land, __@se2b it is taxed__
```

Start with the easy case. Say that [ti0] stock is all she gets. [v] The land is worth [v2] $200,000, [b] and it cost her [b2] $60,000. [g] So she has a gain of [g2] $140,000. [u] And when you trade one thing for another, [u2] you're usually taxed. [chg] But what has [ti1] really changed? [own1] Before, she owned the land. [own2] Now she owns [own3] a company, and the company owns the land. [ca] She has [ca1] no new money from the trade, so the law lets her wait. It's the same idea as when somebody [pt1] puts land into a partnership. [rule] But here, there's [ti2] one big condition, and it's control. [k1] Take everybody who [k1b] puts in property. [k2] Look at them [k2b] right after the trade. [k3] Together, they need [k3b] at least 80% of the stock. [k4] Marisol has [k4b] all of it, so there's no tax today. [pl] So where did the gain go? It's waiting [ti3] in two places. [p1] Her stock keeps the land's old basis, [p1b] $60,000, [p2] so the whole [p2b] $140,000 is still in there. [c] And Polar takes the land [c1] at the same [c1b] $60,000, [c2] so there's [c2b] $140,000 in there, too. [se1] If she sells the stock, [se1b] she's taxed. [se2] And if Polar sells the land, [se2b] Polar is taxed.

## She takes some cash (boot)

```screen
# Anything besides stock is called __@ti1* boot__
cards h=240
- @a ![shares] Stock ;; __@a1 Not boot__
- @b ![cash] Cash, $30,000 ;; __@b1 Boot__
- @c ![cheap-truck] Other property ;; __@c1 Boot__, at what it's worth
--- @st
# The boot is taxed, and __@ti2 the rest waits__
stack max=140 __@r0* Realized gain__: $140,000
- @r1 green 30 __@r1b $30,000__ ;; Taxed now
- @r2 (hatch) 110 __@r2b $110,000__ ;; Still waiting
table The term | What it means
- @m1 Realized gain | The __@m1b whole gain__ on the trade
- @m2 Recognized gain | The part that __@m2b* counts for tax now__
--- @mo
# What if the land had __@ti3 cost her more__?
table If it cost her | Realized | Boot | Taxed now
- @n1 $60,000 | $140,000 | $30,000 | ((@n1b $30,000))
- @n2 __@n2a $190,000__ | @n2b ((@n2c 10,000)) | 30,000 | @n2d ((@n2e 10,000))
- @n3 __@n3a $230,000__ | @n3b __@n3c=yellow (30,000)__ | 30,000 | @n3d ((@n3e 0))
text @sm Taxed now: the __@sm1* smaller__ of the boot and the gain
```

Now add the cash. [a] With the stock, she's still in the land. [b] With this $30,000, she's taken some money out. Anything that she gets [a1] besides stock is called [ti1] boot. Cash [b1] is boot. [c] And so is a truck, or any other property, [c1] at what it's worth. [st] Here's her whole gain on the trade, $140,000. [r0] That's called the realized gain. [r1] The boot is [r1b] $30,000, so that much is taxed now. [r2] The other [r2b] $110,000 [ti2] keeps waiting. [m1] So the realized gain is [m1b] the whole gain, [m2] and the recognized gain is the part that [m2b] counts for tax now. The exam uses both words, so keep them apart. [mo] Now, what if the land had [ti3] cost her more? [n1] At $60,000, she's taxed on [n1b] $30,000. [n2] Say that it cost her [n2a] $190,000. [n2b] Then the whole gain is only [n2c] $10,000, [n2d] so that's [n2e] all that's taxed. You can't be taxed on more gain than you have. [n3] And if it cost her [n3a] $230,000, [n3b] she has [n3c] a loss. A loss never counts here, [n3d] so there's [n3e] nothing to report, with boot or without it. [sm] So take [sm1] the smaller one, the boot or the gain.

## Polar takes over the mortgage (debt)

```screen
# A mortgage is __@ti1 usually not boot__
[left 40]
image mortgage-comes-along 1:1 w=460
[right]
list plain
- @a Marisol __@a1 owed $50,000__
- @b Now __@b1 Polar Inc. owes it__
- @c For her, it is __@c1 as good as cash__
- @d But __@dd many owners have a loan__ // on what they bring
- @e So it usually __@d1* isn't taxed__
--- @cmp
# Compare the debt with __@ti2 her basis__
stack max=90 She owes $50,000
- (mark) @n 60 Basis: $60,000
- @m gray 50 __@m1 $50,000__ ;; Not taxed
stack @big max=90 If she owed __@big1 $80,000__
- (mark) @big 60 Basis: $60,000
- @u gray 60 __@u1 $60,000__ ;; Not taxed
- @o green 20 __@o1 $20,000__ ;; Taxed now
--- @zero
# A basis __@ti3=yellow can't go below zero__
bridge h=400 $
- @z1 (start) gray Basis in // the land | ((@z1b=black 60000))
- @z2 The debt that the // basis can cover | ((@z2b=black -60000))
- @z3 (total) Basis of // her stock | ((@z3b 0))
text @z4 The other $20,000 is __@z4b* gain__
```

Next, the mortgage. [a] Marisol [a1] owed $50,000, [b] and now [b1] Polar owes it. [c] Isn't that [c1] as good as cash? In a way, it is. [d] But [dd] many owners have a loan on what they bring. If this were taxed, they could never move into a company. [e] So a mortgage [ti1] [d1] usually isn't boot. [cmp] You only compare it with [ti2] her basis in the land. [n] That's $60,000. [m] The mortgage is [m1] $50,000, which is less, so it adds nothing to her tax. [big] But what if she owed [big1] $80,000? [u] Her basis covers [u1] the first $60,000. [o] The last [o1] $20,000 goes past it, and that part is taxed now. [zero] Here's why. Any debt that Polar takes over comes off the basis of her stock. [z1] She starts with [z1b] $60,000, [z2] and the debt [z2b] uses it all up. [z3] Now she's at [z3b] zero, with $20,000 of debt still to go. But a basis [ti3] can't go below zero. [z4] So the rest is [z4b] gain.

## The basis on both sides (bases)

```screen
# What is __@ti1 the basis of her stock__?
[left 36]
image shares 1:1 w=420
[right]
table With the $50,000 mortgage | Amount
- @b Her basis in the land | ((@b1 $60,000))
- @c Less the cash | ((@c1=black (30,000)))
- @d Less the mortgage | ((@d1=black (50,000)))
- @g Plus the gain that was taxed | ((@g1 30,000))
- (total) @t Basis of her stock | ((@t1 $10,000))
--- @po
# __@ti2 Polar Inc.'s basis__ has fewer steps
[left 36]
image empty-lot 4:3 w=440
[right]
table Polar Inc.'s land | Amount
- @p1 Her basis in the land | ((@p1b $60,000))
- @p2 Plus the gain that was taxed | ((@p2b 30,000))
- (total) @p3 Polar Inc.'s basis | ((@p3b $90,000))
text @p4 The cash and the mortgage __@p4b=yellow* don't come off here__
--- @ck
# Check it: is __@ti3 the rest of the gain__ still there?
stack max=140 Her gain at the start: $140,000
- @k1 gray 30 __@k1b $30,000__ ;; Taxed now
- @k2 green 110 __@k2b $110,000__ ;; Still waiting
table Her stock | Amount
- @k3 What it is worth | ((@k3b $120,000))
- @k4 Less its basis | ((@k4b=black (10,000)))
- (total) @k5 Gain that is still in it | ((@k5b* $110,000))
```

Now go back to the $50,000 mortgage, and we'll find both bases. First, [ti1] her stock. [b] Start with her basis in the land, [b1] $60,000. [c] Take off [c1] the cash, [d] and take off [d1] the mortgage. She's already had the benefit of both. [g] Then add [g1] the $30,000 of gain that was taxed, so it isn't taxed again. [t] That leaves [t1] $10,000. [po] [ti2] Polar's basis in the land has fewer steps. [p1] Start with her basis again, [p1b] $60,000. [p2] Add the gain that she was taxed on, [p2b] $30,000. [p3] And that's [p3b] $90,000. [p4] The cash and the mortgage [p4b] don't come off here. They're about her, and not about the land. [ck] And there's a way to check your answer. [k1] She started with $140,000 of gain. [k1b] $30,000 of it was taxed, [k2] so [k2b] $110,000 [ti3] should still be waiting. Is it? [k3] Her stock is worth [k3b] $120,000. [k4] Take off its basis, [k4b] $10,000, [k5] and there it is, [k5b] $110,000. If yours doesn't match, something got left out.

## The reason for the loan (why)

```screen
# Now change __@ti1 the reason for the loan__
[left 38]
image boat 1:1 w=450 | @mar Marisol
[right]
list plain
- @a Her land has __@a1 no debt on it__
- @b A week before the trade, // she __@b1 borrows $50,000__ on it
- @c With the money, she // __@c1 buys a boat__
- @d Then Polar Inc. // __@d1 takes over the loan__, // and pays her __@d2 $30,000__
--- @how
# How much of __@ti4 that loan__ is taxed?
cards h=250
- @m1 ![boat] Marisol ;; Keeps __@m1b the boat__
- @m2 ![office] Polar Inc. ;; Gets __@m2b=yellow the loan__
text @m0 The loan is __@m0b less than her basis__ of $60,000
--- @all
# When is __@ti2 the whole debt__ boot?
[left 50]
list plain
- @h1 It has __@h1b* no business purpose__, or
- @h2 It is there __@h2b* to avoid tax__
[right]
table What is taxed | Amount
- @e The cash | ((@e1=black $30,000))
- @f The whole loan | ((@f1 50,000))
- (total) @g Taxed now | ((@g1 $80,000))
--- @tbl
# __@ti3 Three debts__, and three answers
table What she owed | The cash | The debt | Taxed now
- @r1 $50,000, an old mortgage | $30,000 | $0 | @r1b ((@r1c $30,000))
- @r2 $80,000, an old mortgage | 30,000 | 20,000 | @r2b ((@r2c 50,000))
- @r3 $50,000, for a boat | 30,000 | 50,000 | @r3b ((@r3c 80,000))
text @w Look for __@w1* why she borrowed__
```

So far, it was an old mortgage on the land. Now change [ti1] the reason. [a] Say that [mar] Marisol's land has [a1] no debt on it. [b] A week before the trade, she [b1] borrows $50,000 on it, [c] and she [c1] buys a boat. [d] Then Polar [d1] takes over the loan, and gives her [d2] the same $30,000 in cash. [how] How much of [ti4] that loan is taxed? [m0] It's [m0b] less than her basis, so you might say none of it. But look at what she did. [m1] She kept [m1b] the boat, [m2] and left the company [m2b] with the bill. Polar got nothing out of that loan. [all] So when is [ti2] the whole debt boot? [h1] When it has [h1b] no business purpose, [h2] or when it's there [h2b] to avoid tax. [e] Here, she's taxed on [e1] the cash, [f] and on [f1] all $50,000 of the loan. [g] That's [g1] $80,000. [tbl] So here are [ti3] the three debts, side by side. [r1] With an old mortgage of $50,000, [r1b] she's taxed on [r1c] $30,000, just the cash. [r2] With $80,000, [r2b] it's the cash and the extra $20,000, so that's [r2c] $50,000. [r3] And with the boat loan, [r3b] it's [r3c] $80,000. [w] When a question tells you [w1] why somebody borrowed, that's the reason it's in there.

## Two assets at once (two)

```screen
# This time, she puts in __@ti1 a truck, too__
buckets h=190
- @l ![empty-lot] The land, with no debt
  - @l1 Worth $200,000
  - @l2 Basis of $60,000
- @k ![cheap-truck] The truck
  - @k1 Worth $50,000
  - @k2 Basis of __@k3=yellow $70,000__
text @s She gets __@s1 $220,000 of stock__ and __@s2 $30,000 of cash__
--- @sp
# First, __@ti2 split the cash by value__
stack max=250 What she gives: worth $250,000
- @v1 dark 200 $200,000 ;; The land: __@v1b 80%__
- @v2 gray 50 $50,000 ;; The truck: __@v2b 20%__
stack @w max=250 The cash: $30,000
- @w1 dark 200 __@w1b $24,000__ ;; For the land
- @w2 gray 50 __@w2b $6,000__ ;; For the truck
--- @te
# Then test __@ti3* each one by itself__
table | The land | The truck
- @c Its share of the cash | $24,000 | $6,000
- @g Its gain or loss | @g1 __@g1b $140,000__ | @g2 __@g2b=yellow ($20,000)__
- (total) @t Taxed now | @t1 ((@t1b $24,000)) | @t2 ((@t2b $0))
text @n Not __@n1=yellow all $30,000__: the truck's loss // doesn't count against the land's gain
--- @ba
# The bases go __@ti4 one at a time__, too
table Basis | Before | Gain taxed | After
- @y1 Polar Inc.'s land | $60,000 | $24,000 | @y1b ((@y1c $84,000))
- @y2 Polar Inc.'s truck | 70,000 | 0 | @y2b ((@y2c 70,000))
text @y3 Her stock: __@y3a $130,000__ - __@y3b $30,000 of cash__ + __@y3c $24,000 of gain__ = __@y4* $124,000__
```

What if she puts in two things? Start over, and forget about the loans. [l] She gives Polar the land. [l1] It's still worth $200,000, [l2] and it still cost her $60,000. [k] And this time, there's [ti1] a truck, too. [k1] It's worth $50,000, [k2] but her basis is [k3] $70,000, so it has a loss in it. [s] She gets [s1] $220,000 of stock, [s2] and $30,000 of cash. How much is taxed? [sp] You can't put the two together. Each one is a trade of its own, so first, [ti2] split the cash by what they're worth. [v1] The land is [v1b] 80% of the $250,000, [v2] and the truck is [v2b] 20%. [w] [w1] So the land gets [w1b] $24,000 of the cash, [w2] and the truck gets [w2b] $6,000. [te] Then test [ti3] each one by itself. [c] [g] [g1] The land has [g1b] plenty of gain, [t] [t1] so its whole [t1b] $24,000 is taxed. [g2] The truck has [g2b] a loss, [t2] so its $6,000 [t2b] isn't taxed at all. [n] If you got [n1] $30,000, you let the truck's loss count against the land's gain, and it can't. [ba] The bases go [ti4] one at a time, too. [y1] The land's basis goes up by the gain that was taxed, [y1b] to [y1c] $84,000. [y2] The truck had no gain, [y2b] so it stays at [y2c] $70,000. [y3] Only her stock is done in one piece. Take both old bases, [y3a] $130,000, take off [y3b] the cash, and add [y3c] the gain. That's [y4] $124,000.

## Property that has lost value (loss)

```screen
# What if __@ti1 the truck goes in alone__?
[left 36]
image cheap-truck 4:3 w=430
[right]
stack max=70 The truck's basis: $70,000
- @a gray 50 __@a1 $50,000__ ;; What it's worth
- @b (hatch) 20 __@b1=yellow $20,000__ ;; A loss that // doesn't count yet
table Basis of $70,000 in | The loss
- @c Her stock | @c0 __@c1 $20,000__
- @p Polar Inc.'s truck | @p0 __@p1=yellow $20,000 again__
--- @el
# __@ti2* One loss__ gets one deduction
table Basis afterward | Her stock | Polar Inc.'s truck
- @d The usual rule | @d1 ((@d1b $70,000)) | @d2 ((@d2b $50,000))
- @e If __@e0 both of them__ choose it | @e1 ((@e1b 50,000)) | @e2 ((@e2b 70,000))
text @f This is only for property with a total basis // __@f1 above its total value__
```

One more case. What if [ti1] the truck goes in alone? [a] It's worth [a1] $50,000, so that's how much stock she gets. [b] The [b1] $20,000 loss doesn't count today. [c] Her stock takes the truck's old basis, $70,000, so [c0] the loss waits [c1] in there. [p] But what about Polar? If it took the truck at $70,000, too, [p0] they could deduct [p1] the same loss twice. [el] The law allows [ti2] one loss only once. [d] So [d1] she keeps [d1b] the $70,000, [d2] and Polar's basis stops at what the truck is worth, [d2b] $50,000. [e] Or they can agree to do it the other way, and [e0] both of them have to choose it. [e1] Then her stock drops to [e1b] $50,000, [e2] and Polar keeps [e2b] the $70,000. [f] You only need this when everything that she puts in has a total basis [f1] above its total value. With the land in the deal, that wasn't so.

## The whole thing on one screen (recap)

```screen
# Find __@ti1 the gain__ first, and then the two bases
recap
- @r1 :users: Control | @r1b __@r1c* At least 80%__, right after the trade
- @r2 :banknote: Boot | @r2b Taxed, __@r2c* up to the gain__
- @r3 :landmark: Debt | @r3b Taxed only __@r3c* above the basis__
- @r4 :sailboat: No business purpose | @r4b __@r4c* All of the debt__ is boot
- @r5 :file-badge: Basis of the stock | @r5b Old basis __@r5c* - boot - debt + gain taxed__
- @r6 :land-plot: The corporation's basis | @r6b Old basis __@r6c* + gain taxed__
```

Here's the whole thing. Look for [ti1] the gain first. [r1] The people who put in property need [r1b] [r1c] at least 80% right after the trade. [r2] Boot is taxed, [r2b] but only [r2c] up to the gain. [r3] A debt is taxed [r3b] only when it's [r3c] above the basis, [r4] unless it has no business purpose. [r4b] Then [r4c] all of it is boot. [r5] For the stock, take the old basis, [r5b] [r5c] subtract the boot and the debt, and add the gain that was taxed. [r6] And for the corporation, [r6b] take the old basis, and just [r6c] add that gain.

## Where to go next (outro)

[links] So when somebody trades property for stock, look for the cash, look at the debt, and ask why they borrowed. [next] In the next video, Marisol won't be the only owner. We'll see how somebody else's shares can make her whole gain taxable.
