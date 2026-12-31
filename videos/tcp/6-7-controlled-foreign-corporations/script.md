---
number: 6.7
title: Controlled foreign // corporations
subtitle: Taxed before repatriation, and foreign firms inside the U.S.
bear: biplane
voice: Rob
spoken: shine
strip: CFC test | Subpart F & NCTI | ECI & branch tax | FDAP & gaps
links: C Corporations: the chapter, practice questions, and a simulation
---

## Two directions across the border (hook)

```screen
# Cross-border corporate tax runs __@ti1 both ways__
buckets h=210
- @out ![foreign-tax-baskets] __@out2* Outbound__: U.S. owners abroad
  - @o1 Controlled foreign // corporation (__@o1b* CFC__)
  - @o2 Taxed __@o2b before cash comes home__
- @in ![pl86272-border] __@in2* Inbound__: foreign firm in U.S.
  - @i1 Business (__@i1b* ECI__): 21% + 30% branch tax
  - @i2 Passive (__@i2b* FDAP__): 30% gross withholding
--- @nums
# Both directions trigger __@ti2 real tax bills__ now
[left 38]
image globe 1:1 w=460
[right]
big @ex Two 2026 corporate examples
list plain
- @n1 Grizzly Inc. owns 80% of a CFC // ($0 dividends): __@c117 $117,600__ __@n1b U.S. tax__
- @n2 Nordic Bear Corp. has a U.S. branch // and U.S. dividends: __@c246 $246,000__ __@n2b U.S. tax__
--- @goal
# Four rules map __@ti3 what the IRS reaches__
[left 38]
image ship 1:1 w=460
[right]
list numbers
- @g1 Is the foreign firm a __@g1b* CFC__?
- @g2 How do __@g2b Subpart F__ and __@g2c NCTI__ (OBBBA) apply?
- @g3 Is inbound income __@g3b ECI__ or __@g3c FDAP__?
- @g4 Do __@g4b treaties__, exemptions, or __@g4c FIRPTA__ change it?
```

Cross-border corporate tax runs [ti1] both ways, and the CPA exam tests both sides of the border. [out] Going [out2] outbound, when U.S. owners control a foreign company, [o1] it is a [o1b] CFC, [o2] and the IRS taxes its profits [o2b] before any dividend comes home. [in] Going [in2] inbound, a foreign corporation's U.S. business income, [i1] [i1b] {ECI|E C I}, pays 21% net plus a 30% branch profits tax, [i2] while passive [i2b] {FDAP|eff-dap} pays 30% gross withholding. [nums] Both directions create [ti2] immediate tax bills. [ex] In 2026, [n1] Grizzly Inc. owns 80% of a foreign subsidiary paying zero dividends, yet owes [c117] $117,600 in [n1b] U.S. tax. [n2] Inbound, Nordic Bear Corp. runs a U.S. branch and collects U.S. dividends, owing [c246] $246,000 in [n2b] U.S. tax. [goal] Four rules map [ti3] everything the IRS reaches: [g1] [g1b] CFC status, [g2] [g2b] Subpart F and [g2c] {NCTI|N C T I} under {OBBBA|O B B B A}, [g3] inbound [g3b] {ECI|E C I} versus [g3c] {FDAP|eff-dap}, [g4] and [g4b] treaties, exemptions, and [g4c] {FIRPTA|ferp-tuh}. [title] In this video, we'll run [cfctest] the CFC test, unpack [current] Subpart F and {NCTI|N C T I}, and [calc] compute Grizzly's bill. Then we'll cross over to [eci] {ECI|E C I} and branch tax, [treaty] permanent establishments, [fdap] 30% {FDAP|eff-dap}, and [gaps] exemptions and {FIRPTA|ferp-tuh}.

## The two-step CFC ownership test (cfctest)

