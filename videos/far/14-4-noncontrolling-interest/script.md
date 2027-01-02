---
number: 14.4
title: Consolidation 4: // noncontrolling interest
subtitle: How the group's income is split between two sets of owners
bear: knitting
voice: Reece
spoken: shine
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## The part that the parent doesn't own (hook)

```screen
# The part that __@ti1 the parent does not own__
[left 40]
image park-cake 4:3 w=600
[right]
list plain
- @h1 The parent may own 80% of // a subsidiary, but __@h1b not all of it__
- @h2 The rest is __@h2b* the noncontrolling interest__ (NCI)
- @h3 Those owners have // __@h3b a part of its income__
- @h4 And __@h4b a line in the group's equity__
--- @dis
# The bottom of __@ti2 Disney's income statement__
logo disney
statement Fiscal 2026, in billions
- @d1 Net income | $10.6
- @d2 Less: attributable to noncontrolling interests | __@d2b (0.7)__
- @d3 (double) Attributable to Disney | __@d3b* $9.9__
text @d4 The other owners of businesses such as ESPN __@d4b get their part__
small Rounded, from Disney's Form 10-K for fiscal 2026
```

The noncontrolling interest is the part of a subsidiary that [ti1] the parent doesn't own. [h1] A parent may own 80% of a company, [h1b] and other people still own the rest. [h2] They're [h2b] the noncontrolling interest. We'll call them the other owners. [h3] A part of the company's income [h3b] is theirs, [h4] and so is [h4b] a line in the group's equity. [dis] Look at [ti2] how Disney shows it. [d1] In fiscal 2026, the whole group earned $10.6 billion. [d2] About [d2b] $0.7 billion of that belonged to [d4] the other owners [d4b] of businesses such as {ESPN|E S P N}. [d3] And [d3b] $9.9 billion was left for Disney's own shareholders. [title] In this video, we'll see [split] how that split works, and [adjust] fix the income before we split it. We'll sort out [which] what counts, and what doesn't, and [machine] watch a gain come back. Then we'll follow the other owners into [equity] equity, [eps] earnings per share, and [more] a deal between the owners, and finish with [cash] cash flows.

## Two sets of owners (split)

```screen
# Two companies, and __@ti0 one income statement__
cards h=250
- @g1 ![toys] Grizzly Inc. // makes toys ;; __@g1b Earned $125,000__ // on its own
- @g2 ![coaster] Cub Entertainment // runs a theme park ;; __@g2b Earned $75,000__
text @g3 Grizzly Inc. owns 80%, so it brings in __@g3b* all of the park's income__
--- @all
# All of the income comes in, and __@ti1 then it is split__
stack max=200000 Who earned it: __@s0 $200,000__
- @s1 gray 125000 __@s1b $125,000__ ;; Grizzly Inc., from making toys
- @s2 green 75000 __@s2b $75,000__ ;; Cub Entertainment
stack max=200000 Who owns it: $200,000
- @o1 gray 185000 __@o1b $185,000__ ;; Grizzly Inc.'s stockholders
- @o2 green 15000 __@o2b* $15,000__ ;; NCI
--- @tw
# They own a part of __@ti2 the park__, not of the group
buckets h=230
- @w1 ![coaster] 20% of the park's income
  - @w1b 20% × $75,000
  - @w1c __@w1d* $15,000__
- @w2 ![factory] 20% of the group's income
  - @w2b 20% × $200,000 = $40,000
  - @w2c __@w2d=yellow* Too much__
```

