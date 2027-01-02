---
number: 10.1
title: The company you control // without owning it
subtitle: Look past the votes, to the power and the losses
bear: questions
voice: Brendon
spoken: shine
links: Consolidated Financial Statements: the chapter, its practice questions, and a simulation
---

## Off the books (hook)

```screen
# Control, __@ti1 without a majority__
[left 40]
image who-takes-control 1:1 w=470
[right]
big @h1 A __@h1b* variable interest entity__, or VIE
list plain
- @h2 The votes __@h2b=yellow do not tell you__ who controls it
- @h3 If you do, __@h3b all of it__ goes into your // statements, debts included
--- @enr
# In 1997, Chewco paid __@en0 $383 million__
stack max=383 Where the money came from
- @own gray 132 __@ownb $132 million__ ;; Lent by JEDI, the partnership // that it was buying into
- @bank green 240 __@bankb $240 million__ ;; Borrowed, with Enron's guarantee
- @rest gray 11
text @rest Only __@restb $11 million__ came from anywhere else
text @nei Enron's balance sheet showed __@neib=yellow neither one's debt__
small Enron, Form 8-K, November 8, 2001
--- @fix
# Four years later, Enron __@ti3 put them back__
[left 38]
image related-party-hidden-string 1:1 w=470
[right]
big @f2 Added to its debt for 2000: ((@f2b $628 million))
list plain
- @f1 Both belonged on __@f1b its own balance sheet__
- @f3 __@f3b Today's VIE rules__ came later
small Enron, Form 8-K, November 8, 2001
```

Usually, you control another company by owning more than half of its votes. But you can also have control [ti1] without a majority. [h1] The rules have a name for a company that works like that: [h1b] a variable interest entity, or VIE. [h2] The votes [h2b] don't tell you who controls it. [h3] And if it turns out to be you, [h3b] all of it goes into your consolidated statements, debts included. [enr] Enron shows why that matters. In 1997, a partnership called Chewco paid [en0] $383 million for a share of another partnership, called {JEDI|Jedi}. [own] [ownb] $132 million of that was a loan from {JEDI|Jedi} itself. [bank] And [bankb] $240 million was borrowed, with Enron's guarantee. [rest] So only [restb] $11 million came from anywhere else. Enron had invested in {JEDI|Jedi}, too, [nei] but its own balance sheet showed [neib] neither one's debt. [fix] Four years later, it [ti3] put them back. [f1] It told the SEC that both of them belonged on [f1b] its own balance sheet all along. [f2] That added [f2b] $628 million to the debt that it had reported for 2000. [f3] The rules were different then. [f3b] The ones that you'll be tested on came later. [title] In this video, we'll look at [den] a company that somebody hardly owns, and [loss] see who pays when it loses money. Then we'll go through [order] the questions to ask, [vie risk] what makes a company a VIE, and [pb books] who puts it on the books. Last, [shared again] we'll change a few facts.

## Ten percent of the votes (den)

