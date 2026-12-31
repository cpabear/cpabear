---
number: 14.7
title: When the parent uses // the equity method
subtitle: Undoing the equity method, consolidated cash flows, and EPS
bear: globe
voice: Rob
spoken: shine
strip: Equity method | Eliminations | Cash flows | Parent EPS
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## One rule: the parent's method never changes the group (hook)

```screen
# The parent's own books __@ti1 never change consolidation__
[left 42]
image explains-books 4:3 w=500
[right]
big Under ASC 810, consolidated results stay __@same* identical__
list plain
- @h1 Parent may use the __@h1a cost method__ // or the __@h1b* equity method__ internally
- @h2 Only the __@h2a* worksheet eliminations__ // change between the two methods
--- @undo0
# Why consolidation __@ti1b undoes the equity method__
[left 40]
image closing-books-funnel 4:3 w=480
[right]
list plain
- @h3 Under the equity method, the parent // already books __@h3a* its share of profit__
- @h4 Consolidation __@h4a* removes that line__ // and brings in __@h4b 100% of the subsidiary__
--- @cmp
# Cost method vs. equity method on __@ti2 the parent's books__
buckets h=190
- @c1 ![ledger] __@c1a* Cost method__
  - @c2 Investment stays at original cost
  - @c3 Dividends booked as // __@c3a dividend income__
- @c4 ![scale] __@c4a* Equity method__
  - @c5 Investment grows with // __@c5a* equity in earnings__
  - @c6 Dividends __@c6a* reduce__ // the investment account
--- @why
# Why the equity method gives a __@ti3 built-in check__
[left 40]
image checklist 1:1 w=440
[right]
big Parent separate books match the group:
list plain
- @w1 Parent net income equals // __@w1a* net income attributable to parent__
- @w2 Parent retained earnings equal // __@w2a* consolidated retained earnings__
- @w3 Total consolidated net income is // __@w3a=yellow* higher by the NCI share__
```

In its own books, a parent can track a subsidiary at cost or by the equity method. [ti1] Either way, [same] the finished consolidated statements under ASC 810 stay identical. [h1] Whether a parent chooses the [h1a] cost method or the [h1b] equity method internally, [h2] only the [h2a] worksheet eliminations change. [undo0] Here is why consolidation [ti1b] undoes the equity method. [h3] Under the equity method, the parent already records [h3a] its share of subsidiary profit on one single line. [h4] Consolidation [h4a] removes that line and puts [h4b] 100% of the subsidiary's revenues and expenses in its place. [cmp] Compare both methods on [ti2] the parent's own books. [c1] Under the [c1a] cost method, [c2] the investment sits at original cost [c3] and dividends hit [c3a] dividend income. [c4] Under the [c4a] equity method, [c5] the investment grows with [c5a] equity in earnings [c6] and [c6a] shrinks when dividends arrive. [why] That gives you a [ti3] built-in check on exam day. [w1] The parent's separate net income equals [w1a] net income attributable to the parent, [w2] and its retained earnings equal [w2a] consolidated retained earnings. [w3] Total consolidated net income is [w3a] higher by the noncontrolling interest, or NCI, share. [title] In this video, we will trace [books] Bear Co.'s equity-method entries, undo [undo] them on the worksheet, post [year2] Year 2 follow-up entries, map [cashop] operating and investing cash flows, classify [cashfin] financing flows with NCI, and compute [eps] consolidated earnings per share.

## Bear Co.'s equity-method entries (books)

