---
number: 8.6
title: Grantor trusts, revocable trusts, // and the last year
subtitle: When the trust is ignored, when it wakes up, and when it closes
bear: hourglass
voice: Rob
spoken: shine
strip: Grantor strings | Living trust | At death | Last year
links: Trusts: the chapter, practice questions, and a simulation
---

## When a trust is ignored, and when it closes (hook)

```screen
# Not every trust is __@ti1 a separate taxpayer__
[left 38]
image gift-estate-vault 5:4 w=470
[right]
big @op Two moments break the usual trust rules
list plain
- @gr __@gr1* Grantor trusts__: owner keeps a string, // tax stays on __@gr2 Form 1040__
- @fn __@fn1* The final year__: everything leaves, // carrying out __@fn2 gains__ and __@fn3 unused losses__
--- @vs
# Two very different kinds of trust
buckets h=190
- @g1 ![owner] __@g1b Grantor trust__
  - @g2 Grantor keeps control or benefit
  - @g3 Taxed directly on __@g3b* Form 1040__
- @i1 ![bank] __@i1b Irrevocable non-grantor trust__
  - @i2 Grantor lets go completely
  - @i3 Separate taxpayer on __@i3b* Form 1041__ and K-1
--- @life
# One family trust can have __@ti2 three tax lives__
timeline 0..10 pad=0 w=330
- @l1 year gray 0..3.6 Life
- @l2 year green 3.6..7.2 Death
- @l3 year gray 7.2..10 End
- @l1 1.6 __@l1b Revocable__ ;; Grantor pays on Form 1040
- @l2 5.4 __@l2b Irrevocable__ ;; Separate taxpayer, FMV step-up
- @l3 8.6 __@l3b Terminates__ ;; Gains, losses, and fees pass out
```

Most trusts file their own return and split income with beneficiaries. But [ti1] not every trust is a separate taxpayer, and [op] two moments break the usual rules. [gr] In a [gr1] grantor trust, the owner kept a string, so every tax item stays on [gr2] Form 1040. [fn] In a trust's [fn1] final year, everything leaves at once, carrying out [fn2] capital gains and [fn3] unused losses to the people who inherit the property. [vs] Put the two setups side by side. [g1] In a [g1b] grantor trust, [g2] the grantor keeps control or benefit, so the IRS ignores the trust and taxes everything on [g3] [g3b] Form 1040. [i1] In an [i1b] irrevocable non-grantor trust, [i2] the grantor lets go, so it files [i3] [i3b] Form 1041 and issues Schedule K-1. [life] One family trust often moves through [ti2] three tax lives: [l1] [l1b] revocable during life, [l2] [l2b] irrevocable at death, [l3] and [l3b] closing in its final year. [title] We'll cover [strings] the five grantor strings, [grantor] Form 1040 math, [living] living trusts at death, [stepup] basis step-up and Section 645, and [finalgain] final-year gains plus [carryovers] passing out losses and excess fees.

## Five strings that keep the tax (strings)

```screen
strip 1
# Meet Nora's __@ti1 Pine Family Trust__
[left 38]
image retired 1:1 w=450 | @no Nora
[right]
big @no Pine Family Trust
list plain
- @tr First Polar Bank __@trb manages the securities__ as trustee
- @kd Nora's adult children, __@kdb Tessa and Leo__, are beneficiaries
- @qs Does the trust pay tax, or __@qsb* does Nora__?
--- @s3
# First three strings: __@ti2 control over the trust__
table Power Nora keeps | Why it triggers grantor status
- @p1 __@p1b* Revoke__ the trust | She can cancel it and take assets back
- @p2 Control __@p2b* beneficial enjoyment__ | She decides who gets income or corpus
- @p3 __@p3b* Administrative powers__ | __@p3c Swap equal-value assets__, or borrow without security
--- @s5
# Other two strings: __@ti3 benefit coming back__
cards h=200
- @p4 ![scale] __@p4b* Reversion over 5%__ ;; Assets may return to Nora, worth >5%
- @p5 ![couple] __@p5b* Grantor or spouse__ ;; Income may go to Nora or her spouse
- @p6 ![keys] __@p6b* Any one string__ ;; One string ignores the trust
--- @not
# Three things that __@ti4=yellow do not__ trigger it
cards h=200
- @n1 ![signing-no] __@n1b=yellow 5% or less__ ;; Reversion must exceed 5%
- @n2 ![parent-child] __@n2b Adult child__ ;; Not Nora or her spouse
- @n3 ![ledger] __@n3b Bank investing__ ;; Ordinary trustee duties
```

