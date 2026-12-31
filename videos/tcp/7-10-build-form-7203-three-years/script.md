---
number: 7.10
title: Build Form 7203 // over three years
subtitle: Stock basis, debt basis, and what happens when the loan comes back
bear: calculator
voice: Rob
spoken: shine
strip: Year 1: losses | Year 2: restore | Year 3: repay | Who files
links: S Corporations: the chapter, practice questions, and a simulation
---

## Three parts of Form 7203 (hook)

```screen
# Form 7203 tracks __@ti1 two basis accounts__
[left 38]
image tax-return 1:1 w=460
[right]
big @f0 Form 7203 belongs to // __@f0b* the shareholder__
list plain
- @f1 Part I: __@f1b stock basis__
- @f2 Part II: __@f2b debt basis__, one column per loan
- @f3 Part III: __@f3b loss limits__ and carryforwards
--- @setup
# Start with __@ti2 $60,000 of total basis__
cards h=240
- @st1 ![shares] __@st1b Stock basis__ ;; __@st1c $20,000__ in Grizzly Inc.
- @st2 ![loan] __@st2b Direct written note__ ;; __@st2c $40,000__ lent by Tessa
text @reg Building on __@reg2 REG__, we track __@reg3 Form 7203__ across three years.
--- @arc
# Three consecutive years, __@ti3 three surprises__
cards h=215
- @a1 ![scorp-basis-waterfall] __@a1b 2026: Big losses__ ;; Both accounts // hit zero
- @a2 ![basis-two-way-tanks] __@a2b 2027: Rebound__ ;; Debt refills // before stock
- @a3 ![scale] __@a3b 2028: Repayment__ ;; Getting paid back // triggers tax
```

Form 1120-S and Schedule K-1 report an S corporation's items, [f0] yet neither one tracks your basis. That job belongs to [f0b] the shareholder on Form 7203, which tracks [ti1] two basis accounts across three parts. [f1] {Part I|Part one} tracks [f1b] stock basis. [f2] {Part II|Part two} tracks [f2b] debt basis, one column per shareholder loan. [f3] And {Part III|Part three} splits [f3b] your losses between allowed and suspended amounts. [setup] [reg] Building on [reg2] REG, we will build [reg3] Form 7203 across three consecutive years, starting with [ti2] $60,000 of basis for Tessa, sole owner of Grizzly Inc. [st1] She begins 2026 with [st1c] $20,000 of [st1b] stock basis, [st2] plus a [st2c] $40,000 [st2b] direct written note from the company. [arc] Watch [ti3] three surprises unfold. [a1] In [a1b] 2026, big losses drain both accounts to zero. [a2] In [a2b] 2027, profits refill debt basis first, before stock basis moves. [a3] In [a3b] 2028, repaying half her loan triggers tax on her own principal. [title] In this video, we will lock in [order] stock basis order, [debt] separate direct loans from guarantees, build Form 7203 through [year1] 2026, [year2] 2027, and [repay] 2028, compare [note] a written note with an open account, and check [attach] who must attach the form.

## The strict ordering rules (order)

```screen
strip 1
# Stock basis moves __@ti1* in strict order__
[left 40]
image scorp-basis-waterfall 1:1 w=480
[right]
list numbers
- @o1 Contributions and __@o1b all income__ ;; Increases first
- @o2 __@o2b* Nondividend distributions__ ;; Tax-free up to stock basis
- @o3 __@o3b Nondeductible expenses__ ;; Penalties and disallowed meals
- @o4 __@o4b* Losses and deductions__ ;; Last, never below zero
--- @why
# Why __@ti2 distributions come before losses__
stack max=34000 The law's order: cash first
- @w1 gray 10000 $10,000 ;; __@w1b Cash, tax-free__
- @w2 dark 4000 $4,000 ;; Fines
- @w3 green 10000 __@w3b $10,000__ ;; Left for losses
- (mark) @w0 24000 Stock basis
stack max=34000 The wrong order: losses first
- @w4 gray 24000 $24,000 ;; Losses take all stock basis
- @w5 (hatch) 10000 __@w5b=yellow* $10,000 gain__ ;; Cash taxed
- (mark) @w4 24000 Stock basis
--- @trap
# Debt basis __@ti3=yellow* never shields cash__
[left 38]
image cash 1:1 w=460
[right]
big @t1 What if Grizzly Inc. distributed // __@t1b $30,000__ instead?
list plain
- @t2 Stock basis before cash: __@t2b $24,000__
- @t3 Excess over stock basis: __@t3b=yellow* $6,000 capital gain__
- @t4 Her $40,000 note __@t4b=yellow cannot absorb distributions__
```

