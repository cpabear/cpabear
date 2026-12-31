---
number: 14.6
title: A consolidation worksheet // from start to finish
subtitle: One group, every elimination, and the finished statements
bear: high-five
voice: Rob
spoken: shine
strip: CAR IN BIG | Intercompany | NCI split | Statements
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## Presenting two companies as one (hook)

```screen
# Consolidation snips every __@ti1 internal link__
[left 44]
image consolidation-elimination-scissors 4:3 w=540
[right]
big Under ASC 810, report __@one* one economic entity__
list plain
- @h1 Parent and subsidiary keep // __@h1a separate general ledgers__
- @h2 Eliminations live strictly on // __@h2a* the consolidation worksheet__
--- @whatelim
# Three things every worksheet __@ti1b removes__
cards h=190
- @e1 ![stake] __@e1a* Investment__ ;; Replaced by subsidiary // assets and goodwill
- @e2 ![invoice] __@e2a* Internal balances__ ;; Receivables, payables, // and dividends
- @e3 ![packages] __@e3a* Unrealized profit__ ;; Goods still held // inside the group
--- @when
# When must a parent __@ti2 consolidate__?
fork
- @w1 Does the parent own more than 50% of voting stock? | @w1b No > Use fair value or // the equity method
- @w2 Does control actually rest with the parent? | @w2b No > Do not consolidate // (bankruptcy or curbs)
- @w3 (end) Consolidate 100% of assets, // liabilities, revenues, and expenses
--- @cols
# One worksheet turns __@ti3 two trial balances into one__
[left 40]
image trial-balance-sorter 4:3 w=480
[right]
big Four columns, start to finish
list plain
- @c1 Parent plus Subsidiary at // __@c1a* 100% of every line__
- @c2 Eliminations column: // __@c2a* debits equal credits__
- @c3 Consolidated column: // outside investors only
```

When one company controls another, both keep separate books, yet investors want to see the whole group as one unit. [ti1] Consolidation snips every internal link between them. [one] Under ASC 810, consolidated statements present one single economic entity. [h1] Both companies still keep [h1a] separate general ledgers, [h2] so elimination entries live strictly on [h2a] the consolidation worksheet and never post to either ledger. [whatelim] Every worksheet [ti1b] removes three main items: [e1] [e1a] the parent's investment account, [e2] [e2a] internal balances and dividends, [e3] and [e3a] unrealized profit sitting in goods still inside the group. [when] First verify [ti2] when consolidation is required. [w1] Does the parent own more than half of the voting stock? [w1b] Below that mark, use fair value or the equity method. [w2] Even with majority stock, control must truly rest with the parent; [w2b] legal bankruptcy or severe foreign curbs break control. [w3] When control holds, bring in every line in full. [cols] Here is how [ti3] the four-column worksheet runs. [c1] Combine parent and subsidiary at [c1a] 100%, [c2] post balanced eliminations where [c2a] debits equal credits, [c3] and total across to the consolidated statements. [title] In this video, we will set up [setup] Grizzly Inc. and Polar Co., post [carinbig] the acquisition elimination entry, remove [interco] dividends, inventory profit, and receivables, compute [nci] the noncontrolling interest share, build [sheet] the full four-column worksheet, and review [present] consolidated presentation rules.

## Meet the group and the acquisition (setup)

```screen
strip 1
# Grizzly Inc. buys __@ti1 80% of Polar Co.__ on Day 1
[left 40]
image stake 1:1 w=440
[right]
big January 1, Year 1 deal
list plain
- @s1 Cash paid (80%): __@s1a $640,000__
- @s2 Fair value of 20% noncontrolling // interest (__@nci* NCI__): __@s2a $160,000__
- @s3 Total Polar Co. fair value: __@s3a* $800,000__
- @s4 Parent books use the // __@s4a cost method__
--- @bookeq
# Inside Polar Co.'s __@ti1b $500,000 book equity__
table Polar Co. equity, Jan 1, Year 1 | Amount
- @be1 Common stock | $100,000
- @be2 Additional paid-in capital (__@apic* APIC__) | 150,000
- @be3 Retained earnings, Jan 1 | 250,000
- @be4 (total) Total book equity | ((@be4v $500,000))
--- @alloc
# Split __@ti2 $800,000__ into equity, step-ups, and goodwill
stack max=800000 Total fair value of Polar Co.: $800,000
- @a1 gray 500000 $500,000 ;; Polar Co. book equity
- @a2 dark 150000 $150,000 ;; Fair value // step-ups
- @a3 green 150000 __@a3a* $150,000__ ;; Goodwill
--- @stepups
# Two __@ti3 fair value step-ups__ create Year 1 expense
cards h=190
- @f1 ![factory-machine] __@f1a* Equipment__ ;; +$100k, __@f1b $10k/yr__
- @f2 ![notes] __@f2a* Customer list__ ;; +$50k, __@f2b $5k/yr__
- @f3 ![office] __@f3a* Goodwill__ ;; $150k, not amortized
```