Follow one family from start to finish. [no] Nora puts a portfolio of securities into the [ti1] Pine Family Trust. [tr] First Polar Bank [trb] serves as trustee, managing the assets under the agreement, [kd] and her adult children, [kdb] Tessa and Leo, are the beneficiaries. [qs] Who pays the income tax each year? The trust, the children, or [qsb] Nora? Everything turns on whether Nora kept a string. [s3] Look at the first three strings, which all involve [ti2] control over the trust. [p1] One: power to [p1b] revoke the trust and take the property back. [p2] Two: power to control [p2b] beneficial enjoyment, meaning Nora can decide each year which child gets income or corpus. [p3] Three: [p3b] administrative powers kept for her own benefit, such as borrowing without adequate interest or security, dealing with trust property for less than full value, [p3c] or keeping a nonfiduciary power to swap trust assets for other property of equal value. Planners actually use that swap power on purpose when they want an irrevocable gift out of the estate while keeping the income tax on the grantor. [s5] Two more strings look at [ti3] benefit coming back. [p4] Four: a [p4b] reversionary interest worth more than 5% of the trust. [p5] Five: income that is or may be paid to, or accumulated for, [p5b] Nora or her spouse. [p6] [p6b] Any single string makes it a grantor trust. [not] Watch three exam traps that [ti4] do not trigger grantor status: [n1] a reversion worth [n1b] 5% or less, [n2] required income paid to an [n2b] adult child rather than a spouse, [n3] and a bank's [n3b] ordinary power to buy and sell investments.

## How a grantor trust is taxed (grantor)

```screen
strip done 1 @gt Nora pays
# Every item flows straight to __@ti1 Nora's Form 1040__
table Pine Family Trust, 2026 | Amount | On Nora's Form 1040?
- @a1 Taxable interest | ((@v1 $18,000)) | @r1 __@r1b Yes, interest__
- @a2 Qualified dividends | ((@v2 12,000)) | @r2 __@r2b Yes, qualified__
- @a3 Tax-exempt interest | ((@v3=black 4,000)) | @r3 __@r3b=yellow Excluded__
- @a4 Long-term capital gain (corpus) | ((@v4 10,000)) | @r4 __@r4b* Yes, capital gain__
- (total) @gt __@gtb=arrow Nora's gross income__ | | ((@v5 $40,000))
--- @flow
# Paying cash to Tessa __@ti2=yellow changes nothing__
svg h=350
<building x="560" y="10" width="460" height="310" />
<g><text x="790" y="185" text-anchor="middle" font-weight="500">Pine Family Trust</text><text class="ax" x="790" y="235" text-anchor="middle">$40,000 taxable items</text></g>
<g data-at="f1"><icon name="user-round" x="120" y="130" size="76" /><text x="120" y="260" text-anchor="middle" font-weight="500">Nora</text><text class="ax" x="120" y="304" text-anchor="middle">Form 1040</text></g>
<g data-at="f2"><icon name="user-round" x="1460" y="130" size="76" /><text x="1460" y="260" text-anchor="middle" font-weight="500">Tessa</text><text class="ax" x="1460" y="304" text-anchor="middle">Reports $0</text></g>
<road y="170" from="1050" to="1390" around="1220" data-at="f2" />
<g data-at="f2"><icon name="banknote" x="1220" y="134" size="68" /><text class="ax" x="1220" y="260" text-anchor="middle">$20,000 cash</text></g>
<road y="170" from="530" to="190" around="360" data-at="f3" class="green" />
<g data-at="f3"><icon name="receipt-text" x="360" y="134" size="68" class="green" /><text class="ax" x="360" y="260" text-anchor="middle">$40,000 taxed</text></g>
text @f4 A grantor trust gets __@f4b=yellow* no distribution deduction__
--- @who
# Who reports what on __@ti3 tax day__?
[left 38]
image tax-return 1:1 w=440
[right]
list plain
- @w1 __@w1b Nora__: reports __@w1c $40,000__, keeping each item's character
- @w2 __@w2b Tessa__: reports __@w2c $0__ on the $20,000 received
- @w3 __@w3b Pine Family Trust__: pays __@w3c $0__ income tax
```

