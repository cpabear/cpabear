---
number: 10.2
title: Buy more, sell some, // lose control
subtitle: Only one of the three reaches net income
bear: star
voice: Gillian
spoken: shine
---

## Three deals, one gain (hook)

```screen
# A parent __@ti1 buys more shares__, or __@ti2 sells some__
[left 42]
image buy-back 1:1 w=490
[right]
big @g0 Grizzly Inc. owns __@g0b 70%__ of Koala Inc.
list numbers
- @g1 It buys __@g1b another 10%__
- @g2 It sells __@g2b 20%__
- @g3 It sells __@g3b 40%__
--- @chart
# What decides it is __@ti3* who has control__
chart h=520 x=0..8 y=0..100:25 % xt="0 Start, 2 Buys 10%, 4 Sells 20%, 6 Sells 40%" right=190
- @half gray hline 50 ;; Half
- @s0 line 0,70 2,70 dur=0.8
- @s1 line 2,70 2,80 4,80 dur=0.8
- @s2 line 4,80 4,60 6,60 dur=0.8
- @s3 line 6,60 6,20 8,20 dur=0.8
- @s0! note 1,78 ;; 70%
- @s1! note 3,88 ;; 80%
- @s2! note 5,68 ;; 60%
- @s3! note 7,28 ;; 20%
--- @much
# So __@ti4 how much__ is a gain?
table | Over the amount // on the books | In net income
- @a1 Deal 2: the 20% it sells | @a1b $20,000 | ((@a1c=black $0))
- @a2 Deal 3: the 40% it sells | @a2b 60,000 | ((@a2c $60,000))
- @a3 Deal 3: the 20% it __@a3b keeps__ | @a3c 30,000 | ((@a3d $30,000))
```

Sometimes, a parent already controls a company, and then it [ti1] buys more of the shares, or [ti2] sells some of them. Is there a gain? Let's follow one parent. [g0] Grizzly Inc. owns [g0b] 70% of Koala Inc., and it makes three deals. [g1] It buys [g1b] another 10%. [g2] Then it sells [g2b] 20%. [g3] And then it sells [g3b] 40%. [chart] Here's what that looks like on a chart. [s0] Grizzly starts at 70%. [s1] It goes up, [s2] it comes down, [s3] and then it drops past [half] this line. Above half of the votes, Grizzly has [ti3] control of Koala. Below half, it has lost it. [much] Now look at [ti4] the money. [a1] In the second deal, Grizzly gets [a1b] $20,000 more than the shares are on its books for. In net income, that's [a1c] nothing. [a2] In the third one, it gets [a2b] $60,000 more, and [a2c] all of it is a gain. [a3] And there's another [a3c] $30,000 of gain on shares that Grizzly [a3b] keeps. [a3d] It didn't even sell them. [title] In this video, we'll see [begin] what's on the books, and do the entry for [buy] the first deal and [sell issue] the second one. Then [lose gain] Grizzly gives up control, and [entry after] everything changes. Last, [compare] we'll put the two kinds of deals side by side.

## Where they start (begin)

```screen
# Koala Inc. is on the books at __@ti1 $400,000__
stack max=400000 Its net assets, with goodwill
- @g green 280000 __@gb $280,000__ ;; Grizzly Inc., 70%
- @n gray 120000 __@nb $120,000__ ;; Noncontrolling interest (NCI), 30%
text @ten Each 10% is on the books at __@tenb* $40,000__
text @keep The $400,000 __@keepb stays the same__ in every deal
--- @two
# The same shares have __@ti2 two amounts__
buckets h=230
- @k1 ![ledger] __@k1b* The amount on the books__
  - @k1c $40,000 for each 10%
- @k2 ![price-haggle] __@k2b* The price__
  - @k2c What two owners agree on
```

Here's where we start. Koala's net assets are on the consolidated books at [ti1] $400,000, and that includes goodwill. [g] Grizzly's 70% is [gb] $280,000. [n] The outside owners' part is called the noncontrolling interest, or NCI, and it's [nb] $120,000. [ten] So each 10% of Koala is on the books at [tenb] $40,000. [keep] And we'll [keepb] keep the $400,000 the same in every deal, so that nothing else moves. [two] Just remember that the same shares have [ti2] two amounts. [k1] There's [k1b] the amount on the books, [k1c] $40,000 for each 10%. [k2] And there's [k2b] the price, [k2c] which is whatever two owners agree on. Every deal today is about the difference between those two.

## Deal 1: Grizzly buys 10% (buy)

