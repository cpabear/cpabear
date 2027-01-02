---
number: 10.10
title: Principal or agent, // consignment, bill-and-hold, // and repurchase
subtitle: Do not ask where the goods are. Ask who controls them
bear: scale
voice: Brendon
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## Whose bikes are these? (hook)

```screen
# A sale needs __@ti0* a customer in control__
[left 40]
image bike-line 1:1 w=500
[right]
big @m0 Grizzly Inc. __@m1b makes bikes__
text @m2 On December 31, which ones // __@m2b has it sold__?
--- @bk
# Which of these bikes has __@ti1 Grizzly Inc. sold__?
svg h=640
<building x="0" y="10" width="680" height="450" /><g data-at="h1"><icon name="bicycle" x="104" y="260" size="96" /><icon name="bicycle" x="222" y="260" size="96" /><icon name="bicycle" x="340" y="260" size="96" /><icon name="bicycle" x="458" y="260" size="96" /><icon name="bicycle" x="576" y="260" size="96" /><icon name="bicycle" x="104" y="342" size="96" /><icon name="bicycle" x="222" y="342" size="96" /><icon name="bicycle" x="340" y="342" size="96" /><icon name="bicycle" x="458" y="342" size="96" /><icon name="bicycle" x="576" y="342" size="96" /></g><text x="340" y="528" text-anchor="middle" font-weight="500">10 bikes in a shop across town</text>
<building x="900" y="10" width="680" height="450" /><g data-at="h2"><icon name="bicycle" x="1004" y="96" size="96" /><icon name="bicycle" x="1122" y="96" size="96" /><icon name="bicycle" x="1240" y="96" size="96" /><icon name="bicycle" x="1358" y="96" size="96" /><icon name="bicycle" x="1476" y="96" size="96" /><icon name="bicycle" x="1004" y="178" size="96" /><icon name="bicycle" x="1122" y="178" size="96" /><icon name="bicycle" x="1240" y="178" size="96" /><icon name="bicycle" x="1358" y="178" size="96" /><icon name="bicycle" x="1476" y="178" size="96" /><icon name="bicycle" x="1004" y="260" size="96" /><icon name="bicycle" x="1122" y="260" size="96" /><icon name="bicycle" x="1240" y="260" size="96" /><icon name="bicycle" x="1358" y="260" size="96" /><icon name="bicycle" x="1476" y="260" size="96" /><icon name="bicycle" x="1004" y="342" size="96" /><icon name="bicycle" x="1122" y="342" size="96" /><icon name="bicycle" x="1240" y="342" size="96" /><icon name="bicycle" x="1358" y="342" size="96" /><icon name="bicycle" x="1476" y="342" size="96" /></g><text x="1240" y="528" text-anchor="middle" font-weight="500">20 in Grizzly Inc.'s own warehouse</text>
<g data-at="h3!"><text x="340" y="610" text-anchor="middle" style="font-size:54px" font-weight="500" hl="h3b=yellow">Not sold</text></g>
<g data-at="h4!"><text x="1240" y="610" text-anchor="middle" style="font-size:54px" font-weight="500" hl="h4b">Sold</text></g>
--- @wh
# Do not ask __@as1=yellow where the bikes are__
cards h=270
- @wh1 ![bike-shop] In a shop ;; Still __@wh1b Grizzly Inc.'s bikes__
- @wh2 ![tagged-bikes] In its own warehouse ;; Already __@wh2b the customer's bikes__
text @as2 Ask __@as2b* who controls them__
--- @gr
# Groupon's 2010 revenue, __@ti2=yellow reported twice__
logo groupon
stack max=713 In June 2011: __@g1b $713 million__
- @g1 gray 713 __@g1c Everything__ its customers paid
stack max=713 In September 2011: __@g2b* $313 million__
- @g2 green 313 __@g2c Only the part__ it kept
small Groupon's Form S-1 (June 2011) and its amendment of September 23, 2011
```

