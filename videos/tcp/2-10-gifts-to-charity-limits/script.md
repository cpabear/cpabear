---
number: 2.10
title: Gifts to charity: limits, // foundations, and bargain sales
subtitle: What counts, how much fits, and who receives it
bear: scale
voice: Rob
spoken: shine
strip: What counts | AGI limits | Foundations | Bargain sales
links: Health Accounts, Deductions, and Estimated Tax: the chapter, practice questions, and a simulation
---

## Four rules behind one deduction (hook)

```screen
# A charitable gift faces __@ti1 four rules__
[left 42]
image charitable-floor-lanes 3:2 w=540
[right]
big @sec Section 170 deduction
list plain
- @r1 __@r1+0.2 What you give__: // value or basis
- @r2 __@r2+0.2 How much fits__: // AGI limits and the __@r2b OBBBA__ floor
- @r3 __@r3+0.2 Who receives it__: // public charity or foundation
- @r4 __@r4+0.2 What comes back__: // bargain sales and debt
--- @nora
# Follow __@ti2 one donor__ through all four
[left 38]
image library-gift 1:1 w=480
[right]
big @nm Nora, single, in 2026
list plain
- @agi Adjusted gross income: __@ag2 $200,000__
- @itm She __@itm+0.3 itemizes__ her deductions
- @gft Same generosity, // __@gft2* very different tax results__
```

Giving to charity under [sec] Section 170 does not always let you deduct the sticker price of what you hand over. [ti1] Four rules decide how much lowers your tax. [r1] First, the kind of property you give decides whether you start with fair market value or tax basis. [r2] Second, percentage-of-AGI ceilings and the new [r2b] {OBBBA|O B B B A} floor limit what fits this year. [r3] Third, a public charity and a private family foundation follow different rules. [r4] Fourth, getting cash or mortgage relief back turns a gift into a bargain sale. [nora] Let's follow [ti2] one donor through all four. [nm] Nora is single in 2026, [agi] with [ag2] $200,000 of adjusted gross income, [itm] and she itemizes. [gft] Watch how the same generosity produces [gft2] very different deductions. [title] In this video, we'll work through [value] value versus basis, [limits] the four percentage ceilings, [obbba] the new 0.5% floor and top-bracket cap, [foundation] private foundations, and [bargain] bargain sales.

## What counts: value or basis (value)

```screen
strip 1
# __@ti1 Three questions__ decide value or basis
stairs
- @q1 Held more // than __@q1b one year__? | @q1c No > Basis
- @q2 Worth more // than __@q2b your basis__? | @q2c No > Fair market value
- @q3 Stock, land, or // __@q3b related use__? | @q3c No > Basis
- @fn (end) Deduct fair // __@fn+0.2 market value__
--- @gifts
# Nora's three appreciated gifts to __@ti2 public charities__
table Asset given | Held | Basis | Value | Starts at
- @g1 Kodiak Corp. stock | 4 years | $12,000 | $40,000 | ((@d1 $40,000))
- @g2 Grizzly Inc. stock | __@h8=yellow 8 months__ | 10,000 | 16,000 | ((@d2 $10,000))
- @g3 Painting, to a hospital | 5 years | 8,000 | 22,000 | ((@d3 $8,000))
text @app Property worth over __@ap5* $5,000__ generally needs __@apq a qualified appraisal__
--- @traps
strip done 1 @sell FMV or basis
# Two mistakes that __@ti3 waste tax savings__
cards h=240
- @art ![painter] __@art+0.2 Unrelated use__ ;; Hospital auctions the painting: // __@art2=yellow* basis only ($8,000)__
- @los ![share-drop] __@los+0.2 Loss property__ ;; Polar Inc. stock ($25,000 basis, // worth $15,000): __@los2=yellow* loss gone__
text @sell Better move: __@sell2* sell the loser__, deduct the loss, and give the cash
```