```screen
# In FAR, control was __@ti1 about votes__
[left 40]
image shareholders 1:1 w=480
[right]
big @v1 The __@v1b* voting interest model__
text @v0 __@v0b More than 50%__ of the votes? // Consolidate the company
--- @pol
# Polar Inc. wants __@ti2 100 more trucks__
[left 40]
image three-trucks 1:1 w=470
[right]
list plain
- @p1 It does not want to __@p1b=yellow show the debt__
- @p2 So a new company is set up // to buy them: __@p2b Den Trucks LLC__
--- @mon
# Den Trucks __@ti3 borrows most of its money__
stack max=10000000 Den Trucks needs __@m0 $10,000,000__
- @loan gray 9500000 __@loanb $9,500,000__ ;; A bank loan
- @eq green 500000 __@eqb $500,000__ ;; Its owners
table Den Trucks' owners | Put in | Votes
- @inv Outside investors | $450,000 | ((@invb=black 90%))
- @pl Polar Inc. | 50,000 | ((@plb 10%))
--- @fine
# Then you read __@ti4 the two contracts__
svg h=520
<building x="0" y="20" width="440" height="340" green="gives" /><icon name="briefcase-business" x="220" y="184" size="120" />
<building x="1140" y="20" width="440" height="340" /><icon name="truck" x="1234" y="138" size="76" /><icon name="truck" x="1360" y="138" size="76" /><icon name="truck" x="1486" y="138" size="76" /><icon name="truck" x="1234" y="238" size="76" /><icon name="truck" x="1360" y="238" size="76" /><icon name="truck" x="1486" y="238" size="76" />
<text x="220" y="436" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="1360" y="436" text-anchor="middle" font-weight="500">Den Trucks LLC</text>
<g data-at="gives"><text x="790" y="82" text-anchor="middle" font-weight="500" hl="givesb*">Power</text></g><road y="126" from="500" to="1080" data-at="gives" />
<g data-at="gives2"><text x="790" y="190" text-anchor="middle" class="ax">Trucks, customers, and prices</text></g>
<g data-at="takes"><text x="790" y="310" text-anchor="middle" font-weight="500" hl="takesb*">Losses</text></g><road y="354" from="1080" to="500" data-at="takes" />
<g data-at="takes2"><text x="790" y="418" text-anchor="middle" class="ax">It guarantees the bank loan</text></g>
```

In FAR, control was [ti1] about votes. [v0] If you own [v0b] more than half of them, you consolidate the company. [v1] That's called [v1b] the voting interest model. So try it here. [pol] Polar Inc. rents out trucks, and it wants [ti2] 100 more of them. [p1] But it doesn't want to [p1b] show the debt. [p2] So a new company is set up to buy the trucks, called [p2b] Den Trucks. [mon] Den needs [m0] $10 million. [loan] It [ti3] borrows most of that, [loanb] $9.5 million, from a bank, [eq] and its owners put in the other [eqb] $500,000. [inv] Outside investors have [invb] 90% of the votes. [pl] Polar has only [plb] 10%, so Den's debt stays off Polar's books. Right? [fine] Well, read [ti4] the two contracts. [gives] The first one gives Polar [givesb] the power. [gives2] It picks the trucks, the customers, and the prices, and the investors can't cancel that contract. [takes] The second one gives Polar [takesb] the losses. [takes2] It guarantees the bank loan. So if Den can't pay, Polar does.

## Who pays for a bad year? (loss)

```screen
# The trucks lose __@ti1 $2,000,000__ of their value
stack max=2000000 Who pays, if you go by the votes?
- @v1 gray 1800000 __@v1b $1,800,000__ ;; The outside investors, 90%
- @v2 green 200000 __@v2b $200,000__ ;; Polar Inc., 10%
--- @real
# Polar Inc. pays for __@ti2* more than three quarters__
stack max=2000000 Who pays, by the contracts?
- @r1 gray 450000 __@r1b $450,000__ ;; The investors
- @r2 green 1550000 __@r2b $1,550,000__ ;; Polar Inc.
text @r3 Its own __@r3b $50,000__, and __@r3c $1,500,000__ for the guarantee
--- @mod
# So there is __@ti3 a second model__
buckets h=230
- @m1 ![shareholders] __@m1b* The voting interest model__
  - @m1c Who has __@m1d the votes__?
- @m2 ![control-panel] __@m2b* The VIE model__
  - @m2c Who has __@m2d the power__?
  - @m2e Who __@m2f wins or loses__?
```

Now, say that the trucks turn out to be worth [ti1] $2 million less than Den paid for them. Who loses that money? [v1] If you go by the votes, the outside investors lose [v1b] $1.8 million of it, [v2] and Polar loses only [v2b] $200,000. [real] But that isn't what happens. [r1] The investors lose the [r1b] $450,000 that they put in, and that's all. [r2] Polar pays for [r2b] the rest. [r3] It loses its own [r3b] $50,000. Then the bank calls about the guarantee, and that's another [r3c] $1.5 million. So the company with 10% of the votes pays for [ti2] more than three quarters of the loss. [mod] That's why there's [ti3] a second model. [m1] [m1b] The voting model asks one thing: [m1c] who has [m1d] the votes? [m2] [m2b] The VIE model looks past them. [m2c] It asks who has [m2d] the power, [m2e] and who [m2f] wins or loses.

