---
number: 11.3
title: Fair value hedge: // a fixed-rate note and a swap
subtitle: The debt that goes down without a payment
bear: scale
voice: Boyd
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## A smaller debt, and no payment (hook)

```screen
# A fair value hedge protects __@h0* a value__
[left 40]
image bond 1:1 w=480
[right]
list plain
- @h1 This note pays __@h1b a fixed rate__
- @h2 But what it is worth __@h2b still moves__
- @h3 __@h3b* A swap__ can move the other way
--- @odd
# Bear Co. paid back nothing, and __@d0=yellow owes less__
[left 40]
image banker 1:1 w=470
[right]
table Bear Co.'s note payable | Amount
- @a Borrowed, January 1, Year 1 | ((@a1=black $1,000,000))
- @b Paid back so far | $0
- @c On the balance sheet | ((@c1 $982,000))
```

A fair value hedge protects [h0] the value of something that you own, or something that you owe. [h1] Take a note that pays [h1b] a fixed rate. The payments never change, [h2] but what the note is worth [h2b] still moves with the market. [h3] So a company can add [h3b] a swap, which moves the other way. And that does something strange to the balance sheet. [odd] Look at Bear Co. [a] On January 1, it borrows [a1] $1,000,000, and it has three years to pay that back. [b] By December 31, it hasn't paid back a dollar. Nobody has forgiven anything, either. [c] But the balance sheet says that it owes [c1] $982,000. So [d0] $18,000 of debt went away. How? [title] In this video, we'll see [exposed] why the value of Bear's note moves, and [swap] what the swap does about it. Then we'll go through [up entries] the entries, and you'll find the $18,000. We'll check [year2] what the debt costs, turn the story around and let [down] rates fall, and see [ends] what happens if Bear ends the swap. And at the end, [own] we'll do a hedge of bonds that a company owns.

## The payments stand still, the value moves (exposed)

```screen
# The interest __@ti1 never changes__
[left 40]
image note-swap 1:1 w=480
[right]
table Bear Co.'s note | Terms
- @n1 Borrowed | $1,000,000
- @n2 Rate | __@n2b Fixed, at 5%__
- @n3 Interest, each December 31 | ((@n3b $50,000))
- @n4 Comes due | End of Year 3
[full]
text @n5 The payments are safe, but the value __@n5b=yellow is not__
--- @val
# When rates go up, the old note __@ti2 is worth less__
chart h=560 x=4..6 y=960000..1040000:20000 $ xt="4 Market rate 4%, 5 5%, 6 6%" right=330
- @line line green 4,1018861 4.5,1009363 5,1000000 5.5,990768 6,981666
- @at5 (hl@at5+0.3) dot dark 5,1000000 at=5.04,1006500 ;; $1,000,000
- @up (hl@up2) dot dark 6,981666 at=6.05,982500 ;; About $982,000
- @dn (hl@dn2) dot dark 4,1018861 at=4.05,1026000 ;; About $1,019,000
--- @wor
# Bear Co. is worried about __@ti3=yellow falling rates__
buckets h=210
- @w1 ![floating-rate-buoy] Everybody else
  - @w2 Would pay __@w2b 4%__
- @w3 ![pinned-loan] Bear Co.
  - @w4 Would still pay __@w4b=yellow 5%__
text @w5 It wants a rate that __@w5b* moves, too__
```

Here's the note. [n1] Bear borrowed $1,000,000, [n2] at [n2b] a fixed 5%. [n3] So it pays [n3b] $50,000 of interest each year, and [ti1] that never changes. [n4] The note comes due at the end of Year 3. [n5] The payments are safe. What [n5b] isn't safe is what the note is worth. [val] Think about somebody who could take over this debt a year from now. [line] [at5] If the market rate is still 5%, a note that pays 5% is worth exactly $1,000,000. [up] But if the market goes to 6%, this note pays too little. So with two years to go, [ti2] it's worth less, [up2] about $982,000. [dn] And if the market falls to 4%, it's worth more, [dn2] about $1,019,000. [wor] That's what [ti3] worries Bear. [w1] If rates fall, everybody else [w2] pays [w2b] 4%, [w3] [w4] and Bear is stuck [w4b] at 5%. [w5] And it can't just tear up the note. So it looks for a way to turn a fixed rate into [w5b] one that moves, too.

## The two 5%s cancel (swap)

