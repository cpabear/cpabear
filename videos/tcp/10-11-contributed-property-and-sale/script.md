---
number: 10.11
title: Contributed property, // and selling an interest
subtitle: Three allocation methods, and planning a clean exit
bear: scale
voice: Rob
spoken: shine
strip: Book vs. tax | Three methods | Hot assets | Buyer's step-up
links: Tax Planning for Partnerships: the chapter, practice questions, and a simulation
---

## Contributed property and selling out (hook)

```screen
# Two big tax moments for __@ti1 every partner__
[left 38]
image partners 4:3 w=500
[right]
big @open Getting in, and getting out
list plain
- @in Putting in __@in2* appreciated property__: // book and tax __@in3 do not match__
- @out Selling your interest: __@out2* hot assets__ // and the buyer's basis gap
--- @nums
# Both moments turn on __@ti2 concrete dollars__
cards h=240
- @b1 ![warehouse] __@b1+0.2 Building contributed__ ;; Worth $400,000, // basis ((@b1b=black $160,000))
- @b2 ![partnership-basis-stepup] __@b2+0.2 Interest sold__ ;; $450,000 price, // $330,000 basis, __@b2b* $50,000 hot__
```

Two moments in a partnership create the biggest tax surprises for [ti1] every partner: [open] putting appreciated property in, and selling your partnership interest out. [in] Contributing [in2] appreciated property is tax-free under Section 721, yet book and tax numbers [in3] do not match. [out] Later, selling an interest runs into [out2] hot assets that carve ordinary income out of capital gain, plus an inside basis gap for the buyer. [nums] Follow [ti2] these concrete numbers. [b1] A building worth $400,000 goes in with a [b1b] $160,000 tax basis, creating a $4,000 yearly depreciation shortfall. [b2] Years later, a 50% partner sells out for $450,000 against a $330,000 basis, where [b2b] $50,000 is ordinary income. [title] In this video, we'll compare [booktax] book and tax depreciation, test [traditional] the traditional method and [curative] curative and remedial fixes, then plan a sale through [timing] debt relief, [hot] Section 751 hot assets, [installment] installment limits, and [stepup] the Section 754 step-up.

## Book versus tax on one building (booktax)

```screen
strip 1
# __@ti1 Kodiak Partners starts__ with a building and cash
cards h=250
- @nora ![warehouse] __@n1 Nora's building__ ;; Worth $400,000, // tax basis ((@nb=black $160,000))
- @omar ![cash] __@o1 Omar's cash__ ;; $400,000 in cash, // __@eq equal 50%__ partner
text @big Built-in gain at contribution: __@big2* $240,000__ belongs to Nora
--- @dep
strip 1
# __@ti2 Two sets of depreciation__ over 10 years
[left 38]
image scale 1:1 w=460
[right]
table Yearly straight-line | Total | Omar's 50%
- @bk Book, on $400,000 | $40,000 | ((@ob $20,000))
- @tx Tax, on $160,000 | ((@td=black $16,000)) | ?
text @goal Section 704(c) tries to match Omar's __@g2* $20,000 book share__
--- @gap
strip done 1 @sh $4,000 short
# Not enough __@ti3 tax depreciation__ to go around
stack max=20000 Omar's yearly depreciation share
- @g1 gray 16000 __@g1b $16,000__ ;; All of Kodiak Partners' tax depreciation
- @sh (hatch) 4000 __@shb=yellow* $4,000__ ;; Shortfall each year
text @why Only $16,000 exists on the return, so __@w2 the method decides__
```

Meet [ti1] Kodiak Partners, a 50-50 partnership between Nora and Omar. [nora] [n1] Nora contributes a commercial building, excluding land, worth $400,000 with a [nb] $160,000 tax basis. [omar] [o1] Omar contributes $400,000 in cash as an [eq] equal 50% partner. [big] Nora's [big2] $240,000 built-in gain is deferred under Section 721, not forgiven, and Section 704(c) keeps it assigned to Nora. [dep] Now trace [ti2] yearly depreciation, assuming 10 straight-line years remain. Kodiak keeps two books. [bk] On the books, 10% of $400,000 is $40,000 a year, or [ob] $20,000 for Omar. [tx] On the tax return, 10% of $160,000 is only [td] $16,000 total. [goal] Section 704(c) aims to give Omar tax depreciation equal to his [g2] $20,000 book share. [gap] There is a snag. [g1] Even taking [g1b] every dollar of Kodiak's [ti3] tax depreciation, [sh] Omar is [shb] $4,000 short every year. [why] When real tax depreciation falls short, [w2] the Section 704(c) method decides what happens next.

