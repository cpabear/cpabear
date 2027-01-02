---
number: 5.6
title: Directors' duties, derivative suits, // and piercing the veil
subtitle: Who answers for a bad deal, and to whom
bear: reg
voice: Boyd
spoken: shine
---

## When directors get sued (hook)

```screen
# Directors decide with __@ti1 other people's money__
[left 38]
image board 1:1 w=480
[right]
big @law So the law gives them __@law2* duties__
list plain
- @brk If they break one, // who can __@brk2 make them pay__?
- @get And who __@get2 gets the money__?
--- @boe
# __@ti2 Boeing's__ shareholders sued its directors
logo boeing
[left 38]
image plane 1:1 w=480
[right]
big @pf Pension funds that owned its stock, // __@pf2 after the 737 MAX crashes__
list plain
- @set In 2021, the two sides __@set2 settled__
- @ins The directors' insurers would pay // __@ins2* $237.5 million__
small Boeing, notice of settlement, December 2021
--- @who
# Who gets the __@ti3 $237.5 million__?
logo boeing
table Who could get it | Do they?
- @zer The shareholders who sued | ((@zer2=black No))
- @bo2 Boeing, less the lawyers' fees | ((@bo3 Yes))
small Boeing, notice of settlement, December 2021
```

The directors of a corporation decide what to do with [ti1] other people's money, [law] so the law gives them [law2] duties. [brk] If they break one, who can [brk2] make them pay? [get] And who [get2] gets the money? [boe] Look at [ti2] Boeing. [pf] Pension funds that owned its stock sued the directors [pf2] after the 737 {MAX|max} crashes. [set] In November 2021, they agreed to [set2] settle. [ins] The directors' insurers would pay [ins2] $237.5 million. [who] So who gets [ti3] that money? [zer] Is it the shareholders who sued? [zer2] No. [bo2] It goes to Boeing itself, [bo3] after the lawyers are paid. That may sound strange, because Boeing isn't the one that sued. [title] In this video, we'll see [roles dividend] what a board can do, and [rule cases loyal] when the directors have to answer for it. Then we'll follow [suit steps] one lawsuit from start to finish. And at the end, [veil] we'll see when a court makes the owners pay.

## Who does what in a corporation (roles)

```screen
# Rita is __@ti1 a shareholder__ of Koala Inc.
[left 38]
image rita 1:1 w=480 | @rit Rita
[right]
list plain
- @ten She owns __@ten2* 10%__ of its stock
- @run But she __@run2=yellow does not run it__
--- @sh
# Who __@ti2 does what__
svg h=520
<g data-at="sh"><picture name="shareholders" x="190" y="300" width="370" height="270" /><text x="190" y="362" text-anchor="middle" font-weight="500">Shareholders</text></g>
<g data-at="sh2"><text class="ax" x="190" y="410" text-anchor="middle">Vote on the</text><text class="ax" x="190" y="454" text-anchor="middle" hl="sh3">biggest changes</text></g>
<g data-at="bd"><picture name="board" x="790" y="300" width="330" height="270" /><text x="790" y="362" text-anchor="middle" font-weight="500">Board of directors</text></g>
<g data-at="bd2"><text class="ax" x="790" y="410" text-anchor="middle" hl="bd3">Sets policy, and</text><text class="ax" x="790" y="454" text-anchor="middle" hl="bd4">declares dividends</text></g>
<g data-at="of"><picture name="boss" x="1390" y="300" width="330" height="270" /><text x="1390" y="362" text-anchor="middle" font-weight="500">Officers</text></g>
<g data-at="of2"><text class="ax" x="1390" y="410" text-anchor="middle">Run it from</text><text class="ax" x="1390" y="454" text-anchor="middle" hl="of3">day to day</text></g>
<road y="190" from="392" to="606" class="green" data-at="el" />
<g data-at="el"><text x="499" y="146" text-anchor="middle">Elect</text></g>
<road y="190" from="974" to="1206" class="green" data-at="pk" />
<g data-at="pk"><text x="1090" y="146" text-anchor="middle">Pick</text></g>
--- @rts
# What Rita __@ti3 has a right to__
cards h=230
- @r1 ![filing-cabinet] __@r1w See the records__ ;; Only for // __@r1x* a proper purpose__
- @r2 ![coins] __@r2w Get her dividend__ ;; Once the board // __@r2x* has declared it__
- @r3 ![gavel] __@r3w Sue for Koala Inc.__ ;; If the board // __@r3x* will not do it__
--- @spe
# Two more rights, __@ti4 in special cases__
table The right | What it does | When she has it
- @pre __@pre2 Preemptive right__ | Lets her buy new shares first | @prw __@prw2* Only if the articles say so__
- @app __@app2 Appraisal right__ | Pays her the fair value in cash | @apw __@apw2* If she votes against a merger__
```

