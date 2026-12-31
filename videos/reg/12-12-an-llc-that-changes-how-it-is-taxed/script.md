---
number: 12.12
title: An LLC that changes // how it is taxed
subtitle: A second member, an election, and what is treated as sold
bear: biplane
voice: Rob
spoken: shine
links: Limited Liability Company: the chapter, its practice questions, and a simulation
---

## One LLC, a different tax return (hook)

```screen
# An LLC can __@ti1 change how it is taxed__
[left 38]
image llc-tax-hat-swap 1:1 w=500
[right]
big @h1 Same state-law LLC, // __@h1b new federal tax rules__
list plain
- @h2 Sometimes the change is __@h2b* automatic__
- @h3 Sometimes the LLC __@h3b* files an election__
- @h4 Tax law treats each change // as __@h4b* deemed transactions__
--- @who
# Those __@ti2 deemed transactions__ decide the tax
buckets h=220
- @w1 ![section-351-control] __@w1b* Tax free__
  - @w2 Adding a member with cash
  - @w3 Moving __@w3b into__ corporate status
- @w4 ![bills] __@w4b=yellow* Taxable__
  - @w5 Buying part of an owner's interest
  - @w6 Moving __@w6b=yellow out of__ corporate status
--- @why
# Why one wrong step __@ti3=yellow costs so much__
[left 38]
image safe 1:1 w=480
[right]
big @y1 No cash has to move
list plain
- @y2 Leaving corporate status looks // like __@y2b=yellow* selling every asset__
- @y3 An election can lock the LLC // in for __@y3b* 60 months__
```

An LLC can [ti1] change how it's taxed federally without changing under state law. [h1] It keeps the same name and liability shield while putting on [h1b] new federal tax rules. [h2] Sometimes the change is [h2b] automatic when the member count changes. [h3] Other times, the LLC [h3b] files an election. [h4] Either way, regulations treat the change as [h4b] deemed transactions on the effective date. [who] Those [ti2] deemed transactions decide who owes tax. [w1] Some changes are generally [w1b] tax free, [w2] like a new member putting cash in, [w3] or moving [w3b] into corporate status. [w4] Others are [w4b] taxable, [w5] like buying part of a sole owner's interest, [w6] or moving [w6b] out of corporate status. [why] One wrong step [ti3] costs a lot. [y1] No cash has to move. [y2] Leaving corporate status looks like [y2b] selling every asset at fair value, [y3] and an election can lock the LLC in for [y3b] 60 months. [title] In this video, we'll follow one bakery as [member] a second member joins, compare [twoways] cash to the business versus the owner, and see [drop] what happens when the count drops to one. Then we'll watch it [into] elect corporate status, see [out] the double tax on leaving, track [wait] the 60-month rule, and spot [breaks] a broken S election.

## A second member joins (member)

```screen
# Nora opens Kodiak Bakery LLC, __@ti1 with one member__
[left 38]
image shopkeeper 1:1 w=500 | @no Nora
[right]
big @m1 Sole member, __@m1b no election__
list plain
- @m2 Default: __@m2b* disregarded entity__
- @m3 Reported on Nora's __@m3b Schedule C__
- @m4 Assets worth __@m4b $240,000__, // basis __@m4c $90,000__
--- @ow
# On April 1, 2026, __@ti2 Owen joins__
[left 44]
image partners 4:3 w=620 | @ow1 Owen | @ow2 Nora
[right]
big @j1 Owen gets __@j1b 25%__
list plain
- @j2 Now there are __@j2b two members__
- @j3 Default switches to __@j3b* a partnership__
- @j4 __@j4b* No Form 8832__ is needed
--- @split
# 2026 splits __@ti3 on the change date__
timeline pad=0 0..12
- @s0 year gray 0..12 2026
- @s1 span gray 0..3 On Nora's Schedule C
- @s2 3 ^ w=320 __@s2b April 1__ ;; Owen joins
- @s3 span green 3..12 On Form 1065 with K-1s
text @s4 The change takes effect __@s4b* on April 1__, not for all of 2026
--- @ret
# Two returns cover __@ti4 one calendar year__
[left 38]
image tax-return 1:1 w=480
[right]
table Kodiak Bakery LLC in 2026 | Where it is reported
- @r1 Jan 1 to Mar 31 | __@r1b Nora's Schedule C__
- @r2 Apr 1 to Dec 31 | __@r2b* Form 1065__ and K-1s
text @r3 Owning 75% does __@r3b=yellow not__ keep Schedule C
```