Meet our group on January 1 of Year 1. [ti1] Grizzly Inc. buys 80% of Polar Co.'s voting stock. [s1] Grizzly pays [s1a] $640,000 cash. [s2] The other 20% is the noncontrolling interest, or [nci] NCI, valued at [s2a] $160,000 on closing day. [s3] Together, Polar Co.'s full fair value is [s3a] $800,000, [s4] and Grizzly tracks the investment internally under the [s4a] cost method. [bookeq] Look inside Polar Co.'s [ti1b] opening book equity: [be1] common stock, [be2] additional paid-in capital, or [apic] APIC, [be3] and beginning retained earnings [be4] total [be4v] $500,000. [alloc] That splits [ti2] the full price cleanly into three blocks: [a1] Polar's book equity, [a2] $150,000 of fair value step-ups lifting identifiable net assets to $650,000, [a3] and [a3a] $150,000 of goodwill. [stepups] Check the [ti3] two write-ups that create extra group expense. [f1] [f1a] Equipment steps up by $100,000 over 10 years, adding [f1b] $10,000 of yearly depreciation. [f2] Unrecorded [f2a] customer relationships add $50,000 over 10 years, or [f2b] $5,000 of yearly amortization. [f3] [f3a] Goodwill stays untouched and is never amortized.

## CAR IN BIG and step-up expense (carinbig)

```screen
strip 1
# Entry 1: __@ti1 CAR IN BIG__ replaces the investment
journal December 31, Year 1 (CAR IN BIG)
- @e1 Dr __@e1a Common stock / APIC / Beg. RE__ | 500,000
- @e2 Dr __@e2a Equipment / Customer list__ | 150,000
- @e3 Dr __@e3a Goodwill__ | 150,000
- @e4 Cr __@e4a* Investment in Polar Co.__ | 640,000
- @e5 Cr __@e5a* Noncontrolling interest (NCI)__ | 160,000
--- @cibchk
# Entry 1 balances at __@ti1c $800,000__ on both sides
[left 38]
image scale 1:1 w=420
[right]
big Full 100% fair value check
list plain
- @cb1 Total debits: $500k + $150k + $150k = __@cb1a $800,000__
- @cb2 Total credits: $640k + $160k = __@cb2a $800,000__
- @cb3 Investment in Polar Co. drops from // $640,000 straight to __@cb3a* zero__
--- @cibkey
# Read __@ti1b CAR IN BIG__ in two halves
buckets h=190
- @k1 ![ledger] __@k1a* CAR and IN__ (equity and investment)
  - @k2 Remove Polar Co. Common, // APIC, and Beg. RE
  - @k3 Wipe Investment ($640k) // and book NCI ($160k)
- @k4 ![factory] __@k4a* BIG__ (fair values and goodwill)
  - @k5 Step up Book assets // ($100k equipment)
  - @k6 Record Intangibles ($50k) // and Goodwill ($150k)
--- @fvexp
strip done 1 @fv3 $15,000 exp
# Entry 2: post __@ti2 Year 1 step-up expense__
journal December 31, Year 1 (Step-up expense)
- @fv1 Dr __@fv1a Operating expenses__ | 15,000
- @fv2 Cr __@fv2a Equipment, net__ | 10,000
- @fv3 Cr __@fv3a Customer relationships, net__ | 5,000
note @fv4 Why post this? ;; Polar Co. keeps old cost, so the worksheet adds __@fv4a* $15,000__ of group expense.
```

