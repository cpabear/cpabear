---
number: 12.5
title: Limited partners: // debt, risk, and passive losses
subtitle: One loss, two loans, and the part that has to wait
bear: lantern
voice: Boyd
spoken: shine
links: Limited Partnership: the chapter, its practice questions, and a simulation
---

## An owner who stays out of it (hook)

```screen
# A limited partner __@ti1 puts in the money__
[left 38]
image stake 1:1 w=500
[right]
big @a1 She __@a1b does not run__ the business
list plain
- @a2 She can usually lose __@a2b* only what she put in__
- @a3 In a bad year, she gets __@a3b a share of the loss__
- @a4 But some of it may __@a4b=yellow* have to wait__
--- @ep
# Enterprise Products is __@ti2 a limited partnership__
logo enterprise-products
[left 38]
image shares 1:1 w=460
[right]
big @ep1 Its units __@ep1b trade on an exchange__
text @ep2 A loss from it // __@ep2b=yellow* cannot offset a salary__
small Enterprise Products, Form S-3, 2026
--- @exc
# What can __@ti3 the loss__ offset?
buckets h=230
- @ex1 ![share-price] Traded on an exchange
  - @ex1 Income from // __@ex1b=yellow that same partnership__
- @ex2 ![stake] Not traded, like ours
  - @ex2 __@ex2b* Passive income__ // from other places, too
```

A limited partner is an owner who [ti1] puts in money, and [a1] who usually [a1b] doesn't run the business. [a2] If the business fails, she can usually lose [a2b] only what she put in. [a3] In a bad year, she gets [a3b] a share of the loss, which can lower her taxes. [a4] But some of it may [a4b] have to wait. [ep] Here's a very big one. Enterprise Products is [ti2] a limited partnership, [ep1] and its units [ep1b] trade on an exchange, the way stock does. [ep2] It tells its investors that a loss from it [ep2b] can't offset a salary. [exc] What can [ti3] it offset? [ex1] For a partnership traded on an exchange, it's only income from [ex1b] that same partnership. [ex2] Ours won't be traded, so its losses can go a little further, to [ex2b] passive income from other places. [title] In this video, we'll [meet] meet one limited partner, and see [loans] which loans are hers, [basis] what they do to her basis, and why basis [risk] isn't the same as being at risk. Then we'll do [passive] the passive rule, [allow] a break that she can't use, and [hours] the work that could change her answer. And at the end, we'll see [later] when the part that waited comes off.

## A fire station with two owners (meet)

```screen
# Two partners buy __@ti1 an old fire station__
cards h=320
- @wal ![walter] __@wal+0.2 Walter__ ;; General partner. // He __@run runs the place__
- @rac ![rachel] __@rac+0.2 Rachel__ ;; Limited partner. // She __@rad hosts a radio show__
--- @kp
# They rent it to __@ti2 four artists__
[left 38]
image firehouse 1:1 w=500
[right]
big @kp1 Kodiak Partners LP
list plain
- @kp5 A __@kp5b limited partnership__ owns it
- @kp6 The artists use it __@kp6b as studios__
--- @own
# They __@ti3* share everything__ this way
stack @own2 max=100 Cash that they put in: $100,000
- @kp2 gray 40 __@kp2b $40,000__ ;; Walter, 40%
- @kp3 green 60 __@kp3b $60,000__ ;; Rachel, 60%
text @kp4 The rest of the price __@kp4b is borrowed__
```

[wal] Walter and [rac] Rachel buy [ti1] an old fire station. Walter's the general partner. He [run] runs the place, and he can owe its debts himself. Rachel's the limited partner. She [rad] hosts a radio show, and she leaves the building to Walter. [kp] They rent it to [ti2] four artists. [kp1] The owner on paper is Kodiak Partners LP, [kp5] and LP stands for [kp5b] limited partnership. [kp6] The artists use the rooms [kp6b] as studios. [own] [own2] The two partners put in $100,000. [kp2] Walter put in [kp2b] $40,000, which is 40%, [kp3] and Rachel put in [kp3b] $60,000. That's 60%, and they [ti3] share everything this way, profits and losses. [kp4] That doesn't buy a fire station, so the partnership [kp4b] borrowed the rest.

