---
number: 2.1
title: How sure do you have to be: // return positions and disclosure
subtitle: A ladder with four rungs, and where you have to tell the IRS
bear: painting
voice: Boyd
spoken: shine
links: Federal Tax Procedures: the chapter, practice questions, and a simulation
---

## Claims about the law (hook)

```screen
# A return position is __@ti1 a claim about the law__
[left 38]
image tax-return 1:1 w=480
[right]
big @dd __@dd+0.3 "The law lets me deduct this"__
list plain
- @cl Most of the time, __@cl2 the law is clear__
- @nc When it is not, // __@sure* how sure__ do you have to be?
- @tel And do you have to __@tel2* tell the IRS__?
--- @ltc
# A hedge fund firm made __@ti2 a very big claim__
text @nob Two founders of Long-Term Capital had won __@nob2 the Nobel Prize__
stack @sl max=108 It sold some stock for
- @sl dark 1 ((@sl2 $1 million))
stack @ls max=108 The loss it claimed for 1997
- @ls green 106 ((@ls2 $106 million))
small Rounded, from Long Term Capital Holdings v. United States, federal court in Connecticut, 2004
--- @crt
# In 2004, a court __@ti3 threw out the loss__
[left 38]
image courthouse 1:1 w=480
[right]
big @pen It __@pen2 upheld the penalties__, too
list plain
- @op The firm said that it had // __@op1 a law firm's opinion__
- @op2 That __@op3=yellow* did not help__
```

A position on a tax return is [ti1] a claim about the law. It says, [dd] the law lets me deduct this. [cl] Most of the time, [cl2] the law is clear. [nc] But when it isn't, [sure] how sure do you have to be before you put it on the return? [tel] And do you have to [tel2] tell the IRS what you did? [ltc] A hedge fund firm in Connecticut once made [ti2] a very big claim. [nob] It was called Long-Term Capital, and two of its founders had won [nob2] the Nobel Prize in economics. [sl] It sold some stock for about [sl2] $1 million. [ls] And on its 1997 return, it claimed a loss of [ls2] $106 million. [crt] In 2004, a federal court [ti3] threw out the loss, [pen] and [pen2] upheld the penalties. [op] The firm said that it had relied on [op1] a law firm's opinion. [op2] That [op3] didn't help, and we'll see why. [title] In this video, we'll climb [ladder] a ladder with four rungs, and see [line] what you can do on each one. We'll fill in [form] the form for the IRS, and see [cannot] what it can't fix. Then we'll weigh [weigh opinion] the law, see [preparer] what changes for the CPA, and [change mistakes] try some returns.

## Four rungs on a ladder (ladder)

```screen
# Tina rebuilds __@ti1 her bakery's front wall__
[left 38]
image greta 1:1 w=500 | @gre Tina
[right]
big @w60 It costs __@w60b $60,000__
list plain
- @rep She wants to deduct it now, // __@rep2 as a repair__
- @imp The IRS may call it // __@imp2 an improvement__
- @unc The law is __@unc2=yellow not clear__ on her wall
--- @gr2
# Her CPA __@ti2 reads everything__ he can find
[left 48]
image client-visit 16:9 w=640 | @gr2 Tina | @lu Luis
[right]
big @q5 If the IRS fought it in court
list plain
- @q4 She would win about // __@q4b* 1 time in 4__
- @q6 Is that __@q6b enough__?
--- @rung
# Each standard is __@ti3 a rung on a ladder__
[left 38]
image greta-ladder 1:1 w=500
[right]
big @hi The higher you stand
list plain
- @hi1 The __@hi2 better your chance__ of winning
- @hi3 The __@hi4* safer you are__ from a penalty
--- @four
# The __@ti4 four rungs__, from the bottom up
svg h=600
<path d="M420 10V590M620 10V590" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<g data-at="nf"><path d="M424 510H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="524" text-anchor="end" ring="nf3">Over 5% to 10%</text><text x="690" y="524" font-weight="500" hl="nf2">Not frivolous</text></g>
<g data-at="rb"><path d="M424 395H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="409" text-anchor="end" ring="rb3">About 20%</text><text x="690" y="409" font-weight="500" hl="rb2*">Reasonable basis</text></g>
<g data-at="sa"><path d="M424 165H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="179" text-anchor="end" ring="sa3">About 40%</text><text x="690" y="179" font-weight="500" hl="sa2*">Substantial authority</text></g>
<g data-at="ml"><path d="M424 50H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="64" text-anchor="end" ring="ml3">Over 50%</text><text x="690" y="64" font-weight="500" hl="ml2">More likely than not</text></g>
text @thumb The percentages are __@thumb2=yellow rules of thumb__, not in the regulations
--- @gz
# Tina stands __@ti5 between two rungs__
svg h=600
<path d="M420 10V590M620 10V590" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<path d="M424 510H616M424 50H616" stroke="var(--quiet)" stroke-width="8" />
<g data-at="sa"><path d="M424 165H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="179" text-anchor="end">About 40%</text><text x="690" y="179" font-weight="500" hl="gz4">Substantial authority</text></g>
<g data-at="rb"><path d="M424 395H616" stroke="var(--text)" stroke-width="8" /><text x="360" y="409" text-anchor="end">About 20%</text><text x="690" y="409" font-weight="500" hl="gz3">Reasonable basis</text></g>
<g data-at="gz2" data-fx="fade"><path d="M424 337H616" stroke="var(--green)" stroke-width="8" /></g>
<g data-at="gz2+0.3"><text x="1000" y="290" font-weight="500">Tina, at about 25%</text></g>
<pointer from="980 278" to="634 330" class="green" data-at="gz2+0.6" bend="0.2" />
```

