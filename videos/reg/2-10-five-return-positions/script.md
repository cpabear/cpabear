---
number: 2.10
title: Five return positions
subtitle: Take it, disclose it, or drop it, and who pays a penalty
bear: checklist
voice: Tegan
spoken: shine
links: Federal Tax Procedures: the chapter, its practice questions, and a simulation
---

## Five things on one return (hook)

```screen
# Some lines on a tax return are __@ti1 not certain__
[left 46]
image client-visit 16:9 w=640 | @ow Owen | @cl Clara
[right]
big @pos A position says, // "__@pos1 the law lets me do this__"
list plain
- @ow1 Owen owns __@ow2 Grizzly Inc.__
- @cl1 Clara is __@cl2 his CPA__
- @fi He has __@fi2* five positions__ for its return
--- @qs
# Clara asks __@ti2 two questions__ about each one
buckets h=210
- @q1 ![tax-return] What do we do with it?
  - @q1a Put it on, and __@q1b say nothing__
  - @q1c Put it on, and __@q1d tell the IRS__
  - @q1e __@q1f=yellow Leave it off__
- @q2 ![audit] What if the IRS says no?
  - @q2a Does __@q2b Grizzly Inc.__ pay a penalty?
  - @q2c Does __@q2d Clara__ pay one?
--- @five
# Here are __@ti3 the five__
cards h=180
- @f1 ![new-roof] 1. A roof ;; A big repair
- @f2 ![law-books] 2. A credit ;; A regulation // says no
- @f3 ![lost-records] 3. Travel ;; With no records
- @f4 ![boat] 4. A boat trip ;; With his family
- @f5 ![tax-shelter] 5. A shelter ;; A deal to // save tax
```

Some lines on a tax return are [ti1] not certain. [pos] Each one takes a position. It says, [pos1] the law lets me do this. And the IRS may not agree. This is [ow] Owen. [ow1] He owns [ow2] Grizzly Inc., and [cl] Clara [cl1] is [cl2] his CPA. [fi] He's come in with [fi2] five positions that he'd like to put on the company's return. [qs] Clara asks [ti2] two questions about each one. [q1] First, what do we do with it? [q1a] They can put it on the return and [q1b] say nothing. [q1c] They can put it on, and [q1d] tell the IRS. [q1e] Or they can [q1f] leave it off. [q2] And second, what if the IRS looks at it later, and says no? [q2a] Does [q2b] the company pay a penalty? [q2c] And does [q2d] Clara? [five] Here are [ti3] the five. [f1] A big repair to a roof. [f2] A tax credit that a regulation says no to. [f3] Some travel, with no records. [f4] A family trip on a boat. [f5] And a tax shelter. [title] In this video, we'll set up [rules] the rules, and then take [roof credit travel trip shelter] the five, one at a time. Then we'll see [cause] when a good reason helps, and put [all] all five side by side.

## The rules for Owen and for Clara (rules)

