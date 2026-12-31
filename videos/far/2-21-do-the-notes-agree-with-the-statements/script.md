---
number: 2.21
title: Do the notes agree // with the statements?
subtitle: Tie every note to the statements and the ledger
bear: questions
voice: Rob
spoken: shine
strip: Inventory | PP&E | Debt & leases | Taxes | Words
links: Notes to Financial Statements: the chapter, practice questions, and simulations
---

## Why notes and statements must match (hook)

```screen
# Do the notes __@ti1 match the statements__?
[left 38]
image notes-tieout-clipboard 1:1 w=490
[right]
big @job Tying out a draft report
list plain
- @same Notes and statements describe // __@same2 the exact same facts__
- @gap When two numbers differ, // __@gap2* find which side is wrong__
- @rule Disclosure __@rule2=yellow* never replaces__ // recognition on the face
--- @four
# Four ways to __@ti2 check every note__
[left 38]
image notes-check 1:1 w=480
[right]
list numbers
- @c1 __@c1b Tie the numbers__ ;; Footnotes to statements and ledger
- @c2 __@c2b Match the policies__ ;; Note 1 methods to actual accounting
- @c3 __@c3b Spot omissions__ ;; Probable losses and concentrations
- @c4 __@c4b Check wording__ ;; Callable debt vs. balance sheet
--- @case
# Polar Logistics Corp.'s __@ti3 six Year 2 checks__
[left 48]
table Numbers to tie |
- @p1 Note 3: Inventory | $25k gap
- @p2 Note 4: PP&E | $70k gap
- @p3 Note 5: Debt | Covenant breach
[right]
table More to check |
- @p4 Note 6: Leases | $50k gap
- @p5 Note 7: Taxes | $4k DTL gap
- @p6 Notes 1 & 8 | Policy & suits
--- @tree
# Every gap ends in __@ti4 one of three ways__
stairs
- @q1 Does the ledger // match the statement? | @q1+1.0 No > Adjust statements
- @q2 Does the note // match the ledger? | @q2+1.0 No > Fix the note
- @q3 Is the gap a valid // __@q3b reconciling item__? | @q3+1.0 No > Re-check both
- @q4 (end) Both sides __@q4b* agree__
```

Notes and financial statements come from one single set of books. [job] [ti1] So always ask one clear question: do they actually match? [same] Both tell [same2] the exact same economic facts. [gap] When two lines clash, [gap2] trace them both back to the ledger to see which side is wrong. [rule] One core rule leads the whole review: a footnote [rule2] never replaces recording an item on the face. [four] Run [ti2] four checks on every draft set. [c1] [c1b] Tie every number to the face and ledger. [c2] [c2b] Match Note 1 policies to real methods. [c3] [c3b] Spot missing items. [c4] [c4b] And test debt classification wording. [case] We'll check [ti3] six Year 2 areas for Polar Logistics Corp., a public firm with a 25% tax rate: [p1] inventory, [p2] property, plant, and equipment, or PP&E, [p3] debt, [p4] leases, [p5] taxes with a deferred tax liability, or DTL, [p6] plus policies and suits. [tree] Every gap ends [ti4] one of three ways. [q1] Statements miss the ledger? Fix the statements. [q2] Note misses the ledger? Fix the note. [q3] Valid [q3b] reconciling item? Show the bridge so [q4] both sides [q4b] agree. [title] In this video, we'll tie [inv] inventory, [ppe] PP&E, [debt] debt and leases, [tax] taxes, [words] policies and suits, and [settle] settle every single gap.

## Tie the inventory note to the balance sheet (inv)