This is [gre] Tina. She has a bakery, and she's just rebuilt [ti1] its front wall. [w60] It cost her [w60b] $60,000. [rep] She'd like to deduct all of it this year, [rep2] as a repair. [imp] But the IRS may call it [imp2] an improvement, and spread the cost over many years. [unc] And the law [unc2] isn't clear on a wall like hers. [gr2] So Tina asks [lu] Luis, her CPA, and he [ti2] reads everything he can find. [q5] If the IRS fought it in court, he says, [q4] she'd win about [q4b] one time in four. [q6] Is that [q6b] enough? [rung] Well, think of the standards as [ti3] rungs on a ladder. [hi] The higher you stand, [hi1] the [hi2] better your chance of winning, [hi3] and the [hi4] safer you are from a penalty. [four] There are [ti4] four. [nf] At the bottom is [nf2] not frivolous. That's anything above [nf3] 5 or 10%. [rb] Next comes [rb2] a reasonable basis, at about [rb3] 20%. [sa] Then [sa2] substantial authority, at about [sa3] 40%. [ml] And the top one is [ml2] more likely than not, so [ml3] more than 50%. [thumb] The percentages are only [thumb2] rules of thumb, and they aren't in the regulations. [gz] So where's Tina? [gz2] At one in four, she's [ti5] between two rungs, above [gz3] a reasonable basis, and below [gz4] substantial authority.

## What you can do on each rung (line)

```screen
# If the IRS says no, __@ti1 what does she owe__?
stack max=18000 The deduction cuts her tax by __@t0 $15,000__
- @t15 gray 15000 __@t15b $15,000__ ;; The tax she did not pay
- @p3 green 3000 __@p3b $3,000__ ;; A penalty of 20%
text @av She cannot avoid the first part, but __@av2* she can avoid the second__
--- @ask
# __@ti2 Two questions__ tell her what to do
fork
- @q1 Does it have __@q1w a reasonable basis__? ;; About 20% | @q1n No > __@q1x=yellow Leave it off__ the return
- @q2 Does it have __@q2w substantial authority__? ;; About 40% | @q2n No > Take it, and __@q2x* tell the IRS__
- @q3 (end) Take it, and __@q3w* say nothing__
--- @so
# So Tina can take it, but __@ti3 not quietly__
[left 38]
image megaphone 1:1 w=460
[right]
list ticks
- (v@k1) @k1 A reasonable basis: __@k1b yes__
- (x@k2) @k2 Substantial authority: __@k2b=yellow no__
text @k3 She deducts the $60,000, // and she __@k3b* tells the IRS__
```

