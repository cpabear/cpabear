---
number: 10.13
title: A customer who pays // early, late, or with goods
subtitle: How much of it is revenue?
bear: coffee
voice: Wren
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## When the payment isn't simple (hook)

```screen
# How much is revenue __@a0 when the payment is unusual__?
cards h=230
- @a1 ![hourglass] Paid late
- @a2 ![calendar] Paid early
- @a3 ![shares] Paid in shares
- @a4 ![supermarket] Money sent back
--- @ma
# One roaster, __@ma0 two prices__
[left 38]
image roastery 1:1 w=520
[right]
big Kodiak Roasters Inc. // sells a coffee roaster
list plain
- @b1 In cash today: __@b1b $200,000__
- @b2 Paid in two years: __@b2b=black $233,280__
- @b3 Is the second one a bigger sale? __@b3b=yellow No__
--- @st
# The rest is __@st0 interest__
stack max=233280 Paid in two years: $233,280
- @c1 green 200000 __@c1b* $200,000__ ;; The sale
- @c2 (hatch) 33280 __@c2b=yellow $33,280__ ;; Interest
```

Most customers pay in cash, when they get the goods. This video is about how much is revenue [a0] when the payment is unusual. [a1] A customer may pay long after the sale. [a2] Or long before it. [a3] Or with something that isn't cash, like shares of stock. [a4] And sometimes, the company sends money back to its customer. [ma] Here's an example. Kodiak Roasters makes coffee, and it sells the machines, too. [b1] A big coffee roaster costs [b1b] $200,000 in cash. [b2] But one customer will pay [ma0] in two years, and it'll pay [b2b] $233,280. [b3] Is that a bigger sale? [b3b] No, it's the same machine. [st] [c1] The sale is still [c1b] $200,000. [c2] The other [c2b] $33,280 [st0] is interest, because Kodiak waits two years for its money. [title] In this video, we'll see [time] when a payment has a loan inside it. We'll follow [late] the customer who pays late, [early] and one who pays early. We'll ask [skip] which rate to use, and when to skip it all. Then [stock] a customer pays in shares, [back] and Kodiak pays a customer.

## When there is a loan inside (time)

```screen
# Who is __@d0 lending to whom__?
buckets h=200
- @d1 ![note-for-cash] The customer pays late
  - @d2 The seller is __@d2b the lender__
  - @d3 It earns __@d3b* interest income__
- @d4 ![friend-loan] The customer pays early
  - @d5 The seller is __@d5b the borrower__
  - @d6 It has __@d6b* interest expense__
--- @nm
# It is called __@nm0 a significant financing component__
[left 38]
image loan 1:1 w=460
[right]
big @e1 Part of the payment is really __@e1b a loan__
list plain
- @e2 Take it out of the price
- @e3 Record it as __@e3b* interest__, year by year
- @e4 One year or less? You may __@e4b=yellow skip it__ // That is __@e5 a practical expedient__
```

When the payment and the goods are far apart, somebody is [d0] lending money. [d1] If the customer pays late, [d2] Kodiak is [d2b] the lender. It has delivered, and it's waiting. [d3] So it earns [d3b] interest income. [d4] If the customer pays early, it's the other way around. [d5] Now Kodiak is [d5b] the borrower. It has the cash, and it still owes the goods. [d6] So it has [d6b] interest expense. [nm] The rules call this [nm0] a significant financing component. [e1] That only means that part of the payment is really [e1b] a loan. [e2] So take the loan out of the price, [e3] and record it [e3b] as interest, year by year. [e4] There's one shortcut. If the two dates are a year apart or less, a company [e4b] may skip all of this. The exam calls that [e5] a practical expedient.

## The customer who pays late (late)