Post Entry 1, called [ti1] {CAR IN BIG|car in big}, to replace the parent's investment account with fair values. [e1] Debit Polar Co.'s [e1a] common stock, APIC, and opening retained earnings for $500,000. [e2] Debit [e2a] equipment and customer relationships for the step-ups. [e3] Debit [e3a] goodwill for the residual. [e4] Credit [e4a] Investment in Polar Co. to clear the parent's cost, [e5] and credit [e5a] noncontrolling interest for opening NCI. [cibchk] Notice how Entry 1 [ti1c] balances cleanly: [cb1] debits reach [cb1a] $800,000, [cb2] credits [cb2a] match on the nose, [cb3] and the investment account drops straight to [cb3a] zero. [cibkey] Walk through each half of [ti1b] {CAR IN BIG|car in big}. [k1] [k1a] C-A-R removes Polar Co.'s [k2] opening equity accounts, while I-N clears [k3] the investment and books opening NCI. [k4] [k4a] B-I-G lifts [k5] book assets to fair value and records [k6] intangibles and goodwill. [fvexp] Now post Entry 2 for [ti2] Year 1 step-up expense: [fv1] debit [fv1a] operating expenses $15,000, [fv2] credit [fv2a] net equipment $10,000, [fv3] and credit [fv3a] customer relationships $5,000. [fv4] Because Polar Co.'s own books stay at old cost, the worksheet adds this [fv4a] extra group expense.

## Entries 3 to 6: intercompany eliminations (interco)

```screen
strip 2
# Polar Co.'s __@ti0 $20,000 dividend__ splits two ways
stack max=20000 Polar Co. Year 1 dividends declared: $20,000
- @ds1 gray 16000 $16,000 ;; 80% to Grizzly Inc. (__@ds1a* inside the group__)
- @ds2 green 4000 $4,000 ;; 20% to NCI (__@ds2a* left the group__)
text @ds3 Under the cost method, Grizzly Inc. booked its $16,000 as __@ds3a dividend income__
--- @divje
# Entry 3: eliminate __@ti1 Polar Co.'s $20,000 dividend__
[left 38]
image check 1:1 w=420
[right]
journal December 31, Year 1 (Dividends)
- @d1 Dr __@d1a Dividend income__ | 16,000
- @d2 Dr __@d2a* Noncontrolling interest__ | 4,000
- @d3 Cr __@d3a Dividends declared__ | 20,000
text @d4 Only the __@d4a* $4,000 paid outside__ reduces NCI
--- @invfact
# Upstream sale: __@ti2 Polar Co. sells goods__ to Grizzly Inc.
[left 40]
image packages 1:1 w=440
[right]
big Upstream inventory facts (Year 1)
list plain
- @i1 Polar Co. cost: __@i1a $45,000__
- @i2 Sold to Grizzly Inc. for: __@i2a $60,000__
- @i3 Intercompany gross profit: __@i3a $15,000__
- @i4 Grizzly Inc. still holds __@i4a* one-third__ // (unrealized profit: __@i4b* $5,000__)
--- @invje1
# Entry 4: remove the __@ti3 $60,000 internal sale__
journal December 31, Year 1 (Intercompany sales)
- @ij1 Dr __@ij1a Sales__ | 60,000
- @ij2 Cr __@ij2a Cost of goods sold (COGS)__ | 60,000
text @ij2b Removes the full internal sale at __@ij2c* 100%__, with zero profit change yet
--- @invje2
# Entry 5: defer __@ti3b $5,000 unrealized inventory profit__
journal December 31, Year 1 (Ending inventory profit)
- @ij3 Dr __@ij3a Cost of goods sold (COGS)__ | 5,000
- @ij4 Cr __@ij4a* Inventory__ | 5,000
note @ij5 Always 100% ;; Eliminate __@ij5a* 100%__ of unrealized profit, never just 80%.
--- @arap
strip done 2 @ar2 Done
# Entry 6: remove __@ti4 $30,000 internal receivable and payable__
[left 38]
image invoice 1:1 w=420
[right]
journal December 31, Year 1 (Open account)
- @ar1 Dr __@ar1a Accounts payable__ | 30,000
- @ar2 Cr __@ar2a Accounts receivable__ | 30,000
text @ar3 A group cannot owe itself: __@ar3a* zero income effect__
```