Now, what's she afraid of? Say that the deduction cuts her tax by [t0] $15,000. [ti1] If the IRS says no, and she loses, [t15] she has to pay [t15b] that $15,000, with interest. [p3] There can also be a penalty. It's 20% of the missing tax, so [p3b] $3,000. [av] There's nothing she can do about the tax. But [av2] she can avoid the penalty. [ask] So Luis asks [ti2] two questions about any position. [q1] First, does it have [q1w] a reasonable basis? [q1n] If it doesn't, [q1x] leave it off the return. [q2] Second, does it have [q2w] substantial authority? [q2n] If it doesn't, you can still take it, but you have to [q2x] tell the IRS. [q3] And if it does, you can take it, and [q3w] say nothing. Even if you lose later, that position stays out of the penalty. [so] So what about the wall? [k1] Is there a reasonable basis? [k1b] Yes. [k2] Substantial authority? [k2b] No. [k3] Tina can take the deduction, [ti3] but not quietly. She has to [k3b] tell the IRS.

## The form that tells the IRS (form)

```screen
# Telling the IRS is called __@ti1 disclosure__
[left 50]
doc Form 8275 ;; Disclosure Statement
- @who Taxpayer | Tina
- @item Item | __@item2 New front wall__
- @amt Amount | __@amt2 $60,000__
- @why Reason | __@why2 It is a repair__
[right]
big @f1 __@f2* Form 8275__
list plain
- @f3 It goes in __@f3b with the return__
- @f4 It says __@f4b why she took it__
--- @rr
# Is __@ti2 a regulation__ against you?
cards h=260
- @r1 ![form] __@r1b Form 8275__ ;; The law is not clear
- @r2 ![law-books] __@r2b* Form 8275-R__ ;; The position goes against // __@r2c a Treasury regulation__
--- @buy
# What does __@ti3 the form buy her__?
table If she loses | Tax | Penalty | Total
- @b1 She said nothing | $15,000 | __@b1b=yellow $3,000__ | ((@b1c=black $18,000))
- @b2 She filed Form 8275 | $15,000 | __@b2b $0__ | ((@b2c $15,000))
text @b3 With the form, __@b3b* a reasonable basis is enough__
--- @not
# The form does __@ti4=yellow not make her right__
[left 38]
image audit 1:1 w=480
[right]
big @no1 The IRS can still __@no1b say no__
list plain
- @no2 Then she __@no2b owes the tax__
- @no3 And __@no3b interest__ on it
```

Telling the IRS is called [ti1] disclosure, and there's a form for it. [f1] It's [f2] Form 8275, and [f3] it goes in [f3b] with the return. [who] It says who you are, [item] it names [item2] the item, [amt] and [amt2] the amount. [f4] Then it says [f4b] why you took the position. [why] For Tina, that's [why2] because it's a repair. [rr] There are two versions. [r1] The usual one is [r1b] for when the law isn't clear. [r2] The other one is [r2b] Form 8275-R, for a position that [ti2] goes against [r2c] a Treasury regulation. R is for regulation. [buy] So what does [ti3] the form buy her? Say she loses. [b1] If she said nothing, she owes the tax and [b1b] the penalty, [b1c] $18,000. [b2] If she filed the form, there's [b2b] no penalty, so it's [b2c] $15,000. [b3] So the form lowers the bar. With it, [b3b] a reasonable basis is enough. [not] It [ti4] doesn't make her right. [no1] The IRS can still [no1b] say no. [no2] And then she still [no2b] owes the tax, [no3] with [no3b] interest.

## What the form cannot fix (cannot)

```screen
# __@ti1 Three things__ that a form cannot save
cards h=240
- @x1 ![broken-ladder] __@x1b Too weak__ ;; __@x1c No reasonable basis__
- @x2 ![no-records] __@x2b No records__ ;; Nothing shows // __@x2c what she paid__
- @x3 ![tax-shelter] __@x3b A tax shelter__ ;; Avoiding tax is // __@x3c a big part of it__
--- @fr
# Some claims are __@ti2 not even on the ladder__
[left 38]
image broken-ladder 1:1 w=480
[right]
big @wag __@wag2=yellow "Wages are not income"__
list plain
- @fri That is __@fri2* frivolous__
- @f5 A return like that can // __@f5b cost $5,000__ by itself
- @att Even __@att2 with a form__ attached
--- @mus
# Sometimes you __@ti3 have to disclose__
[left 38]
image form 1:1 w=460
[right]
big @rep1 __@rep1b* A reportable transaction__
list plain
- @rep2 Such as a deal on the IRS's list // of __@rep2b tax avoidance schemes__
- @f88 It goes on __@f88b* Form 8886__
- @sep Leave it out, and there is // __@sep2=yellow a penalty of its own__
```