[rit] Rita is [ti1] a shareholder of Koala Inc. [ten] She owns [ten2] 10% of its stock, [run] but she [run2] doesn't run it. So [ti2] who does what? [sh] The shareholders own the company. [sh2] They vote on [sh3] the biggest changes, like a merger, [el] and they elect the directors. [bd] The board of directors makes the big decisions, and it acts together, at meetings. [bd2] It [bd3] sets policy, [bd4] declares the dividends, [pk] and picks the officers. [of] And the officers, like the CEO, [of2] run the company [of3] from day to day. [rts] What does Rita [ti3] have a right to? [r1] She can [r1w] look at the company's records, if she has [r1x] a proper purpose. [r2] She can [r2w] collect a dividend, but only after [r2x] the board declares it. [r3] And she can [r3w] sue for the company, [r3x] when the board won't. That's the one we'll come back to. [spe] There are two more, [ti4] in special cases. [pre] A [pre2] preemptive right lets her buy part of any new stock, so that her 10% doesn't shrink. [prw] But she only has it [prw2] if the articles of incorporation say so. [app] And an [app2] appraisal right pays her the fair value of her shares in cash, [apw] if she [apw2] votes against a merger and it happens anyway.

## A dividend can be too big (dividend)

```screen
# There is __@ti1 a limit__ on dividends
[left 38]
image law-books 1:1 w=460
[right]
big @act Revised Model // __@act2 Business Corporation Act__
list plain
- @act3 __@act4* Many states__ follow it
--- @most
# So __@ti5 how much__ can Koala Inc. pay?
stack @div max=800 What Koala Inc. owns: __@div2 $800,000__
- @d1 gray 500 __@d1w $500,000__ ;; It owes this
- @d2 dark 100 __@d2w $100,000__ ;; Preferred stock
- @d3 green 200 __@d3w* $200,000__ ;; The most it can pay
eq @eq1 $800,000 | @eq2 - $500,000 | @eq3 - $100,000 | @eq4 **= $200,000**
--- @bil
# And there is __@bil3 a second limit__
[left 38]
image bills 1:1 w=460
[right]
big @bil4 After it pays the dividend
list plain
- @bil5 It still has to be able to // __@bil2* pay its bills__ when they are due
- @bil6 Buildings are not enough: // __@bil7 it needs cash__
--- @big
# The board pays $260,000 __@ti2=yellow without checking__
[left 38]
image check 1:1 w=460
[right]
big @ex That is __@ex2* $60,000 too much__
list plain
- @owe The directors who carelessly voted for it // __@owe2 owe Koala Inc. $60,000__
- @rec They can get it back from shareholders // who __@rec2 knew it was unlawful__
```

