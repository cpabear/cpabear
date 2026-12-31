---
number: 11.10
title: Hedging a purchase // that has not happened
subtitle: Cash flow hedges, AOCI reclassification, option time value, and discontinuing hedges under ASC 815
bear: hourglass
voice: Rob
spoken: shine
---

## How a hedge waits for a purchase that is still in the future (hook)

```screen
# A cash flow hedge parks gains in __@ti1 AOCI until earnings are hit__
[left 40]
image forecast-hedge-shield 1:1 w=480
[right]
big @one Buying inventory or equipment // does __@one2=yellow* NOT__ release AOCI yet
list plain
- @a1 __@a1a* Forward gains__ sit in OCI // while the purchase is forecasted
- @a2 __@a2a* Inventory__ books at actual spot // (no basis adjustment!)
- @a3 __@a3a* Reclassify__ only when COGS // or depreciation hits earnings
--- @far
# Where FAR stops, and __@ti2 BAR tests the timing__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Records inventory and equipment // at historical cost when bought
- @b1 ![shield] BAR
  - @b2 Tracks __@b3* AOCI release__ into COGS, // option time value, and __@b4* discontinued hedges__
```

When a company locks in the price of next quarter's copper or next year's foreign-currency machine, it's hedging a transaction that hasn't happened yet. [ti1] Under ASC 815, a cash flow hedge parks derivative gains and losses in accumulated other comprehensive income, or {AOCI|A O C I}, until the hedged item actually affects net income. [one] Here's the rule that catches candidates on BAR: [one2] buying the inventory or equipment does not release {AOCI|A O C I} yet! [a1] [a1a] Forward gains sit quietly in {OCI|O C I} before the purchase. [a2] On purchase day, [a2a] inventory goes on the balance sheet at the actual cash paid, with zero basis adjustment under US GAAP. [a3] You [a3a] reclassify {AOCI|A O C I} only later, when cost of goods sold or depreciation hits earnings. [far] In FAR, [f1] [f2] you record inventory and machines at cost. [b1] In [ti2] BAR, [b2] you trace [b3] AOCI reclassification into COGS, option time value, and [b4] when a discontinued hedge releases AOCI early. [title] In this video, we'll follow [copper] Panda Industries' forecasted copper purchase into COGS, trace [machine] Grizzly's euro machine into depreciation, split [options] option intrinsic value from time value, and test [stop] when discontinuing a hedge leaves AOCI alone versus dumping it into earnings.

## Hedging a copper purchase (copper)

```screen
# Timeline: __@ti1 500,000 lbs of copper__ locked at $4.00/lb
timeline 0..12
- @t1 0 Oct 1 ;; Lock forward at $4.00/lb // (500,000 lbs)
- @t2 5 ^ Mar 1 ;; Spot = $4.20/lb // Settle forward +$100k
- @t3 5 Mar 1 ;; Buy copper for // $2,100,000 cash
- @t4 11 Q2 ;; Sell 60% of goods // Release $60k AOCI to COGS
--- @entries
# Purchase vs. sale: __@ti2 no basis adjustment__
[left 50]
journal Mar 1 (settle & buy copper)
- @j1 Dr Cash (forward gain) | 100,000
- @j2 Cr OCI (cash flow hedge) | 100,000
- @j3 Dr Inventory (500k × $4.20) | 2,100,000
- @j4 Cr Cash | 2,100,000
[right]
journal Q2 (sell 60% of copper)
- @j5 Dr Cost of goods sold | 1,260,000
- @j6 Cr Inventory (60%) | 1,260,000
- @j7 Dr OCI (reclassification) | 60,000
- @j8 Cr Cost of goods sold | 60,000
--- @net
# Net Q2 COGS lands right on the __@ti3 $4.00/lb locked price__
[left 66]
bridge h=440 $k
- @b1 (start) COGS at $4.20 spot (300k lbs) | 1,260
- @b2 green Release 60% of AOCI gain | -60
- @b3 (total) Net COGS ($4.00/lb locked) | 1,200
text @b4 Remaining __@b4a* $40,000 stays in AOCI__ until the last 40% of inventory is sold
[right]
image forecast-hedge-shield 1:1 w=400
```

