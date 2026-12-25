---
number: 8.5
title: Bonds 3: // between interest dates, warrants, and conversion
subtitle: When the check is not just the price of a bond
bear: books
---

## The check is $10,000 too big (hook)

```screen
# The check is bigger than the price
table Kodiak sells its bonds | March 1
- @price 1,000 bonds, $1,000 each | $1,000,000
- @check The buyers' check | $1,010,000
- (total) @extra The extra | $10,000
big @q Is it a premium?
```

Kodiak Corp. issues a thousand bonds, and it sells every one of them at its face value. [price] That's exactly $1 million. [check] But the buyers send a check for $1,010,000. [extra] So what's the extra $10,000 for? [q] Is it a premium? No. The bonds sold at face, so there isn't one. In fact, Kodiak will have to give that money back. [title] In this video, you'll work through three deals where bonds come with something extra: interest that's already built up, a warrant, and the right to turn into stock.

## Between interest dates (dates)

```screen
# Two of the six months came before the sale
cap @terms $1,000,000 of 6% bonds, with interest paid on January 1 and July 1
svg h=390
<text x="14" y="60" data-at="six+0.00" data-fx="fade" font-weight="500">January</text>
<path data-at="acc" data-fx="fade" d="M24 110h0M56 110h0M88 110h0M120 110h0M152 110h0M184 110h0M216 110h0M24 144h0M56 144h0M88 144h0M120 144h0M152 144h0M184 144h0M216 144h0M24 178h0M56 178h0M88 178h0M120 178h0M152 178h0M184 178h0M216 178h0M24 212h0M56 212h0M88 212h0M120 212h0M152 212h0M184 212h0M216 212h0M24 246h0M56 246h0M88 246h0" stroke="var(--green)" stroke-width="22" stroke-linecap="round" fill="none" />
<text x="296" y="60" data-at="six+0.25" data-fx="fade" font-weight="500">February</text>
<path data-at="acc+0.5" data-fx="fade" d="M306 110h0M338 110h0M370 110h0M402 110h0M434 110h0M466 110h0M498 110h0M306 144h0M338 144h0M370 144h0M402 144h0M434 144h0M466 144h0M498 144h0M306 178h0M338 178h0M370 178h0M402 178h0M434 178h0M466 178h0M498 178h0M306 212h0M338 212h0M370 212h0M402 212h0M434 212h0M466 212h0M498 212h0" stroke="var(--green)" stroke-width="22" stroke-linecap="round" fill="none" />
<text x="578" y="60" data-at="six+0.50" data-fx="fade" font-weight="500">March</text>
<path data-at="own" data-fx="fade" d="M588 110h0M620 110h0M652 110h0M684 110h0M716 110h0M748 110h0M780 110h0M588 144h0M620 144h0M652 144h0M684 144h0M716 144h0M748 144h0M780 144h0M588 178h0M620 178h0M652 178h0M684 178h0M716 178h0M748 178h0M780 178h0M588 212h0M620 212h0M652 212h0M684 212h0M716 212h0M748 212h0M780 212h0M588 246h0M620 246h0M652 246h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="22" stroke-linecap="round" fill="none" />
<text x="860" y="60" data-at="six+0.75" data-fx="fade" font-weight="500">April</text>
<path data-at="own+0.4" data-fx="fade" d="M870 110h0M902 110h0M934 110h0M966 110h0M998 110h0M1030 110h0M1062 110h0M870 144h0M902 144h0M934 144h0M966 144h0M998 144h0M1030 144h0M1062 144h0M870 178h0M902 178h0M934 178h0M966 178h0M998 178h0M1030 178h0M1062 178h0M870 212h0M902 212h0M934 212h0M966 212h0M998 212h0M1030 212h0M1062 212h0M870 246h0M902 246h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="22" stroke-linecap="round" fill="none" />
<text x="1142" y="60" data-at="six+1.00" data-fx="fade" font-weight="500">May</text>
<path data-at="own+0.8" data-fx="fade" d="M1152 110h0M1184 110h0M1216 110h0M1248 110h0M1280 110h0M1312 110h0M1344 110h0M1152 144h0M1184 144h0M1216 144h0M1248 144h0M1280 144h0M1312 144h0M1344 144h0M1152 178h0M1184 178h0M1216 178h0M1248 178h0M1280 178h0M1312 178h0M1344 178h0M1152 212h0M1184 212h0M1216 212h0M1248 212h0M1280 212h0M1312 212h0M1344 212h0M1152 246h0M1184 246h0M1216 246h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="22" stroke-linecap="round" fill="none" />
<text x="1424" y="60" data-at="six+1.25" data-fx="fade" font-weight="500">June</text>
<path data-at="own+1.2" data-fx="fade" d="M1434 110h0M1466 110h0M1498 110h0M1530 110h0M1562 110h0M1594 110h0M1626 110h0M1434 144h0M1466 144h0M1498 144h0M1530 144h0M1562 144h0M1594 144h0M1626 144h0M1434 178h0M1466 178h0M1498 178h0M1530 178h0M1562 178h0M1594 178h0M1626 178h0M1434 212h0M1466 212h0M1498 212h0M1530 212h0M1562 212h0M1594 212h0M1626 212h0M1434 246h0M1466 246h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="22" stroke-linecap="round" fill="none" />
<g data-at="acc+0.8"><path d="M14 292V308H494V292" stroke="var(--text)" stroke-width="3" fill="none" /><text x="254" y="354" text-anchor="middle">Before the sale</text></g>
<g data-at="own+1.4"><path d="M578 292V308H1624V292" stroke="var(--text)" stroke-width="3" fill="none" /><text x="1101" y="354" text-anchor="middle">The buyers hold the bonds</text></g>
eq @calc $1,000,000 × 6% × 2/12 | @calc2 **= $10,000 of accrued interest**
```

