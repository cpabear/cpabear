---
number: 11.7
title: Sales-type or direct financing: // profit now, or profit later
subtitle: One machine, two leases, and the same $28,500
bear: coins
voice: Reece
spoken: shine
links: Leases: the chapter, its practice questions, and a simulation
---

## Two leases, and two first days (hook)

```screen
# A company that leases things out is called __@le a lessor__
buckets h=230
- @s1 ![sale-in-disguise] __@s1b* Sales-type lease__
  - @s2 Works like a sale
  - @s3 The profit comes __@s3b on the first day__
- @d1 ![banker] __@d1b* Direct financing lease__
  - @d2 Works like a loan
  - @d3 The profit comes __@d3b year by year__
--- @ra
# Grizzly Inc. __@ra1 builds server racks__
[left 38]
image servers 1:1 w=480
[right]
big @r1 Two of them left the building // __@r1b this morning__
list plain
- @r2 They __@r2b cost the same__ to make
- @r3 They bring in __@r3b the same rent__
- @r4 For the same __@r4b two years__
--- @fd
# But look at __@fd1 the first day__
table Leased to | The lease is | Profit on day one
- @p Panda Industries | @p Sales-type | @p1 ((@p1b $12,500))
- @k Koala Inc. | @k Direct financing | @k1 ((@k1b=black $0))
text @bd Over the two years, Grizzly Inc. // will make __@bd1* exactly as much on both__
```

When a company leases out something that it owns, it's called [le] a lessor. And its profit can come at two very different times. [s1] In a [s1b] sales-type lease, [s2] the lease works like a sale, [s3] so the profit comes [s3b] on the first day. [d1] In a [d1b] direct financing lease, [d2] it works like a loan, [d3] and the profit comes in [d3b] year by year. [ra] Take Grizzly, which [ra1] builds server racks. [r1] Two of them left the building [r1b] this morning, and they're identical. [r2] They [r2b] cost the same to make, [r3] and they bring in [r3b] the same rent, [r4] for the same [r4b] two years. [fd] But look at [fd1] the first day. [p] The rack that went to Panda [p1] shows a profit of [p1b] $12,500, before anybody has even plugged it in. [k] The one that went to Koala [k1] shows [k1b] nothing. So did Grizzly make a bad deal with Koala? It didn't. [bd] It'll make [bd1] exactly as much on both. [title] In this video, we'll do the entries for [day1p yearsp] both [day1k] leases, year by year, [rate] and you'll see where the second profit has been hiding. Then we'll [residual details] change a few facts.

## The deal (facts)

```screen
# One deal, __@ti signed twice__
table Each rack | 
- @f1 What it cost to make | ((@f1b=black $87,500))
- @f2 What it is worth, its fair value | ((@f2b=black $100,000))
- @f3 Rent, at the end of each year | ((@f3b=black $50,000))
- @f4 How long the lease runs | __@f4b 2 years__, out of the 4 it will last
- @f5 What it should be worth when it comes back | ((@f5b=black $16,000))
--- @gu
# The $16,000 __@gu1* is guaranteed__
[left 38]
image guarantee-from-outside 1:1 w=480
[right]
big @g0 If the rack is worth less, // somebody __@g0b pays the difference__
list plain
- @g1 Panda Industries // __@g1b* guarantees it itself__
- @g2 Koala Inc. won't, so // __@g2b* an insurance company__ does
```

Here's the deal. [ti] Both customers signed the same one. [f1] Each rack cost Grizzly [f1b] $87,500 to make, [f2] and its fair value is [f2b] $100,000. [f3] The customer pays [f3b] $50,000 at the end of each year, [f4] for [f4b] 2 years, and the rack would last 4. [f5] Then it goes back to Grizzly, and it should still be worth [f5b] $16,000. [gu] In both leases, that $16,000 [gu1] is guaranteed. [g0] If the rack turns out to be worth less, somebody [g0b] pays Grizzly the difference. But the two leases differ on who makes that promise. [g1] Panda [g1b] guarantees it itself. [g2] Koala wouldn't do that, so [g2b] an insurance company does, one that isn't related to Grizzly.

## Which kind is each one? (kind)