Stock basis can never go below zero, so {Part I|Part one} runs [ti1] in strict order. [o1] Step one adds contributions and [o1b] all income: ordinary income, separately stated gains, and tax-exempt interest. [o2] Step two subtracts [o2b] nondividend distributions; Grizzly has always been an S corporation, so it has no old C corporation earnings. [o3] Step three subtracts [o3b] nondeductible expenses, like penalties or the disallowed half of meals. [o4] Step four subtracts [o4b] losses and deductions last. [why] See why [ti2] distributions come before losses. [w0] After income, Tessa has $24,000 of stock basis. [w1] Taking her $10,000 cash distribution first makes it [w1b] tax-free. [w2] Next, $4,000 of nondeductible expenses come off, [w3] leaving [w3b] $10,000 for losses. [w4] Put losses first by mistake, and they eat all $24,000, [w5] turning her $10,000 distribution into [w5b] a capital gain. [trap] Watch one cash trap: [ti3] debt basis never shields cash. [t1] If Grizzly distributed [t1b] $30,000 [t2] against only [t2b] $24,000 of stock basis, [t3] Tessa would recognize [t3b] a $6,000 capital gain, [t4] even with a $40,000 note in {Part II|Part two}. [t4b] Distributions reduce stock basis only.

## Direct loans versus bank guarantees (debt)

```screen
# Only a __@ti1* direct loan__ creates debt basis
svg h=430
<g data-at="d1"><picture name="bank" x="150" y="210" width="210" height="190" /><text x="150" y="262" text-anchor="middle" font-weight="500">Bank</text></g>
<g data-at="d1"><picture name="office" x="790" y="210" width="210" height="190" /><text x="790" y="262" text-anchor="middle" font-weight="500">Grizzly Inc.</text></g>
<g data-at="d3"><picture name="loan" x="1430" y="210" width="210" height="190" /><text x="1430" y="262" text-anchor="middle" font-weight="500">Tessa's note</text></g>
<road y="120" from="275" to="665" data-at="d2" />
<g data-at="d2+0.3"><text class="ax" x="470" y="92" text-anchor="middle">$50,000 guaranteed loan</text></g>
<g data-at="d2b"><text x="470" y="346" text-anchor="middle" hl="d2c=yellow*">$0 debt basis</text></g>
<road y="120" from="1305" to="915" data-at="d4" class="green" />
<g data-at="d4+0.3"><text class="ax" x="1110" y="92" text-anchor="middle">$40,000 direct loan</text></g>
<g data-at="d4b"><text x="1110" y="346" text-anchor="middle" font-weight="500" hl="d4c*">$40,000 debt basis</text></g>
--- @pay
# Two ways Tessa actually gets __@ti2 debt basis__
buckets h=200
- @p1 ![loan] Direct shareholder debt
  - @p1a Grizzly Inc. owes __@p1b* Tessa personally__
  - @p1c Includes a __@p1d back-to-back loan__ // she borrows and re-lends
- @p2 ![keys] Paying on a guarantee
  - @p2a Signing alone adds __@p2b=yellow nothing__
  - @p2c Basis arises only __@p2d* when she pays the bank__
--- @ready
# Tessa's starting __@ti3 Form 7203__
[left 38]
image ledger 1:1 w=450
[right]
table January 1, 2026 | Basis
- @r1 Part I: Stock basis | ((@r1b $20,000))
- @r2 Part II: Written note | ((@r2b 40,000))
- @r3 Guaranteed bank loan | __@r3b=yellow $0__
- (total) @r4 Total loss basis | ((@r4b $60,000))
```

Now test {Part II|Part two}, where exams love planting a guaranteed bank loan. [d1] Grizzly borrows [d2] $50,000 from a bank, and Tessa signs a personal guarantee. [d2b] That adds [d2c] zero debt basis. Unlike a partnership, corporate debt never gives an S shareholder basis. [d3] Only [ti1] a direct shareholder loan counts. [d4] Tessa lent Grizzly $40,000 directly on a signed promissory note, [d4b] creating [d4c] $40,000 of debt basis. [pay] Ask one question for [ti2] any loan: who does Grizzly owe? [p1] If Grizzly owes [p1a] [p1b] Tessa personally, it counts, [p1c] including [p1d] a back-to-back loan where she borrows from a bank and lends the cash to Grizzly herself. [p2] On a guarantee, [p2a] signing adds [p2b] nothing; [p2c] basis appears only [p2d] when and to the extent she actually pays the bank. [ready] So on January 1, 2026, Tessa's [ti3] Form 7203 starts with [r1] [r1b] $20,000 of stock basis, [r2] [r2b] $40,000 on her note, [r3] [r3b] zero for the guarantee, [r4] and [r4b] $60,000 of total basis for losses.

