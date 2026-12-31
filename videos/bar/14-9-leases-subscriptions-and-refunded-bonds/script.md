---
number: 14.9
title: Leases, subscriptions, // and refunded bonds
subtitle: Comparing governmental fund versus government-wide accounting under GASB 87 and GASB 96
bear: scale
voice: Rob
spoken: shine
---

## One transaction, two completely different ledgers (hook)

```screen
# Three GASB transactions test __@ti1 both ledgers__
[left 40]
image gov-sbitas-cloud-bridge 1:1 w=480
[right]
big @one Fund books track cash & debt service; // __@one2* GW books track assets & liabilities__
list plain
- @a1 __@a1a* Leases (GASB 87):__ single lessee // model (no operating vs. finance split!)
- @a2 __@a2a* SBITAs (GASB 96):__ cloud software // subscriptions + implementation stages
- @a3 __@a3a* Refunded bonds:__ escrow OFU vs. // deferred loss/gain & NICA character
--- @far
# Where FAR stops, and __@ti2 BAR tests GASB 87 & 96__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Corporate leases under ASC 842 // and basic governmental fund types
- @b1 ![city-bond] BAR
  - @b2 Side-by-side entries for __@b3* leases, SBITAs__, // and __@b4* bond refundings__ in both books
```

Three modern governmental transactions show up again and again on BAR because a single event looks completely different on the governmental fund statement than it does on the government-wide statement. [ti1] [one] Remember the golden split: governmental funds track current financial resources, while [one2] government-wide statements track long-term assets, liabilities, and deferrals! [a1] First, [a1a] governmental leases under GASB 87, which drops FASB's operating-versus-finance split completely. [a2] Second, [a2a] subscription-based IT arrangements, or {SBITA|S B I T A}s, under GASB 96 for cloud software. [a3] Third, [a3a] refunded bonds, where you must separate refunding proceeds from existing cash and trace the deferred loss or gain straight into net investment in capital assets. [far] In FAR, [f1] [f2] you learn corporate leases and governmental fund basics. [b1] In [ti2] BAR, [b2] you master [b3] leases, SBITAs, and [b4] bond refundings across both sets of books. [title] In this video, we'll compare [leases] GASB 87 leases in government-wide versus fund books, measure [sbita] GASB 96 cloud subscription assets and implementation stages, work [fundref] bond refundings from proceeds versus existing cash, and place [nica] refunded bonds and deferrals into NICA.

## GASB 87 leases in both books (leases)

```screen
# GASB 87: __@ti1 single lessee model__ (> 12 months)
buckets h=190
- @g1 ![statehouse] __@g1a* Government-wide (full accrual)__
  - @g2 Record __@g2a* Lease Asset__ (intangible) // & __@g2b* Lease Liability__ (PV)
  - @g3 Amortize over __@g3a* shorter__ of // lease term or useful life
  - @g4 Bear City: $300k PV + $80k upfront // + $6k IDC - $10k incent. = __@g4a* $376k ($94k/yr)__
- @f1 ![ledger] __@f1a* Governmental fund (modified accrual)__
  - @f2 Commencement: Dr __@f2a* Capital Outlay__ // Cr __@f2b* Other Financing Source__ (PV)
  - @f3 Each payment: __@f3a* Debt Service__ // expenditures (principal + interest)
  - @f4 Zero lease asset or liability // on the fund balance sheet!
--- @grizzly
# Grizzly County lease: __@ti2 $446,511 vs. $107,419__
table tight Grizzly County ($100k/yr, 6%, PV $346,511) | General Fund | Government-Wide
- @r1 Jan 1 start | $346,511 Cap. Outlay (+OFS) | Lease Asset & Liab. $346,511
- @r2 Dec 31 pmt | $20,791 int. + $79,209 prin. | $20,791 int. ($79,209 cuts liab.)
- @r3 Amortization | $0 (no asset on fund) | $86,628 ($346,511 ÷ 4 yrs)
- (total) @r4 __@r4a=arrow Year 2 total__ | ((@gf $446,511)) | ((@gw $107,419))
```

