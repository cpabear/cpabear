---
number: 7.11
title: Property and debt // into a partnership
subtitle: Carryover basis, shared debt, and the one case that triggers gain
bear: journal
voice: Rob
spoken: shine
strip: Inside and outside | Excess debt relief | Recourse vs. nonrecourse | Partner loans
links: Partnerships: the chapter, practice questions, and a simulation
---

## Section 721 and the debt twist (hook)

```screen
# Section 721 has __@ti1* no control test__
[left 38]
image deed 1:1 w=460
[right]
big @h0 Contributing property for a partnership // interest is __@h0b* generally tax-free__
list plain
- @h1 Corporations (Section 351): need __@h1b 80% control__
- @h2 Partnerships (Section 721): __@h2b* 5% or 80%__, no gain or loss
- @h3 Applies to __@h3b both__ the partner and the partnership
--- @meet
# Kodiak Partners starts with __@ti2 a mortgaged warehouse__
buckets h=210
- @m1 ![warehouse] Claire (40% partner)
  - @m1a Warehouse value: __@m1b $300,000__
  - @m1c Adjusted basis: $140,000
  - @m1d Recourse mortgage: __@m1e $100,000__
- @m2 ![cash] Devon (60% partner)
  - @m2a Cash contributed: __@m2b $300,000__
  - @m2c Net equity: $200,000 vs. $300,000
--- @twist
# Debt moves a partner's basis __@ti3* like cash__
cards h=215
- @t1 ![scale] __@t1b Debt assumed__ ;; Treated as // cash out
- @t2 ![loan] __@t2b Your share__ ;; Treated as // cash in
- @t3 ![handover] __@t3b Net relief > basis__ ;; Triggers // capital gain
```

Contributing appreciated property to a corporation under Section 351 [h1] requires the transferors to hold [h1b] at least 80% control right afterward to avoid tax. [h0] Partnerships work differently under Section 721. Transferring property in exchange for a partnership interest is [h0b] generally tax-free with [ti1] no control test at all. [h2] Whether you receive [h2b] 5% or 80%, [h3] [h3b] neither the contributing partner nor the partnership recognizes gain or loss. [meet] Meet Kodiak Partners, a general partnership forming today with [ti2] a mortgaged warehouse. [m1] Claire takes a 40% interest by contributing a business warehouse she has held for six years. [m1a] It is worth [m1b] $300,000, [m1c] her adjusted basis is $140,000, [m1d] and Kodiak assumes her [m1e] $100,000 recourse mortgage, leaving $200,000 of net equity. [m2] Devon takes 60% by contributing [m2a] [m2b] $300,000 of cash, [m2c] matching the 40-to-60 ownership split. [twist] One principle drives every calculation ahead: in a partnership, [ti3] debt moves outside basis like cash. [t1] [t1b] Debt the partnership assumes from you counts as a cash distribution. [t2] [t2b] Your share of partnership debt counts as a cash contribution. [t3] And only when [t3b] net debt relief exceeds your basis does Section 721 stop protecting you and trigger capital gain. [title] We will compute [bases] outside and inside carryover basis, test [relief] when excess debt relief triggers gain, split [debt] recourse versus nonrecourse liabilities, separate [risk] outside basis from amount at risk, and close with [loans] partner loans to the partnership.

## Outside basis and inside carryover basis (bases)

```screen
strip 1
# Claire's outside basis: __@ti1 net debt relief__
bridge h=420 min=0 $
- @b1 (start) Warehouse basis | ((@b1b=black 140000))
- @b2 Mortgage assumed | ((@b2b=black -100000))
- @b3 Claire's 40% share | ((@b3b +40000))
- @b4 (total) Outside basis | ((@b4b 80000))
text @net Net debt relief is __@netb $60,000__, below her $140,000 basis, so __@netc* $0 gain__
--- @devon
strip done 1 @b1done $80k / $360k
# Devon's outside basis __@ti2 moves too__
[left 38]
image cash 1:1 w=450
[right]
table Devon (60% partner) | Amount
- @d1 Cash contributed | $300,000
- @d2 60% share of mortgage | ((@d2b 60,000))
- (total) @d3 Outside basis | ((@b1done $360,000))
text @d4 Even though Claire brought the mortgage, __@d4b* Devon shares it now__
--- @inside
# Inside basis is __@ti3* carryover__, not stepped up
[left 40]
image partnership-basis-stepup 1:1 w=480
[right]
big @in1 Kodiak Partners keeps Claire's // __@in1b* $140,000 basis__
list plain
- @in2 Never stepped up to the // __@in2b=yellow $300,000 value__
- @in3 Total inside basis: $140,000 + $300,000 = __@in3b $440,000__
- @in4 Matches total outside basis: $80,000 + $360,000 = __@in4b $440,000__
--- @wait
# Where the __@ti4 $160,000 built-in gain__ waits
stack max=300000 Warehouse inside Kodiak Partners: $300,000 value
- @w1 gray 140000 $140,000 ;; Carryover inside basis
- @w2 green 160000 __@w2b* $160,000__ ;; Built-in gain waits for sale
text @w3 Low carryover basis preserves the gain for __@w3b Claire__ when sold
--- @hold
# Holding periods __@ti5 tack__, or divide by value
[left 38]
image calendar 1:1 w=450
[right]
list plain
- @hd1 Warehouse (Section 1231 asset): // Kodiak Partners __@hd1b* tacks Claire's 6 years__
- @hd2 Cash or inventory: // __@hd2b starts fresh__ the day after contribution
- @hd3 Both contributed together: // __@hd3b* divided holding period__, split by __@hd3c* value__
```