## Year 1: losses wipe both to zero (year1)

```screen
# 2026 Part I: __@ti1 stock basis hits zero__
table tight Form 7203, Part I (2026) | Amount
- @y1 Beginning stock basis | $20,000
- @y2 Plus: __@y2b tax-exempt interest__ | 4,000
- @y3 Less: cash distribution | ((@y3b (10,000)))
- @y4 Less: __@y4b nondeductible expenses__ | (4,000)
- @y5 Less: losses absorbed by stock | ((@y5b (10,000)))
- (total) @y6 Ending stock basis | ((@y6b=black $0))
--- @p2
strip done 1 @p2done $0 / $0
# 2026 Part II: __@ti2 losses empty the note__
bridge h=410 min=0 $
- @b1 (start) Debt basis, Jan 1 | ((@b1b=black 40000))
- @b2 Remaining losses absorbed | ((@b2b -40000))
- @b3 (total) Debt basis, Dec 31 | ((@p2done=black 0))
text @still Grizzly Inc. __@stillb* still owes Tessa $40,000__ on the note
--- @p3
# 2026 Part III: __@ti3* pro rata__ loss split
table Form 7203, Part III (2026) | Total | __@p3r Allowed (2/3)__ | Suspended
- @l1 Ordinary business loss | $60,000 | ((@l1b $40,000)) | __@l1c $20,000__
- @l2 Long-term capital loss | 15,000 | ((@l2b 10,000)) | __@l2c 5,000__
- (total) @l3 Total losses | $75,000 | ((@l3b $50,000)) | ((@l3c=black $25,000))
--- @hurd
# Form 7203 clears only __@ti4 Hurdle 1__
[left 40]
image loss-four-hurdles 1:1 w=480
[right]
list numbers
- @h1 __@h1b* Basis limit__ (Form 7203)
- @h2 __@h2b At-risk__ limit
- @h3 __@h3b Passive activity__ limit
- @h4 __@h4b Excess business loss__ limit
text @susp Suspended losses carry forward __@suspb indefinitely__, // but __@suspc=yellow* vanish if she sells all stock__
```

Run 2026 line by line. Grizzly reports $4,000 of tax-exempt interest, a $10,000 cash distribution, $4,000 of nondeductible expenses, a $60,000 ordinary loss, and a $15,000 long-term capital loss. [y1] {Part I|Part one} starts at $20,000. [y2] Add [y2b] $4,000 of tax-exempt interest, lifting basis to $24,000. [y3] Subtract the [y3b] $10,000 cash distribution tax-free, leaving $14,000. [y4] Subtract [y4b] $4,000 of nondeductible expenses, leaving $10,000 for losses. [y5] The $75,000 of losses absorb [y5b] all $10,000, [y6] so [ti1] stock basis ends at [y6b] zero. [p2] The leftover $65,000 of losses hit {Part II|Part two}. [b1] Her note starts at [b1b] $40,000. [b2] Losses use [b2b] all $40,000, [b3] dropping ending debt basis to [p2done] zero. [ti2] Both accounts are empty, [still] yet Grizzly [stillb] still owes Tessa $40,000. [p3] Next, {Part III|Part three} allocates $50,000 of basis across $75,000 of losses, [p3r] two-thirds of each item [ti3] pro rata. [l1] Ordinary loss: [l1b] $40,000 allowed, [l1c] $20,000 suspended. [l2] Capital loss: [l2b] $10,000 allowed, [l2c] $5,000 suspended. [l3] Total: [l3b] $50,000 allowed and [l3c] $25,000 suspended. [hurd] Form 7203 clears only [ti4] Hurdle 1. [h1] After [h1b] basis, losses still face [h2] [h2b] at-risk, [h3] [h3b] passive activity, [h4] and [h4b] excess business loss limits. [susp] Suspended losses carry forward [suspb] indefinitely with their character intact, [suspc] unless Tessa sells all her stock to an outsider, which erases them.