On the exam, watch for [ti1] three things that a form can't save. [x1] One is [x1b] a position that's too weak. With [x1c] no reasonable basis, the form does nothing. [x2] Another is an item with [x2b] no records. If Tina can't show [x2c] what she paid for the wall, it doesn't matter how good her argument is. [x3] And the third is [x3b] a tax shelter. That's a plan where avoiding tax is [x3c] a big part of the purpose. We'll come back to that one. [fr] Some claims are [ti2] so bad that they aren't even on the ladder. [wag] A few people write to the IRS that [wag2] wages aren't income. [fri] That's [fri2] frivolous, [f5] and a return like that can [f5b] cost them $5,000, just for sending it. [att] It doesn't matter if they [att2] fill in a form. [mus] And sometimes, you [ti3] have to disclose, no matter how sure you are. [rep1] That's for [rep1b] a reportable transaction, [rep2] such as a deal that the IRS has put on its list of [rep2b] tax avoidance schemes. [f88] It goes on [f88b] Form 8886, [sep] and if you leave it out, there's [sep2] a penalty of its own.

## What goes on the scale (weigh)

```screen
# Substantial authority is __@ti1 weighed, not felt__
[left 38]
image law-scale 1:1 w=500
[right]
list plain
- @for For Tina: __@for2 one court case__, // with somewhat different facts
- @ag Against her: __@ag2 two IRS rulings__
- @wq Is her side __@wq2* substantial__, // next to the other side?
--- @cnt
# Only __@ti2 the law itself__ goes on the scale
buckets h=190
- @y1 ![law-books] __@y1b* It counts__
  - @y1 The Code, and regulations, // __@y2b even proposed ones__
  - @y3 __@y3b Court cases__
  - @y4 IRS rulings, even // __@y4b a private letter ruling__
- @n1 ![notes] __@n1b=yellow* It does not__
  - @n1 __@n2b Articles__ and treatises
  - @n3 The opinion of // __@n3b a lawyer or a CPA__
```

So how did Luis get to one in four? Substantial authority is [ti1] weighed, like on a scale. [for] For Tina, there's [for2] one court case, but its facts are a little different from hers. [ag] Against her, there are [ag2] two IRS rulings. [wq] Then he asks if her side is [wq2] substantial, compared with the other one. Here, it isn't. [cnt] And [ti2] only the law itself goes on the scale. [y1] These count: [y1b] the Code, and Treasury's regulations, [y2b] even proposed ones. [y3] So do [y3b] court cases. [y4] And so do IRS rulings, even [y4b] a private letter ruling that the IRS wrote to somebody else. [n1] What [n1b] doesn't count? [n2b] Articles and treatises, no matter who wrote them. [n3] And the opinion of [n3b] a lawyer, or a CPA. They can point you to the law, but they aren't the law.

## An opinion that came too late (opinion)

```screen
# The opinion cost __@ti1 more than $500,000__
[left 38]
image lawyer 1:1 w=480
[right]
big @quo Long-Term Capital // "has not and __@quo1=line cannot cite authority__, // much less __@quo2=line substantial authority__."
small Long Term Capital Holdings v. United States, // federal court in Connecticut, 2004
--- @tm
# It was also __@ti2=yellow more than nine months late__
timeline 0..10 pad=140
- @tm1 0.5 __@tm1b In 1998__ ;; The return // is due
- @tm2 9.8 __@tm2b January 27, 1999__ ;; The date // on the opinion
- @tm3 span green 0.5..9.8 More than nine months
text @tm4 The support has to be there __@tm4b* when you file__
small Long Term Capital Holdings v. United States, 2004
--- @wh
# So is an opinion __@ti3 worth nothing__?
cards h=240
- @wh1 ![law-scale] __@wh1b Substantial authority__ ;; Comes __@wh1c=yellow only from the law__
- @wh2 ![client-visit] __@wh2b* Reasonable cause__ ;; You told a good adviser everything, // and __@wh2c followed the advice__ // __@wh2d in good faith__
```

That's what went wrong at Long-Term Capital. It paid a law firm [ti1] more than $500,000 for an opinion. [quo] But the court said that Long-Term Capital, quote, "has not and [quo1] cannot cite authority, much less [quo2] substantial authority." [tm] And the opinion was [ti2] late, too. [tm1] The return was due in the spring of [tm1b] 1998. [tm2] The written opinion is dated [tm2b] January 27, 1999. [tm3] That's more than nine months later. [tm4] The support has to be there [tm4b] when you file the return, so an opinion that comes later can't help. [wh] So is an opinion [ti3] worth nothing? No. [wh1] It can't be your [wh1b] substantial authority, because that comes [wh1c] only from the law. [wh2] But there's another defense, called [wh2b] reasonable cause. If you told a good adviser everything, and [wh2c] followed the advice [wh2d] in good faith, that can save you from the penalty.