Now clear four intercompany items. First, trace [ti0] Polar Co.'s $20,000 dividend. [ds1] Its 80% share, $16,000, went to Grizzly Inc. and stayed [ds1a] inside the group. [ds2] The other 20%, $4,000, went to outside owners and [ds2a] left the group. [ds3] Under the cost method, Grizzly booked its share as [ds3a] dividend income. [divje] Post Entry 3 to clear [ti1] that dividend: [d1] debit [d1a] dividend income for the parent share, [d2] debit [d2a] noncontrolling interest for the outside share, [d3] and credit [d3a] dividends declared for the full payout. [d4] Only the [d4a] cash paid outside reduces NCI. [invfact] Next trace an upstream sale where [ti2] Polar Co. sold inventory to Grizzly Inc. [i1] Cost was [i1a] $45,000, [i2] price [i2a] $60,000, [i3] leaving [i3a] $15,000 gross profit. [i4] Grizzly still holds [i4a] one-third at year-end, trapping [i4b] $5,000 of unrealized profit. [invje1] Post Entry 4 for the [ti3] internal sale: [ij1] debit [ij1a] sales [ij2] and credit [ij2a] cost of goods sold, or COGS, for $60,000. [ij2b] That pulls out the full sale at [ij2c] 100%. [invje2] Post Entry 5 for the [ti3b] unrealized profit: [ij3] debit [ij3a] COGS $5,000 [ij4] and credit [ij4a] inventory $5,000. [ij5] Again, eliminate [ij5a] 100%, never just 80%. [arap] Finally, Grizzly still owes Polar $30,000 on open account. [ti4] Entry 6 [ar1] debits [ar1a] accounts payable [ar2] and credits [ar2a] accounts receivable for $30,000, [ar3] with [ar3a] zero income effect.

## Entry 7: noncontrolling interest share (nci)

```screen
strip 3
# Compute Polar Co.'s __@ti1 adjusted net income__ first
bridge h=420 $
- @n1 (start) Polar Co. // reported NI | 110000
- @n2 Step-up depr. // and amort. | -15000
- @n3 Upstream // inv. profit | -5000
- @n4 (total) Polar Co. // adjusted NI | ((@n4v 90000))
--- @ncidir
# Why __@ti1b direction__ matters for NCI
buckets h=190
- @nd1 ![packages] __@nd1a* Upstream (sub to parent)__
  - @nd2 Subsidiary recorded the profit
  - @nd3 Shared __@nd3a* 80/20__ with NCI
- @nd4 ![factory] __@nd4a* Downstream (parent to sub)__
  - @nd5 Parent recorded the profit
  - @nd6 __@nd6a=yellow* Zero effect__ on NCI
--- @ncishare
# Entry 7: NCI earns __@ti2 20% of $90,000__
journal December 31, Year 1 (NCI attribution)
- @nc1 Dr __@nc1a Net income attributable to NCI__ | 18,000
- @nc2 Cr __@nc2a* Noncontrolling interest__ | 18,000
eq @nc3 20% × $90,000 | @nc4 = ((@nc4v **$18,000**))
--- @ncitacct
strip done 3 @nt4 $174,000
# Track __@ti3 ending NCI__ in one T-account
tacct Noncontrolling interest (equity)
- @nt1 right Beginning (Jan 1 fair value) | 160,000
- @nt2 right __@nt2a Year 1 NCI income (Entry 7)__ | 18,000
- @nt3 left __@nt3a NCI dividends (Entry 3)__ | 4,000
- @nt4 right (total) Ending NCI (Dec 31) | ((@nt4v 174,000))
```