[no] Meet Nora. She opens Kodiak Bakery LLC [ti1] with one member. [m1] She filed [m1b] no election. [m2] By default, it's [m2b] a disregarded entity, [m3] reported on her [m3b] Schedule C. [m4] Its bakery assets are worth [m4b] $240,000, with a basis of [m4c] $90,000. [ow] On April 1, 2026, [ow1] [ti2] Owen joins [ow2] Nora. [j1] Owen takes [j1b] 25%, leaving Nora with 75%. [j2] With [j2b] two members, [j3] the default switches automatically to [j3b] a partnership that day. [j4] [j4b] No Form 8832 is needed. [split] [s0] That [ti3] splits 2026 right on the change date. [s1] Results through March 31 stay on Nora's Schedule C. [s2] On [s2b] April 1, the partnership begins, [s3] so April through December goes on Form 1065 with K-1s. [s4] The switch hits [s4b] on April 1, never for the whole year. [ret] So [ti4] two returns cover one calendar year: [r1] [r1b] Schedule C for three months, [r2] and [r2b] Form 1065 for nine. [r3] Holding 75% does [r3b] not keep an LLC disregarded once a second member joins.

## Cash to the LLC or to the owner (twoways)

```screen
# Who gets __@ti1 Owen's cash__?
buckets h=210
- @a1 ![bakery] __@a1b* Paid to the LLC__
  - @a2 Owen puts in __@a2b $80,000__
  - @a3 Both contribute to a new partnership
  - @a4 Generally __@a4b* no gain or loss__
- @b1 ![handover] __@b1b=yellow* Paid to Nora__
  - @b2 Owen pays Nora __@b2b $60,000__
  - @b3 Nora sells 25% of each asset
  - @b4 __@b4b=yellow* A taxable sale__ for Nora
--- @patha
# Path A: Owen contributes __@ti2 $80,000 to the LLC__
stack @p1 max=320000 Value of Kodiak Bakery LLC: $320,000
- @p1 gray 240000 __@p1b $240,000__ ;; Nora's 75%: bakery assets
- @p2 green 80000 __@p2b $80,000__ ;; Owen's 25%: new cash
list plain
- @p3 Nora recognizes __@p3b* zero gain__ on the switch
- @p4 Inside basis: $90,000 + $80,000 = __@p4b $170,000__
--- @pathb
# Path B: Owen buys __@ti3 25% from Nora__
[left 38]
image offer 1:1 w=480
[right]
table Nora's deemed sale of 25% of each asset | Amount
- @q1 Cash Owen pays Nora | __@q1b $60,000__
- @q2 25% of her $90,000 basis | __@q2b (22,500)__
- (total) @q3 Nora's taxable gain | ((@q3b $37,500))
text @q4 Then both contribute their shares // __@q4b tax free__
--- @cmp
# Same 25% stake, __@ti4 very different numbers__
columns h=370 $
- (legend) green Nora's recognized gain
- (legend) gray Partnership inside basis
- @c1 Cash to // the LLC | ((@c1a=black 0)) | ((@c1b=black 170000))
- @c2 Cash to // Nora | ((@c2a 37500)) | ((@c2b=black 127500))
text @c3 In Path B, inside basis is Nora's $67,500 // plus Owen's __@c3b $60,000 cost__
```