```screen
strip 1
# Bear Co. buys __@ti1 80% of Polar Co.__ on Day 1
[left 40]
image stake 1:1 w=440
[right]
big January 1, Year 1 acquisition
list plain
- @a1 Cash paid by Bear Co. (80%): __@a1a $640,000__
- @a2 Fair value of 20% NCI: __@a2a $160,000__
- @a3 Polar Co. cash on hand, Jan 1: __@a3a $40,000__
--- @y1facts
# Year 1 operating facts for __@ti1b Bear Co. and Polar Co.__
table Year 1 separate results | Amount
- @f1 Bear Co. own operations (before Polar Co.) | $400,000
- @f2 Polar Co. reported net income | 100,000
- @f3 Step-up depreciation and amortization | __@f3a (15,000)__
- @f4 Polar Co. dividends declared ($16k Bear Co., $4k NCI) | 20,000
--- @eqje
# Bear Co.'s Year 1 __@ti2 equity in Polar Co.'s earnings__
journal Bear Co.'s own books (Year 1)
- @e1 Dr __@e1a Investment in Polar Co.__ | 68,000
- @e2 Cr __@e2a* Equity in Polar Co.'s earnings__ | 68,000
eq @e3 80% × ($100,000 - $15,000) | @e4 = ((@e4v **$68,000**))
--- @divje
# Bear Co.'s __@ti3 $16,000 dividend__ lowers the investment
journal Bear Co.'s own books (Year 1)
- @d1 Dr __@d1a Cash__ | 16,000
- @d2 Cr __@d2a* Investment in Polar Co.__ | 16,000
text @d3 Polar Co. paid $20,000 total: __@d3a $16,000 to Bear Co.__, $4,000 to NCI
--- @invt1
strip done 1 @t4 $692,000
# Bear Co.'s __@ti4 Investment account__ ends at $692,000
tacct Investment in Polar Co. (Bear Co.'s books)
- @t1 left Jan 1 acquisition cost | 640,000
- @t2 left __@t2a Equity in earnings (80%)__ | 68,000
- @t3 right __@t3a Dividends received (80%)__ | 16,000
- @t4 left (total) Dec 31 ending balance | ((@t4v 692,000))
text @t5 Bear Co. separate NI: $400,000 + $68,000 = __@t5a* $468,000__
```

Follow Bear Co. buying [ti1] 80% of Polar Co. on January 1, Year 1, using the equity method on its own books. [a1] Bear Co. pays [a1a] $640,000 cash, [a2] and the 20% NCI fair value is [a2a] $160,000. [a3] Note for cash flows later that Polar Co. already holds [a3a] $40,000 cash on closing day. [y1facts] Here are the Year 1 results for [ti1b] both companies: [f1] Bear Co.'s own operations earn $400,000, [f2] Polar Co. reports $100,000 net income, [f3] acquisition step-ups add [f3a] $15,000 of extra depreciation and amortization, [f4] and Polar Co. declares $20,000 in total dividends. [eqje] First compute Bear Co.'s [ti2] equity in earnings: [e3] take 80% of Polar's $85,000 adjusted profit, [e4] which equals [e4v] $68,000. [e1] Bear debits [e1a] Investment in Polar Co. [e2] and credits [e2a] equity in earnings for that full share. [divje] Next record Bear's [ti3] dividend share. [d3] Of Polar's total payout, [d3a] $16,000 goes to Bear Co. [d1] Bear debits [d1a] cash [d2] and credits [d2a] Investment in Polar Co. for that amount, never dividend income. [invt1] Check Bear's [ti4] Investment T-account: [t1] start with the opening cost, [t2] add [t2a] equity in earnings, [t3] subtract [t3a] dividends received, [t4] and the balance ends at [t4v] $692,000. [t5] Meanwhile Bear's separate net income reaches [t5a] $468,000.

## Undoing the equity method in consolidation (undo)

