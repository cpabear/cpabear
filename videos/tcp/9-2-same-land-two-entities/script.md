---
number: 9.2
title: The same land, // two entities
subtitle: One deed, one mortgage, and one blank to fill in
bear: bicycle
voice: Brendon
spoken: shine
links: Formation and Liquidation of Business Entities: the chapter and its practice questions
---

## A blank on the deed (hook)

```screen
# Putting land into a company __@ti1 can cost tax, or not__
[left 38]
image farmland 1:1 w=480
[right]
big @yd Bear Co., __@yd1 a new boatyard__
list plain
- @ta Tara puts in __@ta1 her land__
- @qu Quinn puts in __@qu1 cash__
- @hf Each of them __@hf1* owns half__
--- @am
# They put in __@ti3 the same amount__
[left 36]
image equal-shares 1:1 w=430
[right]
table What goes into Bear Co. | Amount
- @l Tara's land, at today's value | ((@l1=black $320,000))
- @m The mortgage on it | ((@m1=black (120,000)))
- (total) @t From Tara | ((@t1 $200,000))
- @q From Quinn, in cash | ((@q1 $200,000))
--- @deed
# What is Bear Co., __@ti2 a corporation or a partnership__?
[left 60]
doc Deed ;; One lot on the river
- @f1 From | Tara
- @f2 To | Bear Co.
- @f3 Mortgage that goes with it | $120,000
- (hl@b) @b0 Bear Co. is a | ____________
[right]
image signpost 1:1 w=340
text @x1 A corporation: __@x1b she gets stock__
text @x2 A partnership: __@x2b she's a partner__
```

When you put land with a mortgage into a new company, you may owe tax, or you may not. [ti1] It depends on what kind of company it is. Here's an example. [yd] Tara's opening a boatyard, [yd1] called Bear Co. [ta] She's putting in [ta1] some land on the river, [qu] and her friend Quinn is putting in [qu1] cash. [hf] They'll [hf1] each own half. [am] [l] The land is worth [l1] $320,000, [m] but she still owes [m1] $120,000 on it. [t] So that's [t1] $200,000 from her. [q] Quinn [ti3] matches it, with [q1] $200,000 of cash. [deed] The lawyer has the deed ready. [f1] The land goes from Tara [f2] to Bear, [f3] and the mortgage goes with it. [b0] But there's [b] one blank. [ti2] Is Bear a corporation, or a partnership? [x1] In a corporation, [x1b] she'd get stock. [x2] In a partnership, [x2b] she'd be a partner. [title] If they write one of those, Tara owes tax this year. If they write the other, she doesn't. In this video, we'll fill it in both ways. We'll see [same] what's the same, [debt] and who takes the debt. [fill] Then we'll do the numbers for Tara, [others] for Quinn, and for the company, [bigger] try a bigger mortgage, [avoid] and find a way around the tax.

## What is the same (same)

```screen
# Tara's land has __@ti1 gone up__
[left 36]
image land-with-old-price 1:1 w=450
[right]
table The land | Amount
- @a What it's worth | ((@a1=black $320,000))
- @b What she paid, her basis | ((@b1=black (100,000)))
- (total) @g Her gain | ((@g1 $220,000))
text @w If she trades it for part of a company, __@w1* the gain can wait__
--- @cc
# In a corporation, there's __@ti2 a test__
[left 36]
image four-of-five-blocks 1:1 w=450
[right]
big @c0 __@c0b Section 351__
list plain
- @c1 The people who put in property need __@c1b 80% of the stock__
- @c2 Cash __@c2b counts as property__
- @c3 Tara and Quinn have 100%, __@c3b* so they pass__
--- @es
# An S corporation is __@ti4 a corporation first__
[left 36]
image three-signers 1:1 w=450
[right]
list plain
- @s1 The land goes in __@s1b under the same rule__
- @s2 Then it files __@s2b Form 2553__
- @s3 Every shareholder __@s3b has to agree__
- @s4 For this year: within __@s4b* 2 months and 15 days__
--- @pp
# In a partnership, there's __@ti3 no test__
[left 36]
image handshake 1:1 w=450
[right]
big @p0 __@p0b Section 721__
list plain
- @p1 Any share is fine, __@p1b* even 1%__
- @p2 Without a mortgage, it would be __@p2b a tie__
```

