---
number: 10.13
title: A customer who pays // early, late, or with goods
subtitle: Financing, noncash payment, and money sent back
bear: coffee
voice: Rob
spoken: shine
strip: Pays late | Pays early | Noncash | Paid back
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## Beyond cash on delivery (hook)

```screen
# Cash on delivery is __@ti1 not every sale__
[left 38]
image coffeetruck 1:1 w=470
[right]
big @h1 Under ASC 606, three payment twists // change the transaction price
list plain
- @h2 Cash arrives __@h2b years late or early__
- @h3 Customer pays with __@h3b* shares or goods__
- @h4 Money flows __@h4b back to the customer__
--- @why
# Miss one twist, and __@ti2 the statements mislead__
[left 38]
image coin-jar 1:1 w=460
[right]
list plain
- @w1 Interest hides inside __@w1b sales revenue__
- @w2 Market swings distort __@w2b operating results__
- @w3 Price cuts hide as __@w3b=yellow marketing expense__
```

When a buyer pays cash on delivery, revenue is straightforward and the invoice tells the entire story. [ti1] Real commercial deals are rarely that neat. [h1] Under ASC 606, three payment twists reshape the transaction price before you book any sales. [h2] First, cash can arrive [h2b] years late or years early, hiding a loan inside the sale. [h3] Second, the buyer can pay with [h3b] shares or goods instead of cash. [h4] Third, money can flow [h4b] back from the seller to the customer. [why] Miss one of these rules, and [ti2] the financial statements mislead readers. [w1] Financing interest hides inside [w1b] sales revenue, [w2] stock market moves distort [w2b] operating results, [w3] or price cuts hide as [w3b] marketing expense. [title] In this video, we'll check [expedient] when timing creates interest and when it doesn't. Then we'll trace Kodiak Roasters when a customer [late] pays two years late, [early] pays two years early, [noncash] pays with shares of stock, and [payback] receives fees back from the seller.

## When timing matters, and exceptions (expedient)

```screen
strip 1
# A long gap hides __@ti1 a financing deal__
[left 38]
image hourglass 1:1 w=440
[right]
big @f1 Significant financing component
list plain
- @f2 Payment and delivery sit __@f2b far apart__
- @f3 Either party gets a __@f3b* financing benefit__
- @f4 Separate __@f4b interest__ from __@f4c revenue__
--- @one
# One year or less? __@ti2 Skip the adjustment__
timeline 0..12 pad=0
- @t0 year gray 0..12 Year 1
- @t1 2 March 1 ;; Roaster delivered
- @t2 11 December 1 ;; $50,000 paid
- @t3 span green 2..11 __@t3b 9 months apart__
text @t4 Practical expedient: __@t4b* one year or less__ at inception // means __@t4c no financing adjustment__
--- @exc
# Three more cases with __@ti3=yellow no financing__
cards h=200
- @e1 ![gift-card] __@e1b Buyer timing__ ;; Gift cards or points
- @e2 ![tickets] __@e2b Variable event__ ;; Sales royalties
- @e3 ![builder] __@e3b Protection__ ;; Retainage holdback
--- @chk
# Ask __@ti4 these checks__ first
table Does financing apply? | Answer
- @c1 Within one year | __@c1b=yellow No__, use expedient
- @c2 Construction retainage | __@c2b=yellow No__, not a loan
- @c3 Two-year financing gap | __@c3b* Yes__, separate interest
```

Start with payment timing. [f1] Under the financing rules, when [f2] payment and delivery sit [f2b] far apart and [f3] either party receives a [f3b] significant financing benefit, [ti1] a loan is sitting inside the sales contract. [f4] You must separate [f4b] financing interest from [f4c] operating revenue. [one] [t0] Before computing present values, check the shortcut first. [t1] Say Kodiak Roasters delivers a coffee roaster on March 1 [t2] and collects $50,000 nine months later on December 1. [t3] That gap is [t3b] nine months. [t4] Under the practical expedient, if the expected gap at contract inception is [t4b] one year or less, [ti2] skip the financing adjustment and record [t4c] the full price as revenue. [exc] Even beyond one year, three situations have [ti3] no financing component. [e1] First, the [e1b] buyer controls transfer timing, like gift cards or loyalty points. [e2] Second, substantial pay depends on a [e2b] future event outside either party's control, like sales royalties. [e3] Third, the holdback exists for [e3b] protection rather than lending, like construction retainage. [chk] Run [ti4] these quick checks on exam day: [c1] gap within one year, [c1b] skip it; [c2] retainage for protection, [c2b] skip it; [c3] multi-year financing gap, [c3b] separate the interest.