```screen
# First, __@ti1 how likely is it to win__?
svg h=400
<g data-at="z1"><bar x="0" y="40" width="490" class="gray" /><text x="0" y="170" font-weight="500" ring="z1p=black">Below 20%</text></g>
<g data-at="z1b"><text x="0" y="236">No reasonable basis</text></g>
<g data-at="z1c"><text x="0" y="316" font-weight="500" hl="z1c+0.2=yellow">Leave it off</text></g>
<g data-at="z2"><bar x="510" y="40" width="480" class="green" /><text x="510" y="170" font-weight="500" ring="z2p=black">20% to 40%</text></g>
<g data-at="z2b"><text x="510" y="236">Reasonable basis</text></g>
<g data-at="z2c"><text x="510" y="316" font-weight="500" hl="z2c+0.2">Tell the IRS</text></g>
<g data-at="z3"><bar x="1010" y="40" width="490" class="dark" /><text x="1010" y="170" font-weight="500" ring="z3p=black">Over 40%</text></g>
<g data-at="z3b"><text x="1010" y="236">Substantial authority</text></g>
<g data-at="z3c"><text x="1010" y="316" font-weight="500" hl="z3c+0.2">Say nothing</text></g>
text @th These percentages are only __@th2=yellow rules of thumb__
--- @co
# The company's penalty: __@ti2 20% of the missing tax__
table Two ways to get it | What it means
- @n1 __@n1+0.2 Negligence__ | @n1b Somebody was careless, or __@n1c kept no records__ ;; __@n1d=yellow Any amount__ counts
- @n2 __@n2+0.2 Substantial understatement__ | @n2b Too much tax is missing ;; For a corporation, usually __@n3b over 10%__ of the correct tax
--- @ln
# Grizzly Inc.'s line is __@ln1 at $20,000__
stack @e1 max=200000 The correct tax: __@e1b $200,000__
- @e2 green 20000 ((@e3 $20,000)) ;; The line, __@e2b at 10%__
- gray 180000 
list plain
- @e4 Never under __@e4b $10,000__, and never over __@e4c $10 million__
--- @cp
# Clara has __@ti3 a penalty of her own__
table Her fee is __@fe $6,000__ | Part of the fee | But at least | She pays
- @p1 The position was too weak | @p1a 50%, so __@p1b $3,000__ | @p1c $1,000 | @p1d ((@p1d+0.2=black $3,000))
- @p2 She broke the rules on purpose, // or did not care about them | @p2a 75%, so __@p2b $4,500__ | @p2c $5,000 | @p2d ((@p2d+0.2=black $5,000))
```

What they can do depends on [ti1] how likely the company is to win, if the IRS took it to court. [z1] Below [z1p] about 20%, [z1b] a position has no reasonable basis, so [z1c] you leave it off. [z2] From there to [z2p] about 40%, [z2b] it has a reasonable basis. You can take it, but you have to [z2c] tell the IRS. [z3] And over [z3p] about 40%, [z3b] it has substantial authority, so you can take it and [z3c] say nothing. [th] These are only [th2] rules of thumb. [co] Now, the company's penalty. It's [ti2] 20% of the missing tax, and a company can get it in two ways. [n1] One is negligence. [n1b] Somebody was careless, or [n1c] kept no records, and then [n1d] any amount counts. [n2] The other is a substantial understatement. [n2b] That means that too much tax is missing. For a corporation, it's usually [n3b] over 10% of the correct tax. [ln] So where's the line for [ln1] Grizzly? [e1] Its correct tax is [e1b] $200,000, [e2] and [e2b] 10% of that [e3] is $20,000. [e4] The line is never under [e4b] $10,000, and never over [e4c] $10 million. [cp] Clara has [ti3] a penalty of her own. It goes by her fee, which is [fe] $6,000. [p1] If the position was too weak, [p1a] it's half of the fee, [p1b] $3,000, [p1c] but at least $1,000. [p1d] So she'd pay $3,000. [p2] If she broke the rules on purpose, or didn't care about them, [p2a] it's 75%. That's [p2b] $4,500, [p2c] but it's at least $5,000. [p2d] So she'd pay the $5,000.

## The roof: take it, and say nothing (roof)