Start with Claire's outside basis, where both general partners share recourse risk 40% and 60%. [b1] Claire begins at her warehouse's [b1b] $140,000 adjusted basis. [b2] Kodiak assumes her [b2b] $100,000 mortgage as a deemed cash distribution that pulls basis down. [b3] At the same moment, she picks up her 40% share of that partnership debt, [b3b] $40,000, as a deemed cash contribution. [net] Put those together and her [ti1] net debt relief is [netb] $60,000. That is well below her $140,000 basis, so she recognizes [netc] zero gain, [b4] and her outside basis lands at [b4b] $80,000. [devon] Watch the other partner, because [ti2] Devon's outside basis moves too. [d1] He starts with $300,000 of cash. [d2] His 60% share of the assumed mortgage acts like a deemed cash contribution of [d2b] $60,000, [d3] lifting his outside basis to [b1done] $360,000. [d4] Claire brought the debt, [d4b] yet Devon shares it from day one. [inside] Inside Kodiak Partners, [in1] the warehouse keeps [ti3] Claire's [in1b] $140,000 carryover basis, [in2] never stepped up to [in2b] its $300,000 fair market value. [in3] Add the $300,000 cash and total inside basis is [in3b] $440,000, [in4] matching the partners' combined outside basis of [in4b] $440,000. [wait] Why keep basis low? [w1] Carrying over $140,000 ensures [w2] [ti4] [w2b] $160,000 of built-in gain waits inside the warehouse [w3] to be allocated back to [w3b] Claire when Kodiak sells it. [hold] [ti5] Holding periods carry over too. [hd1] For capital and Section 1231 property, Kodiak [hd1b] tacks Claire's six years, and her partnership interest tacks them as well. [hd2] Cash or inventory [hd2b] starts a fresh holding period the day after contribution. [hd3] Contribute both together, say $100,000 of cash and a $300,000 lot held for years, and the interest gets [hd3b] a divided holding period split by [hd3c] fair market value, three-quarters long-term and one-quarter short-term, never by basis.

## When net debt relief exceeds basis (relief)

```screen
strip 2
# Change one number: __@ti1 basis is only $40,000__
[left 38]
image handover 1:1 w=470
[right]
big @e0 Same $300,000 warehouse and // $100,000 recourse mortgage
list plain
- @e1 Claire's adjusted basis: only __@e1b $40,000__
- @e2 Net debt relief ($100,000 - $40,000): __@e2b $60,000__
- @e3 Relief beats basis by __@e3b=yellow* $20,000__
--- @excess
strip done 2 @r2done $20k gain
# Only the __@ti2* excess over basis__ is capital gain
stack max=60000 Claire's net debt relief: $60,000
- @x1 gray 40000 $40,000 ;; Absorbed by warehouse basis
- @x2 green 20000 __@r2done* $20,000__ ;; Capital gain recognized
eq @x3 $40,000 - $60,000 + $20,000 | @x4 = ((@x4b=black **$0**)) outside basis
text @x5 Treated as gain from __@x5b selling a partnership interest__
--- @corp
# Same mortgage: __@ti3 partnership versus corporation__
[left 38]
image scale 1:1 w=450
[right]
table $100k debt, $40k basis | Partnership | Corporation
- @c1 Relief counted | __@c1a $60,000__ | __@c1b=yellow $100,000__
- @c2 Gain recognized | ((@c2a $20,000)) | ((@c2b=black $60,000))
- @c3 Warehouse basis | __@c3a* $40,000__ | __@c3b $100,000__
--- @fix
# Adding __@ti4 $20,000 of cash__ erases the gain
[left 38]
image signing 1:1 w=450
[right]
big @fx1 Relief is tested against __@fx1b* everything__ // Claire contributes
list plain
- @fx2 Warehouse ($40,000) + cash ($20,000) = __@fx2b $60,000__
- @fx3 Net debt relief ($60,000) leaves __@fx3b* $0 gain__
- @fx4 Devon's outside basis stays __@fx4b $360,000__ either way
```