```screen
# Will Grizzly Inc. __@ti get most of the rack's value back__?
stack max=100000 What it gets, in today's money, at 10%
- @r gray 86777 __@rb $86,777__ ;; Two payments of $50,000: 87%
- @g green 13223 __@gb $13,223__ ;; The $16,000 guarantee
- (mark) @m 90000 90%
text @su Together: __@su1 $100,000, the rack's whole fair value__
--- @wh
# So __@wh1 whose promise__ counts?
buckets h=200
- @sa ![signing] Sales-type
  - @sa1 Only __@sa2* the customer's__ own promise
- @da ![insurance] Direct financing
  - @da1 The customer's, __@da2* or an outsider's__
  - @da3 And you will __@da4* probably be paid__
--- @wi
# That one promise __@wi1 decides the kind of lease__
table The lease with | Sales-type test | Direct financing test | So the lease is
- @pa Panda Industries | @pa1 __@pa1b 100%__ | | @pa2 __@pa2b* Sales-type__
- @ko Koala Inc. | @ko1 __@ko1b=yellow 87%__ | @ko2 __@ko2b 100%__ | @ko3 __@ko3b* Direct financing__
```

Now, what kind of lease is each one? The usual test is whether Grizzly [ti] gets back 90% of the rack's value, or more. The rate built into this lease is 10%. [r] At that rate, the two payments are worth [rb] $86,777 today. [m] That's about 87% of the rack, so it isn't enough. [g] The guarantee is worth another [gb] $13,223. [su] Together, they come to [su1] exactly $100,000. [wh] So it all depends on [wh1] whose promise you may count. [sa] For a sales-type lease, [sa1] you count only what [sa2] the customer promises. [da] For direct financing, [da1] you can also count a promise from [da2] an outsider. [da3] But there's a second test: you also have to expect that you'll [da4] probably be paid. [wi] That one promise [wi1] decides it. [pa] Panda made it, [pa1] so that lease gets to [pa1b] 100% on the first test. [pa2] It's [pa2b] sales-type. [ko] With Koala, an insurer made it. [ko1] That lease only gets to [ko1b] 87%, so it's not sales-type. It fails the other sales-type tests, too. [ko2] But on the next test, the insurer's promise counts, [ko2b] and it's at 100%. Grizzly expects to be paid, [ko3] so that's [ko3b] direct financing.

## Panda Industries: it is a sale (day1p)

```screen
# With Panda Industries, __@ti Grizzly Inc. has made a sale__
[left 38]
image sale-in-disguise 1:1 w=460
[right]
list plain
- @a1 The rack __@a1b leaves the books__
- @a2 In its place is the __@a2b* net investment in the lease__
- @a3 That is everything it will get, __@a3b in today's money__
--- @jo
# The profit is in __@jo1 the very first entry__
journal January 1, Year 1
- @a Dr __@ab Net investment in lease__ | 100,000
- @b Cr __@bb Inventory__ | 87,500
- @c Cr __@cb* Selling profit__ | 12,500
--- @as
# It is as if __@as1 Panda Industries took out a loan__
cards h=230
- @as2 ![friend-loan] It borrows // __@as2b $100,000__
- @as3 ![servers] It buys // __@as3b the rack__
- @as4 ![january-payment] It pays back // __@as4b with interest__
--- @is
# On the income statement, __@is1 show both sides of the sale__
statement Grizzly Inc. ;; Income Statement, Year 1 (part) | Amount
- @i1 __@i1b Sales revenue__ | $100,000
- @i2 __@i2b Cost of goods sold__ | (87,500)
- @i3 (total) __@i3b=arrow Selling profit__ | ((@i3c $12,500))
```

Start with Panda, on January 1. [ti] If this is a sale, treat it like one. [a1] The rack [a1b] leaves Grizzly's books. [a2] In its place, Grizzly has a [a2b] net investment in the lease. [a3] That's everything it's going to get, [a3b] in today's money. [jo] So here's [jo1] the first entry. [a] Debit [ab] the net investment for $100,000. [b] Credit [bb] inventory for $87,500, which is what the rack cost. [c] The difference is [cb] the profit, $12,500, right there on the first day. [as] Think of it as if [as1] Panda had taken out a loan. [as2] It [as2b] borrows $100,000 from Grizzly, [as3] buys [as3b] the rack with it, [as4] and then pays the money back, [as4b] with interest. [is] Grizzly makes these racks for a living, so its income statement [is1] shows both sides of the sale. [i1] There's [i1b] $100,000 of sales revenue, [i2] and [i2b] $87,500 of cost of goods sold. [i3] The profit [i3b] is the same [i3c] $12,500.

