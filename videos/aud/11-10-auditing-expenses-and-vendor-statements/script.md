---
number: 11.10
title: Auditing expenses // and vendor statements
subtitle: Reconcile what vendors say, and test what was charged to expense
bear: trophy
voice: Rob
spoken: shine
strip: Statements | Reconcile | Expenses | Analytics
links: Auditing Payables and Expenses: the chapter, practice questions, and simulations
---

## Outside bills and inside expenses (hook)

```screen
# Check __@ti1 what vendors say__ and what hit expense
[left 38]
image bills 1:1 w=480
[right]
big Payables and expenses
list plain
- @co Payables center on __@c1* completeness__: // did the client leave bills out?
- @vs __@v1* Vendor statements__ bring outside // evidence to compare with the books
- @ex Expenses mix __@e1* analytics, // recalculation, and vouching__
--- @meet
# Meet __@ti2 Polar Supply Inc.__
[left 38]
image hardware-shop 1:1 w=460
[right]
big Polar Supply Inc.
list plain
- @biz Wholesale __@b1 hardware distributor__ // in Year 1
- @sup Buys regularly from __@s1 40 suppliers__
- @non Audited under __@g1* AICPA GAAS__
--- @tie
# Why payables and expenses __@ti3 move together__
buckets h=190
- @un ![bills] Left-out bill
  - @un1 Understates __@un1b* payables__ // and __@un1c* expenses__
  - @un2 Makes profit look // __@un2b=yellow too high__
- @cl ![new-roof] Wrong account
  - @cl1 Charging a new roof // to __@cl1b* repairs expense__
  - @cl2 Tests __@cl2b* classification__
```

Auditing payables and expenses checks two sides at once: [ti1] what outside vendors say the client owes, and what management charged to expense. [co] For accounts payable, understatement is the main worry, so our focus is [c1] completeness. [vs] [v1] Monthly vendor statements bring outside evidence to compare against the client's subledger. [ex] For expenses, we combine [e1] analytics, recalculation, and targeted vouching instead of sampling every minor bill. [meet] We will follow [ti2] Polar Supply Inc., [biz] a wholesale [b1] hardware distributor in Year 1. [sup] It buys regularly from [s1] 40 suppliers, [non] audited by Bear and Partners under American Institute of Certified Public Accountants Generally Accepted Auditing Standards, or [g1] AICPA GAAS. [tie] Both sides [ti3] move together. [un] Leaving out a vendor bill understates [un1] [un1b] payables and [un1c] expenses, making profit look [un2] [un2b] too high. [cl] Charging a long-lived asset to [cl1] [cl1b] repairs breaks [cl2] [cl2b] classification. [title] In this video, we will [statements] weigh vendor statements against direct confirmations, [reconcile] reconcile a four-item vendor statement gap, [debit] handle debit balances in accounts payable, [expenses] test expenses through analytics, recalculation, and vouching, and [analytics] scan 100% of disbursements for duplicates and fake vendors.

## Vendor statements versus confirmations (statements)