```screen
# A cafe chain __@f0 pays in two years__
timeline pad=0 0..2
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- @f1 0 ^ __@f1b Delivered__ ;; Cash price: $200,000
- @f2 2 ^ __@f2b Paid__ ;; $233,280
text @f3 That is __@f3b 8% a year__
--- @l1
# On the first day, record __@l10 the cash price__
[left 38]
image roastery 1:1 w=520
[right]
journal January 1, Year 1
- @g1 Dr Notes receivable | __@g1b 200,000__
- @g2 Cr Sales revenue | __@g2b* 200,000__
--- @l2
# Then the loan __@l20 earns interest__
table The note | Start | Interest, 8% | End
- @h1 Year 1 | $200,000 | @h1b __@h1b+0.2 $16,000__ | @h1c $216,000
- @h2 Year 2 | 216,000 | @h2b __@h2b+0.2 17,280__ | @h2c ((@h2c+0.3 $233,280))
text @h3 Year 2 earns interest __@h3b* on Year 1's interest__, too
--- @l3
# So there are __@l30 two lines__ on the income statement
statement Kodiak Roasters Inc. | Year 1 | Year 2
- @i1 Sales revenue | __@i1b $200,000__ | -
- @i2 Interest income | __@i2b 16,000__ | __@i2c 17,280__
text @i3 A sale of __@i3b=yellow $233,280__ would be __@i3c=yellow $33,280 too high__
--- @l4
# What if you know only __@l40 the later payment__?
[left 38]
image calculator-tape 1:1 w=460
[right]
big @j1 Work back to today
eq @j2 $233,280 | @j3 × 0.857339 | @j4 = ((@j4+0.3 $200,000))
small @j3 The present value of $1, at 8%, for two years
```

So let's follow the customer who pays late. It's a cafe chain. [f1] It gets the roaster [f1b] on January 1 of Year 1, when the cash price is $200,000. [f2] And it [f0] [f2b] pays $233,280 on the last day of Year 2. [f3] That works out to [f3b] 8% a year. [l1] On the first day, Kodiak records [l10] the cash price. [g1] Debit notes receivable [g1b] for $200,000, [g2] and credit sales revenue [g2b] for the same amount. [l2] Then the note [l20] earns interest. [h1] In Year 1, [h1b] 8% of $200,000 is $16,000. [h1c] Add it, and the chain owes $216,000. [h2] In Year 2, [h2b] 8% of that is $17,280. [h2c] And now the note has grown to $233,280, just what the chain pays. [h3] Look at Year 2. It earns interest [h3b] on Year 1's interest, too. [l3] So the income statement has [l30] two lines. [i1] The sale is [i1b] $200,000, all in Year 1. [i2] And interest income is [i2b] $16,000, [i2c] and then $17,280. [i3] If Kodiak recorded a sale of [i3b] $233,280, its revenue would be [i3c] $33,280 too high. [l4] The exam may give you [l40] only the later payment, and a factor. [j1] Then work back to today. [j2] Take $233,280, [j3] multiply it by the factor for 8% and two years, [j4] and you're back at $200,000.

## The customer who pays early (early)

```screen
# A hotel __@k0 pays two years early__
timeline pad=0 0..2
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- @k1 0 ^ __@k1b Paid__ ;; $150,000
- @k2 2 ^ __@k2b Delivered__ ;; The machines
text @k3 The seller's rate for a loan is __@k3b 6% a year__
--- @m1
# The cash is __@m10 not revenue yet__
[left 38]
image beach-hotel 1:1 w=500
[right]
journal January 1, Year 1
- @n1 Dr Cash | __@n1b 150,000__
- @n2 Cr Contract liability | __@n2b* 150,000__
text @n3 The seller still owes __@n3b the machines__
--- @m2
# The liability __@m20 grows with interest__
table What it owes | Start | Interest, 6% | End
- @o1 Year 1 | $150,000 | @o1b __@o1b+0.2 $9,000__ | @o1c $159,000
- @o2 Year 2 | 159,000 | @o2b __@o2b+0.2 9,540__ | @o2c ((@o2c+0.3 $168,540))
journal December 31, Year 1
- @o3 Dr __@o3b Interest expense__ | 9,000
- @o4 Cr __@o4b Contract liability__ | 9,000
--- @m3
# At delivery, __@m30 all of it is revenue__
[left 38]
image barista 1:1 w=500
[right]
journal December 31, Year 2
- @p1 Dr Contract liability | 168,540
- @p2 Cr Sales revenue | __@p2b* 168,540__
list plain
- @p3 That is __@p3b $18,540 more__ than the cash
- @p4 The hotel lent its money // __@p4b for two years__
--- @m4
# Early and late __@m40 go opposite ways__
table  | Pays late | Pays early
- @q1 Cash | $233,280 | $150,000
- @q2 Revenue | __@q2b* $200,000__ | __@q2c* $168,540__
- @q3 The difference | @q3b Interest income | @q3c Interest expense
text @q4 Paid early? __@q4b=yellow Don't discount the cash__. It is already today's money
```