Follow Panda Industries step by step. [t1] On October 1, Panda expects to buy [ti1] 500,000 pounds of copper in March and enters a forward contract to buy at $4.00 a pound, designated as a cash flow hedge. [t2] By March 1, the spot price climbs to $4.20. Panda's forward settles for a $100,000 cash gain, 500,000 pounds times 20 cents. [t3] On the same day, Panda buys the copper at the $4.20 market price for $2,100,000 cash. [t4] In Q2, Panda manufactures and sells 60% of the copper. [entries] Watch the journal entries, because US GAAP allows [ti2] no basis adjustment to inventory! [j1] [j2] Settling the forward debits Cash $100,000 and credits OCI $100,000. [j3] [j4] Buying the copper debits Inventory for the full actual $2,100,000 paid, not $2,000,000. [j5] [j6] When Panda sells 60% in Q2, regular COGS is 60% of $2,100,000, or $1,260,000. [j7] [j8] That same quarter, Panda reclassifies 60% of the AOCI gain, debiting OCI $60,000 and crediting COGS $60,000. [net] Look at the bridge: [b1] $1,260,000 spot COGS [b2] minus $60,000 released from AOCI [b3] gives $1,200,000 net COGS, [ti3] exactly $4.00 a pound on 300,000 pounds! [b4] And the other [b4a] $40,000 waits in AOCI until the remaining 40% sells.

## Hedging a forecasted equipment purchase (machine)

```screen
# Grizzly Industries buys a __@ti1 €1,000,000 machine__ (10-yr life)
table Line item (Year 1 after purchase) | Amount | Why?
- @m1 Machine recorded on Jan 1 | $1,040,000 | Actual spot paid (no basis cut)
- @m2 Forward gain parked in AOCI | $40,000 | Hedged at $1.00 vs. $1.04 spot
- @m3 Year 1 depreciation (10-yr SL) | $104,000 | $1,040,000 ÷ 10 years
- @m4 AOCI released in Year 1 | ($4,000) | $40,000 ÷ 10 years (same line)
- (total) @m5 __@m5a=arrow Net Year 1 depreciation__ | ((@nd $100,000)) | Matches $1,000,000 hedged cost
--- @bal
# End of Year 1 balances on Grizzly's __@ti2 balance sheet__
[left 40]
image factory-machine 1:1 w=450
[right]
table End of Year 1 | Carrying balance
- @e1 Machine, net of accum. dep. | ((@c1=black $936,000))
- @e2 Remaining AOCI hedge gain | ((@c2 $36,000))
note @e3 Same-line presentation ;; Reclassify AOCI into __@e3a* depreciation expense__, the exact line the machine hits
```

The exact same rule holds for depreciable equipment. Grizzly Industries hedges a forecasted [ti1] 1-million-euro machine purchase at $1.00 per euro. When Grizzly buys the machine on January 1, the euro has strengthened to $1.04. [m1] Grizzly records the machine at the actual cash price of $1,040,000, again with no basis reduction. [m2] The $40,000 forward gain sits in AOCI. [m3] Over its 10-year straight-line life, gross depreciation is $104,000 a year. [m4] Each year, Grizzly releases one-tenth of AOCI, $4,000, as a credit to depreciation expense, [m5] [m5a] bringing net depreciation to [nd] $100,000 a year. [bal] Watch the [ti2] Year 1 ending balance sheet trap: [e1] net equipment carries at [c1] $936,000 ($1,040,000 minus $104,000), not $900,000, [e2] while [c2] $36,000 remains in AOCI. [e3] Always present the AOCI reclassification on the [e3a] exact same income statement line as the hedged item: COGS for inventory, depreciation for equipment, interest for debt.

## Options: intrinsic value versus time value (options)

```screen
# Every option premium holds __@ti1 two pieces__
stack max=100 Option fair value ($100 example)
- @s1 green 65 $65 ;; __@s1a* Intrinsic value__ (in-the-money payoff)
- @s2 gray 35 $35 ;; __@s2a* Time value__ (upside optionality left)
--- @opt
# How ASC 815 treats __@ti2 excluded time value__
buckets h=190
- @i1 ![coins] __@i1a* Intrinsic value (included)__
  - @i2 Moves with spot price // beyond the strike price
  - @i3 Effective hedge piece: // parks in __@i3a* OCI__ until release
- @t1 ![hourglass] __@t1a* Time value (excluded)__
  - @t2 Shrinks toward zero // as expiration nears
  - @t3 __@t3a* Amortize systematically__ // from OCI into earnings over hedge life
```

What if a company hedges with an option instead of a forward, paying a premium for one-sided protection? [ti1] An option's fair value breaks into two pieces: [s1] [s1a] intrinsic value, how far in the money the option is today, [s2] and [s2a] time value, the extra price investors pay for the chance the market moves further before expiration. [opt] Under ASC 815, a company may designate only the intrinsic value in the hedge and exclude [ti2] time value from effectiveness testing. [i1] [i1a] Changes in intrinsic value [i2] [i3] park in [i3a] OCI and release when the hedged transaction hits earnings. [t1] [t1a] What about the excluded time value? [t2] Under current ASC 815, instead of swinging wildly through earnings each quarter, the company records the initial time value in OCI and [t3] [t3a] amortizes it systematically into earnings over the life of the hedge, matching the cost of protection cleanly to the period protected.