Next, ask who gets [ti1] Owen's cash. [a1] In Path A, cash goes [a1b] to the LLC. [a2] Owen puts in [a2b] $80,000. [a3] Both are treated as contributing to a new partnership, [a4] with [a4b] no gain or loss. [b1] In Path B, cash goes [b1b] straight to Nora. [b2] Owen pays her [b2b] $60,000. [b3] Nora is treated as selling 25% of each asset first, [b4] which is [b4b] a taxable sale. [patha] Check Path A: Owen contributes [ti2] $80,000 to the LLC. [p1] The bakery was worth [p1b] $240,000. [p2] Owen's [p2b] $80,000 brings the total to $320,000, making Owen's stake 25%. [p3] Nora recognizes [p3b] zero gain. [p4] Her $90,000 basis plus Owen's cash gives an inside basis of [p4b] $170,000. [pathb] Now Path B: Owen buys [ti3] 25% from Nora. [q1] One quarter of $240,000 is [q1b] $60,000. [q2] One quarter of her $90,000 basis is [q2b] $22,500. [q3] So Nora has a [q3b] $37,500 taxable gain. [q4] Then both contribute their shares to the partnership [q4b] tax free. [cmp] Same 25% stake, [ti4] very different numbers. [c1] Cash to the LLC gives Nora [c1a] zero gain and [c1b] $170,000 of inside basis. [c2] Cash to Nora gives [c2a] $37,500 of gain and [c2b] $127,500 of inside basis, [c3] made of Nora's remaining $67,500 plus Owen's [c3b] $60,000 cost.

## Dropping back to one member (drop)

```screen
# What if Owen __@ti1 leaves later__?
[left 38]
image signpost 1:1 w=480
[right]
big @d1 Only Nora is left // as __@d1b the sole member__
list plain
- @d2 Default partnership LLC: // becomes __@d2b* disregarded__ automatically
- @d3 Elected corporate LLC: // stays __@d3b=yellow* a corporation__
--- @chk
# Ask __@ti2 one question__ when the count drops
fork
- @f1 Did the LLC __@f1b elect__ // corporate status before? | @f1n No > Default follows count: // becomes disregarded
- @f2 (end) Keeps corporate status // __@f2b* even with one member__
text @f3 Elected classification __@f3b* never reverts__ by itself
--- @ex
# Compare three LLCs that drop __@ti3 to one member__
table On June 1, two members sell out to the third | After June 1
- @e1 Default partnership, no election | __@e1b Disregarded__: owner's return
- @e2 Elected C corporation on Form 8832 | __@e2b* Still a C corp__: Form 1120
- @e3 Elected S corporation on Form 2553 | __@e3b* Still an S corp__: Form 1120-S
```

Now turn the count rule around. What if Owen [ti1] leaves later, and [d1] Nora is [d1b] the sole member again? [d2] If the LLC kept its default partnership status, dropping to one member makes it [d2b] disregarded automatically, with no form needed. [d3] If it elected corporate status, it stays [d3b] a corporation. [chk] Ask [ti2] one question when the member count drops. [f1] Did the LLC [f1b] elect corporate status earlier? [f1n] If no, default rules follow the count, so it turns disregarded. [f2] If yes, it keeps corporate status [f2b] even with one member. [f3] Elected status [f3b] never reverts by itself. [ex] Compare three cases dropping [ti3] to one member on June 1. [e1] A default partnership turns [e1b] disregarded. [e2] An elected C corporation is [e2b] still a C corporation on Form 1120. [e3] An elected S corporation is [e3b] still an S corporation on Form 1120-S.

## Electing into corporate status (into)