Start with what's the same. [a] The land is worth [a1] $320,000 today. [b] Tara paid [b1] $100,000 for it. That's her basis, the amount that she doesn't get taxed on. [g] So [ti1] it's gone up by [g1] $220,000. If she sold it, she'd be taxed on that. [w] But when she trades it for a piece of a company, [w1] the gain can wait. [cc] In a corporation, [ti2] there's a test. [c0] It's in [c0b] Section 351. [c1] Take everybody who puts in property. Together, they need at least [c1b] 80% of the stock, right afterward. [c2] And cash [c2b] counts as property. [c3] So Tara and Quinn have all of it between them, [c3b] and they pass. [es] What if they want an S corporation? [ti4] It's a corporation first, [s1] so the land goes in [s1b] under the same rule. [s2] Then they choose, on [s2b] Form 2553, [s3] and every shareholder [s3b] has to agree. [s4] If they want it for the whole first year, they have [s4b] 2 months and 15 days from the start of that year. [pp] In a partnership, the rule is [p0] [p0b] Section 721, [ti3] and there's no test at all. [p1] She could get half of it, [p1b] or 1%. [p2] So if there weren't a mortgage, [p2b] this would be a tie.

## Whose debt is it now? (debt)

```screen
# A corporation's debt __@ti1 is its own__
[left 36]
image mortgage-comes-along 1:1 w=450
[right]
list plain
- @a1 Somebody takes over your debt? // That's __@a1b like getting cash__
- @a2 Bear Co. owes the $120,000 now
- @a3 Tara got rid of __@a3b* all of it__
--- @cg
# That's __@ti2 more than her basis__
stack max=120 The mortgage that left Tara: $120,000
- @c1 gray 100 __@c1b $100,000__ ;; Covered by her basis
- @c2 green 20 __@c2b* $20,000__ ;; Taxed
--- @pt
# A partnership's debt __@ti3 belongs to the partners__
[left 36]
image mortgaged-land-into-partnership 1:1 w=450
[right]
list plain
- @b1 If Bear Co. can't pay the bank, __@b1b the partners have to__
- @b2 Half is Quinn's: __@b2b $60,000__
- @b3 Half is still Tara's: __@b3b $60,000__
--- @pg
# So only __@ti4 half of it__ left her
stack max=120 The mortgage: $120,000
- @d1 gray 60 __@d1b $60,000__ ;; Left Tara, under her $100,000 basis
- @d2 (hatch) 60 __@d2b $60,000__ ;; Still hers
eq @d3 Her gain | @d3+0.4 = ((@d4 $0))
```

The mortgage is where they split. [a1] When somebody else takes over your debt, [a1b] it's a lot like getting cash. So ask how much debt Tara really got rid of. [ti1] A corporation's debt belongs to the corporation. [a2] Bear owes the $120,000 now, and Tara doesn't. [a3] So she got rid of [a3b] all of it. [cg] Now compare that with her basis. [c1] Her basis covers the first [c1b] $100,000. [c2] The mortgage [ti2] goes past it by [c2b] $20,000, and she's taxed on that part. [pt] In a partnership, [ti3] the debt belongs to the partners. [b1] Say that they share losses equally, and they'd [b1b] both have to pay if Bear didn't. [b2] Then half of the mortgage is Quinn's now, [b2b] $60,000. [b3] And the other half [b3b] is still Tara's. [pg] So [ti4] only half of it really left her. [d1] That's [d1b] $60,000, and it's less than her $100,000 basis. [d2] The other [d2b] $60,000 never went anywhere. [d3] So her gain is [d4] zero.