Start with dividends, because the board can't pay out as much as it likes. [ti1] There's a limit. It comes from [act] the Revised Model [act2] Business Corporation Act, [act3] which [act4] many states follow. [most] So [ti5] how much can Koala pay? [div] Koala owns [div2] $800,000 of assets. [d1] It owes [d1w] $500,000. [d2] And if it closed today, its preferred shareholders would get [d2w] $100,000 first. [eq1] So take the $800,000, [eq2] and subtract what it owes, [eq3] and the preferred stock. [d3] The most it can pay the common shareholders [eq4] is [d3w] $200,000. [bil] There's [bil3] a second limit, too. [bil4] After the dividend, [bil5] Koala still has to be able to [bil2] pay its bills when they're due. [bil6] If its money is all in buildings, [bil7] and it has no cash, it can't pay a dividend. [big] Now say that the board pays $260,000, and [ti2] nobody checks. [ex] That's [ex2] $60,000 too much. [owe] The directors who carelessly voted for it [owe2] owe Koala that $60,000. [rec] They can get it back from any shareholder who took the money and [rec2] knew that it was unlawful.

## The business judgment rule (rule)

```screen
# Koala Inc. opens a store, and __@ti1 it fails__
[left 38]
image failed-store 1:1 w=480
[right]
big @los It loses __@los2 $400,000__
list plain
- @can Can Rita make the directors pay?
- @not Not just __@not2* because it lost money__
--- @bjr
# __@ti2 The business judgment rule__
stairs
- @q1 Did they have // __@q1w no stake__ in it? | @q1+1.6 No > Not protected
- @q2 Did they __@q2w inform // themselves__ first? | @q2+1.6 No > Not protected
- @q3 Did they honestly think // it was __@q3w best for it__? | @q3+1.8 No > Not protected
- @q4 (end) Protected, // even after a loss
--- @dut
# Behind the rule are __@ti3 three duties__
cards h=250
- @du1 ![shield] __@du1w* Loyalty__ ;; Put the company first
- @du2 ![report] __@du2w* Care__ ;; Be informed, and careful
- @du3 ![scale] __@du3w* Good faith__ ;; Act honestly
```

Now for something harder. Koala opens a new store, and [ti1] it fails. [los] It loses [los2] $400,000. [can] Can Rita make the directors pay for that? [not] Not just [not2] because it lost money. If every loss could do that, nobody would want to be a director. [bjr] So courts use [ti2] the business judgment rule, and it comes down to three questions. [q1] Is it true that they had [q1w] no stake of their own in the deal? [q2] Did they [q2w] inform themselves before they decided? [q3] And did they honestly think that it was [q3w] best for the company? [q4] If it's yes every time, the court won't make them pay, even if they turned out to be wrong. [dut] And behind those questions, there are [ti3] three duties. [du1] [du1w] Loyalty means that the company comes first. [du2] [du2w] Care means that you're informed, and careful. [du3] And [du3w] good faith means that you're honest.

## Trans Union and Disney (cases)

```screen
# __@ti1 Trans Union__, 1980: a good price
columns h=340 max=60 $
- (legend) gray __@pl The price of one share__
- @p1 At the market, the day before | ((@p1w=black 37.25))
- @p2 In the deal | ((@p2w 55))
small Smith v. Van Gorkom, Delaware Supreme Court, 1985
--- @hw
# But look at __@ti2 how they decided__
table Before the board sold the whole company | 
- @h1 The CEO explained it | For __@h1w 20 minutes__
- @h2 Papers about the deal | __@h2w=yellow None__
- @h3 The whole meeting | __@h3w About two hours__
- @h4 Who had read the contract | __@h4w=yellow Nobody__
note @vgc The directors were __@vgc2* not protected__ ;; Smith v. Van Gorkom, Delaware Supreme Court, 1985
--- @dis
# __@ti3 Disney__ let its president go
logo disney
[left 38]
image leaving 1:1 w=480
[right]
big @ds1 In the 1990s, after 14 months, // he left with __@ds2 about $130 million__
list plain
- @ds3 Shareholders sued the directors
- @ds4 The board fell short of "__@ds5=line best practices__"
- @ds6 But it __@ds7* broke no duty__
small In re Walt Disney Co. Derivative Litigation, Delaware Supreme Court, 2006
--- @les
# A bad result is __@ti4 not the test__
table | The result | How they decided | The directors
- @l1 Trans Union | __@l1w A good price__ | __@l1x=yellow Not informed__ | @l1y Lost
- @l2 Disney | __@l2w A big cost__ | __@l2x* Informed enough__ | @l2y Won
```