Here's a group to work with. [g1] Grizzly makes toys, and this year, it earned [g1b] $125,000 on its own. [g2] Cub Entertainment runs a theme park, and it earned [g2b] $75,000. [g3] Grizzly owns 80% of Cub, so it has control, and that means that [g3b] all of the park's income comes in, [ti0] not just 80% of it. [all] So the group earned [s0] $200,000: [s1] [s1b] $125,000 from toys, [s2] and [s2b] $75,000 from the park. It's only at the bottom that [ti1] you ask who owns it. [o2] The other owners get [o2b] $15,000, [o1] and Grizzly's stockholders get the rest, [o1b] $185,000. [tw] So where does the $15,000 come from? [w1] It's 20% of what the park earned, [w1b] 20% of $75,000, [w1c] and that's [w1d] $15,000. [w2] It isn't 20% of the group's $200,000. [w2b] [w2c] That's [w2d] too much, because those people don't own any part of Grizzly. [ti2] They only own a part of the park.

## Fix the income first (adjust)

```screen
# The park's own books say __@ti1 $90,000__
[left 38]
image ledger 1:1 w=480
[right]
list plain
- @a1 In its own books, // Cub Entertainment earned __@a1b=black $90,000__
- @a2 20% of that is __@a2b=yellow $18,000__
- @a3 But the group says __@a3b* $15,000__
- @a4 So where did __@a4b $3,000__ go?
--- @two
# First, take out __@ti2 the extra depreciation__
[left 38]
image water-slide 1:1 w=480
[right]
list plain
- @b1 The park's rides were worth // __@b1b $100,000 more__ than its books said
- @b1y They had __@b1z 10 years left__
- @b1c Extra depreciation: __@b1d* $10,000 a year__
--- @shelf
# Then, a profit that __@ti4 has to wait__
buckets h=230
- @b2 ![coaster] The park paints wooden animals
  - @b2b Sold some __@b2x to Grizzly Inc.__
- @b2c ![toys] A few are still on the shelf
  - @b2e The park's profit in them: // __@b2d* $5,000__
--- @br
# From $90,000 __@ti3 to $75,000__
bridge h=470 $
- @c1 (start) In its own books | 90,000
- @c2 Extra // depreciation | -10,000
- @c3 Profit on // the shelf | -5,000
- @c4 (total) For the group | ((@c4b 75,000))
--- @msg
# So where did __@tm the $3,000__ go?
table What was taken out | Amount | Their 20%
- @i1 Extra depreciation on the rides | $10,000 | __@i1b $2,000__
- @i2 Profit on the goods still on the shelf | 5,000 | __@i2b 1,000__
- @i3 (total) Together | $15,000 | ((@i3b $3,000))
```

So the whole job is to get one number right: what the park earned. And it's not the number in Cub's own books. [a1] Those say [ti1] [a1b] $90,000, [a2] and 20% of that would be [a2b] $18,000. [a3] The right answer was [a3b] $15,000. [a4] So where did [a4b] $3,000 go? [two] There are two things to take out first. [b1] One goes back to the day that Grizzly bought the park. Its rides were worth [b1b] $100,000 more than its books said. [b1y] They had [b1z] 10 years left, [b1c] so the group has [b1d] $10,000 a year of [ti2] extra depreciation that Cub's own books don't show. [shelf] The other one is from this year. [b2] Cub paints wooden animals, [b2b] and sold some [b2x] to Grizzly. [b2c] A few are still on Grizzly's shelf, [b2e] with [b2d] $5,000 of Cub's profit in them. The group hasn't earned that yet, so [ti4] it has to wait. [br] [c1] So start with $90,000, [c2] take off $10,000, [c3] and take off $5,000. [c4] That leaves [ti3] [c4b] $75,000. [msg] And there's [tm] your missing $3,000. [i1] The other owners take 20% of the depreciation, [i1b] $2,000, [i2] and 20% of the profit that has to wait, [i2b] another $1,000. [i3] Together, that's [i3b] $3,000 less for them.

## What changes their share? (which)