Now change one number and watch Section 721 hit its limit. [e0] Keep the same $300,000 warehouse and $100,000 recourse mortgage, [e1] but suppose depreciation cut Claire's adjusted basis down to [ti1] [e1b] $40,000. [e2] Her net debt relief is still [e2b] $60,000: $100,000 assumed minus her 40% share. [e3] Now the deemed cash distribution beats her basis by [e3b] $20,000. [excess] Outside basis can never drop below zero. [x1] The first $40,000 of net relief wipes out her warehouse basis, [x2] and [ti2] the [r2done] $20,000 excess is capital gain, [x5] treated as gain from [x5b] selling a partnership interest. [x3] Adding that recognized gain back to the formula [x4] stops her outside basis cleanly at [x4b] zero. [corp] Compare [ti3] a partnership with a corporation on that exact same debt. [c1] Because a partner keeps a $40,000 share of the mortgage, only [c1a] $60,000 counts against Claire, versus [c1b] all $100,000 in a corporation under Section 351. [c2] That drops her recognized gain from [c2b] $60,000 down to [c2a] $20,000. [c3] Watch inside basis too: a corporation steps up its asset basis by the gain to [c3b] $100,000, while without a Section 754 election, Kodiak stays at [c3a] $40,000 carryover. [fix] Can Claire avoid the $20,000 gain at formation? [fx1] Yes, because net relief compares against the total basis of [fx1b] everything she contributes. [fx2] Contributing [ti4] $20,000 of cash alongside the warehouse lifts her contributed basis to [fx2b] $60,000, [fx3] leaving [fx3b] zero gain and zero basis. [fx4] Notice also that Devon's outside basis stays [fx4b] $360,000 either way, because Claire's low basis never changes Devon's share of the mortgage.

## Recourse versus nonrecourse debt (debt)

```screen
strip 3
# Who bears the __@ti1* economic risk of loss__?
buckets h=205
- @q1 ![signing] Recourse liabilities
  - @q1a Allocated to partners who bear // __@q1b* economic risk of loss__
  - @q1c Typically __@q1d general partners__
- @q2 ![contract] Nonrecourse liabilities
  - @q2a No partner is personally liable
  - @q2b Shared by __@q2c* profit-sharing ratios__
--- @lp
# Kodiak Partners LP adds __@ti2 limited liability__
[left 38]
image two-partners 1:1 w=460
[right]
big @lp0 Two roles, same 40% and 60% // profit split
list plain
- @lp1 Claire: __@lp1b* general partner__ (40%), personally liable
- @lp2 Devon: __@lp2b* limited partner__ (60%), protected
- @lp3 Kodiak Partners LP takes on __@lp3b three new loans__
--- @loans3
# Three new loans at __@ti3 Kodiak Partners LP__
cards h=205
- @ln1 ![bank] __@ln1b $100,000 bank loan__ ;; Recourse: Claire // bears risk
- @ln2 ![warehouse] __@ln2b $200,000 mortgage__ ;; Nonrecourse bank // loan on real estate
- @ln3 ![factory-machine] __@ln3b $50,000 seller note__ ;; Nonrecourse note // on equipment
--- @alloc
# How those three loans split __@ti4 outside basis__
table New debt at Kodiak Partners LP | Claire (40%) | Devon (60%)
- @al1 $100,000 recourse bank loan | ((@al1a $100,000)) | __@al1b=yellow $0__
- @al2 $200,000 nonrecourse mortgage | 80,000 | ((@al2b 120,000))
- @al3 $50,000 nonrecourse seller note | 20,000 | 30,000
- (total) @al4 Outside basis added | ((@al4a $200,000)) | ((@al4b $150,000))
```