Here are two real boards. In 1980, [ti1] Trans Union, a public company, agreed to sell itself. [pl] The day before, [p1] its stock closed at [p1w] $37.25 a share. [p2] The deal was for [p2w] $55, so that sounds pretty good. [hw] But look at [ti2] how they decided. [h1] The CEO explained it for [h1w] 20 minutes. [h2] The directors had [h2w] no papers about it. [h3] The meeting took [h3w] about two hours. [h4] And [h4w] nobody had read the contract, not even the CEO, who signed it that evening. [vgc] The Delaware Supreme Court said that the rule [vgc2] didn't protect them, because they hadn't informed themselves. [dis] Then there's [ti3] Disney. [ds1] In the 1990s, it let its president go after 14 months, and he left with [ds2] about $130 million. [ds3] Shareholders sued the directors. [ds4] In 2006, the same court said that they fell short of [ds5] best practices, [ds6] but that they [ds7] hadn't broken their duties. [les] So a bad result [ti4] isn't the test. [l1] The first board got [l1w] a good price, but it [l1x] wasn't informed, [l1y] and it lost. [l2] The second one ended up with [l2w] a big cost, but it was [l2x] informed enough, [l2y] and it won.

## Victor sells his own warehouse (loyal)

```screen
# __@ti1 Victor__ is one of Koala Inc.'s directors
[left 38]
image victor 1:1 w=480 | @vic Victor
[right]
list plain
- @sel Koala Inc. buys his warehouse // for __@sel2 $850,000__
- @wor It is worth __@wor2 $600,000__
- @mor So it paid __@mor2* $250,000 too much__
--- @stk
# Can a director __@stk2 never sell__ to the company?
[left 38]
image handshake 4:3 w=520
[right]
big @sta Victor had __@sta2=yellow a stake__ in the deal
list plain
- @stb So the business judgment rule // __@stb2 will not protect him__
- @stc But a deal like his // __@stc2* can still stand__
--- @saf
# Any one of __@ti2 three things__ saves the deal
table What would save it | What Victor did
- @a1 Most of the __@a1w other directors__ approve it, // knowing everything | @a2 __@a2w=yellow Told them nothing__
- @b1 Most of the __@b1w other shareholders__ do | @b2 __@b2w=yellow Never asked them__
- @c1 It is __@c1w fair to the company__ | @c2 __@c2w=yellow $250,000 too much__
text @d So Victor __@d2* owes Koala Inc.__ for the harm
--- @opp
# He can also break it by __@ti3 buying something__
[left 38]
image next-door 1:1 w=480
[right]
big @op1 At a meeting, he hears that Koala Inc. // __@op2 wants the building next door__
list plain
- @op3 He says nothing, and __@op4 buys it himself__
- @op5 He took __@op6=yellow* the company's opportunity__
```

[vic] Now meet [ti1] Victor. He's one of Koala's directors, and he owns a warehouse. [sel] Koala buys it from him for [sel2] $850,000. [wor] It's worth [wor2] $600,000. [mor] So Koala paid [mor2] $250,000 too much. [stk] Does that mean that a director can [stk2] never sell anything to the company? No. [sta] It's true that Victor had [sta2] a stake in the deal, [stb] so the business judgment rule [stb2] won't protect him. [stc] But a deal like his [stc2] can still stand. [saf] It only takes one of [ti2] three things. [a1] Most of the [a1w] other directors approve it, after he tells them everything. [b1] Or most of the [b1w] other shareholders do, knowing the same things. [c1] Or the deal was [c1w] fair to the company. But Victor [a2] [a2w] never told them that the building was his. [b2] He [b2w] never asked the shareholders. [c2] And [c2w] $250,000 too much isn't fair. [d] So he [d2] owes Koala for the harm. [opp] He could also break his duty of loyalty by [ti3] buying something. [op1] Say that he hears at a meeting that Koala [op2] wants the building next door. [op3] He doesn't say anything, and he [op4] buys it himself. [op5] That was [op6] the company's opportunity, and he took it.