You can record a sale only when [ti0] the customer controls the goods. That sounds easy, until you walk into a warehouse. [m0] Grizzly Incorporated [m1b] makes bikes. [m2] It's December 31, and it needs to know which ones [m2b] it has sold. [bk] [h1] There are 10 bikes in a shop across town, [h2] and 20 more in Grizzly's own warehouse. Which of them has [ti1] Grizzly sold? [h3] The 10 in the shop [h3b] aren't sold. [h4] The 20 in its own warehouse [h4b] are. [wh] That sounds backward, as long as you ask [as1] where the bikes are. [wh1] The ones in the shop are still [wh1b] Grizzly's. [wh2] The ones in the warehouse already belong to [wh2b] a customer. [as2] So ask [as2b] who controls them. Control also decides how big a sale is. [gr] Look at Groupon, which sells coupons for restaurants and shops. [g1] In June 2011, it said that its revenue for 2010 was [g1b] $713 million, [g1c] everything that its customers had paid. [g2] In September, it [ti2] changed that to [g2b] $313 million, [g2c] only the part that it kept. [title] In this video, we'll see why, and [agent] whose sale it is when you sell for somebody else. Then we'll look at [consign bristol] goods in someone else's shop, [hold] goods that are sold but still in your warehouse, and [buyback put] a sale with a promise to buy the goods back.

## Selling for somebody else (agent)

```screen
# Groupon was __@ti1 only an agent__
logo groupon
[left 40]
image coupon-meal 1:1 w=500
[right]
text @q "we are acting as __@ql=line an agent of the merchant__ // in the transaction."
list plain
- @qa The restaurant __@qa2 makes the meal__
- @qb Groupon __@qb2 finds the customer__
small From its September 2011 filing, under older revenue rules
--- @rule
# Do you __@ti2* control it before the customer__ does?
buckets h=200
- @r2 ![warehouse] Yes: you are the principal
  - @r2 Revenue is __@r2b* the whole price__
- @r3 ![bike-website] No: you are an agent
  - @r3 Revenue is __@r3b* only your fee__
--- @signs
# A bike from Kodiak Partners, __@ti3 sold two ways__
table A $1,000 bike | Listed on the website | Bought first
- @s1 Who has to __@s1b deliver it__? | Kodiak Partners | Grizzly Inc.
- @s2 Who loses if __@s2b nobody buys it__? | Kodiak Partners | Grizzly Inc.
- @s3 Who __@s3b sets the price__? | Kodiak Partners | Grizzly Inc.
- @s4 (total) So Grizzly Inc. is | __@s4b* The agent__ | @s5 __@s5b* The principal__
--- @inc
# The same price, but __@ti4 not the same revenue__
table Grizzly Inc. | As the agent | As the principal
- @i1 Revenue | ((@i1b $200)) | @i2 ((@i2b $1,000))
- @i1 Cost of the bike | 0 | @i3 ((@i3b=black (700)))
- @i4 (double) Gross profit | $200 | @i4 $300
text @i1c The agent's commission is __@i1d 20%__ of the $1,000
--- @en
# Collecting the cash __@ti5=yellow does not make it your sale__
journal A listed bike is sold
- @e1 Dr __@e1b Cash__ | 1,000
- @e2 Cr __@e2b Payable to Kodiak Partners__ | 800
- @e3 Cr __@e3b Commission revenue__ | 200
--- @ub
# Uber says that __@ti6 most trips are not its own__
logo uber
stack max=193.5 Booked on Uber in 2025: __@u1b $193.5 billion__
- @u1 gray 193.5 __@u1c Rides, meals, and freight__
stack max=193.5 Uber's revenue: __@u2b $52 billion__
- @u2 green 52 For most trips, __@u2c only what it keeps__
text @u3 Where it provides the ride itself, __@u3b the whole fare__
small Uber's results for the fourth quarter of 2025, and its Form 10-K for 2025
```