## Tara's new basis (fill)

```screen
# What's her basis __@ti1 in the business__?
table | Corporation | Partnership
- @a Her basis in the land | @a1 $100,000 | @a2 $100,000
- @b The whole mortgage | @b1 (120,000) | @b2 (120,000)
- @c Her share of Bear Co.'s debt | @c1 __@c1b=yellow 0__ | @c2 __@c2b 60,000__
- @d The gain that she's taxed on | @d1 __@d1b 20,000__ | @d2 0
- (total) @e Her basis in Bear Co. | @e1 ((@e1b* $0)) | @e2 ((@e2b* $40,000))
--- @ls
# Say that Bear Co. __@ti2 loses $50,000__ in its first year
text @g0 An owner can't deduct __@g0b more than her basis__
table @g1 Tara's half is $25,000 | S corporation | Partnership
- @g1 Her basis | @g1a $0 | @g1b $40,000
- (total) @g2 She can deduct now | @g2a ((@g2b=black $0)) | @g2c ((@g2d* $25,000))
text @g3 The bank's loan never adds to __@g3b=yellow a shareholder's__ basis
```

So now she owns part of a business. [ti1] What's her basis in it? Do the corporation first. [a] [a1] Start with the $100,000 from the land. [b] [b1] Take off the whole mortgage, $120,000. [c] Does she get some of the debt back? [c1] [c1b] No, a shareholder never does, and that's true for an S corporation, too. [d] [d1] Then add the gain that she's taxed on, [d1b] $20,000. [e] [e1] So her basis in the stock is [e1b] zero. Now the partnership. [a2] It starts at the same place, [b2] and it takes off the same mortgage. [c2] But a partner adds her share of what the company owes, and that's [c2b] $60,000. [d2] There's no gain to add. [e2] So her basis is [e2b] $40,000. [ls] Why does that matter? [ti2] Say that Bear loses $50,000 in its first year, and half of that is hers. [g0] An owner can't deduct [g0b] more than her basis. [g1] [g1a] In an S corporation, she has zero, [g2] [g2a] so she can deduct [g2b] nothing yet. [g1b] In a partnership, she has $40,000, [g2c] so she has room for [g2d] all $25,000. [g3] That's because the bank's loan is in a partner's basis, [g3b] but never in a shareholder's.

## Quinn and the company (others)

```screen
# The blank matters __@ti1 to Quinn__, too
[left 30]
image cash 1:1 w=360
[right]
table Quinn's basis | Corporation | Partnership
- @q0 The cash he put in | @q1 $200,000 | @q2 $200,000
- @s0 His half of the debt | @s1 0 | @s2 60,000
- (total) @z0 His basis | @z1 ((@z1b=black $200,000)) | @z2 ((@z2b $260,000))
--- @co
# And what is __@ti2 the company's basis__ in the land?
[left 30]
image deed 1:1 w=360
[right]
table Bear Co.'s basis | Corporation | Partnership
- @b0 Tara's old basis | @b1 $100,000 | @b2 $100,000
- @g0 The gain that she's taxed on | @g1 20,000 | @g2 0
- (total) @t0 Its basis | @t1 ((@t1b $120,000)) | @t2 ((@t2b=black $100,000))
text @w Nobody uses the $320,000, so __@w1* the gain is still in there__
```

Tara isn't the only one who should look at that blank. [q0] Quinn put in $200,000 of cash. [q1] In a corporation, [ti1] that's the basis of his stock. [s0] [s1] The debt adds nothing, [z0] [z1] so it stays at [z1b] $200,000. [q2] In a partnership, [s2] his half of the mortgage counts, too. [z2] So he has [z2b] $260,000. [co] Now look at [ti2] the company. What's its basis in the land? [b0] [b1] The corporation takes Tara's old basis, [g0] [g1] plus the gain that she was taxed on. [t0] [t1] That's [t1b] $120,000. [b2] The partnership takes her $100,000 [g2] just as it is, [t2] so it has [t2b] $100,000. [w] Neither one gets to use what the land is worth. [w1] So the rest of the gain is still in there, and it's taxed when Bear sells the land.