## Customer pays two years late (late)

```screen
# Delivering now and collecting late is __@ti1 a loan__
[left 38]
image factory-machine 1:1 w=460
[right]
big @l0 Kodiak Roasters Co. delivers Jan 1, Year 1
stack max=233280 Zero-interest note due Dec 31, Year 2: __@l1 $233,280__
- @l2 green 200000 __@l2b $200,000__ ;; Cash price
- @l3 gray 33280 __@l3b $33,280__ ;; Interest (8%)
text @l4 Implied borrowing rate: __@l4b 8% a year__
--- @j1
strip done 1 @j1c $200,000 rev
# Day one books __@ti2 revenue at the cash price__
journal January 1, Year 1
- @j1a Dr __@j1ab Note receivable__ | 233,280
- @j1b Cr __@j1bb Discount on note receivable__ | 33,280
- @j1c Cr __@j1cb* Sales revenue__ | 200,000
text @j1d Net note starts at __@j1e $200,000__
--- @sch
# Interest income grows __@ti3 on carrying value__
table Effective interest at 8% | Start | Interest (8%) | End
- @s1 Year 1 | $200,000 | ((@s1b $16,000)) | ((@s1c=black $216,000))
- @s2 Year 2 | 216,000 | ((@s2b 17,280)) | ((@s2c=black 233,280))
- (total) @s3 Two-year total | | ((@s3b $33,280)) |
--- @j2
# Year 1 earns __@ti4 $16,000 of interest income__
journal December 31, Year 1
- @a1 Dr __@a1b Discount on note receivable__ | 16,000
- @a2 Cr __@a2b* Interest income__ | 16,000
text @a3 Carrying value rises from $200,000 to __@a3b $216,000__
--- @tcv
# Watch the __@ti7 note carrying value__ climb
tacct Note receivable (net carrying value)
- @n1 left Jan 1, Year 1 initial net note | 200,000
- @n2 left Year 1 interest accrued | 16,000
- @n3 left Year 2 interest accrued | 17,280
- @n4 left (total) Dec 31, Year 2 maturity | ((@n4b 233,280))
--- @j3
# Year 2 earns the rest and __@ti5 collects cash__
journal December 31, Year 2
- @b1 Dr __@b1b Discount on note receivable__ | 17,280
- @b2 Cr __@b2b Interest income__ | 17,280
- @b3 Dr __@b3b Cash__ | 233,280
- @b4 Cr __@b4b Note receivable__ | 233,280
--- @st
# Where the sale lands __@ti6 across two years__
statement Kodiak Roasters Co. ;; Income statement | Year 1 | Year 2
- @r1 Sales revenue | ((@r1b $200,000)) | $0
- @r2 Interest income | ((@r2b 16,000)) | ((@r2c $17,280))
- (total) @r3 Total income effect | $216,000 | $17,280
text @r4 Booking $233,280 on day one __@r4b=yellow overstates Year 1 sales__ by $33,280
```

Now work a full two-year case. [l0] On January 1, Year 1, Kodiak Roasters delivers a commercial roaster to a cafe chain. [l2] The cash price today is [l2b] $200,000. Instead of paying now, the buyer signs a zero-interest note due in two years for [l1] $233,280. [l4] At [l4b] 8% compounded, [l3] that extra [l3b] $33,280 is not payment for equipment; it is financing, because Kodiak made [ti1] a two-year loan. [j1] Record day one carefully. [j1a] Debit [j1ab] note receivable for the full face value, [j1b] credit [j1bb] the discount for the interest portion, [j1c] and credit [j1cb] sales revenue for [ti2] only the cash price. [j1d] Net carrying value starts at [j1e] $200,000. [sch] Run [ti3] the effective interest schedule at 8%. [s1] Year 1 earns [s1b] $16,000 of interest income, lifting carrying value to [s1c] $216,000. [s2] Year 2 earns [s2b] $17,280 on that higher balance, reaching [s2c] maturity. [s3] Total interest equals [s3b] $33,280. [j2] At the end of Year 1, [a1] debit [a1b] the discount [a2] and credit [a2b] interest income for [ti4] Year 1's share, [a3] raising the net note to [a3b] $216,000. [tcv] Trace [ti7] the carrying value T account: [n1] start at the cash price, [n2] add Year 1 interest, [n3] add Year 2 interest, [n4] and reach [n4b] maturity. [j3] On December 31, Year 2, [b1] amortize the last [b1b] discount [b2] into [b2b] interest income, then [b3] debit [b3b] cash and [b4] clear [b4b] the note as Kodiak [ti5] collects payment. [st] Look at [ti6] both years on the income statement: [r1] sales revenue sits at [r1b] $200,000 in Year 1 and zero in Year 2, while [r2] interest income arrives as [r2b] $16,000 and [r2c] $17,280, [r3] matching the total cash collected. [r4] Booking the full face value as sales [r4b] overstates Year 1 sales and hides the financing income.