```screen
# 1. Grizzly Inc. repairs __@ti1 the roof of its store__
[left 38]
image new-roof 1:1 w=480
[right]
big @a1 It paid __@a1b $100,000__
list plain
- @a2 Owen wants to deduct it // __@a2b all this year__
- @a3 At 21%, that saves // __@a3b $21,000__ of tax
- @a4 That is over __@a4b=yellow the $20,000 line__
--- @wg
# Clara puts __@ti2 the law__ on the scale
buckets h=190
- @b1 ![three-folders] For the deduction
  - @b1a A __@b1a+0.3 revenue ruling__ from the IRS
  - @b1b __@b1b+0.3 Two court cases__
- @b2 ![form] Against it
  - @b2a An opinion from // __@b2a+0.3 the Tax Court__
- @b3 ![notes] __@b3c=yellow Not on the scale__
  - @b3a A chapter in __@b3a+0.3=yellow a tax book__
  - @b3b A letter from __@b3b+0.3=yellow Owen's lawyer__
--- @vd
# About 45% is __@ti3 enough__
svg h=390
<bar x="0" y="150" width="490" class="gray" /><text x="0" y="284" font-weight="500">Below 20%</text><text x="0" y="340">Leave it off</text>
<bar x="510" y="150" width="480" class="green" /><text x="510" y="284" font-weight="500">20% to 40%</text><text x="510" y="340">Tell the IRS</text>
<bar x="1010" y="150" width="490" class="dark" /><text x="1010" y="284" font-weight="500">Over 40%</text><text x="1010" y="340" hl="c2*">Say nothing</text>
<g data-at="c1"><path d="M1100 86V142" stroke="var(--text)" stroke-width="4" /><text x="1100" y="62" text-anchor="middle" font-weight="500" ring="c1+0.3=black">About 45%</text></g>
text @c3 If the IRS says no: the tax and interest, and __@c3b* no penalty for anybody__
```

Position one. Grizzly repaired [ti1] the roof of its store, [a1] and it paid [a1b] $100,000. [a2] Owen wants to deduct it [a2b] all this year, as a repair. [a3] At a tax rate of 21%, that saves [a3b] $21,000. [a4] And that's over [a4b] the $20,000 line. [wg] So Clara puts [ti2] the law on the scale. [b1] For the deduction, there's [b1a] a revenue ruling from the IRS, and [b1b] two court cases. [b2] Against it, there's [b2a] one opinion from the Tax Court. [b3] Owen also brings [b3a] a chapter in a tax book, and [b3b] a letter from his lawyer. Those [b3c] don't go on the scale. They're about the law, but they aren't the law. [vd] Clara thinks that the company would win [c1] about 45% of the time. That's less than half, but it's [ti3] enough. It has substantial authority. [c2] So they put it on the return and say nothing. [c3] If the IRS says no one day, the company pays the tax, with interest. But there's [c3b] no penalty for anybody.

## The credit: take it, and tell the IRS (credit)

```screen
# 2. A regulation __@ti1=yellow says no__ to this credit
[left 38]
image law-books 1:1 w=480
[right]
big @a1 A tax credit of __@a1b $25,000__
list plain
- @a2 A Treasury regulation // __@a2b=yellow does not allow it__
- @a3 Clara thinks that // __@a3b the regulation may be wrong__
- @a4 She gives it __@a4b 1 chance in 4__
--- @zn
# About 25% means __@ti2 telling the IRS__
svg h=390
<bar x="0" y="150" width="490" class="gray" /><text x="0" y="284" font-weight="500">Below 20%</text><text x="0" y="340">Leave it off</text>
<bar x="510" y="150" width="480" class="green" /><text x="510" y="284" font-weight="500">20% to 40%</text><text x="510" y="340" hl="d2*">Tell the IRS</text>
<bar x="1010" y="150" width="490" class="dark" /><text x="1010" y="284" font-weight="500">Over 40%</text><text x="1010" y="340">Say nothing</text>
<g data-at="d1"><path d="M640 86V142" stroke="var(--text)" stroke-width="4" /><text x="640" y="62" text-anchor="middle" font-weight="500" ring="d1+0.3=black">About 25%</text></g>
--- @fm
# Which form __@ti3 tells the IRS__?
buckets h=210
- @k1 ![form] Form 8275
  - @k1a The law __@k1b is not clear__
- @k2 ![law-books] Form 8275-R
  - @k2a A __@k2b regulation__ says no
  - @k2c So __@k2d* this credit__ needs it
--- @sv
# What does __@ti4 the form save__?
table If the IRS takes back the $25,000 | With Form 8275-R | Without it
- @t1 Grizzly Inc.'s penalty, at __@t1c 20%__ | @t1a __@t1a+0.2* $0__ | @t1b ((@t1b+0.3=black $5,000))
- @t2 Clara's penalty | @t2a __@t2a+0.2* $0__ | @t2b ((@t2b+0.3=black $3,000))
text @t3 Clara has to __@t3b tell Owen__ about the penalty, and about the form
```