## Which loans are hers? (loans)

```screen
# If the business cannot pay, __@ti1 who has to__?
buckets h=230
- @rec ![builder] __@recb* Recourse__ loan
  - @rec1 The lender can make // __@rec1b a partner__ pay
  - @rec2 It belongs to // __@rec2b whoever would pay it__
  - @rec3 Usually __@rec3b the general partner__
- @non ![bank] __@nonb* Nonrecourse__ loan
  - @non1 The lender can take // __@non1b only the property__
  - @non2 All of the partners // __@non2b share it__
--- @rf
# The roof loan is __@ti2 all Walter's__
svg h=640
<g data-at="rf"><picture name="builder" x="180" y="250" width="270" height="240" /><text x="180" y="312" text-anchor="middle" font-weight="500">Roof loan, $50,000</text><text class="ax" x="180" y="360" text-anchor="middle" hl="rfk">Recourse</text></g>
<road y="140" from="370" to="960" class="green" data-at="rfw" />
<g data-at="rf"><picture name="walter" x="1090" y="255" width="220" height="240" /><text x="1230" y="134" font-weight="500">Walter</text></g><text class="ax" x="1230" y="184" data-at="rfw" hl="rfa">Would pay $50,000</text>
<g data-at="rf"><picture name="rachel" x="1090" y="595" width="220" height="240" /><text x="1230" y="474" font-weight="500">Rachel</text></g><text class="ax" x="1230" y="524" data-at="rfr" hl="rfn=yellow">Would pay $0</text>
--- @mo
# The mortgage belongs to __@ti3 both of them__
svg h=640
<g data-at="mo"><picture name="bank" x="180" y="410" width="270" height="240" /><text x="180" y="472" text-anchor="middle" font-weight="500">Mortgage, $300,000</text><text class="ax" x="180" y="520" text-anchor="middle" hl="mok">Nonrecourse</text></g>
<road curve="350 270 530 270 630 140 960 140" data-at="mow" />
<road curve="350 330 530 330 630 480 960 480" class="green" data-at="mor" />
<g data-at="mo"><picture name="walter" x="1090" y="255" width="220" height="240" /><text x="1230" y="134" font-weight="500">Walter</text></g><text class="ax" x="1230" y="184" data-at="mow" hl="mo4">40%: $120,000</text>
<g data-at="mo"><picture name="rachel" x="1090" y="595" width="220" height="240" /><text x="1230" y="474" font-weight="500">Rachel</text></g><text class="ax" x="1230" y="524" data-at="mor" hl="mo6">60%: $180,000</text>
```

For each loan, ask one question. If the business can't pay, [ti1] who has to? [rec] With [recb] a recourse loan, [rec1] the lender can make [rec1b] a partner pay. [rec2] So the loan belongs to [rec2b] whoever would pay it. In a limited partnership, [rec3] that's usually [rec3b] the general partner. [non] With [nonb] a nonrecourse loan, [non1] the lender can take [non1b] only the property behind it, [non2] so all of the partners [non2b] share it, the way they share profits. Kodiak Partners has one of each. [rf] First, it borrowed $50,000 to fix the roof, and that loan is [rfk] recourse. [rfw] If the partnership can't pay, the lender will ask Walter [rfa] for all of it. [rfr] It can't ask Rachel [rfn] for anything. So the roof loan is [ti2] all Walter's. [mo] Then there's the mortgage, $300,000, and that one's [mok] nonrecourse. The bank can take the building, and nothing else. So it belongs to [ti3] both of them. [mow] Walter's 40% is [mo4] $120,000. [mor] And Rachel's 60% is [mo6] $180,000. She'll never have to pay it, but it counts for her.

## What the loans do to her basis (basis)