## Year 2: debt basis refills first (year2)

```screen
strip 2
# 2027 rebounds: __@ti1* debt refills first__
[left 40]
image basis-two-way-tanks 1:1 w=480
[right]
big @u0 Going down versus going back up
list plain
- @u1 Losses drain __@u1b stock first__, then debt
- @u2 A net increase refills __@u2b* debt basis first__
- @u3 Stock basis grows only __@u3b after debt hits face__
--- @net2
# First, compute the 2027 __@ti2* net increase__
bridge h=410 min=0 $
- @n1 (start) Ordinary income | ((@n1b 65000))
- @n2 Cash distribution | ((@n2b=black -10000))
- @n3 __@n3c Carried-in 2026 losses__ | ((@n3b=black -25000))
- @n4 (total) Net increase | ((@n4b 30000))
text @trap2 Carried-forward losses __@trap2b=yellow* reduce the net increase__
--- @split2
strip done 2 @y2done Debt $30k
# 2027 Form 7203: __@ti3 debt gets all $30,000__
table Form 7203 (2027) | Part I: Stock | Part II: Debt
- @s1 Beginning basis | $0 | $0
- @s2 Income ($65,000 split) | __@s2a $35,000__ | ((@s2b $30,000))
- @s3 Less: cash distribution | (10,000) |
- @s4 Less: 2026 losses freed | __@s4a (25,000)__ |
- (total) @s5 Ending basis | ((@s5a=black $0)) | ((@y2done $30,000))
--- @over2
# What if Grizzly Inc. earned __@ti4 $80,000__?
[left 38]
image keys 1:1 w=450
[right]
eq @e1 $80,000 - $35,000 | @e2 = __@e2b* $45,000__
list plain
- @ov1 Debt basis restores up to its __@ov1b* $40,000 cap__
- @ov2 Leftover __@ov2b $5,000__ spills into stock basis
- @ov3 Debt basis can __@ov3b=yellow never exceed loan face__
```

In 2027, Grizzly earns $65,000 of ordinary income and distributes $10,000 cash. [u0] Watch the two tanks. [u1] Losses drained [u1b] stock first, then debt. [u2] Coming back up, a net increase refills [ti1] [u2b] debt basis first, [u3] and stock grows only [u3b] after the note reaches its $40,000 face. [net2] Compute [ti2] the net increase: income minus all decreases. [n1] Start with [n1b] $65,000 of income. [n2] Subtract the [n2b] $10,000 distribution. [n3] Subtract [n3c] [n3b] $25,000 of carried-in 2026 losses, treated as 2027 losses. [trap2] Skipping carryforwards [trap2b] overstates restoration. [n4] The net increase is [n4b] $30,000. [split2] Now fill both columns. [s1] Both begin at zero. [s2] The [s2b] $30,000 net increase restores {Part II|Part two} debt basis, [ti3] while the other [s2a] $35,000 of income enters {Part I|Part one}. [s3] The $10,000 distribution comes out tax-free, [s4] and the remaining $25,000 frees [s4a] all $25,000 of carried-in losses. [s5] Stock ends at [s5a] zero; debt ends at [y2done] $30,000, or 75% of the note. [over2] What if Grizzly earned [ti4] $80,000? [e1] Minus $35,000 [e2] gives a [e2b] $45,000 net increase. [ov1] Debt caps at [ov1b] $40,000, [ov2] and [ov2b] $5,000 spills into stock basis. [ov3] Debt basis [ov3b] never exceeds loan face.

## Year 3: partial loan repayment gain (repay)

