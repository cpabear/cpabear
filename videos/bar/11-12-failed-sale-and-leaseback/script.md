---
number: 11.12
title: A sale and leaseback // that fails
subtitle: The building never left
bear: piggy
voice: Wren
spoken: shine
links: Leases: the chapter, its practice questions, and a simulation
---

## A million dollars, and no sale (hook)

```screen
# This is __@ti* a sale and leaseback__
[left 42]
image sells-and-stays 1:1 w=500
[right]
list plain
- @x1 Sell the building: __@x1b you get cash__
- @x2 Rent it right back: __@x2b you get to stay__
- @x3 But __@x3b=yellow* some of them fail__
--- @nu
# Did Grizzly Inc. just __@nu1 make $300,000__?
table Its building | Amount
- @a On the books | @a1 __@ab $700,000__
- @b Kodiak Partners pays | @b1 __@bb $1,000,000__
- (total) @c A gain? | @c1 __@cb=yellow $300,000__
text @d No. This sale __@db=yellow* doesn't count as a sale__
```

In [ti] a sale and leaseback, a company sells something, and rents it right back. [x1] It [x1b] gets cash for its building, [x2] and nobody has to move, [x2b] because it gets to stay. [x3] But some of these deals [x3b] fail, and that's what this video is about. [nu] Take Grizzly. [a] Its building is on the books for [a1] [ab] $700,000, [b] and Kodiak Partners pays [b1] [bb] $1,000,000 in cash. Grizzly rents it for the next 5 years. [c] So did it just [nu1] make [c1] [cb] $300,000? [d] No. It made nothing, because [db] this sale doesn't count as a sale. [title] In this video, we'll find out [test trucks] what went wrong, and [loan years] what Grizzly has to do with all that cash. [profit] We'll look at what it does to profit. [buyer ends] Then we'll go over to Kodiak, and to the day the lease ends. [price] And last, we'll see what the buyer does when a sale is real, but the price isn't.

## One line in the contract (test)

```screen
# A sale needs a buyer who __@ti gets control__
[left 38]
image key-not-handed-over 1:1 w=450
[right]
list plain
- @k1 The buyer decides __@k1b how it is used__
- @k2 It gets __@k2b what the building earns__
- @k3 And it can __@k3b* sell it__ to somebody else
--- @lx
# The lease looks fine, __@lx1 and one line doesn't__
table The leaseback | Result | The line
- @a 5 of the building's 20 years left | @a1 __@a1b 25%__ | @a2 75%
- @b Rent of __@b0 $80,000__ a year, worth __@b3 $336,989__ | @b1 __@b1b 34%__ | @b2 90%
- @c Grizzly Inc. may buy it back in Year 5 | @c1 __@c1b=yellow* For a fixed price__ | 
--- @wy
# A sale has to __@wy1* hand over control__
[left 38]
image half-a-key 1:1 w=450
[right]
list plain
- @d Kodiak Partners __@db paid for the building__
- @e But it can't sell it, or keep it, // __@eb=yellow as long as Grizzly Inc. can take it back__
- @f So it never got __@fb* control__
--- @ok
# One kind of buyback __@ok1 is allowed__
list numbers
- @g The price is __@gb what it's worth on that day__
- @h And you can easily __@hb buy another one like it__
text @i That can be true for a truck. __@ib=yellow It isn't for a building__
```

There's only a sale if the buyer [ti] gets control. And a deed alone isn't control. [k1] It means that the buyer decides [k1b] how the building gets used. [k2] It gets [k2b] what the building earns. [k3] And it can [k3b] sell it to somebody else. [lx] So look at the lease first. If this is a finance lease, Grizzly has never let go. [a] The lease covers 5 of the 20 years that the building has left, [a1] so [a1b] 25%. [a2] The usual line is 75. [b] The rent is [b0] $80,000 a year, and today, that's worth [b3] $336,989. [b1] It's [b1b] 34% of the price, [b2] and the line is 90. So the lease is fine. [c] But [lx1] there's one more line in the contract. When the lease ends, Grizzly may buy the building back, [c1] [c1b] for a fixed price. [wy] And that's the problem. [d] Kodiak [db] paid for the building. [e] But it can't sell it to somebody else, [eb] because Grizzly might want it back. [f] So Kodiak never got [fb] control, [wy1] and without that, there's no sale. [ok] Only one kind of buyback [ok1] is allowed. [g] The price has to be [gb] whatever the thing is worth on that day. [h] And there have to be others like it, [hb] that you can easily buy. [i] A truck can pass that. [ib] A building can't, because there's only one on that piece of land.