Start with governmental leases under GASB 87. Unlike corporate ASC 842, GASB 87 uses [ti1] a single lessee model with no operating-versus-finance split, exempting only short-term leases with a maximum possible term of 12 months or less. [g1] [g1a] Government-wide, [g2] record an intangible [g2a] Lease Asset and a [g2b] Lease Liability at present value (plus upfront payments and initial direct costs, minus lessor incentives), [g3] and amortize the asset over the [g3a] shorter of the lease term or useful life. [g4] At Bear City, $300,000 PV plus $80,000 paid upfront plus $6,000 initial direct costs minus a $10,000 incentive gives a [g4a] $376,000 lease asset, amortized over 4 years at $94,000 a year! (Also remember GASB 94 public-private partnerships: the transferor government keeps its facility as a capital asset.) [f1] [f1a] In a governmental fund, [f2] commencement records a [f2a] Capital Outlay expenditure and an [f2b] Other Financing Source equal to the initial lease liability, [f3] and every later payment is a [f3a] Debt Service expenditure for principal and interest, [f4] with zero asset or liability on the fund balance sheet. [grizzly] Compare both ledgers on Grizzly County's four-year $100,000-a-year equipment lease (PV $346,511 at 6%): [r1] [r2] [r3] [r4] [r4a] the General Fund reports [gf] $446,511 of Year 2 expenditures ($346,511 outlay plus $100,000 debt service), while government-wide reports only [gw] $107,419 of expense ($86,628 amortization plus $20,791 interest)! [ti2] Same lease, two very different numbers.

## GASB 96 cloud SBITAs (sbita)

```screen
# GASB 96 SBITAs: __@ti1 three implementation stages__
table SBITA implementation stage | Examples | Government-wide treatment
- @s1 1. Preliminary project | Evaluating vendors, choosing software | __@t1=yellow* Expense__ as incurred
- @s2 2. Initial implementation | Configuration, coding, testing, install | __@t2* Capitalize__ in Subscription Asset
- @s3 3. Operation & maintenance | Routine support, troubleshooting | __@t3=yellow* Expense__ as incurred
note @tr Training trap ;; Employee __@tr2=yellow* training costs__ are ALWAYS expensed, no matter which stage they occur in!
--- @city
# Grizzly County SBITA: __@ti2 $440,000__ asset
[left 72]
bridge h=370 $k
- @b1 (start) PV of subscription pmts | 300
- @b2 green Upfront vendor payment | +75
- @b3 green Config., coding & testing | +80
- @b4 gray Vendor incentive received | -15
- @b5 (total) Subscription asset | 440
text @exp Expensed immediately: $25k vendor selection + $12k training = __@exp2=yellow* $37,000__
[right]
image software-code-sprint 1:1 w=360
```

Now jump to GASB 96 for Subscription-Based IT Arrangements, or {SBITA|S B I T A}s, such as a city subscribing to cloud permitting software. Everything mirrors GASB 87: short-term contracts of 12 months or less are expensed, while longer contracts record a Subscription Asset and Subscription Liability government-wide (and Capital Outlay plus OFS in a governmental fund). What makes GASB 96 a BAR favorite is [ti1] sorting implementation costs across three stages! [s1] Preliminary project costs, like evaluating alternatives and selecting a vendor, are [t1] expensed. [s2] Initial implementation costs, configuration, coding, testing, and installation, are [t2] capitalized into the Subscription Asset. [s3] Operation and routine maintenance costs are [t3] expensed. [tr] And memorize the universal trap: [tr2] employee training costs are always expensed, regardless of stage! [city] Build Grizzly County's four-year SBITA asset on a bridge: [b1] start with the $300,000 PV of subscription payments, [b2] add $75,000 paid upfront, [b3] add $80,000 for configuration, coding, and testing, [b4] subtract the $15,000 vendor incentive, [b5] landing right on [ti2] $440,000! [exp] Meanwhile, $25,000 of vendor selection and $12,000 of staff training, [exp2] $37,000 total, go straight to expense. Same math at Bear City: $400k PV plus $90k upfront plus $60k config equals $550,000 ($110,000/yr amortization), expensing $35,000 of vendor selection and training.