Position two is [a1] a tax credit of [a1b] $25,000. [a2] A Treasury regulation [ti1] says no. It [a2b] doesn't allow it. [a3] But Clara reads the law that Congress wrote, and she thinks that [a3b] the regulation may be wrong. [a4] She'd give the company [a4b] one chance in four. [zn] One in four is [d1] 25%. That's above a reasonable basis, and below substantial authority. [d2] So the company can take the credit, but it has to [ti2] tell the IRS. [fm] There are two forms that [ti3] do that. [k1] Form 8275 is for when [k1a] the law [k1b] isn't clear. [k2] Form 8275-R is for when [k2a] a [k2b] regulation says no. R is for regulation. [k2c] So [k2d] this credit needs the one with the R. [sv] And what does [ti4] the form save? Say that the IRS takes the credit back. [t1] With the form, the company's penalty is [t1a] zero. Without it, the $25,000 is over the line, so it pays [t1c] 20%, and that's [t1b] $5,000. [t2] Clara pays [t2a] nothing with the form, and [t2b] $3,000 without it. [t3] And she has to [t3b] tell Owen all of this, the penalty and the form that takes it away.

## The travel: no records, so leave it off (travel)

```screen
# 3. Where are __@ti1=yellow the records__ for this travel?
[left 38]
image lost-records 1:1 w=480 | @ow Owen
[right]
big @a1 It cost __@a1b $50,000__
list plain
- @a2 It would save __@a2b $10,500__ of tax
- @ow There are __@a3b=yellow no receipts__
- @a4 Nobody wrote down // __@a4b=yellow who they met, or why__
--- @id
# Owen has two ideas, and __@ti2=yellow neither one works__
buckets h=190
- @b1 ![form] "Let's file the form"
  - @b1a It explains __@b1b a question of law__
  - @b1c It __@b1d=yellow cannot replace a record__
- @b2 ![calculator-tape] "Let's estimate it"
  - @b2a A court may allow that: // __@b2b the Cohan rule__
  - @b2c But __@b2d=yellow never for travel__, // business gifts, or cars
--- @un
# It is under the line, and __@ti3=yellow there is still a penalty__
stack max=30000 Missing tax
- @d1 gray 10500 __@d1b $10,500__ ;; The travel
- @d2 (mark) 20000 The line: $20,000
list plain
- @d3 No records means __@d3b negligence__, for __@d3c=yellow any amount__
eq @e1 $10,500 × 20% | @e2 = ((@e2+0.3=black $2,100))
--- @lv
# So Clara __@ti4 leaves it off__
[left 38]
image signing-no 1:1 w=480 | @cl Clara
[right]
list plain
- @g1 She can usually // __@g1b trust what a client says__
- @g2 If something looks wrong, // __@g2b she has to ask__
big @g3 If she signs it anyway: // __@g3b=yellow at least $3,000__
```

Position three. Grizzly's managers spent [a1] [a1b] $50,000 on travel. [a2] Deducting that would save [a2b] $10,500 of tax. But [ti1] where are the records? [ow] Owen finds [a3b] no receipts, [a4] and nobody wrote down [a4b] who they met, or why. [id] He has two ideas, and [ti2] neither one works. [b1] The first is to file the form. [b1a] But the form is for [b1b] a question of law. [b1c] It [b1d] can't replace a record. [b2] The second is to estimate it. [b2a] For some business expenses, a court may allow that. It's called [b2b] the Cohan rule, after an old case. [b2c] But it's [b2d] never for travel, business gifts, or things like cars. [un] Now, [d1] the missing tax is only [d1b] $10,500, [d2] and that's under the $20,000 line. So is the company safe? No, [ti3] there's still a penalty. [d3] Having no records is [d3b] negligence, and that works for [d3c] any amount. [e1] So it's 20% of $10,500, [e2] and that's $2,100. [lv] So [cl] Clara [ti4] leaves it off. [g1] She can usually [g1b] trust what a client says. [g2] But if something looks wrong, [g2b] she has to ask, and here, there's no proof. [g3] If she signed it anyway, she'd pay [g3b] at least $3,000.