So why did Groupon change its revenue? [q] It said that it was [ti1] acting as [ql] an agent of the merchant. [qa] The restaurant [qa2] makes the meal, [qb] and Groupon only [qb2] finds the customer. That was before today's standard, which asks one question. [rule] Do you [ti2] control the goods or the service before the customer does? [r2] If you do, you're the principal, and your revenue is [r2b] the whole price. [r3] If you only arrange the sale for somebody else, you're an agent, and your revenue is [r3b] just your fee. [signs] Back to Grizzly. Its website also has bikes from another maker, Kodiak Partners, and it sells them [ti3] two ways. Some are only listed there. Others, Grizzly buys first. How do you know who's in control? [s1] Ask who has to [s1b] deliver the bike, [s2] who loses money if [s2b] nobody buys it, [s3] and who [s3b] sets the price. For the listed bikes, it's always Kodiak, [s4] so Grizzly is [s4b] the agent. [s5] For the ones that it bought, Grizzly is [s5b] the principal. [inc] The customer pays $1,000 both times. [i1c] But the agent keeps only [i1d] a 20% commission, [i1] so its revenue is [i1b] $200. [i2] The principal has [i2b] [ti4] $1,000 of revenue, [i3] and the [i3b] $700 that it paid for the bike is a cost. [i4] The profits are close, but the revenue is five times as big. [en] And watch the cash. [e1] For a listed bike, Grizzly [e1b] collects the whole $1,000. [e2] But it [e2b] owes $800 of that to Kodiak, [e3] so only $200 is [e3b] revenue. [ti5] Collecting the money doesn't make it your sale. [ub] Uber can be either one. [u1] In 2025, people booked [u1b] $193.5 billion of [u1c] rides, meals, and freight on it, [u2] and its revenue was [u2b] $52 billion. It says that it doesn't control [ti6] most of the trips, so it records [u2c] only what it keeps. [u3] But in some places, it provides the ride itself, and there, it records [u3b] the whole fare.

## In somebody else's shop (consign)

```screen
# The 10 bikes in the shop are __@ti1 on consignment__
[left 38]
image bike-shop 1:1 w=480
[right]
big @c1 The shop __@c1b=yellow does not control them__
list numbers
- @c2 Grizzly Inc. controls each bike // __@c2b until a customer buys it__
- @c3 It can __@c3b take the bikes back__
- @c4 The shop does __@c4b not have to pay__ // for a bike that it has not sold
text @cn The shop is __@cnb the consignee__, and // Grizzly Inc. is __@cnc the consignor__
--- @jan
# In January, the shop __@ti2 sells six__
[left 40]
svg h=300 w=620
<many name="bicycle" count="10" across="5" x="0" y="20" size="96" step="118" green="6" data-at="jan" />
<text class="ax" x="0" y="290">6 sold, 4 still in inventory</text>
[right]
statement Grizzly Inc. ;; Income Statement | January
- @j1 Revenue, 6 at $1,000 | ((@j1b $6,000))
- @j2 Cost of goods sold | ((@j2b=black (3,600)))
- @j2g (total) Gross profit | $2,400
- @j3 __@j3c Commission expense__, 10% | ((@j3b=black (600)))
- @j4 (double) Operating profit | ((@j4b $1,800))
--- @ce
# What Grizzly Inc. records __@ti4 for the six bikes__
journal January
- @ce1 Dr __@ce1b Receivable from the shop__ | 5,400
- @ce2 Dr __@ce2b Commission expense__ | 600
- @ce3 Cr __@ce3b Revenue__ | 6,000
text @ce4 The cost of the six bikes __@ce4b leaves inventory__, too: $3,600
--- @bad
# What if it called this __@ti3=yellow a sale in December__?
table December's statements | Would be
- @b1 Revenue | __@b1b=yellow $10,000 too high__
- @b2 Gross profit | __@b2b=yellow $4,000 too high__
- @b2n Operating profit, after the 10% commission | __@b2nb=yellow $3,000 too high__
- @b3 Inventory | __@b3b=yellow $6,000 too low__
```

So why aren't the bikes in the shop sold? [c1] Because the shop [c1b] doesn't control them. [c2] Grizzly controls each bike [c2b] until a customer buys it. [c3] Grizzly can [c3b] take the bikes back, or send them to another shop. [c4] And the shop doesn't [c4b] have to pay for a bike that it hasn't sold. That's called [ti1] a consignment, and sending the bikes to the shop isn't a sale. [cn] On the exam, the shop is called [cnb] the consignee, and Grizzly is [cnc] the consignor. [jan] In January, the shop [ti2] sells six of them. [j1] Now Grizzly records [j1b] $6,000 of revenue, [j2] and what those six bikes cost it, [j2b] $600 each, [j2g] for $2,400 of gross profit. [j3] The shop keeps a 10% commission, [j3b] $600. That's [j3c] an expense, and it doesn't come off the revenue, because Grizzly is the principal here. [j4] So operating profit is [j4b] $1,800, and the other four bikes stay in Grizzly's inventory. [ce] Here's the entry for [ti4] those six. [ce1] The shop [ce1b] owes Grizzly $5,400, [ce2] because it keeps [ce2b] its $600. [ce3] And the credit is [ce3b] the full $6,000 of revenue, even if the shop hasn't paid yet. [ce4] The cost of the bikes [ce4b] leaves inventory, too. [bad] What if Grizzly had called it [ti3] a sale in December, when the bikes left? [b1] December's revenue would be [b1b] $10,000 too high, [b2] its gross profit [b2b] $4,000 too high, [b2n] or [b2nb] $3,000 after the 10% commission, [b3] and its inventory [b3b] $6,000 too low.