```screen
# Was it part of __@ti1 what the park earned__?
table What the park recorded, or used | Changes their share?
- @q1 Extra depreciation on the park's rides | @q1b __@q1c* Yes__
- @q2 Profit on goods that the park sold to Grizzly Inc. ;; __@q2u* An upstream sale__ | @q2b __@q2c* Yes__
--- @nos
# These __@tn=yellow do not change__ their share
table | Changes their share?
- @q3 Profit on goods that Grizzly Inc. sold to the park ;; __@q3u* A downstream sale__ | @q3b __@q3c=yellow* No__
- @q4 The park's dividends | @q4b __@q4c=yellow* No__
- @q5 What Grizzly Inc. earned on its own | @q5b __@q5c=yellow* No__
--- @los
# What if the park __@ti2 loses money__?
[left 38]
image rainy-park 1:1 w=480
[right]
list plain
- @l1 It loses __@l1b=yellow $50,000__
- @l2 The other owners take 20% // of the loss: __@l2b* $10,000__
- @l3 Even if their line in equity // __@l3b* goes below zero__
```

A question will usually give you more numbers than you need. So for each one, ask: [ti1] was it part of what the park earned? [q1] The extra depreciation on its rides? [q1b] [q1c] Yes. [q2] The profit on goods that the park sold to Grizzly, [q2u] an upstream sale? [q2b] [q2c] Yes, because the park recorded that profit. [nos] But some things [tn] don't count. [q3] What about the other way, profit on toys that Grizzly sold to the park, [q3u] a downstream sale? [q3b] [q3c] No. Grizzly recorded it, so it all comes out of Grizzly's part. [q4] The park's dividends? [q4b] [q4c] No. A dividend pays out income. It doesn't change how much you earned. [q5] And what Grizzly earned on its own [q5b] [q5c] has nothing to do with them. [los] The split also works [ti2] in a bad year. [l1] Say that it rains all summer, and the park loses [l1b] $50,000. [l2] Then the other owners take 20% of the loss, [l2b] $10,000, [l3] even if that pushes their line in equity [l3b] below zero.

## A gain that comes back (machine)

```screen
# On January 1, the park sells Grizzly Inc. __@ti1 a machine__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @m1 The park's gain: __@m1b $20,000__
- @m2 The machine has __@m2b four years left__
- @m3 So __@m3b* $5,000 comes back each year__
--- @y1
# In the year of the sale, __@ty their share goes down__
table Year 1 | The park's income | Their 20%
- @z1 Take out the whole gain | __@z1b ($20,000)__ | ($4,000)
- @z2 Add back the first year | __@z2b 5,000__ | 1,000
- @z3 (total) Change | ((@z3b=black ($15,000))) | ((@z3c=black ($3,000)))
--- @mt
# Year 1 goes down, and __@ti2 every other year goes up__
table Change in the park's income | Year 1 | Year 2 | Year 3 | Year 4
- The gain | ($20,000) | @t4 $0 | @t4 $0 | @t4 $0
- The part that comes back | 5,000 | @t4 __@t4b 5,000__ | @t4 5,000 | @t4 5,000
- (total) Change | ($15,000) | @t6 $5,000 | @t6 $5,000 | @t6 $5,000
- Change in their 20% | ($3,000) | @t6 __@t6b* $1,000__ | @t6 $1,000 | @t6 $1,000
text @t7 Do not forget __@t7b=yellow* the other three years__
```

An upstream sale can also be equipment. So here's another case. On January 1, the park [ti1] sells Grizzly a machine that paints toys, [m1] at a gain of [m1b] $20,000. [m2] It has [m2b] four years left. That gain isn't real for the group on the first day. [m3] It comes back as Grizzly uses the machine, [m3b] $5,000 a year. [y1] So in the year of the sale, [z1] take [z1b] the whole gain out of the park's income, [z2] and add back [z2b] the first $5,000. [z3] That's [z3b] $15,000 less, so [ty] the other owners have [z3c] $3,000 less. [mt] [t4] Now look at the next year. There's no new gain, but [t4b] $5,000 comes back, [t6] so [ti2] their part [t6b] goes up by $1,000. And it does that in Year 3 and in Year 4, too, until the whole gain is back. [t7] Most people remember that their part went down in the first year, and [t7b] forget that it goes up in the other three.