```screen
strip 1
# What __@ti1 a vendor statement__ shows
[left 57]
doc December 31 statement ;; Summit Steel Co.
- @st1 Beginning balance | $110,000
- @st2 December invoices | 98,000
- @st3 Payments and credits | (62,000)
- (total) @st4 Ending balance | ((@st4b $146,000))
[right]
image letter 1:1 w=360
text @st5 Reconciling to the subledger // tests __@st5b* completeness__
--- @route
# Statement versus __@ti2 direct confirmation__
svg h=350
<text x="0" y="76" font-weight="500">Statement</text>
<text x="0" y="290" font-weight="500">Confirmation</text>
<g data-at="r1"><rect x="300" y="8" width="280" height="114" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="440" y="78" text-anchor="middle">Vendor</text></g>
<g data-at="r2"><rect x="820" y="8" width="280" height="114" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="4" /><text x="960" y="78" text-anchor="middle">Client</text></g>
<g data-at="r2"><rect x="1300" y="8" width="260" height="114" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="1430" y="78" text-anchor="middle">Auditor</text></g>
<path data-at="r1" d="M584 65H812M798 56L812 65L798 74" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path data-at="r2" d="M1104 65H1292M1278 56L1292 65L1278 74" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<text data-at="r2" x="960" y="164" text-anchor="middle" class="ax" hl="r2b=yellow*">Client could alter or withhold it</text>
<g data-at="r3"><rect x="300" y="222" width="280" height="114" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="4" /><text x="440" y="292" text-anchor="middle">Vendor</text></g>
<g data-at="r3"><rect x="1300" y="222" width="260" height="114" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="4" /><text x="1430" y="292" text-anchor="middle">Auditor</text></g>
<path data-at="r3" d="M584 279H1292M1278 270L1292 279L1278 288M598 288L584 279L598 270" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<text data-at="r3" x="940" y="256" text-anchor="middle" class="ax" hl="r3b*">Direct external reply: stronger evidence</text>
--- @when
# When statements work, and __@ti3 when to confirm__
buckets h=185
- @ws ![bills] Vendor statements suffice
  - @ws1 Purchasing controls are __@ws1b strong__
  - @ws2 Monthly statements are __@ws2b available__
- @wc ![letter] Send blank confirmations
  - @wc1 Controls are __@wc1b=yellow* weak__ or // statements are missing
  - @wc2 Suspected __@wc2b=yellow held-back bills__
--- @flip
# Payables confirmations __@ti5 flip the rules__
table tight Feature | Receivables | Payables
- @fl1 Main risk | Overstatement | __@fl1b* Understatement__
- @fl2 Who to pick | Big balances | __@fl2b* Small or zero balances__ too
- @fl3 Form sent | States balance | __@fl3b* Blank form__
--- @gap
# Summit Steel Co. says __@ti4 $52,000 more__
stack max=146000 December 31, Year 1 balances for Summit Steel Co.
- @g1 gray 94000 $94,000 ;; Polar Supply Inc.'s subledger
- @g2 green 52000 __@g2b $52,000__ ;; Difference to reconcile
text @g3 Never assume either side is right: // trace __@g3b* every reconciling item__
```

Step one: vendor statements. When we do not confirm accounts payable, [ti1] a vendor's monthly statement is our standard outside evidence. [st1] Summit Steel Co.'s statement lists its opening balance, [st2] December invoices, [st3] payments and credit memos, [st4] and an ending balance of [st4b] $146,000. [st5] Reconciling it to Polar Supply Inc.'s books tests [st5b] completeness. [route] Still, a statement is weaker than a [ti2] direct confirmation. [r1] The vendor mails its statement to the client, [r2] and the client passes it to us, so the [r2b] client could alter or hold back a page. [r3] A confirmation travels directly between auditor and vendor, giving [r3b] stronger external evidence. [when] Know [ti3] when each fits. [ws] With [ws1] [ws1b] strong controls and [ws2] [ws2b] available statements, statements usually work. [wc] When controls are [wc1] [wc1b] weak, statements are missing, or you suspect [wc2] [wc2b] held-back bills, confirm payables directly. [flip] Remember confirmations [ti5] flip the receivables rules: [fl1] the risk is [fl1b] understatement, [fl2] pick regular vendors including [fl2b] small or zero balances from the master file, [fl3] and send a [fl3b] blank form so the supplier fills in what is owed. [gap] Back at Polar Supply Inc., [g1] the subledger shows $94,000 owed to Summit Steel Co., [g2] [ti4] [g2b] $52,000 below Summit's statement. [g3] Never accept either figure until you trace [g3b] every reconciling item.

## Tracing every reconciling item (reconcile)

```screen
strip 2
# Two items are __@ti1 vendor timing differences__
table tight Timing item (Summit Steel Co.) | Amount | Client entry?
- @i1 Check mailed Dec 30, posted Jan 3 | $24,000 | @i1b __@i1c No__
- @i3 Fasteners shipped Dec 30, FOB destination | __@i3a 14,000__ | @i3b __@i3c No__
text @tm Polar Supply Inc.'s books are __@tm2 already right__ on both items
--- @errs
# Two items are __@ti7 Polar Supply Inc.'s errors__
table tight Omitted on Polar Supply Inc.'s books | Amount | Client entry?
- @i2 Brackets shipped Dec 29, FOB shipping point | $18,000 | @i2b __@i2c* Add $18,000__
- @i4 Dec 28 credit memo for damaged return | 4,000 | @i4b __@i4c* Less $4,000__
text @er Both belong in __@er2* Year 1__ on December 31
--- @fob
# Shipping terms decide __@ti2 who owned it Dec 31__
[left 38]
image delivery-truck 1:1 w=470
[right]
big Free on board (FOB) terms
table Goods on the truck Dec 31 | Who owns them?
- @fb1 __@fb1b* FOB shipping point__ | Buyer owns it // __@fb1c* Record $18,000__
- @fb2 __@fb2b* FOB destination__ | Seller owns it // __@fb2c=yellow* Owe $0 Dec 31__
--- @cli
# Adjust __@ti3 Polar Supply Inc.'s books__
bridge h=390 $
- @br1 (start) Subledger | 94000
- @br2 FOB shipping point | +18000
- @br3 Return credit memo | -4000
- @br4 (total) green Audited balance | 108000
text @br5 Only __@br5b* Polar Supply Inc.'s two omissions__ need a journal entry
--- @ven
# Adjust __@ti6 Summit Steel Co.'s statement__
bridge h=390 $
- @vn1 (start) Statement | 146000
- @vn2 Payment in transit | -24000
- @vn3 FOB destination | -14000
- @vn4 (total) green Audited balance | 108000
text @vn5 Both sides reconcile to __@vn5b* $108,000__: timing items need __@vn5c=yellow* no entry__
--- @je
# The net adjusting entry on __@ti5 December 31, Year 1__
journal December 31, Year 1
- @j1 Dr Inventory | 14,000
- @j2 Cr Accounts payable | 14,000
note @j3 Check the math ;; $18,000 unrecorded purchase minus // $4,000 unrecorded return = __@j3b* $14,000 net__
```