Start with that check. [terms] These are 6% bonds, and they pay interest twice a year, on January 1 and July 1. But Kodiak doesn't sell them until March 1. [six] On July 1, it'll pay six full months of interest to whoever holds a bond. It doesn't check when they bought it. [acc] So two of those months, January and February, came before the sale. The buyers haven't earned them. [own] They've only earned the four months from March through June. The fix is simple. The buyers pay for the first two months up front, and on July 1, they get it all back. [calc] $1 million, times 6%, times {2/12|two twelfths}, [calc2] is $10,000. That's called accrued interest, and it's the reason for the bigger check.

## Take it in, and give it back (coupon)

```screen
# Kodiak owes that $10,000 to the buyers
journal March 1, Year 1
- @a1 Dr Cash | 1,010,000
- @a2 Cr Bonds payable | 1,000,000
- @a3 Cr Interest payable | 10,000
--- @july
# On July 1, it goes back
stack max=30 Interest paid on July 1: $30,000
- @back gray 10 $10,000 ;; Owed since March 1
- @four green 20 $20,000 ;; Four months of expense
journal July 1, Year 1
- @back Dr Interest payable | 10,000
- @four Dr Interest expense | 20,000
- @cash Cr Cash | 30,000
--- @year
# Year 1 has ten months of interest
timeline 0..12 pad=90 w=340
- 0 January 1
- 2 March 1 ;; Sold
- 6 July 1 ;; Paid
- 12 December 31
- @y1 span green 2..6 $20,000 paid
- @y2 span green 6..12 $30,000 accrued
eq @y3 $20,000 + $30,000 | @y4 **= $50,000 of interest expense**
```

Here's March 1. [a1] Debit cash for the whole check. [a2] Credit bonds payable for $1 million. [a3] The $10,000 isn't income, and it isn't part of the price. Kodiak owes it to the buyers, so credit interest payable. [july] Four months later, Kodiak pays six months of interest, $30,000. [back] The first $10,000 clears what it's owed since March. [four] The other $20,000 is interest expense, for the four months that Kodiak really had the money. [cash] And the cash goes out. [year] Then comes year-end. The next payment isn't until January 1. [y1] Kodiak already has $20,000 of expense, from March through June. [y2] But July through December has built up, too, so it accrues another $30,000, even though nothing is paid yet. [y3] Add the two together, [y4] and Year 1 has $50,000 of interest expense. That's ten months, and not a full year.

## Bonds with warrants (warrants)

```screen
# One price, split between two securities
cap @at Sold at 104: $1,040,000 for bonds with warrants
table | Fair value | Share | Gets
- @w1 Bonds alone, at 98 | @w1a $980,000 | @w1b 98% | @w1c $1,019,200
- @w2 1,000 warrants, at $20 | @w2a 20,000 | @w2b 2% | @w2c 20,800
- (total) Together | @w3 $1,000,000 | | @p104 $1,040,000
list
- (x@own) @own $20,000 to the warrants, and the rest to the bonds
--- @entry
# The warrants are equity
journal Kodiak sells both
- @j1 Dr Cash | 1,040,000
- @j2 Cr Bonds payable | 1,000,000
- @j3 Cr Premium on bonds payable | 19,200
- @j4 Cr Additional paid-in capital, warrants | 20,800
--- @det
# Can the warrant leave the bond?
flow
- @det Can holders sell only the warrants? ;; Then they are detachable | @dety Yes > Split the price ;; Bonds are debt, and warrants are equity
- @non (end) It is all debt ;; Nothing goes to equity
```