## Three questions, in order (order)

```screen
# First, what is __@ti1 a variable interest__?
text @c0 Something that gains or loses value __@c0b* when the other company does__
cards h=200
- @c1 ![shares] __@c1b Shares__
- @c2 ![loan] __@c2b A loan__
- @c3 ![guarantee-from-outside] __@c3b A guarantee__
--- @ques
# Ask about the votes __@ti2* last__
fork
- @f1 Is there a variable interest? | No > Go by the votes
- @f2 Is the company a VIE? | No > Go by the votes
- @f3 Is this its primary beneficiary? | No > Do not consolidate
- @f4 (end) Consolidate Den Trucks
```

The VIE model asks three questions, in order. The first one is about [ti1] a variable interest. [c0] That's something that gains or loses value [c0b] when the other company does. [c1] [c1b] Its shares are one. [c2] So is [c2b] a loan to it, [c3] or [c3b] a guarantee of its debt. Polar owns some of Den's shares, and it gave the guarantee. [ques] So here's the whole path. [f1] Does Polar have a variable interest in Den? Yes, it has two. [f2] Next, is Den a VIE? If it isn't, you go back to the votes. [f3] And third, is Polar the primary beneficiary? That's the name for the one that has to consolidate a VIE. [f4] Three yeses, and Den goes on Polar's books. Notice that you ask about the votes [ti2] last, and only if Den isn't a VIE.

## Four ways to be a VIE (vie)

```screen
# The owners of a normal company __@ti1 do three things__
cards h=240
- @n1 ![own-money-on-the-table] __@n1b Pay in enough__
- @n2 ![in-charge] __@n2b Take charge__
- @n3 ![tilted-scale] __@n3b Win or lose__
--- @four
# If one part is missing, __@ti2 it is a VIE__
table What a VIE does not have | What goes wrong
- @t1 __@t1b* Enough equity at risk__ | @t1c It cannot run without more support
- @t2 __@t2b* Owners with the power__ | @t2c They cannot direct what matters most
- @t3 __@t3b* Owners who win and lose__ | @t3c Their losses or gains go to others
- @t4 __@t4b* Votes that match the money__ | @t4c It works for someone with few votes
text @dt Den Trucks is missing __@dtb more than one__ of them
```

So what makes something a VIE? Start with a normal company. Its owners [ti1] do three things. [n1] They [n1b] pay in enough money of their own. [n2] They [n2b] take charge. [n3] And they [n3b] win or lose with the business. [four] A VIE is missing part of that, and [ti2] one missing part is enough. [t1] First, maybe it doesn't have [t1b] enough equity at risk, [t1c] so it can't run without more support from somebody. [t2] Second, maybe its owners, as a group, don't have [t2b] the power [t2c] over the activities that matter most. [t3] Third, maybe its owners don't really [t3b] win and lose. [t3c] Somebody promises to cover their losses, or their gains have a limit, and the rest goes to others. [t4] And fourth, maybe [t4b] the votes don't match the money. [t4c] Nearly everything the company does is for an investor who has very few of the votes. [dt] Den is missing [dtb] more than one of these. But the first one comes with a number, so let's measure it.

## Is the equity enough? (risk)