```screen
strip 3
# 2028: Grizzly Inc. repays __@ti1 half the note__
[left 38]
image scale 1:1 w=460
[right]
big @r0 Start of 2028: $30,000 basis on // a $40,000 note
list plain
- @r1 2028 operations: __@r1b break-even__ ($0 income)
- @r2 Principal repaid: __@r2b $20,000__
- @r3 Trap: you __@r3b=yellow* cannot take basis first__
--- @bar3
strip done 3 @y3done $5k gain
# Each dollar repaid is __@ti2 75% basis, 25% gain__
stack max=40000 Tessa's note before repayment: $40,000
- @k1 gray 30000 __@k1b $30,000__ ;; Debt basis (75%)
- @k2 (hatch) 10000 __@k2b $10,000__ ;; Reduced by losses (25%)
stack max=40000 Partial repayment: $20,000
- @k3 gray 15000 __@k3b $15,000__ ;; Tax-free recovery (75%)
- @k4 green 5000 __@y3done* $5,000__ ;; Recognized gain (25%)
text @rem Remaining note: $20,000 face, __@remb $15,000 debt basis__ (still 75%)
--- @time3
# What if Grizzly Inc. earned __@ti3 $6,000__ in 2028?
[left 38]
image calendar 1:1 w=460
[right]
big @m1 Year's net increase restores debt // __@m1b* immediately before__ repayment
list plain
- @m2 Even if repaid in __@m2b March__ and earned later
- @m3 Debt basis rises: $30,000 to __@m3b $36,000__ (90%)
- @m4 Gain on $20,000 drops from $5,000 // to __@m4b* $2,000__
--- @three
# Tessa's __@ti4 Form 7203__ across three years
columns h=370 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @c1 Jan 1, 2026 | 20000 | 40000
- @c2 End 2026 | ((@c2b=black 0)) | ((@c2c=black 0))
- @c3 End 2027 | 0 | ((@c3b 30000))
- @c4 End 2028 | 0 | ((@c4b 15000))
```

In 2028, [r0] Tessa starts with zero stock basis and $30,000 of basis on her $40,000 note. [r1] Grizzly [r1b] breaks even with no distributions [r2] and repays [ti1] [r2b] $20,000 of principal. [r3] Even though $20,000 is below her $30,000 basis, [r3b] you cannot recover basis first. [bar3] Each dollar repaid splits proportionately. [k1] Her [k1b] $30,000 basis is 75% of $40,000; [k2] the [k2b] $10,000 reduction is 25%. [k3] So [ti2] 75% of the $20,000 repayment, [k3b] $15,000, is tax-free basis recovery. [k4] The other 25%, [y3done] $5,000, is taxable gain. [rem] On the $20,000 still owed, [remb] $15,000 of basis remains, still 75%. [time3] Now suppose Grizzly earned [ti3] $6,000 in 2028 with no distributions. [m1] That net increase restores debt basis [m1b] immediately before repayment, [m2] even if Grizzly paid in [m2b] March and earned profit in December. [m3] Debt basis climbs to [m3b] $36,000, or 90% of the note, [m4] cutting gain on the $20,000 repayment to 10%, just [m4b] $2,000. [three] Look at [ti4] all three years together. [c1] Start at $20,000 stock and $40,000 debt. [c2] 2026 takes both to [c2b] zero and [c2c] zero. [c3] 2027 restores debt first to [c3b] $30,000. [c4] And the 2028 repayment leaves [c4b] $15,000 on the remaining balance.

## Written note versus open account (note)

```screen
# The paperwork decides __@ti1* what kind of gain__
buckets h=210
- @n1 ![contract] Formal written note
  - @n1a Each repayment __@n1b counts on its own__
  - @n1c Gain is __@n1d* capital gain__
- @n2 ![ledger] Open-account advance
  - @n2a No note, just a book entry
  - @n2b Gain is __@n2c=yellow* ordinary income__
--- @cap25
# The __@ti2 $25,000 limit__ on open accounts
[left 38]
image bills 1:1 w=450
[right]
big @q1 Advances and repayments __@q1b net at year-end__ // up to $25,000
list plain
- @q2 Year-end balance $25,000 or less: // treated as __@q2b one combined debt__
- @q3 Over $25,000 at year-end: // __@q3b=yellow* netting stops__ next year
- @q4 Even above $25,000, the gain stays // __@q4b=yellow ordinary income__
--- @whyopen
# Same $5,000 gain, __@ti3 two different rates__
table On Tessa's $20,000 repayment | Written note | Open account
- @cmp1 Tax-free recovery (75%) | $15,000 | $15,000
- @cmp2 Gain recognized (25%) | $5,000 | $5,000
- @cmp3 Character | __@cmp3a* Capital gain__ | __@cmp3b=yellow* Ordinary income__
```

Tessa's 2028 gain is $5,000, and the paperwork decides [ti1] what kind of gain it is. [n1] Because she lent under a formal written note, [n1a] each repayment [n1b] stands alone, [n1c] and the $5,000 is [n1d] capital gain. [n2] With [n2a] no written instrument, an open-account advance is not a sale or exchange, [n2b] so the $5,000 is [n2c] ordinary income. [cap25] Open-account debt also has a [ti2] $25,000 year-end limit. [q1] While the shareholder's total open-account balance at year-end stays [q2] $25,000 or less, advances and repayments [q1b] net together at year-end as [q2b] one combined debt. [q3] Exceed $25,000 at year-end, and starting next year [q3b] netting stops so each repayment counts by itself, [q4] yet the gain stays [q4b] ordinary income. [whyopen] Compare both columns: [cmp1] $15,000 recovery and [cmp2] $5,000 gain either way, [cmp3] yet only a written note earns [ti3] [cmp3a] capital gain rates instead of [cmp3b] ordinary rates.