## Panda Industries: then it earns interest (yearsp)

```screen
# After that, __@ti it is a loan at 10%__
table Panda Industries | Interest, at 10% | Payment | Net investment
- @s January 1, Year 1 | | | ((@sb=black $100,000))
- @y1 Year 1 | @i1 ((@i1b $10,000)) | @p1 ((@p1b=black $50,000)) | @b1 ((@b1b=black 60,000))
- @y2 Year 2 | @i2 ((@i2b 6,000)) | @p2 ((@p2b=black 50,000)) | @b2 ((@b2b 16,000))
--- @en
# Each payment __@en1 covers the interest first__
journal December 31, Year 1
- @e1 Dr __@e1b Cash__ | 50,000
- @e2 Cr __@e2b* Interest income__ | 10,000
- @e3 Cr __@e3b Net investment in lease__ | 40,000
--- @ba
# At the end, __@ba1 the rack comes back__
[left 34]
image machine-comes-back 1:1 w=420
[right]
journal December 31, Year 2
- @v1 Dr __@v1b Equipment__ | 16,000
- @v2 Cr __@v2b Net investment in lease__ | 16,000
eq @v3 $12,500 | @v4 + $16,000 | @v5 = ((@v5+0.3 $28,500))
text @v6 Profit and interest __@v6b* together__
```

From then on, it's like [ti] any loan. [s] Grizzly has [sb] $100,000 out. [y1] In Year 1, [i1] it earns [i1b] $10,000 of interest. [p1] Panda pays [p1b] $50,000, [b1] and that leaves [b1b] $60,000. [y2] In Year 2, 10% of $60,000 [i2] is [i2b] $6,000. [p2] Panda pays another [p2b] $50,000, [b2] and what's left is [b2b] $16,000. [en] Here's the entry for Year 1. Each payment [en1] covers the interest first. [e1] So debit [e1b] cash for $50,000. [e2] Credit [e2b] interest income for $10,000. [e3] The other $40,000 [e3b] brings the net investment down. [ba] After two years, [ba1] the rack comes back. The balance is $16,000, which is exactly what Panda guaranteed. [v1] So Grizzly moves it [v1b] into equipment, [v2] and the net investment [v2b] is gone. How much did it make in all? [v3] $12,500 on the first day, [v4] and $16,000 of interest. [v5] That's $28,500 [v6] [v6b] on this lease.

## Koala Inc.: the profit waits (day1k)

```screen
# With Koala Inc., Grizzly Inc. __@ti acts like a lender__
[left 38]
image banker 1:1 w=460
[right]
big @l1 A lender makes __@l1b=yellow no profit__ // by handing over money
list plain
- @l2 So the $12,500 is __@l2b* deferred__
- @l3 It is __@l3b taken off the net investment__
--- @st
# So the __@st0 net investment__ starts out smaller
stack max=100000 The rack's fair value: $100,000
- @n gray 87500 __@nb $87,500__ ;; Net investment
- @d green 12500 __@db $12,500__ ;; Deferred profit
--- @ej
# So there is __@ej1=yellow no profit__ in the first entry
journal January 1, Year 1
- @a Dr __@ab Net investment in lease__ | 87,500
- @b Cr __@bb Inventory__ | 87,500
```

Now Koala. The rack is gone here, too. But this time, Grizzly [ti] acts like a lender. [l1] And a lender makes [l1b] no profit just by handing over the money. [l2] So the $12,500 is [l2b] deferred, which means it has to wait. [l3] It doesn't get a line of its own. It's just [l3b] taken off the net investment. [st] [n] So that [st0] starts at [nb] $87,500, and not at $100,000. [d] The difference is [db] the deferred profit. [ej] [a] Debit [ab] the net investment for $87,500, [b] and credit [bb] inventory for the same amount. There's [ej1] no profit anywhere in it.

## Where the profit is hiding (rate)