## Their line in equity (equity)

```screen
# Their balance goes __@ti0 up with income__, __@ti1 down with dividends__
tacct Noncontrolling interest
- @e1 right January 1, fair value of 20% | __@e1b 120,000__
- @e2 right Their part of the income | __@e2b 15,000__
- @e3 left Dividends to them | __@e3b 6,000__
- @e4 right (total) December 31 | ((@e4b 129,000))
--- @dv
# Only the money that __@ti2 leaves the group__ counts
[left 40]
image two-envelopes 4:3 w=600
[right]
list plain
- @v1 The park pays a dividend of $30,000
- @v2 Grizzly Inc. gets $24,000: // __@v2b it never left the group__
- @v3 The other owners get __@v3b* $6,000__
--- @bs
# They are __@ti3 owners, not lenders__
statement Grizzly Inc. and Subsidiary ;; Equity, December 31, Year 1
- @x1 Grizzly Inc. stockholders' equity | $1,385,000
- @x2 Noncontrolling interest | __@x2b* 129,000__
- @x3 (double) Total equity | __@x3b $1,514,000__
```

Now the balance sheet. The other owners have a line there, and it moves like any other equity: [ti0] up with income, and [ti1] down with dividends. [e1] On the day that Grizzly bought its 80%, the other 20% had a fair value of [e1b] $120,000. [e2] Add their part of the income, [e2b] $15,000, [e3] and take off the dividends that they got, [e3b] $6,000. [e4] So the year ends at [e4b] $129,000. [dv] Why only $6,000? [v1] The park paid $30,000 of dividends. [v2] But $24,000 went to Grizzly, so [v2b] it's still inside the group. [v3] Only [v3b] $6,000 [ti2] went out to the others. [bs] So where does the $129,000 go? [x1] Grizzly's own equity comes first. [x2] The other owners have [x2b] their own line under it, [x3] and it's part of [x3b] total equity. It isn't a liability. Nobody has to pay these people back, because [ti3] they're owners.

## Earnings per share (eps)

```screen
# Earnings per share is __@ti1 for the parent's stockholders__
table Year 1 | Amount
- @p1 Net income, the parent's part | __@p1b* $185,000__
- @p2 Grizzly Inc.'s common shares | __@p2b* 100,000__
- @p3 (total) Basic earnings per share | ((@p3b $1.85))
text @p4 Any preferred stock? __@p4b* Take off its dividends first__
--- @wrg
# What if you start with __@w1b=yellow all of the income__?
stack max=200000 Year 1: $200,000
- @w1 gray 185000 $185,000 ;; Grizzly Inc.'s stockholders
- @w3 (hatch) 15000 __@w3b=yellow* $15,000__ ;; NCI
text @w2 $200,000 ÷ 100,000 shares = __@w2b=yellow $2.00__
text @w3 Too high: __@w4 part of it is not theirs__
--- @cnt
# Whose shares __@tc do you count__?
buckets h=230
- @u1 ![shares] Grizzly Inc.'s shares
  - @u1b 100,000 common shares
  - @u1c __@u1d* Count them__
- @u2 ![coaster] The park's shares
  - @u2b 50,000 common shares
  - @u2c __@u2d=yellow* Leave them out__
--- @deps
# Disney does __@ti2 the same__
logo disney
[left 40]
image share-price 1:1 w=480
[right]
list plain
- @y1 The group earned $10.6 billion
- @y2 Disney's shareholders have __@y2b* $9.9 billion__
- @y3 That is what is behind // __@y3b* $5.63 a share__, diluted
small From Disney's Form 10-K for fiscal 2026
```