## Who was hurt? (suit)

```screen
# This claim belongs to __@ti3 Koala Inc.__
[left 38]
image refuse 1:1 w=480
[right]
big @whm It was __@whm2* Koala Inc.'s money__
list plain
- @shd So the board should // __@shd2 sue Victor__
- @ref But the other directors // __@ref2=yellow do not want to__
--- @go0
# So the suit goes __@ti1 around the board__
svg h=580
<g data-at="b"><picture name="board" x="790" y="440" width="320" height="270" /><text x="790" y="502" text-anchor="middle" font-weight="500">Koala Inc.'s board</text><text class="ax" x="790" y="550" text-anchor="middle">Should sue for it</text></g>
<g data-at="v"><picture name="victor" x="1400" y="440" width="280" height="270" /><text x="1400" y="502" text-anchor="middle" font-weight="500">Victor</text><text class="ax" x="1400" y="550" text-anchor="middle">Owes $250,000</text></g>
<g data-at="no" data-fx="fade"><path d="M976 320H1070M1166 320H1244" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g>
<g data-at="no+0.3" data-fx="fade"><circle cx="1118" cy="320" r="26" fill="var(--quiet)" /><path d="M1108 310L1128 330M1128 310L1108 330" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /><text x="1112" y="268" text-anchor="middle">Won't sue</text></g>
<g data-at="r"><picture name="rita" x="180" y="440" width="280" height="270" /><text x="180" y="502" text-anchor="middle" font-weight="500">Rita</text><text class="ax" x="180" y="550" text-anchor="middle">Sues for Koala Inc.</text></g>
<path data-at="go" d="M180 156V118Q180 78 220 78H1360Q1400 78 1400 118V156M1384 140L1400 156L1416 140" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<g data-at="go"><text x="790" y="46" text-anchor="middle" font-weight="500" hl="der">A derivative suit</text></g>
--- @dir
# To tell which suit it is, ask __@ti2 who was hurt__
table What happened | Who was hurt? | The suit
- @t1 The CEO took __@t1w $300,000__ from Koala Inc. | @t1a __@t1a Koala Inc.__ | @t1b ((@t1b=black Derivative))
- @t2 It didn't __@t2w count Rita's votes__ | @t2a __@t2a Rita__ | @t2b ((@t2b Direct))
- @t3 It didn't let her __@t3w see the records__ | @t3a Rita | @t3b ((@t3b Direct))
- @t4 It __@t4w declared a dividend__, // and didn't pay her | @t4a __@t4a Rita__ | @t4b ((@t4b Direct))
```

So who can sue Victor? [whm] It was [whm2] Koala's money, so this claim belongs to [ti3] Koala. [shd] That means that the board should [shd2] sue him. [ref] But they work with Victor every month, and they [ref2] don't want to. [go0] So look at [r] Rita, [b] the board, [v] and Victor. [no] If the board won't sue him, [ti1] she can go around it, [go] and sue Victor for the company. That's called [der] a derivative suit. [dir] But sometimes it's the shareholder who gets hurt, and then it's a direct suit, in her own name. So ask [ti2] who was hurt. [t1] Say that the CEO takes [t1w] $300,000 from Koala. [t1a] That hurts Koala, [t1b] so it's derivative, even if Rita's shares go down. [t2] What if Koala doesn't [t2w] count her votes? [t2a] That hurts Rita, [t2b] so it's direct. [t3] It's the same if she can't [t3w] see the records, [t3a] and she had [t3b] a proper purpose. [t4] And here's the one that people miss. The board [t4w] declares a dividend, and doesn't pay her. Once it's declared, Koala owes it [t4a] to her, [t4b] so that's direct, too.

## Ask first, and then wait (steps)