## Refunded bonds in the fund (fundref)

```screen
# Escrow cash source sets __@ti1 fund classification__
buckets h=190
- @p1 ![city-bond] __@p1a* From refunding bond proceeds__
  - @p2 New bonds issued: __@p2a* OFS__ (face + premium)
  - @p3 Paid to escrow agent: __@p3a* OFU__
  - @p4 Underwriter issuance costs: // __@p4a* Debt service expenditure__!
- @e1 ![coins] __@e1a* From existing fund cash__
  - @e2 No new debt offsets the payment
  - @e3 Paid to escrow agent: // __@e3a=yellow* Debt service expenditure__!
  - @e4 Bear City ($4.3M escrow): // $4M OFU + __@e4a* $300k expenditure__
--- @iss
# Watch the __@ti2 bond issuance cost__ contrast: GASB vs. FASB
[left 40]
image bond 1:1 w=450
[right]
list ticks
- (v@g1) __@g1a* GASB (both fund & GW):__ expense bond // issuance costs __@g1b* immediately__ (never amortize!)
- (x@f1) __@f1a=yellow FASB corporate trap:__ corporate GAAP // nets debt issuance costs against the bond liability
note @gr Grizzly Debt Service check ;; $1M principal + $400k interest + $50k withheld issuance fees = __@gr2* $1,450,000 expenditures__ ($3M escrow = OFU!)
```

Now turn to refunded bonds, where a government issues lower-rate bonds and places the proceeds in an irrevocable escrow trust to defease old higher-rate bonds. [ti1] In the debt service fund, watch where the escrow cash came from! [p1] [p1a] Money coming from new refunding bond proceeds splits cleanly: [p2] the full face amount and any premium are [p2a] Other Financing Sources, [p3] the payment to the escrow agent from those proceeds is an [p3a] Other Financing Use, [p4] and issuance costs, even if withheld by the underwriter, are [p4a] debt service expenditures! [e1] [e1a] Money coming from existing fund cash has no offsetting new debt, [e2] so [e3] any part paid from existing resources is a [e3a] debt service expenditure! [e4] When Bear City issues $4,000,000 of refunding bonds and deposits $4,300,000 in escrow, the $4,000,000 from proceeds is an OFU while the [e4a] $300,000 from existing cash is a debt service expenditure! [iss] Also catch the [ti2] issuance cost trap: [g1] [g1a] under GASB, bond issuance costs are expensed [g1b] immediately in both fund and government-wide statements, [f1] [f1a] never amortized as a contra-liability like corporate FASB! [gr] At Grizzly County, $1,000,000 principal plus $400,000 interest plus $50,000 withheld underwriter fees equals [gr2] $1,450,000 of debt service expenditures, keeping the $3,000,000 escrow payment out as an OFU.

## Refunded bonds and NICA (nica)

```screen
# Government-wide: __@ti1 defer the refunding gap__
table Refunding result (GW) | Classification | NICA effect
- @d1 Escrow > old carrying amt | __@a1* Deferred Outflow__ (loss) | __@n1* Adds (+) to NICA__
- @d2 Escrow < old carrying amt | __@a2* Deferred Inflow__ (gain) | __@n2* Subtracts (-) from NICA__
- @d3 Amortization period | __@a3* Shorter__ of old or new life | Into interest expense
--- @bear
# Bear City NICA: refunding bonds inherit __@ti2 old debt character__
[left 66]
bridge h=420 $M
- @b1 (start) Capital assets, net | 50.0
- @b2 gray Courthouse refunding bonds | -18.0
- @b3 green Deferred outflow (loss) | +0.7
- @b4 (total) Bear City NICA | 32.7
text @pen Pension refunding bonds ($4.0M) stay __@pen2=yellow* out of NICA__ (reduce unrestricted net position!)
[right]
image city-bond 1:1 w=400
```

