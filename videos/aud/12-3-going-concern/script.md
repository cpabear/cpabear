---
number: 12.3
title: Going concern: // will it last another year?
subtitle: From a falling cash balance to the words in the report
bear: piggy
voice: Rob
spoken: shine
links: Going Concern: the chapter, practice questions, and simulations
years: as recorded
---

## What going concern means (hook)

```screen
# Can the company last another year?
[left 38]
image opening 1:1 w=480
[right]
big Going concern
list plain
- @what A company that can // __@b1* stay in business__
- @pays And __@b2* pay its debts__ // as they come due
--- @assume
# Its financial statements __@ti1 assume it__
[left 38]
image truck 1:1 w=460
[right]
big @truck A delivery truck is carried at
list
- (v@cost) @cost __@cost+0.2 Its cost__, less depreciation
- (x@quick) @quick Not what it would bring // in __@quick+0.6=yellow a quick sale__
--- @ask
# So somebody has to __@ahd look ahead__
[left 38]
image telescope 1:1 w=500
[right]
list numbers
- @mg __@mg Management__ checks first
- @au Then __@au+0.3 the auditor__ does
--- @we
# When __@ti2=yellow the answer is bad__
logo @we wework | @forty softbank
[left 38]
image coworking 5:4 w=500
[right]
list plain
- @rent It rents out __@sho shared offices__
- @forty SoftBank once valued it // at __@f2 $40 billion__
--- @w1
# __@ti3 One quarter__ lost more than all its cash
logo wework
stack max=397 WeWork, second quarter of 2023
- @w1 gray 397 __@m1 $397 million__ ;; Loss for the quarter
stack max=397
- @w2 green 205 __@m2 $205 million__ ;; Cash
--- @w3
# Three months later, it was bankrupt
logo wework
text @m3 "...__@m3=line substantial doubt__ exists about the Company's // ability to continue as a __@gcq=line going concern__."
small @m3 WeWork's Form 10-Q for the second quarter of 2023, filed August 8, 2023
timeline 0..12
- @w3 2 w=360 August 8, 2023 ;; It gives the warning
- @w4 10 w=360 __@w4+0.2 November 6, 2023__ ;; It files for __@m4 bankruptcy__
```

A going concern is [what] a company that can [b1] stay in business, [pays] and [b2] pay its debts as they come due. [assume] Financial statements [ti1] assume that. It's why [truck] a delivery truck is on the balance sheet at [cost] its cost, less depreciation, and [quick] not at what it would bring in a quick sale. [ask] But sometimes that isn't a safe assumption, so somebody has to [ahd] look ahead and check. [mg] Management does it first, [au] and then the auditor does. [we] Here's what it looks like when [ti2] the answer is bad. [rent] WeWork rents out [sho] shared offices, [forty] and SoftBank once valued it at [f2] $40 billion. [w1] In August 2023, it reported a loss of [m1] $397 million, for just [ti3] one quarter. [w2] It had [m2] $205 million in cash. [w3] And it said that, quote, [m3] "substantial doubt exists about the company's ability to continue as a [gcq] going concern." [w4] Three months later, it filed for [m4] bankruptcy. [title] In this video, we'll see [window] how far ahead you look, [signs] which signs matter, and [plans lift kodak] how you decide if a plan is good enough. Then we'll look at what goes in [notes] the notes, and in [report] the auditor's report.

## Meet Koala Inc. (koala)

```screen
# __@ti1 Every number__ checks out
[left 38]
image store 1:1 w=480
[right]
big Koala Inc.
list plain
- @tents It sells __@tsh tents and hiking boots__
- @priv It is __@npc not a public company__
- @num We are its auditors, // and the numbers are __@chk+0.9 right__
--- @cash
# But __@ti2 look a little longer__
table Koala Inc. |
- @cash Cash on __@k0 March 15__ | ((@k1 $900,000))
- @loss Lost each month | ((@k2 $70,000))
- @loan A loan to pay back in __@k4 November__ | ((@k3 $400,000))
text @say The numbers are right, and Koala Inc. __@sy=yellow might not live__ through the year
```