```screen
# The swap turns a fixed rate into __@ti1 one that moves__
svg h=480 w=1680
<g data-at="n"><icon name="hand-coins" x="110" y="150" size="96" /><text x="110" y="312" text-anchor="middle" font-weight="500">Lenders</text></g>
<g><icon name="building-2" x="840" y="150" size="96" /><text x="840" y="312" text-anchor="middle" font-weight="500">Bear Co.</text></g>
<g data-at="s"><icon name="landmark" x="1570" y="150" size="96" /><text x="1570" y="312" text-anchor="middle" font-weight="500">Swap bank</text></g>
<g data-at="n+0.4" data-fx="fade"><text x="475" y="152" text-anchor="middle" hl="n1">Pays 5%</text></g><road y="198" from="700" to="250" data-at="n+0.4" />
<g data-at="r" data-fx="fade"><text x="1205" y="72" text-anchor="middle" hl="r1">Receives 5%</text></g><road y="118" from="1430" to="980" data-at="r" />
<g data-at="p" data-fx="fade"><text x="1205" y="312" text-anchor="middle" font-weight="500" hl="p1">Pays SOFR</text></g><road y="244" from="980" to="1430" class="green" data-at="p" />
small @sof SOFR is __@sof1 the secured overnight financing rate__
text @net 5% out and 5% in, so what is left is __@net1* SOFR__
--- @day
# On the first day, the swap is __@ti2 worth nothing__
[left 38]
image signing 1:1 w=480
[right]
list plain
- @y1 On January 1, SOFR is __@y1b 5%__
- @y2 So __@y2b neither side is ahead__
- @y3 There is __@y3b no entry__ for the swap
- @y4 Bear Co. writes __@y4b* its memo__ on the same day
--- @dir
# You owe __@v1b a fixed rate__, so you __@v2b* receive fixed__
[left 38]
image swap-partners 1:1 w=490
[right]
list plain
- @v1 Out, to the lenders: fixed
- @v2 In, from the swap: fixed
- @v3 Out, to the swap: __@v3b variable__
```

So Bear signs a swap with a bank, on the same $1,000,000, for the same three years. [n] Bear pays its lenders [n1] 5%, as before. [s] On the swap, [r] the bank pays Bear [r1] a fixed 5%, [p] and Bear pays the bank [p1] {SOFR|so-fer}. [sof] That's [sof1] a market interest rate, and it moves. [net] The two 5%s cancel, and what's left is [net1] {SOFR|so-fer}. So [ti1] the fixed rate has become one that moves. [day] [y1] On January 1, {SOFR|so-fer} is at [y1b] 5%, too. [y2] [y2b] Neither side is ahead, so the swap [ti2] is worth nothing, [y3] and there's [y3b] no entry for it. [y4] Bear writes [y4b] its memo on the same day, and it calls this a fair value hedge. [dir] And remember which way this swap goes, because questions test it. [v1] You have [v1b] a fixed rate to pay. [v2] So in the swap, you [v2b] receive a fixed rate, [v3] and you pay [v3b] a variable one.

## Rates go up (up)

```screen
# Year 1 is __@ti0 quiet__
journal December 31, Year 1
- @z1 Dr __@z1b Interest expense__ | 50,000
- @z2 Cr __@z2b Cash__ | 50,000
text @z3 On the swap, 5% in and 5% out __@z3b come to nothing__
--- @six
# Then SOFR __@ti1 goes to 6%__
table The swap, for Years 2 and 3 | Each year
- @q1 Bear Co. pays 6% | $60,000
- @q2 Bear Co. receives 5% | 50,000
- (total) @q3 It pays more, each year | ((@q3b $10,000))
text @q4 Two of those are worth __@q4b* about $18,000 today__, at 6%
--- @opp
# The swap loses what __@ti2 the note gains__
svg h=580
<path d="M200 292H1480" stroke="var(--text)" stroke-width="3" />
<g data-at="sw" data-fx="fade"><rect x="380" y="294" width="280" height="190" fill="var(--track)" /><rect x="380" y="479" width="280" height="5" fill="var(--quiet)" /></g>
<g data-at="nt" data-fx="fade"><rect x="1000" y="100" width="280" height="190" fill="var(--tint)" /><rect x="1000" y="100" width="280" height="5" fill="var(--green)" /></g>
<g data-at="sw"><text x="520" y="254" text-anchor="middle" font-weight="500">The swap</text><text x="700" y="382" font-weight="500" hl="sw1">$18,000 loss</text><text x="700" y="432" class="ax">Bear Co. will pay more</text></g>
<g data-at="nt"><text x="1140" y="354" text-anchor="middle" font-weight="500">The note</text><text x="960" y="182" text-anchor="end" font-weight="500" hl="nt1">$18,000 gain</text><text x="960" y="232" text-anchor="end" class="ax">Bear Co. owes less</text></g>
text @net Together, they change earnings by __@net1* $0__
```