## Shipped, but not sold (bristol)

```screen
# Bristol Myers Squibb __@ti1 shipped early__, the SEC said
logo bristol-myers-squibb
[left 38]
image medicine 1:1 w=460
[right]
big @m0 To two wholesalers, in 2000 and 2001
list plain
- @m1 More medicine __@m1b=yellow than they needed yet__
- @m2 It paid their cost of __@m2b holding it__
- @m3 It __@m3b guaranteed a return__ on their money
- @m4 And it recorded __@m4b=yellow a sale on shipment__
--- @sec
# The SEC said this was __@ti2* like consignment__
logo bristol-myers-squibb
timeline 2000..2005
- @m5 year gray 2000..2002 Shipped in 2000 and 2001
- @n2 2003.2 w=480 __@n2b 2003__ ;; It restates its results
- @n3 2004.6 w=480 __@n3b 2004__ ;; It pays $150 million
big @n1 Recorded improperly, the SEC said: __@n1b=yellow $1.5 billion__
text @n4 The company settled __@n4b without admitting or denying__ it
text @n5 If you still carry the risk, delivery __@n5b* is not a sale__
small SEC press release 2004-105. __@n4c The rules were older__ than ASC 606.
```

This can happen without a shop, or the word consignment. [m0] The SEC said that in 2000 and 2001, Bristol Myers Squibb [ti1] sent its two biggest wholesalers [m1] more medicine than they [m1b] needed yet. [m2] To get them to take it, it covered their cost of [m2b] holding it, [m3] and it [m3b] guaranteed them a return on their money until they sold it. [m4] And it recorded all of that as [m4b] sales when it shipped. [sec] [m5] To the SEC, these deals were [ti2] like consignment, [n1] and [n1b] $1.5 billion of revenue had been recorded improperly. [n2] In [n2b] 2003, the company restated its results. [n3] In [n3b] 2004, it paid $150 million to settle, [n4] [n4b] without admitting or denying what the SEC said. [n4c] Those were older rules, but the answer is the same today. [n5] If you still carry the risk, delivery [n5b] isn't a sale.

## Sold, but still in your warehouse (hold)

```screen
# The 20 bikes in the warehouse __@ti1 have a buyer__
[left 38]
image unfinished-shop 1:1 w=480
[right]
big @d1 A rental company, for __@d1b $20,000__
list plain
- @d2 Its new building __@d2b=yellow is not finished__
- @d3 So it asked Grizzly Inc. __@d3b to hold them__
- @d4 This is called __@d4b* bill-and-hold__
--- @tst
# Pass __@ti2* all four__, and it is a sale now
[left 34]
image tagged-bikes 1:1 w=440
[right]
list numbers
- @t1 There is __@t1b a real reason__ to hold them
- @t2 They are __@t2b set aside__ for this customer
- @t3 They are __@t3b ready to go__ today
- @t4 Grizzly Inc. __@t4b cannot use them__, // or sell them to anyone else
text @t5 In December: __@t5b $20,000 of revenue__
--- @ch
# Now change __@ti3 one fact__
table What if... | Is it still a sale now?
- @x1 The bikes still need their brakes | __@x1b=yellow No__, they are not ready
- @x2 Grizzly Inc. may send them to another buyer | __@x2b=yellow No__, it still controls them
- @x3 The rental company has not paid yet | __@x3b* Yes__, payment is not a test
--- @stg
# Holding them may be __@ti4 a promise of its own__
stack max=20 The $20,000 price, split by __@stp standalone prices__
- @st1 green 19 __@st1b $19,000__ ;; The bikes: revenue now
- @st2 (hatch) 1 __@st2b $1,000__ ;; Storage
text @st3 Four months of storage: __@st3b $250 a month__
```