## The boat trip: weak, or false? (trip)

```screen
# 4. Was this __@ti1 a business trip__?
[left 38]
image boat 1:1 w=480 | @ow Owen
[right]
big @a1 A week on a boat: __@a1b $40,000__
list plain
- @a2 Owen took __@a2b his family__
- @a3 They talked about work // __@a3b at dinner, one night__
- @a4 It would save __@a4b $8,400__ of tax
--- @no
# Under 5% is __@ti2=yellow no reasonable basis__
svg h=390
<bar x="0" y="150" width="490" class="gray" /><text x="0" y="284" font-weight="500">Below 20%</text><text x="0" y="340" hl="c2=yellow">Leave it off</text>
<bar x="510" y="150" width="480" class="green" /><text x="510" y="284" font-weight="500">20% to 40%</text><text x="510" y="340">Tell the IRS</text>
<bar x="1010" y="150" width="490" class="dark" /><text x="1010" y="284" font-weight="500">Over 40%</text><text x="1010" y="340">Say nothing</text>
<g data-at="c1"><path d="M110 86V142" stroke="var(--text)" stroke-width="4" /><text x="110" y="62" text-anchor="middle" font-weight="500" ring="c1+0.3=black">Under 5%</text></g>
text @c3 Circular 230: Clara __@c3b=yellow may not sign it__, with or without a form
eq @c4 $8,400 × 20% | @c5 = ((@c5+0.3=black $1,680))
--- @fr
# What if the bill says __@ti3=yellow "office rent"__?
[left 46]
doc Invoice ;; To Grizzly Inc.
- @i1 For | __@i1b=yellow Office rent__
- @i2 Amount | $40,000
[right]
big @i3 It is not weak now. // It is __@i3b=yellow a lie__
list plain
- @i4 The penalty for fraud: __@i4b 75%__
eq @i5 $8,400 × 75% | @i6 = ((@i6+0.3=black $6,300))
text @i7 Clara, if she helps: __@i7b=yellow $5,000__
--- @rl
# It has __@ti4 really happened__
[left 38]
image hotel-beds 1:1 w=480
[right]
big @j1 The 1980s: the owners of // __@j1b a group of New York hotels__
list plain
- @j2 They were redoing // __@j2b their own house__
- @j3 And their businesses // __@j3b=yellow paid for it__
--- @h0
# What did __@h00 the invoices__ say?
table What they bought for their house | What the invoice said
- @h1 Four pieces of jade art: __@h1b $500,000__ | @h1c __@h1c+0.3=yellow Antique furniture__ for hotels
- @h2 A stereo | @h2b __@h2b+0.3=yellow A security system__ for an office building
text @h3 One of the owners was convicted of __@h3b=yellow tax evasion__
small United States v. Helmsley, federal appeals court in New York, 1991
```

Position four is [ti1] a week on a boat, [a1] for [a1b] $40,000. [a2] Owen took [a2b] his family. [a3] They talked about work [a3b] at dinner, one night, so [ow] he'd like to call it a business trip. [a4] That would save [a4b] $8,400 of tax. [no] Clara gives it [c1] less than 5%. So there's [ti2] no reasonable basis, and [c2] it has to stay off the return. [c3] Circular 230, the Treasury's rules for tax advisers, says that [c3b] she may not sign it, even with a form. [c4] If the company did it anyway, the penalty would be 20% of $8,400, [c5] or $1,680. [fr] Then Owen has an idea. What if the bill just says [ti3] [i1] [i1b] office rent, [i2] for $40,000? [i3] Well, now it isn't a weak position anymore. It's [i3b] a lie. [i4] That's fraud, and the penalty for that is [i4b] 75%. [i5] On $8,400, [i6] that's $6,300. [i7] And if Clara helped him, she'd be breaking the rules on purpose, so she'd pay [i7b] $5,000. [rl] And this has [ti4] really happened. [j1] In the 1980s, there was a couple who owned [j1b] a group of New York hotels. [j2] They were redoing [j2b] their own house, [j3] and they had their businesses [j3b] pay for it. [h0] So what did [h00] the invoices say? [h1] They bought four pieces of jade art for [h1b] $500,000, and [h1c] that became antique furniture, for hotels. [h2] They bought a stereo, and [h2b] that became a security system, for an office building. [h3] One of the owners was convicted of [h3b] tax evasion, and in 1991, an appeals court agreed.