## Discontinuing hedge accounting (stop)

```screen
# Discontinuing is __@ti1 prospective__; ask what happens to AOCI
buckets h=190
- @f1 ![bond] __@f1a* Fair value hedge stops__
  - @f2 Basis adjustment __@f2a* stays__ // in the hedged item's carrying value
  - @f3 Amortize over remaining life // (Grizzly: __@f3a* $30k ÷ 3 yrs = $10k/yr__)
- @c1 ![shield] __@c1a* Cash flow hedge stops__
  - @c2 Dedesignated or minor delay: // __@c2a* AOCI STAYS in AOCI__
  - @c3 Forecasted deal __@c3a=yellow probable not to occur__: // dump AOCI to earnings __@c3b=yellow* immediately__
--- @panda
# Panda Industries tests __@ti2 three discontinued cash flow hedges__
[left 66]
table Discontinued cash flow hedge | AOCI balance | Reclassify NOW?
- @p1 Delayed 1 month (within 2 mo) | $12,000 gain | __@a1* No (stays in AOCI)__
- @p2 Dedesignated (copper still bought) | $18,000 gain | __@a2* No (stays in AOCI)__
- @p3 Customer order canceled | $30,000 gain | __@a3=yellow* Yes: $30,000 to earnings__
[right]
image shield 1:1 w=400
```

Finish with the exam's favorite ASC 815 question: what happens when a hedge ends early, fails effectiveness, or is dedesignated? [ti1] Discontinuing hedge accounting is always prospective, never restating prior periods, and any ongoing derivative now goes straight to earnings. What about amounts already recorded? [f1] [f1a] For a fair value hedge, the cumulative basis adjustment [f2] [f2a] stays inside the hedged debt or asset and [f3] amortizes to earnings over its remaining life, like Grizzly Industries amortizing a [f3a] $30,000 bond adjustment at $10,000 a year over three remaining years. [c1] [c1a] For a cash flow hedge, memorize the golden trigger: [c2] if management simply dedesignates the hedge or the purchase slips slightly, [c2a] existing AOCI stays in AOCI until the original transaction affects earnings! [c3] Reclassify AOCI into earnings [c3b] immediately only when the forecasted transaction becomes [c3a] probable NOT to occur, meaning unlikely even within an extra two-month grace period. [panda] Test [ti2] Panda Industries' three hedges at year-end: [p1] a one-month shipping delay stays inside the two-month window, so the $12,000 gain [a1] stays in AOCI. [p2] A dedesignated hedge where Panda will still buy the copper also [a2] stays in AOCI. [p3] Only the canceled customer order makes the transaction probable not to occur, forcing Panda to release [a3] $30,000 to earnings right now.

## The whole thing on one screen (recap)

```screen
# Hedging a forecasted purchase under ASC 815
recap
- @r1 :shield: Cash flow hedge | Park derivative gains/losses in __@r1a* OCI__ until earnings are affected
- @r2 :package: No basis adjustment | Record inventory or equipment at __@r2a* actual cash paid__
- @r3 :layers: Same-line release | Reclassify AOCI into __@r3a* COGS or depreciation__ as goods sell or depreciate
- @r4 :hourglass: Option time value | Exclude from effectiveness and __@r4a* amortize systematically__ to earnings
- @r5 :refresh-cw: Fair value hedge stop | Keep basis adjustment in carrying value and __@r5a* amortize__ over remaining life
- @r6 :alert-triangle: Cash flow hedge stop | Keep AOCI unless forecasted deal is __@r6a* probable NOT to occur__
```

Here's the whole sequence. [r1] A cash flow hedge parks derivative gains and losses in [r1a] OCI until the hedged item hits net income. [r2] Under US GAAP, there is no basis adjustment: record inventory or equipment at [r2a] actual spot cost paid. [r3] Release AOCI into the exact same income line, [r3a] COGS or depreciation, matching the period earnings are affected. [r4] For options, excluded time value [r4a] amortizes systematically into earnings over the hedge life. [r5] When a fair value hedge stops, the basis adjustment stays in carrying value and [r5a] amortizes over remaining life. [r6] When a cash flow hedge stops, AOCI stays put unless the forecasted transaction is [r6a] probable not to occur, which dumps AOCI into earnings immediately.

## Where to go next (outro)

Whenever a BAR question gives you a cash flow hedge of a future purchase, ask one question before touching net income: has the hedged item hit the income statement yet? [links] The full Derivatives and Hedge Accounting chapter is free on cpabear.com, with practice questions on AOCI reclassification and discontinued hedges. [next] Next, we stay in Unit 11 for the lessor's operating lease, variable lease payments, and subleases under ASC 842. [date] See you there.
