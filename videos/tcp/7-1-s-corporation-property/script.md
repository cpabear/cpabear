---
number: 7.1
title: Property into and out of // an S corporation
subtitle: Why the way out is taxed, and the way in is not
bear: high-five
---

## Two trips (hook)

```screen
# Which of these two trips is taxed?
svg h=430
<g data-at="go" data-fx="fade"><icon name="user" x="60" y="190" size="72" /><text x="60" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Cole</text></g>
<building x="610" y="20" width="460" height="300" /><g data-at="go" data-fx="fade"><icon name="armchair" x="725" y="220" size="72" /><icon name="armchair" x="840" y="220" size="72" /><icon name="armchair" x="955" y="220" size="72" /></g><text x="840" y="396" text-anchor="middle" font-weight="500">Cub Corp.</text>
<road y="226" from="140" to="570" around="355" data-at="in" />
<g data-at="in+0.4" data-fx="left"><icon name="trees" x="355" y="190" size="72" /></g><g data-at="in+0.4"><text x="355" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Land, worth $150,000</text></g>
<road y="226" from="1110" to="1540" around="1325" data-at="out" />
<g data-at="out+0.4" data-fx="left"><icon name="forklift" x="1325" y="190" size="72" /></g><g data-at="out+0.4"><text x="1325" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Forklift, worth $50,000</text></g>
<g data-at="out" data-fx="fade"><icon name="house" x="1620" y="190" size="72" /><text x="1620" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">His farm</text></g>
text @q Nobody paid anybody anything
```

[go] Cole owns all of Cub Corp., and it builds furniture. It's an S corporation, and it always has been. This year, two things change hands. [in] Cole signs over a piece of land, so that Cub can build on it. [out] And Cub gives him one of its forklifts, for his farm. [q] There's no sale, and there's no cash. But one of these two trips puts $35,000 of income on Cole's tax return, and the other one doesn't put anything there. [title] In this video, we'll find out which one, and we'll follow his stock basis through the whole year.

## The land goes in (land)

```screen
# The land goes in at Cole's basis
[left 66]
stack max=150 The land, worth $150,000
- @b0 green 90 $90,000 ;; Cole's basis
- @g (hatch) 60 $60,000 ;; Gain
text @ctl Cole owns 100% of Cub, so there is ==@ctl+3 no gain yet==
[right]
image scorp-basis-waterfall 1:1 w=370
--- @mort
# The mortgage comes off his basis
[left 68]
table The land goes in | Amount
- @b1 Cole's basis in the land | $90,000
- @b2 Mortgage that Cub takes over | (50,000)
- (total) @b3 Added to his stock basis | $40,000
note @part No share of the debt comes back ;; A partner would add one, and a shareholder does not
[right]
image basis-two-way-tanks 1:1 w=360
```

In REG, we followed an owner's stock basis while cash went in and came out. This time, it's property. Start with the land. It's worth $150,000, [b0] and Cole's basis in it is $90,000. [g] So there's $60,000 of gain in there. Does he report it? For the way in, an S corporation follows the same rule as a C corporation, {Section 351|Section three fifty-one}. [ctl] Cole owns 100% of the company, so he's over the 80% test, and there's no gain yet. [mort] [b1] His basis in the land just moves over to his stock. But this land has a mortgage of $50,000, [b2] and Cub takes it over. That's like handing him $50,000 in cash, so you subtract it. [b3] His stock basis goes up by $40,000. [part] Now, if you're thinking about partnerships, be careful. A partner would get back a share of that mortgage. Cole doesn't. An S corporation's debt to a bank is never part of his stock basis.

## A mortgage that is too big (big)

```screen
# A mortgage above his basis makes a gain
table | Mortgage of $50,000 | Mortgage of $110,000
- @r1 Cole's basis in the land | $90,000 | $90,000
- @r2 Mortgage that Cub takes over | (50,000) | @r2b (110,000)
- @r3 Gain that he reports | 0 | ==@r3b 20,000==
- (total) @r4 Added to his stock basis | $40,000 | @r4b $0
- @r5 Cub's basis in the land | $90,000 | @r5b $110,000
small @no The land's value is not in this table
```