```screen
# __@ti1 Each partner's basis__
table Outside basis | Walter | Rachel
- @c Cash | __@c1 $40,000__ | __@c2 $60,000__
- @r Share of the roof loan | __@r1 50,000__ | __@r2 0__
- @m Share of the mortgage | __@m1 120,000__ | __@m2 180,000__
- (total) @t Basis | __@t1 $210,000__ | ((@t2 $240,000))
--- @mst
# Most of it is __@ti4* a loan she will not have to pay__
stack @mst max=240 Rachel's basis: $240,000
- @ms1 green 60 __@ms1b $60,000__ ;; Cash she put in
- @ms2 gray 180 __@ms2b $180,000__ ;; Her share of the mortgage
--- @dn
# When a loan is paid, basis __@ti2 goes down__
bridge h=400 $
- @dn1 (start) Rachel's basis | ((@dn1b=black 240000))
- @dn2 60% of $50,000 paid | ((@dn2b=black -30000))
- @dn3 (total) New basis | ((@dn3b 210000))
text @dn4 The $30,000 counts as __@dn4b=yellow* cash paid to her__
--- @ls
# Now the year goes __@ti3=yellow badly__
[left 38]
image art-studio 1:1 w=500
[right]
big @ls1 A loss of __@ls1b $150,000__ for 2026
list plain
- @ls2 Rachel's 60% is __@ls2b* $90,000__
- @ls3 The first limit is __@ls3b her basis__
- @ls4 $90,000 is under $240,000, // so __@ls4b* all of it passes__
```

Those shares go into [ti1] each partner's basis. That's what a partner has in the business, for tax. [c] Start with the cash, [c1] 40,000 for Walter, and [c2] 60,000 for Rachel. [r] Add the roof loan. That's [r1] 50,000 for him, and [r2] nothing for her. [m] Then the mortgage, [m1] 120,000, and [m2] 180,000. [t] So Walter's basis is [t1] $210,000, and Rachel's is [t2] $240,000. [mst] But look at what's in there. [ms1] She put in [ms1b] only $60,000 herself. [ms2] The other [ms2b] $180,000 is [ti4] a loan that she won't have to pay herself. [dn] It works the other way, too. When a loan is paid, her basis [ti2] goes down. [dn1] Say she has [dn1b] 240,000, and the partnership pays the bank $50,000. [dn2] Her 60% of that is [dn2b] $30,000, [dn3] so she's down to [dn3b] $210,000. [dn4] The law treats that as [dn4b] cash paid to her. But let's say it hasn't happened yet. [ls] In 2026, two studios are empty, the wiring needs repairs, and the year goes [ti3] badly. [ls1] Kodiak Partners loses [ls1b] $150,000. [ls2] Rachel's 60% is [ls2b] $90,000. [ls3] The first limit is [ls3b] her basis, [ls4] and that's far more, so [ls4b] all of it passes.

## Basis is not the same as at risk (risk)

```screen
# At risk is what she __@ti1* could really lose__
table Does it count? | In basis | At risk
- @k1 Her own cash | __@k1a Yes__ | __@k1b Yes__
- @k2 A loan she would have to pay | __@k2a Yes__ | __@k2b Yes__
- @k3 An ordinary nonrecourse loan | __@k3a Yes__ | __@k3b=yellow* No__
--- @qn
# A mortgage from a bank __@ti2 does count__
[left 38]
image scale 1:1 w=460
[right]
list numbers
- @q1 It was borrowed to __@q1b hold real estate__
- @q2 It came from __@q2b* a commercial lender__, // like a bank, or from a government
- @q3 The real estate __@q3b secures it__
- @q4 It cannot be turned // into __@q4b a share of the business__
text @q5 __@q5b* Qualified nonrecourse financing__
--- @sl
# What if __@ti3 the seller__ made the loan?
[left 38]
image seller-loan 1:1 w=500
[right]
big @sl1 The old owner of the station lends // the same __@sl1b $300,000__
list plain
- @sl2 It is still nonrecourse, // so __@sl2b basis is the same__
- @sl3 But a seller is __@sl3b=yellow* not a lender like that__
--- @two
# One loss, and __@ti4 two answers__
stack @t0 max=240 The bank's loan
- @t0a green 60 __@t0a+0.6 $60,000__ ;; Cash, at risk
- @t0m green 180 __@t0b $180,000__ ;; Mortgage, at risk
- (mark) @t1 90 Her loss, $90,000
stack @t2 max=240 The seller's loan
- @t2 green 60 __@t2b $60,000__ ;; Cash, at risk
- @t2m (hatch) 180 $180,000 ;; Mortgage, not at risk
- (mark) @t3 90 Her loss, $90,000
text @t4 With the seller's loan, __@t4b=yellow* $30,000 stops here__
```