Earnings per share is a number [ti1] for the parent's own stockholders. [p1] So start with the income that belongs to them, [p1b] $185,000. [p2] Then divide by [p2b] Grizzly's 100,000 common shares. [p3] That's [p3b] $1.85. [p4] If Grizzly had preferred stock, you'd [p4b] take off its dividends first. [wrg] [w1] What if you start with [w1b] the whole $200,000? [w2] Divide that by the same shares, and you get [w2b] $2.00. [w3] That's too high, because [w3b] $15,000 of it belongs to the other owners, and [w4] Grizzly's stockholders never get it. [cnt] And watch [tc] the shares. [u1] [u1b] Grizzly's 100,000 shares [u1c] are the ones [u1d] that count. [u2] A question may tell you that the park has [u2b] 50,000 shares of its own. [u2c] [u2d] Leave them out, because this number isn't for the park's owners. [deps] Disney does [ti2] the same. [y1] The whole group earned $10.6 billion, [y2] but Disney's own shareholders have [y2b] $9.9 billion of that, [y3] and that's the number behind [y3b] $5.63 a share.

## Buying a little more (more)

```screen
# Grizzly Inc. buys __@ti1 half of the others' shares__
[left 38]
image buy-back 1:1 w=480
[right]
list plain
- @n0 It pays the other owners __@n0b $70,000__
- @n1 It already __@n1b has control__
- @n2 So this is __@n2b* a deal between owners__
- @n3 The group has __@n3b* no gain and no loss__
--- @ment
# The difference goes to __@ti2 paid-in capital__
journal In the consolidated statements
- @j1 Dr __@j1b Noncontrolling interest__ | 64,500
- @j2 Dr __@j2b* Additional paid-in capital__ | 5,500
- @j3 Cr __@j3b Cash__ | 70,000
text @j0 Half of the noncontrolling interest: __@j4 $129,000 ÷ 2 = $64,500__
--- @wal
# Walmart bought more __@ti3 of Flipkart__
logo walmart
[left 38]
image phone-shop 1:1 w=480
[right]
list plain
- @k1 An online store in India: // from __@k1a about 75%__ __@k1b to about 85%__
- @k2 Noncontrolling interest: __@k2b down $1.4 billion__
- @k3 Paid-in capital: __@k3b* down $1.1 billion__
- @k4 Loss in its income: __@k4b* none__
small Rounded, from Walmart's Form 10-K for fiscal 2024
--- @pho
# Selling a piece __@tp is not a gain__, either
logo walmart
table PhonePe, another company in India | Change
- @o1 Cash from new investors | __@o1b $0.7 billion__
- @o2 Walmart's part | __@o2b About 89% to 84%__
- @o3 Its paid-in capital | __@o3b* Up $0.6 billion__
- @o4 Gain in its income | __@o4b* None__
small Rounded, from Walmart's Form 10-K for fiscal 2024
--- @ctl
# It is different when __@tl the parent loses control__
buckets h=230
- @c1 ![handshake] Control stays
  - @c1b The difference goes to // __@c1c* paid-in capital__
- @c2 ![keys] Control is lost
  - @c2b The subsidiary leaves the statements: // __@c2c=yellow* a gain or a loss__
```

What if Grizzly wants more of the park? Say that it pays the other owners [n0] [n0b] $70,000 for [ti1] half of their shares. [n1] It [n1b] already has control, so it isn't buying a business. [n2] It's [n2b] a deal between owners, [n3] and that means [n3b] no gain, and no loss. [ment] [j0] Their balance was $129,000. [j1] Debit [j1b] half of it, [j4] $64,500, because those shares aren't theirs anymore. [j3] Credit [j3b] cash for $70,000. [j2] And the other $5,500 goes to [ti2] Grizzly's [j2b] additional paid-in capital. [wal] Walmart did this in India. [k1] It had [k1a] about 75% of [ti3] Flipkart, an online store, and in its fiscal year 2024, it went [k1b] to about 85%. [k2] The noncontrolling interest [k2b] went down by $1.4 billion, [k3] and paid-in capital [k3b] by $1.1 billion. [k4] And in its income, there was [k4b] no loss from the deal. [pho] It also works [tp] the other way. [o1] That same year, new investors put [o1b] $0.7 billion into PhonePe, another Walmart company in India, [o2] and Walmart's part went down, [o2b] from about 89% to about 84%. [o3] That raised [o3b] its paid-in capital by about $0.6 billion, [o4] and there was [o4b] no gain. [ctl] [c1] So as long as the parent keeps control, [c1b] the difference goes to [c1c] paid-in capital. But what if [tl] it loses control? [c2] [c2b] Then the subsidiary leaves the group's statements, and there is [c2c] a gain or a loss.