Now turn it around. [k1] A new hotel [k1b] pays Kodiak $150,000 on the first day of Year 1. [k2] It won't open for two years, so it gets [k2b] its coffee machines [k0] at the end of Year 2. [k3] If Kodiak borrowed that money from a bank, it would pay [k3b] 6% a year. [m1] So is the $150,000 revenue? [m10] Not yet. [n1] Debit [n1b] cash, [n2] and credit [n2b] a contract liability, [n3] because Kodiak still owes [n3b] the machines. [m2] And every year, that liability [m20] grows with interest. [o1] In Year 1, [o1b] 6% is $9,000, [o1c] so Kodiak owes $159,000. [o2] In Year 2, [o2b] it's $9,540, [o2c] and that brings it to $168,540. [o3] Here's the entry for Year 1. Debit [o3b] interest expense, [o4] and credit [o4b] the contract liability. [m3] At the end of Year 2, the hotel gets its machines. [p1] Now the whole liability goes away, [p2] and it's [m30] all [p2b] revenue. [p3] That's [p3b] $18,540 more than the cash that came in. Does that seem odd? [p4] The hotel also let Kodiak use its money [p4b] for two years, and that's worth something. [m4] So early and late [m40] go opposite ways. [q1] Here's the cash, [q2] and here's the revenue. When the customer pays late, the revenue is [q2b] less than the cash. When it pays early, it's [q2c] more. [q3] The difference is [q3b] interest income in one, [q3c] and interest expense in the other. [q4] The usual mistake is to discount the $150,000. [q4b] Don't. That cash came in today, so it's already worth what it says.

## Which rate, and when to skip it (skip)

```screen
# Use the rate of __@r0 a separate loan__
[left 38]
image rate-finder 1:1 w=500
[right]
big @r1 What would a lender charge?
list plain
- @r2 On __@r2b the day the contract starts__
- @r3 With __@r3b the borrower's credit__ in mind
- @r4 Later, rates may move. // __@r4b* This one doesn't__
--- @sk
# Sometimes, __@sk0=yellow it isn't a loan__
table The gap in time | Why it isn't a loan
- @s1 A gift card, or points | @s1b The customer __@s1c decides when__
- @s2 A royalty on sales | @s2b Nobody knows the amount __@s2c until the sales happen__
- @s3 A builder's last 10% | @s3b It makes sure that __@s3c the work gets finished__
```

Which rate do you use? [r1] Ask what a lender would charge [r0] for a separate loan between these two. [r2] Use the rate on [r2b] the day the contract starts, [r3] and think about the credit of [r3b] whoever is borrowing. [r4] Interest rates may move later, but [r4b] this one doesn't. [sk] And sometimes, there's a long gap, and [sk0] it isn't a loan at all. [s1] Take a gift card, or points. [s1b] The customer [s1c] decides when to use them. [s2] Or take a royalty on sales. [s2b] Nobody knows the amount [s2c] until the sales happen. [s3] Or a customer may hold back the last 10% of a builder's price. [s3b] That's not to borrow money. It's to make sure that [s3c] the work gets finished.

## The customer who pays in shares (stock)