```screen
strip 1
# __@ti1 Two steps__ decide if a foreign firm is a CFC
stairs
- @q1 Does each counted U.S. owner // hold __@q1b* 10% or more__? | @q1+1.2 No > Drop
- @q2 Do counted U.S. owners hold // __@q2b* more than 50%__? | @q2+1.2 No > Not a CFC
- @fn (end) __@fn2* Controlled foreign // corporation (CFC)__
- @vv (note) Vote or value
--- @ex55
# Count the __@ti2 10% owners__, then check __@ti3 over 50%__
[left 40]
image shareholders 4:3 w=500
[right]
big @ex One foreign corporation, three owners
list plain
- @p35 Polar Inc. (U.S. corp): __@s35 35%__ (counts)
- @m20 Maya (U.S. citizen): __@s20 20%__ (counts)
- @f45 Foreign investors: 45%
- @sum Qualifying U.S. total: __@s55 55%__ = __@is* CFC__
--- @four
strip done 1 @t1 55%, CFC
# Watch the __@ti4 classic ownership traps__
table Foreign corporation (unrelated owners) | Counted | CFC?
- @t1 Polar Inc. 35%, Maya 20%, foreign 45% | ((@v55 55%)) | __@y1* Yes__
- @t2 Polar Inc. 50%, foreign 50% | ((@v50=black 50%)) | __@n1=yellow* No__ (not >50%)
- @t3 Polar Inc. 45%, two U.S. at 8% each | ((@v45=black 45%)) | __@n2=yellow* No__ (drop 8%)
- @t4 Six U.S. citizens at 9% each | ((@v0=black 0%)) | __@n3=yellow* No__ (none 10%+)
```

Start outbound. A foreign corporation is a CFC only after clearing [ti1] two ownership steps in strict order. [q1] First, identify every U.S. shareholder: a U.S. person, individual or corporation, owning [q1b] at least 10% of the stock. Drop any U.S. owner below 10% before adding anything up. [q2] Second, test whether those counted U.S. shareholders together own [q2b] more than 50%. [fn] Two yeses make it a [fn2] controlled foreign corporation, or CFC, [vv] tested by either voting power or stock value. [ex55] [ex] Test one example. [p35] Polar Inc. owns [s35] 35%, [m20] U.S. citizen Maya owns [s20] 20%, [f45] and foreign investors own 45%. Both Polar and Maya clear [ti2] the 10% line, [sum] totaling [s55] 55%, [ti3] over 50%, [is] so it is a CFC. [four] Now check [ti4] three classic exam traps. [t1] 35% plus 20% equals [v55] 55%, so [y1] yes. [t2] Polar at [v50] 50% is [n1] no, because exactly half is not more than 50%. [t3] Polar at 45% plus two unrelated 8% U.S. owners totals 61% overall, yet the 8% owners drop out, leaving [v45] 45%, so [n2] no. [t4] Six U.S. citizens at 9% each hold 54%, yet nobody hits 10%, leaving [v0] 0%, so [n3] no.

## Subpart F income and NCTI under OBBBA (current)

```screen
strip 2
# Two regimes tax CFC profits __@ti1 before repatriation__
buckets h=200
- @sf ![safe] __@sf2* Subpart F income__
  - @s1 Passive, mobile: dividends, // __@s1b interest, rents, royalties__
  - @s2 Certain __@s2b related-party__ deals
  - @s3 Taxed __@s3b=yellow* in full__ (no 40% off)
- @nc ![factory] __@nc2* Net CFC tested income (NCTI)__
  - @n1 Most __@n1b remaining active income__
  - @n2 Domestic C corp: __@n2b* 40% deduction__
  - @n3 Effective rate: __@r12* 12.6%__ before credits
--- @obbba
# __@ti2 OBBBA__ replaced GILTI with __@ti3 NCTI__
[left 38]
image foreign-tax-baskets 1:1 w=460
[right]
big @ch Tax years after __@yr 2025__
list plain
- @o1 Renamed __@o1b GILTI__ to __@o1c* NCTI__
- @o2 __@o2b=yellow* Repealed__ the 10% tangible-asset exclusion
- @o3 C corp deducts __@o3b* 40%__ and credits // __@o3c* 90%__ of tied foreign taxes
- @o4 NCTI credits: __@o4b=yellow* no carryovers__
--- @rates
# Compare __@ti4 three effective U.S. rates__ (OBBBA)
columns h=330 bare lines=2 max=25
- @c1 gray Subpart F // 21% | 21
- @c2 gray FDDEI exports // 14% | 14
- @c3 green NCTI // 12.6% | 12.6
text @fd __@fd2* FDDEI__ (formerly FDII): domestic C corp deducts __@d33* 33.34%__ on foreign sales
```