## The traditional method and ceiling rule (traditional)

```screen
strip 2
# Method 1: __@ti1 the traditional method__ hits a ceiling
table Yearly depreciation | Book | Tax
- @om Omar, cash partner | $20,000 | ((@ot $16,000))
- @no Nora, contributor | 20,000 | ((@nt=black $0))
- @tot (total) Kodiak Partners total | $40,000 | $16,000
note @ceil The __@c2=yellow* ceiling rule__ ;; Kodiak Partners cannot allocate more tax depreciation than exists.
--- @dist
strip 2
# The ceiling rule __@ti2 tilts the tax bill__ toward Omar
[left 38]
image tilted-scale 1:1 w=460
[right]
big @rent Kodiak Partners earns $40,000 // of net rent before depreciation
list plain
- @eb Book income: __@eb2 $0 each__
- @ot2 Omar's taxable income: __@ot3=yellow* $4,000__
- @nt2 Nora's taxable income: __@nt3 $20,000__ instead of $24,000
--- @drop
strip 2
# The ceiling rule also hits when __@ti3 value drops__
[left 38]
image warehouse 1:1 w=450
[right]
big @sd Sold right away for $360,000
table Gain or (loss) | Nora | Omar
- @shd Economic share | $220,000 | ($20,000)
- @trd Traditional method | ((@t200 $200,000)) | ((@t0=black $0))
text @shf Shifts __@shf2=yellow $20,000 of gain__ off Nora until liquidation
```

Start with [ti1] the traditional method. [om] Kodiak gives Omar all [ot] $16,000 of real tax depreciation, [no] leaving Nora with [nt] zero. [tot] That uses every dollar on the return. [ceil] That limit is [c2] the ceiling rule: the partnership can never hand out more tax deductions than actually exist. [dist] See how that [ti2] tilts the tax bill. [rent] Suppose Kodiak earns $40,000 of net rent before depreciation, $20,000 each. [eb] After $20,000 of book depreciation each, economic income is [eb2] zero each. [ot2] Yet Omar reports $20,000 minus $16,000, or [ot3] $4,000 of taxable income, [nt2] while Nora reports [nt3] $20,000 instead of $24,000. Over time, that $4,000 timing distortion raises Omar's outside basis and lowers his eventual gain at exit, but he pays tax years too early. [drop] The ceiling rule hits again if the building [ti3] loses value after contribution. [sd] Sold right away for $360,000, tax gain is $200,000 while book loss is $40,000, or $20,000 each. [shd] Economically, Nora owes tax on $220,000 and Omar has a $20,000 loss. [trd] Traditional allocates only real tax items, so Nora reports [t200] $200,000 and Omar gets [t0] zero. [shf] That [shf2] $20,000 shift lingers until Omar sells his interest or the partnership liquidates.

## Curative and remedial allocations (curative)

```screen
strip 2
# Method 2: __@ti1 curative allocations__ borrow real items
table Same $40,000 net rent | Nora | Omar
- @r1 Net rent, shifted by __@sh4 $4,000__ | ((@rn $24,000)) | ((@ro $16,000))
- @r2 Tax depreciation | 0 | (16,000)
- @r3 (total) __@r3b=arrow Net taxable income__ | ((@fn $24,000)) | ((@fo $0))
note @lim The catch ;; Works __@lim2=yellow* only if other tax items__ of the same character exist.
--- @rem
strip 2
# Method 3: __@ti2 the remedial method__ creates notional items
[left 38]
image ledger 1:1 w=460
[right]
big @not Offsetting __@not2* paper tax items__
list plain
- @om2 Omar gets __@om3 $4,000__ notional depreciation // for $20,000 total
- @no2 Nora gets __@no3 $4,000__ notional ordinary income
- @net Net to the IRS: __@net2 $0__, distortion __@net3* always gone__
--- @all3
strip done 2 @pick Agree up front
# __@ti3 All three Section 704(c) methods__ side by side
table Yearly net taxable income | Traditional | Curative | Remedial
- @c1 Omar, cash partner | ((@c1a=black $4,000)) | $0 | $0
- @c2 Nora, contributor | $20,000 | $24,000 | $24,000
- @c3 Needs other tax items? | No | __@c3b=yellow* Yes__ | __@c3c* No__
- @c4 Fixes every ceiling rule? | __@c4a=yellow No__ | If available | __@c4b* Always__
--- @plan704
strip 2
# __@ti4 Choose the method__ before signing the deed
[left 38]
image contract 1:1 w=460
[right]
big @pick Write the choice into the agreement
list plain
- @fav Traditional __@fav2 favors Nora__, the contributor
- @pro Remedial __@pro2* protects Omar__, the cash partner
- @dep2 Built-in loss? Sell to an outsider first // and __@dep3 contribute cash__
```