```screen
# A new chain pays with __@t0 its own shares__
[left 38]
image cafe 1:1 w=500
[right]
big @t1 Kodiak Roasters Inc. runs // its coffee bars __@t1b for a year__
list plain
- @t2 The year starts __@t2b on April 1__
- @t3 The chain pays with __@t3b 4,000 shares__
- @t4 The chain can't __@t4b take them back__
--- @u1
# The price is __@u10 the shares' fair value__
[left 38]
image shares 1:1 w=500
[right]
eq @v1 4,000 shares | @v2 × $25 | @v3 = ((@v3+0.3 $100,000))
list plain
- @v4 Use the value on __@v4b* the day the contract starts__
- @v5 The exam calls that __@v5b contract inception__
--- @u2
# Nine months are __@u20 done by December 31__
timeline pad=0 0..12
- @w1 span green 3..12 April to December
- @w2 12 ^ Year-end
eq @w3 $100,000 | @w4 × 9/12 | @w5 = ((@w5+0.3 $75,000))
text @w6 The other $25,000 is for next year: __@w6b a contract liability__
--- @u3
# Then the shares __@u30 go up to $32__
[left 38]
image share-price 1:1 w=460
[right]
table Year 1 | Amount
- @x1 Revenue, still at $25 | __@x1b* $75,000__
- @x2 Gain on the shares, // 4,000 × $7 | __@x2b $28,000__
text @x3 The gain is __@x3b=yellow not revenue__
--- @u4
# What if nobody can __@u40 value the shares__?
[left 38]
image no-price 1:1 w=460
[right]
list plain
- @y1 Then use the price // of __@y1b what the seller does__
- @y2 This service sells for __@y2b $96,000__ a year
- @y3 It is only __@y3b=yellow the second choice__
```

The next customer doesn't pay in cash at all. [t1] It's a new chain of cafes, and it hires Kodiak to run its coffee bars [t1b] for a year, [t2] starting [t2b] on April 1. [t3] And it pays [t0] with [t3b] 4,000 of its own shares, all on the first day. [t4] They're Kodiak's to keep, so the chain can't [t4b] take them back. [u1] So what's the price? It's [u10] the fair value of what Kodiak gets. [v1] That's 4,000 shares, [v2] at $25 each, [v3] or $100,000. [v4] Use the value on [v4b] the day that the contract starts. [v5] The exam calls that day [v5b] contract inception. [u2] [w1] The work runs from April, [w2] so at year-end, [u20] nine of the 12 months are done. [w3] Take the $100,000, [w4] and nine twelfths of it [w5] is $75,000 of revenue. [w6] The other $25,000 is for next year's work, so it's [w6b] a contract liability. [u3] But by December, the shares have [u30] gone up to $32. Does that change the revenue? [x1] No, [x1b] it's still $75,000, at $25 a share. [x2] The extra $7 on each of the 4,000 shares is [x2b] $28,000. [x3] That's a gain on an investment, and [x3b] not revenue. [u4] And what if nobody can [u40] put a value on the shares? [y1] Then look at [y1b] what Kodiak does for them. [y2] It charges other customers [y2b] $96,000 for a year of this, so that would be the price. [y3] But that's only [y3b] the second choice.

## When you pay your customer (back)

```screen
# Now the seller __@z0 sends money back__
[left 38]
image supermarket 1:1 w=520
[right]
big @z1 A chain buys __@z1b $800,000__ of coffee
list plain
- @z2 It gets back __@z2b $45,000__ // for a good place on its shelf
- @z3 And __@z3b $35,000__ for ads in its magazine
--- @q1b1
# What does the seller __@qb0 get for it__?
buckets h=190
- @aa1 ![grocery-aisle] The shelf: $45,000
  - @aa2 Nothing that it can // buy __@aa2b=yellow from anyone else__
  - @aa3 So it's __@aa3b* a price cut__
- @aa4 ![megaphone] The ads: $35,000
  - @aa5 Ads that are worth __@aa5b $25,000__
  - @aa6 The other __@aa6b=yellow* $10,000__ is a price cut
--- @ne
# So revenue is __@ne0 $745,000__
bridge h=380 $
- @bb1 (start) Coffee // sold | 800000
- @bb2 Shelf | -45000
- @bb3 Extra paid // for ads | -10000
- @bb4 (total) Revenue | ((@bb4b 745000))
--- @en
# One payment, __@en0 two debits__
journal Paid to the supermarket
- @cc1 Dr __@cc1b Sales revenue__ | 55,000
- @cc2 Dr __@cc2b Advertising expense__ | 25,000
- @cc3 Cr Cash | 80,000
text @cc4 No fair value for the ads? Then __@cc4b* all $80,000__ comes off revenue
--- @wn
# When does a price cut __@wn0 count__?
table The fee is promised | The coffee is sold | The cut counts
- @dd1 In November | @dd2 In December | @dd3 __@dd3b In December__
- @dd5 In January | @dd4 In December | @dd6 __@dd6b In January__
text @dd0 Use __@dd0b* the later date__
text @dd7 Paid with the seller's own shares? __@dd7b The same rule__
```