```screen
strip 1
# Note 3 shows a write-down __@ti1 the balance sheet missed__
[left 44]
doc Balance sheet ;; Draft
- @b1 Inventories | ((@b1b=black $480,000))
[right]
doc Note 3 ;; Inventories
- @n1 Raw materials | $110,000
- @n2 Work in process | 140,000
- @n3 Finished goods, cost | 230,000
- @n4 __@n4b=yellow NRV write-down__ | (25,000)
- @n5 (total) Total | ((@n5b $455,000))
--- @wh
# Check the warehouse: __@ti2 which side is right__?
[left 38]
image warehouse 1:1 w=480
[right]
big @w1 Obsolete goods: __@w1b $25,000 loss__
list plain
- @w2 Cost is $230,000; // NRV is __@w2b $205,000__
- @w3 Note 3 has the __@w3b right total__
- @w4 Writing it in Note 3 __@w4b=yellow* does not fix__ // an overstated balance sheet
--- @ije
# Adjust the statements __@ti3 for the write-down__
journal December 31, Year 2
- @j1 Dr __@j1b Cost of goods sold__ | 25,000
- @j2 Cr __@j2b* Inventories__ | ((@j2c 25,000))
text @j3 Income falls $25,000 pretax; inventory drops to __@j3b $455,000__
--- @iok
strip done 1 @k2 Fix statements
# Now the balance sheet and Note 3 __@ti4 agree__
buckets
- @k1 __@k1b Before the entry__
  - @k1c Balance sheet: $480,000
  - @k1d Note 3 total: $455,000
- @k2 __@k2b After the entry__
  - @k2c Balance sheet: __@k2d* $455,000__
  - @k2e Note 3 total: __@k2f* $455,000__
```

Start with Note 3, which shows a drop [ti1] the balance sheet missed completely. [b1] The draft balance sheet reports inventory at [b1b] $480,000. [n1] Note 3 lists $110,000 of raw materials, [n2] $140,000 of work in process, [n3] and $230,000 of finished goods at cost, [n4] then deducts a $25,000 [n4b] net realizable value, or NRV, write-down, [n5] totaling [n5b] $455,000. [wh] Check the warehouse report to see [ti2] which side is right. [w1] Obsolete stock really carries a [w1b] $25,000 loss: [w2] cost is $230,000 while NRV is only [w2b] $205,000. [w3] So Note 3 has [w3b] the right balance, and staff never booked the drop. [w4] Disclosing that loss in Note 3 [w4b] doesn't fix an overstated balance sheet. [ije] So book [ti3] the adjusting entry right away: [j1] debit [j1b] cost of goods sold $25,000, [j2] credit [j2b] inventories [j2c] $25,000. [j3] Ending stock drops cleanly to [j3b] $455,000. [iok] Now both sides [ti4] agree: [k1] [k1b] before, [k1c] $480,000 clashed with [k1d] $455,000; [k2] [k2b] after, [k2c] [k2d] the balance sheet and [k2e] [k2f] Note 3 match at $455,000.

## Roll forward PP&E depreciation (ppe)

```screen
strip 2
# Note 4 clashes with __@ti1 two statements__
[left 48]
doc Note 4 ;; PP&E (Draft)
- @d1 Accum. depr., end | $540,000
- @d2 __@d2b=yellow Year 2 depr.__ | $80,000
[right]
doc Income & cash flows
- @d3 Income statement | ((@d3b $150,000))
- @d4 Cash flow add-back | ((@d4b $150,000))
--- @truck
# Check the ledger: __@ti2 a truck was sold__
[left 38]
image truck-sale 1:1 w=470
[right]
big @tr1 Sold one delivery truck in Year 2
list plain
- @tr2 Original cost: $120,000
- @tr3 Accum. depreciation removed: // __@tr3b* $70,000__
- @tr4 Jan. 1 accum. depreciation: // __@tr4b $460,000__
--- @tacc
# The T account proves __@ti3 $150,000 of depreciation__
tacct Accumulated depreciation
- @ta1 right Jan. 1 balance | 460,000
- @ta2 left __@ta2b Removed on truck sale__ | 70,000
- @ta3 right __@ta3b* Year 2 depreciation__ | ((@ta3c 150,000))
- @ta4 right (total) Dec. 31 balance | 540,000
text @ta5 $460,000 + $150,000 - $70,000 = __@ta5b $540,000__
--- @three
# Depreciation must tie __@ti4 in three places__
cards h=190
- @th1 :file-text: __@th1b Note 4 (PP&E)__ ;; Fixed to __@th1c* $150,000__
- @th2 :bar-chart-3: __@th2b Income statement__ ;; Already $150,000
- @th3 :coins: __@th3b Cash flows__ ;; Add-back $150,000
--- @pok
strip done 2 @pk2 Fix note only
# Here the statements are right: __@ti5 no journal entry__
buckets
- @pk1 __@pk1b Why Note 4 was wrong__
  - @pk1c Staff used the $80,000 net change
  - @pk1d Forgot the $70,000 cleared // on the truck sale
- @pk2 __@pk2b How we settle it__
  - @pk2c Change Note 4 to __@pk2d* $150,000__
  - @pk2e __@pk2f=yellow Zero__ journal entry needed
```