Now see the two fixes. [ti1] Method 2, curative allocations, borrows other real tax items of the same character. [r1] From that $40,000 of ordinary rent, Kodiak [sh4] shifts $4,000 from Omar to Nora, giving Nora [rn] $24,000 and Omar [ro] $16,000. [r2] Omar still takes all $16,000 of tax depreciation. [r3] [r3b] Now Omar's taxable income hits [fo] zero and Nora reports [fn] $24,000. [lim] The catch: curative works [lim2] only when Kodiak has enough other same-character items that year. [rem] [ti2] Method 3, the remedial method, removes that limit. [not] It creates [not2] offsetting notional tax items. [om2] Omar receives [om3] $4,000 of notional depreciation, reaching his full $20,000. [no2] Nora receives [no3] $4,000 of notional ordinary income. [net] Both items net to [net2] zero, so the ceiling rule distortion is [net3] always gone. [all3] Compare [ti3] all three methods at once. [c1] Traditional leaves Omar paying tax on [c1a] $4,000, [c2] while curative and remedial restore the true split. [c3] Curative [c3b] needs other items, while remedial [c3c] does not. [c4] Traditional [c4a] keeps the distortion, while remedial fixes it [c4b] every time. [plan704] So [ti4] choose the method up front. [pick] Put it in the agreement: [fav] traditional [fav2] favors the contributor, [pro] while remedial [pro2] protects the cash partner. [dep2] And if property starts with a built-in loss, sell to an outsider first and [dep3] contribute cash to deduct the loss today.

## Selling an interest: timing and debt (timing)

```screen
strip 3
# Years later, __@ti1 Omar sells his 50% interest__
[left 38]
image handover 4:3 w=500
[right]
big @sell Omar sells to Priya, an outsider
list plain
- @cash Priya pays __@c350 $350,000__ in cash
- @debt Takes over Omar's __@d100* $100,000__ // share of Kodiak Partners' mortgage
- @ob2 Omar's outside basis: __@ob3 $330,000__
--- @hold
strip 3
# Check __@ti2 holding period__ and partnership status
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @lt Held __@lt2* more than 1 year__: capital part // gets long-term rates
- @term Selling 50% does __@tno=yellow* not terminate__ // Kodiak Partners
- @close Tax year closes __@cl2 only for Omar__ // on the sale date
--- @amt
strip 3
# Count __@ti3 debt relief__ in amount realized
bridge h=310 max=500000 $
- @br1 (start) Cash received | ((@a1 350,000))
- @br2 Debt relief | ((@a2 +100,000))
- @br3 (total) Amount realized | ((@a3 450,000))
- @br4 Outside basis | ((@a4 -330,000))
- @br5 (total) __@a5=arrow Total gain__ | ((@a6 120,000))
text @trap Debt sits in basis, so skipping it __@tr2=yellow understates the gain__
```

Years later, [ti1] Omar sells his 50% interest in Kodiak Partners to Priya, an outsider. [sell] [cash] Priya pays [c350] $350,000 in cash [debt] and takes over Omar's [d100] $100,000 share of Kodiak's mortgage. [ob2] Omar's outside basis, debt included, is [ob3] $330,000. [hold] Check [ti2] timing and partnership status first. [lt] Holding the interest [lt2] more than one year qualifies the capital portion for long-term rates. [term] Selling 50% or more does [tno] not terminate the partnership: technical terminations were repealed after 2017, so Kodiak keeps its tax year and depreciation schedules. [close] The tax year closes [cl2] only for Omar on the sale date. [amt] Now compute Omar's gain, and [ti3] count the debt relief. [br1] Start with [a1] $350,000 of cash. [br2] Add [a2] $100,000 of debt relief [br3] for [a3] $450,000 realized. [br4] Subtract his [a4] $330,000 basis. [br5] [a5] Total gain is [a6] $120,000. [trap] Debt already sits inside outside basis, so skipping it [tr2] understates the gain by $100,000.

## Section 751 hot assets carve-out (hot)