```screen
# Rita has to __@ti1 ask the board first__
[left 46]
doc To the board of Koala Inc. ;; May 1
- @dm1 From | Rita, a shareholder
- @dm2 About | The warehouse
- @dm3 Please | __@dm3w Sue Victor__ // for $250,000
[right]
big @dem __@dem2* A written demand__
list plain
- @dm4 Without one, she __@dm4w=yellow cannot bring__ // a derivative suit
--- @s0
# She had to own shares __@ti5 at the time__
[left 38]
image shares 1:1 w=460
[right]
big @s1 Victor sold the warehouse __@s1w in March__
list
- (v@s0a) @s0a She bought hers __@s0w in January__
- (x@s0b) @s0b In __@s0c=yellow April__, it would be too late
--- @s2
# Then she has to __@ti2 wait 90 days__
timeline 0..10
- @s2 2.4 w=420 May 1 ;; __@s2w She makes the demand__
- @s3 7.6 w=420 July 30 ;; __@s3w She can sue__
- @s4 span green 2.4..7.6 __@s4w 90 days__
note @s5 She can sue sooner in two cases ;; __@s5w The board says no__, or waiting would do // __@s5x harm that cannot be repaired__
--- @win
# She __@ti3 wins the $250,000__. Who gets it?
table | How much
- @g1 Koala Inc. | ((@g1w $250,000))
- @g2 Rita | ((@g2w=black $0))
text @g3 Not even her 10%, __@g3w=yellow $25,000__
text @g4 The court can make Koala Inc. pay __@g4w her reasonable expenses__
--- @bq
# Boeing's notice __@ti4 said the same__
logo boeing
[left 34]
image letter 1:1 w=430
[right]
text @bq1 "Individual Boeing stockholders // __@bq2=line will not receive any direct payment__ // from the Settlement."
small Boeing, notice of settlement, December 2021
```

But Rita can't sue right away. There are three rules. First, she has to [ti1] ask the board. [dem] It takes [dem2] a written demand. [dm1] It's from her, [dm2] it's about the warehouse, [dm3] and it asks the board to [dm3w] sue Victor. [dm4] If she skips it, she [dm4w] can't bring a derivative suit. [s0] Second, she had to own shares [ti5] when it happened. [s1] Victor sold the warehouse [s1w] in March. [s0a] She bought hers [s0w] in January, so that's fine. [s0b] If she'd bought them in [s0c] April, she couldn't bring this suit. [s2] And third, she has to [ti2] give the board some time. She [s2w] makes her demand on May 1. [s4] Then she waits [s4w] 90 days, [s3] and [s3w] on July 30, she can sue. [s5] She can go sooner if [s5w] the board says no, or if waiting would do [s5x] harm that can't be repaired. [win] Now say that she [ti3] wins all $250,000. [g1] It goes to [g1w] Koala, because it was Koala's money. [g2] Rita [g2w] gets nothing. [g3] She doesn't even get [g3w] her 10%. [g4] But if the suit really helped Koala, the court can make it pay [g4w] her reasonable expenses, like her lawyer. [bq] The notice from Boeing [ti4] said the same thing. [bq1] Quote, "Individual Boeing stockholders [bq2] will not receive any direct payment from the Settlement."

## When a court makes the owners pay (veil)