Now check Note 4, which clashes with [ti1] two main statements. [d1] Note 4 shows ending accumulated depreciation of $540,000 [d2] and [d2b] Year 2 expense of just $80,000. [d3] Yet the income statement reports [d3b] $150,000, [d4] and the cash flow add-back reports [d4b] $150,000 too. [truck] Open the fixed asset ledger, and the clue pops out: [tr1] Polar sold [ti2] a delivery truck in Year 2. [tr2] It cost $120,000, [tr3] cleared [tr3b] $70,000 of accumulated depreciation on disposal, [tr4] and the year began at [tr4b] $460,000. [tacc] Put all three facts in a T account to prove [ti3] $150,000. [ta1] Start at $460,000 on the right, [ta2] debit [ta2b] $70,000 on the left for the sale, [ta4] and end at $540,000. [ta3] So [ta3b] Year 2 depreciation had to be [ta3c] $150,000, [ta5] since $460 plus $150 less $70 equals [ta5b] $540. [three] Depreciation must tie [ti4] in all three spots: [th1] [th1b] Note 4 fixed to [th1c] $150,000, [th2] [th2b] the income statement, [th3] and [th3b] cash flows. [pok] Notice the opposite verdict here: [ti5] no journal entry at all! [pk1] [pk1b] Staff [pk1c] took the $80,000 net balance change [pk1d] and forgot the truck sale. [pk2] [pk2b] Simply [pk2c] fix Note 4 to [pk2d] $150,000, with [pk2e] [pk2f] zero ledger adjustment.

## Check debt covenants and lease maturities (debt)

```screen
strip 3
# Note 5 calls a loan due, __@ti1 the balance sheet says long-term__
[left 46]
doc Balance sheet ;; Draft
- @db1 Current debt | $100,000
- @db2 __@db2b=yellow Long-term debt__ | $700,000
[right]
doc Note 5 ;; Long-term debt
- @dn1 Equip. note ($100k/yr) | $500,000
- @dn2 Bank loan (due Yr 6) | 300,000
- @dn3 __@dn3b=yellow Covenant broken__ | Callable
--- @cov
# Callable debt is current __@ti2 without a 12-month waiver__
[left 38]
image debt-covenant-calendar 1:1 w=480
[right]
big @cv1 Covenant broken on Dec. 31
list plain
- @cv2 Lender can demand $300,000 // __@cv2b* right now__
- @cv3 No qualifying waiver: // __@cv3b* reclassify as current__
- @cv4 Only a waiver past // __@cv4b 12 months__ keeps it long-term
--- @dfix
# Reclassify the bank loan __@ti3 on the balance sheet__
table Polar Logistics Corp. debt | Draft | Corrected
- @df1 __@df1b Current portion__ | $100,000 | ((@df1c $400,000))
- @df2 __@df2b Long-term debt__ | 700,000 | ((@df2c=black 400,000))
- @df3 (total) Total debt | $800,000 | $800,000
text @df4 Total debt stays $800,000; __@df4b* current liabilities__ jump $300,000
--- @lse
# Note 6: lease payments exceed __@ti4 the balance sheet liability__
[left 38]
image office 1:1 w=470
[right]
table Operating leases, Dec. 31 |
- @ls1 Years 3 to 7 ($40k × 5) | $200,000
- @ls2 After Year 7 | 80,000
- @ls3 (total) __@ls3b Undiscounted total__ | ((@ls3c $280,000))
- @ls4 Balance sheet liability | ((@ls4b=black $230,000))
--- @lint
# That $50,000 gap is __@ti5 imputed interest__, not an error
stack max=280000 Undiscounted lease payments: $280,000
- @li1 green 230000 __@li1b $230,000__ ;; __@li1c* Lease liability__ (present value)
- @li2 (hatch) 50000 __@li2b $50,000__ ;; Imputed // interest
text @li3 Add one reconciling line to Note 6; __@li3b* no statement error__
--- @ltrap
strip done 3 @lt3 Reclass & tie
# Reconcile to the liability, __@ti6 never the ROU asset__
buckets
- @lt1 __@lt1b Lease liability: $230,000__
  - @lt1c Present value of payments
  - @lt1d Note 6 reconciles __@lt1e* right here__
- @lt2 __@lt2b ROU asset: $218,000__
  - @lt2c Differs for prepaid rent // or lease incentives
  - @lt3 __@lt2e=yellow* Never__ reconcile payments here
```