## Customer pays two years early (early)

```screen
strip 2
# Cash two years early makes __@ti1 the seller a borrower__
[left 38]
image loan 1:1 w=450
[right]
big @e0 Kodiak Roasters Co. receives __@e0b $150,000__ on Jan 1, Year 1
list plain
- @e1 Control transfers __@e1b Dec 31, Year 2__
- @e2 Borrowing rate is __@e2b 6% a year__
- @e3 The liability __@e3b* grows with interest__
--- @eqs
# Compute __@ti7 two years of compound interest__
big @q0 6% annual borrowing rate on $150,000
eq @q1 Year 1: $150,000 × 6% | @q1b = ((@q1c $9,000))
eq @q2 Year 2: $159,000 × 6% | @q2b = ((@q2c $9,540))
text @q3 Total interest expense: __@q3b $18,540__
--- @tc
# Watch the __@ti2 contract liability__ grow
tacct Contract liability (6% annual rate)
- @t1 right Jan 1, Year 1 cash received | 150,000
- @t2 right Year 1 interest expense | 9,000
- @t3 right Year 2 interest expense | 9,540
- @t4 right (total) Dec 31, Year 2 balance | ((@t4b 168,540))
--- @je0
# Day one records __@ti8 the advance as a liability__
journal January 1, Year 1
- @k1 Dr __@k1b Cash__ | 150,000
- @k2 Cr __@k2b Contract liability__ | 150,000
text @k0 No revenue yet; control transfers in two years
--- @je1
# Year 1 records __@ti3 interest expense__
journal December 31, Year 1
- @k3 Dr __@k3b* Interest expense__ | 9,000
- @k4 Cr __@k4b Contract liability__ | 9,000
text @k5 Liability grows from $150,000 to __@k5b $159,000__
--- @je2
strip done 2 @d4 $168,540 rev
# On delivery, __@ti4 the full balance__ becomes revenue
journal December 31, Year 2
- @d1 Dr __@d1b Interest expense__ | 9,540
- @d2 Cr __@d2b Contract liability__ | 9,540
- @d3 Dr __@d3b Contract liability__ | 168,540
- @d4 Cr __@d4b* Sales revenue__ | 168,540
--- @trp
# The classic trap: __@ti5=yellow discounting an advance__
buckets h=190
- @p1 ![coins-down] Wrong: discount down
  - @p1b $150,000 ÷ 1.06 ÷ 1.06
  - @p1c __@p1d=yellow $133,499__ treats seller as lender
- @p2 ![coins] Right: compound up
  - @p2b $150,000 × 1.06 × 1.06
  - @p2c __@p2d* $168,540__ treats seller as borrower
--- @cmp
# Both directions __@ti6 switch interest and revenue__
table | Customer pays late | Customer pays early
- @m1 Who borrowed? | @m1a Customer | @m1b __@m1c Kodiak Roasters Co.__
- @m2 Interest | @m2a __@m2b Income__ | @m2c __@m2d=yellow Expense__
- @m3 Revenue vs. cash | @m3a Less than cash | @m3b __@m3c* More than cash__
```