## The other way to fail (trucks)

```screen
# Polar Inc. sells its trucks, __@ti and keeps them__
[left 42]
image three-trucks 1:1 w=480
[right]
list plain
- @a The trucks will last __@ab 5 more years__
- @b Polar Inc. rents them back for __@bb 4__
- @c 4 out of 5 is 80%: __@cb=yellow* a finance lease__
- @d It never let go of them, so __@db* no sale__
```

Here's the other way to fail. Polar sells its delivery trucks to Kodiak, and [ti] rents them back. There's no buyback at all this time. [a] But the trucks will only last [ab] 5 more years, [b] and Polar is renting them for [bb] 4 of those. [c] That's 80%, so the leaseback is [cb] a finance lease. [d] Polar is going to use up nearly all that's left of them. So it never let go, [db] and this sale fails, too.

## It was a loan all along (loan)

```screen
# So what did __@ti the money__ do?
cards h=250
- @a ![office] The building ;; __@ab Stays on the books__ // and is depreciated
- @b ![borrow-from-own-company] The $1,000,000 ;; __@bb* A loan__, // not a price
- @c ![january-payment] The rent ;; __@cb Part interest__, // part repayment
--- @en
# On day one, there is __@en1 only this entry__
journal Grizzly Inc., January 1, Year 1
- @d Dr __@db Cash__ | 1,000,000
- @e Cr __@eb* Financial liability__ | 1,000,000
text @f There is __@fb=yellow no gain__
text @f2 There is __@f2b=yellow no right-of-use asset__, and __@f2c=yellow no lease liability__
--- @od
# Look at __@od1 the buyback price__
[left 40]
image bank-loan-on-the-building 1:1 w=460
[right]
list plain
- @g Borrow $1,000,000 at 6%
- @h Pay $80,000 a year, for 5 years
- @i You still owe __@ib* $887,258__
- @j And that is __@jb* the price to buy it back__
- @j2 They __@j2b priced it as a loan__
```

So what is this, if it isn't a sale? Kodiak gave Grizzly [ti] money, and Grizzly is going to pay it back. That's a loan. [a] The building [ab] stays on Grizzly's books, and Grizzly goes on depreciating it. [b] The $1,000,000 is [bb] a loan, and not a price. [c] And the rent isn't really rent. [cb] Part of it is interest, and the rest pays off the loan. [en] On day one, [en1] there's only one entry. [d] Cash [db] goes up by $1,000,000, [e] and so does [eb] a financial liability. [f] There's [fb] no gain. [f2] And there's [f2b] no right-of-use asset and [f2c] no lease liability, because there's no lease, either. You can't rent what you never sold. [od] And if you think that's harsh, look at [od1] the buyback price. [g] Say that you borrow $1,000,000 at 6%. [h] You pay $80,000 a year, for 5 years. [i] Then you still owe [ib] $887,258. [j] And that's exactly [jb] what Grizzly has to pay to get its building back. [j2] They called it a sale, but they [j2b] priced it as a loan.

## Every payment has two parts (years)