```screen
# Pay less, get the same cash: __@ti* you earn a higher rate__
[left 38]
image rate-finder 1:1 w=460
[right]
buckets
- @m1 Panda Industries
  - @m1a On the books: __@m1b $100,000__
  - @m1c It earns __@m1d 10%__
- @m2 Koala Inc.
  - @m2a On the books: __@m2b $87,500__
  - @m2c It earns __@m2d=yellow more__
--- @tb
# Find the rate that __@tb1 makes the cash worth $87,500__
table Koala Inc.'s lease | Cash | Worth at 10% | Worth at 20%
- @c Year 1: the rent | $50,000 | @t1 $45,455 | @r1 $41,667
- @e Year 2: the rent and the rack | 66,000 | @t2 54,545 | @r2 45,833
- (total) @t3 Together | | @t3 ((@t3b=black $100,000)) | @r3 ((@r3b $87,500))
text @gv A problem would __@gv1 give you the 20%__
text @x The profit is hiding __@x1* in that rate__
```

So where does the profit go? The cash from Koala is the same as the cash from Panda. [m1] On Panda's lease, Grizzly has [m1a] [m1b] $100,000 on the books, [m1c] and it earns [m1d] 10%. [m2] On Koala's, it has only [m2a] [m2b] $87,500. If you put in less, and you get back the same, [ti] [m2c] you're earning [m2d] a higher rate. [tb] So you need the rate that [tb1] makes this cash worth $87,500. [c] In Year 1, it's $50,000 of rent. [e] In Year 2, it's $66,000: the rent again, and a rack that's good for $16,000. [t1] [t2] At 10%, that [t3] is worth [t3b] $100,000 today. [r1] [r2] At 20%, [r3] it's worth [r3b] $87,500. [gv] You can't work that rate out on a simple calculator, so a problem would [gv1] give it to you. [x] And that's where the profit is hiding, [x1] in that rate.

## Koala Inc.'s two years (try)

```screen
# Now __@ti do the same schedule__ at 20%
table Koala Inc. | Interest, at 20% | Payment | Net investment
- @s January 1, Year 1 | | | ((@sb=black $87,500))
- @a1 Year 1 | @a1i ((@a1j $17,500)) | @a1p ((@a1q=black $50,000)) | @a1b ((@a1c=black 55,000))
- @a2 Year 2 | @a2i ((@a2j 11,000)) | @a2p ((@a2q=black 50,000)) | @a2b ((@a2c 16,000))
text @nt It ends at $16,000, __@nt1* as it should__
--- @tot
# Add up __@tot1 what each lease earned__
cap Koala Inc.
eq @q1 $17,500 | @q1+0.8 + $11,000 | @q2 = ((@q2+0.3 $28,500))
small Interest in Year 1, and in Year 2
cap Panda Industries
eq @q3 $12,500 | @q4 + $16,000 | @q5 = ((@q5+0.3 $28,500))
small Profit on day one, and interest in both years
```

Now [ti] do the same schedule, at 20%. [s] Koala's balance starts at [sb] $87,500. [a1] In Year 1, [a1i] 20% of that is [a1j] $17,500. [a1p] Koala pays [a1q] $50,000, [a1b] and that leaves [a1c] $55,000. [a2] In Year 2, [a2i] 20% of $55,000 is [a2j] $11,000. [a2p] Koala pays [a2q] $50,000 again, [a2b] and that leaves [a2c] $16,000. [nt] That's what the insurer guaranteed, [nt1] so it ends where it should. [tot] Now add up [tot1] what each lease earned. [q1] Koala's made $17,500 and $11,000 of interest. [q2] That's $28,500. [q3] Panda's made $12,500 of profit, [q4] and $16,000 of interest. [q5] That's $28,500, too, to the dollar.

## Now, or later (compare)