Now flip the deal around completely. [e0] On January 1, Year 1, a buyer pays Kodiak Roasters [e0b] $150,000 upfront to build a custom roasting line. [e1] Control will not transfer until [e1b] December 31, Year 2. [e2] Kodiak's incremental borrowing rate is [e2b] 6%. Holding cash two years before delivering makes [ti1] the seller the borrower, so [e3] its contract liability [e3b] grows with interest expense. [eqs] [q0] Compute [ti7] both years of compound interest at 6%. [q1] In Year 1, 6% on the deposit [q1b] equals [q1c] $9,000, bringing the liability to $159,000. [q2] In Year 2, 6% on that larger balance [q2b] adds [q2c] $9,540. [q3] Total interest expense across both years is [q3b] $18,540. [tc] Watch [ti2] the T account climb: [t1] start with the cash deposit, [t2] add Year 1 interest, [t3] add Year 2 interest, [t4] and reach [t4b] $168,540 at delivery. [je0] On January 1, [k1] debit [k1b] cash [k2] and credit [k2b] contract liability, booking [ti8] the advance. [k0] Revenue stays zero while the line is under construction. [je1] At the end of Year 1, [k3] debit [k3b] interest expense [k4] and credit [k4b] contract liability, [k5] reaching [k5b] $159,000 so [ti3] Year 1 takes its financing cost. [je2] On December 31, Year 2, [d1] accrue Year 2 [d1b] interest [d2] into [d2b] the liability, then deliver the line: [d3] clear the [d3b] liability [d4] into [d4b] sales revenue so [ti4] the whole grown balance turns into revenue. [trp] Watch [ti5] the classic exam trap: [p1] candidates often [p1b] discount the cash down [p1c] to [p1d] $133,499 as if Kodiak lent money; [p2] Kodiak borrowed, so [p2b] compound the liability up [p2c] to [p2d] $168,540. [cmp] Put both cases side by side and [ti6] everything switches. [m1] Paid late means [m1a] the customer borrowed, giving [m2] [m2a] interest [m2b] income [m3] [m3a] and revenue below cash. Paid early means [m1b] [m1c] Kodiak borrowed, giving [m2c] interest [m2d] expense [m3b] and revenue [m3c] above cash.

## Paying with shares or goods (noncash)

```screen
strip 3
# Measure noncash payment at __@ti1 inception fair value__
[left 38]
image shares 1:1 w=450
[right]
big @n0 Kodiak Roasters Co. signs a 12-month // consulting deal on April 1, Year 1
list plain
- @n1 Payment: __@n1b 4,000 customer shares__
- @n2 Fair value on April 1: __@n2b* $25 a share__
- @n3 Standalone selling price (SSP): __@n3b $96,000__
--- @ch
# Ignore later __@ti2=yellow share price swings__
chart h=430 x=0..9 y=15..35:5 $ xt="0 Apr 1, 9 Dec 31" right=340
- @p0 line gray 0,25 1.5,27 3,24 4.5,29 6,28 7.5,31 9,32 dur=2.0
- @p1 (hl@p1b) dot green 0,25 at=1.2,19.5 ;; $25: use this
- @p2 (hl@p2b=yellow) dot gray 9,32 at=9.2,32 ;; $32: ignore
text @p3 Changes from the __@p3b form of payment__ // do not change __@p3c* the transaction price__
--- @tm
strip done 3 @q6 $75,000 rev
# Recognize revenue __@ti3 as work is performed__
timeline 0..12 pad=0
- @y1 year green 0..9 Year 1 (9 months)
- @y2 year gray 9..12 Year 2 (3 months)
- @y3 0 April 1 ;; Start
- @y4 9 December 31 ;; Year-end
eq @q4 Price: 4,000 × $25 = ((@q4b=black $100,000))
eq @q5 Year 1: $100,000 × 9/12 | @q5b = ((@q6 **$75,000**))
--- @jn
# Record revenue, then __@ti4 apply investment rules__
journal December 31, Year 1
- @u1 Dr __@u1b Contract asset__ | 75,000
- @u2 Cr __@u2b* Service revenue__ | 75,000
list plain
- @u3 Remaining __@u3b $25,000__ is earned in Year 2
- @u4 Once right to shares is __@u4b* unconditional__, // treat them as an __@u4c equity investment__
--- @fb
# What if fair value __@ti5=yellow cannot be estimated__?
[left 38]
image price-list 1:1 w=440
[right]
big @v1 Suppose the buyer trades // a custom vintage grinder
list plain
- @v2 No reliable fair value for the grinder
- @v3 Fall back to the __@v3b* SSP of the service__
- @v4 Year 1: $96,000 × 9/12 = __@v4b $72,000__
--- @nv
# Same service, __@ti6 two starting numbers__
table Year 1 revenue (9 of 12 months) | Basis | Revenue
- @x1 Shares at $25 inception value | $100,000 | ((@x1b $75,000))
- @x2 Grinder, no fair value | 96,000 | ((@x2b=black $72,000))
- @x3 Wrong: Dec 31 $32 price | 128,000 | __@x3b=yellow $96,000__
```