```screen
strip 2
# Entry A: undo __@ti1 $68,000 equity in earnings__
journal Consolidation worksheet (Year 1)
- @u1 Dr __@u1a* Equity in Polar Co.'s earnings__ | 68,000
- @u2 Cr __@u2a Investment in Polar Co.__ | 68,000
note @u3 Why undo it? ;; Keeping this line alongside Polar Co.'s income __@u3a=yellow* double-counts 80%__ of Polar Co.
--- @dbltrap
# What happens if you __@ti1b forget Entry A__?
table Consolidated NI check | Math | Result
- @dt1 Forgot Entry A (counts 80% twice) | $468k + $100k - $15k | __@dt1a=yellow $553,000__
- @dt2 (total) __@dt2a* After Entry A removes $68k__ | $400k + $100k - $15k | ((@dt2v $485,000))
--- @undodiv
# Entry B: reverse __@ti2 Polar Co.'s $20,000 dividend__
journal Consolidation worksheet (Year 1)
- @v1 Dr __@v1a* Investment in Polar Co.__ | 16,000
- @v2 Dr __@v2a Noncontrolling interest (NCI)__ | 4,000
- @v3 Cr __@v3a Dividends declared (Polar Co.)__ | 20,000
text @v4 Here the $16,000 restores __@v4a* the investment account__ (not dividend income)
--- @invzero
# __@ti3 Investment in Polar Co.__ drops to $640,000, then $0
tacct Investment in Polar Co. (worksheet)
- @z1 left Bear Co. ending balance | 692,000
- @z2 right Entry A: undo equity earnings | 68,000
- @z3 left Entry B: restore dividend | 16,000
- @z4 right __@z4a* CAR IN BIG elimination__ | 640,000
- @z5 left (total) Consolidated balance | ((@z5v 0))
--- @nisplit
# Consolidated net income hits __@ti4 $485,000__
stack max=485000 Who earned it: $485,000
- @ns1 gray 400000 $400,000 ;; Bear Co.'s own operations
- @ns2 dark 85000 $85,000 ;; Polar Co. ($100k - $15k step-up)
stack max=485000 Who owns it: $485,000
- @ns3 gray 468000 __@ns3a* $468,000__ ;; Bear Co. (matches separate NI)
- @ns4 green 17000 __@ns4a $17,000__ ;; NCI (20% × $85,000)
--- @nicheck
strip done 2 @nc3 $468,000
# The built-in check: __@ti4b Bear Co.'s $468,000 matches__
statement Bear Co. ;; Bottom of consolidated income statement | Year 1
- @nc1 Consolidated net income | $485,000
- @nc2 Less: net income attributable to NCI | (17,000)
- @nc3 (double) __@nc3a* Net income attributable to Bear Co.__ | ((@nc3v $468,000))
text @nc4 Identical to Bear Co.'s __@nc4a* separate equity-method net income__
```

Now undo Bear Co.'s equity-method entries on the consolidation worksheet. [ti1] Entry A reverses the equity in earnings line: [u1] debit [u1a] equity in earnings [u2] and credit [u2a] Investment in Polar Co. for $68,000. [u3] Keeping it alongside Polar's own ledger would [u3a] double-count 80% of Polar's profit. [dbltrap] Look at what breaks if you [ti1b] forget Entry A: [dt1] stacking Polar's adjusted income on top of Bear's separate profit inflates the group to [dt1a] $553,000. [dt2] Removing [dt2a] that equity-method line lands right on the true [dt2v] $485,000. [undodiv] Entry B reverses [ti2] Polar Co.'s dividend: [v1] debit [v1a] Investment in Polar Co. for $16,000, [v2] debit [v2a] NCI for $4,000, [v3] and credit [v3a] dividends declared for $20,000. [v4] Unlike the cost method, Bear's share restores [v4a] the investment account. [invzero] Watch [ti3] the Investment T-account clear out. [z1] Start at Bear's ending balance, [z2] credit away the earnings, [z3] and debit back the dividend to return to acquisition cost. [z4] Then [z4a] {CAR IN BIG|car in big} removes that cost, [z5] leaving [z5v] zero on the consolidated sheet. [nisplit] See how group profit breaks down. [ns1] Bear's own operations [ns2] plus Polar's $85,000 adjusted profit total [ti4] $485,000. [ns4] NCI receives 20%, or [ns4a] $17,000, [ns3] leaving [ns3a] $468,000 for Bear Co. [nicheck] Check the bottom lines: [nc1] consolidated net income [nc2] minus the NCI share [nc3] [nc3a] equals [nc3v] $468,000 attributable to Bear Co., [nc4] matching [ti4b] Bear's [nc4a] separate equity-method net income.

## Year 2 follow-up entries (year2)