Start with what you give to a public charity. [ti1] Three questions decide fair market value or basis. [q1] First, did you hold the property for more than [q1b] one year? [q1c] If not, it is ordinary income property, just like inventory, and your deduction stops at basis; watch restricted stock units too, because their holding period starts when shares are delivered, not when granted. [q2] Second, is it worth more than [q2b] your basis? [q2c] If it dropped in value, you stop at fair market value. [q3] Third, is it stock, land, or tangible personal property the charity puts to [q3b] a related exempt use? [q3c] If not, back to basis. [fn] Three yeses, and you deduct full fair market value while the built-in gain escapes capital gains tax forever. [gifts] Test Nora's three appreciated gifts to [ti2] public charities. [g1] Her Kodiak shares were held four years, giving a double tax win: she deducts [d1] $40,000 and never pays capital gains tax on the $28,000 gain. [g2] Her Grizzly shares were held only [h8] eight months, so she gets just her [d2] $10,000 basis; waiting four more months would unlock the extra $6,000. [g3] Her painting goes to a hospital to auction, an unrelated use, stopping at her [d3] $8,000 basis; a museum displaying it would allow all $22,000. [app] Noncash gifts worth over [ap5] $5,000 generally require [apq] a qualified appraisal. [traps] Avoid [ti3] two costly mistakes. [art] Unrelated use cuts tangible personal property back to [art2] basis. [los] And giving Polar stock bought for $25,000 and worth $15,000 deducts $15,000 while [los2] wiping out the $10,000 capital loss forever. [sell] Always [sell2] sell the loser first, claim the loss against other gains, and donate the cash.

## Percentage of AGI limits (limits)

```screen
strip 2
# Four __@ti1 AGI ceilings__, by property and charity
columns h=300 max=65
- @c60 gray Cash, // public | ((@p60=black 60%))
- @c50 gray Ordinary or // basis election | ((@p50=black 50%))
- @c30 gray LTCG public // or cash fdn. | ((@p30=black 30%))
- @c20 green LTCG, // foundation | ((@f20 20%))
text @perm The __@pr6* 60% cash ceiling__ for public charities is permanent under OBBBA
--- @cap
# At $200,000 AGI, the __@ti2 30% ceiling__ is $60,000
stack max=80000 Nora gives $80,000 of long-term Kodiak Corp. stock to a public charity
- @alw green 60000 __@v60 $60,000__ ;; Allowed in 2026 (30% of AGI)
- @cfw (hatch) 20000 __@v20 $20,000__ ;; Carries forward __@yr5* up to 5 years__
text @elc Electing __@el2 basis instead of value__ lifts the ceiling from 30% to __@el5 50%__
--- @carry
# Excess gifts carry forward __@ti3 five years__
[left 38]
image calendar 1:1 w=450
[right]
big @cfh Two rules for excess gifts
list plain
- @cf1 Excess over any AGI ceiling // carries forward __@cf5* up to 5 years__
- @cf2 Carryforwards stay in their // __@cf2b original percentage tier__
- @cf3 Electing __@cf3b basis for 50%__ only helps // when built-in gain is small
--- @nonitm
# Non-itemizers get a __@ti4 new cash deduction__ in 2026
[left 38]
image donation-jar 1:1 w=450
[right]
big @obn Under OBBBA, starting in 2026
list plain
- @ni1 Single filers: up to __@ni1b* $1,000__ // on top of the standard deduction
- @ni2 Joint filers: up to __@ni2b* $2,000__ // for cash gifts to public charities
- @daf Donor-advised funds __@daf2=yellow* do not qualify__ // (though great for bunching itemized gifts)
```