```screen
# Deal 1: Grizzly Inc. pays __@ti1 $55,000__ for 10%
stack max=400000 Before
- @b0 green 280000 $280,000 ;; Grizzly Inc., 70%
- @b0 gray 120000 __@b1 $120,000__ ;; NCI, 30%
stack max=400000 After
- @a1 green 320000 __@a1b $320,000__ ;; Grizzly Inc., 80%
- @a2 gray 80000 __@a2b $80,000__ ;; NCI, 20%
text @sh The 10% is on the books at __@shb* $40,000__
--- @ent
# The other $15,000 comes out of __@ti2* paid-in capital__
journal Deal 1
- @j1 Dr __@j1b Noncontrolling interest__ | 40,000
- @j2! Dr __@j2b Additional paid-in capital__ (APIC) | 15,000
- @j3 Cr __@j3b Cash__ | 55,000
text @odd What is the $15,000? Not __@oddb=yellow a loss__, and not __@oddc=yellow goodwill__
--- @why
# Why is this __@ti3=yellow not a loss__?
[left 42]
image buy-back 1:1 w=490
[right]
list plain
- @y1 __@y1b* Two owners of one company__ // traded shares
- @y2 The company itself __@y2b did not lose money__
- @y3 No new goodwill, // and __@y3b nothing gets a new value__
```

In deal one, Grizzly buys 10% from an outside owner, and it pays [ti1] $55,000. [b0] Before the deal, the outside owners had [b1] $120,000 of Koala. [sh] They sold 10%, and that's on the books at [shb] $40,000. [a1] So Grizzly goes up to [a1b] $320,000, [a2] and they're left with [a2b] $80,000. [ent] Let's write that down. [j3] [j3b] Cash goes down by $55,000. [j1] And [j1b] the noncontrolling interest goes down by $40,000. But that leaves [odd] $15,000. It isn't [oddb] a loss, and it isn't [oddc] goodwill, either. [j2] [j2b] It comes out of Grizzly's [ti2] additional paid-in capital, or APIC. [why] So why [ti3] isn't it a loss? [y1] Because Grizzly and the outside owners are [y1b] two owners of the same company. One of them bought out a part of the other. [y2] When owners trade shares with each other, the company [y2b] doesn't make or lose money. [y3] And nothing happened to Koala's own assets. So there's no new goodwill, and [y3b] nothing gets a new value.

## Deal 2: Grizzly sells 20% (sell)

```screen
# Deal 2: Grizzly Inc. sells 20% for __@ti1 $100,000__
stack max=400000 Before
- @b0 green 320000 $320,000 ;; Grizzly Inc., 80%
- @b0 gray 80000 $80,000 ;; NCI, 20%
stack max=400000 After
- @a1 green 240000 __@a1b $240,000__ ;; Grizzly Inc., 60%
- @a2 gray 160000 __@a2b $160,000__ ;; NCI, 40%
--- @ent
# The other $20,000 goes into __@ti2* paid-in capital__
journal Deal 2
- @j1 Dr __@j1b Cash__ | 100,000
- @j2 Cr __@j2b Noncontrolling interest__ | 80,000
- @j3! Cr __@j3b APIC__ | 20,000
text @trap It sold for more than the books say, and there is __@trapb=yellow still no gain__
```

Deal two goes the other way. Grizzly sells 20% of Koala, and it gets [ti1] $100,000. [b0] Before the deal, Grizzly had 80%. [a1] Now it has 60%, [a1b] so it still has control. [a2] The outside owners get $80,000 more of the $400,000, so their part goes up to [a2b] $160,000. [ent] Here's the entry. [j1] [j1b] Cash goes up by $100,000. [j2] [j2b] The noncontrolling interest goes up by $80,000. [j3] And the other $20,000 goes into [ti2] [j3b] paid-in capital. [trap] This is the one that catches people. Grizzly really did sell something for more than its books say, and there's [trapb] still no gain. It sold those shares to another owner of the same company.

## What if Koala sells the shares? (issue)