Now the 20 bikes in Grizzly's own warehouse. [d1] They [ti1] already have a buyer, a rental company that agreed to pay [d1b] $20,000. [d2] But its new building [d2b] isn't finished, [d3] so it asked Grizzly [d3b] to hold the bikes for now. [d4] That's called [d4b] bill-and-hold, and it's a sale today only if it passes [tst] [ti2] all four tests. [t1] There's [t1b] a real reason to hold the goods, like a customer with no room for them. [t2] The bikes are [t2b] set aside for this customer. [t3] They're [t3b] ready to go today. [t4] And Grizzly [t4b] can't use them, or sell them to anyone else. [t5] It passes all four, so it records [t5b] $20,000 of revenue in December. [ch] On the exam, look for [ti3] the fact that breaks one. [x1] If the bikes still need their brakes, [x1b] no. They aren't ready, so it's not a sale yet. [x2] If Grizzly may send them to another buyer, [x2b] no again. It still controls them. [x3] But what if the rental company hasn't paid yet? [x3b] Yes, it's still a sale. Payment isn't one of the four tests. [stg] And holding the goods may be [ti4] a separate promise, with a part of the price. Say that [stp] the standalone prices are [st1] $19,000 for the bikes, [st2] and [st2b] $1,000 for four months of storage. Then [st1b] $19,000 is revenue now, and the storage is revenue [st3] as the time goes by, [st3b] $250 a month.

## A promise to buy them back (buyback)

```screen
# Grizzly Inc. sells 50 bikes, and __@ti1 has to buy them back__
[left 38]
image bikes-back 1:1 w=480
[right]
big @a1 A dealer pays __@a1b $50,000__ today
list plain
- @a2 In a year, Grizzly Inc. __@a2b takes them all back__
- @a3 So the dealer __@a3b=yellow never controls them__
- @a4 It is __@a4b=yellow not a sale__
--- @two
# So what is it? __@ti2* Compare the two prices__
stack max=55 It buys them back for __@l1b $40,000__
- @l1 gray 40 $40,000 ;; Paid back
- @l2 green 10 __@l2b $10,000__ ;; Rent for the year: __@l3* a lease__
stack max=55 It buys them back for __@k1b $55,000__
- @k1 gray 50 $50,000 ;; Borrowed
- @k2 green 5 __@k2b $5,000__ ;; Interest: __@k3* a loan__
--- @j0
# The exam calls it __@ti3 a financing arrangement__
journal Grizzly Inc., day one
- @o1 Dr __@o1b Cash__ | 50,000
- @o2 Cr __@o2b Financing liability__ | 50,000
text @o3 No revenue, and the bikes __@o3b stay in its inventory__
--- @j9
# The loan __@ti4 a year later__
journal Grizzly Inc., one year later
- @o4 Dr __@o4b Interest expense__ | 5,000
- @o5 Dr __@o5b Financing liability__ | 50,000
- @o6 Cr __@o6b Cash__ | 55,000
```

One more kind of deal. [a1] A dealer pays Grizzly [a1b] $50,000 for 50 bikes. [a2] But the contract says that in a year, Grizzly [ti1] has to [a2b] buy them all back. [a3] The dealer has to give the bikes back, so it [a3b] never really controls them, [a4] and this [a4b] isn't a sale. [two] So what is it? [ti2] Compare the two prices. [l1] Say that Grizzly buys the bikes back for [l1b] $40,000. [l2] Then the dealer has paid [l2b] $10,000 to use them for a year. [l3] That's a lease. [k1] Now say that Grizzly pays [k1b] $55,000. [k2] Then it borrowed $50,000, and it's paying back [k2b] $5,000 more. [k3] That's a loan. [j0] The exam calls it [ti3] a financing arrangement. In the books, on day one, [o1] debit [o1b] cash for the $50,000, [o2] and credit [o2b] a financing liability. [o3] There's no revenue, and the bikes [o3b] stay in Grizzly's inventory. [j9] And [ti4] a year later, [o4] the extra $5,000 is [o4b] interest expense, [o5] and the [o5b] liability goes away, [o6] when Grizzly pays the [o6b] $55,000.

## When the customer can choose (put)