## The tax shelter: new rules (shelter)

```screen
# 5. This deal is __@ti1 there to save tax__
[left 38]
image tax-shelter 1:1 w=480
[right]
big @a1 A tax shelter: avoiding tax is // __@a1b a big part of the purpose__
list plain
- @a2 A loss of __@a2b $120,000__, on paper
- @a3 It would save __@a3b $25,200__ of tax
- @a4 The IRS has it __@a4b=yellow on a list__ // of tax avoidance schemes
--- @nr
# At 45%, a shelter is __@ti2=yellow not like the roof__
table Chance of winning: __@b0 45%__ | The roof | The shelter
- @b1 Can Clara sign it? | __@b1a Yes__ | @b1b __@b1b+0.2=yellow No__ ;; She needs over 50%
- @b2 Is the company safe? | __@b2a Yes__ | @b2b __@b2b+0.2=yellow No__ ;; No percentage is enough
- @b3 Does Form 8275 help? | __@b3a Not needed__ | @b3b __@b3b+0.2=yellow No__
--- @rp
# A deal on the list goes on __@ti3 Form 8886__
table If the shelter loses | Rate | On $25,200 of tax
- @c1 It was on Form 8886 | @c1a 20% | @c1b ((@c1b+0.2=black $5,040))
- @c2 It was not | @c2a __@c2a+0.2=yellow 30%__ | @c2b ((@c2b+0.2=black $7,560))
text @c3 And __@c3b=yellow a separate penalty__ for leaving out the form
```

Position five is a deal that's [ti1] there to save tax. [a1] It's called a tax shelter, and avoiding tax is [a1b] a big part of its purpose. [a2] The promoter, who sells it, promises a loss of [a2b] $120,000, but only on paper. [a3] That would save [a3b] $25,200 of tax. [a4] And the IRS has this kind of deal [a4b] on a list of tax avoidance schemes. [nr] Clara gives it [b0] 45%, the same as the roof. But a shelter is [ti2] not like the roof. [b1] She [b1a] could sign that one. [b1b] For a shelter, she has to believe that it's more likely than not to win, so over 50%. [b2] The roof was [b2a] safe from the company's penalty. [b2b] For a shelter, no percentage is enough. [b3] And the roof [b3a] didn't need a form. [b3b] Here, Form 8275 doesn't help at all. [rp] But there's a form that they'd have to file. A deal on that list goes on [ti3] Form 8886, no matter how sure you are. [c1] Say it loses. If it was on the form, [c1a] the penalty is 20%, [c1b] $5,040. [c2] If it wasn't, [c2a] it goes up to 30%, [c2b] $7,560. [c3] And there's [c3b] a separate penalty for leaving out the form. So Clara tells Owen to stay out of it.

## When does a good reason help? (cause)

```screen
# __@ti1 Reasonable cause__ can take a penalty away
big @r0 A __@r0a good reason__, and __@r0b good faith__
table "I trusted ..." | Does it help Owen?
- @r1 Clara, and he __@r1a told her everything__ | @r1b __@r1b+0.2* Yes__
- @r2 Clara, but he __@r2a hid the missing records__ | @r2b __@r2b+0.2=yellow No__
- @r3 The promoter, who __@r3a earns money on the deal__ | @r3b __@r3b+0.2=yellow No__
--- @hd
# In two places, a good reason is __@ti2=yellow not enough__
buckets h=190
- @s1 ![fake-receipt] Fraud
  - @s1a Nobody can __@s1b=yellow lie in good faith__
- @s2 ![tax-shelter] A corporation's tax shelter
  - @s2a It needs __@s2b substantial authority__
  - @s2c And a belief that it is __@s2d over 50%__
  - @s2e Here, also __@s2f Form 8886__
```