## What changes for the CPA (preparer)

```screen
# Luis has __@ti1 almost the same ladder__
table The position | Tina needs | Luis needs
- @n1 Not disclosed | @n1 __@n1b Substantial authority__ | @n1 __@n1c Substantial authority__
- @n2 Disclosed | @n2 __@n2b Reasonable basis__ | @n2 __@n2c Reasonable basis__
text @pp If he falls short, there is __@pp2 a preparer penalty__ for him
--- @sh
# With a tax shelter, they __@ti2 need different things__
buckets h=200
- @sh1 ![preparer] Luis, the preparer
  - @sh1 Must believe that it is // __@sh1b* more likely than not__ to win
  - @sh2 Disclosing it __@sh2b=yellow does not lower that__
  - @sh5 The same for __@sh5b a reportable transaction__
- @sh3 ![greta] Tina, the taxpayer
  - @sh3 __@sh3b=yellow No rung is high enough__
  - @sh4 Even 60% __@sh4b can be penalized__
--- @way
# Her only way out is __@ti3 reasonable cause__
table Who claimed it | What it takes
- @w1 A person, for a tax shelter | __@w1b A good reason, and good faith__
- @w2 A corporation, for a tax shelter | Also substantial authority, // and __@w2b a belief that it is over 50%__
- @w3 Anybody, for a reportable transaction | All of that, and __@w3b it was disclosed__
```

[pp] There's [pp2] a penalty for preparers, too, and Luis has [ti1] almost the same ladder. [n1] If the position isn't disclosed, she needs [n1b] substantial authority, and [n1c] so does he. [n2] If it is, [n2b] a reasonable basis is enough for her, [n2c] and for him. [sh] The difference is [ti2] a tax shelter. [sh1] Luis has to reasonably believe that it's [sh1b] more likely than not to win, [sh2] and disclosing it [sh2b] doesn't lower that. [sh5] He needs the same for [sh5b] a reportable transaction. [sh3] But for Tina, [sh3b] no rung is high enough. [sh4] Even at 60%, a shelter [sh4b] can be penalized if it loses. [way] So her only way out is that other defense, [ti3] reasonable cause. [w1] For a person, that means [w1b] a good reason, and good faith. [w2] A corporation needs more. It has to have substantial authority, and [w2b] reasonably believe that it's more likely than not to win. [w3] And for a reportable transaction, anybody needs all of that, and [w3b] they must have disclosed it, too.

## Change the odds (change)

```screen
# Now change __@ti1 her chance of winning__
svg h=560
<g data-at="ti1"><bar x="0" y="230" width="490" class="gray" /><bar x="510" y="230" width="480" class="green" /><bar x="1010" y="230" width="490" class="dark" /></g>
<g data-at="ti1"><text x="0" y="364" font-weight="500">Below 20%</text><text class="ax" x="0" y="412">The form does not help</text><text x="510" y="364" font-weight="500">20% to 40%</text><text class="ax" x="510" y="412">She needs the form</text><text x="1010" y="364" font-weight="500">Over 40%</text><text class="ax" x="1010" y="412">No form needed</text></g>
<g data-at="a1"><path d="M1250 176V222" stroke="var(--text)" stroke-width="3" /><text x="1250" y="60" text-anchor="middle" font-weight="500" ring="a1x">50%</text></g>
<g data-at="a1b"><text x="1250" y="152" text-anchor="middle" hl="a1c">No form: no penalty</text></g>
<g data-at="a2"><path d="M625 176V222" stroke="var(--text)" stroke-width="3" /><text x="625" y="20" text-anchor="middle" font-weight="500" ring="a2x">25%</text></g>
<g data-at="a2b"><text x="625" y="100" text-anchor="middle" hl="a2c=yellow">No form: a penalty</text></g>
<g data-at="a3"><text x="625" y="152" text-anchor="middle" hl="a3b*">Form: no penalty</text></g>
<g data-at="a4"><path d="M250 176V222" stroke="var(--text)" stroke-width="3" /><text x="250" y="60" text-anchor="middle" font-weight="500" ring="a4x">10%</text></g>
<g data-at="a4b"><text x="250" y="152" text-anchor="middle" hl="a4c=yellow">Form: a penalty</text></g>
--- @a5
# A tax shelter has __@ti2 no safe place__
[left 38]
image tax-shelter 1:1 w=480
[right]
big @a5a __@a5x 60%__, with the form
list plain
- @a5b She can __@a5c=yellow* still be penalized__
- @a5d Only __@a5e reasonable cause__ is left
```