```screen
strip 3
# Look inside Kodiak Partners for __@ti1 hot assets__
[left 38]
image search 1:1 w=460
[right]
big @s751 Section 751 carves out ordinary income
list plain
- @ur __@ur2* Unrealized receivables__: cash-method // bills and depreciation recapture
- @inv __@inv2* All inventory items__: no substantial // appreciation test on a sale
--- @assets
strip 3
# Omar's 50% share of __@ti2 Kodiak Partners' assets__
table Omar's 50% share | Fair value | Basis | Gain
- @r1 Cash-method receivables (hot) | $30,000 | $0 | ((@g1 $30,000))
- @r2 Equipment recapture (hot) | 45,000 | 30,000 | ((@g2 15,000))
- @r3 Inventory, 110% of basis (hot) | 55,000 | 50,000 | ((@g3 5,000))
- @r4 Real estate, non-hot | 320,000 | 250,000 | ((@g4=black 70,000))
- @r5 (total) __@r5b=arrow Total__ | $450,000 | $330,000 | $120,000
--- @carve
strip done 3 @c50 $50,000 ordinary
# Carve out __@ti3 the hot assets first__
stack max=120000 Omar's $120,000 total gain
- @c50 green 50000 __@o50* $50,000__ ;; Section 751 ordinary income
- @c70 gray 70000 __@o70 $70,000__ ;; Long-term capital gain
text @pre Collecting bills before the sale __@pre2=yellow* does not dodge__ ordinary tax
--- @loss751
strip 3
# Trap: ordinary income even on __@ti4 a sale at a loss__
[left 38]
image bills 1:1 w=450
[right]
big @ex Sold at a $20,000 overall loss, // with $30,000 receivables
table Omar reports | Amount
- @lo1 Section 751 ordinary income | ((@lo1b $30,000))
- @lo2 Capital loss | ((@lo2b=black ($50,000)))
- @lo3 (total) Net result | ($20,000)
```

Is all $120,000 capital gain? No. [ti1] Look inside Kodiak for hot assets. [s751] Section 751 carves out what would be ordinary income if Kodiak sold everything. [ur] First, [ur2] unrealized receivables: cash-method receivables plus Section 1245 and 1250 depreciation recapture. [inv] Second, [inv2] all inventory items. On a sale of an interest, all inventory is hot, with no substantially appreciated threshold. [assets] Check Omar's 50% share of [ti2] Kodiak's assets. [r1] Cash-method receivables hold [g1] $30,000 of ordinary gain. [r2] Equipment recapture holds [g2] $15,000. [r3] Inventory worth 110% of basis is still hot, adding [g3] $5,000. [r4] Real estate holds [g4] $70,000 of non-hot gain, [r5] [r5b] totaling $120,000. [carve] So [ti3] carve out the hot assets first: [c50] [o50] $50,000 is ordinary income, [c70] leaving [o70] $70,000 of long-term capital gain. [pre] Collecting receivables before closing [pre2] does not help: Omar's share just arrives on Schedule K-1 as ordinary income instead. [loss751] And Section 751 still runs on [ti4] a sale at a loss. [ex] With a $20,000 overall loss and $30,000 of receivables, [lo1] Omar reports [lo1b] $30,000 ordinary income [lo2] and a [lo2b] $50,000 capital loss, [lo3] netting to minus $20,000.

## Installment sale limits on hot assets (installment)

```screen
strip 3
# What if Priya pays __@ti1 in installments__?
[left 38]
image seller-note 4:3 w=500
[right]
big @deal $350,000 note over two years
list plain
- @y1 $175,000 in Year 1, // and $175,000 in Year 2
- @cap Capital gain: __@cap2* deferred__ // as payments arrive
- @ord Hot assets: __@ord2=yellow* all taxed in Year 1__
--- @bars
strip 3
# __@ti2 Ordinary income cannot wait__ for Year 2
columns h=350 max=60 $
- (legend) green Section 751 ordinary income, in thousands
- (legend) gray Capital gain, in thousands
- @yr1 Year 1 | ((@v1 50)) | ((@v2=black 35))
- @yr2 Year 2 | 0 | ((@v3=black 35))
eq @gpp Contract price $350,000: | @gpp2 $70,000 ÷ $350,000 = __@gpp3 20%__ on each payment
```

What if Priya pays [ti1] in installments? [deal] Suppose she assumes the $100,000 mortgage and pays $350,000 cash across two years: [y1] $175,000 in Year 1 and $175,000 in Year 2. [cap] Omar's $70,000 capital gain is [cap2] deferred as payments arrive. [ord] His $50,000 of Section 751 ordinary income from receivables, recapture, and inventory is [ord2] all taxed in Year 1. [bars] See how the gain splits across both years. [gpp] With debt below basis, contract price is $350,000. [gpp2] Dividing $70,000 by $350,000 gives a [gpp3] 20% gross profit percentage on the capital gain. [yr1] In Year 1, Omar reports all [v1] $50,000 ordinary plus [v2] $35,000 capital, or $85,000 total. [yr2] In Year 2, [ti2] zero ordinary income remains, leaving just [v3] $35,000 capital gain.