Now compute Entry 7 for the noncontrolling interest. [ti1] First find Polar Co.'s adjusted net income. [n1] Polar Co. reported $110,000 on its own books. [n2] Subtract $15,000 for Year 1 step-up expense. [n3] Subtract $5,000 of unrealized upstream inventory profit. [n4] Polar Co.'s adjusted net income is [n4v] $90,000. [ncidir] Remember why sale [ti1b] direction matters here. [nd1] On an [nd1a] upstream sale, [nd2] Polar recorded the profit, [nd3] so eliminating it is shared [nd3a] 80/20 with NCI. [nd4] On a [nd4a] downstream sale, [nd5] Grizzly recorded the profit, [nd6] so NCI sees [nd6a] zero effect. [ncishare] Give outside owners [ti2] 20% of Polar's adjusted income: [nc3] 20% of $90,000 [nc4] equals [nc4v] $18,000. [nc1] Debit [nc1a] net income attributable to NCI [nc2] and credit [nc2a] noncontrolling interest in equity for $18,000. [ncitacct] Track [ti3] ending NCI in a T-account: [nt1] opening fair value of $160,000, [nt2] plus [nt2a] Year 1 income, [nt3] minus [nt3a] dividends paid outside, [nt4] ending at [nt4v] $174,000.

## The completed four-column worksheet (sheet)

```screen
strip 4
# Income statement: __@ti1 $370,000 consolidated net income__
table In $ thousands | Grizzly Inc. | Polar Co. | Elim. | Consol.
- @is1 Sales | $1,200 | $520 | __@is1a (60)__ | $1,660
- @is2 COGS and OpEx | (920) | (410) | __@is2a +40__ | __@is2b (1,290)__
- @is3 Dividend income | 16 | 0 | (16) | 0
- @is4 (double) __@is4a Consolidated NI__ | $296 | $110 | | ((@is4v $370))
--- @issplit
# Split __@ti1b consolidated net income__ at the bottom
statement Grizzly Inc. ;; Consolidated income (in $ thousands) | Year 1
- @is4b Consolidated net income | $370
- @is5 Less: net income attributable to NCI (20%) | __@is5v* (18)__
- @is6 (double) __@is6a Net income attributable to Grizzly Inc.__ | ((@is6v $352))
text @is7 Check: Grizzly Inc. own ops ($280) + 80% of Polar Co. ($72) = __@is7a* $352__
--- @resheet
# Retained earnings: __@ti2 Grizzly Inc.'s opening RE alone__
table In $ thousands | Grizzly Inc. | Polar Co. | Elim. | Consol.
- @re1 Retained earnings, Jan 1 | $600 | $250 | (250) | __@re1v* $600__
- @re2 Net income | 296 | 110 | | 352
- @re3 Dividends declared | (100) | (20) | +20 | (100)
- @re4 (double) __@re4a Ending RE, Dec 31__ | $796 | $340 | | ((@re4v $852))
--- @bsa
# Balance sheet assets: __@ti3 $2,630,000 total assets__
table In $ thousands | Grizzly Inc. | Polar Co. | Elim. | Consol.
- @ba1 Cash, receivables, inventory | $740 | $390 | __@ba1a (35)__ | $1,095
- @ba2 Investment in Polar Co. | 640 | 0 | (640) | __@ba2v* 0__
- @ba3 Equipment, net | 800 | 450 | +90 | 1,340
- @ba4 Customer list and goodwill | 0 | 0 | +195 | 195
- @ba5 (double) __@ba5a=arrow Total assets__ | $2,180 | $840 | | ((@ba5v $2,630))
--- @bsle
# Liabilities and equity balance at __@ti4 $2,630,000__
table In $ thousands | Grizzly Inc. | Polar Co. | Elim. | Consol.
- @bl1 Accounts payable and debt | $884 | $250 | (30) | $1,104
- @bl2 Common stock and APIC | 500 | 250 | (250) | 500
- @bl3 Retained earnings, Dec 31 | 796 | 340 | | 852
- @bl4 Noncontrolling interest (NCI) | 0 | 0 | +174 | __@bl4v* 174__
- @bl5 (double) __@bl5a=arrow Total liab. and equity__ | $2,180 | $840 | | ((@bl5v $2,630))
--- @eqfin
# Consolidated equity holds __@ti4b parent equity plus NCI__
statement Grizzly Inc. ;; Consolidated equity (in $ thousands) | Dec 31, Year 1
- @eq1 Common stock and APIC | $500
- @eq2 Retained earnings | 852
- @eq3 Noncontrolling interest (NCI) | __@eq3a* 174__
- @eq4 (double) __@eq4a Total consolidated equity__ | ((@eq4v $1,526))
--- @checks
strip done 4 @ck4 Balanced
# Four __@ti5 built-in self-checks__ confirm the worksheet
[left 38]
image ledger 1:1 w=420
[right]
list ticks
- (v@ck1) Investment in Polar Co. equals __@ck1a* zero__
- (v@ck2) Parent NI equals own ops plus // __@ck2a* 80% of Polar Co.__ ($280 + $72)
- (v@ck3) Group equity equals parent equity // plus __@ck3a* $174 NCI__
- (v@ck4) Assets equal liabilities // and equity (__@ck4a* $2,630__)
```