[ti0] Year 1 is quiet. Bear pays its interest. [z1] Debit [z1b] interest expense for $50,000, [z2] and credit [z2b] cash. [z3] On the swap, 5% in and 5% out [z3b] come to nothing. [six] But on December 31, {SOFR|so-fer} [ti1] resets to 6%. So what's the swap worth now? [q1] For each of the next two years, Bear will pay the bank 6%, or $60,000, [q2] and it'll get 5%, or $50,000. [q3] That's [q3b] $10,000 a year in the wrong direction. [q4] And two of those payments are worth [q4b] about $18,000 today. [opp] [sw] So the swap is a liability now, and Bear has [sw1] a loss of $18,000. But look at [ti2] the other side. The market is at 6%, and Bear has a note at 5%. That's a good note to owe. [nt] It's worth $18,000 less, and when you owe less, [nt1] that's a gain. [net] The same news did both, so [net1] they cancel.

## Two entries (entries)

```screen
# First, the entry for __@ti1 the swap__
journal December 31, Year 1
- @d1 Dr __@d1b Loss on swap__ | 18,000
- @c1 Cr __@c1b Swap liability__ | 18,000
--- @nte
# Then, the entry for __@ti4 the note__
journal December 31, Year 1
- @d2 Dr __@d2b Note payable__ | 18,000
- @c2 Cr __@c2b Gain on note__ | 18,000
text @hl $1,000,000 less $18,000 is a note of __@hl1* $982,000__
--- @line
# Both go __@ti2 on the same line__
table Interest expense, Year 1 | Amount
- @l1 Interest on the note | $50,000
- @l2 Loss on the swap | ((@l2b=black 18,000))
- @l3 Gain on the note | ((@l3b=black (18,000)))
- (total) @l4 Interest expense | ((@l4b $50,000))
--- @wo
# Without the hedge, __@ti3 the note stays put__
table At December 31, Year 1 | Without the hedge | With the hedge
- @o1 The note | @o1a __@o1b $1,000,000__ | @o1c __@o1d* $982,000__
- @o2 In earnings | @o2a __@o2b=yellow $18,000 loss__ | @o2c __@o2d* $0__
text @o3 The debt's carrying amount was adjusted? // That is __@o3b* a fair value hedge__
```

So there are two entries on December 31. First, [ti1] the swap. [d1] Debit [d1b] a loss for $18,000, [c1] and credit [c1b] the swap, which is a liability now. [nte] Then, [ti4] the note. [d2] Debit [d2b] the note payable for $18,000, [c2] and credit [c2b] a gain. [hl] And there's our answer. Bear didn't pay that $18,000. It marked the note down to [hl1] $982,000, to match what the swap did. [line] Now, where do they go on the income statement? [ti2] They go on the same line as the note's own interest. [l1] The interest is $50,000. [l2] Add [l2b] the loss on the swap, [l3] take away [l3b] the gain on the note, [l4] and interest expense is still [l4b] $50,000. [wo] What if Bear hadn't written the memo? [o1] [ti3] Then nobody would touch the note. [o1a] It would stay at [o1b] $1,000,000, [o1c] and not [o1d] $982,000. [o2] And only the swap would hit earnings, [o2a] with [o2b] a loss of $18,000, [o2c] instead of [o2d] nothing. [o3] So when a question says that the carrying amount of the debt was adjusted, it's [o3b] a fair value hedge.

## What Bear pays in Year 2 (year2)

```screen
# In Year 2, the debt __@ti1* costs 6%__
stack max=60000 Interest cost for Year 2: $60,000
- @i gray 50000 __@i1 $50,000__ ;; To the lenders, at 5%
- @s green 10000 __@s1 $10,000__ ;; To the bank
text @six $60,000 ÷ $1,000,000 = __@six1* 6%__, the same as SOFR
--- @buy
# Bear Co. bought __@ti2* a rate that moves__
[left 38]
image floating-rate-buoy 1:1 w=480
[right]
list plain
- @u1 A hedge is __@u1b=yellow not a bet__ on lower rates
- @u2 Rates up: the debt __@u2b costs more__
- @u3 Rates down: the debt __@u3b costs less__
```