```screen
# The first $80,000 __@ti pays the interest first__
stack max=80000 What Grizzly Inc. pays for Year 1: $80,000
- @a green 60000 __@ab $60,000__ ;; Interest: 6% of $1,000,000
- @b gray 20000 __@bb $20,000__ ;; Pays off the loan
text @b2 Owed after Year 1: $1,000,000 - $20,000 = __@b2b $980,000__
--- @jo
# The entry says __@jo1=yellow nothing about rent__
journal Grizzly Inc., December 31, Year 1
- @c Dr __@cb Interest expense__ | 60,000
- @d Dr __@db Financial liability__ | 20,000
- @e Cr __@eb Cash__ | 80,000
text @f2 No rent expense, and __@f2b=yellow no lease expense__
--- @ke
# It still has the building, so __@ke1 it depreciates it__
journal Grizzly Inc., December 31, Year 1
- @f Dr __@fb* Depreciation expense__ | 35,000
- @f1 Cr __@f1b Accumulated depreciation__ | 35,000
text @f3 $700,000 ÷ __@f3b 20 years__, not the 5 years of the lease
--- @sc
# The loan __@sc1 gets smaller each year__
table Year | Owed at the start | Interest, 6% | Paid | Owed at the end
- @g 1 | $1,000,000 | $60,000 | $80,000 | __@gb $980,000__
- @h 2 | 980,000 | __@h1 58,800__ | 80,000 | __@hb 958,800__
- @i 3 | 958,800 | 57,528 | 80,000 | 936,328
- @i 4 | 936,328 | 56,180 | 80,000 | 912,508
- @j 5 | 912,508 | 54,750 | 80,000 | __@jb* 887,258__
```

Now it's the end of Year 1, and Grizzly pays its first $80,000. [ti] The interest comes first. [a] 6% of $1,000,000 is [ab] $60,000. [b] The other [bb] $20,000 pays off some of the loan, [b2] so now Grizzly owes [b2b] $980,000. [jo] So in the entry, [jo1] there's no rent anywhere, whatever the contract calls it. [c] There's [cb] interest expense, [d] the [db] liability goes down, [e] and [eb] cash goes out. [f2] You won't find [f2b] any lease expense. [ke] There's one more entry, because Grizzly still has the building. [ke1] So it goes on depreciating it. [f3] That's $700,000 over [f3b] 20 years, and not over the 5 years of the lease. [f] It comes to [fb] $35,000 a year, [f1] and it goes to [f1b] accumulated depreciation, as always. [sc] Now look at all five years. The loan [sc1] gets a little smaller each time. [g] After Year 1, Grizzly owes [gb] $980,000. [h] So for Year 2, the interest is only [h1] $58,800, and more of the payment goes to the loan. That leaves [hb] $958,800. [i] It goes on like that, [j] and after five payments, there's [jb] $887,258 left.

## The same cash, a different profit (profit)

```screen
# In Year 1, __@ti the label is worth $315,000__
table Grizzly Inc., Year 1 | If it were a sale | What it is
- @a Gain on the building | @a1 __@a1b $300,000__ | @a2 __@a2b $0__
- @b Rent, or interest | @b1 (80,000) | @b2 (60,000)
- @c Depreciation | @c1 0 | @c2 (35,000)
- (total) @d Profit, or loss | @d1 ((@d1b=black $220,000)) | @d2 ((@d2b ($95,000)))
--- @co
# So the rule looks at __@co1* control, not at the label__
[left 40]
image sale-in-disguise 1:1 w=450
[right]
list plain
- @e The cash is the same: // __@eb $1,000,000 in, and $80,000 out__
- @f A company could pick __@fb=yellow the word that looks best__
- @g And its loan __@gb=yellow would be hidden__
```

Why does anybody care what you call it? Look at profit in Year 1. [a] If this were a sale, [a1] there'd be [a1b] a $300,000 gain. [b] [b1] There'd be $80,000 of rent, [c] [c1] and no depreciation, because the building would be gone. [d] [d1] So that's [d1b] $220,000 of profit. But it's a loan. [a2] So there's [a2b] no gain, [b2] $60,000 of interest, [c2] and $35,000 of depreciation. [d2] And that's [d2b] a loss of $95,000. [ti] One word, and Year 1 looks $315,000 better. [co] Now, [e] the cash is the same in both: [eb] $1,000,000 in, and $80,000 out. [f] So if the label decided it, every company would pick [fb] the word that looks best. [g] And everybody who reads its balance sheet [gb] would miss the loan. That's why the rule [co1] asks who has control.