Once a firm is a CFC, its U.S. shareholders cannot defer tax until a dividend arrives. Two regimes tax profits [ti1] currently, before repatriation. [sf] First is [sf2] Subpart F income: [s1] passive, mobile income that is easy to shift to low-tax countries, like [s1b] interest, dividends, rents, and royalties, [s2] plus certain [s2b] related-party sales and services. [s3] It is taxed [s3b] in full with no special deduction. [nc] Second is [nc2] net CFC tested income, or {NCTI|N C T I}, which picks up [n1] most [n1b] remaining active operating profits. [n2] A domestic C corporation deducts [n2b] 40%, [n3] producing a [r12] 12.6% effective rate before credits. [obbba] Know the [ti2] {OBBBA|O B B B A} terminology [ch] for tax years beginning after [yr] 2025. [o1] Congress renamed [o1b] {GILTI|guilty} to [ti3] [o1c] {NCTI|N C T I}, [o2] and [o2b] repealed the old 10% deemed return exclusion for tangible assets, pulling more operating income into the base. [o3] A domestic C corporation takes the [o3b] 40% deduction and credits [o3c] 90% of tied foreign taxes, [o4] with [o4b] no carryback or carryforward for excess {NCTI|N C T I} credits. [rates] Compare [ti4] three rates side by side. [c1] Subpart F pays 21%. [c3] {NCTI|N C T I} pays 12.6%. [c2] And {OBBBA|O B B B A}'s sibling export rule, [fd] [fd2] {FDDEI|F D D E I}, formerly {FDII|F D I I}, lets U.S. exporters deduct [d33] 33.34%, near 14%.

## Computing Grizzly's CFC tax (calc)

```screen
# Grizzly Inc. owns __@ti1 80%__ of a CFC
[left 38]
image office 1:1 w=460
[right]
big @gr Grizzly Europe Corp., 2026
list plain
- @a1 Subpart F interest: __@s250 $250,000__
- @a2 Active tested income: __@t750 $750,000__
- @a3 Foreign tax: $0; dividends: __@d0 $0__
- @a4 Grizzly Inc. takes its __@p80* 80% share__
--- @math
# Subpart F taxed __@ti2 in full__; NCTI gets __@ti3 40% off__
table Grizzly Inc.'s 80% share | Inclusion | 40% ded. | Taxable
- @r1 Subpart F (80% × $250k) | $200,000 | __@r1d=yellow $0__ | ((@r200=black $200,000))
- @r2 NCTI (80% × $750k) | 600,000 | __@r2d* (240,000)__ | ((@r360 $360,000))
- (total) @r3 __@r3a=arrow Added income__ | $800,000 | ($240,000) | ((@r560 $560,000))
eq @tax 21% × $560,000 | @tax2 = ((@t117 **$117,600**)) U.S. tax
--- @ftc
# With __@ti4 $60,000__ of foreign tax on NCTI
bridge h=340 $
- @f1 (start) U.S. tax on $360k net NCTI | ((@u75=black 75,600))
- @f2 Less 90% foreign tax credit | ((@c54 -54,000))
- @f3 (total) Net U.S. tax on NCTI | ((@n21 21,600))
text @gr2 Foreign tax is added back as a __@gr2b* gross-up__ in the $600,000 NCTI base
--- @ptep
strip done 2 @none $0 tax later
# Later cash dividends are __@ti5 not taxed again__
[left 38]
image cash 1:1 w=460
[right]
big @none Previously taxed earnings
list plain
- @p1 Grizzly Inc. paid tax // when the CFC __@p1b earned the profit__
- @p2 Later cash dividend from // Grizzly Europe Corp.: __@p0* $0__ __@p2b extra tax__
```

Work the numbers. [gr] Grizzly Inc., a domestic C corporation, owns [ti1] 80% of Grizzly Europe Corp., a CFC. [a1] In 2026, Grizzly Europe earns [s250] $250,000 of Subpart F interest [a2] and [t750] $750,000 of active tested income, [a3] paying zero foreign tax and [d0] zero dividends. [a4] Grizzly includes only its [p80] 80% pro rata share. [math] [r1] Subpart F is $200,000 with [r1d] zero deduction, so all [r200] $200,000 is taxed [ti2] in full. [r2] {NCTI|N C T I} is $600,000 minus the [ti3] [r2d] 40% deduction of $240,000, leaving [r360] $360,000. [r3] [r3a] Taxable income rises by [r560] $560,000. [tax] At 21%, [tax2] Grizzly owes [t117] $117,600 without receiving a dollar in cash. [ftc] Now suppose Grizzly Europe paid [ti4] $60,000 of foreign tax tied to that {NCTI|N C T I} share. [gr2] After adding back the foreign tax [gr2b] gross-up to reach $600,000 and taking 40% off, [f1] U.S. tax before credit is [u75] $75,600. [f2] Grizzly credits 90% of the $60,000 foreign tax, [c54] $54,000, [f3] cutting net U.S. tax to [n21] $21,600. [ptep] When the cash finally comes home later, [none] those are previously taxed earnings: [p1] taxed when [p1b] earned, [p2] so the cash dividend owes [p0] zero [ti5] [p2b] extra tax.