```screen
# Two forms elect __@ti1 corporate status__
buckets h=210
- @e1 ![form] __@e1b Form 8832__
  - @e2 Taxed as a __@e2b* C corporation__
  - @e3 Files __@e3b Form 1120__
- @e4 ![stamp] __@e4b Form 2553__
  - @e5 Taxed as an __@e5b* S corporation__
  - @e6 Also elects corporate status: // __@e6b* no Form 8832__ needed
--- @p2c
# Partnership to corporation: __@ti2 two deemed steps__
svg h=390
<trail y="185" stops="t1 190, t2 790, t3 1390" />
<g data-at="t1"><icon name="building-2" x="190" y="55" size="82" /><text x="190" y="255" text-anchor="middle" font-weight="500" hl="t1b">1. Contribute</text><text class="ax" x="190" y="303" text-anchor="middle">Assets and debts</text><text class="ax" x="190" y="348" text-anchor="middle">for stock</text></g>
<g data-at="t2"><icon name="users" x="790" y="55" size="82" /><text x="790" y="255" text-anchor="middle" font-weight="500" hl="t2b">2. Liquidate</text><text class="ax" x="790" y="303" text-anchor="middle">Distribute stock</text><text class="ax" x="790" y="348" text-anchor="middle">to the members</text></g>
<g data-at="t3"><icon name="shield-check" x="1390" y="55" size="82" /><text x="1390" y="255" text-anchor="middle" font-weight="500" hl="t3b*">Result: tax free</text><text class="ax" x="1390" y="303" text-anchor="middle">Section 351 and</text><text class="ax" x="1390" y="348" text-anchor="middle">partnership rules</text></g>
--- @d2c
# Disregarded to corporation: __@ti3 one deemed step__
[left 42]
image section-351-control 3:2 w=580
[right]
big @u1 Single owner contributes // all LLC assets __@u1b for stock__
list plain
- @u2 Owner holds __@u2b 100% control__
- @u3 Generally __@u3b* tax free under Section 351__
--- @same
# Form 2553 uses __@ti4 the same tax-free path__
[left 38]
image bakery 1:1 w=480
[right]
big @s1 Partnership LLC elects S status
list plain
- @s2 Form 2553 also elects // __@s2b corporate classification__
- @s3 Follows __@s3b* the same tax-free steps__
- @s4 Both Nora and Owen __@s4b owe no tax__
```

Now suppose Kodiak Bakery chooses to elect [ti1] corporate status. Two forms do the job. [e1] [e1b] Form 8832 makes the business [e2] [e2b] a C corporation [e3] filing [e3b] Form 1120. [e4] [e4b] Form 2553 makes an eligible business [e5] [e5b] an S corporation, [e6] and because it also elects corporate classification, [e6b] no Form 8832 is needed. [p2c] When a partnership elects corporate status, regulations treat it as [ti2] two deemed steps. [t1] [t1b] First, the partnership contributes all assets and liabilities to a new corporation for stock. [t2] [t2b] Second, it distributes that stock to its members in liquidation. [t3] Because the members control the corporation, the switch is generally [t3b] tax free under Section 351 and partnership rules. [d2c] From a disregarded LLC to a corporation is [ti3] one deemed step. [u1] The single owner contributes all LLC assets and liabilities [u1b] for stock. [u2] With [u2b] 100% control, [u3] it's generally [u3b] tax free under Section 351. [same] And [s1] when a partnership LLC files Form 2553 for S status, [s2] Form 2553 elects [s2b] corporate classification too, [s3] so it uses [ti4] [s3b] the same tax-free path, [s4] and Nora and Owen [s4b] owe no tax.

## Leaving corporate status triggers double tax (out)