Step two: trace every reconciling item and ask which side was right on December 31. First, spot [ti1] two timing differences on Summit Steel Co.'s side. [i1] Polar mailed and booked a $24,000 check on December 30, which Summit posted January 3: [i1b] [i1c] no client entry. [i3] Summit shipped $14,000 of fasteners December 30, [i3a] free on board, or FOB, destination, arriving January 4: [i3b] [i3c] no client entry either. [tm] Polar's books are [tm2] already right on both. [errs] Next, spot [ti7] two errors on Polar Supply Inc.'s books. [i2] Summit shipped $18,000 of brackets December 29, FOB shipping point, unrecorded by Polar: [i2b] [i2c] add $18,000. [i4] And Polar returned $4,000 of damaged goods; Summit issued a December 28 credit memo Polar missed: [i4b] [i4c] subtract $4,000. [er] Both belong in [er2] Year 1. [fob] Remember why [ti2] shipping terms split those two deliveries. [fb1] Under [fb1b] FOB shipping point, Polar owned the brackets on December 29, so Polar must [fb1c] record $18,000. [fb2] Under [fb2b] FOB destination, Summit owned the fasteners until January, so Polar [fb2c] owes zero at year-end. [cli] Adjust [ti3] Polar Supply Inc.'s books: [br1] $94,000 [br2] plus $18,000 [br3] minus $4,000 [br4] equals $108,000. [br5] Only [br5b] those two client omissions need an entry. [ven] Check [ti6] Summit's statement: [vn1] $146,000 [vn2] minus the $24,000 check in transit [vn3] minus the $14,000 FOB destination goods [vn4] equals $108,000 too. [vn5] Both sides land on [vn5b] $108,000, and timing items need [vn5c] no entry. [je] Book [ti5] one net entry: [j1] debit inventory $14,000, [j2] credit accounts payable $14,000, [j3] which is $18,000 minus $4,000, or [j3b] $14,000 net.

## Debit balances in accounts payable (debit)

```screen
# When a vendor owes __@ti1 Polar Supply Inc.__
[left 38]
image check 1:1 w=450
[right]
big Two debit balances on the listing
list plain
- @d1 Credit balances owed: __@d1b $510,000__
- @d2 Duplicate payment refund: __@d2b* ($20,000)__
- @d3 Advance on Year 2 goods: __@d3b* ($10,000)__
- @d4 General ledger nets to: __@d4b=yellow $480,000__
--- @net
# Netting understates __@ti2=yellow both assets and liabilities__
table tight Balance sheet line | Netted | Reclassified
- @n1 Accounts payable | $480,000 | @n1b __@n1c* $510,000__
- @n2 Other receivables (refund) | 0 | @n2b __@n2c* 20,000__
- @n3 Prepaid expenses (advance) | 0 | @n3b __@n3c* 10,000__
text @n4 A claim on one vendor __@n4b=yellow* cannot offset__ debt to others
--- @rje2
# Reclassify debit balances to __@ti4 current assets__
journal December 31, Year 1
- @rj4 Dr Other receivables | 20,000
- @rj5 Dr Prepaid expenses | 10,000
- @rj6 Cr Accounts payable | 30,000
text @rj7 Accounts payable rises from $480,000 to __@rj7b* $510,000__
--- @ctrl
# A duplicate payment signals __@ti3 a control failure__
[left 38]
image audit 1:1 w=450
[right]
list
- (v@c1) @c1 Inspect payments and // __@c1b vendor correspondence__
- (v@c2) @c2 Reclassify material debits // to __@c2b* current assets__
- (!@c3) @c3 Check why vouchers were // __@c3b=yellow* not canceled "paid"__
```