We'll follow one company from start to finish. Koala Inc. [tents] sells [tsh] tents and hiking boots, [priv] and it [npc] isn't a public company. [num] We're its auditors, and [ti1] every number [chk] checks out. [cash] Today is [k0] March 15, and it has [k1] $900,000 in the bank. But [ti2] look a little longer. [loss] It loses about [k2] $70,000 a month. [loan] And in [k4] November, it has to pay back a loan of [k3] $400,000. [say] So the numbers are right, and the company still [sy] might not live through the year.

## How far ahead you look (window)

```screen
# __@oyr One year__, but from which day?
timeline -1.6..15.8 pad=0
- @ye year gray -1.6..0 Year 1
- @av year gray 0..12 Year 2
- @mar year gray 12..15.8 Year 3
- @ye 0 w=230 __@x3 December 31__ ;; Balance sheet
- @av 2.5 __@x4 March 15__ ;; Available
- @dec 12 w=230 __@x1 December 31__
- @mar 14.5 __@mar+0.2 March 15__
- @gs span green 2.5..14.5 Koala Inc.: one year from here
- @is span gray row=2 0..12 PCAOB: no more than __@w1y one year__ from __@bsd the balance sheet__
note @gaap Under GAAP, a public company's management // counts __@x5 the way Koala Inc.'s does__ ;; Only its auditor's period is shorter
--- @short
# What if management stops at December?
timeline -1.6..15.8 pad=0
- year gray -1.6..0 Year 1
- year gray 0..12 Year 2
- @x2 year gray 12..15.8 Year 3
- 2.5 March 15 ;; Available
- @stop 12 w=230 __@stop=yellow December 31__
- @x2 14.5 __@x2 March 15__
- @stop span gray 2.5..12 As far as management looked
- @go span green row=2 2.5..14.5 As far as we ask it to look
list plain
- @us We ask, but __@us+0.4* we do not do it__ for management
- @no If it says no, we may __@lck lack evidence__: __@qual a qualified opinion, or a disclaimer__
```

First, how far do you look ahead? Nobody can promise that a company will last forever, so there's [oyr] a limit. [ye] The balance sheet date is [x3] December 31, Year 1. [av] Koala's statements will be available to be issued on [x4] March 15. [gs] Its management looks one year ahead from there, and so do we, [mar] to March 15 of Year 3. [is] For a public company, the PCAOB starts the auditor's clock at [bsd] the balance sheet date, and it stops within [w1y] one year. [dec] That's [x1] December 31, Year 2. [gaap] But the company's own management [x5] still uses the longer period, because that's GAAP. [short] And what if Koala's management only looked as far as [stop] December? [go] Then we ask it to keep going, to [x2] March 15. [us] We don't do it for them. [no] If it says no, we may [lck] not have enough evidence, and that can lead to [qual] a qualified opinion, or a disclaimer.

## The warning signs (signs)

```screen
# Four signs turned up __@ti1 in our other work__
cards h=200
- @s1 ![trend] __@l3y Three years // of losses__ ;; __@y1 A bad trend__
- @s2 ![loan] __@nvm A loan due // in November__ ;; __@y2 Money trouble__
- @s3 ![strike] __@stk A strike at // the warehouse__ ;; __@y3 Inside__
- @s4 ![truck] __@lea Its best brand // is leaving__ ;; __@y4 Outside__
--- @more
# __@ti2 More signs__ of each kind
table tight Kind of sign | Look for
- @m1 A bad trend | __@z1 Cash going out faster__ than it comes in, or weak ratios
- @m2 Money trouble | A __@z2 missed loan payment__, or suppliers who want __@x3 cash on delivery__
- @m3 Inside | A company that rides on __@x4 one project__
- @m4 Outside | A __@z3 lost customer__, license, or patent, or a __@z4 big lawsuit__
--- @sum
# __@sum+0.4=yellow No single sign__ settles it
cards h=130
- ![trend] Losses
- ![loan] The loan
- ![strike] The strike
- ![truck] The brand
big @oneq Is it __@prob* probable__ that Koala Inc. cannot __@cpy* pay what it owes__, // when it is due, in __@nyr* the next year__?
text @sd If it is, there is __@sd+0.8 substantial doubt__
```