Now let's see if the hedge did what Bear wanted. In Year 2, [i] it pays its lenders [i1] $50,000. [s] And it pays the bank the difference between 6% and 5%, which is another [s1] $10,000. [six] That's $60,000 on $1,000,000, or [six1] 6%. [ti1] And that's just what {SOFR|so-fer} is. [buy] Maybe that doesn't look like a win, with rates going up. [u1] But a hedge [u1b] isn't a bet that rates will fall. Bear bought [ti2] a rate that moves with the market. [u2] If the market goes up, [u2b] the debt costs more. [u3] If it goes down, [u3b] the debt costs less.

## The same note, when rates fall (down)

```screen
# What if SOFR had __@ti1 gone down to 4%__?
table The swap, for Years 2 and 3 | Each year
- @g1 Bear Co. receives 5% | $50,000
- @g2 Bear Co. pays 4% | 40,000
- (total) @g3 It is ahead, each year | ((@g3b $10,000))
text @e0 Two of those are worth __@e0b* about $19,000 today__, at 4%
--- @two
# Now the swap is __@ti3 an asset__
journal December 31, Year 1
- @e1 Dr __@e1b Swap asset__ | 19,000
- @e2 Cr __@e2b Gain on swap__ | 19,000
- @e3 Dr __@e3b Loss on note__ | 19,000
- @e4 Cr __@e4b Note payable__ | 19,000
text @e5 The note goes up, to __@e5b* $1,019,000__
--- @both
# Everything __@ti2 turns around__
table December 31, Year 1 | SOFR at 6% | SOFR at 4%
- @a The swap | Liability, $18,000 | @a2 __@a3 Asset, $19,000__
- @b The note | $982,000 | @b2 __@b3 $1,019,000__
- @c Effect on earnings | $0 | @c2 __@c3 $0__
- @d Cost of Year 2 | $60,000 | @d2 __@d3* $40,000__
text @d4 $50,000 to the lenders, less __@d5 $10,000 from the bank__
```

Now turn it around. It's the same note and the same swap, but on December 31, {SOFR|so-fer} [ti1] goes down to 4%. [g1] Then the bank pays Bear 5%, [g2] and gets only 4%. [g3] So Bear is [g3b] $10,000 ahead in each of the next two years, [e0] and today, that's worth [e0b] about $19,000. [two] [e1] Debit the swap. It's [e1b] [ti3] an asset now. [e2] And credit [e2b] a gain. What about the note? Everybody else can borrow at 4%, so a note at 5% is a bad one to owe. [e3] Debit [e3b] a loss, [e4] and credit [e4b] the note payable. [e5] It goes up, [e5b] to $1,019,000. [both] Put the two stories together. [a] [a2] The swap turns from a liability [a3] into an asset. [b] [b2] The note goes up [b3] instead of down. [c] [c2] And the two [c3] still cancel. [d] And in Year 2, the debt costs [d2] [d3] $40,000, or 4%. [d4] That's the $50,000 for the lenders, less [d5] $10,000 from the bank. [ti2] It follows the market both ways.

## If Bear ends the swap (ends)

```screen
# The swap ends, and __@ti1 the note stays at $982,000__
[left 38]
image torn-contract 1:1 w=480
[right]
list plain
- @s0 SOFR is 6%, and Bear Co. __@s0b ends the swap__
- @s1 It pays the bank __@s1b $18,000__
- @s2 You __@s2b stop adjusting__ the note
- @s3 It does __@s3b=yellow not go back__ to $1,000,000 that day
- @s4 And the $18,000 is __@s4b=yellow not a loss__ that day
--- @am
# The $18,000 becomes __@ti2* interest expense__
chart h=560 x=1..3 y=970000..1005000:10000 $ xt="1 End of Year 1, 2 Year 2, 3 Year 3" right=280
- @go line green 1,982000 3,1000000
- @s (hl@sa) dot dark 1,982000 at=1.06,976000 ;; $982,000
- @m (hl@ma) dot dark 2,991000 at=2.06,986000 ;; $991,000
- @e (hl@ea) dot dark 3,1000000 at=3.05,1000500 ;; $1,000,000
text @ie Split evenly, that is __@ie1 $9,000 a year__
```