Now switch to noncash payment. [n0] On April 1, Year 1, Kodiak Roasters signs a 12-month consulting agreement performed evenly across the contract. [n1] Instead of cash, the buyer will pay [n1b] 4,000 of its own shares, [n2] worth [n2b] $25 each on April 1. [n3] Kodiak's standalone selling price, or {SSP|S S P}, for this work is [n3b] $96,000. Which value controls? Always measure noncash payment at [ti1] inception fair value. [ch] [p0] Watch the share price climb after signing. [p1] Lock in [p1b] $25 on April 1, [p2] and [ti2] ignore [p2b] $32 at year-end. [p3] Changes caused solely by the [p3b] form of payment come from the stock market rather than from consulting work, so they never change [p3c] the transaction price. [tm] [q4] Four thousand shares at $25 set the contract price at [q4b] $100,000. [y3] From April 1 [y4] through December 31, [y1] nine months belong to Year 1 [y2] and three months to Year 2. [q5] Recognized [ti3] as work is performed, nine twelfths [q5b] gives [q6] $75,000 in Year 1. [jn] At December 31, [u1] debit [u1b] contract asset [u2] and credit [u2b] service revenue; [u3] the remaining [u3b] $25,000 waits for Year 2. [u4] Stay under noncash revenue rules until your right to receive or keep the shares becomes [u4b] unconditional; only then [ti4] account for them under [u4c] equity investment rules. [fb] Change one fact. [v1] Suppose the buyer instead trades a custom vintage grinder whose fair value [ti5] cannot be reasonably estimated. [v2] Without a reliable value for the grinder, [v3] fall back to the [v3b] {SSP|S S P} of the consulting service. [v4] Nine months of that earns [v4b] $72,000. [nv] Compare [ti6] all three results: [x1] known inception value earns [x1b] $75,000; [x2] fallback standalone price earns [x2b] $72,000; [x3] using the December 31 stock price gives [x3b] $96,000, which is wrong.

## Money flowing back to the customer (payback)

```screen
strip 4
# Kodiak Roasters Co. pays __@ti1 its grocery customer__
[left 38]
image blender-shelf 1:1 w=460
[right]
big @g0 Year 1 coffee sales: __@g0b $800,000__
list plain
- @g1 __@g1b $45,000__ slotting fee for shelf space
- @g2 __@g2b $35,000__ for a regional ad campaign
- @g3 Fair value of the ad campaign: __@g3b $25,000__
--- @st1
# Ask __@ti2 two tests__ before expensing a payment
stairs
- @f1 Distinct good // or service? | @f1+1.2 No > Reduce revenue
- @f2 Fair value reliably // estimated? | @f2+1.2 No > Reduce revenue
- @f3 (end) Expense fair value; // excess cuts revenue
--- @ads
# Split the $35,000 ad payment at __@ti3 fair value__
[left 38]
image scale 1:1 w=440
[right]
stack max=35000 $35,000 paid for regional ads
- @ad1 gray 25000 __@ad1b $25,000__ ;; Fair value: expense
- @ad2 green 10000 __@ad2b* $10,000__ ;; Excess: cuts revenue
text @ad3 Shelf fee of $45,000 buys __@ad3b=yellow nothing distinct__, // so all $45,000 cuts revenue
--- @br
strip done 4 @br4 $745,000 net
# Net revenue falls from __@ti4 $800,000 to $745,000__
bridge h=400 $
- @br1 (start) Gross sales | 800000
- @br2 Slotting fee | -45000
- @br3 Ad excess | -10000
- @br4 (total) Net revenue | ((@br4b 745000))
--- @jp
# Record the $80,000 payment __@ti5 in two pieces__
journal Year 1 payment to grocery chain
- @jp1 Dr __@jp1b* Revenue (contra)__ | 55,000
- @jp2 Dr __@jp2b Advertising expense__ | 25,000
- @jp3 Cr __@jp3b Cash__ | 80,000
text @jp4 Net revenue is $800,000 minus $55,000, or __@jp4b $745,000__
--- @mis
# Expensing all $80,000 __@ti6=yellow inflates top-line sales__
statement Kodiak Roasters Co. ;; Year 1 | Right | Mistake
- @ms1 Net sales revenue | ((@ms1b $745,000)) | ((@ms1c=black $800,000))
- @ms2 Advertising and fees | (25,000) | (80,000)
- (total) @ms3 Net contribution | $720,000 | $720,000
text @ms4 Profit matches, but revenue is __@ms4b=yellow $55,000 too high__
--- @tw
# Two exam twists on __@ti7 customer payments__
buckets h=190
- @tw1 ![receipts] Fair value unknown
  - @tw1b All __@tw1c=yellow $35,000__ cuts revenue
  - @tw1d Net revenue drops to __@tw1e $720,000__
- @tw2 ![supermarket] Stock warrants
  - @tw2b Cuts revenue; __@tw2c* estimate forfeitures__
  - @tw2d Purchase goals: __@tw2e performance conditions__
```