```screen
# Is the equity enough? __@ti1 Look for 10%__
stack max=1200000 Den Trucks has __@e0 $10,000,000__ of assets
- @e1 green 500000 __@e1b $500,000__ ;; At risk: __@e1c 5%__
- (mark) @line 1000000 10%
text @pre Less than 10% is __@preb=yellow* presumed to be too little__
--- @show
# A company can try to show __@ti2 that it has enough__
[left 38]
image explains-books 1:1 w=470
[right]
list
- @sh1 Companies like it __@sh1b run on as little__, // without extra help
- @sh2 Its equity is __@sh2b more than the losses__ // that it expects
text @sh3 Den Trucks __@sh3b=yellow needed a guarantee__, // so __@sh4* it is a VIE__
--- @atr
# Watch the words __@ti3 "at risk"__
stack max=1200000 What if the owners had put in __@w0 $1,150,000__?
- @w1 green 900000 __@w1b $900,000__ ;; At risk: __@w1c 9%__
- @w2 (hatch) gray 250000 __@w2b $250,000__ ;; Lent to an owner // by Den Trucks
- (mark) @w0 1000000 10%
text @w3 The company's own money __@w3b=yellow* cannot absorb its losses__
--- @cnt
# What __@ti4 counts as equity at risk__?
table | Does it count?
- @k1 Shares with __@k1a no vote__, // if they share in results | @k1b __@k1c* Yes__
- @k2 Money that it __@k2a lent // or paid__ the owner | @k2b __@k2c=yellow* No__
text @not Passing 10% is __@notb=yellow not proof__
```

Den has [e0] $10 million of assets, [e1] and the equity at risk is [e1b] $500,000. That's [e1c] 5%. [line] The number to look for is [ti1] 10% of the total assets. [pre] Below that, it's [preb] presumed to be too little. [show] Presumed means that the company can still try to show [ti2] that it has enough. [sh1] Maybe companies like it [sh1b] run on just as little, without extra help. [sh2] Or maybe its equity is [sh2b] more than the losses that it expects. [sh3] But Den [sh3b] needed a guarantee to borrow at all. So [sh4] it's a VIE. [atr] Now watch the words [ti3] "at risk." Say that Den's owners had put in [w0] $1,150,000. That looks like more than 10%. [w2] But one of them paid with [w2b] $250,000 that it had borrowed from Den itself. [w3] Den's own money [w3b] can't absorb Den's losses, so take it out. [w1] That leaves [w1b] $900,000, which is only [w1c] 9%. [cnt] So what [ti4] counts? [k1] Shares with [k1a] no vote do, [k1b] [k1c] if they really share in the profits and losses. [k2] Money that the company [k2a] lent or paid to the owner [k2b] [k2c] doesn't. [not] And passing 10% [notb] isn't proof, either. A company that holds risky things may need more.

## Who has to consolidate it? (pb)

```screen
# The __@ti1* primary beneficiary__ has both of these
buckets h=240
- @b1 ![control-panel] __@b1b* Power__
  - @b1a Over the activities that // __@b1c matter most__ to its results
- @b2 ![who-pays-if-it-fails] __@b2b* Losses or gains__
  - @b2a That could be __@b2c significant__ // to the VIE
--- @who
# Who has __@ti2 both__?
table Den Trucks | Power | Losses or gains
- @p1 The outside investors | @p1b __@p1d=yellow No__ | @p1c Yes
- @p2 The bank | @p2b __@p2d=yellow No__ | @p2c Polar Inc. covers its loan
- @p3 Polar Inc. | @p3b __@p3d* Yes__ | @p3c __@p3e* Yes__
text @so Polar Inc. consolidates Den Trucks __@sob with 10% of the votes__
```

So Den is a VIE. Who has to consolidate it? You're looking for [ti1] the primary beneficiary, and it has two things. [b1] One is [b1b] power, [b1a] over the activities that [b1c] matter most to how the VIE does. [b2] The other is [b2b] losses or gains, [b2a] big enough that they could be [b2c] significant to the VIE. [who] So who has [ti2] both? [p1] Take the outside investors. [p1c] They could lose their money, [p1b] but they [p1d] don't decide anything. [p2] The bank [p2b] [p2d] doesn't run the trucks, [p2c] and Polar covers its loan. [p3] Now Polar. [p3b] It [p3d] makes every decision about the trucks, [p3c] and it [p3e] pays if they go wrong. [so] So Polar consolidates Den, and it does it [sob] with 10% of the votes. And there's never more than one primary beneficiary.

## What it does to the balance sheet (books)