```screen
# The same $28,500, __@ti at different times__
svg h=610
<rect x="0" y="4" width="30" height="30" fill="var(--tint)" /><rect x="0" y="4" width="30" height="5" fill="var(--green)" /><text x="46" y="32">Profit</text><rect x="210" y="4" width="30" height="30" fill="var(--track)" /><rect x="210" y="4" width="30" height="5" fill="var(--quiet)" /><text x="256" y="32">Interest, at 10%</text>
<column x="30" y="199" width="130" height="221" class="green" data-at="d1" /><text data-at="d1" x="95" y="179" text-anchor="middle" font-weight="500" ring="d1b">$12,500</text>
<text x="95" y="476" text-anchor="middle" class="ax">Day one</text>
<column x="230" y="243" width="130" height="177" class="gray" data-at="p1" /><text data-at="p1" x="295" y="223" text-anchor="middle">$10,000</text>
<text x="295" y="476" text-anchor="middle" class="ax">Year 1</text>
<column x="430" y="314" width="130" height="106" class="gray" data-at="p2" /><text data-at="p2" x="495" y="294" text-anchor="middle">$6,000</text>
<text x="495" y="476" text-anchor="middle" class="ax">Year 2</text>
<text data-at="d2" x="830" y="400" text-anchor="middle" ring="d2b">$0</text>
<text x="830" y="476" text-anchor="middle" class="ax">Day one</text>
<column x="930" y="243" width="130" height="177" class="gray" data-at="k1" /><text data-at="k1" x="1080" y="347">$10,000</text><text data-at="kt" x="995" y="90" text-anchor="middle" ring="kt">$17,500</text>
<column x="930" y="110" width="130" height="133" class="green" data-at="k1p" /><text data-at="k1p" x="1080" y="192" font-weight="500" hl="k1q">$7,500</text>
<text x="995" y="476" text-anchor="middle" class="ax">Year 1</text>
<column x="1260" y="314" width="130" height="106" class="gray" data-at="k2" /><text data-at="k2" x="1410" y="383">$6,000</text>
<column x="1260" y="225" width="130" height="89" class="green" data-at="k2p" /><text data-at="k2p" x="1410" y="285" font-weight="500" hl="k2q">$5,000</text>
<text x="1325" y="476" text-anchor="middle" class="ax">Year 2</text>
<path d="M0 421H590M740 421H1560" stroke="var(--text)" stroke-width="3" />
<text x="295" y="546" text-anchor="middle" font-weight="500">Panda Industries</text><text x="1150" y="546" text-anchor="middle" font-weight="500">Koala Inc.</text>
<text data-at="sm!" data-fx="fade" x="1560" y="32" text-anchor="end" hl="sm2">$7,500 + $5,000 = $12,500</text>
<text data-at="ii" x="1150" y="596" text-anchor="middle" class="ax" hl="ii2*">All of it is interest income</text>
```

Here are the two leases, side by side. [d1] With Panda, the whole profit is there [d1b] on day one. [p1] After that, there's only interest, $10,000, [p2] and then $6,000. [d2] With Koala, there's [d2b] nothing on day one. But look at Year 1, where [kt] the interest is $17,500. [k1] $10,000 of that is what the lease would've earned at 10%, [k1p] and [k1q] $7,500 is profit coming in. [k2] In Year 2, there's $6,000 again, [k2p] and [k2q] $5,000 of profit. [sm] Put the two together, and [sm2] there's our $12,500. It just came [ti] at a different time. [ii] And on the income statement, all of Koala's is called [ii2] interest income.

## When nobody guarantees it (residual)

```screen
# What if __@ti nobody guarantees__ the $16,000?
[left 38]
image shrug 1:1 w=460
[right]
list plain
- @h1 Say the rack lasts only __@h1b 2.5 years__
- @h2 2 of those years is 80%, // so it is __@h2b* still sales-type__
- @h3 Grizzly Inc. __@h3b still expects $16,000__ // at the end
- @h4 That is an __@h4b* unguaranteed residual__
--- @ni
# It is still __@ni1 in the net investment__
stack max=100000 Net investment: $100,000
- @n1 gray 86777 __@n1b $86,777__ ;; Lease receivable: the payments
- @n2 green 13223 __@n2b $13,223__ ;; Residual
eq @n3 $86,777 + $13,223 | @n3+0.5 = ((@n3+0.8 $100,000))
--- @re
# You haven't sold it, so __@re1* leave it out of both__
stack max=100000 Fair value: $100,000
- @u1 gray 86777 __@u1b $86,777__ ;; Revenue
- @u2 green 13223 __@u2b $13,223__ ;; Residual
stack max=100000 Cost: $87,500
- @u3 gray 74277 __@u3b $74,277__ ;; Cost of goods sold
- @u4 green 13223 __@u4b $13,223__ ;; Residual
eq @u5 $86,777 | @u5+0.6 - $74,277 | @u6 = ((@u6+0.3 $12,500))
```