```screen
strip 2
# Year 2: __@ti1 unrealized Year 1 profit__ must carry forward
[left 40]
image packages 1:1 w=440
[right]
big Upstream inventory profit from Year 1
list plain
- @y1 Polar Co. sold inventory to Bear Co. // with __@y1a $10,000 unrealized profit__
- @y2 Bear Co. sells those goods to // outside customers in __@y2a Year 2__
- @y3 Year 2 worksheet cuts COGS by // __@y3a* $10,000__ to realize it
--- @y2je
# Under the equity method, debit __@ti2 Investment in Polar Co.__
journal Year 2 worksheet (upstream beginning inventory)
- @yj1 Dr __@yj1a* Investment in Polar Co. (80%)__ | 8,000
- @yj2 Dr __@yj2a Noncontrolling interest (NCI, 20%)__ | 2,000
- @yj3 Cr __@yj3a Cost of goods sold (COGS)__ | 10,000
--- @y2cmp
# Cost method vs. equity method in __@ti2b Year 2__
buckets h=190
- @yc1 ![ledger] __@yc1a* Cost method__
  - @yc2 Parent's $8,000 debits // __@yc2a* Retained earnings__
  - @yc3 NCI still takes 20% ($2,000)
- @yc4 ![scale] __@yc4a* Equity method__
  - @yc5 Parent's $8,000 debits // __@yc5a* Investment in Polar Co.__
  - @yc6 Parent already deferred it inside Investment
--- @y2land
# Same swap for __@ti3 intercompany land__ held in Year 2
[left 38]
image trial-balance-sorter 4:3 w=440
[right]
big Downstream land sold at a $30,000 gain
journal Year 2+ worksheet (equity method)
- @yl1 Dr __@yl1a* Investment in Polar Co.__ | 30,000
- @yl2 Cr __@yl2a Land__ | 30,000
text @yl3 Downstream: __@yl3a* 100%__ hits Investment, zero hits NCI
--- @y2sum
# Quick Year 2+ __@ti3b carry-forward map__
table Prior-year profit | Equity method debit | Upstream NCI?
- @ys1 Beginning inventory | __@ys1a* Investment__ | Yes (20%)
- @ys2 Intercompany land | __@ys2a* Investment__ | Yes if upstream
- @ys3 Intercompany equipment | __@ys3a* Investment__ | __@ys3b Yes if upstream__
```

Now catch one Year 2 carry-forward rule. [ti1] Because worksheet entries never post to either ledger, Year 1 unrealized profits must carry forward into Year 2. [y1] Suppose Polar Co. had [y1a] $10,000 of upstream profit in Bear's Year 1 ending inventory, [y2] and Bear sells those goods to customers in [y2a] Year 2. [y3] The group realizes that profit by reducing COGS by [y3a] $10,000. [y2je] Under the equity method, [yj1] debit [ti2] [yj1a] Investment in Polar Co. for 80%, [yj2] debit [yj2a] NCI for 20%, [yj3] and credit [yj3a] cost of goods sold, or COGS, for the full amount. [y2cmp] Compare both methods in [ti2b] Year 2. [yc1] Under the [yc1a] cost method, [yc2] Bear's share debits beginning [yc2a] retained earnings, [yc3] while NCI still takes 20%. [yc4] Under the [yc4a] equity method, [yc5] Bear debits [yc5a] Investment in Polar Co., [yc6] because Bear already deferred its share inside that account. [y2land] The same swap applies to [ti3] intercompany land still held in Year 2: on a downstream $30,000 gain, [yl1] debit [yl1a] Investment in Polar Co. [yl2] and credit [yl2a] land for the full gain, [yl3] putting [yl3a] 100% into Investment and zero into NCI. [y2sum] Keep this [ti3b] Year 2 map handy: whether carrying forward [ys1] beginning inventory, [ys2] land, or [ys3] equipment, the equity method always debits [ys1a] [ys2a] [ys3a] Investment instead of parent retained earnings, and you split with NCI whenever the original sale was [ys3b] upstream.

## Operating and investing cash flows (cashop)