## Where the cash goes (cash)

```screen
# Start from __@ti1 all of the income__
table Operating cash flows, indirect method | Amount
- @f1 Consolidated net income | __@f1b* $200,000__
- @f2 Depreciation | 60,000
- @f3 Increase in receivables | (10,000)
- @f4 (total) Net cash from operating activities | ((@f4b $250,000))
--- @own
# The other owners' part is __@to already in there__
stack max=200000 Start here: __@f6 $200,000__
- @f7 gray 185000 $185,000 ;; Grizzly Inc.'s stockholders
- @f5 green 15000 __@f5a $15,000__ ;; NCI
text @f5b __@f5c* Do not add it, or take it off__
--- @fin
# Money to the other owners __@ti2 is financing__
table What the group pays for | Amount | Where it goes
- @g1 Dividends to the other owners | $6,000 | @g1b __@g1c Financing__
- @g2 More shares, when it already has control | 70,000 | @g2b __@g2c* Financing__
- @g3 __@g3a Control__, in the first place | 480,000 | @g3b __@g3c=black Investing__
small @g4 For control: the price, less the cash that the subsidiary has
```

Last, cash flows. For operating activities, start from [f1] [f1b] all $200,000 of consolidated net income, [ti1] not just Grizzly's part. [f2] Add depreciation, [f3] take off the increase in receivables, [f4] and you get [f4b] $250,000. [own] So what about [f5] [f5a] the other owners' $15,000? It's [to] already in there, [f6] [f7] inside the $200,000. It's only a way to divide the income, and no cash moved. [f5b] So [f5c] don't add it back, and don't take it off. [fin] But when money really goes to those owners, [ti2] it's financing, because they're owners. [g1] The $6,000 of dividends [g1b] is [g1c] financing. [g2] The $70,000 for more shares [g2b] is [g2c] financing, too. [g3] What about the $480,000 that Grizzly paid [g3a] to get control in the first place? [g3b] That was [g3c] investing, [g4] less any cash that the park had on that day.

## The whole thing on one screen (recap)

```screen
# Fix the income first, then split it
recap
- @r1 :percent: Their share of income | @r1b Their % of __@z1* the subsidiary's income__
- @r2 :wrench: Fix it for | @r2b Extra depreciation, // and __@z2* upstream profit__
- @r3 :scale: Their balance | @r3b Up with income, __@z3* down with dividends__
- @r4 :landmark: On the balance sheet | @r4b __@z4* In equity__, on its own line
- @r5 :chart-column: Earnings per share | @r5b Only __@z5* the parent's part__
- @r6 :handshake: Buying more, or selling some | @r6b __@z6* No gain or loss__, if control stays
```

Here's the whole thing on one screen. [r1] The other owners get their percentage of [r1b] [z1] the subsidiary's income. [r2] But fix that income first, [r2b] for the extra depreciation, and for [z2] profit on upstream sales. [r3] Their balance [r3b] goes up with income, and [z3] down with their dividends. [r4] It goes [r4b] [z4] in equity, on a line of its own. [r5] Earnings per share uses [r5b] [z5] only the parent's part. [r6] And if the parent buys more or sells some, [r6b] there's [z6] no gain or loss, as long as it keeps control.

## Where to go next (outro)

[links] So when you see "attributable to" in an income statement, it's just telling you which owners get which part. [next] In the next video, we'll buy a machine in euros, and watch the bill change while it sits on the desk.