```screen
# What if Koala Inc. __@ti1 sells new shares itself__?
text @new It sells __@newb 25,000__ of them to outsiders, for __@newc $200,000__
table Go back to when Grizzly Inc. had 80% | Before | After
- @i1 Grizzly Inc.'s shares | @i1b 80,000 | @i1c __@i1d 80,000__
- @i2 All of Koala Inc.'s shares | @i2b 100,000 | @i2c __@i2d 125,000__
- (total) @i3 Grizzly Inc.'s part | @i3b 80% | @i3c ((@i3d 64%))
--- @grow
# A smaller part of __@ti2 a bigger company__
stack max=600000 Before: __@s0b $400,000__
- @s0 green 320000 $320,000 ;; Grizzly Inc., 80%
- @s0 gray 80000 $80,000 ;; NCI
stack max=600000 After: __@s1b $600,000__
- @s2 green 384000 __@s2b $384,000__ ;; Grizzly Inc., 64%
- @s3 gray 216000 __@s3b $216,000__ ;; NCI
text @s4 Grizzly Inc.'s part grew by __@s4b* $64,000__
--- @iss
# It is still a deal __@ti3 between owners__
journal Koala Inc. sells 25,000 new shares
- @u1 Dr __@u1b Cash__ | 200,000
- @u2 Cr __@u2b Noncontrolling interest__ | 136,000
- @u3 Cr __@u3b APIC__ | 64,000
text @u4 Sold for less than the books say? __@u4b APIC goes down__
```

Sometimes, the parent doesn't buy or sell anything. Koala [ti1] sells new shares itself. So go back to when Grizzly had 80%. [i1] That's [i1b] 80,000 shares, [i2] out of [i2b] 100,000. [new] Now, Koala sells [newb] 25,000 new ones to outsiders, for [newc] $200,000. [i1c] Grizzly still has [i1d] its 80,000. [i2c] But there are [i2d] 125,000 shares now, [i3] so its part goes from [i3b] 80% to [i3c] [i3d] 64%. [grow] That's a smaller part, but of [ti2] a bigger company. [s0] Koala's net assets were [s0b] $400,000. Add the $200,000 of new cash, and they're [s1b] $600,000. [s2] 64% of that is [s2b] $384,000. [s3] The rest is the outside owners', and that's [s3b] $216,000. [s4] So Grizzly's part grew by [s4b] $64,000. Is that a gain? [iss] No. Grizzly still has control, so this is another deal [ti3] between owners. [u1] Koala's [u1b] cash goes up by $200,000. [u2] The outside owners went from $80,000 to $216,000, so [u2b] the noncontrolling interest goes up by $136,000. [u3] And the other $64,000 is [u3b] paid-in capital, again. [u4] If Koala had sold the shares for less than the books say, [u4b] paid-in capital would have gone down.

## Deal 3: past the line (lose)

```screen
# Deal 3: Grizzly Inc. __@ti1 gives up control__
[left 40]
image control-let-go 1:1 w=450
[right]
list plain
- @l1 It sells 40% for __@l1b $220,000__
- @l2 It keeps 20%, __@l2b so control is gone__
- @l3 It stops consolidating Koala Inc.: // __@l3b* it deconsolidates__
--- @off
# All of Koala Inc. __@ti2 comes off the balance sheet__
svg h=600
<building x="0" y="0" width="1040" height="400" green="hold" /><text x="520" y="476" text-anchor="middle" font-weight="500">Grizzly Inc.'s consolidated balance sheet</text>
<road y="282" from="1076" to="1256" data-at="out" />
<g data-at="hold"><icon name="factory" x="180" y="200" size="120" /><text x="180" y="378" text-anchor="middle">Assets</text><icon name="landmark" x="520" y="200" size="120" /><text x="520" y="378" text-anchor="middle">Debts</text><icon name="gem" x="860" y="200" size="120" /><text x="860" y="378" text-anchor="middle">Goodwill</text></g>
<g data-at="o1"><text x="1290" y="200" font-weight="500" hl="o1">Assets</text></g><g data-at="o2"><text x="1290" y="262" font-weight="500" hl="o2">Debts</text></g><g data-at="o3"><text x="1290" y="324" font-weight="500" hl="o3">Goodwill</text></g>
<g data-at="o4"><text x="1290" y="386" font-weight="500" hl="o4">The NCI</text></g>
--- @dif
# So why is there __@ti4 a gain or loss__ now?
buckets h=230
- @z1 ![buy-back] __@z1b Deals 1 and 2__
  - @z1c Two owners trade some shares
- @z2 ![company-handover-deal] __@z2b Deal 3__
  - @z2c A parent gives up a whole business
--- @oth
# A parent can lose control __@ti3 without selling__
cards h=240
- @w1 ![company-adds] __@w1b New shares__
- @w2 ![torn-contract] __@w2b A contract ends__
- @w3 ![judge] __@w3b A court steps in__
```