Last, the money that goes the other way. [z1] A supermarket chain buys [z1b] $800,000 of Kodiak's coffee. [z2] And Kodiak [z0] pays the chain [z2b] $45,000 for a good place on its shelves, [z3] and [z3b] $35,000 for ads in its magazine. [q1b1] So ask what Kodiak [qb0] gets for its money. Is it something distinct, that it could buy from somebody else? [aa1] A place on this chain's shelf isn't. [aa2] Nobody else [aa2b] can sell it. [aa3] So that's just [aa3b] a price cut. [aa4] The ads are different. Kodiak could buy ads in any magazine. [aa5] But these ads are worth only [aa5b] $25,000. [aa6] So the other [aa6b] $10,000 is a price cut, too. [ne] Start with [bb1] the $800,000 of coffee. [bb2] Take off the shelf fee, [bb3] and the extra that it paid for the ads. [bb4] That leaves [ne0] [bb4b] $745,000 of revenue. [en] Here's the entry, with [en0] two debits. [cc1] Debit [cc1b] sales revenue for $55,000, the two price cuts. [cc2] Debit [cc2b] advertising expense for the $25,000 that the ads are worth. [cc3] And credit cash for $80,000. [cc4] What if Kodiak can't tell what the ads are worth? Then [cc4b] the whole $80,000 comes off revenue. [wn] One more question. [wn0] When does a price cut count? [dd0] Use [dd0b] the later of two dates: the day of the sale, and the day that you promise the money. [dd1] Say that Kodiak promises the fee in November, [dd2] and sells the coffee in December. [dd3] The cut counts [dd3b] in December, with the sale. [dd4] But if it sells in December, [dd5] and promises the fee only in January, [dd6] then the cut counts [dd6b] in January. [dd7] And it's [dd7b] the same rule when Kodiak pays with its own shares instead of cash.

## All of it on one screen (recap)

```screen
# How much is __@re0 revenue__?
recap
- @re1 :clock: Paid late | @re1b The cash price, __@re1c* plus interest income later__
- @re2 :calendar: Paid early | @re2b The cash, __@re2c* plus the interest that builds up__
- @re3 :timer: A year or less | @re3b __@re3c* You may skip__ the interest
- @re4 :file-text: Paid in shares | @re4b Their value __@re4c* when the contract starts__
- @re5 :undo-2: Money sent back | @re5b A price cut, __@re5c* unless you get something distinct__
```

So [re0] how much is revenue? [re1] When the customer pays late, [re1b] it's the cash price, [re1c] and the interest is income of its own. [re2] When it pays early, [re2b] it's the cash, [re2c] plus the interest that builds up before you deliver. [re3] For a year or less, [re3b] [re3c] you may skip the interest. [re4] For shares, [re4b] use their value [re4c] when the contract starts. [re5] And money that you send back [re5b] is a price cut, [re5c] unless you get something distinct for it.

## Where to go next (outro)

[links] So when a payment looks unusual, ask what the same thing would cost in cash today. [next] In the next video, a customer changes its order when some of it is already delivered, and there are three ways to record that. [date] Now go and get yourself a coffee.