The second limit is the amount at risk. That's what she [ti1] could really lose. [k1] Her own cash counts [k1a] in both places, [k1b] because it could all be gone. [k2] A loan that she'd have to pay herself counts [k2a] in both, [k2b] too. [k3] But an ordinary nonrecourse loan is [k3a] in her basis, and [k3b] not at risk. Nobody can ask her for that money. [qn] Real estate has an exception, though. A bank's mortgage on the building usually [ti2] does count, on four conditions. [q1] It was borrowed to [q1b] hold real estate. [q2] It came from [q2b] a commercial lender, or from a government. [q3] The real estate [q3b] secures it. [q4] And the loan can't be turned into [q4b] a share of the business. [q5] The name for that is [q5b] qualified nonrecourse financing. [sl] Now change one thing. What if it was [ti3] the seller who made the loan? [sl1] The old owner lets them pay later, [sl1b] the same $300,000, for the same building. [sl2] It's still nonrecourse, so Rachel's [sl2b] basis is the same. [sl3] But a loan from the seller [sl3b] doesn't qualify. [two] So the same loss has [ti4] two answers. [t0] Start with the bank's loan. [t0a] Her $60,000 of cash is at risk, [t0m] and so is [t0b] her $180,000 of the mortgage. [t1] So the $90,000 loss fits, with room to spare. [t2] With the seller's loan, she has [t2b] only her $60,000, [t2m] because her share of the mortgage isn't at risk. [t3] Now the loss goes past it, [t4] and $30,000 [t4b] stops right there.

## Then the passive rule (passive)

```screen
# Rachel's loss is __@ti1=yellow* passive__
[left 38]
image radio-day 1:1 w=500
[right]
big @p0 __@p0b $90,000__ gets to the third limit
list plain
- @p1 It comes from __@p1b renting out a building__
- @p2 And she is __@p2b a limited partner__
text @p3 A passive loss can offset // __@p3b* only passive income__
--- @in
# What __@ti2 passive income__ does she have?
table Rachel's income in 2026 | Amount | Passive?
- @i1 Salary from the radio station | __@i1a $70,000__ | __@i1b=yellow No__
- @i2 Dividends on her stock | __@i2a 4,000__ | __@i2b=yellow No__
- @i3 Her share of the interest // that Kodiak Partners earned | __@i3a 1,000__ | __@i3b=yellow No__
small Dividends and interest are portfolio income
--- @fe
# She also __@ti3 owns part of a ferry__
[left 38]
image ferry 1:1 w=500
[right]
list plain
- @f4 She is a limited partner there, // and __@f4b does not work on it__
- @i4 Her share of its profit: __@i4a $15,000__
- @i5 Passive income? __@i5b* Yes__
--- @cut
# So __@ti5 $15,000__ of her loss comes off
stack @f1 max=90 Her loss, with the bank's loan: $90,000
- @f2 green 15 __@f2b $15,000__ ;; Comes off now
- @f3 (hatch) 75 __@f3b=yellow* $75,000__ ;; Has to wait
--- @sb
# The same loss, __@ti4 with each lender__
table Rachel's $90,000 | Bank | Seller
- @s1 Stops at basis | $0 | $0
- @s2 Stops at risk | __@s2a 0__ | __@s2b=yellow 30,000__
- @s3 Passive, and waits | __@s3a 75,000__ | __@s3b 45,000__
- (total) @s4 Comes off in 2026 | ((@s4a $15,000)) | ((@s4b $15,000))
text @s5 The $30,000 waits for __@s5b* more money at risk__
```