Let's change [ti1] her chance of winning. Each time, she loses in the end, so she owes the tax. But is there a penalty? [a1] Try [a1x] 50%, with no form. That's above substantial authority, so [a1b] there's [a1c] no penalty. [a2] Now [a2x] 25%, with no form. [a2b] There [a2c] can be one. [a3] With the form, [a3b] there isn't. That's her wall. [a4] And at [a4x] 10%, she filed the form, but she's below a reasonable basis. [a4b] So the form [a4c] doesn't help. [a5] A tax shelter has [ti2] no safe place on that line. [a5a] Even at [a5x] 60%, with the form, [a5b] she can [a5c] still be penalized. [a5d] All she has left is [a5e] reasonable cause.

## One return, three mistakes (mistakes)

```screen
# The IRS finds __@ti1 three mistakes__ on her return
table | Missing tax | What she had | Penalty?
- @m1 The front wall | __@m1a $15,000__ | Form 8275, at 25% | @m1b __@m1b+0.2 No__
- @m2 New ovens | __@m2a 5,000__ | Substantial authority | @m2b __@m2b+0.2 No__
- @m3 Her car | __@m3a 8,000__ | No records | @m3b __@m3b+0.2=yellow Yes__
- (total) @m0 In all | ((@m0b=black $28,000)) | |
--- @st
# Only __@ti2 one part__ can be penalized
stack max=28000 The $28,000 of missing tax
- @s1 (hatch) 15000 $15,000 ;; The wall: __@s1b out__
- @s2 (hatch) 5000 $5,000 ;; The ovens: __@s2b out__
- @s3 green 8000 __@s3b $8,000__ ;; The car
eq @pn $8,000 × 20% | @pn2 = ((@pn3 $1,600))
text @tr Not 20% of the whole $28,000, which is __@tr2=yellow* $5,600__
```

Last, a whole return. Say the IRS finds [ti1] three mistakes on it. [m1] The wall is [m1a] $15,000 of tax. She disclosed it, so [m1b] no penalty. [m2] Her new ovens are [m2a] $5,000. She had substantial authority, so [m2b] no penalty there, either. [m3] And her car is [m3a] $8,000. She kept no records, so [m3b] nothing protects it. [m0] Together, that's [m0b] $28,000, and she owes all of it. [st] But for the penalty, [ti2] only one part counts. [s1] The wall [s1b] comes out. [s2] The ovens [s2b] come out. [s3] That leaves [s3b] $8,000. [pn] Take 20% of it, [pn2] and the penalty is [pn3] $1,600. [tr] The trap is to use the whole $28,000. Then you'd get [tr2] $5,600.

## The whole ladder on one screen (recap)

```screen
# How sure do you have to be?
recap
- @r1 :scale: Substantial authority, about 40% | Take it, and __@k1* say nothing__
- @r2 :file-text: Reasonable basis, about 20% | Take it, and __@k2* disclose it__
- @r3 :trash-2: Less than that | __@k3=yellow* Leave it off__
- @r4 :umbrella: No records, or a tax shelter | The form __@k4=yellow* does not help__
- @r5 :book-open: What counts as authority | __@k5* The law__, not opinions
- @r6 :eye: A reportable transaction | __@k6* Always__ disclose it
```

Here's the whole thing. [r1] With substantial authority, take the position, and [k1] say nothing. [r2] With only a reasonable basis, take it, and [k2] disclose it. [r3] With less than that, [k3] leave it off. [r4] If there are no records, or it's a tax shelter, the form [k4] doesn't help. [r5] What counts is [k5] the law itself, and not what somebody thinks of it. [r6] And a reportable transaction [k6] always gets disclosed.

## Where to go next (outro)

[links] So before anybody signs a return, find the rung, and then ask if the IRS has to hear about it. [next] In the next video, we'll look at proof. We'll see what records a deduction needs, and who has to know about a bank account in another country.