```screen
# Moving __@ti1=yellow out of a corporation__ is costly
[left 38]
image bills 1:1 w=480
[right]
big @o1 Kodiak Bakery LLC, // taxed as a C corporation
list plain
- @o2 Assets fair market value: __@o2b $500,000__
- @o3 Corporate adjusted basis: __@o3b $200,000__
- @o4 On January 1, 2031, it elects // __@o4b=yellow* partnership status__
--- @c2p
# Deemed step: __@ti2=yellow complete liquidation__
svg h=390
<trail y="185" stops="l1 190, l2 790, l3 1390" />
<g data-at="l1"><icon name="receipt" x="190" y="55" size="82" /><text x="190" y="255" text-anchor="middle" font-weight="500" hl="l1b=yellow">1. Liquidate</text><text class="ax" x="190" y="303" text-anchor="middle">Assets distributed</text><text class="ax" x="190" y="348" text-anchor="middle">at fair value</text></g>
<g data-at="l2"><icon name="coins" x="790" y="55" size="82" /><text x="790" y="255" text-anchor="middle" font-weight="500" hl="l2b=yellow*">2. Double tax</text><text class="ax" x="790" y="303" text-anchor="middle">Tax on corporation</text><text class="ax" x="790" y="348" text-anchor="middle">and on members</text></g>
<g data-at="l3"><icon name="handshake" x="1390" y="55" size="82" /><text x="1390" y="255" text-anchor="middle" font-weight="500" hl="l3b">3. New partnership</text><text class="ax" x="1390" y="303" text-anchor="middle">Members contribute</text><text class="ax" x="1390" y="348" text-anchor="middle">assets tax free</text></g>
--- @tax1
# Tax 1: the corporation pays __@ti3 on $300,000__
bridge h=420 $
- @b1 (start) Fair market value | ((@b1b=black 500000))
- @b2 Adjusted basis | ((@b2b=black -200000))
- @b3 (total) Corporate gain | ((@b3b 300000))
eq @b4 $300,000 × 21% | @b5 = ((@b5b* $63,000))
text @b6 Reported on its __@b6b* final Form 1120__
--- @tax2
# Tax 2: the members pay __@ti4 on their gain__
table Nora and Owen combined | Amount
- @m1 Net value after $63,000 tax | __@m1b $437,000__
- @m2 Combined stock basis | __@m2b (137,000)__
- (total) @m3 Members' taxable gain | ((@m3b* $300,000))
--- @c2d
# Corporation to disregarded works __@ti5 the same way__
[left 38]
image safe 1:1 w=480
[right]
big @u1 Single-member corporate LLC // elects __@u1b disregarded status__
list plain
- @u2 Treated as __@u2b=yellow* complete liquidation__ // to the sole member
- @u3 Taxable at both levels when // the member is __@u3b=yellow an individual__
```

Moving into corporate status is easy. [ti1] Moving out of a corporation is expensive. [o1] Suppose Kodiak Bakery LLC has been a C corporation for five years. [o2] Its assets are worth [o2b] $500,000, [o3] with a basis of [o3b] $200,000. [o4] On January 1, 2031, it elects [o4b] partnership status on Form 8832. [c2p] Watch the deemed steps. [l1] [l1b] First, the corporation distributes every asset and liability in [ti2] complete liquidation. [l2] That triggers [l2b] double tax at both the corporate and member levels. [l3] Then Nora and Owen contribute those assets to [l3b] a new partnership, tax free. [tax1] First, the corporate tax: [b1] [b1b] $500,000 fair value minus [b2] [b2b] $200,000 basis leaves [b3] [ti3] [b3b] $300,000 of gain. [b4] At 21%, [b5] that's [b5b] $63,000 of tax [b6] on its [b6b] final Form 1120. [tax2] Second, the members' tax. [m1] After that $63,000 tax, Nora and Owen receive [m1b] $437,000 of net value. [m2] Minus their [m2b] $137,000 combined stock basis, [m3] they recognize [ti4] [m3b] $300,000 of gain, too. [c2d] Moving from corporation to disregarded works [ti5] the same way. [u1] When a single-member corporate LLC elects [u1b] disregarded status, [u2] it's treated as a [u2b] complete liquidation to its sole owner, [u3] taxable at both levels if the owner is [u3b] an individual.

## The 60-month lock-in rule (wait)