Now change a fact. What if [ti] nobody guarantees the $16,000? [h1] And say that the rack would last only [h1b] two and a half years. [h2] The lease covers 80% of that, which is most of the rack's life, so it's [h2b] still sales-type. [h3] And Grizzly [h3b] still expects the rack to be worth $16,000 when it comes back. [h4] That's called [h4b] an unguaranteed residual. [ni] It's still [ni1] in the net investment. [n1] There's [n1b] $86,777 for the payments, called the lease receivable, [n2] and [n2b] $13,223 for the residual. [n3] Together, they're still $100,000. [re] But Grizzly is getting that part of the rack back, so it hasn't sold it. [re1] You leave it out of both the revenue and the cost. [u1] Revenue is only the payments, [u1b] $86,777. [u2] The residual, [u2b] $13,223 in today's money, stays out. [u3] Take the same [u4] [u4b] $13,223 out of the cost, [u3b] and $74,277 is left. [u5] Subtract the cost from the revenue, [u6] and the profit is still $12,500.

## Losses, costs, and doubts (details)

```screen
# A loss __@ti=yellow never waits__
[left 38]
image share-drop 1:1 w=440
[right]
big @l The rack cost __@lb more than // its fair value__
list plain
- @l1 Sales-type: __@l1b a loss on day one__
- @l2 Direct financing: __@l2b* a loss on day one, too__
--- @cm
# What about __@cm1 a commission__ to get the lease?
[left 38]
image commission-win 1:1 w=440
[right]
buckets
- @c0 Sales-type
  - @c1 An expense now, // __@c1b if there is a // profit or a loss__
- @c2 Direct financing
  - @c3 __@c3b* Added to the // net investment__
--- @fp
# What if the first rent is due __@fp1 on day one__?
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @fp2 It lowers the net investment __@fp3 right away__
- @fp4 Year 1's interest is __@fp5* only on what is left__
--- @do
# What if __@do1 you doubt that you'll be paid__?
[left 34]
image worried 1:1 w=420
[right]
text @w1 A sales-type lease is __@w1b still sales-type__
text @w2 But the rack __@w2b* stays on the books__
journal Each payment, for now
- @w3 Dr __@w3b Cash__ | 50,000
- @w4 Cr __@w4b* Deposit liability__ | 50,000
```

A few more facts can change that first entry. [l] What if the rack had cost [lb] more than it's worth? Then there's a loss, and a loss [ti] never waits. [l1] In a sales-type lease, it goes to income [l1b] on day one. [l2] In direct financing, [l2b] it does, too. [cm] What if Grizzly pays [cm1] a commission to get the lease? [c0] In a sales-type lease, [c1] it's an expense right away, [c1b] as long as there's a profit or a loss. [c2] In direct financing, [c3] it's [c3b] added to the net investment. [fp] What if the first payment comes [fp1] on day one? [fp2] Then it lowers the net investment [fp3] right away. [fp4] So in Year 1, you earn interest [fp5] only on what's left. [do] And what if [do1] you doubt that the customer will pay? Then it can't be direct financing at all. [w1] A sales-type lease [w1b] is still sales-type, [w2] but the rack [w2b] stays on your books, and there's no profit yet. [w3] When a payment comes in, debit [w3b] cash, [w4] and credit [w4b] a deposit liability. It waits there until you can expect to be paid, or the contract ends.

## Both leases (recap)

```screen
# The same lease, __@ti except for the profit__
recap
- @k1 :server: The asset | @k1b __@k1c* Off the books__, in both
- @k2 :handshake: Sales-type | @k2b __@k2c* Profit on day one__, then interest
- @k3 :landmark: Direct financing | @k3b Profit deferred, so __@k3c* a higher rate__
- @k4 :calendar-days: Each payment | @k4b __@k4c* Interest first__, then the balance
- @k5 :undo-2: At the end | @k5b The balance is __@k5c* the residual__
- @k6 :circle-help: No guarantee | @k6b Out of __@k6c* revenue and cost__
```

Let's put them together. [ti] [k1] The asset goes [k1b] [k1c] off the books in both. [k2] In a sales-type lease, [k2b] [k2c] the profit is there on day one, and you earn interest after that. [k3] In a direct financing lease, [k3b] the profit makes the net investment smaller, so [k3c] the rate is higher. [k4] Each payment [k4b] covers [k4c] the interest first, and the rest brings the balance down. [k5] When the lease is over, [k5b] what's left is [k5c] the residual. [k6] And if nobody guarantees that, [k6b] you leave it out of [k6c] both the revenue and the cost.

## Where to go next (outro)

[links] So Grizzly didn't make a bad deal with Koala. It made the same deal, and it waits for its money. [next] In the next video, a company sells its own building on Monday, and on Tuesday, everybody's back at the same desk. [date] Until then, take care.