## Kodiak Partners sees the mirror (buyer)

```screen
# Kodiak Partners __@ti=yellow didn't buy a building__
[left 40]
image own-mirror 1:1 w=470
[right]
list plain
- @y1 It holds the deed, and __@y1b=yellow never got control__
- @y2 So it has __@y2b no building__ on its books
- @y3 No depreciation, __@y3b and no rent income__
--- @mi
# Each one sees __@mi1 the other's mirror__
table One deal | Grizzly Inc. | Kodiak Partners
- @a The $1,000,000 | @a1 A liability | @a2 __@a2b* A receivable__
- @b The building | @b1 On its books | @b2 __@b2b=yellow Not on its books__
- @c Year 1 interest | @c1 $60,000 expense | @c2 __@c2b* $60,000 income__
- @d The other $20,000 | @d1 Owes less | @d2 __@d2b Is owed less__
--- @kj
# So its entries are __@kj1 a lender's entries__
journal Kodiak Partners, January 1, Year 1
- @m Dr __@mb* Receivable from Grizzly Inc.__ | 1,000,000
- @m1 Cr __@m1b Cash__ | 1,000,000
text @m2 Like __@m2b a bank__
--- @kk
# At year-end, it earns __@kk1 interest, not rent__
journal Kodiak Partners, December 31, Year 1
- @n Dr __@nb Cash__ | 80,000
- @o Cr __@ob* Interest income__ | 60,000
- @q Cr __@qb Receivable from Grizzly Inc.__ | 20,000
text @q2 Still owed: __@q2b $980,000__, the same as on Grizzly Inc.'s side
```

Now go over to Kodiak's side. [y1] It holds the deed, but [y1b] it never got control. So in this deal, [ti] it didn't buy a building. [y2] There's [y2b] no building on its books. [y3] And that means no depreciation, [y3b] and no rent income. [mi] What it does have is [mi1] the mirror of what Grizzly has. [a] For Grizzly, the $1,000,000 [a1] is a liability. [a2] For Kodiak, it's [a2b] a receivable. [b] [b1] The building is on Grizzly's books, [b2] so it's [b2b] not on Kodiak's. [c] The $60,000 [c1] that's interest expense for Grizzly [c2] is [c2b] interest income for Kodiak. [d] And the other $20,000 is just Kodiak getting some of its money back. [d1] Grizzly owes less, [d2] and [d2b] Kodiak is owed less. [kj] So its entries are the ones [kj1] that a lender writes. [m] On day one, it books [mb] a receivable, [m1] and its [m1b] cash goes down, [m2] the way it does for [m2b] a bank that lends somebody money. [kk] At the end of the year, [n] [nb] $80,000 comes in. [o] $60,000 of it is [ob] interest income, [kk1] and not rent. [q] The other $20,000 brings [qb] the receivable down. [q2] So Kodiak is still owed [q2b] $980,000, and that's just what Grizzly says it owes.

## The lease ends (ends)

```screen
# In Year 5, __@ti it can end in two ways__
buckets h=220
- @a ![give-back] It buys the building back
  - @b It pays __@bb $887,258__
  - @c The loan is gone, and __@cb* there is no gain__
- @d ![commercial-building-sold] It lets the option go
  - @e Now Kodiak Partners __@eb has control__
  - @f So this is __@fb* the day of the sale__
--- @ga
# The gain comes __@ga1* five years late__
journal Grizzly Inc., end of Year 5
- @g Dr __@gb Financial liability__ | 887,258
- @h Cr __@hb Building, net__ | 525,000
- @i Cr __@ib* Gain on sale__ | 362,258
text @h1 $700,000 - 5 × $35,000 = $525,000
```

Then, at the end of Year 5, [ti] this can go two ways. [a] Grizzly can buy its building back. [b] It pays [bb] the $887,258, [c] and the loan is gone. [cb] There's no gain, because all it did was pay off a loan. [d] Or Grizzly can let the option go. [e] From then on, nobody can take the building away from Kodiak, so [eb] Kodiak has control. [f] And that makes it [fb] the day of the sale. [ga] So now Grizzly writes the entry that it wanted five years ago. [g] The [gb] liability of $887,258 goes away, and there's nothing more to pay. [h1] After five years of depreciation, the building is at $525,000, [h] and [hb] it leaves the books. [i] The difference is [ib] a gain of $362,258. [ga1] It was always going to come. It just had to wait for control.