So is the way in always free? Let's make the mortgage bigger. [r1] Cole's basis is still $90,000. [r2] [r2b] But this time, he owes $110,000 on the land, and Cub takes over all of it. Basis can't go below zero. So what happens to the extra $20,000? [r3] [r3b] It's a gain, and he's taxed on it now. [r4] [r4b] Then add that gain back, and it brings him up to exactly zero. [r5] And what about Cub? It takes the land at Cole's basis, $90,000, plus any gain that he reports. [r5b] So in the second column, that's $110,000. [no] And notice what we never used. A question will give you the land's value, and you don't need it here. From now on, we'll go back to the smaller mortgage, and no gain.

## The forklift comes out (out)

```screen
# The company acts as if it sold the forklift
[left 68]
table Cub's forklift | Amount
- @v Worth today | $50,000
- @c Cub's basis, after depreciation | (15,000)
- (total) @g Gain, passed through to Cole | ==@g+0.8 $35,000==
text @once Taxed once, on Cole's own return
[right]
image partnership-basis-stepup 1:1 w=360
--- @roll
# The gain goes in before the forklift comes out
[left 68]
bridge h=450 $
- @p0 (start) Before | 80000
- @p1 Gain passed through | +35000
- @p2 Forklift, at its value | -50000
- @p3 (total) After | 65000
text @fmv Cole's basis in the forklift: **$50,000**
[right]
image mailbox 1:1 w=370
```

Now the forklift. Going out is different. When a corporation hands over something that's gone up in value, the tax law acts as if it sold it, at today's price. [v] So Cub sold a forklift for $50,000. [c] After years of depreciation, its basis was $15,000. [g] That's the $35,000 of gain. If Cub were a C corporation, it would pay the tax on that, and then Cole could have a dividend, too. [once] But it's an S corporation, so the gain passes through to him, and he's taxed on it once. It's ordinary income here, because it comes from depreciation. [roll] Then you go to his stock basis, and the order matters. [p0] He had $40,000 to start the year, and the land added $40,000. So he's at $80,000. [p1] First, the gain goes in. He's paying tax on it, so it counts, like any other income. [p2] Then the forklift comes out, and you use what it's worth. [p3] That leaves $65,000. [fmv] And his basis in the forklift is $50,000. The gain's been taxed, so he starts fresh.

## The van that lost value (van)

```screen
# If a gain counts, does a loss?
[left 44]
image one-van 1:1 w=430
[right]
table Cub's van | Amount
- @w1 Worth today | $10,000
- @w2 Cub's basis | (30,000)
- (total) @w3 Lost value | ($20,000)
--- @l2a
# A loss disappears on the way out
table The $10,000 van | Cub gives it to Cole | Cub sells it, and pays him
- @l1 Cole gets | The van | @l1b $10,000 of cash
- @l2a Loss passed through | $0 | @l2b $20,000
- @l3 His stock basis, from $65,000 | $55,000 | @l3b $35,000
- @l4 His basis in the van | $10,000 | None
text @sell Sell it first, and ==@sell+1 the loss is his to use==
```

Later that year, Cole asks for a delivery van, too. This one has gone down. [w1] It's worth $10,000, [w2] and Cub's basis is $30,000. [w3] Handing over the forklift made a gain. So does handing over the van make a loss? [pause 1.5] [l2a] It doesn't. The gain counts, and the loss doesn't. [l1] Cole gets the van. [l3] His stock basis still goes down by its value, $10,000. [l4] And his basis in the van is only $10,000. So the other $20,000 is gone. Cub can't use it, and neither can he. What should they have done? [l1b] Cub could sell the van to somebody else for $10,000, and pay Cole the cash. [l2b] Now the $20,000 loss passes through to him. [l3b] His basis ends up lower, because he used it. [sell] So when property has lost value, sell it first.

## The whole year (year)

```screen
# One schedule for the year
[left 68]
table Cole's stock basis | Amount
- @y1 January 1 | $40,000
- @y2 Land, less the mortgage | 40,000
- @y3 Gain on the forklift | 35,000
- @y4 Forklift, at its value | (50,000)
- @y5 Van, at its value | (10,000)
- (total) @y6 December 31 | $55,000
[right]
image shareholders 1:1 w=360
```