Finally, look at money flowing backward from seller to customer. [g0] Kodiak Roasters sells [g0b] $800,000 of coffee to a grocery chain, then [ti1] sends cash back for two items. [g1] First, [g1b] $45,000 for eye-level shelf placement. [g2] Second, [g2b] $35,000 for a regional ad campaign built by the chain's studio, [g3] worth [g3b] $25,000. [st1] Consideration payable to a customer reduces revenue unless it clears [ti2] two hurdles. [f1] First, does it buy a distinct good or service? If not, reduce revenue. [f2] Second, can you reasonably estimate its fair value? If not, reduce revenue. [f3] Only with two yeses do you expense fair value and reduce revenue for any excess. [ads] Apply those rules here. [ad3] The shelf fee buys [ad3b] nothing distinct from selling coffee, so all of it reduces revenue. [ad1] For the distinct ads, [ti3] expense [ad1b] fair value as advertising [ad2] and cut revenue for the [ad2b] $10,000 excess. [br] Follow the bridge: [br1] start at [ti4] gross sales, [br2] take off the slotting fee, [br3] take off the ad excess, [br4] and arrive at [br4b] $745,000 of net revenue. [jp] Record the cash payout [ti5] in two pieces: [jp1] debit [jp1b] contra revenue for $55,000, [jp2] debit [jp2b] advertising expense for $25,000, [jp3] and credit [jp3b] cash, [jp4] leaving [jp4b] $745,000 of net sales. [mis] Notice why the exam loves this question: [ms1] expensing everything keeps sales at [ms1c] $800,000 instead of [ms1b] $745,000. [ms2] Higher expense leaves [ms3] bottom-line profit identical, [ms4] yet [ti6] top-line revenue is [ms4b] $55,000 too high. [tw] Know [ti7] two more exam twists. [tw1] If ad fair value cannot be reliably estimated, [tw1b] the entire [tw1c] $35,000 cuts revenue, [tw1d] dropping net sales to [tw1e] $720,000. [tw2] And if a seller pays a customer with equity warrants tied to buying volume, those awards also cut revenue: [tw2d] purchase goals are [tw2e] performance conditions, [tw2b] the seller must [tw2c] estimate forfeitures, and the variable constraint does not apply.

## All four payment rules on one screen (recap)

```screen
strip off
# Payment timing and form __@ti1 on one screen__
recap
- @r1 :clock: One year or less | @r1b Practical expedient: __@r1c* skip interest__
- @r2 :arrow-right: Pays years late | @r2b Cash price is sales; rest is __@r2c* interest income__
- @r3 :undo-2: Pays years early | @r3b Liability grows with __@r3c* interest expense__
- @r4 :chart-line: Noncash payment | @r4b Fair value __@r4c* at inception__, or service SSP
- @r5 :store: Paid to customer | @r5b __@r5c* Cuts revenue__, unless distinct at fair value
- @r6 :scale: Excess or unknown | @r6b Any excess or unknown value __@r6c* cuts revenue__
```

Here are all the rules [ti1] on one screen. [r1] If payment and delivery sit within one year, [r1b] [r1c] skip the financing adjustment. [r2] When a buyer pays years late, [r2b] revenue is the cash price and the rest is [r2c] interest income. [r3] When a buyer pays years early, [r3b] the seller borrowed, so the liability grows with [r3c] interest expense. [r4] Measure noncash payment at fair value [r4b] [r4c] at contract inception, or fall back to standalone selling price. [r5] Payments back to a customer [r5b] [r5c] cut revenue unless they buy something distinct at fair value. [r6] And any excess over fair value, or any unknown value, [r6b] [r6c] reduces revenue too.

## Where to go next (outro)

Check when the cash moves, what form it takes, and whether any of it flows back before booking sales. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, Three ways to change a contract, we'll trace what happens when a customer modifies a deal midstream. [date] See you there.