## Who must attach Form 7203 (attach)

```screen
strip 4
# Four triggers require __@ti1 Form 7203__
[left 38]
image marked-return 1:1 w=460
[right]
list numbers
- @f1 Claims a __@f1b* loss deduction__ ;; Current or carried forward
- @f2 Receives a __@f2b* nondividend distribution__
- @f3 __@f3b* Disposes__ of any stock ;; Gain or loss
- @f4 Receives a __@f4b* loan repayment__
--- @which
strip done 4 @attdone 4 triggers
# Tessa attaches Form 7203 in __@ti2 all three years__
table Trigger on Tessa's return | 2026 | 2027 | 2028
- @w1 Loss claimed | __@w1a Yes__ | __@w1b Yes (carryover)__ | No
- @w2 Nondividend distribution | __@w2a Yes__ | __@w2b Yes__ | No
- @w3 Loan repayment | No | No | __@w3c Yes__
- (total) @w4 Attach Form 7203? | __@w4a Yes__ | __@w4b Yes__ | __@attdone* Yes__
--- @quiet
# Quiet years still need __@ti3 tracking__
[left 38]
image checklist 1:1 w=460
[right]
big @qt1 No trigger? __@qt1b No form attached__
list plain
- @qt2 Income only, or __@qt2b a bank guarantee__, // does not trigger filing
- @qt3 Still update basis __@qt3b* every single year__
- @qt4 Every future Form 7203 starts from // __@qt4b last year's ending balance__
```

When must Tessa attach [ti1] Form 7203 to her return? Four triggers require it. [f1] Claiming [f1b] a loss deduction, current or carried forward. [f2] Receiving [f2b] a nondividend distribution. [f3] [f3b] Disposing of any stock, gain or loss. [f4] Or receiving [f4b] a loan repayment. [which] Check Tessa across [ti2] all three years. [w1] In 2026 she claims a loss [w1a] and [w2] takes a distribution [w2a], so [w4] [w4a] she attaches it. In 2027 she deducts [w1b] carried-forward losses and takes [w2b] cash, so [w4b] she files again. In 2028 [w3] [w3c] the loan repayment triggers filing [attdone] a third time. [quiet] In a quiet year with only income or [qt2] [qt2b] a bank guarantee, [qt1] [qt1b] no Form 7203 is attached. [qt3] Still [ti3] [qt3b] update your basis every year, [qt4] because the next form begins from [qt4b] last year's ending balance.

## The whole thing on one screen (recap)

```screen
# Form 7203 over three years, in order
recap
- @r1 :layers: Stock basis order | @r1b __@z1* Income__, distributions, nondeductible, losses
- @r2 :landmark: Debt basis | @r2b __@z2* Direct loans__ or actual guarantee payments only
- @r3 :percent: Excess losses | @r3b Allowed __@z3* pro rata__; rest carries forward
- @r4 :arrow-up-down: Restoration | @r4b Net increase refills __@z4* debt basis first__
- @r5 :scale: Loan repayment | @r5b __@z5* Written note__ is capital; open account is ordinary
- @r6 :file-check: When to attach | @r6b Loss, distribution, stock sale, or __@z6 loan repayment__
```

Here it is on one screen. [r1] Adjust stock basis in order: [r1b] [z1] income, distributions, nondeductible items, then losses. [r2] Build debt basis only from [r2b] [z2] direct loans or actual guarantee payments. [r3] Prorate excess losses [r3b] [z3] across every loss item and carry the rest forward. [r4] A later net increase refills [r4b] [z4] debt basis first. [r5] Repaying a reduced-basis loan triggers proportionate gain: capital on [r5b] [z5] a note, ordinary on open account. [r6] And attach Form 7203 for a loss, distribution, stock sale, or [r6b] [z6] loan repayment.

## Where to go next (outro)

That is Form 7203 across three years. [links] The full S Corporations chapter, practice questions, and a simulation are free on cpabear.com. [next] In the next video, we turn to partnerships and see how contributing property and debt sets both inside and outside basis. [date] See you there.