Next, scan the accounts payable listing for debit balances, where [ti1] a vendor owes Polar Supply Inc. [d1] Credit balances owed to suppliers total [d1b] $510,000. [d2] One vendor shows a [d2b] $20,000 debit from a duplicate payment awaiting refund, [d3] and another shows a [d3b] $10,000 debit from an advance on Year 2 inventory. [d4] The ledger nets them to [d4b] $480,000. [net] Under GAAP, [ti2] netting understates both assets and liabilities. [n1] Report accounts payable at [n1b] [n1c] $510,000, [n2] the duplicate refund at [n2b] [n2c] $20,000 in other receivables, [n3] and the advance at [n3b] [n3c] $10,000 in prepaid expenses. [n4] A claim against one supplier [n4b] cannot offset what you owe others. [rje2] Propose the reclassification to [ti4] current assets: [rj4] debit other receivables $20,000, [rj5] debit prepaid expenses $10,000, [rj6] credit accounts payable $30,000, [rj7] restoring payables to [rj7b] $510,000. [ctrl] Remember a duplicate payment is also [ti3] a control red flag: [c1] inspect payment records and [c1b] vendor letters, [c2] reclassify material debits to [c2b] current assets, [c3] and ask why supporting vouchers were [c3b] not stamped paid when the first check went out.

## Testing what was charged to expense (expenses)

```screen
strip 3
# __@ti1 Three tools__ for auditing expenses
cards h=190
- @e1 ![audit] __@e1b* Analytics__ ;; Compare by month, // prior year, budget
- @e2 ![calendar] __@e2b* Recalculation__ ;; Predictable costs: // rent, insurance
- @e3 ![receipts] __@e3b* Vouching__ ;; Large, unusual, or // capital-risk items
--- @pred
# Recalculate __@ti8 predictable expenses__
cards h=190
- @pd1 ![office] __@pd1b* Lease rent__ ;; Monthly lease rate // times 12 months
- @pd2 ![calendar] __@pd2b* Insurance__ ;; Policy cost split // across coverage months
- @pd3 ![new-roof] __@pd3b* Depreciation__ ;; Asset cost over // useful life
--- @prep
# Audit __@ti2 prepaids and expenses__ together
timeline 0..12 pad=0
- @pr0 year gray 0..3 Year 1
- @pr0 year gray 3..12 Year 2
- @pr1 0 w=280 __@pr1b Oct 1__ ;; Paid $36,000
- @pr2 3 w=240 __@pr2b Dec 31__ ;; Year-end
- @pr3 span green 0..3 __@pr3b* $9,000__
- @pr4 span gray 3..12 __@pr4b $27,000 prepaid__
--- @peq
# One calculation proves __@ti7 both accounts__
stack max=36000 12-month insurance policy: $36,000
- @pq1 green 9000 __@pq1b* $9,000__ ;; Year 1 expense // (3 months)
- @pq2 gray 27000 __@pq2b $27,000__ ;; Prepaid asset // (9 months)
eq @pq3 $36,000 | @pq4 × 3/12 | @pq5 = [g:**$9,000**]
--- @spike
# Scan __@ti3 repairs expense__ for a spike
columns h=390 $
- @sp1 Aug | 11,000
- @sp2 Sep | 12,000
- @sp3 Oct | 11,000
- @sp4 green Nov | 102,000
- @sp5 Dec | 12,000
text @sp6 November jumped by __@sp6b $90,000__: pull the invoices
--- @roof
# Vouching November catches __@ti4 a new roof__
[left 38]
image new-roof 1:1 w=450
[right]
doc Repairs expense ;; November, Year 1
- @rf1 Routine painting | $12,000
- @rf2 (hl@rf2b) New roof (+10 yrs life) | __@rf2c* $90,000__
text @rf3 Primarily tests __@rf3b* classification__, // not occurrence or accuracy
--- @rje
# Capitalize the roof to __@ti5 PP&E__
journal December 31, Year 1
- @rj1 Dr Property, plant, and equipment (PP&E) | 90,000
- @rj2 Cr Repairs and maintenance expense | 90,000
note @rj3 Why classification? ;; Work is real and matches invoice: // the error is __@rj3b* which account__
--- @leg
# Why auditors vouch __@ti6 legal expense__
[left 38]
image lawyer 1:1 w=450
[right]
big Legal bills do double duty
list
- (v@lg1) @lg1 Verify legal fee amounts // and __@lg1b proper period__
- (v@lg2) @lg2 Uncover __@lg2b* lawsuits, claims, // and outside attorneys__ to confirm
--- @misc
# Check __@ti9 consulting, travel, and accruals__
[left 38]
image receipts 1:1 w=450
[right]
list
- (v@mc1) @mc1 Vouch large or unusual entries // to __@mc1b* invoices and approvals__
- (v@mc2) @mc2 Test __@mc2b* accrued liabilities__ // alongside the expenses they drive
```