There's one more way out of a penalty. It's called [ti1] reasonable cause. [r0] You need [r0a] a good reason for the mistake, and [r0b] good faith, so you really tried to get it right. Most people say, I trusted my adviser. Does that help? [r1] If Owen trusted Clara, and [r1a] told her everything, [r1b] yes. [r2] If he trusted her, but [r2a] hid the missing records, [r2b] no. [r3] And if he trusted the promoter, who [r3a] earns money on the deal, [r3b] no. [hd] And in two places, a good reason [ti2] isn't enough. [s1] One is fraud. [s1a] Nobody can [s1b] lie in good faith. [s2] The other is a corporation's tax shelter. [s2a] It also needs [s2b] substantial authority, [s2c] and the company has to believe that its chance is [s2d] over 50%. [s2e] And since this deal is on the list, it has to be on [s2f] Form 8886, too.

## All five, side by side (all)

```screen
# __@ti1 All five__, side by side
table Position | What to do | If Owen did it his way
- @x1 1. The roof, 45% | @x1a __@x1a+0.2* Say nothing__ | @x1b No penalty
- @x2 2. The credit, 25% | @x2a __@x2a+0.2* Form 8275-R__ | @x2b Without it, __@x2c $5,000__
- @x3 3. The travel, no records | @x3a __@x3a+0.2=yellow Leave it off__ | @x3b __@x3b+0.2 $2,100__
- @x4 4. The boat trip, under 5% | @x4a __@x4a+0.2=yellow Leave it off__ | @x4b __@x4b+0.2 $1,680__, or __@x4c $6,300__ for a lie
- @x5 5. The shelter, 45% | @x5a __@x5a+0.2=yellow Stay out of it__ | @x5b __@x5b+0.2 $5,040__, or __@x5c $7,560__
small @x6 These are the company's penalties. Clara has __@x6b her own__
```

So here are [ti1] all five. [x1] The roof, at 45%: [x1a] say nothing, and there's [x1b] no penalty. [x2] The credit, at 25%: [x2a] file Form 8275-R. [x2b] Without it, [x2c] $5,000. [x3] The travel has no records, so [x3a] leave it off. [x3b] Owen's way, $2,100. [x4] The boat trip: [x4a] leave it off, too. [x4b] It's $1,680, or [x4c] $6,300 for a lie. [x5] And the shelter: [x5a] stay out of it. [x5b] It's $5,040, or [x5c] $7,560 if nobody told the IRS. [x6] And on top of that, Clara has [x6b] her own.

## Five return positions, in six lines (recap)

```screen
# What do you do with a position?
recap
- @r1 :scale: Over about 40% | Take it, and __@k1* say nothing__
- @r2 :file-text: About 20% to 40% | Take it, and __@k2* tell the IRS__
- @r3 :ban: Below about 20% | __@k3=yellow* Leave it off__
- @r4 :folder-x: No records | __@k4=yellow* No form helps__
- @r5 :umbrella: A tax shelter | The CPA needs __@k5* over 50%__
- @r6 :shield-check: Reasonable cause | Tell a good adviser __@k6* everything__
```

Here's the whole thing. [r1] With substantial authority, take the position, and [k1] say nothing. [r2] With only a reasonable basis, take it, and [k2] tell the IRS. [r3] With less than that, [k3] leave it off. [r4] If there are no records, [k4] no form helps. [r5] For a tax shelter, the CPA needs [k5] more than 50%. [r6] And reasonable cause is for somebody who told a good adviser [k6] everything.

## Where to go next (outro)

[links] So before you sign a return, don't only ask what the client wants to deduct. Ask how likely it is to win, and where the proof is. [next] In the next video, somebody offers to buy a client's business, and asks the CPA for three years of papers. We'll see what the CPA may hand over. [date] Take your time.