## A bigger mortgage (bigger)

```screen
# What if Tara owed __@ti1 $240,000__?
[left 36]
image bank 1:1 w=450
[right]
table Two facts change | Amount
- @f1 The mortgage | ((@f1b=black $240,000))
- @f3 Quinn's cash, to match | ((@f3b=black 80,000))
- (label) @f4 These stay the same
- @f4 Her basis in the land | ((@f4b=black $100,000))
- @f5 Each owner's share | __@f5b Half__
--- @sz
# She's taxed on __@ti3 what goes past her basis__
stack max=240 As a corporation, all $240,000 leaves her
- @c1 gray 100 __@c1b $100,000__ ;; Covered by her basis
- @c2 green 140 __@c2b* $140,000__ ;; Taxed
stack @p0 max=240 As a partnership, half of it leaves her
- @p3 (hatch) 120 __@p3b $120,000__ ;; Still hers
- @p1 gray 100 __@p1b $100,000__ ;; Covered by her basis
- @p2 green 20 __@p2b* $20,000__ ;; Taxed
--- @dr
# In a corporation, the tax __@ti2 starts sooner__
chart h=520 x=0..300 y=0..200000:100000 $ xt="0 No mortgage, 100 Her basis, 200 Twice her basis" right=330
- @l1 line gray 0,0 100,0 300,200000 ;; Corporation
- @l2 line green 0,0 200,0 300,50000 ;; Partnership
text @l3a In a partnership, it starts at __@l3c twice her basis__ here. // Then __@l3b half of each dollar__ counts, so there's __@l4* more room__
```

Now make the mortgage bigger. [f1] Say that Tara owes [ti1] [f1b] $240,000 on that land. After that, she's only putting in $80,000, [f3] so Quinn puts in [f3b] $80,000 to match. [f4] Her basis in the land is still [f4b] $100,000, [f5] and they still share everything [f5b] equally. [sz] What's she taxed on? Do the corporation first. All $240,000 leaves her. [c1] Her basis covers [c1b] $100,000, [c2] [ti3] and she's taxed on the other [c2b] $140,000. [p0] Now the partnership. [p3] Half of the mortgage is still hers, [p3b] $120,000. So the other $120,000 left her. [p1] Her basis covers [p1b] $100,000, [p2] and she's taxed on only [p2b] $20,000. [dr] You can draw this for a mortgage of any size. The higher the line, the more she's taxed on. [l1] In a corporation, the gain starts when the mortgage [ti2] goes over her basis, and after that, every dollar counts. [l2] In this partnership, [l3a] it starts at [l3c] twice her basis, because half of the debt stays with her. And after that, [l3b] only half of each dollar counts. So a partnership isn't always free, but it usually has [l4] a lot more room.

## A way around the tax (avoid)

```screen
# Could Tara __@ti1 avoid the $20,000 gain__?
[left 36]
image offer 1:1 w=450
[right]
table She adds $20,000 of her own cash | Amount
- @a1 The land's basis | $100,000
- @a2 The cash, at its full value | ((@a2b 20,000))
- (total) @a3 The basis of all she puts in | ((@a3b $120,000))
- @a4 The mortgage | ((@a4b=black (120,000)))
text @a5 Nothing is over, so __@a5b* there's no gain__
--- @wy
# But __@ti2 why__ did she borrow?
cards h=300
- @w1 ![builder] For the land or the business ;; Compare it __@w1b with her basis__
- @w2 ![boat] For a boat of her own, // just before the trade ;; __@w2b=yellow All $120,000__ counts as cash
```