```screen
strip 3
# Operating cash flows start from __@ti1 consolidated net income__
[left 38]
image cash 1:1 w=420
[right]
big Indirect method (Year 1)
list plain
- @o1 Start from __@o1a* $485,000 consolidated NI__, // not $468,000 parent-only NI
- @o2 All of Polar Co.'s operating cash flows // belong inside the group
--- @nonci
# Never adjust operating cash for __@ti1b NCI's $17,000 share__
[left 38]
image check 1:1 w=420
[right]
big Allocation, not a cash flow
list plain
- @o3 Do __@o3a=yellow* not__ subtract NCI's $17,000
- @o4 Do __@o4a=yellow* not__ add back NCI's $17,000 // as a noncash expense
- @o5 Consolidated net income already // holds __@o5a* 100% of the group__
--- @cfobr
# Bear Co. Year 1 __@ti2 operating cash flow bridge__
bridge h=420 min=400000 $
- @cb1 (start) Consolidated // net income | 485000
- @cb2 Depr. and // amort. | +75000
- @cb3 Receivables // increase | -20000
- @cb4 (total) Operating // cash flow | ((@cb4v 540000))
small Columns start at $400,000
--- @cfia
# Investing cash flow: cash paid __@ti3 net of cash acquired__
[left 38]
image bank 1:1 w=420
[right]
eq @ci1 $640,000 cash paid | @ci2 - $40,000 Polar Co. cash | @ci3 = ((@ci3v **$600,000**))
text @ci4 Subtract __@ci4a* 100%__ of Polar Co.'s cash, never just 80%
--- @acfees
# Where do __@ti3b acquisition legal fees__ go on cash flows?
buckets h=190
- @af1 ![bank] __@af1a* Purchase price ($600k net)__
  - @af2 Obtaining control of Polar Co.
  - @af3 __@af3a* Investing__ cash outflow
- @af4 ![invoice] __@af4a* Legal and advisory fees__
  - @af5 Expensed immediately under GAAP
  - @af6 __@af6a=yellow* Operating__ cash outflow
```

Now switch to consolidated cash flows, where three rules show up repeatedly on the exam. [ti1] First, indirect operating cash flows always start from consolidated net income. [o1] Begin at [o1a] $485,000 rather than Bear Co.'s parent-only profit, [o2] because all of Polar Co.'s operating cash flows belong inside the group. [nonci] Watch the classic trap around [ti1b] NCI's profit share. [o3] Do [o3a] not subtract it, [o4] and do [o4a] not add it back as a noncash expense. [o5] Consolidated net income already reflects [o5a] 100% of the group. [cfobr] Walk Bear Co.'s [ti2] operating cash flow bridge: [cb1] start at consolidated net income, [cb2] add $75,000 of depreciation and amortization, [cb3] subtract a $20,000 rise in receivables, [cb4] and reach [cb4v] $540,000 of operating cash flow. [cfia] Second, report cash paid for an acquisition [ti3] net of cash acquired. [ci1] Bear paid $640,000 cash, [ci2] while Polar Co. brought $40,000 of cash into the group, [ci3] leaving a net investing outflow of [ci3v] $600,000. [ci4] Always subtract [ci4a] 100% of Polar's cash, never just 80%. [acfees] Keep [ti3b] acquisition fees separate too: [af1] [af1a] the net purchase price [af2] buys control as an [af3] [af3a] investing outflow, [af4] while [af4a] legal and advisory fees [af5] are expensed right away, making them an [af6] [af6a] operating outflow.

## Financing cash flows with the NCI (cashfin)