Next, check Note 5 on debt: the note calls a loan due, while [ti1] the balance sheet says long-term. [db1] The draft has $100,000 current [db2] and [db2b] $700,000 long-term. [dn1] Note 5 lists a $500,000 note paying $100,000 a year, [dn2] plus a $300,000 bank loan due in Year 6. [dn3] But Polar [dn3b] broke a covenant, making the bank loan callable. [cov] Callable debt is current [ti2] without a 12-month waiver. [cv1] With a year-end breach, [cv2] the bank can demand $300,000 [cv2b] right now. [cv3] With no waiver, [cv3b] move it to current. [cv4] Only a waiver past [cv4b] 12 months keeps it long-term, and Note 5 must state it. [dfix] Fix [ti3] the balance sheet: [df1] [df1b] current jumps to [df1c] $400,000, [df2] [df2b] long-term falls to [df2c] $400,000, [df3] total stays $800,000 [df4] while [df4b] current liabilities jump $300,000. [lse] Now look at Note 6 on leases, where payments top [ti4] the liability. [ls1] Five years at $40,000 make $200,000, [ls2] plus $80,000 later, [ls3] for [ls3b] [ls3c] $280,000 undiscounted, [ls4] while the balance sheet says [ls4b] $230,000. [lint] That $50,000 gap is [ti5] imputed interest, not an error. [li1] [li1b] $230,000 is the discounted [li1c] lease liability, [li2] and [li2b] $50,000 is future interest. [li3] Just add that tie line to Note 6; [li3b] no statement error. [ltrap] Watch one trap: tie to the liability, [ti6] never the right-of-use, or ROU, asset. [lt1] Note 6 ties to the $230,000 [lt1b] [lt1c] [lt1d] [lt1e] liability, [lt2] while the $218,000 [lt2b] ROU asset [lt2c] shifts for rent paid early or perks, so [lt3] [lt2e] never tie there.

## Reconcile taxes across three statements (tax)

```screen
strip 4
# Why did the DTL rise $24,000 __@ti1 on $20,000 of expense__?
[left 38]
image tax-return 1:1 w=470
[right]
table Polar Logistics Corp., Year 2 |
- @tx1 DTL, Jan. 1 | $120,000
- @tx2 DTL, Dec. 31 | 144,000
- @tx3 (total) __@tx3b Change in DTL__ | ((@tx3c=black $24,000))
- @tx4 Note 7 deferred tax expense | ((@tx4b $20,000))
--- @oci
# The missing $4,000 went __@ti2 straight to OCI__
stack max=24000 Total DTL increase: $24,000
- @oc1 green 20000 __@oc1b $20,000__ ;; __@oc1c* Deferred tax expense__ (income statement)
- @oc2 dark 4000 __@oc2b $4,000__ ;; __@oc2c Tax on // OCI gain__
text @oc3 25% tax on $16,000 AFS unrealized gain __@oc3b* bypasses tax expense__
--- @tp
# Now tie cash taxes paid __@ti3 with one T account__
tacct Income taxes payable
- @tp1 right Jan. 1 balance | 40,000
- @tp2 right __@tp2b Current tax expense__ | 160,000
- @tp3 left __@tp3b* Income taxes paid__ | ((@tp3c 152,000))
- @tp4 right (total) Dec. 31 balance | 48,000
text @tp5 Total tax expense ($180k) = $160k current + __@tp5b $20k deferred__
--- @tpaid
# Taxes paid must tie __@ti4 in two places__
buckets
- @pd1 __@pd1b Statement of cash flows__
  - @pd1c Supplemental disclosure: // __@pd1d* $152,000__ paid
- @pd2 __@pd2b Note 7: Income taxes__
  - @pd2c Split by federal, state, // and foreign taxes
  - @pd2d Must sum to __@pd2e* $152,000__
--- @tok
strip done 4 @tk2 Already ties
# Both tax checks __@ti5 tie cleanly__
cards h=190
- @tk1 :layers: __@tk1b DTL change__ ;; $20k IS + $4k OCI = __@tk1c* $24k__
- @tk2 :receipt: __@tk2b Taxes paid__ ;; Cash flows = Note 7 = __@tk2c* $152k__
text @tk3 Knowing the OCI link stops you from booking __@tk3b=yellow* a bogus entry__
```