Next come the [ti1] four percentage-of-AGI ceilings. [c60] Cash to a public charity reaches [p60] 60% of AGI, [perm] and [pr6] {OBBBA|O B B B A} made that 60% ceiling permanent. [c50] Ordinary income property, unrelated-use property, or long-term property where you elect basis stops at [p50] 50%. [c30] Long-term capital gain property at fair market value stops at [p30] 30% for a public charity, and cash to a private foundation sits at 30% too. [c20] Long-term property to a private foundation drops to [f20] 20%. [cap] On Nora's $200,000 AGI, say she donates $80,000 of appreciated Kodiak stock to a public charity. Her [ti2] 30% ceiling allows [alw] [v60] $60,000 in 2026. [cfw] The extra [v20] $20,000 carries forward [yr5] up to five years. [elc] Electing [el2] basis lifts the limit to [el5] 50%, or $100,000. [carry] Remember [cfh] two carryforward rules. [cf1] Any excess over a ceiling carries forward [ti3] [cf5] five years before expiring, [cf2] keeping its [cf2b] original percentage tier. [cf3] And electing [cf3b] basis for the 50% cap only pays off when appreciation is small. [nonitm] What if a donor takes the standard deduction? [obn] Starting in 2026 under {OBBBA|O B B B A}, non-itemizers get [ti4] a new cash deduction: [ni1] up to [ni1b] $1,000 single [ni2] or [ni2b] $2,000 jointly for cash to public charities. [daf] Donor-advised funds [daf2] never qualify for that break, even though they work well for bunching itemized gifts.

## The 0.5% floor and the 35% cap (obbba)

```screen
strip done 2 @net $49,000
# Starting in 2026, a __@ti1 0.5% AGI floor__ trims itemized gifts
[left 38]
image tax-return 1:1 w=450
[right]
table Nora, AGI $200,000 | 2026
- @s1 Kodiak Corp. stock (value) | $40,000
- @s2 Grizzly Inc. stock (basis) | 10,000
- @s3 Total gifts under OBBBA | $50,000
- @flr Less __@fl2=yellow* 0.5% of AGI__ | ((@f1 (1,000)))
- @net (total) Deductible gift | ((@d49 $49,000))
--- @cap37
# In the 37% bracket, the __@ti2 2/37 limit__ caps savings at 35%
bridge h=320 $ max=80000
- @b1 (start) Itemized // deductions | 74000
- @b2 Less 2/37 // reduction | ((@cut -4000))
- @b3 (total) green Allowed // deductions | ((@alw7 70000))
eq @chk $70,000 × 37% = $25,900 | @eq2 = __@eq3* 35% of $74,000__
small @ob37 OBBBA (2026 joint): taxable income __@ti8 $800,000__ before rule; 37% bracket starts at __@br7 $768,700__
--- @trap37
# Add deductions back __@ti3 before testing__ the 37% line
[left 38]
image marked-return 1:1 w=460
[right]
big @ex Taxable income before rule: __@t75 $750,200__
list plain
- @add Plus itemized deductions: __@sum $824,200__
- @ovr Over $768,700 bracket start: __@ov5 $55,500__
- @red Reduction: 2/37 of $55,500 = __@c3=yellow* $3,000__
- @aft Applies __@af2 after__ SALT cap and 0.5% floor
```

Starting in 2026, {OBBBA|O B B B A} added two trims on top of the AGI limits. First, [ti1] a 0.5% AGI floor trims every itemized charitable gift. [s1] Take Nora's $40,000 of Kodiak stock [s2] and $10,000 basis for her Grizzly stock. [s3] Together that is $50,000, well within her ceilings. [flr] Subtract [fl2] half of 1% of her $200,000 AGI, or [f1] $1,000. [net] She deducts [d49] $49,000. Always apply the floor to AGI, never to the gift. [cap37] Second, for top-bracket donors, [ob37] {OBBBA|O B B B A} repealed the old Pease rule and created [ti2] the 2/37 limit. It cuts itemized deductions by two thirty-sevenths of the lesser of total itemized deductions, or taxable income plus itemized deductions above the 37% bracket start, [br7] $768,700 jointly in 2026. [ti8] Say a couple has $800,000 of taxable income before this rule [b1] and $74,000 of itemized deductions. Together that is $874,000, over the line by $105,300, so the lesser number is $74,000. [b2] Two thirty-sevenths cuts [cut] $4,000, [b3] leaving [alw7] $70,000. [chk] At 37%, $70,000 saves $25,900, [eq2] which is [eq3] 35% of $74,000. [trap37] Watch the trap: [ti3] add deductions back before testing the 37% line. [ex] Even with taxable income of [t75] $750,200, [add] adding back $74,000 reaches [sum] $824,200. [ovr] That exceeds the start by [ov5] $55,500, [red] cutting [c3] $3,000. [aft] This cap comes [af2] last, after the SALT cap and 0.5% floor.