How did we get worried about Koala? We didn't go looking. We were [ti1] just doing the audit. [s1] The income statements show [l3y] three years of losses. That's [y1] a bad trend. [s2] The loan agreement gives us the date [nvm] in November. That's [y2] money trouble. [s3] The minutes talk about [stk] a strike at the warehouse, a problem [y3] inside the company. [s4] And in January, the brand that sells best told Koala that [lea] it's leaving. That one comes from [y4] outside. [more] Those are the four kinds of signs, and the exam has [ti2] more of each. [m1] For trends, look for [z1] cash going out faster than it comes in. [m2] For money trouble, [z2] a missed loan payment, or suppliers that stop giving credit, and want [x3] cash on delivery. They're the ones who know if a company pays on time. [m3] Inside, a company that depends on [x4] one project. [m4] And outside, losing [z3] a big customer, a license, or a patent, or [z4] getting sued. [sum] No single one of them settles it. Plenty of healthy companies lose money for a year. You put them together, and ask one question: [oneq] is it [prob] probable that the company won't be able to [cpy] pay what it owes, when it's due, in [nyr] the next year? [sd] If it is, there's substantial doubt.

## Follow the cash (cash)

```screen
# The cash __@ti1=yellow runs out in November__
chart h=640 x=0..12 y=-400000..1000000:200000 $ xt="0 March 15, 4 July 15, 8 November 15, 12 March 15"
- @beg! hline gray 0
- @l3+0.4 area gray 8,0 8,-60000 12,-340000 12,0
- @l1 line dark 0,900000 8,340000 dur=2.4
- @l2 line dark 8,340000 8,-60000 dur=0.8
- @l3 line dark 8,-60000 12,-340000 dur=1.6
- @beg (ring@beg2) dot dark 0,900000 at=0.55,960000 ;; $900,000
- @rate! (hl@rate+0.35) note 4.4,700000 ;; $70,000 less a month
- @nov! ring date 8
- @bal! arrow 9,625000 8,340000 ;; $340,000
- @due! arrow 5.75,-265000 date 8 bend=0.3 ;; The loan comes due
- @owes! span 8,322000 8,-42000 dx=-88 ;; $400,000 owed
- @zero! ring 8,0
- @short! (ring@amount) dot dark 12,-340000 at=8.9,-370000 ;; $340,000 short
- @within! ring date 12
- @doubt! (hl@doubt+0.3) arrow 10.5,190000 10.5,-100000 over=1 bend=-0.1 gap=0 ;; Substantial doubt: // it probably can't pay
```

So we draw it. [beg] Koala has [beg2] $900,000 on March 15, [l1] and it loses [rate] $70,000 a month. By [nov] November 15, eight months later, it's down to [bal] $340,000. [due] And that's the day that the loan comes due. [l2] Koala owes [owes] $400,000, and [ti1] it doesn't have it. [zero] The line goes through zero. [l3] Four months after that, at the end of our year, [short] it would be [amount] $340,000 short. That's well inside [within] the period, for us, and for the PCAOB. So the signs do raise [doubt] substantial doubt. But we aren't finished, because Koala's management has some plans.

## Will the plans work? (plans)

```screen
# A plan has to pass __@ti1 two tests__
[left 38]
image plan 1:1 w=460
[right]
list numbers
- @pt1 It will probably __@pt1+0.8* happen__
- @pt2 It will probably __@pt2+0.8 be enough__ // to get through the year
--- @p0
# Koala Inc.'s management has __@ti2 three plans__
cards h=220
- @p1 ![bank] __@xl Extend the loan__ ;; The bank is __@y1 thinking it over__ ;; @a1 __@y6=yellow* It does not count__
- @p2 ![sale] __@sst Sell a store__ ;; __@fyr For sale a year__, and __@y2 no offers__ ;; @a2 __@y7=yellow* It does not count__
- @p3 ![owner] __@opi The owner pays in__ ;; A signed letter for __@y8 $400,000__ ;; @a3 __@a3 It counts__
--- @done
# Does __@ti3 the owner's promise__ pass?
table The first test | What we found
- @t1 Does she __@q1 mean it__? | A signed letter, to pay by __@y3 October 15__
- @t2 Can she __@q2 do it__? | __@y4 $1,000,000__ in shares, __@y5 not pledged__ to anyone
--- @enough
# And __@ti4 is it enough__?
eq @b1 __@b1s $340,000 short__ | @b2 __@b2s + $400,000__ | @b3 = [g:**$60,000 left**]
stack max=400000 The owner's $400,000
- @b2 gray 340000 $340,000 ;; Fills the gap
- @b3 green 60000 __@b4 $60,000__ ;; Left
text @pass Her plan __@pass+0.6 passes both tests__
```