## A real sale, at the wrong price (price)

```screen
# Here, __@ti the sale is real__
[left 38]
image store 1:1 w=460
[right]
list plain
- @a Koala Inc. sells a store // to Kodiak Partners
- @a2 This buyer __@ab gets control__
- @b The store is worth __@bb* $600,000__
- @c But they __@cb=yellow agree on another price__
--- @pr
# The building goes in __@pr1* at what it is worth__
table Kodiak Partners pays | $650,000 | $560,000
- @d The building | @d1 __@d1b $600,000__ | @d2 __@d2b $600,000__
- @e Paid too much: a loan to Koala Inc. | @e1 __@e1b* $50,000__ |
- @f Paid too little: rent it got early | | @f1 __@f1b* ($40,000)__
--- @ko
# And Koala Inc. __@ko1 has the other half__
buckets h=220
- @s ![loan] Kodiak Partners paid $650,000
  - @s1 Koala Inc. owes __@s1b* a loan of $50,000__
- @u ![calendar] Kodiak Partners paid $560,000
  - @u1 Koala Inc. paid __@u1b* $40,000 of rent early__
- @v ![price-tag] Either way
  - @v1 Its gain __@v1b* starts from $600,000__
```

One more case, and in this one, [ti] the sale is real. [a] Koala sells a store to Kodiak, and rents it back. [a2] Nothing in the contract lets Koala take it back, so this buyer [ab] gets control. So Kodiak does put this building on its books. [b] The store is worth [bb] $600,000. [c] But the two of them [cb] agree on another price. [pr] Whatever that price is, [d] the building [pr1] goes in at what it's worth. [d1] So say that Kodiak pays $650,000. The building is [d1b] $600,000, [e] and the extra $50,000 [e1] is [e1b] a loan to Koala, which comes back with the rent. [d2] Now say that it pays only $560,000. The building is [d2b] still $600,000. [f] Kodiak paid $40,000 too little, [f1] so that's [f1b] rent that it got early. [ko] And Koala [ko1] has the other half of all this. [s] When the price is too high, [s1] it owes [s1b] a loan of $50,000. [u] When it's too low, [u1] it has paid [u1b] $40,000 of its rent early. [v] And in both cases, [v1] its own gain [v1b] starts from the $600,000, not from the price on the contract.

## Sale, or loan? (recap)

```screen
# Sale, or loan? __@ti Ask who has control__
recap
- @r1 :key-round: It fails | @r1b With __@r1c* a fixed-price buyback, or a finance lease__
- @r2 :building-2: The seller | @r2b Keeps the building, and __@r2c* owes a loan__
- @r3 :banknote: The rent | @r3b Is __@r3c* interest, and repayment__
- @r4 :landmark: The buyer | @r4b Has __@r4c* a receivable__, and no building
- @r5 :clock: The gain | @r5b Waits __@r5c* until control passes__
- @r6 :scale: An odd price | @r6b Is __@r6c* a loan, or early rent__
```

So [ti] always ask who has control. [r1] A sale and leaseback fails [r1b] when there's [r1c] a fixed-price buyback, or the leaseback is a finance lease. [r2] Then the seller [r2b] keeps the building, and [r2c] owes a loan. [r3] The rent [r3b] turns into [r3c] interest and repayment. [r4] The buyer [r4b] has [r4c] a receivable, and no building. [r5] The gain [r5b] has to wait [r5c] until control passes. [r6] And if the sale is real, but the price is off, [r6b] the difference is [r6c] a loan, or early rent.

## Where to go next (outro)

[links] So when you read one of these contracts, skip the word sale on page one. Look for the line that lets the seller come back. [next] In the next video, we'll leave leases behind, and follow one number through a public company's annual report.