Now for deal three, where Grizzly [ti1] gives up control. [l1] It sells 40% of Koala for [l1b] $220,000. [l2] It keeps 20%, [l2b] and that isn't control. [l3] So it stops consolidating Koala. That's called [l3b] deconsolidating. [off] [hold] Until today, everything that Koala has was on Grizzly's balance sheet, line by line. Now [out] all of it [ti2] comes off: [o1] the assets, [o2] the debts, [o3] the goodwill, [o4] and the noncontrolling interest. [dif] So why is there [ti4] a gain or loss this time? [z1] In [z1b] the first two deals, [z1c] two owners just traded some shares. [z2] In [z2b] this one, [z2c] Grizzly had a whole business, and it gave that business up. That's a real sale, so it goes in net income. [oth] And a parent can lose control [ti3] without selling a single share. [w1] The other company might [w1b] sell a lot of new ones. [w2] [w2b] A contract that gave the parent control might end. [w3] Or [w3b] a court might take over. Each time, you do the same thing.

## What it got, and what it gave up (gain)

```screen
# Add up __@ti1 what Grizzly Inc. has instead__
table tight
- @c Cash for the 40% | __@cb $220,000__
- @f The 20% it kept, __@fb at fair value__ | @fc __@fd 110,000__
- @n The noncontrolling interest | __@nb 160,000__
- (total) @t What replaces Koala Inc. | __@tb $490,000__
- @b Less Koala Inc.'s net assets | __@bb (400,000)__
- (double) @g Gain in net income | ((@gb $90,000))
--- @from
# Where does __@ti2 the $90,000__ come from?
stack max=220000 The 40% that it sold, for __@p0 $220,000__
- @p1 gray 160000 __@p1b $160,000__ ;; On the books
- @p2 green 60000 __@p2b $60,000__ ;; Gain
stack max=220000 The 20% that it kept, worth __@q0 $110,000__
- @q1 gray 80000 __@q1b $80,000__ ;; On the books
- @q2 green 30000 __@q2b $30,000__ ;; Gain
text @q3 The shares that it kept __@q3b* start over at fair value__
```

Here's how you find the gain. Koala is going away, so add up [ti1] what Grizzly has instead. [c] First, the cash for the 40%, [cb] $220,000. [f] Second, the 20% that it kept, and that goes in [fb] at fair value. [fc] Say that it's worth [fd] $110,000. [n] And third, the noncontrolling interest, [nb] $160,000. Grizzly doesn't have to show the outside owners' part anymore, so that comes off, too. [t] Together, that's [tb] $490,000. [b] Take away Koala's net assets, [bb] $400,000, [g] and the gain is [gb] $90,000. [from] So where does [ti2] the $90,000 come from? Grizzly sold 40% for [p0] $220,000. [p1] That part was on the books at [p1b] $160,000, [p2] so there's [p2b] $60,000. The 20% that it kept is worth [q0] $110,000. [q1] That part was on the books at [q1b] $80,000, [q2] and that's the other [q2b] $30,000. Grizzly still has those shares. But they used to give it control, and now they don't. [q3] So [q3b] they start over, at today's value.

## The entry (entry)

```screen
# Koala Inc. goes out, and __@ti1 an investment comes in__
journal Deal 3
- @c Dr __@cb Cash__ | 220,000
- @i Dr __@ib Investment in Koala Inc.__ | 110,000
- @n Dr __@nb Noncontrolling interest__ | 160,000
- @k Cr __@kb Koala Inc.'s net assets__ | 400,000
- @g Cr __@gb Gain on deconsolidation__ | 90,000
--- @oci
# One more thing can __@ti2 come out__
text @w0 Are any gains still waiting in __@w0b accumulated OCI__?
text @w1 Maybe __@w1b a currency adjustment__
journal If $10,000 is waiting there
- @o1 Dr __@o1b Accumulated OCI__ | 10,000
- @o2 Cr __@o2b Gain on deconsolidation__ | 10,000
text @o3 The gain in net income is then __@o3b* $100,000__
```

And here's the entry. [c] Debit [cb] cash for $220,000. [i] Debit [ib] the investment [ti1] for $110,000, its fair value. [n] Take out [nb] the noncontrolling interest, all $160,000 of it. [k] Credit [kb] Koala's net assets, every line of them. [g] And [gb] $90,000 is the gain. [oci] Before you stop, check if anything else has to [ti2] come out. [w0] Some of Koala's gains may still be waiting in Grizzly's [w0b] accumulated other comprehensive income, or OCI. [w1] A [w1b] currency adjustment is a good example. Say that it's a gain of $10,000. [o1] take it [o1b] out of there, [o2] and [o2b] add it to the gain. [o3] So now it's [o3b] $100,000. If a loss was waiting there, the gain gets smaller.