## Public charity or private foundation (foundation)

```screen
strip 3
# Private foundations face __@ti1 tighter rules__
buckets h=200
- @pub ![hospital] Public charity
  - @p1 Cash: __@p1b 60% of AGI__
  - @p2 LTCG property: __@p2b* full value, 30%__
- @fdn ![foundation-grant] Private nonoperating foundation
  - @f1 Cash: __@f1b 30% of AGI__
  - @f2 LTCG property: __@f2b=yellow* basis only, 20%__
--- @qas
# One big exception: __@ti2 qualified appreciated stock__
cards h=210
- @stk ![shares] __@stk+0.2 Publicly traded stock__ ;; Held over 1 year: __@stk2* full value__ // (within 20% of AGI)
- @lnd ![farmland] __@lnd+0.2 Land, private stock, art__ ;; No exception: __@lnd2=yellow* basis only__ // at a private foundation
text @ten Guardrail: donor and family cannot give private foundations __@ten2* over 10%__ of the stock
--- @match
strip done 3 @win Match the asset
# Give __@ti3 stock to the foundation__, and __@ti4 land to the charity__
[left 32]
image scale 1:1 w=390
[right]
table Each worth $30,000 | Smart | Reversed
- @m1 Polar Inc. stock | $30,000 | $30,000
- @m2 Land ($12k basis) | 30,000 | __@m2b=yellow 12,000__
- @win (total) Before floor | ((@w60 $60,000)) | ((@w42=black $42,000))
text @gap Right match saves __@g18* $18,000 of deduction__
```

Now check who receives the gift. Family foundations are usually private nonoperating foundations, where [ti1] rules are tighter because the family keeps control. [pub] At a public charity, [p1] cash goes up to [p1b] 60% of AGI, [p2] and long-term property deducts at [p2b] full value up to 30%. [fdn] At a private foundation, [f1] cash drops to [f1b] 30% of AGI, [f2] and long-term property drops to a 20% ceiling and deducts [f2b] only at basis. [qas] One big exception drives planning: [ti2] qualified appreciated stock. [stk] Publicly traded stock held over a year still gets [stk2] full fair market value at a private foundation, within the 20% AGI cap. [ten] The guardrail: donor and family combined cannot give private foundations [ten2] more than 10% of the company's stock. [lnd] Land, closely held stock, and art get no exception and stay [lnd2] at basis. [match] That gives Nora a clean win on two $30,000 long-term assets: Polar stock with a $10,000 basis, and land with a $12,000 basis. [m1] Send [ti3] stock to her foundation for $30,000, inside her $40,000 20% cap, [m2] and [ti4] land to a public charity for $30,000. [win] Together that is [w60] $60,000. Swap them, and the land drops to [m2b] $12,000, cutting the total to [w42] $42,000. [gap] Matching assets saves [g18] $18,000 of deductions.

## Bargain sales and basis allocation (bargain)

```screen
strip 4
# Selling to charity __@ti1 at cost__ still triggers gain
[left 38]
image farmland 1:1 w=460
[right]
table Nora's land, held 6 years | Amount
- @b1 What she paid (basis) | $40,000
- @b2 Fair market value | $100,000
- @b3 Price the land trust pays | ((@p40 $40,000))
text @noq Sold at cost, so zero gain? __@noa=yellow* No.__
--- @split
strip done 4 @gain $24,000 gain
# Split the basis __@ti2 in the same ratio__ as the price
stack max=100000 Land worth $100,000
- @sp1 green 40000 __@v40 $40,000 (40%)__ ;; Sale part
- @sp2 gray 60000 __@v60 $60,000 (60%)__ ;; Gift part
stack max=100000 Her $40,000 basis splits the same way
- @sb1 green 16000 __@v16 $16,000__ ;; 40% to sale
- @sb2 gray 24000 __@v24 $24,000__ ;; 60% to gift
eq @eq1 $40,000 price - $16,000 basis | @gain = ((@g24 **$24,000 gain**))
--- @debt
# A charity taking over __@ti3 a mortgage__ is a bargain sale too
[left 38]
image pinned-loan 1:1 w=460
[right]
big @mrt Donate the $100,000 land // with a __@m40 $40,000 mortgage__
list plain
- @rel Debt assumed counts as // __@rel2* amount realized ($40,000)__
- @res Exact same result: __@res2=yellow $24,000 gain__ // and a $60,000 gift
- @lim Gift part still faces the __@lim2 30% AGI limit__ // and the 0.5% floor
```