A plan only helps if it passes [ti1] two tests. [pt1] It has to be probable that the plan will really happen. [pt2] And it has to be probable that it's enough to get the company through the year. [p0] Koala's management has [ti2] three plans. [p1] It'll ask the bank to [xl] extend the loan, and the bank is [y1] thinking it over. [a1] A talk isn't a commitment, so that [y6] doesn't count. If the bank had signed, it would. [p2] It'll [sst] sell one of its stores for $500,000. The store has been [fyr] for sale for a year, and [y2] nobody has made an offer. [a2] With no buyer, you can't [y7] count on that, either. [p3] And [opi] the owner will put in [y8] $400,000. This one's different, [a3] and it's the only one that counts. [done] When an owner or a parent company [ti3] promises support, look for two things. [t1] Do they [q1] mean it? She signed a letter that says she'll pay by [y3] October 15. [t2] And can they [q2] do it? She has [y4] a million dollars in shares, and she [y5] hasn't pledged them to anybody. [enough] Now, [ti4] is it enough? [b1] Koala was going to be [b1s] $340,000 short. [b2] With her [b2s] $400,000, [b3] it has [b4] $60,000 left at the end. [pass] So this plan passes both tests.

## The same chart, twice (lift)

```screen
# __@ti1 Her money__ keeps the line above zero
chart h=560 x=0..12 y=-400000..1000000:200000 $ xt="0 March 15, 4 July 15, 8 November 15, 12 March 15"
- @old hline gray 0
- @old (hl@ow) line gray 0,900000 8,340000 8,-60000 12,-340000 ;; Without her money
- @up line green 0,900000 7,410000 7,810000 8,740000 8,340000 12,60000 dur=3
- @jump! arrow 5.5,905000 7,810000 ;; Her $400,000
- @paid! arrow 9.1,690000 8,560000 ;; The loan is paid
- @left (ring@sixty) dot green 12,60000 at=10.2,300000 ;; $60,000 left
text @thin It is thin, but the test is __@prb probable__, not comfortable
--- @but
# What if her shares were __@plg already pledged__?
fork
- @w1 Does she __@w5 mean it__? ;; A signed letter | @w1+0.6 No > It does not count
- @w2 (no) Can she __@w6 do it__? ;; Another lender has __@bkm her shares__ | @w3 No > __@w7=yellow It does not count__
- (end) Koala Inc. makes it through the year
--- @w4
# __@ti2 Whatever we decide__, two more steps
cards h=250
- @w4 ![letter] __@w8 Get the plans in writing__ ;; In the representation letter
- @brd ![board talk] __@brd+0.1 Tell the board__ ;; __@brd+1.1 What we found__
```

Here it is on the chart. [old] This is the cash [ow] without her money. [up] And this is the cash [ti1] with it. In October, [jump] it jumps, in November, [paid] the loan is paid, [left] and at the end of our year, there's still [sixty] $60,000. So her plan takes the doubt away. [thin] It's thin, but [prb] probable is the test, not comfortable. [but] Now change one fact. Say that her shares were [plg] already pledged for another loan. [w1] She still [w5] means it. [w2] But she can't [w6] sell those shares, [w3] so her letter [w7] doesn't count, and the substantial doubt is back. A promise only helps when there's [bkm] money behind it. [w4] [ti2] Whatever we decide, we get management's plans [w8] in writing, in the representation letter, [brd] and we tell the board what we found.

## Kodak, and the word "probable" (kodak)