Run the numbers when Nora keeps control over who gets income and corpus. Every 2026 item lands on [ti1] Nora's Form 1040. [a1] [v1] $18,000 of taxable interest goes [r1] [r1b] as interest. [a2] [v2] $12,000 of qualified dividends stay [r2] [r2b] qualified. [a3] [v3] $4,000 of tax-exempt interest stays [r3] [r3b] excluded. [a4] Even the [v4] $10,000 long-term capital gain in corpus [r4] [r4b] is taxed to Nora, because her control reaches corpus. [gt] [gtb] Nora's gross income is [v5] $40,000. [flow] Now the trap. Suppose the bank sends [f2] $20,000 of cash to Tessa. Does that lower [f1] Nora's income? It [ti2] changes nothing. [f3] The full $40,000 tax bill still hits Nora. [f4] A grantor trust has [f4b] no distribution deduction; the payout counts as Nora's own transfer. [who] On [ti3] tax day, [w1] [w1b] Nora reports [w1c] $40,000, [w2] [w2b] Tessa reports [w2c] zero, [w3] and [w3b] the trust pays [w3c] zero tax.

## Revocable living trusts at death (living)

```screen
strip 2
# A revocable living trust: __@ti1 probate vs. estate tax__
[left 38]
image will 1:1 w=450
[right]
big @rv Nora can amend or revoke it anytime
list plain
- @pr Avoids __@prb* probate__, the court process for a will
- @ge Stays __@geb=yellow* inside Nora's gross estate__ at death
- @ir At death, turns __@irb irrevocable__ and wakes up as a taxpayer
--- @spl
# Death __@ti2 splits the calendar year__ in two
timeline 0..12 pad=0 w=360
- @y1 year gray 0..4.5 Pre-death
- @y2 year green 4.5..12 Post-death
- @y1 2.2 __@y1b Grantor period__ ;; $9,000 on Nora's final Form 1040
- @dth 4.5 ^ __@dthb Nora dies__ ;; April 1, 2026
- @y2 8.4 __@y2b Irrevocable trust__ ;; $36,000 on Form 1041
--- @cx
# After death, the trust files __@ti3 Form 1041__
[left 38]
image estate 1:1 w=450
[right]
table Apr 2 to Dec 31, 2026 | Amount
- @c1 Interest earned after death | ((@cv1 $36,000))
- @c2 Complex trust exemption | ((@cv2 (100)))
- (total) @c3 __@c3b=arrow Trust taxable income__ | ((@cv3 $35,900))
text @c4 Required to pay all income? Exemption is __@c4b $300__
--- @s645
strip done 2 @e3 Estate rules
# The __@ti4 Section 645__ election borrows estate rules
[left 38]
image calendar 1:1 w=440
[right]
big @e0 Filed on __@e0b Form 8855__ by executor and trustee
list plain
- @e1 Allows a __@e1b* fiscal year__, not just December 31
- @e2 Raises the exemption to __@e2b* $600__ instead of $100 or $300
- @e3 Runs up to __@e3b 2 years__ if no estate tax return is due
small @e4 Income tax only; does not change estate inclusion or step-up
```

The most common grantor trust is a [rv] revocable living trust. [pr] It avoids [prb] probate, the court process for a will. [ge] But separate [ti1] probate from estate tax: because Nora can revoke it, every asset stays [geb] inside her gross estate. [ir] At death, it turns [irb] irrevocable and wakes up as its own taxpayer. [spl] Death [ti2] splits the calendar year in two. Say Nora [dth] [dthb] dies April 1, 2026. [y1] $9,000 of interest earned before April 1 stays in the [y1b] grantor period on her final Form 1040. [y2] $36,000 earned afterward belongs to the [y2b] irrevocable trust. [cx] If the trustee may accumulate income and pays nothing out, on [ti3] Form 1041 [c1] the trust reports [cv1] $36,000, [c2] deducts the [cv2] $100 complex exemption, [c3] [c3b] leaving [cv3] $35,900 taxable. [c4] A trust required to pay all income currently gets [c4b] $300. [s645] One planning move right after death: the [ti4] Section 645 election. [e0] On [e0b] Form 8855, executor and trustee treat the former revocable trust as part of the estate, [e1] unlocking a [e1b] fiscal year [e2] and a [e2b] $600 exemption [e3] for up to [e3b] two years when no estate tax return is required. [e4] It affects income tax only.