Up to now, both Claire and Devon were general partners sharing recourse risk. What happens when partners have different personal liability? [q1] Partnership debt splits around [ti1] economic risk of loss. Recourse debt goes only to partners who [q1a] [q1b] bear the economic risk of paying it if the partnership fails, [q1c] typically [q1d] general partners. [q2] On nonrecourse debt, [q2a] no partner is personally liable; the lender can look only to the pledged collateral, so partnership profits repay it, [q2b] and every partner shares it generally by [q2c] profit-sharing ratios. [lp] Switch Kodiak to a limited partnership, Kodiak Partners LP, [lp0] keeping the 40% and 60% profit split [ti2] while giving Devon limited liability. [lp1] Claire is the [lp1b] general partner, personally exposed on recourse obligations. [lp2] Devon is the [lp2b] limited partner, protected beyond his investment. [lp3] During the year, Kodiak takes on [lp3b] three new loans. [loans3] Inspect all three at [ti3] Kodiak Partners LP. [ln1] A [ln1b] $100,000 recourse bank loan on which Claire alone bears risk. [ln2] A [ln2b] $200,000 nonrecourse bank mortgage on its real estate, which is qualified nonrecourse financing. [ln3] And a [ln3b] $50,000 nonrecourse seller note to finance equipment. [alloc] Allocate [ti4] outside basis across both partners. [al1] The recourse bank loan goes entirely to Claire, [al1a] $100,000, and [al1b] zero to Devon. [al2] The nonrecourse real estate mortgage splits 40-60: $80,000 to Claire and [al2b] $120,000 to Devon. [al3] The nonrecourse equipment seller note splits 40-60 as well: $20,000 to Claire and $30,000 to Devon. [al4] Total outside basis added: [al4a] $200,000 for Claire and [al4b] $150,000 for Devon.

## Outside basis versus amount at risk (risk)

```screen
# Basis and at-risk are __@ti1 two different hurdles__
[left 40]
image loss-four-hurdles 1:1 w=480
[right]
big @rk0 Clearing outside basis does not // automatically clear __@rk0b* at-risk__
list plain
- @rk1 Recourse debt: __@rk1b* basis and at-risk__
- @rk2 Ordinary nonrecourse debt: // basis yes, __@rk2b=yellow* at-risk no__
- @rk3 __@rk3b* Qualified nonrecourse__ real estate // financing: __@rk3c* both__
--- @equip
# Devon's two nonrecourse loans __@ti2 split at Hurdle 2__
buckets h=200
- @eq1 ![bank] Real estate bank mortgage
  - @eq1a Qualified nonrecourse financing
  - @eq1b Basis: +$120,000
  - @eq1c __@eq1d* At-risk: +$120,000__
- @eq2 ![factory-machine] Equipment seller note
  - @eq2a Not real estate, not qualified
  - @eq2b Basis: +$30,000
  - @eq2c __@eq2d=yellow* At-risk: $0__
--- @chart
strip done 3 @r3done Basis vs. risk
# Outside basis added versus __@ti3 at-risk added__
columns h=370 $
- (legend) gray Outside basis added
- (legend) green At-risk amount added
- @ch1 Claire (40% general) | ((@ch1a=black 200000)) | ((@ch1b 180000))
- @ch2 Devon (60% limited) | ((@ch2a=black 150000)) | ((@ch2b 120000))
text @ch3 Only the __@r3done* $50,000 equipment note__ drops out at Hurdle 2
```

Examiners love testing those exact three loans across two loss hurdles. [rk0] Adding debt to outside basis clears Hurdle 1, not automatically [rk0b] Hurdle 2, the amount at risk. [ti1] Watch how the three debt types separate. [rk1] Recourse debt counts for [rk1b] both outside basis and amount at risk because you could personally lose that money. [rk2] Ordinary nonrecourse debt raises outside basis [rk2b] but adds zero to your amount at risk. [rk3] The famous real estate carve-out is [rk3b] qualified nonrecourse financing from a commercial lender on real estate, which counts for [rk3c] both hurdles. [equip] Watch [ti2] Devon's two nonrecourse loans split at Hurdle 2. [eq1] The bank mortgage on the building is [eq1a] qualified nonrecourse financing, giving him [eq1b] $120,000 of outside basis and [eq1c] [eq1d] $120,000 of amount at risk. [eq2] The seller note on equipment [eq2a] is neither real estate nor commercial bank financing, so it gives him [eq2b] $30,000 of outside basis [eq2c] and [eq2d] zero amount at risk. [chart] Compare [ti3] both columns side by side. [ch1] Claire adds [ch1a] $200,000 to outside basis and [ch1b] $180,000 to at-risk. [ch2] Devon adds [ch2a] $150,000 to outside basis and [ch2b] $120,000 to at-risk. [ch3] Only [r3done] the $50,000 equipment note drops out at Hurdle 2.

## When a partner lends to the partnership (loans)