```screen
# Do __@ti4 the shareholders__ ever have to pay?
[left 38]
image wall 1:1 w=480
[right]
big @us1 Usually, __@us2* no__
list plain
- @us3 They can lose __@us4 what they put in__
- @us5 But a court __@us6=yellow can make them pay__
--- @sea
# Sea-Land carried __@ti1 sweet peppers__
[left 38]
image peppers 1:1 w=480
[right]
big @se1 For a small corporation, // __@se2 The Pepper Source__
list plain
- @se3 Sea-Land won __@se4* $86,767.70__ in court
- @se5 But the corporation // __@se6=yellow had no money__
small Sea-Land Services v. Pepper Source, federal appeals court in Chicago, 1991
--- @own
# So the court looked at __@ti2 its owner__
[left 38]
image pet-bill 1:1 w=480
[right]
list plain
- @o1 He ran several corporations // from __@o1w one office__
- @o2 Most of them had // __@o2w never held a meeting__
- @o3 Their money paid his own bills, // even __@o3w health care for his pet__
- @o4 So he __@o4w* had to pay Sea-Land himself__
small Sea-Land Services v. Pepper Source, federal appeals court in Chicago, 1991 and 1993
--- @whn
# It is called __@ti3* piercing the corporate veil__
[left 38]
image courthouse 1:1 w=470
[right]
big A court can do it when
list ticks
- (v@v0) The corporation is the owner's __@v0w* alter ego__
- (v@v1) The owner __@v1w mixes the money__
- (v@v2) It started with __@v2w too little money__
- (v@v3) Somebody used it for __@v3w fraud__
--- @not
# These are __@not2=yellow not enough by themselves__
cards h=230
- @n1 ![boss] __@n1w Only one owner__
- @n2 ![failed-store] __@n2w Losing money__
- @n3 ![bills] __@n3w An unpaid bill__
text @frd In Sea-Land's case, there also had to be // __@frd2* some fraud or injustice__
text @sup When it only goes badly, a corporation __@sup2 protects its owners__
```

Up to now, it was directors who had to pay. Do [ti4] the shareholders ever have to pay, too? [us1] Usually, [us2] no. [us3] They can only lose [us4] what they put in. [us5] But sometimes a court [us6] makes them pay. [sea] Here's a real one. A shipping company called Sea-Land carried [ti1] sweet peppers [se1] for a small corporation, [se2] the Pepper Source, and it never got paid. [se3] It won [se4] $86,767.70 in court. [se5] But the corporation [se6] didn't have any money. [own] So the court looked at [ti2] its owner. [o1] He had several corporations, and he ran them all from [o1w] one office. [o2] Most of them had [o2w] never held a meeting. [o3] And he used their money to pay his own bills, even [o3w] health care for his pet. [o4] In 1993, a federal appeals court agreed that he [o4w] had to pay Sea-Land himself. [whn] That's called [ti3] piercing the corporate veil. [v0] A court can do it when the corporation is really just the owner by another name, or [v0w] an alter ego. [v1] One sign of that is an owner who [v1w] mixes the money, and skips the meetings. [v2] It can do it when the corporation started with [v2w] far too little money. [v3] And it can do it when somebody used the corporation for [v3w] fraud. [not] But some things [not2] aren't enough by themselves. [n1] One is having [n1w] only one owner. [n2] Another is [n2w] losing money. [n3] And the last one is [n3w] a bill that isn't paid. [frd] In Sea-Land's case, the court wanted more than that, so there had to be [frd2] some fraud or injustice, too. [sup] When a business just goes badly, a corporation is supposed to [sup2] protect its owners.

## The whole thing on one screen (recap)

```screen
# When a deal goes wrong
recap
- @r1 :hand-coins: A director with a stake in it | __@z1* Loyalty__: was it approved, or fair?
- @r2 :clipboard-check: Informed, honest, and no stake | __@z2* Protected__, even after a loss
- @r3 :building: The company was hurt | __@z3* Derivative__: ask the board first
- @r4 :user: The shareholder was hurt | __@z4* Direct__
- @r5 :banknote: The money | Goes to __@z5* whoever was hurt__
- @r6 :wallet: An owner who mixes the money | __@z6* May have to pay__
```

Here's the whole thing. [r1] If a director had a stake in the deal, it's about [z1] loyalty. [r2] If they were informed and honest, and had no stake, they're [z2] protected, even after a loss. [r3] When the company was hurt, the suit is [z3] derivative. [r4] When it was the shareholder, it's [z4] direct. [r5] The money goes to [z5] whoever was hurt. [r6] And an owner who mixes the money [z6] may have to pay, too.

## Where to go next (outro)

[links] So before anybody sues, ask who was hurt. That tells you whose suit it is, and who gets the money. [next] In the next video, a company takes tax out of its people's paychecks and never sends it in, and we'll see who has to pay.