```screen
# Who gets to __@ti1 decide__?
table Who decides | Its name | How to tell
- @p1 Grizzly Inc. has to buy | __@p1b A forward__ | @p3 __@p3b Compare the prices__
- @p2 Grizzly Inc. may buy | __@p2b A call option__ | @p3 __@p3c Compare the prices__
- @p4 The dealer may sell them back | __@p4b* A put option__ | @p5 __@p5b=yellow What will the dealer do?__
--- @wd
# The dealer may send them back __@ti2 for $40,000__
buckets h=200
- @w1 ![coins-down] They will be worth $25,000
  - @w2 It __@w2b will send them back__
  - @w3 __@w3b* A lease__
- @w4 ![coins] They will be worth $45,000
  - @w5 It __@w5b has no reason to__
  - @w6 __@w6b* A sale with a right of return__
text @wx The exam's words: does it have __@wxb a significant economic incentive__?
--- @up
# What if it may send them back __@ti4 for $55,000__?
buckets h=200
- @y1 ![coins-down] They will be worth $45,000
  - @y1b It __@y1c will send them back__
  - @y2 __@y2b* A loan__
- @y3 ![coins] They will be worth $60,000
  - @y3b It __@y3c will keep them__
  - @y4 __@y4b* A sale with a right of return__
--- @frd
# Ford sells with a put option, and __@ti3 records leases__
logo ford
[left 38]
image new-sedan 1:1 w=480
[right]
text @f1 It sells cars to daily rental companies, // with a buyback "exercisable // __@f1b=line at the option of the customer."__
text @f2 "The transactions are accounted for // __@f2b=line as operating leases."__
small Ford's Form 10-K for 2025
```

There's one last question. [ti1] Who gets to decide? [p1] When Grizzly has to buy the bikes back, that's [p1b] a forward. [p2] When it may buy them back, that's [p2b] a call option. [p3] For both of those, you [p3b] compare [p3c] the two prices. [p4] But when it's the dealer who may sell them back, that's [p4b] a put option, [p5] and you ask what [p5b] the dealer will do. [wd] Say that the dealer may send the bikes back [ti2] for $40,000. [w1] If they'll be worth only $25,000 by then, [w2] of course it [w2b] will, [w3] so it's [w3b] a lease. [w4] If they'll be worth $45,000, [w5] it [w5b] has no reason to, [w6] so it's [w6b] a sale with a right of return. [wx] The exam calls that reason [wxb] a significant economic incentive. [up] And what if the price is [ti4] $55,000, more than the dealer paid? [y1] If the bikes will be worth only $45,000, [y1b] the dealer [y1c] will send them back, and get $5,000 more than it paid. [y2] That's [y2b] a loan. [y3] If they'll be worth $60,000, [y3b] it [y3c] will keep them, [y4] so again, it's [y4b] a sale with a right of return. [frd] Ford does this with real cars. [f1] It sells them to daily rental companies, and it agrees to buy them back [f1b] if the customer wants. That's a put option. [f2] So Ford doesn't record a sale. It records those deals [ti3] [f2b] as operating leases.

## The whole thing on one screen (recap)

```screen
# Who controls the goods?
recap
- @v1 :store: You control them first | @v1b __@z1* The whole price__
- @v2 :handshake: You only arrange the sale | @v2b __@z2* Only your fee__
- @v3 :truck: On consignment | @v3b Revenue __@z3* when the shop sells__
- @v4 :warehouse: Bill-and-hold | @v4b A sale if it passes __@z4* all four tests__
- @v5 :undo-2: You buy them back for less | @v5b __@z5* A lease__
- @v6 :banknote: For the same price, or more | @v6b __@z6* A loan__
```

Here's the whole thing. Don't ask where the goods are. Ask who controls them. [v1] If you control them before the customer does, [v1b] your revenue is [z1] the whole price. [v2] If you only arrange the sale, [v2b] it's [z2] only your fee. [v3] On consignment, [v3b] revenue waits until [z3] the shop sells. [v4] With bill-and-hold, [v4b] it's a sale now if it passes [z4] all four tests. [v5] If you have to buy the goods back for less, [v5b] it's [z5] a lease. [v6] For the same price or more, [v6b] it's [z6] a loan.

## Where to go next (outro)

[links] So the next time you see a row of new bikes in a shop window, ask yourself whose they really are. [next] In the next video, we'll look at what you still owe after a sale: returns, warranties, gift cards, and licenses.