```screen
strip 4
# Devon lends __@ti1 $40,000__ to Kodiak Partners LP
[left 38]
image loan 1:1 w=460
[right]
big @pl0 No other partner is personally // liable on Devon's note
list plain
- @pl1 If Kodiak Partners LP cannot pay, // __@pl1b* Devon bears the loss__
- @pl2 Treated as a recourse liability // allocated __@pl2b* 100% to Devon__
- @pl3 Devon's outside basis rises by __@pl3b $40,000__; // Claire gets __@pl3c $0__
--- @flip
strip done 4 @l4done Lender gets it
# What if __@ti2 Claire__ is personally liable on Devon's loan?
[left 38]
image ledger 1:1 w=460
[right]
big @fl1 Economic risk of loss __@fl1b* shifts to Claire__
list plain
- @fl2 If the business fails, __@fl2b Claire must pay Devon__
- @fl3 All __@l4done $40,000__ of basis goes to Claire, // and __@fl3b $0__ to Devon
- @fl4 Interest paid to Devon is income, // __@fl4b not a basis change__
--- @vsscorp
# Partnerships versus S corporations on __@ti3 entity debt__
[left 38]
image keys 1:1 w=450
[right]
table Debt source | Partner | S corp
- @vs1 Owner loan | __@vs1a Yes__ | __@vs1b Yes__
- @vs2 Bank loan | __@vs2a* Yes__ | __@vs2b=yellow* No__
- @vs3 Guarantee | __@vs3a Risk holder__ | __@vs3b=yellow Only if paid__
```

What if a partner lends money to the partnership directly? [pl0] Suppose Devon, the limited partner, lends [ti1] $40,000 to Kodiak Partners LP at 7% interest on a note where no other partner is personally liable. [pl1] Ask who loses if Kodiak cannot repay: [pl1b] Devon bears the economic risk as the lender. [pl2] So the note is a recourse partnership liability allocated [pl2b] 100% to Devon, not split 40-60. [pl3] Devon's outside basis rises by [pl3b] $40,000, while Claire gets [pl3c] zero. On Schedule K-1, each partner's liability share appears in item K1, and any net decrease shows up as a deemed cash distribution. [flip] Flip one clause: suppose [ti2] Claire, the general partner, is personally liable to repay Devon's note. [fl1] Now economic risk [fl1b] shifts to Claire, [fl2] because [fl2b] Claire must pay Devon out of her own pocket if Kodiak fails. [fl3] All [l4done] $40,000 of basis moves to Claire, leaving [fl3b] zero for Devon. [fl4] And the 7% interest Devon collects is interest income on his return, [fl4b] not a basis adjustment. [vsscorp] Compare that with S corporations on [ti3] entity debt. [vs1] Direct owner loans create basis for both [vs1a] partners and [vs1b] S shareholders. [vs2] Third-party bank loans add basis for [vs2a] partners, [vs2b] never for S shareholders. [vs3] And guarantees follow [vs3a] economic risk in a partnership, but count in an S corporation [vs3b] only when actually paid.

## The whole thing on one screen (recap)

```screen
# Property and debt into a partnership, in order
recap
- @r1 :file-check: Section 721 | @r1b Tax-free with __@z1* no control test__
- @r2 :layers: Carryover basis | @r2b Partnership keeps __@z2* partner's basis__, not value
- @r3 :scale: Excess debt relief | @r3b Capital gain when __@z3* net relief beats basis__
- @r4 :users: Sharing debt | @r4b Recourse by __@z4* risk of loss__; nonrecourse by profits
- @r5 :shield: Basis vs. at-risk | @r5b Only __@z5* qualified real estate__ debt is at risk
- @r6 :landmark: Partner loans | @r6b Goes to lender unless another __@z6 bears the risk__
```

Here is the whole lesson on one screen. [r1] Section 721 contributions are tax-free with [r1b] [z1] no control test. [r2] Inside basis is [r2b] [z2] carryover basis from the partner, never fair market value, and holding periods tack for capital and Section 1231 property. [r3] Mortgaged property triggers capital gain only when [r3b] [z3] net debt relief exceeds total basis contributed. [r4] Recourse debt follows [r4b] [z4] economic risk of loss; nonrecourse debt splits by profit ratios. [r5] All nonrecourse debt raises basis, yet only [r5b] [z5] qualified real estate nonrecourse debt raises at-risk. [r6] And a partner loan goes 100% to the lender unless another partner [r6b] [z6] bears the risk.

## Where to go next (outro)

That is how property and debt set partnership basis from day one. [links] The full Partnerships chapter, practice questions, and a simulation are free on cpabear.com. [next] In the next video, we look at two transfers Section 721 does not protect: interests received for services, and disguised sales. [date] See you there.