## Basis step-up after death (stepup)

```screen
strip 3
# Gross estate inclusion brings a __@ti1 basis step-up__
[left 38]
image partnership-basis-stepup 1:1 w=440
[right]
big @su Stock Nora placed in her revocable trust in 2019
list plain
- @b1 Nora's original cost: __@b1b $60,000__
- @b2 Fair market value at death (Apr 1): __@b2b* $150,000__
- @b3 Trustee sells in Nov 2026 for __@b3b $165,000__
--- @cmp
strip done 3 @g2 $15,000 gain
# Revocable trust at death vs. __@ti2 irrevocable gift__
stack max=165000 Revocable trust: basis steps up to $150,000
- @g1 gray 60000 $60,000 ;; Original cost
- @g2 green 90000 $90,000 ;; __@g2b* Step-up, never taxed__
- @g3 dark 15000 $15,000 ;; __@g3b Gain taxed__
stack max=165000 Irrevocable lifetime gift: carryover basis of $60,000
- @k1 gray 60000 $60,000 ;; Carryover basis
- @k2 dark 105000 $105,000 ;; __@k2b=yellow Whole gain taxed__
--- @lt
# Even sold 7 months later, the gain is __@ti3 long-term__
[left 38]
image deed 1:1 w=440
[right]
big @h1 Property acquired from a decedent
list plain
- @h2 Treated as held __@h2b* more than one year__ automatically
- @h3 The trustee's __@h3b $15,000__ gain gets long-term capital gain rates
- @h4 Happens with or without a __@h4b Section 645__ election
```

Staying in Nora's gross estate brings a big upside: a [ti1] basis step-up. [su] Say Nora put stock in her revocable trust back in 2019. [b1] It cost her [b1b] $60,000, [b2] is worth [b2b] $150,000 when she dies on April 1, [b3] and sells in November for [b3b] $165,000. [cmp] Compare that with an [ti2] irrevocable lifetime gift. In the revocable trust, basis jumps from [g1] $60,000 to $150,000, so [g2] $90,000 of lifetime gain is [g2b] never taxed, [g3] leaving only [g3b] $15,000 of gain. With an irrevocable gift outside her estate, [k1] the $60,000 basis carries over, [k2] taxing [k2b] $105,000. [lt] Even sold seven months after death, that gain is [ti3] long-term: [h1] inherited property [h2] is automatically held [h2b] over one year, [h3] giving the [h3b] $15,000 long-term rates [h4] with or without a [h4b] Section 645 election.

## Capital gains in the final year (finalgain)

```screen
strip 4
# In the final year, __@ti1 everything leaves the trust__
[left 38]
image handover 1:1 w=460
[right]
big @fn December 2030: Pine Family Trust terminates
list plain
- @f1 Distributes all __@f1b $500,000__ equally to Tessa and Leo
- @f2 2030 income: __@f2b $20,000__ taxable interest
- @f3 Plus a __@f3b* $60,000__ long-term capital gain on winding down
--- @dni
# Final-year gains __@ti2 enter DNI__
stack max=80000 Normal year: capital gains stay in corpus
- @n1 gray 20000 $20,000 ;; __@n1b In DNI__
- @n2 (hatch) 60000 $60,000 ;; __@n2b=yellow Taxed to the trust__
stack max=80000 Final year: gains are actually distributed
- @d1 green 20000 $20,000 ;; Taxable interest
- @d2 green 60000 $60,000 ;; __@d2b* Capital gain in DNI__
text @d3 Distributable net income (DNI) jumps to __@d3b $80,000__
--- @dist
# Where all __@ti3 $500,000__ lands on Schedule K-1
table Final-year split (DNI = $80,000) | Tessa | Leo | Trust
- @t1 Taxable interest | ((@tv1 $10,000)) | $10,000 | $0
- @t2 Long-term capital gain | ((@tv2 30,000)) | 30,000 | 0
- @t3 Tax-free corpus | ((@tv3=black 210,000)) | 210,000 | 0
- (total) @t4 __@t4b=arrow Total received / taxed__ | $250,000 | $250,000 | ((@tv4 $0))
--- @three
# Three ways capital gains __@ti4 enter DNI__
[left 38]
image safe 1:1 w=440
[right]
list numbers
- @w1 Instrument allocates capital gains to __@w1b income__
- @w2 Trustee uses discretion to __@w2b actually distribute__ them
- @w3 The trust __@w3b* terminates__ and distributes all assets
```