```screen
# One change starts __@ti1* a 60-month wait__
[left 38]
image hourglass 1:1 w=480
[right]
big @w1 No new election // for __@w1b* 60 months__
list plain
- @w2 Triggered by any __@w2b voluntary change__ // in classification
- @w3 Only __@w3b IRS consent__ can waive the wait
--- @tl
# Kodiak Bakery LLC's __@ti1b 60-month timeline__
timeline pad=0 2023.5..2032.5
- @t0 2024 w=260 2024 ;; Formed as // partnership
- @t1 2026 w=320 __@t1b Jan 1, 2026__ ;; Elects C corp
- @t2 span gray 2026..2031 __@t2b* Locked in for 60 months__
- @t3 2031 w=320 __@t3b Jan 1, 2031__ ;; Earliest // new election
text @t4 Count from __@t4b* the effective date__, not when members change their minds
--- @init
# One big exception: __@ti2 formed with an election__
[left 38]
image calendar 1:1 w=480
[right]
big @i1 Election effective on // __@i1b the day the LLC is formed__
list plain
- @i2 That is an initial choice, // __@i2b* not a change__
- @i3 Does __@i3b* not start the 60 months__
- @i4 Can still change // __@i4b before five years are up__
--- @trap
# Watch the __@ti3=yellow exam date trap__
table C corp elected effective Jan 1, 2026 | Date
- @p1 Members decide in 2028 to switch back | Wait until __@p1b* Jan 1, 2031__
- @p2 Wrong: counting 5 years from 2028 | __@p2b=yellow Jan 1, 2033__
- @p3 Wrong: switching right away in 2029 | __@p3b=yellow Blocked__
```

There's also a timing rule. Once a business changes classification by election, it starts [ti1] a 60-month wait. [w1] It generally can't elect again for [w1b] 60 months. [w2] Any [w2b] voluntary change triggers the clock, [w3] and only [w3b] IRS consent can waive it. [tl] Trace Kodiak Bakery's [ti1b] 60-month timeline. [t0] Formed in 2024 as a default partnership, [t1] it elects C corporation status effective [t1b] January 1, 2026. [t2] It's now [t2b] locked in for 60 months. [t3] The earliest new election date is [t3b] January 1, 2031. [t4] Count from [t4b] the effective date of the earlier election, not when owners change their minds. [init] Catch the exception: [ti2] formed with an election. [i1] An election effective on [i1b] the day the LLC is formed [i2] is an initial choice, [i2b] not a change. [i3] So it does [i3b] not start the 60 months, [i4] and the business can still switch [i4b] before five years are up. [trap] Watch the [ti3] date trap. [p1] If members decide in 2028 to leave their 2026 C election, they wait until [p1b] January 1, 2031. [p2] Don't count five years from 2028 to [p2b] 2033, [p3] and don't switch in 2029, which is [p3b] blocked.

## When an LLC's S election breaks (breaks)

```screen
# Ineligible members __@ti1=yellow block an LLC's S election__
[left 38]
image contract 1:1 w=480
[right]
big @k1 Every member must be // __@k1b an eligible owner__
list plain
- @k2 No __@k2b=yellow corporation__ or __@k2c=yellow partnership__
- @k3 No __@k3b=yellow LLC taxed as one__
- @k4 No __@k4b=yellow nonresident alien__
--- @cls
# A __@ti1b=yellow second class of stock__ blocks S status too
buckets h=210
- @s1 ![torn-contract] __@s1b=yellow* Breaks S eligibility__
  - @s2 __@s2b=yellow Preferred returns__ on profit
  - @s3 __@s3b=yellow Special allocations__ in the agreement
- @s4 ![signing] __@s4b* Allowed__
  - @s5 Different __@s5b* voting rights__ alone
  - @s6 Same rights to cash and liquidation
--- @lose
# What if an LLC __@ti2=yellow loses S status later__?
table On Sept 1, 2027, an S-corp LLC admits a partnership | Result
- @v1 Does S status end right away? | __@v1b* Yes, on Sept 1, 2027__
- @v2 Does it revert to a default partnership? | __@v2b=yellow* No__
- @v3 How is it taxed from Sept 1 on? | __@v3b=yellow* As a C corporation__
--- @why2
# Why it stays __@ti3=yellow a corporation__
svg h=380
<trail y="180" stops="x1 190, x2 790, x3 1390" />
<g data-at="x1"><icon name="file-pen-line" x="190" y="50" size="82" /><text x="190" y="250" text-anchor="middle" font-weight="500" hl="x1b">Form 2553</text><text class="ax" x="190" y="298" text-anchor="middle">Elects corp and</text><text class="ax" x="190" y="343" text-anchor="middle">S status together</text></g>
<g data-at="x2"><icon name="user-plus" x="790" y="50" size="82" /><text x="790" y="250" text-anchor="middle" font-weight="500" hl="x2b=yellow">Ineligible owner</text><text class="ax" x="790" y="298" text-anchor="middle">Ends S status</text><text class="ax" x="790" y="343" text-anchor="middle">on that date</text></g>
<g data-at="x3"><icon name="building-2" x="1390" y="50" size="82" /><text x="1390" y="250" text-anchor="middle" font-weight="500" hl="x3b=yellow*">C corporation</text><text class="ax" x="1390" y="298" text-anchor="middle">Corp election</text><text class="ax" x="1390" y="343" text-anchor="middle">stays in effect</text></g>
```