```screen
strip 3
# Control is the line between __@ti1 investing and financing__
timeline pad=0 0..12
- @f1 span gray 0..4 Investing
- @f2 span green 4..12 Financing
- @f3 2 w=400 Bear Co. gets control ;; Pays $600,000 net of cash
- @f4 7.2 w=380 Polar Co. NCI dividends ;; __@f4a $4,000 outflow__
- @f5 10.6 w=380 Buys 10% more in Year 2 ;; __@f5a* $90,000 outflow__
--- @y1fin
# Year 1 __@ti2 financing outflows__ include only outside dividends
table Year 1 dividends paid | Classification | Amount
- @fd1 Bear Co. dividends ($52k common, $28k preferred) | __@fd1a Financing__ | ($80,000)
- @fd2 Polar Co. dividends to Bear Co. (80%) | __@fd2a* Eliminated__ | 0
- @fd3 Polar Co. dividends to NCI (20%) | __@fd3a* Financing__ | (4,000)
- @fd4 (total) Total Year 1 financing outflow | | ((@fd4v ($84,000)))
--- @buyout
# Buying 10% more after control is __@ti3 financing, not investing__
fork
- @bo1 Does the parent already control the subsidiary? | @bo1b No > Obtaining control is an // investing outflow
- @bo2 (end) Financing outflow: transaction // between owners inside equity
--- @apicadj
strip done 3 @ap3 Financing
# Paying $90,000 to NCI records __@ti3b zero gain or loss__
[left 38]
image handshake 1:1 w=420
[right]
big Year 2 buyout of 10% from NCI
list plain
- @ap1 Cash outflow ($90,000): __@ap1a* financing__
- @ap2 Reduce NCI by 10% carrying value; // put any difference in __@ap2a* APIC__
- @ap3 Consolidated income effect: // __@ap3a=yellow* $0 gain or loss__
```

Third, classify cash flows with noncontrolling shareholders carefully. [ti1] Control is the line separating investing from financing. [f1] [f3] Paying net cash to obtain control is investing. [f2] Once Bear Co. controls Polar Co., cash paid to NCI is financing: [f4] both [f4a] $4,000 of Year 1 NCI dividends [f5] and [f5a] $90,000 paid in Year 2 for another 10%. [y1fin] Check Year 1's [ti2] financing outflows line by line. [fd1] Bear Co. pays $80,000 of common and preferred dividends to outside shareholders as [fd1a] financing. [fd2] Polar's dividend to Bear stays inside the group and is [fd2a] eliminated. [fd3] Polar's $4,000 paid to NCI leaves the group as a [fd3a] financing outflow, [fd4] totaling [fd4v] $84,000. [buyout] Test Year 2's 10% buyout: [bo1] does Bear already control Polar Co.? [bo1b] Buying control initially is investing, [bo2] yet buying more shares after control is [ti3] financing between owners. [apicadj] Look at the equity impact: [ap1] the cash outflow is [ap1a] financing, [ap2] any difference from NCI's carrying value adjusts additional paid-in capital, or [ap2a] APIC, [ap3] with [ti3b] [ap3a] zero gain or loss.

## Consolidated earnings per share (eps)

```screen
strip 4
# Consolidated EPS starts from __@ti1 parent net income__
[left 38]
image share-price 1:1 w=420
[right]
big Earnings per share (__@epsa* EPS__) numerator
list plain
- @ep1 Start from net income attributable to // __@ep1a* Bear Co.__ ($468,000)
- @ep2 Leave out __@ep2a=yellow* NCI's $17,000__ share // (belongs to Polar Co.'s other owners)
--- @epspref
# Subtract __@ti1b Bear Co.'s preferred dividends__
table Basic EPS numerator (Bear Co.) | Amount
- @pf1 Net income attributable to Bear Co. | $468,000
- @pf2 Less: Bear Co. cumulative preferred dividends | __@pf2a (28,000)__
- @pf3 (total) __@pf3a* Income available to Bear Co. common__ | ((@pf3v $440,000))
--- @epsden
# Basic EPS denominator: __@ti2 Bear Co.'s shares only__
[left 38]
image shares 1:1 w=420
[right]
big Bear Co. shares: 100,000 (ignore Polar Co.'s 25,000)
eq @ed1 $440,000 ÷ 100,000 shares | @ed2 = ((@ed2v **$4.40**))
text @ed3 Polar Co.'s stock is not Bear Co.'s stock, so __@ed3a* leave it out__
--- @epstrap
# Catch the __@ti3 two classic consolidated EPS traps__
table Bear Co. basic EPS check | Math | Result
- @et1 Wrong numerator (uses $485,000) | $457,000 ÷ 100,000 | __@et1a=yellow $4.57__
- @et2 Wrong shares (adds Polar Co.'s 25,000) | $440,000 ÷ 125,000 | __@et2a=yellow $3.52__
- @et3 (total) __@et3a* Correct basic EPS__ | $440,000 ÷ 100,000 | ((@et3v $4.40))
--- @epsmore
strip done 4 @em3 $4.40
# The same __@ti3b parent-only rule__ guides diluted and disc. ops EPS
cards h=190
- @em1 ![calculator-tape] __@em1a* Diluted EPS__ ;; Starts from __@em1b* parent-attributable__ // income too
- @em2 ![office] __@em2a* Discontinued ops__ ;; Split EPS uses __@em2b* parent share__ // of each line
- @em3 ![shares] __@em3a* Subsidiary stock__ ;; Never enters Bear Co.'s // basic share count
```