Check Note 7 on taxes, where a gap looks odd at first. [tx1] Polar's DTL opened at $120,000 [tx2] and closed at $144,000, [tx3] up [tx3b] [tx3c] $24,000. [tx4] Yet Note 7 and income show [tx4b] $20,000 of deferred tax expense. Why did DTL rise $24,000 [ti1] on $20,000 of expense? [oci] Check comprehensive income: the extra $4,000 went [ti2] straight to OCI! [oc1] [oc1b] $20,000 hit [oc1c] income tax expense. [oc2] The other [oc2b] $4,000 is [oc2c] 25% tax on a $16,000 unrealized available-for-sale, or AFS, bond gain, [oc3] which goes to OCI and [oc3b] skips tax expense. [tp] Next, tie cash taxes paid [ti3] in a T account. [tp1] Taxes payable started at $40,000, [tp2] added [tp2b] $160,000 current tax, [tp4] and ended at $48,000. [tp3] So [tp3b] cash paid is [tp3c] $152,000, [tp5] while total tax expense is $160 plus [tp5b] $20 deferred. [tpaid] That $152,000 must match [ti4] in two spots: [pd1] [pd1b] cash flows show [pd1c] [pd1d] $152,000, [pd2] and [pd2b] Note 7's [pd2c] federal, state, and foreign split must sum to [pd2d] [pd2e] $152,000 too. [tok] Both checks [ti5] tie cleanly: [tk1] [tk1b] DTL sums to [tk1c] $24 thousand, [tk2] [tk2b] cash paid matches at [tk2c] $152 thousand, [tk3] and knowing OCI stops [tk3b] a bad entry.

## Check the words, policies, and contingencies (words)