Step three: testing expenses with [ti1] three complementary tools. [e1] [e1b] Analytical procedures compare each expense by month against prior years and budgets, flagging unusual swings for follow-up. [e2] [e2b] Recalculation tests predictable costs. [e3] And [e3b] vouching inspects invoices and approvals for large, unusual, or capital-risk charges. [pred] Start with [ti8] predictable expenses tested by recalculation: [pd1] [pd1b] lease rent straight from lease agreements, [pd2] [pd2b] insurance split across policy months, [pd3] and [pd3b] depreciation over useful lives. [prep] Whenever an expense ties to a prepaid asset, [ti2] audit them together. [pr0] Polar Supply Inc. [pr1] paid $36,000 on [pr1b] October 1 for a 12-month policy. [pr2] By [pr2b] December 31, [pr3] [pr3b] three months expired, [pr4] leaving [pr4b] nine months prepaid. [peq] [ti7] One calculation proves both accounts: [pq3] $36,000 [pq4] times three twelfths [pq5] equals [pq1] [pq1b] $9,000 of Year 1 expense, [pq2] and [pq2b] $27,000 of prepaid insurance. [spike] Next, run monthly analytics on [ti3] repairs expense. [sp1] August was $11,000, [sp2] September $12,000, [sp3] October $11,000, [sp4] then November surged to $102,000 [sp5] before returning to $12,000 in December. [sp6] That [sp6b] $90,000 spike demands vouching. [roof] Pulling invoices reveals [ti4] a new roof. [rf1] Routine painting was $12,000, proper repairs expense. [rf2] The other [rf2b] [rf2c] $90,000 bought a new warehouse roof extending useful life by ten years. [rf3] Reviewing repairs for capital items primarily tests [rf3b] classification. [rje] Capitalize it to [ti5] property, plant, and equipment, or PP&E: [rj1] debit PP&E $90,000, [rj2] credit repairs expense $90,000. [rj3] Because the roof is real and agrees with the invoice, the mistake is purely [rj3b] which account it landed in. [leg] Next, vouch [ti6] legal expense invoices: [lg1] you verify amounts and [lg1b] proper period cutoff, [lg2] and uncover [lg2b] lawsuits, claims, and outside attorneys who must receive a lawyer's inquiry letter. [misc] Finally, check [ti9] consulting, travel, and miscellaneous accounts: [mc1] vouch large or unusual charges to [mc1b] invoices and approvals, [mc2] and test [mc2b] accrued liabilities together with the expenses they drive.

## Full-file disbursement analytics (analytics)

```screen
strip 4
# Scan __@ti1 100% of disbursements__, not a sample
buckets h=185
- @du ![ai-schedule-magnifier] Duplicate payment scan
  - @du1 Same __@du1b* vendor, amount, // and invoice number__
  - @du2 Flags double payments // like the __@du2b $20,000__ error
- @fv ![sql-table-join] Fictitious vendor match
  - @fv1 Join __@fv1b* vendor master file__ // to __@fv1c* employee master file__
  - @fv2 Flags shared __@fv2b* addresses // or bank accounts__
--- @hit
# Look what __@ti5 the master-file join__ catches
[left 59]
doc Analytic match ;; Polar Supply Inc.
- @ht1 Vendor | Pine Ridge Consulting
- @ht2 Bills | $3,500 monthly, new invoices
- @ht3 (hl@ht3b) Bank | __@ht3c=yellow* Matches AP clerk's account__
[right]
image sql-table-join 1:1 w=350
text @ht4 Steady bills hid in budget, // but __@ht4b* master-file join caught it__
--- @match
# Match the __@ti2 right test__ to the risk
table tight Suspected risk | Best test
- @mt1 Paying one invoice twice | Match __@mt1b* vendor, amount, invoice__
- @mt2 Employee fake vendor | Match __@mt2b* vendor to employee__ file
- @mt3 Predictable lease rent | __@mt3b* Recalculate__ from lease
--- @miss
# Why the wrong scan __@ti3=yellow misses a fake vendor__
fork
- @ms1 Do fake bills reuse old invoice numbers? ;; Each fake bill is new | @ms1+0.5 No > __@ms1b=yellow* Duplicate scan misses it__
- @ms2 Does the vendor share an employee bank? ;; Master-file join | @ms2+0.5 No > Keep digging
- @ms3 (end) __@ms3b* Fictitious vendor exposed__
--- @map
# Assertion map for __@ti4 payables and expenses__
table tight Audit procedure | Primary assertion
- @mp1 Reconcile vendor statements | __@mp1b* Completeness__
- @mp2 Vouch recorded payables to invoices | __@mp2b* Existence__
- @mp3 Review repairs for capital items | __@mp3b* Classification__
- @mp4 Recalculate accruals and prepaids | __@mp4b* Accuracy and valuation__
```