Say it's the bank's loan, so [p0] all [p0b] $90,000 has passed twice. Now comes the third limit. Her loss is [ti1] passive. [p1] It comes from [p1b] renting out a building, and that's generally passive for anybody. [p2] And she's [p2b] a limited partner, and most of their losses are passive, too. [p3] A passive loss can offset [p3b] only passive income. [in] So what [ti2] passive income does Rachel have? [i1] Her salary is [i1a] $70,000. She works for that, [i1b] so no. [i2] Her stock pays [i2a] 4,000 of dividends. [i2b] No. That's portfolio income. [i3] Kodiak Partners earned some interest, and her share is [i3a] 1,000. It's the same partnership, but interest is portfolio income, too, [i3b] so no. [fe] But she also [ti3] owns part of a ferry. [f4] She's a limited partner there, and she [f4b] doesn't work on it. [i4] Her share of its profit is [i4a] $15,000. [i5] And that is [i5b] passive income. [cut] So her loss [f1] of $90,000 is cut in two. [f2] [ti5] $15,000 [f2b] comes off now, against what the ferry made. [f3] And the other [f3b] $75,000 has to wait. [sb] Let's put [ti4] both lenders side by side. [s1] Nothing stops at basis. [s2] With the bank's loan, [s2a] nothing stops at risk, but with the seller's, [s2b] $30,000 does. [s3] Then the passive rule holds [s3a] 75,000, or [s3b] 45,000. [s4] This year, she deducts [s4a] $15,000 [s4b] either way. [s5] But that $30,000 needs [s5b] more money at risk before it can move.

## The break she cannot use (allow)

```screen
# Some landlords get a __@ti1 $25,000 break__
[left 38]
image keys 1:1 w=460
[right]
big @l0 A rental loss, against __@l0b* a salary__
list plain
- @l1 They own __@l1b at least 10%__
- @l2 They __@l2b help to run it__, // like choosing the tenants
- @l3 It shrinks over __@l3a $100,000__ of modified AGI, // and is gone __@l3b at $150,000__
--- @wr
# Walter can use it, and __@ti2=yellow Rachel cannot__
cards h=300
- @wr1 ![walter] Walter ;; Owns 40%, and picks the artists. // __@wr1b* Up to $25,000__
- @wr2 ![rachel] Rachel ;; Owns 60%, as a limited partner. // __@wr2b=yellow* $0__
```

There's a break for people who rent out a building. [l0] Each year, they can take up to [ti1] $25,000 of a rental loss [l0b] against other income, like a salary. [l1] They have to own [l1b] at least 10%, [l2] and [l2b] help run it, by choosing the tenants, for example. [l3] And the break shrinks once modified AGI is over [l3a] $100,000, and it's gone at [l3b] $150,000. [wr] So who can use it here? [wr1] Walter owns 40%, and he picks the artists. If his income is low enough, he can use [wr1b] up to $25,000. [wr2] Rachel owns more than he does. But a limited partner's interest [ti2] doesn't count for this, whatever her income is, and however much she helps. She gets [wr2b] nothing.

## What if she worked there? (hours)

```screen
# Say they __@ti1 open a noodle bar__ instead
[left 38]
image noodle-bar 1:1 w=500
[right]
big @n1 Now it is __@n1b a business__, not a rental
list plain
- @n2 Walter works there __@n2b 300 hours__
- @n3 Rachel works there __@n3b 300 hours__
- @n4 Nobody works __@n4b more than they do__
--- @sm
# The same hours, and __@ti2 different answers__
table Over 100 hours, and nobody works more | Is the loss passive?
- @m5 Walter, general partner | __@m5b No__
- @m6 Rachel, limited partner | __@m6b=yellow Yes__
text @m7 She __@m7b=yellow cannot use that test__
--- @th
# A limited partner has __@ti3* three tests__, not seven
[left 34]
image hourglass 1:1 w=400
[right]
list numbers
- @h1 __@h1b More than 500 hours__ this year
- @h2 A real part in the work // in any __@h2b 5 of the last 10 years__
- @h3 A personal service, like a law firm, // and a real part in __@h3b any 3 earlier years__
--- @far
# So __@ti4=yellow 300 hours__ is not enough
stack @far2 max=500 Rachel's hours, and the first test
- @fa1 gray 300 __@fa1b 300__ ;; What she worked
- @fa2 (hatch) 200 __@fa2b=yellow* More than 200__ ;; What she still needs
```