Go back to the first mortgage. If they want a corporation, [ti1] could she avoid that $20,000 gain? She could. [a1] The test adds up the basis of everything that she puts in. [a2] So say that she also puts in [a2b] $20,000 of her own cash. [a3] Now the total is [a3b] $120,000. [a4] The mortgage is [a4b] $120,000, [a5] so nothing goes over, [a5b] and there's no gain. Or she could pay the mortgage down by $20,000 first. [wy] There's one trap, and it's about [ti2] why she borrowed. [w1] If the loan was for the land, or for the business, [w1b] you compare it with her basis, like we did. [w2] But say that she took it out just before the trade, to buy a boat for herself. Then [w2b] the whole $120,000 counts as cash to her, and she's taxed on all of it.

## Three more changes (facts)

```screen
# What if Tara joins __@ti1 a year later__?
[left 36]
image new-investor-alone 1:1 w=450
[right]
list plain
- @a1 She's the only one putting in property
- @a2 She gets __@a2b=yellow 50%__, and that isn't 80%
- @a3 Corporation: taxed on __@a3b=yellow all $220,000__
- @a4 Partnership: __@a4b* no gain__
--- @mo
# And what if she gets __@ti2 more than a share__?
table | Corporation | Partnership
- @b Some cash, too | @b1 __@b1c Taxed__, up to her gain | @b2 May be __@b2c=yellow a sale in disguise__
- @c A share for her work | @c1 __@c1c Income__ | @c2 __@c2c Income__
- @d A share of future profits only | | @d2 Usually __@d2c* no tax__
```

Let's change three more facts, one at a time. Say that Bear's already running, and Tara brings in her land [ti1] a year later. [a1] Now she's the only one who's putting in property, [a2] and she only gets [a2b] 50% of the stock. [a3] In a corporation, that fails the test, so she's taxed on [a3b] the whole $220,000. [a4] In a partnership, it doesn't matter when she joins, [a4b] so there's still no gain. [mo] Next, [b] what if she gets [ti2] some cash with her share? [b1] In a corporation, it's called boot, [b1c] and it's taxed, up to her gain. [b2] In a partnership, cash soon after the land goes in [b2c] may be a sale in disguise. [c] And what if she gets her share for work, and not for property? [c1] Then it's [c1c] income to her, at what it's worth, [c2] and that's [c2c] true in a partnership, too. [d] There's one exception. [d2] A share of only future profits, called a profits interest, [d2c] usually isn't taxed when she gets it.

## The whole thing (recap)

```screen
# Before you __@ti1 fill in the blank__
table | Corporation, C or S | Partnership
- @r1 The control test | @r1a __@r1b 80%__, right afterward | @r1c __@r1d None__
- @r2 The mortgage | @r2a __@r2b All of it__ leaves her | @r2c __@r2d Her share stays__
- @r3 Bank debt in her basis | @r3a __@r3b Never__ | @r3c __@r3d Her share__
- @r4 The company's basis | @r4a Hers, __@r4b plus her gain__ | @r4c __@r4d The same as hers__
```

So here's what to check before you [ti1] fill in the blank. [r1] [r1a] A corporation has a control test, [r1b] 80%, [r1c] and a partnership [r1d] doesn't. [r2] [r2a] In a corporation, [r2b] the whole mortgage leaves her, [r2c] and in a partnership, [r2d] her share stays with her. Either way, she's taxed when what left is more than her basis. [r3] [r3a] After that, the bank's loans [r3b] never add to a shareholder's basis, [r3c] but a partner [r3d] gets her share. [r4] And the company takes her old basis, [r4a] but a corporation [r4b] adds her gain. [r4c] [r4d] A partnership doesn't.

## Where to go next (outro)

[links] So when there's a big mortgage on the land, ask what the company is before you sign the deed. [next] In the next video, an owner closes her company and takes everything home. We'll do it three times, as a C corporation, an S corporation, and a partnership. [date] One video at a time.