Step four: full-file analytics. Electronic records let us scan [ti1] 100% of disbursements and vendors instead of testing a tiny sample. [du] First, a duplicate payment scan searches for matching [du1] [du1b] vendor, amount, and invoice number, [du2] catching double payments like our [du2b] $20,000 check. [fv] Second, a fictitious vendor match [fv1] joins the [fv1b] vendor master file to the [fv1c] employee master file [fv2] to flag shared [fv2b] addresses or bank accounts. [hit] See what [ti5] that master-file join catches at Polar Supply Inc.: [ht1] Pine Ridge Consulting [ht2] billed $3,500 every month on brand-new invoice numbers, [ht3] yet its [ht3b] bank account [ht3c] matched an accounts payable clerk's payroll account. [ht4] Steady bills blended right into normal budget spending, yet the [ht4b] master-file join exposed the shell vendor right away. [match] On the exam, [ti2] match each test straight to the risk. [mt1] Duplicate payment risk? Match [mt1b] vendor, amount, and invoice number. [mt2] Shell vendor risk? Match [mt2b] vendor records to employee records. [mt3] Fixed lease rent? [mt3b] Recalculate straight from the lease. [miss] Follow why the wrong scan [ti3] misses a fake vendor: [ms1] each fake bill carries a fresh invoice number, so a [ms1b] duplicate scan misses it. [ms2] Checking for a shared employee bank account [ms3] [ms3b] exposes the shell vendor. [map] Lock in this [ti4] assertion map: [mp1] vendor statements test [mp1b] completeness, [mp2] vouching recorded payables to invoices tests [mp2b] existence, [mp3] checking repairs for capital items tests [mp3b] classification, [mp4] and recalculating accruals and prepaids tests [mp4b] accuracy and valuation.

## Payables and expenses on one screen (recap)

```screen
strip off
# Reconcile statements, reclassify debits, and test expenses
recap
- @r1 :file-spreadsheet: Vendor statements | Test __@z1* completeness__; weaker than __@z2* confirms__
- @r2 :truck: Reconciling | Book __@z3* FOB shipping point__ and returns
- @r3 :scale: Debit balances | Move to __@z4* current assets__, never net
- @r4 :wrench: Repairs expense | Capital items test __@z5* classification__
- @r5 :gavel: Legal & prepaids | Legal bills reveal __@z6* lawsuits__; pair prepaids
- @r6 :scan-search: Analytics | Duplicates: __@z7* invoice__; fakes: __@z8* staff file__
```

Here is the whole lesson on one screen. [r1] Vendor statements test [z1] completeness, though weaker than [z2] direct confirmations because they pass through the client. [r2] Adjust the client's books for [z3] FOB shipping point purchases and unrecorded returns, while leaving timing items alone. [r3] Reclassify material vendor debit balances to [z4] current assets instead of netting them. [r4] Review repairs expense spikes for capital assets, a test of [z5] classification. [r5] Vouch legal bills to find [z6] lawsuits and outside attorneys, and recalculate prepaids with expenses. [r6] And use 100% analytics: match [z7] invoice details for duplicates, and join vendor records to the [z8] employee master file for fictitious vendors.

## Where to go next (outro)

Reconcile what suppliers claim, and look closely at where big charges landed on the income statement. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we audit stockholders' equity, from board minutes and the transfer agent to treasury stock and dividends. [date] See you there.