## Foreign firms in the U.S.: ECI and branch tax (eci)

```screen
strip 3
# Inbound business income is taxed as __@ti1 ECI__
[left 40]
image pl86272-border 4:3 w=500
[right]
big @def __@def2* Effectively connected income__ (ECI)
list plain
- @e1 From a __@e1b U.S. trade or business__
- @e2 Taxed __@e2b* net of expenses__ at __@r21 21%__
- @e3 Plus __@e3b=yellow* 30% branch profits tax__ // on uninvested U.S. branch earnings
--- @bpt
# How the __@ti2 30% branch profits tax__ works
stack max=474000 Nordic Bear Corp.'s branch E&P after 21% tax: $474,000
- @re gray 174000 __@r174 $174,000__ ;; Reinvested (U.S. net equity)
- @de green 300000 __@d300* $300,000__ ;; __@dea* Dividend equivalent amount__
table Nordic Bear Corp.'s U.S. branch (no treaty) | Amount
- @t1 ECI taxable income | $600,000
- @t2 Regular U.S. tax at 21% | ((@x126=black $126,000))
- @t3 Branch profits tax: 30% × $300,000 | ((@x90 $90,000))
--- @why
strip done 3 @eq Mirrors a subsidiary
# Why does the __@ti3 branch profits tax__ exist?
[left 38]
image scale 1:1 w=460
[right]
big @eq Keeps branches and // U.S. subsidiaries __@eq2* level__
list plain
- @w1 U.S. subsidiary: 21% tax, // then __@w1b 30% dividend withholding__
- @w2 U.S. branch: 21% tax, // then __@w2b 30% branch profits tax__
- @w3 Pulling assets out of U.S. // __@w3b=yellow* raises__ the tax base
```

Now flip inbound: a foreign corporation operating inside the United States. [def] Income from a U.S. trade or business is [def2] effectively connected income, or [ti1] {ECI|E C I}. [e1] Whenever a foreign corporation runs [e1b] a U.S. business, [e2] its {ECI|E C I} is taxed [e2b] net of business deductions at [r21] 21%, [e3] plus a [e3b] 30% branch profits tax on earnings not reinvested here, unless a treaty lowers it. [bpt] Watch [ti2] the math on Nordic Bear Corp., from a non-treaty country. [t1] Its U.S. branch earns $600,000 of {ECI|E C I}, [t2] owing [x126] $126,000 at 21%, leaving $474,000 of after-tax E&P. [re] Nordic Bear reinvests [r174] $174,000 into U.S. branch assets, raising U.S. net equity. [de] The remaining [d300] $300,000 is the [dea] dividend equivalent amount, [t3] adding [x90] $90,000 at 30%. [why] Why impose [ti3] a branch profits tax? [eq] To keep branches and subsidiaries [eq2] tax-neutral. [w1] A U.S. subsidiary pays 21% plus [w1b] 30% withholding on dividends sent abroad; [w2] a branch pays 21% plus [w2b] 30% on uninvested earnings. [w3] Pulling branch assets out of the U.S. later lowers U.S. net equity and [w3b] increases that tax base.

## Treaties and permanent establishments (treaty)

```screen
# Treaties require a __@ti1 permanent establishment__
buckets h=200
- @yes ![factory] __@y1* Creates a PE__ (U.S. taxes ECI)
  - @a1 An __@a1b office__, branch, or factory
  - @a2 A long __@a2b construction site__
  - @a3 A __@a3b dependent agent__ signing contracts
- @no ![warehouse] __@n1* No PE__ (preparatory or auxiliary)
  - @b1 Merely __@b1b storing or displaying__ goods
  - @b2 Holding stock for __@b2b delivery__
  - @b3 __@b3b Purchasing__ goods to send home
--- @tr
# Treaties can cut __@ti2 both 30% taxes__
[left 38]
image contract 1:1 w=460
[right]
big @cut Two things an income tax treaty does
list plain
- @c1 Protects business profits without // a __@c1b* permanent establishment (PE)__
- @c2 Often cuts __@c2b 30% withholding__ // and branch profits rates
```