Jump ahead four years to December 2030. [fn] The Pine Family Trust finishes its purpose and terminates, so [ti1] everything leaves the trust at once. [f1] First Polar Bank distributes all [f1b] $500,000 of remaining property equally to the two remaindermen, Tessa and Leo. [f2] In its final year, the trust earned [f2b] $20,000 of taxable interest [f3] and realized a [f3b] $60,000 long-term capital gain selling investments to close out. [dni] Normally, capital gains allocated to corpus stay out of distributable net income, [n1] leaving [n1b] DNI at just $20,000 [n2] while the $60,000 gain is [n2b] taxed to the trust at compressed rates. Not in the final year. Because everything is distributed, final-year gains [ti2] enter DNI. [d1] Take the $20,000 of interest, [d2] add the [d2b] $60,000 capital gain, [d3] and DNI jumps to [d3b] $80,000. [dist] Now trace where all [ti3] $500,000 lands on Schedule K-1. Splitting DNI 50-50, Tessa and Leo each report [t1] [tv1] $10,000 of taxable interest [t2] and [tv2] $30,000 of long-term capital gain, keeping its lower rate. [t3] The remaining [tv3] $210,000 each is tax-free corpus. [t4] [t4b] And the trust deducts all $80,000, leaving [tv4] zero taxable income. [three] Keep all three triggers for gains to [ti4] enter DNI together: [w1] the instrument allocates gains to [w1b] income, [w2] the trustee uses discretion to [w2b] distribute them, [w3] or the trust [w3b] terminates.

## Passing out losses and excess fees (carryovers)

```screen
# What if the last year ends with __@ti1 losses and fees__?
[left 38]
image locked-files 1:1 w=440
[right]
big @lo Tax benefits do not die with the trust
list plain
- @l1 Unused __@l1b* capital loss__ and __@l1c* NOL__ carryovers pass out
- @l2 Final-year __@l2b* excess deductions__ pass out too
- @l3 They go to the __@l3b remaindermen__ receiving corpus
--- @nums
# Pine Family Trust's __@ti2 alternate final year__
table Final-year tax items | Amount | Passes out?
- @m1 Unused long-term capital loss carryover | ((@mv1 $24,000)) | @mr1 __@mr1b* Yes__
- @m2 Final-year gross income | $10,000 |
- @m3 Deductible trustee closing fees | ((@mv3 22,000)) |
- (total) @m4 __@m4b=arrow Excess deductions__ | ((@mv4 $12,000)) | @mr4 __@mr4b* Yes__
- @m5 Trust exemption | ((@mv5=black $100)) | @mr5 __@mr5b=yellow* No__
--- @two
# Carryovers and excess fees have __@ti3 different clocks__
buckets h=180
- @k1 ![hourglass] __@k1b Capital loss and NOL carryovers__
  - @k2 Keep their __@k2b character__
  - @k3 Use this year and __@k3b* carry forward__
- @k4 ![weigh-dates] __@k4b Excess deductions__
  - @k5 Trustee fees are deducted __@k5b for AGI__
  - @k6 Use __@k6b=yellow* this year only__, no carryforward
--- @split
strip done 4 @sp3 $18,000 each
# Divided by __@ti4 corpus share__ (50% each)
[left 38]
image stake 1:1 w=440
[right]
table Tessa's 50% share | Amount
- @sp1 Long-term capital loss (carries forward) | ((@sv1 $12,000))
- @sp2 Excess trustee fees (__@sv2b=yellow 2030 only__) | ((@sv2 6,000))
- (total) @sp3 __@sp3b=arrow Total to Tessa__ | ((@sv3 $18,000))
small @sp4 Leo receives $18,000 too; neither gets $50 of the exemption
--- @ex
# Two items that __@ti5=yellow never__ create excess deductions
[left 38]
image receipts 1:1 w=440
[right]
list plain
- @x1 The trust's __@x1b=yellow* $100 or $300 exemption__ never passes out
- @x2 The trust's __@x2b=yellow* charitable deduction__ never counts toward excess
- @x3 A terminating __@x3b estate__ follows the exact same rules
```