Here's the year on one schedule, if Cole takes both the forklift and the van. [y1] He starts at $40,000. Everything that adds goes first. [y2] That's the land, at his basis less the mortgage, [y3] and the gain on the forklift. Then the property comes out. [y4] The forklift is at its value, [y5] and so is the van. [y6] He ends at $55,000. So keep two words apart. Things go in at basis, and they come out at value.

## Somebody else's gain (share)

```screen
# What if Cole had not been alone?
[left 70]
table What each one put in | Worth | Basis
- @a Cole: land, less the mortgage | $100,000 | $40,000
- @f Faye: cash | $100,000 | $100,000
[right]
image desk 1:1 w=340
--- @sold
# An S corporation splits every gain by shares
[left 66]
stack max=60 Cub sells the land: a $60,000 gain
- @c gray 30 $30,000 ;; Cole's share
- @fs green 30 $30,000 ;; Faye's share
note @fix The owners have to fix this themselves ;; Cole takes fewer shares, or sells the land to Cub instead
[right]
image farmland 1:1 w=370
```

One more thing about that land. Say that Cole hadn't been alone. [a] He put in the land, worth $100,000 after the mortgage, [f] and on the same day, his friend Faye put in $100,000 of cash. They each got half of the stock. That looks fair. [sold] Later, Cub sells the land for $150,000, and it has a $60,000 gain. All of that growth happened while Cole owned it. But an S corporation splits everything by shares. [c] So half goes to Cole, [fs] and half goes to Faye, who's taxed on $30,000 that she never made. A partnership has a rule to stop that, and we'll get to it in unit 10. [fix] Here, the owners have to fix it themselves, when they set up the deal.

## The whole thing (recap)

```screen
# In at basis, and out at value
[left 66]
recap
- @r1 Property goes in | @r1b No gain, with 80% control
- @r2 It has a mortgage | @r2b Subtract it. Below zero is a gain
- @r3 It comes out, worth more | @r3b The gain goes into basis first
- @r4 Then basis drops | @r4b By the property's value
- @r5 It comes out, worth less | @r5b No loss for anybody
[right]
image section-351-control 1:1 w=360
```

So here's how it goes. [r1] Property goes in [r1b] with no gain, if the owners who put it in have 80% control. [r2] Subtract a mortgage, [r2b] and if that would take you below zero, the extra is a gain. [r3] When something comes out that's worth more than its basis, [r3b] the gain passes through, and it goes into stock basis first. [r4] Then take off [r4b] what the property is worth. [r5] And if it's worth less, [r5b] nobody gets the loss, so sell it instead.

## One from the book (question)

Now one from the book. This time it's Polar, and two things come out on the same day. One has gone up, and one has gone down. Watch how you treat each of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One gain counts, and one loss does not
[left 54]
table Jordan's stock basis | Amount
- @a1 Before | $100,000
- @a2 Gain on the land | 60,000
- @a3 Loss on the equipment | 0
- @a4 Value of the land | (90,000)
- @a5 Value of the equipment | (20,000)
- (total) @a6 After | $50,000
[right]
answers
- @x0 $0 ;; Leaves out the gain
- @x2 $20,000 ;; Takes off the loss
- @ok $50,000
- @x8 $80,000 ;; Uses basis, not value
```

[a1] Jordan starts at $100,000. [a2] The land is worth $90,000, with a basis of 30,000. So there's a $60,000 gain, and it goes in first. [a3] The equipment lost $30,000, and that counts for nothing. [a4] Then take off what they're worth. $90,000 for the land, [a5] and $20,000 for the equipment. [a6] That's $50,000. [ok] Now the wrong answers. [x0] Zero forgets the gain on the land. Then $110,000 comes out of $100,000, and nothing's left. [x2] $20,000 lets the loss through. [x8] And $80,000 takes the property out at Polar's basis. That's how a partnership does it.

## Where to go next (outro)

So the land went in for free, and the forklift is what cost Cole. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that works through a shareholder's basis for a whole year. [next] In the next video, somebody sells their stock in the middle of the year, and the income hasn't stopped coming in. So who pays tax on it? [date] See you there.