One more question, and the exam likes it. Go back to the first story, [s0] where rates went up. Suppose that Bear [s0b] ends the swap on December 31, Year 1. [s1] It pays the bank [s1b] $18,000, and the hedge is over. What happens to the note? [ti1] It's sitting at $982,000. [s2] You [s2b] stop adjusting it. [s3] But you don't [s3b] put it back to $1,000,000, [s4] and you don't [s4b] take the $18,000 to earnings that day. [am] Bear still has to pay $1,000,000 at the end. So the $18,000 works like any other discount. [s] It starts [sa] at $982,000, [go] and it climbs over the two years that are left, [ti2] through interest expense. [ie] Split evenly, that's [ie1] $9,000 a year. [m] So it's [ma] $991,000 after Year 2, [e] and by the day that the note is due, it's back to [ea] $1,000,000.

## When you own the bonds (own)

```screen
# Now Polar Inc. __@ti1 owns bonds__ at a fixed rate
[left 38]
image bond-sale 1:1 w=480
[right]
list plain
- @p1 They are __@p1b available for sale__
- @p2 So changes in value normally __@p2b go to OCI__
- @p3 Rates go up, and the bonds __@p3b=yellow lose value__
- @p4 The swap: pay fixed, __@p4b* receive variable__
--- @sp
# The bonds lose $130,000, __@ti2 for two reasons__
stack max=130000 Polar Inc.'s bonds, in Year 1
- @r1 green 100000 __@r1b $100,000__ ;; __@r1d Market rates went up__ // __@r1c* To earnings__
- @r2 gray 30000 __@r2b $30,000__ ;; __@r2d The issuer looks riskier__ // __@r2c* To OCI__
--- @net
# In earnings, the two __@ti3* almost cancel__
table Polar Inc.'s earnings, Year 1 | Amount
- @r3 Gain on the swap | ((@r3b $98,000))
- @r4 Loss on the bonds, from market rates | ((@r4b=black (100,000)))
- (total) @r5 What is left | ((@r5b ($2,000)))
text @r6 The $30,000 __@r6b waits in OCI__
```

Last, turn the whole thing over. Polar Inc. doesn't owe a note. [ti1] It owns bonds, at a fixed rate. [p1] They're [p1b] available for sale, [p2] so changes in their value normally [p2b] go to other comprehensive income, or OCI. [p3] If rates go up, the bonds [p3b] lose value. [p4] So Polar's swap goes the other way. It pays fixed, and it [p4b] receives variable. [sp] In Year 1, the bonds lose $130,000, [ti2] for two reasons. [r1] [r1b] $100,000 is because [r1d] market rates went up. That's the risk that Polar hedged, so that part goes [r1c] to earnings. [r2] The other [r2b] $30,000 is because [r2d] the company that issued the bonds looks riskier. Polar didn't hedge that, so it follows the normal rule, [r2c] and goes to OCI. [net] Now look at earnings. [r3] The swap gained [r3b] $98,000. [r4] The bonds lost [r4b] $100,000 from market rates. [r5] So [ti3] the two almost cancel, and only [r5b] $2,000 of loss is left. [r6] The $30,000 isn't there at all. It's [r6b] in OCI.

## A fair value hedge in five lines (recap)

```screen
# A fair value hedge in __@ti1 five lines__
recap
- @k1 What moves | @k1b __@k1c* The value__, not the payments
- @k2 The swap, if you owe a fixed rate | @k2b __@k2c* Receive fixed__, pay variable
- @k3 Its gain or loss | @k3b __@k3c* To earnings__
- @k4 The note | @k4b __@k4c* Adjusted__, on the same line
- @k5 If the hedge ends | @k5b __@k5c* Amortize__ the adjustment
```

Let's put it [ti1] together. [k1] With a fixed-rate note, what moves is [k1b] [k1c] the value, not the payments. [k2] So the swap goes the other way: [k2b] [k2c] receive fixed, and pay variable. [k3] Its gain or loss [k3b] goes [k3c] to earnings. [k4] And the note's carrying amount [k4b] gets [k4c] adjusted, on the same line, in the same period. [k5] If the hedge ends, the adjustment that's already there [k5b] gets [k5c] amortized over the rest of the note's life.

## Where to go next (outro)

[links] So did Bear get rid of $18,000 of debt? Not really. It just moved the note to match the swap. [next] In the next video, we'll turn it around. The loan has a variable rate, so the payments move, and the gain on the swap has to wait. [date] Talk to you soon.