When an income tax treaty applies, two key rules step in. First, the U.S. taxes a foreign firm's business profits only if attributable to a [ti1] permanent establishment, or {PE|P E}. [yes] [y1] A {PE|P E} is a fixed place of business: [a1] an [a1b] office, branch, factory, or workshop, [a2] a [a2b] construction site lasting past the treaty period, [a3] or a [a3b] dependent agent who habitually concludes contracts for the company. [no] Preparatory or auxiliary activities create [n1] no {PE|P E}: [b1] merely [b1b] storing or displaying goods, [b2] holding inventory for [b2b] delivery, [b3] or [b3b] purchasing goods to ship home. [tr] Second, [cut] treaties commonly reduce [ti2] both 30% rates. [c1] Always check the question for a treaty: it sets the [c1b] {PE|P E} threshold [c2] and can cut [c2b] the 30% rate.

## Passive U.S. income: 30% FDAP withholding (fdap)

```screen
strip 4
# Passive U.S. income faces __@ti1 30% withholding__
[left 38]
image bank 1:1 w=460
[right]
big @def __@def2* Fixed, determinable, annual, // or periodic__ (FDAP) income
list plain
- @f1 U.S. __@f1b dividends, interest, rents, // and royalties__ (not ECI)
- @f2 Taxed at __@r30 30%__ __@f2b=yellow* gross__, // with __@f2c=yellow* zero deductions__
- @f3 Collected via __@f3b* payer withholding__
--- @tot
# Nordic Bear Corp.'s __@ti2 three U.S. taxes__
table Nordic Bear Corp., 2026 (no treaty) | Base | Rate | U.S. tax
- @r1 Branch ECI (net) | $600,000 | 21% | ((@x126=black $126,000))
- @r2 Branch profits tax (unreinvested) | 300,000 | 30% | ((@x90=black 90,000))
- @r3 U.S. dividends (FDAP, gross) | 100,000 | 30% | ((@x30 30,000))
- (total) @r4 __@r4a=arrow Total U.S. tax__ | | | ((@x246 $246,000))
```

Passive U.S.-source investment income not connected with a U.S. business is [def] [def2] {FDAP|eff-dap}: fixed, determinable, annual, or periodic income. [f1] Think of U.S. [f1b] dividends, interest, rents, and royalties. [f2] Without a treaty, it pays [ti1] [r30] 30% [f2b] of the gross payment with [f2c] zero expenses deducted, [f3] collected via [f3b] withholding by the U.S. payer before any money leaves the country. [tot] Put Nordic Bear Corp.'s [ti2] three taxes together for 2026: [r1] [x126] $126,000 on $600,000 net {ECI|E C I}, [r2] [x90] $90,000 branch profits tax on $300,000, [r3] and [x30] $30,000 withheld on $100,000 of unconnected U.S. dividends. [r4] [r4a] Total U.S. tax for the year is [x246] $246,000.

## What the 30% tax skips, and FIRPTA (gaps)

```screen
# Three big items escape the __@ti1 30% FDAP tax__
cards h=200
- @g1 ![safe] __@g1b* Portfolio interest__ ;; Registered bonds // and Treasuries
- @g2 ![bank] __@g2b* U.S. bank deposits__ ;; Exempt when // not ECI
- @g3 ![shares] __@g3b* Stock capital gains__ ;; Not FDAP, $0 // unless ECI
text @ex Portfolio interest is __@ex2=yellow* NOT exempt__ for a __@ex3 10%+ voting owner__, a bank, or a related CFC
--- @firpta
# U.S. real estate is different: __@ti2 FIRPTA__
[left 38]
image farmland 1:1 w=460
[right]
big @fi Foreign Investment in Real // Property Tax Act (__@fi2* FIRPTA__)
list plain
- @p1 Covers U.S. land, buildings, and // __@p1b* 50%+ real-property U.S. stock__
- @p2 Gain is taxed as __@p2b* ECI at 21%__, // even with __@p2c=yellow no U.S. business__
- @p3 Buyer withholds __@p3b=yellow* 15% of gross price__, // not 15% of gain
--- @land
strip done 4 @ref $87,000 refund
# FIRPTA withholding uses the __@ti3 gross sale price__
stack max=1000000 Nordic Bear Corp. sells U.S. land for $1,000,000 (basis $700,000)
- @s1 gray 850000 $850,000 ;; Paid to seller
- @s2 green 150000 __@w150* $150,000__ ;; 15% to IRS
table On Nordic Bear Corp.'s U.S. return | Amount
- @l1 Actual tax: 21% × $300,000 gain | ((@t63=black $63,000))
- @l2 Less FIRPTA withholding credit | (150,000)
- (total) @l3 __@l3a=arrow Tax refund__ | ((@ref $87,000))
```