```screen
# Kodak had __@ti1 a plan__, too
logo kodak
[left 38]
image film 6:5 w=480
[right]
big @ko August 2025
list plain
- @kc __@kc+0.2 $155 million__ in cash, on June 30
- @kd __@ldb A lot of debt__ to deal with
- @k2 The plan: __@pof pay it off__ with // __@z1 extra pension money__
--- @k3
# But it was up to __@opl other people__
logo kodak
big @kq "...__@z2=line not solely within Kodak's control__..."
small @kq From Kodak's second-quarter results, August 11, 2025
list plain
- @np So the plan was __@np+0.8=yellow* not probable__ under U.S. GAAP
- @k1 Kodak had to report __@z3 substantial doubt__
- @bel Management believed in it, and it __@sdc=yellow still did not count__
--- @k4
# __@ti2 The same warning__, and two endings
table | {kodak} | {wework}
- @k4 Substantial doubt | August 11, 2025 | August 8, 2023
- @k4 Three months later | ((@z4 Fully resolved)) | ((@wb=black Bankrupt))
text @pred The warning is __@pred2=yellow not a prediction__ that a company will fail
```

Here's how strict that word "probable" is, in real life. [ko] In August 2025, Kodak, the film and camera company, had [kc] $155 million in cash, [kd] and [ldb] a lot of debt to deal with. [k2] It had [ti1] a plan, too. There was [z1] extra money in its pension plan, and it would use that to [pof] pay off debt, and refinance the rest. [k3] But parts of that plan were up to [opl] other people. So Kodak said that [kq] its plans were, quote, [z2] "not solely within Kodak's control," and [np] that meant they weren't probable under U.S. GAAP. [k1] It had to report [z3] substantial doubt. [bel] Management believed in the plan, and it [sdc] still didn't count. [k4] And three months later, Kodak reported that the problem was [z4] fully resolved. [pred] So remember what [ti2] this warning is. It isn't [pred2] a prediction that the company will fail. [wb] WeWork ended up in bankruptcy, and Kodak didn't.

## What the notes have to say (notes)

```screen
# __@ti1 Who tells the readers__?
cards h=230
- @mgt ![notes] __@mgt Management, first__ ;; __@mgt+1.1 In the notes__
- ![report] Then the auditor ;; In the report
text @miss __@evn Even when the plans work__, there is __@still something to disclose__
--- @n1
# Management discloses it, either way
table The note covers | Plans fix it | Doubt remains
- @n1 __@v5 What caused the doubt__ | Yes | Yes
- @n2 __@v6 How serious management thinks it is__ | Yes | Yes
- @n3 __@v7 Management's plans__ | Yes | Yes
- @n4 __@n4+0.4=arrow A statement__ that there is **substantial doubt** | @n4 ((@v1 No)) | @n5 ((@v2 Yes))
```

Now, [ti1] who tells the readers? [mgt] Management goes first, in the notes. [miss] And here's what people miss. [evn] Even when the plans take the doubt away, like the owner's money does for Koala, there's still [still] something to disclose. [n1] The note says what [v5] caused the doubt, [n2] how [v6] serious management thinks it is, [n3] and what [v7] the plans are. [n4] If the plans fix the problem, that's all. The note [v1] doesn't say there's substantial doubt, because there isn't any now. [n5] If the plans don't fix it, the note [v2] has to say so, in those words.

## What the report says (report)

```screen
# If __@ti1 the doubt remains__, the report says so
[left 57]
doc Substantial Doubt About the Company's Ability to Continue as a Going Concern
- @d2 ...__@words=line substantial doubt__ exists about the
- @d2+0.2 Company's ability to continue as a
- @d2+0.4 __@words2=line going concern__...
- @d3 Our opinion is __@v3* not modified__
- @d3+0.2 with respect to this matter.
[right]
note @clean __@rgt The opinion is clean__ ;; This is a __@v5 separate section__
note @d2 Two phrases it must use ;; "Substantial doubt" and "going concern"
--- @must
# __@ti2 No softer words__
buckets h=190
- @must ![clear] The report says
  - "Substantial doubt"
  - "Going concern"
- @soft ![vague] It never says
  - @soft "It __@soft+0.2=yellow* may be__ unable to continue"
  - @iff "__@iff=yellow* If__ it does not find a lender"
text @pub For __@pbc a public company__, this comes __@rao right after an opinion__ that is __@v6 just as clean__
```