Close with consolidated earnings per share, or [epsa] EPS. [ti1] Basic EPS starts from net income attributable to the parent. [ep1] Use [ep1a] Bear Co.'s $468,000, [ep2] leaving out [ep2a] NCI's share because that profit belongs to Polar Co.'s outside owners. [epspref] Next subtract [ti1b] Bear Co.'s preferred dividends: [pf1] take parent net income, [pf2] subtract [pf2a] $28,000 of cumulative preferred dividends, [pf3] and [pf3a] [pf3v] $440,000 remains for Bear Co.'s common stockholders. [epsden] For the denominator, use [ti2] Bear Co.'s common shares alone. Bear has 100,000 shares while Polar Co. has 25,000; [ed3] Polar's shares are not Bear's stock, so [ed3a] leave them out. [ed1] Divide income available to common by Bear's shares [ed2] for [ed2v] $4.40 basic EPS. [epstrap] Spot the [ti3] two classic exam traps. [et1] Starting from total consolidated income inflates EPS to [et1a] $4.57. [et2] Adding Polar Co.'s shares drags EPS down to [et2a] $3.52. [et3] Only [et3a] parent income over parent shares gives [et3v] $4.40. [epsmore] Remember that this [ti3b] parent-only rule extends across the whole statement: [em1] [em1a] diluted EPS starts from [em1b] parent-attributable income, [em2] [em2a] discontinued operations EPS uses the [em2b] parent's share of each line, [em3] and [em3a] subsidiary shares never enter the parent's basic share count.

## The whole thing on one screen (recap)

```screen
strip off
# Equity-method parent, cash flows, and EPS
recap
- @r1 :scale: Same statements | Parent method __@r1a* never changes consolidation__
- @r2 :rotate-ccw: Undo equity | Remove __@r2a* equity earnings__ and dividends
- @r3 :package: Year 2 entries | Debit __@r3a* Investment__, not Retained earnings
- @r4 :banknote: Operating cash | Start at __@r4a* consolidated NI__; no NCI add-back
- @r5 :landmark: Control line | Control is investing; __@r5a* NCI is financing__
- @r6 :trending-up: Consolidated EPS | __@r6a* Parent NI__ less preferred, __@r6b parent shares__
```

Here is the whole chapter finale on one screen. [r1] The parent's internal method [r1a] never changes consolidated statements. [r2] On the worksheet, remove [r2a] equity in earnings and reverse subsidiary dividends to reset the investment to cost. [r3] In Year 2, carry-forward entries debit [r3a] Investment under the equity method rather than retained earnings. [r4] Indirect operating cash flows begin with [r4a] consolidated net income, never parent-only income. [r5] Obtaining control is investing net of cash acquired, while [r5a] NCI dividends and buyouts are financing. [r6] And consolidated EPS uses [r6a] parent net income minus preferred dividends over [r6b] the parent's common shares alone.

## Where to go next (outro)

Master equity-method eliminations, consolidated cash flows, and EPS, and you are ready for any consolidation task on exam day. [links] The full Consolidated Financial Statements chapter is free on cpabear.com, with practice questions and simulations. [next] Next, we move into specialized reporting and see how not-for-profit financial statements differ from business statements. [date] See you there.