Watch [ti1] three big gaps the 30% {FDAP|eff-dap} tax does not reach. [g1] First, [g1b] portfolio interest on registered corporate bonds and U.S. Treasuries is exempt, [ex] though [ex2] not if the foreign recipient is a [ex3] 10% or larger voting owner, a lending bank, or a related CFC. [g2] Second, interest on [g2b] U.S. bank deposits is exempt. [g3] Third, [g3b] capital gains on stock or bonds are not {FDAP|eff-dap}, paying zero unless connected with a U.S. business. Dividends never get an exemption. [firpta] One asset breaks the capital gains rule: U.S. real estate under [ti2] [fi] [fi2] {FIRPTA|ferp-tuh}. [p1] It reaches U.S. land, buildings, and stock of a U.S. company holding [p1b] at least 50% U.S. real property. [p2] Gain is taxed as [p2b] {ECI|E C I} at 21% even with [p2c] no U.S. business, [p3] and because the buyer does not know the seller's basis, the buyer withholds [p3b] 15% of the gross amount realized. [land] Sell U.S. land for [ti3] $1,000,000 with a $700,000 basis: [s1] the seller receives $850,000 [s2] and the buyer remits [w150] $150,000 to the IRS. [l1] On its U.S. return, actual tax is 21% of the $300,000 gain, [t63] $63,000. [l2] Crediting the $150,000 withheld [l3] [l3a] produces an [ref] $87,000 refund.

## The whole thing on one screen (recap)

```screen
# CFCs and inbound foreign corporations
recap
- @r1 :users: CFC test | @r1b Count __@z1* 10%+ U.S. owners__, then __@z1b* over 50%__
- @r2 :globe: Subpart F vs. NCTI | @r2b Subpart F __@z2=yellow* in full__; NCTI __@z2b* 40% off__ (12.6%)
- @r3 :landmark: OBBBA updates | @r3b Renamed GILTI; __@z3* 90% credit__, no carryovers
- @r4 :factory: Inbound ECI | @r4b __@z4* 21% net__ + __@z4b* 30% branch tax__ (treaty PE)
- @r5 :percent: Inbound FDAP | @r5b __@z5=yellow* 30% gross withholding__, zero deductions
- @r6 :map-pin: Gaps & FIRPTA | @r6b Portfolio interest and stock gains $0; __@z6* FIRPTA__ 15% of price
```

Here is the border map on one screen. [r1] For a CFC, [r1b] count [z1] 10%+ U.S. owners and check [z1b] over 50% vote or value. [r2] Subpart F is taxed [r2b] [z2] in full, while {NCTI|N C T I} gives a domestic C corporation [z2b] 40% off for a 12.6% rate, and later cash dividends are not taxed again. [r3] Under {OBBBA|O B B B A}, {NCTI|N C T I} replaced {GILTI|guilty}, [r3b] dropped the 10% asset exclusion, and gives a [z3] 90% credit with no carryovers. [r4] Inbound {ECI|E C I} pays [r4b] [z4] 21% net plus [z4b] 30% branch profits tax, with treaties looking for a permanent establishment. [r5] Passive {FDAP|eff-dap} bears [r5b] [z5] 30% gross withholding. [r6] Portfolio interest, bank deposits, and stock gains escape 30%, [r6b] while [z6] {FIRPTA|ferp-tuh} taxes U.S. real estate at 21% with 15% withheld on gross price.

## Where to go next (outro)

Check which way the income crosses the border first: outbound control taxes profits early, while inbound rules split business from passive withholding. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on C corporations. [next] Next, we turn to S corporations, starting with how stock basis moves when property enters and leaves the company. [date] See you there.