Finally, what if the charity gives something back? [b1] Nora bought land six years ago for $40,000. [b2] Today it is worth $100,000. She wants a public land trust to preserve it, yet she needs her original cost back, [b3] so she sells it to them for [p40] $40,000. [noq] Selling [ti1] at cost means zero taxable gain, right? [noa] No. [split] Selling property to a charity below fair market value is a bargain sale: part sale and part gift. [sp1] The land trust paid for [v40] $40,000 of the $100,000 value, or 40%. [sp2] Nora donated the other [v60] $60,000, or 60%. You cannot apply your entire basis against the sale price; you must split basis [ti2] in the exact same proportion. [sb1] Multiply her $40,000 basis by 40%, and [v16] $16,000 goes to the sale part. [sb2] The remaining [v24] $24,000 stays with the gift part. [eq1] Subtract $16,000 from $40,000, [gain] and Nora recognizes [g24] $24,000 of long-term capital gain, even though she only recovered her original cost, while deducting the $60,000 gift part. [debt] Watch [ti3] the mortgage trap too. [mrt] If Nora takes zero cash and simply donates the $100,000 land while the charity assumes her [m40] $40,000 mortgage, [rel] debt relief counts as [rel2] amount realized. [res] That creates a bargain sale with the exact same [res2] $24,000 gain and $60,000 gift, [lim] still facing the [lim2] 30% AGI limit and the 0.5% floor.

## The whole picture on one screen (recap)

```screen
strip off
# Charitable deductions, __@ti1 rule by rule__
recap
- @r1 :gem: Appreciated LTCG | @r1b Deduct __@z1* fair market value__ (public)
- @r2 :clock: Short-term / unrelated | @r2b Limited to __@z2=yellow* basis__ (sell losers)
- @r3 :percent: AGI ceilings | @r3b __@z3* 60% cash__, 50%, 30% LTCG, 20% fdn.
- @r4 :scissors: OBBBA trims (2026+) | @r4b __@z4* 0.5% AGI floor__ and __@z4b 2/37 cap__
- @r5 :landmark: Private foundation | @r5b __@z5=yellow* Basis only__, except public stock
- @r6 :split: Bargain sale / debt | @r6b Basis × __@z6* price divided by value__
```

Here are all six takeaways [ti1] on one screen. [r1] For long-term capital gain property given to a public charity, [r1b] deduct [z1] fair market value and skip tax on the gain. [r2] Short-term property and unrelated-use art [r2b] stop at [z2] basis, and sell losers first. [r3] Remember the four AGI ceilings: [r3b] [z3] 60% cash, 50% ordinary, 30% long-term property, and 20% for a private foundation, with a five-year carryforward. [r4] Starting in 2026 under {OBBBA|O B B B A}, apply [r4b] the [z4] 0.5% AGI floor and the [z4b] 2/37 cap after adding deductions back. [r5] Private nonoperating foundations limit property to [r5b] [z5] basis unless it is qualified publicly traded stock. [r6] And in any bargain sale or mortgaged gift, [r6b] allocate basis using [z6] price divided by fair market value.

## Where to go next (outro)

Check what you give, who gets it, and what comes back before pricing a charitable deduction. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Next up, we move to pass-through losses, starting with how much an owner is actually at risk to lose. [date] See you there.