Would it help if she worked there? For a rental, generally no. But say that they [ti1] open a noodle bar in the station instead. [n1] Now it's [n1b] a business, and its loss isn't passive for an owner who takes a real part in the work. [n2] Walter works there for [n2b] 300 hours this year. [n3] So does [n3b] Rachel, [n4] and nobody works [n4b] more than they do. [sm] You'd expect one answer for both, but there are [ti2] two. There's a test for more than 100 hours, when nobody else does more. [m5] Walter passes it, so his loss [m5b] isn't passive. [m6] For Rachel, it [m6b] still is, [m7] because a limited partner [m7b] can't use that test. [th] There are seven tests in all, and she can generally use [ti3] only three. [h1] One is [h1b] more than 500 hours this year. [h2] Another is that she took a real part in the work in [h2b] any 5 of the last 10 years. [h3] And the third is for a personal service, like a law firm, if she took a real part in [h3b] any 3 earlier years. [far] So [ti4] 300 hours isn't enough for her. [far2] The first test asks for more than 500. [fa1] She has worked [fa1b] 300, [fa2] so she'd need [fa2b] more than 200 on top of that.

## When the rest comes off (later)

```screen
# What happens to __@ti1 the $75,000__?
columns h=360 $
- (legend) gray Rachel's loss that is still waiting, at the end of the year
- @y1 2026 | ((@y1b=black 75000))
- @y2 2027 | ((@y2b=black 55000))
- @y3 2028 | ((@y3b 0))
text @y4 In 2027, __@y4c $20,000 of passive income__ // __@y4b* uses up $20,000 of the loss__
--- @sel
# It has to be __@ti3 the right kind of sale__
[left 38]
image contract 1:1 w=460
[right]
list plain
- @sel1 She sells __@sel1b* her whole interest__, // and the sale is taxable
- @sel2 The buyer is __@sel2b not related to her__
- @sel3 Then the last __@sel3a $55,000__ comes off, // even __@sel3b against her salary__
--- @eq
# Enterprise Products __@ti2 says the same__
logo enterprise-products
[left 38]
image signing 1:1 w=460
[right]
big @e1 A loss that waited // "__@e1b=line may be deducted in full__..."
text @e2 After a sale of __@e2b* the entire investment__
small Enterprise Products, Form S-3, 2026
```

Let's go back to the rented studios, and [ti1] the $75,000. [y1] At the end of 2026, [y1b] all of it is waiting. [y4] In 2027, the ferry only breaks even. But the studios are full, and Rachel's share of the profit is [y4c] $20,000. That's passive income, so it [y4b] uses up $20,000 of the old loss, [y2] and [y2b] $55,000 is left. In 2028, she sells, [y3] and there's [y3b] nothing left. [sel] But it has to be [ti3] the right kind of sale. [sel1] She sells [sel1b] her whole interest, in a taxable sale. [sel2] And the buyer [sel2b] isn't related to her. [sel3] Then the last [sel3a] $55,000 comes off, even [sel3b] against her salary. [eq] Enterprise Products [ti2] tells its investors the same thing. [e1] A loss that waited [e1b] may be deducted in full, [e2] after a sale of [e2b] the entire investment. So a passive loss isn't lost. It waits.

## The limited partner on one screen (recap)

```screen
# One limited partner, __@ti1 one loss__
recap
- @r1 :shield: Limited partner | Can usually lose __@r1b* only what she put in__
- @r2 :user-check: Recourse loan | Goes to __@r2b* whoever would pay it__
- @r3 :landmark: Nonrecourse loan | __@r3b* Shared by all__, the way they share profits
- @r4 :triangle-alert: At risk | A bank's mortgage counts, // and a __@r4b=yellow* seller's loan does not__
- @r5 :hourglass: Passive loss | Offsets __@r5b* only passive income__, // until she sells it all
- @r6 :key-round: The $25,000 break | __@r6b=yellow* Not for a limited partner__
```

Here's [ti1] the whole thing. [r1] A limited partner can usually lose [r1b] only what she put in. [r2] A recourse loan goes to [r2b] whoever would pay it, usually the general partner. [r3] A nonrecourse loan is [r3b] shared by all of them. [r4] A bank's mortgage on real estate is at risk, too, but [r4b] a loan from the seller isn't. [r5] A passive loss offsets [r5b] only passive income, until she sells it all. [r6] And the $25,000 break [r6b] isn't for her.

## Where to go next (outro)

[links] So when you see a limited partner, look at each loan first, and ask who'd have to pay it. [next] In the next video, the debt itself changes, with a new loan, a repayment, and a new partner, and we'll see what that does to everybody's basis. [date] Good work today.