Now read the finished four-column worksheet, shown in thousands. [is1] Sales combine both companies [is1a] minus the internal sale, reaching $1,660. [is2] Combined COGS and expenses drop for the internal sale, [is2a] add inventory profit and step-ups for a net $40 reduction, [is2b] ending at $1,290. [is3] Dividend income drops to zero. [is4] [is4a] [ti1] Consolidated net income is [is4v] $370. [issplit] Split [ti1b] that total at the bottom: [is4b] start at $370, [is5] deduct NCI's [is5v] $18, [is6] and [is6a] net income attributable to Grizzly Inc. is [is6v] $352. [is7] That matches Grizzly's own profit plus 80% of Polar's adjusted income, [is7a] $352. [resheet] Check retained earnings next. [re1] Removing Polar's opening equity leaves [ti2] [re1v] Grizzly's opening balance alone. [re2] Add parent net income [re3] and deduct Grizzly's dividend, [re4] [re4a] landing on [re4v] $852. [bsa] Now total the assets. [ba1] Current assets drop by [ba1a] $35 for internal receivables and inventory profit, reaching $1,095. [ba2] Investment in Polar Co. hits [ba2v] zero. [ba3] Net equipment includes its remaining step-up, [ba4] and intangibles plus goodwill add $195. [ba5] [ba5a] [ti3] Total consolidated assets equal [ba5v] $2,630. [bsle] Check liabilities and equity. [bl1] Payables and debt drop for the internal balance. [bl2] Common stock and APIC equal Grizzly's alone. [bl3] Retained earnings carry down, [bl4] and NCI adds [bl4v] $174. [bl5] [bl5a] Both sides [ti4] match right at [bl5v] $2,630. [eqfin] Notice how [ti4b] consolidated equity reads on the finished balance sheet: [eq1] parent stock and APIC, [eq2] consolidated retained earnings, [eq3] and [eq3a] NCI inside equity, [eq4] [eq4a] totaling [eq4v] $1,526. [checks] Always verify these [ti5] four self-checks: [ck1] the investment equals [ck1a] zero; [ck2] parent profit equals own ops plus [ck2a] 80% of Polar; [ck3] group equity equals parent equity plus [ck3a] NCI; [ck4] and both sides balance at [ck4a] $2,630.

## Presenting the consolidated statements (present)