## Section 754 step-up for the buyer (stepup)

```screen
strip 4
# Priya faces a __@ti1 $120,000 basis gap__
[left 38]
image partnership-basis-stepup 1:1 w=460
[right]
big @prob Without a __@p754* Section 754 election__
list plain
- @po Priya's outside basis: __@po2 $450,000__
- @pi Share of inside basis: __@pi2 $330,000__
- @dbl When bills are paid, Priya gets // __@dbl2=yellow* taxed on income she paid for__
--- @step
strip 4
# Section 754 __@ti2 lifts Priya's inside basis__
table Priya's 50% share | Inside basis | Step-up | New basis
- @s1 Receivables | $0 | ((@u1 +$30,000)) | $30,000
- @s2 Equipment | 30,000 | ((@u2 +15,000)) | 45,000
- @s3 Inventory | 50,000 | ((@u3 +5,000)) | 55,000
- @s4 Real estate | 250,000 | ((@u4 +70,000)) | 320,000
- @s5 (total) __@s5b=arrow Total__ | $330,000 | ((@u5 +$120,000)) | $450,000
--- @elect
strip done 4 @el2 Negotiate first
# __@ti3 Only Kodiak Partners can__ make the election
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @el1 Filed on __@el1b Kodiak Partners' return__, // not Priya's own return
- @el2 Ask for it __@el2b* before agreeing on a price__
- @el3 Stays binding until // __@el3b=yellow the IRS approves revocation__
- @ret Compare a sale with // __@ret2 a partnership retirement buyout__
```

Now look at Priya, the buyer. [ti1] She has a $120,000 basis gap. [prob] [po] Her outside basis is [po2] $450,000, [pi] while her share of Kodiak's inside basis is still [pi2] $330,000. [dbl] Without a [p754] Section 754 election, collecting those receivables leaves Priya [dbl2] taxed on $30,000 of ordinary income she already paid Omar for. [step] A Section 754 election [ti2] lifts Priya's personal inside basis by $120,000, matching Omar's gain asset by asset: [s1] [u1] $30,000 to receivables, wiping out her tax when clients pay, [s2] [u2] $15,000 to equipment for extra future depreciation, [s3] [u3] $5,000 to inventory, [s4] and [u4] $70,000 to real estate so she owes zero tax on the old appreciation when Kodiak sells. [s5] [s5b] That [u5] $120,000 adjustment belongs only to Priya, leaving Nora's basis completely unchanged. [elect] Remember [ti3] only Kodiak Partners can elect it. [el1] It goes on [el1b] Kodiak's return, not Priya's, [el2] so Priya should negotiate it [el2b] before agreeing on price, and Omar should offer it because it makes his interest more valuable. [el3] Once made, it binds future transfers and distributions until [el3b] the IRS approves revocation. [ret] And always compare an outside sale with [ret2] a partnership retirement buyout, which can shift goodwill between capital gain and ordinary deductions.

## The whole thing on one screen (recap)

```screen
strip off
# Contributed property and sales, __@ti1 in six rules__
recap
- @r1 :scale: Section 704(c) | @r1b Built-in gain stays with __@z1* the contributor__
- @r2 :layers: Three methods | @r2b Traditional hits __@z2=yellow* ceiling rule__; remedial __@z3* always fixes__
- @r3 :calculator: Amount realized | @r3b Cash plus __@z4* debt relief__, minus outside basis
- @r4 :flame: Section 751 hot assets | @r4b Receivables, recapture, and __@z5* all inventory__ are ordinary
- @r5 :calendar: Installment sales | @r5b Capital gain waits; __@z6=yellow* hot assets taxed Year 1__
- @r6 :arrow-up-right: Section 754 election | @r6b Steps up __@z7* only the buyer's__ inside basis
```

Here are all six rules [ti1] on one screen. [r1] Under Section 704(c), [r1b] built-in gain stays with [z1] the contributor. [r2] Traditional hits [z2] the ceiling rule, curative borrows same-character items, and [r2b] remedial [z3] always fixes the distortion. [r3] On a sale, [r3b] count cash plus [z4] debt relief. [r4] Section 751 makes receivables, recapture, and [z5] all inventory ordinary, [r4b] even at a loss. [r5] On an installment sale, [r5b] capital gain waits while [z6] hot assets are taxed in Year 1. [r6] And Section 754 [r6b] lifts [z7] only the buyer's inside basis.

## Where to go next (outro)

Agree on the allocation method going in, and plan for hot assets and Section 754 coming out. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on partnership planning. [next] Next, we turn to like-kind exchanges, where real estate owners defer gain by swapping buildings while watching boot and mortgages. [date] See you there.