```screen
strip 5
# Note 1 policy __@ti1 conflicts with the ledger__
[left 38]
image signpost 1:1 w=470
[right]
big @po1 Note 1 says __@po1b FIFO__
list plain
- @po2 Inventory subledger uses // __@po2b=yellow weighted average__
- @po3 Policies must match // __@po3b* actual accounting__
- @po4 Either fix the numbers, // or book a __@po4b principle change__
--- @suit
# Note 8: a probable loss __@ti2 cannot stay note-only__
[left 38]
image courthouse 1:1 w=470
[right]
big @su1 Suit A: __@su1b probable__ loss
list plain
- @su2 Range: __@su2b $60,000 to $140,000__
- @su3 No single best estimate
- @su4 Under GAAP: accrue the // __@su4b* minimum ($60,000)__ and disclose
--- @sje
# Accrue Suit A __@ti3 on the statements__
journal December 31, Year 2
- @js1 Dr __@js1b Loss from litigation__ | 60,000
- @js2 Cr __@js2b* Estimated liability__ | ((@js2c 60,000))
text @js3 Disclose the full $60,000 to $140,000 range in __@js3b Note 8__
--- @other
# Three contingency rules __@ti4 that already agree__
buckets
- @ot1 __@ot1b Reasonably possible__
  - @ot1c Suit B ($200,000): // __@ot1d* disclose only__, $0 accrued
- @ot2 __@ot2b Gain contingencies__
  - @ot2c __@ot2d=yellow Never accrue__ early
  - @ot2e Disclose with care
- @ot3 __@ot3b Remote losses__
  - @ot3c No note needed, // __@ot3d* except guarantees__
--- @conc
# Spot one omitted risk: __@ti5 customer concentration__
[left 46]
doc Sales subledger ;; Year 2
- @cn1 Top shipper | ((@cn1b 42% of sales))
- @cn2 Related party? | No
- @cn3 Note mention? | __@cn3b=yellow None__
[right]
list
- (x@cn4) @cn4 Heavy volume does __@cn4b=yellow not__ make // a vendor or buyer related
- (v@cn5) @cn5 Disclose as a __@cn5b* concentration__ // under risks and uncertainties
--- @habit
strip done 5 @hb3 Fix both
# Never stop after __@ti6 the numbers tie__
list numbers
- @hb1 __@hb1b Read Note 1__ ;; Match methods to the subledgers
- @hb2 __@hb2b Scan contingencies__ ;; Probable losses must be accrued
- @hb3 __@hb3b Check omissions__ ;; Estimates statement and concentrations
```

Even after totals tie, read the words. [po1] Note 1 says Polar uses first-in, first-out, or [po1b] FIFO, which [ti1] clashes with the ledger. [po2] The stock ledger uses [po2b] weighted average! [po3] Policies must match [po3b] real accounting: [po4] recompute on FIFO, or treat a true switch as a [po4b] principle change and update Note 1. [suit] Next, read Note 8 on suits. [su1] Suit A has a [su1b] probable loss [su2] from [su2b] $60,000 to $140,000, [su3] with no best estimate, yet zero accrual. It [ti2] can't stay note-only! [su4] Under GAAP, accrue [su4b] the $60,000 minimum and disclose the range. [sje] Book Suit A [ti3] on the face: [js1] debit [js1b] loss $60,000, [js2] credit [js2b] liability [js2c] $60,000, [js3] and keep the range in [js3b] Note 8. [other] Contrast three rules that [ti4] match zero accrual. [ot1] Suit B is [ot1b] reasonably possible for $200,000, so [ot1c] [ot1d] note-only is right. [ot2] [ot2b] Gain contingencies are [ot2c] [ot2d] never accrued [ot2e] and disclosed with care. [ot3] [ot3b] Remote losses need [ot3c] no note, [ot3d] except guarantees. [conc] Finally, catch one missing risk: [ti5] concentration. [cn1] One shipper is [cn1b] 42% of sales, [cn2] isn't a related party, [cn3] and has [cn3b] no note. [cn4] High sales [cn4b] don't make a buyer related, [cn5] so disclose a [cn5b] concentration under risks and uncertainties. [habit] Never stop once [ti6] numbers agree: [hb1] [hb1b] match Note 1, [hb2] [hb2b] accrue probable losses, [hb3] and [hb3b] check missing risk notes.

## Settle every difference in one view (settle)

```screen
strip off
# Three gaps where __@ti1 the statements were wrong__
table Polar Logistics Corp. adjustments | What was off | Fix
- @st1 __@st1b Inventory__ (Note 3) | Missed $25k NRV drop | __@st1c Dr COGS, Cr Inv.__
- @st2 __@st2b Callable debt__ (Note 5) | $300k left long-term | __@st2c Move to current__
- @st3 __@st3b Suit A__ (Note 8) | Probable loss unaccrued | __@st3c Accrue $60k min.__
text @st4 Disclosing an error in a note __@st4b=yellow* never fixes__ the statements
--- @sfix
# Three items where __@ti2 statements stayed untouched__
table Note fixes and confirmed ties | Finding | Action
- @sf1 __@sf1b PP&E depr.__ (Note 4) | Missed $70k sale | __@sf1c Fix Note 4 to $150k__
- @sf2 __@sf2b Lease gap__ (Note 6) | $50k imputed interest | __@sf2c Add tie line__
- @sf3 __@sf3b DTL & tax__ (Note 7) | $4k tax went to OCI | __@sf3c* Confirmed, no change__
--- @ledg
# Let the ledger __@ti4 settle every conflict__
[left 38]
image ledger 1:1 w=470
[right]
list
- (v@lg1) @lg1 __@lg1b Missed entry or reclass__ ;; Adjust the statements
- (v@lg2) @lg2 __@lg2b Bad schedule or wording__ ;; Edit the note only
- (v@lg3) @lg3 __@lg3b Valid timing or OCI link__ ;; Confirm and keep both
--- @done
# Ready to issue when __@ti3 every link ties__
[left 38]
image notes-tieout-clipboard 1:1 w=490
[right]
big @dn1 One set of books, __@dn1b one story__
list plain
- @dn2 Face totals equal __@dn2b footnote totals__
- @dn3 Policies match __@dn3b real methods__
- @dn4 Risks and covenants match __@dn4b* classifications__
```