```screen
strip off
# Three statements, __@ti1 three presentation rules__
cards h=190
- @p1 ![office] __@p1a* Balance sheet__ ;; NCI sits __@p1b* inside equity__
- @p2 ![ledger] __@p2a* Income statement__ ;; Split NI between // __@p2b* parent and NCI__
- @p3 ![shareholders] __@p3a* Changes in equity__ ;; Give NCI its own // __@p3b* separate column__
--- @ocispl
# Comprehensive income splits __@ti1b the exact same way__
[left 40]
image factory 1:1 w=440
[right]
big Combining other comprehensive income
list plain
- @oc1 Combine __@oc1a 100%__ of parent and // subsidiary OCI items
- @oc2 Attribute subsidiary OCI between // __@oc2a* parent and NCI__ by ownership %
- @oc3 Parent's own OCI stays // __@oc3a 100%__ with the parent
--- @midyr
# Mid-year deals include only __@ti2 post-acquisition results__
timeline pad=0 0..12
- @m1 year gray 0..6 Jan to June (before control)
- @m2 year green 6..12 July to Dec (__@m2a* post-acquisition__)
text @m4 Include __@m4a* 100% of parent__ all year, and __@m4b* 100% of sub__ only from July 1 on
--- @midex
# Quick mid-year check: __@ti2b July 1 acquisition__
table July 1 acquisition example | Amount
- @me1 Parent revenue (full year) | $1,000,000
- @me2 Sub revenue (July-Dec only: 6/12 of $600k) | 300,000
- @me3 Less: post-July 1 internal sales | (50,000)
- @me4 (total) __@me4a Consolidated revenue__ | ((@me4v $1,250,000))
--- @push
# __@ti3 Pushdown accounting__ leaves consolidation unchanged
[left 40]
image calendar 1:1 w=440
[right]
big Optional election on subsidiary's own books
list plain
- @pu1 Subsidiary restates assets to fair value // and books goodwill to __@pu1a* APIC__
- @pu2 Election is __@pu2a* irrevocable__ once made
- @pu3 Consolidated statements stay // __@pu3a* completely unchanged__
```

Finish with four presentation rules tested alongside worksheets. [ti1] First, know where NCI sits across three statements. [p1] On the [p1a] balance sheet, NCI sits [p1b] inside equity, never in liabilities. [p2] On the [p2a] income statement, split consolidated net income between [p2b] parent and NCI. [p3] On the [p3a] statement of changes in equity, give NCI [p3b] its own column. [ocispl] Second, comprehensive income follows [ti1b] the exact same split: [oc1] combine [oc1a] all of both companies' OCI, [oc2] share the subsidiary's OCI between [oc2a] parent and NCI by ownership percentage, [oc3] while keeping the parent's own OCI [oc3a] fully with the parent. [midyr] Third, watch mid-year acquisitions. [m1] If control starts July 1, [m2] only [ti2] [m2a] post-acquisition subsidiary results enter income: [m4] [m4a] all of the parent for the full year, and [m4b] all of the subsidiary strictly from July 1 forward. [midex] Try one quick [ti2b] July 1 check: [me1] parent brings full-year sales, [me2] the subsidiary adds only its half-year sales after closing, [me3] less internal sales after July 1, [me4] [me4a] giving [me4v] $1,250,000 consolidated revenue. [push] Fourth, [ti3] pushdown accounting lets a subsidiary record fair values and goodwill on its own separate books, [pu1] crediting [pu1a] APIC. [pu2] Once elected, it is [pu2a] irrevocable, [pu3] and it leaves consolidated statements [pu3a] completely unchanged.

## The whole thing on one screen (recap)

```screen
# Consolidation worksheet from start to finish
recap
- @r1 :scissors: Worksheet only | Eliminations never post to __@r1a* either ledger__
- @r2 :layers: CAR IN BIG | Wipe equity and investment; book __@r2a* FV, goodwill, NCI__
- @r3 :trending-down: Step-up expense | Depreciate and amortize __@r3a* write-ups__ each year
- @r4 :repeat: Intercompany | Eliminate __@r4a* 100%__ of internal sales, profit, dividends
- @r5 :pie-chart: NCI share | NCI % times __@r5a* adjusted subsidiary income__
- @r6 :check-circle: Presentation | NCI sits __@r6a* in equity__; sub included post-acquisition
```

Here is the whole consolidation workflow on one screen. [r1] Eliminations live on the worksheet and never post to [r1a] either general ledger. [r2] {CAR IN BIG|car in big} removes subsidiary equity and the investment while booking [r2a] fair values, goodwill, and beginning NCI. [r3] Depreciate and amortize [r3a] acquisition write-ups each year. [r4] Remove [r4a] 100% of internal sales, unrealized profit, dividends, and receivables. [r5] Base NCI income on [r5a] adjusted subsidiary income after step-ups and upstream profit. [r6] And present NCI [r6a] inside equity, bringing in subsidiary results only after acquisition.

## Where to go next (outro)

Follow this clear sequence and every consolidation worksheet balances with built-in self-checks. [links] The full Consolidated Financial Statements chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we see what changes when the parent uses the equity method, plus consolidated cash flows and earnings per share. [date] See you there.