Now the second deal. Say that Kodiak sells the same bonds at 104. [at] That means 104% of face, or $1,040,000. But each bond comes with a warrant, the right to buy Kodiak's stock at a fixed price. So one check has to cover two things. [w1] Without the warrants, the bonds would sell at 98. [w1a] That's $980,000. [w2] The warrants sell for $20 each, [w2a] or $20,000. [w3] Together, that's $1 million of value. [w1b] The bonds are 98% of it, [w2b] and the warrants are 2%. [p104] Now split the $1,040,000 the same way. [w1c] The bonds get $1,019,200, [w2c] and the warrants get $20,800. [own] Don't just give the warrants their $20,000 and leave the rest to the bonds. They share the price in proportion. [entry] [j1] In the entry, cash comes in, [j2] and bonds payable goes on at face. [j3] The bonds got $19,200 more than that, so it's a premium. [j4] And the warrants go to additional paid-in capital, because they're equity. [det] But that split only works if the warrants are detachable, [dety] which means holders can sell them on their own. [non] If they have to give up the bond to use the warrant, there's really just one security, and the whole price is debt.

## Bonds that turn into stock (convert)

```screen
# A conversion only moves the balance
[left 58]
journal Conversion
- @c1 Dr Bonds payable | 1,000,000
- @c2 Cr Discount | 20,000
- @c3 Cr Common stock | 20,000
- @c4 Cr APIC | 960,000
[right]
list plain
- @k0 At issue: **all debt**
- @k1 Carrying amount: **$980,000**
- @k2 20 shares per bond, $1 par
- (x@k3) @k3 The stock's market price
- (x@k4) @k4 A gain or loss
```

The third deal is a convertible bond. The holder can trade it for stock. That's worth something, too, so do you split the price again? Usually not. The right to convert can't leave the bond, [k0] so the whole price is normally debt. The work comes later, when the holders convert. [k1] Say that Kodiak's bonds are on the books at $980,000, [k2] and each one turns into 20 shares, with a $1 par. [c1] Take off the bonds, $1 million, [c2] and the $20,000 discount that's left. [c3] A thousand bonds make 20,000 shares, so common stock gets $20,000. [c4] And additional paid-in capital gets whatever's left, $960,000. [k3] Did you need to know what the stock is selling for? No. [k4] And there's no gain or loss. The debt just moves over to equity, at the amount on the books.

## A sweeter offer (induce)

```screen
# The extra shares are an expense
blocks 25 ;; 20 shares, as promised | 5 extra
- @old dark 20
- @new green 5
eq @e1 1,000 bonds × 5 shares × $60 | @e2 **= $300,000**
list
- (x@d3) @d1 $55, when Kodiak made the offer
- (v@d3) @d2 $60, when the holders accepted
```

There's one exception. Sometimes a company wants its holders to convert now, so it sweetens the deal for a while. That's called an induced conversion. [old] The bonds promised 20 shares each. [new] Kodiak offers 25, and everyone accepts. The first 20 shares work just like before. But the extra five were never part of the deal, so what they're worth is an expense. [d1] Which price do you use? When Kodiak made the offer, the stock was at $55. [d2] When the holders accepted, it was $60. [d3] Use the day they accept. [e1] So 1,000 bonds, times five extra shares, times $60, [e2] is $300,000 of induced conversion expense. It covers only the sweetener, and not all 25 shares.

## The whole thing on one screen (recap)

```screen
# What came with the bond?
recap
- @r1 Accrued interest | @r1b Interest payable
- @r2 Detachable warrants | @r2b Split the price by fair value
- @r3 Nondetachable warrants | @r3b All debt
- @r4 Conversion | @r4b No gain or loss
- @r5 Induced conversion | @r5b Expense the extra shares
```

Here it is on one screen. [r1] Interest that built up before the sale [r1b] is a payable, because it goes back to the buyers. [r2] With detachable warrants, [r2b] split the price by fair value. [r3] If the warrants can't be detached, [r3b] it's all debt. [r4] When a bond converts, [r4b] move its carrying amount to equity, with no gain or loss. [r5] And if the company had to sweeten the deal, [r5b] the extra is an expense.

## Your turn (question)

Now you try one from the book. Polar sells its bonds on April 1, at a premium this time, and in between two interest dates. How much cash comes in? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar's check is $522,500
[left 54]
table What the buyers pay | Amount
- @p1 Price ;; $500,000 × 103% | $515,000
- @p2 Accrued interest ;; $500,000 × 6% × 3/12 | 7,500
- (total) @ok Cash received | $522,500
[right]
answers
- @x1 $507,500 ;; Leaves out the premium
- @x2 $515,000 ;; Leaves out the interest
- @ok $522,500
- @x3 $530,000 ;; Adds six months, not three
```

The buyers pay for two things. [p1] First, the bonds. 500 bonds is $500,000 of face value, and at 103, the price is $515,000. [p2] Second, the interest that has built up. The bonds are dated January 1, and Polar sells them on April 1. That's three months, at 6% a year, or $7,500. [ok] So Polar receives $522,500. Now the wrong answers. [x1] $507,500 forgets the premium. [x2] $515,000 is the price alone, without the interest. [x3] And $530,000 adds six months of interest, the whole July 1 payment. The buyers only pay for the three months before they bought.

## Where to go next (outro)

That's three ways for a bond to come with something extra. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, the debt is already on the books, and the borrower and the lender change the deal. [date] See you there.