Finish by tracking refunded bonds onto the government-wide Statement of Net Position. When old bonds are defeased, remove the old bond liability and record the new refunding bonds. [ti1] Unlike corporate GAAP, which books an immediate extinguishment gain or loss, GASB defers the difference between the reacquisition price paid to escrow and the net carrying amount of the old debt! [d1] Paying more than carrying amount creates a [a1] Deferred Outflow of Resources (deferred loss), which [n1] adds to Net Investment in Capital Assets, or {NICA|nick-uh}, when the refunded debt was capital-related. [d2] Paying less creates a [a2] Deferred Inflow (deferred gain), which [n2] subtracts from NICA. [d3] Amortize either deferral into interest expense over the [a3] shorter of the remaining life of the old debt or the life of the new debt. [bear] And watch [ti2] Bear City's NICA bridge: refunding bonds always inherit the character of the debt they retired! [b1] Start with $50.0 million net capital assets. [b2] Subtract $18.0 million of bonds that refunded courthouse bonds (capital-related), [b3] add the $0.7 million deferred outflow loss on that courthouse refunding, [b4] and NICA lands at $32.7 million. [pen] Leave the $4.0 million of bonds that refunded pension obligation bonds [pen2] completely out of NICA: they reduce unrestricted net position instead!

## The whole thing on one screen (recap)

```screen
# GASB 87 leases, GASB 96 SBITAs, and refunded bonds
recap
- @r1 :building-2: GASB 87 leases | One lessee model; GW = __@r1a* Lease Asset & Liab.__; fund = Outlay + OFS
- @r2 :cloud: GASB 96 SBITAs | Capitalize __@r2a* initial implementation__; expense prelim & training
- @r3 :landmark: Refunding proceeds | New bonds = __@r3a* OFS__; escrow = OFU; issue fees = expenditure
- @r4 :coins: Existing cash escrow | Defeasing with __@r4a* existing cash__ = debt service expenditure
- @r5 :refresh-cw: GW deferral | Defer loss (__@r5a* Outflow__) or gain (Inflow); shorter old/new life
- @r6 :scale: Refunding in NICA | Inherit __@r6a* old debt's character__ (+loss / -gain if capital)
```

Here's the entire Area Three capstone on one screen. [r1] Under GASB 87, leases over 12 months follow one lessee model: [r1a] Lease Asset and Liability government-wide, Capital Outlay and OFS in governmental funds. [r2] Under GASB 96 SBITAs, capitalize [r2a] initial implementation costs and always expense preliminary vendor selection and training. [r3] In a bond refunding, new bond proceeds are [r3a] OFS, escrow deposits from proceeds are OFU, and GASB expenses issuance costs immediately. [r4] Defeasing bonds with [r4a] existing fund cash is a debt service expenditure. [r5] Government-wide, defer a refunding loss as a [r5a] Deferred Outflow or gain as a Deferred Inflow and amortize over the shorter of the old or new life. [r6] And refunding bonds inherit [r6a] the character of the old debt when computing NICA.

## Where to go next (outro)

Put the fund column beside the government-wide column on every lease, subscription, and refunding, and none of Area Three's favorite exam traps can fool you. [links] The full Capital Assets, Long-Term Liabilities, and Net Position chapters are free on cpabear.com, with worked problems and practice questions across every BAR unit. That wraps up the BAR expansion series. Head to cpabear.com to drill full practice sets and simulations before exam day. [date] Good luck on BAR.