Now group all six findings side by side so you can see the pattern. First, the three gaps where [ti1] the statements were wrong. [st1] [st1b] Inventory missed a $25,000 NRV drop, so [st1c] debit COGS and credit inventory. [st2] [st2b] Callable debt of $300,000 [st2c] moves up to current liabilities. [st3] And [st3b] probable Suit A [st3c] accrues its $60,000 minimum loss. [st4] Writing any of those in a note [st4b] never fixes the face. [sfix] Next, the three checks where [ti2] the statements stayed clean. [sf1] [sf1b] Note 4 forgot $70,000 cleared on a truck sale, so [sf1c] fix Note 4 to $150,000. [sf2] [sf2b] Note 6's $50,000 gap is imputed interest, so [sf2c] add a tie line. [sf3] And [sf3b] Note 7's $4,000 DTL gap is OCI tax, [sf3c] already right. [ledg] Always let the ledger [ti4] settle every single clash: [lg1] [lg1b] missed entries adjust the face, [lg2] [lg2b] bad schedules fix the note, [lg3] and [lg3b] real links like OCI stay put. [done] A report is ready to issue when [ti3] every link ties: [dn1] one ledger tells [dn1b] one clean story, [dn2] face totals match [dn2b] note totals, [dn3] Note 1 matches [dn3b] real methods, [dn4] and risks match [dn4b] classifications.

## The whole thing on one screen (recap)

```screen
# Do the notes __@ti1 agree with the statements__?
recap
- @r1 :alert-triangle: Core rule | @r1b Disclosure __@r1c* never replaces__ recognition
- @r2 :package: Inventory & PP&E | @r2b Book NRV drops; tie depr. in __@r2c* three places__
- @r3 :lock-open: Debt covenants | @r3b Callable debt is __@r3c* current__ without a 12-month waiver
- @r4 :building-2: Lease maturities | @r4b Undiscounted less __@r4c* interest__ ties to liability
- @r5 :percent: Taxes & OCI | @r5b DTL moves for income __@r5c* and OCI__; tie taxes paid
- @r6 :scale: Policies & risks | @r6b Match Note 1; accrue __@r6c* probable__ losses; note risks
```

Here's the full checklist to check if the notes [ti1] match the statements. [r1] Disclosure [r1b] [r1c] never replaces booking an item on the face. [r2] Book NRV write-downs, and tie depreciation in [r2b] [r2c] all three spots. [r3] Mark callable debt as [r3b] [r3c] current unless a 12-month waiver exists. [r4] Tie lease payments less [r4b] [r4c] imputed interest right to the liability. [r5] Track DTL across income [r5b] [r5c] and OCI, and tie cash taxes paid. [r6] Match Note 1 to the books, accrue [r6b] [r6c] probable losses, and disclose big risks.

## Where to go next (outro)

When a note and a statement clash on exam day, trace both to the ledger and fix the side that broke the rule. [links] The full chapter is free on cpabear.com, along with practice questions and simulations on financial statement notes. [next] In the next video, we'll follow six transactions one by one through net income, the indirect adjustments, and all three sections of the cash flow statement. [date] See you there.