```screen
# __@ti1 All of Den Trucks__ comes in, not 10% of it
statement Polar Inc. ;; Balance sheet | By the votes | With Den Trucks
- @a1 __@a1b Trucks__ | $40,000,000 | @a2 $50,000,000
- @b1 __@b1b Investment in Den Trucks__ | 50,000 | @b2 0
- (total) @c0 Total assets | $40,050,000 | @c0b $50,000,000
- @d1 __@d1b* Bank loans__ | $18,000,000 | @d2 $27,500,000
- @n1 __@n1b* Noncontrolling interest__ | 0 | @n2 450,000
- @q1 __@q1b Polar Inc.'s own equity__ | 22,050,000 | @q2 22,050,000
- (total) @q3 Total liabilities and equity | $40,050,000 | @q3b $50,000,000
--- @day
# The first time, use __@ti2 fair value__
table Is the VIE a business? | Then any difference is
- @y1 Yes | @y1b __@y1c* Goodwill__, usually
- @y2 No | @y2b __@y2c* A gain or a loss__
text @y3 Just some trucks and a loan? __@y3b=yellow There is no goodwill__
--- @face
# Two things __@ti3 get lines of their own__
[left 40]
image locked-fund 1:1 w=450
[right]
list
- @z1 Assets that can __@z1b only pay // the VIE's own debts__
- @z2 Debts that the parent // __@z2b does not have to pay__
text @z3 Den Trucks' loan? Polar Inc. // __@z3b=yellow guaranteed it__, so it is not one of those
```

Here's Polar's balance sheet. On the left, it goes by the votes, [b1] and all you see of Den is [b1b] a small investment. On the right, [ti1] all of Den comes in. [a1] [a1b] The trucks go from $40 million [a2] to $50 million. [b2] The investment goes away, [c0] [c0b] because now you can see what it bought. [d1] All of [d1b] the debt comes in, too. Polar's loans go from $18 million [d2] to $27.5 million, and that's what it was trying not to show. [n1] The outside investors' part is [n1b] a noncontrolling interest, in equity. [n2] That's their $450,000. [q1] And [q1b] Polar's own equity doesn't change. [q2] It isn't any poorer. [q3] [q3b] You can just see what it's responsible for. [day] The first time that Polar consolidates Den, it uses [ti2] fair values. [y1] If the VIE is a business, [y1b] any difference is usually [y1c] goodwill, as in other acquisitions. [y2] If it isn't, [y2b] it's [y2c] a gain or a loss. [y3] Den is just some trucks and a loan, so [y3b] there's no goodwill. [face] And two things [ti3] get lines of their own on the balance sheet. [z1] One is the assets that can [z1b] only pay the VIE's own debts. [z2] The other is the debts that the parent [z2b] doesn't have to pay. [z3] Den's loan isn't one of those, because Polar [z3b] guaranteed it.

## Change a few facts (shared)

```screen
# What if two companies __@ti1 must both say yes__?
[left 40]
image two-person-vault 1:1 w=470
[right]
text @k1 Kodiak Corp. guarantees __@k1b half of the loan__
text @s1 It and Polar Inc. __@s1b* share the power__
text @s2 The primary beneficiary? __@s2b=yellow* Nobody__
text @s3 So __@s3b neither one__ consolidates Den Trucks
--- @split
# What if they __@ti2 split the work__?
buckets h=220
- @x1 ![three-trucks] Polar Inc.
  - @x1b Picks the trucks and customers
  - @x3 __@x3b* This matters most__
- @x2 ![filing-pile] Kodiak Corp.
  - @x2b Does the paperwork
--- @dis
# Not the primary beneficiary? __@ti3 Tell the readers__
[left 40]
image notes-check 1:1 w=470
[right]
cap In Kodiak Corp.'s notes
list
- @dis1 __@dis1b What its part is__ in Den Trucks
- @dis2 __@dis2b* The most that it could lose__
```

Now let's change a few facts. [k1] Kodiak Corp. isn't related to Polar, but it guarantees [k1b] half of the loan. And every big decision needs [ti1] a yes from both of them. [s1] That's called [s1b] shared power. [s2] So who's the primary beneficiary? [s2b] Nobody. Neither one has the power alone, [s3] so [s3b] neither one consolidates Den. [split] But what if they [ti2] split the work? [x1] [x1b] Polar picks the trucks and the customers, [x2] [x2b] and Kodiak does the paperwork. That isn't shared power. They have different jobs, so ask which one matters most. [x3] It's [x3b] the trucks, so Polar is the primary beneficiary again. [dis] Kodiak doesn't consolidate, but it still has to [ti3] tell its readers. [dis1] Its notes explain [dis1b] what its part in Den is, [dis2] and [dis2b] the most that it could lose.