Now flip the ending: what if the last year ends with [ti1] losses and heavy closing fees instead of a gain? [lo] Tax benefits the trust can no longer use do not die with it. [l1] Any unused [l1b] capital loss carryover or [l1c] NOL carryover passes out, [l2] along with final-year [l2b] excess deductions when closing deductions exceed gross income, [l3] going straight to the [l3b] remaindermen who receive the corpus. [nums] Check this [ti2] alternate final year. [m1] The trust still carries a [mv1] $24,000 long-term capital loss carryover from prior years. [mr1] [mr1b] That passes out. [m2] Its final-year gross income is $10,000, [m3] while deductible trustee and closing fees reach [mv3] $22,000. [m4] [m4b] That leaves [mv4] $12,000 of excess deductions. [mr4] [mr4b] That passes out too. [m5] What about the trust's [mv5] $100 exemption? [mr5] [mr5b] Leave it out. [two] Watch their [ti3] different clocks. [k1] [k1b] Capital loss and NOL carryovers [k2] keep their [k2b] character, [k3] so beneficiaries offset capital gains plus up to $3,000 of ordinary income now and [k3b] carry the rest forward. [k4] [k4b] Excess deductions are stricter: [k5] fees incurred only because property sat in trust are deducted [k5b] for AGI, [k6] but excess deductions work [k6b] in the termination year only, with no carryforward. [split] Everything splits by [ti4] corpus share. Tessa's half is [sp1] [sv1] $12,000 of long-term capital loss carryover [sp2] plus [sv2] $6,000 of excess fees for [sv2b] 2030 only. [sp3] [sp3b] That's [sv3] $18,000 to Tessa, [sp4] and $18,000 to Leo, never $18,050. [ex] Remember the two items that [ti5] never count toward excess deductions: [x1] the trust's [x1b] exemption [x2] and its [x2b] charitable deduction. [x3] And a terminating [x3b] estate follows these exact same rules.

## The whole lifecycle on one screen (recap)

```screen
# Grantor trusts, living trusts, and the last year
recap
- @r1 :key-round: Grantor strings | @r1b Revoke, control, swap, >5% reversion, spouse: __@z1* Form 1040__
- @r2 :ban: No distribution deduction | @r2b Payouts do __@z2=yellow* not cut__ the grantor's tax
- @r3 :scroll-text: Revocable at death | @r3b Irrevocable, in estate, __@z3* basis step-up__
- @r4 :calendar: Section 645 election | @r4b Form 8855: __@z4* fiscal year__ and $600 exemption
- @r5 :trending-up: Final-year gains | @r5b Distributed out, so they __@z5* enter DNI__ on K-1
- @r6 :arrow-right-left: Carryovers and excess | @r6b Split by corpus; __@z6* carryovers carry forward__, excess 1 year
```

Here is the lifecycle on one screen. [r1] Keep any of the five strings, [r1b] and every item lands on [z1] Form 1040. [r2] A grantor trust gets no distribution deduction, [r2b] so payouts [z2] don't cut the grantor's tax. [r3] A revocable living trust avoids probate, [r3b] turns irrevocable at death, stays in the gross estate, and gets a [z3] fair market value basis step-up. [r4] Section 645 [r4b] borrows the estate's [z4] fiscal year and $600 exemption. [r5] In the final year, capital gains [r5b] [z5] enter DNI on Schedule K-1. [r6] And unused carryovers plus excess fees [r6b] split by corpus share, with [z6] carryovers carrying forward, excess deductions final year only, and no exemption passing out.

## Where to go next (outro)

That's grantor trusts, revocable trusts, and a trust's final year. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on trusts. [next] Next up, we move into entity tax planning, comparing a C corporation with a pass-through over one year's profit. [date] See you there.