One last trap hits S elections. First, ineligible members [ti1] block an LLC's S election upfront. [k1] Every owner must be [k1b] eligible: [k2] no [k2b] corporation or [k2c] partnership, [k3] no [k3b] LLC taxed as one, [k4] and no [k4b] nonresident alien. [cls] Second, check the operating agreement for a [ti1b] second class of stock. [s1] What [s1b] breaks S eligibility? [s2] [s2b] Preferred returns [s3] or [s3b] special allocations that split profits unevenly. [s4] What's [s4b] allowed? [s5] Different [s5b] voting rights alone, [s6] as long as rights to cash and liquidation match. [lose] Now suppose an S-corp LLC admits a partnership on September 1, 2027, and [ti2] loses S status later. [v1] S status ends [v1b] on September 1, 2027. [v2] Does it revert to a partnership? [v2b] No! [v3] From September 1 on, it's taxed [v3b] as a C corporation. [why2] Here's why it [ti3] stays a corporation. [x1] [x1b] Form 2553 elected corporate and S status together. [x2] An [x2b] ineligible owner ends only the S election on that day. [x3] The corporate election stays alive, leaving a [x3b] C corporation.

## All of it on one screen (recap)

```screen
# How each LLC change is taxed
recap
- @r1 :user-plus: Member count changes | Default switches __@r1b* automatically__ that day
- @r2 :hand-coins: Cash to LLC vs. owner | LLC is __@r2b* tax free__; owner is __@r2c=yellow* a sale__
- @r3 :lock: Elected corp drops to one | Stays __@r3b* a corporation__, never disregarded
- @r4 :arrow-right: Into corporate status | Generally __@r4b* tax free__ under Section 351
- @r5 :flame: Out of corporate status | __@r5b=yellow* Taxable liquidation__ at both levels
- @r6 :calendar-clock: Lock-in and broken S | __@r6b* 60-month wait__; broken S turns __@r6c=yellow* C corp__
```

Here's the whole map. [r1] Default classification switches [r1b] automatically when the member count changes. [r2] Paying cash to the LLC is [r2b] tax free; paying the original owner is [r2c] a taxable asset sale. [r3] An elected corporation dropping to one member stays [r3b] a corporation. [r4] Electing into corporate status is generally [r4b] tax free under Section 351. [r5] Leaving corporate status is a [r5b] taxable liquidation at both levels. [r6] Remember the [r6b] 60-month wait after a change, and that a broken S election turns the LLC into a [r6c] C corporation.

## Where to go next (outro)

Whenever a question changes an LLC's members or files an election, trace the deemed transactions first, and the tax answer drops right out. [links] The full Limited Liability Company chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we dive straight into S corporations: who can own the stock, what trusts qualify, and how to file Form 2553 on time. [date] See you there.