Then comes the auditor's report. Say that [ti1] the doubt is still there. [clean] Here's the surprise. If the note explains the problem properly, [d3] our opinion [v3] isn't modified. [rgt] The numbers are right, and the readers have been told. We add a [v5] separate section, with its own heading, that points to the note. [d2] And it has to use two phrases: [words] "substantial doubt," and [words2] "going concern." [must] [ti2] No softer words, like [soft] "it may be unable to continue [iff] if it doesn't find a lender." [pub] For [pbc] a public company, it's a paragraph [rao] right after the opinion, and the opinion is [v6] just as clean.

## Other ways it can end (ends)

```screen
# __@ti1 Other endings__, and other reports
table What we conclude | Our report
- @e2 Doubt, and __@j2 the note does not say so__ | __@u2* Qualified or adverse__
- @e3 The plans __@j3 take the doubt away__ | Unmodified, and __@u3=yellow* no section__
- @e4 It __@j4 cannot stay in business__, // but __@act its statements say it can__ | __@u4 Adverse__
--- @e5
# No evidence, or no more doubt
table What we conclude | Our report
- @e5 We cannot get __@j5 enough evidence__ | __@u5* Qualified, or a disclaimer__
- @e6 Last year's doubt __@j6 is gone__ | Last year's section is __@u6=yellow not repeated__
--- @liq
# When a company is about to __@ti2 close for good__
[left 38]
image sale 1:1 w=460
[right]
big @liq It stops using the // __@gcb going concern basis__
text @lb Now its statements show what it // __@j8 expects to collect and pay__ // as it shuts down
small @lb This is the liquidation basis of accounting
```

That was one ending. There are [ti1] others, and the exam likes them. [e2] If the doubt is real, and [j2] the note doesn't say so, that breaks GAAP, and the opinion is [u2] qualified or adverse. [e3] If the plans [j3] take the doubt away, there's [u3] no section. But we still check the note. [e4] If Koala [j4] can't stay in business at all, but [act] its statements act as if it can, that's [u4] adverse. [e5] If we can't get [j5] enough evidence, it's a limit on our work, so it's [u5] qualified, or a disclaimer. [e6] And if there was doubt last year, and [j6] it's gone this year, last year's section [u6] isn't repeated, even when both years are in the report. [liq] There's one more. When a company is about to [ti2] close for good, it stops using the [gcb] going concern basis, and [lb] its statements show [j8] what it expects to collect and pay as it shuts down.

## The whole thing on one screen (recap)

```screen
# From the signs to the report
recap
- @r1 :triangle-alert: The signs | Weigh them __@z1* together__
- @r2 :calendar-range: The period | __@z2* A year__ from the date they are available, // or, for a public company, __@bs2 the balance sheet__
- @r3 :circle-question-mark: The doubt | It __@z3* probably__ cannot pay its debts
- @r4 :clipboard-list: The plans | __@z4* Likely to happen__, and __@z5* enough__
- @r5 :notebook-text: The notes | The cause and the plans, __@z6* either way__
- @r6 :file-check: The report | __@z7* A clean opinion__, and __@z8 one more section__
```

So, for a company like Koala. [r1] Weigh the signs [z1] together. [r2] Look [z2] one year ahead from the day that the statements are available. For a public company, the auditor's year starts at [bs2] the balance sheet. [r3] There's substantial doubt if it's [z3] probable that the company can't pay its debts as they come due. [r4] A plan only counts if it's [z4] likely to happen, and [z5] likely to be enough. [r5] The notes explain the cause and the plans, [z6] either way. [r6] And if the doubt is still there, and the notes say so, the opinion [z7] stays clean, with [z8] one more section.

## Where to go next (outro)

So the numbers can all be right, and there can still be something that you have to say. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, it's management's turn to put something in writing, and our letter comes back with changes. [date] See you there.