## The day after (after)

```screen
# After the sale, it is __@ti1 one line__
table Koala Inc. on Grizzly Inc.'s statements | Until the sale | After it
- @d1 Income statement | @d1b __@d1c Every sale and cost__ | @d1d __@d1e Its share of the income__
- @d2 Balance sheet | @d2b __@d2c Every asset and debt__ | @d2d __@d2e One investment__
text @d3 With significant influence, that is __@d3b* the equity method__
text @d4 It starts from __@d4b $110,000__
```

So what happens the day after? [d1] Until the day of the sale, [d1b] [d1c] every sale and every cost of Koala's is on Grizzly's income statement. [d1d] After that, there's only [d1e] its share of Koala's income. [d2] It's the same on the balance sheet. [d2b] [d2c] Every asset and every debt used to be there, [d2d] and now there's [d2e] one investment, [ti1] on one line. [d3] With 20%, Grizzly probably still has significant influence, and if it does, that's [d3b] the equity method. [d4] The investment starts from [d4b] $110,000, the fair value that we just used.

## The same sale, on both sides of the line (compare)

```screen
# Is the parent __@ti1 still in control__?
table | Yes | No
- @r1 The difference | @r1b __@r1c Paid-in capital__ | @r1d __@r1e Net income__
- @r2 Shares it keeps | @r2b __@r2c No change__ | @r2d __@r2e Fair value__
- @r3 Goodwill | @r3b __@r3c No change__ | @r3d __@r3e Comes off__
- @r4 NCI | @r4b __@r4c Goes up or down__ | @r4d __@r4e Comes off__
- @r5 Cash flows | @r5b __@r5c Financing__ | @r5d __@r5e Investing__
--- @app
# An appraisal can be __@ti2=yellow a distraction__
[left 40]
image self-appraisal 1:1 w=470
[right]
list plain
- @x1 Control is kept? // __@x1b* You do not need fair value__
- @x2 Control is lost? // Use it for __@x2b* the shares it keeps__
```

Now put the two side by side. Is the parent [ti1] still in control? [r1] If it is, the difference goes to [r1b] [r1c] paid-in capital. If it isn't, it goes to [r1d] [r1e] net income. [r2] The shares it keeps [r2b] [r2c] don't change, [r2d] or they go to [r2e] fair value. [r3] Goodwill [r3b] [r3c] doesn't change, [r3d] or it [r3e] comes off with the rest. [r4] The noncontrolling interest [r4b] [r4c] goes up or down, [r4d] or it [r4e] comes off, too. [r5] And on the cash flow statement, a trade between owners is [r5b] [r5c] financing, [r5d] but giving up a business is [r5e] investing. [app] So be careful when somebody hands you [ti2] an appraisal, or today's stock price. [x1] If the parent still has control, [x1b] you don't need it. [x2] If control is gone, you do, for [x2b] the shares that the parent keeps.

## Before you do any math (recap)

```screen
# Does the parent __@ti1 still have control__?
recap
- @r1 :plus: It buys more | @r1b NCI goes down, and __@r1c* the rest is APIC__
- @r2 :minus: It sells some | @r2b NCI goes up, and __@r2c* the rest is APIC__
- @r3 :building-2: The subsidiary sells shares | @r3b Its new part of the new total, and __@r3c* APIC__
- @r4 :log-out: It loses control | @r4b All of it comes off, with __@r4c* a gain or loss__
- @r5 :pie-chart: It keeps a few shares | @r5b __@r5c* Fair value__, and that is in the gain
```

So before you do any math, ask one question. Does the parent [ti1] still have control when the deal is done? [r1] If it buys more, [r1b] the noncontrolling interest goes down by what those shares are on the books for, and [r1c] the rest is paid-in capital. [r2] If it sells some and still has control, [r2b] the noncontrolling interest goes up, and [r2c] the rest is paid-in capital again. [r3] If the subsidiary sells the shares, [r3b] take the parent's new part of the new total, and [r3c] the change goes to the same place. [r4] If control is gone, [r4b] take everything off, and there's [r4c] a gain or loss in net income. [r5] And if the parent keeps a few shares, [r5b] they go to [r5c] fair value, and that's part of the gain.

## Where to go next (outro)

[links] So when a parent sells shares at a great price, don't look for a gain yet. Look at what it has left. [next] In the next video, we start on foreign subsidiaries. Say that one of them keeps its books in one currency, does business in another, and has a parent that reports in a third. Which one do you measure it in?