## When to ask again (again)

```screen
# How often do you __@ti1 ask again__?
buckets h=220
- @g1 ![calendar] __@g1b Who is the primary beneficiary__?
  - @g1c __@g1d* All the time__
- @g2 ![contract] __@g2b Is it a VIE__?
  - @g2c __@g2d* Only when certain things change__
--- @ev
# Is it __@ti2 still a VIE__?
table What happened | Ask again?
- @e1 Its __@e1a contracts__ changed, // and there is less equity at risk | @e1b __@e1c* Yes__
- @e2 The owners __@e2a got money back__ | @e2b __@e2c* Yes__
- @e3 It took on __@e3a more risky business__ | @e3b __@e3c* Yes__
- @e4 It __@e4a only lost money__ | @e4b __@e4c=yellow* No__
--- @out
# Some can __@ti3 leave these rules out__
buckets h=200
- @o1 ![charity-soup-table] __@o1b Always out__
  - @o1a Not-for-profits
  - @o1c Employee benefit plans
- @o2 ![two-shops] __@o2b A private company's choice__
  - @o2c If the same owner // __@o2d controls both companies__
  - @o3 And it meets a few other conditions
```

Do you answer these questions once, or do you [ti1] ask again? [g1] You ask [g1b] who the primary beneficiary is [g1c] [g1d] all the time, because power and risk can move. [g2] But you decide [g2b] whether it's a VIE on the first day, [g2c] and then ask again [g2d] only when certain things change. [ev] So is it [ti2] still a VIE? [e1] If its [e1a] contracts change, and that leaves less equity at risk, [e1b] [e1c] ask again. [e2] If its owners [e2a] get some of their money back, [e2b] [e2c] ask again. [e3] If it takes on [e3a] more business, with more risk, [e3b] [e3c] ask again. [e4] But if it [e4a] only had a bad year, [e4b] that alone [e4c] isn't a reason, even if it lost some of its equity. [out] And some can [ti3] leave these rules out. [o1] [o1b] They never apply to [o1a] not-for-profits [o1c] or employee benefit plans. [o2] And [o2b] a private company can choose to skip them [o2c] when the same owner [o2d] controls both companies, [o3] if it meets a few other conditions.

## In the right order (recap)

```screen
# Ask these __@ti1 before you look at the votes__
recap
- @r1 :link: A variable interest? | @r1b __@r1c* Shares, a loan, or a guarantee__
- @r2 :puzzle: A VIE? | @r2b __@r2c* Something is missing__ in its ownership
- @r3 :gauge: How much equity at risk? | @r3b Under 10% is __@r3c* presumed too little__
- @r4 :key-round: The primary beneficiary? | @r4b __@r4c* Power, and losses or gains__
- @r5 :layers: How much comes in? | @r5b __@r5c* All of it__
```

So when you see very little equity, and a guarantee, don't reach for the percentages. Ask these questions [ti1] before you look at the votes. [r1] Is there a variable interest? [r1b] Look for [r1c] shares, a loan, or a guarantee. [r2] Is it a VIE? [r2b] It is if [r2c] something's missing in its ownership. [r3] How much of its equity is at risk? [r3b] Less than 10% of its assets is [r3c] presumed to be too little. [r4] Who's the primary beneficiary? [r4b] Find the one with [r4c] the power, and the losses or gains. [r5] And how much comes in? [r5b] [r5c] All of it, even if that company owns 10%.

## Where to go next (outro)

[links] So the next time that somebody says, "That isn't our debt, we only own 10%," ask who guaranteed it, and who's running the place. [next] In the next video, the votes are back. We'll buy more of a company, sell some of it, and then lose control, and only one of those reaches net income. [date] See you then.
