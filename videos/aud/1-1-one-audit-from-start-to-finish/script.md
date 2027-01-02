---
number: 1.1
title: One audit // from start to finish
subtitle: Bear Co., from the first call to the signed report
bear: flag
voice: Boyd
spoken: shine
strip: Accept | Plan | Test controls | Test balances | Report
links: Nature and Scope of Engagements: the chapter and practice questions
---

## What an audit is (hook)

```screen
# An audit is __@ti1 a check from outside__
[left 38]
image audit 1:1 w=500
[right]
big __@aud* An audit__
list plain
- @fs It checks a company's // __@fs2 financial statements__
- @out The people who do it // __@out2 do not work there__
--- @own
# A company writes __@ti2 its own statements__
[left 38]
image own-homework 1:1 w=500
[right]
big @hw It's like grading // __@hw2 your own homework__
list plain
- @ban So __@ban2 banks and investors__ // want somebody else to look
--- @wal
# Walmart has an audit __@ti3 every year__
logo walmart | @ey ey
[left 38]
image supermarket 1:1 w=470
[right]
list plain
- @ey Its auditor is __@ey2 the firm EY__
- @sin Since __@s69 1969__, before Walmart // sold shares to the public
- @fee A year of audit fees: __@fee2 $44.7 million__
small @fee Walmart, Form 10-K for fiscal 2026, // and 2026 proxy statement
--- @tim
# EY signed __@ti4 41 days__ after the year ended
logo walmart | ey
timeline 0..90 pad=0
- @tim year gray 0..90 2026
- @jan 31 ^ w=340 __@jan+0.3 January 31__ ;; The year ends
- @mar 72 ^ w=340 __@mar+0.3 March 13__ ;; EY signs its report
- @d41 span green 31..72 41 days
text @long An audit starts __@long2* long before__ the year ends
```

An [aud] audit is a check of [fs] a company's [fs2] financial statements. [out] And the people who do it [out2] don't work for the company, so it's [ti1] a check from outside. Why does anybody need one? [own] Well, a company writes [ti2] its own statements. [hw] That's a little like [hw2] grading your own homework. [ban] So before they put money in, [ban2] banks and investors want somebody else to look. [wal] Even Walmart has an audit [ti3] every year. [ey] Its auditor is a firm called [ey2] {EY|E Y}, [sin] and it has been since [s69] 1969, before Walmart sold any shares to the public. [fee] In fiscal 2026, the audit fees were [fee2] $44.7 million. [tim] That year ended on [jan] January 31st, 2026. [mar] {EY|E Y} signed its report on [d41] March 13th, just [ti4] 41 days later. How do you check a company that big in 41 days? You can't. [long] The work starts [long2] long before the year ends. [title] In this video, we'll follow one audit from start to finish, for [who] a much smaller company. We'll see [sure] how sure an auditor can be, and [rules] whose rules we follow. Then we'll [plan] plan it, test [ctrl] the controls [bal] and the numbers, [sign] and sign the report. And we'll see [stuck] what to do when the evidence is gone, and [kinds] what other kinds of audits there are.

## Meet Bear Co. (who)

```screen
# Bear Co.'s bank __@ti1 wants an audit__
[left 38]
image gear-shop 1:1 w=490
[right]
big Bear Co.
list plain
- @b1 It sells __@b2 tents and sleeping bags__
- @pri It is __@pri2 private__: the public // cannot buy its shares
- @bk The bank wants audited statements // by __@bk2 the middle of March__
- @we We are its auditors, // __@we2 Honeycomb & Hollow LLP__
--- @job
# Two jobs, for __@ti2 two different people__
buckets h=190
- @man ![gear-shop] Management
  - @m1 __@m1+0.3 Runs__ the company
  - @m2 __@m2+0.3* Writes__ the statements
- @aut ![audit] The auditor
  - @a1 __@a1+0.3 Checks__ the statements
  - @a2 Gives __@a2+0.3* an opinion__
--- @op
# The whole audit leads to __@ti3 one sentence__
doc Independent Auditor's Report ;; Opinion
- @op "In our opinion, the ... financial statements
- @fa __@fa=line present fairly__, __@mt=line in all material respects__, ...
- @gp in accordance with __@gp=line accounting principles generally accepted__..."
--- @wds
# Two words __@ti4 in that sentence__
cards h=210
- @f1 ![law-books] __@f1b* Fairly__ ;; The statements follow the rules: // for Bear Co., U.S. GAAP
- @f3 ![banker] __@f3b* Material__ ;; Big enough to change // what a reader would decide
list
- (x@fi) @fi A mistake of $50? It __@fi2=yellow does not matter__ to the bank
- (v@fh) @fh A mistake of $500,000? It __@fh2 might__
```

This is Bear Co. [b1] It sells [b2] tents and sleeping bags. [pri] It's [pri2] private, which means that the public can't buy its shares. But it wants a loan, and [ti1] the bank wants an audit first. [bk] It needs our report by [bk2] the middle of March. [we] We're the auditors, [we2] Honeycomb and Hollow. [job] There are two jobs here, for [ti2] two different people. [man] Management means the people [m1] who run the company. [m2] They write the statements, and they answer for them. [aut] The auditor [a1] checks the statements, [a2] and gives an opinion on them. [op] And that opinion is really [ti3] one sentence in a report. It says that the statements [fa] "present fairly," [mt] "in all material respects," [gp] under a set of accounting rules. [wds] Two words [ti4] in there matter most. [f1] [f1b] Fairly means that the statements follow the rules. For Bear Co., that's U.S. GAAP. [f3] And [f3b] material means big enough to change what a reader would decide. [fi] A mistake of $50 [fi2] won't matter to the bank. [fh] A mistake of $500,000 [fh2] might.

## How sure can an auditor be? (sure)

```screen
# High, but __@ti1=yellow not absolute__
svg h=430
<bar x="0" y="20" width="1180" class="green" data-at="hi" />
<bar x="1200" y="20" width="140" class="hatch" data-at="ar" />
<g data-at="hi"><text x="0" y="170" font-weight="500" hl="ra*">Reasonable assurance</text><text class="ax" x="0" y="222">High assurance that the statements as a whole have</text></g>
<text class="ax" x="0" y="270" data-at="mis" hl="mis2*">no material misstatement,</text>
<text class="ax" x="0" y="318" data-at="fra">by error or by fraud</text>
<g data-at="ar"><text x="1200" y="170" font-weight="500" hl="ar2*">Audit risk</text><text class="ax" x="1200" y="222">The statements are</text><text class="ax" x="1200" y="270">materially wrong, and</text><text class="ax" x="1200" y="318">we say they are <tspan data-at="ar3" data-fx="ink" data-hide="1">fine</tspan></text></g>
text @low We have to get audit risk __@low2* low enough__
--- @why
# Why can't it be __@ti2 zero__?
cards h=190
- @w1 ![calculator-tape] __@w1b Estimates__ ;; They are about the future
- @w2 ![packages] __@w2b Samples__ ;; We test some sales, not all of them
- @w3 ![two-hide] __@w3b Collusion__ ;; People can hide a fraud together
- @w4 ![calendar] __@w4b Time and cost__ ;; The bank needs the report in March
text @gua So an audit is __@gua2=yellow* not a guarantee__
```

So when we sign that sentence, how sure are we? [hi] The exam's words are [ra] reasonable assurance. We're highly sure that the statements, as a whole, have [mis] no [mis2] material misstatement. That means nothing big that's wrong, or missing, [fra] by error or by fraud. So the assurance is high, but [ti1] not absolute. [ar] The part that's left is called [ar2] audit risk. It's the risk that the statements are materially wrong, [ar3] and we say that they're fine. [low] We have to get that risk [low2] low enough. But it's never zero. [why] Why [ti2] not? [w1] Some numbers are [w1b] estimates, like how much of what customers owe will never be paid. [w2] We test [w2b] samples, not every single sale. [w3] Two people can work together to hide a fraud, which is called [w3b] collusion. [w4] And there's [w4b] time, and cost. [gua] So an audit is [gua2] not a guarantee.

## Whose rules do we follow? (rules)

```screen
# It depends on __@ti1 who can buy the shares__
buckets h=190
- @iss ![supermarket] __@iss2* An issuer__, like Walmart
  - @i1 It sells shares or bonds to __@i1b the public__
  - @i2 It files reports with __@i2b the SEC__
- @non ![gear-shop] __@non2* A nonissuer__, like Bear Co.
  - @n1 __@n1+0.3 Everybody else__, // like most charities, and cities
--- @brd
# Two groups __@ti4 write the standards__
table The audit of | Who writes the standards | What they are called
- @b1 An issuer | __@b2 PCAOB__ ;; Public Company Accounting // Oversight Board | @g1 __@g2 PCAOB standards__
- @b3 A nonissuer | __@b4 AICPA__ ;; American Institute of CPAs | @g3 __@gaas* GAAS__ ;; Generally accepted // auditing standards
--- @wd
# Two words to read __@ti2 closely__
table The word | What it asks for
- @mu __@mu+0.4* Must__ | __@mu2 Always__ do it
- @sh __@sh+0.4* Should__ | Do it, too. But in a rare case, // __@sh2 another way__ may do the same job, // and you __@sh3 write down why__
--- @five
# GAAS has five rules for __@ti3 every audit__
[left 38]
image law-books 1:1 w=480
[right]
list numbers
- @r1 Be ethical, and __@r1b independent__
- @r2 Keep __@r2b a questioning mind__
- @r3 Use your __@r3b judgment__
- @r4 Get __@r4b enough good evidence__
- @r5 Follow __@r5b every standard__ that applies
```

Auditors follow written rules, called standards. And which ones depends on [ti1] who can buy the company's shares. [iss] Walmart is [iss2] an issuer. [i1] It sells shares to [i1b] the public, [i2] and files its reports with [i2b] the SEC. [non] Bear Co. is [non2] a nonissuer, [n1] which is everybody else, like most charities, and cities. [brd] Two groups [ti4] write the standards. [b1] For an issuer, it's [b2] the PCAOB, [g1] and we just say [g2] PCAOB standards. [b3] For a nonissuer, it's [b4] the AICPA. [g3] Its standards are called generally accepted auditing standards, [gaas] or GAAS. So that's what we follow. [wd] In those standards, [ti2] two small words matter a lot. [mu] Must means that you [mu2] always do it. [sh] Should means do it, too. But in a rare case, you can do the job [sh2] another way, and then you have to [sh3] write down why. [five] And GAAS has five rules for [ti3] every audit. [r1] Be ethical, and [r1b] independent. [r2] Keep [r2b] a questioning mind. [r3] Use your [r3b] judgment. [r4] Get [r4b] enough good evidence. [r5] And follow [r5b] every standard that applies.

## Before the year is over (plan)

```screen
strip 1
strip done 1 @july July
# First, do we __@ti1 take the job__?
[left 38]
image handshake 1:1 w=500
[right]
list
- (v@q1) @q1 Can we __@q1b trust__ the people who run it?
- (v@q2) @q2 Are we __@q2b independent__?
- (v@q3) @q3 Do we agree on __@q3b the terms__?
--- @el
# The terms go in __@el2 an engagement letter__
[left 58]
doc Engagement letter ;; Honeycomb & Hollow LLP, July 20
- @e1 Write the statements | __@e1b Bear Co.__
- @e2 Keep good controls | __@e2b Bear Co.__
- @e3 Give us full access | __@e3b Bear Co.__
- @e4 Audit, and give an opinion | __@e4b We do__
[right]
text @yr Next year, we ask // all three questions __@yr2* again__
--- @sep
strip 2
strip done 2 @sep September
# Next, where could the statements __@ti2 be wrong__?
[left 38]
image review-talk 1:1 w=490
[right]
list plain
- @p1 Bear Co.'s managers get __@p1b a bonus__ // when sales go up
- @p2 It has __@p2b three big new customers__
- @p3 So the biggest risk is __@p3b=yellow* in sales__
--- @hrs
# We spend our hours __@ti3 where the risk is__
stack max=400 Bear Co.'s audit: 400 hours
- @h1 green 160 __@h1b 160__ ;; Sales, and what // customers owe
- @h2 gray 100 100 ;; Inventory
- @h3 gray 80 80 ;; Payables
- @h4 gray 60 60 ;; Cash, and the rest
table
- @st __@st+0.4* The audit strategy__ | What matters, and __@st2 why__
- @pl __@pl+0.4* The audit plan__ | Each test, and __@pl2 how__ we do it
```

[july] It's July, and Bear Co.'s year doesn't end until December. First, do we [ti1] take the job at all? [q1] Can we [q1b] trust the people who run this company? [q2] Are we [q2b] independent? That means that nothing ties us to it, like shares, or a family member. [q3] And do we agree on [q3b] the terms? We do, [el] so we both sign [el2] an engagement letter. [e1] It says that [e1b] Bear Co. writes the statements, [e2] [e2b] keeps good controls, [e3] and [e3b] gives us everything we ask for. [e4] And [e4b] we audit. [yr] Next year, we'll ask those three questions [yr2] again. [sep] In September, we plan. Where could the statements [ti2] be wrong? [p1] Well, the managers get [p1b] a bonus when sales go up. [p2] And there are [p2b] three big new customers this year. [p3] So somebody may want sales to look higher than they are. [p3b] That's our biggest risk. [hrs] We have about 400 hours, and we spend them [ti3] where the risk is. [h1] Sales, and what customers owe, get the most, [h1b] 160 hours. [h2] Then inventory, [h3] payables, [h4] and cash and the rest. [st] The big picture, what matters and [st2] why, is called the audit strategy. [pl] The list of tests, and [pl2] how we'll do them, is the audit plan.

## Does Bear Co. check itself? (ctrl)

```screen
strip 3
strip done 3 @oct October
# How does Bear Co. __@ti1 catch its own mistakes__?
[left 38]
image packages 1:1 w=480
[right]
big __@ic* Internal control__
list plain
- @c1 The warehouse sends the tents, // and fills out __@c1b a shipping paper__
- @c2 No paper? Then the computer // __@c2b will not send a bill__
- @c3 So no shipment, __@c3b no sale__
--- @t25
# We test the control on __@ti2 25 sales__
blocks 25 ;; Sale 1 | Sale 25
- @all green 25
list
- (v@rel) @rel It works, so we can do __@rel2 fewer tests__ of sales later
- (!@nev) @nev But for __@mat anything material__, __@nev2=yellow* never none__
```

[oct] In October, we look at how Bear Co. [ti1] catches its own mistakes. That's called [ic] internal control. [c1] When tents leave the warehouse, somebody fills out [c1b] a shipping paper. [c2] And without that paper, the computer [c2b] won't send the customer a bill. [c3] So with no shipment, there should be [c3b] no sale. [t25] Does it work? We pick [ti2] 25 sales, and look for the paper. [all] All 25 have one. [rel] So we can rely on that control, and do [rel2] fewer tests of sales later. [nev] But fewer never means [nev2] none. Any control can fail, so we always test the numbers themselves [mat] when they're material.

## Test the numbers (bal)

```screen
strip 4
# December 31: we watch them __@ti1 count the tents__
[left 46]
image tent-watch 3:2 w=640
[right]
list plain
- @wa They count, and __@wa2 we watch__
- @so We count __@so2 some of it ourselves__
- @on By March, these tents // __@on2=yellow will be gone__
--- @let
# In January, we __@ti2 ask the customers__
[left 52]
doc __@sun Sun Bear Sporting__ ;; Reply to our letter, January 14
- @s1 Your books say that we owe | ((@s1b=black $34,000))
- @s2 40 tents we sent back in December | __@s2b (7,400)__
- (total) @s3 What we really owe | ((@s3b $26,600))
[right]
big @con __@con2* Confirmation__
text We write to a customer, // and the customer // __@ans answers us__
--- @one
strip done 4 @en December to February
# Is it __@ti3 only one mistake__?
[left 38]
image tents-back 1:1 w=490
[right]
list plain
- @th We check the other returns, // and find __@th2 three more__
- @tw Sales are ((@tw2 $21,000)) too high in all
- @fix Management __@fix2 corrects its books__
- @en Now we have evidence that is // __@suf* sufficient__ and __@ap* appropriate__
```

On December 31st, Bear Co. [ti1] counts everything in its warehouse. [wa] They count, and [wa2] we watch. [so] And we count [so2] some of it ourselves. [on] By March, [on2] these tents will be gone. [let] In January, we [ti2] ask the customers what they owe. [con] That's called [con2] confirmation. We write to them, and they [ans] write back to us. This one is from a store called [sun] Sun Bear Sporting. [s1] Bear Co.'s books say that it owes [s1b] $34,000. [s2] But in December, the store sent back 40 tents, [s2b] and nobody took them off its bill. [s3] So it really owes [s3b] $26,600. [one] Now a good auditor asks, is it [ti3] only one mistake? [th] We check the other tents that came back, and find [th2] three more like it. [tw] In all, sales are [tw2] $21,000 too high. [fix] We tell management, and it [fix2] corrects the books. [en] Now we have our evidence. The exam says that it has to be [suf] sufficient, which means enough of it, [ap] and appropriate, which means the right kind.

## Finish, and sign (sign)

```screen
strip 5
# Three questions __@ti1 before we sign__
list numbers
- @l1 Did anything __@l1b happen after__ December 31? ;; __@l1c Subsequent events__
- @l2 Did management __@l2b put it in writing__? ;; __@l2c The representation letter__
- @l3 Do we have __@l3b enough evidence__? ;; Look back at everything
--- @mar
strip done 5 @mar March 5
# The bank has its report __@ti2 in time__
[left 38]
image report 1:1 w=470
[right]
big __@un* An unmodified opinion__
list plain
- @cl People also call it __@cl2 clean__
- @fair The statements // __@fair2 present fairly__, with nothing to add
--- @map
strip off
# Most of the steps came __@ti3 before the year ended__
timeline 0..8.2
- @t1 0 w=200 __@t1 July__ ;; Accept
- @t2 2 __@t2 September__ ;; Plan
- @t3 3.5 __@t3 October__ ;; Test controls
- @t4 6 w=340 __@t4 December 31__ ;; Watch the count
- @t5 8.2 ^ __@t5 March 5__ ;; Sign
- @ye span green 0..6 Before the year ends
- @aft span gray 6..8.2 Test balances
```

Before [ti1] we sign, we ask three more questions. [l1] Did anything important [l1b] happen after December 31st? Those are called [l1c] subsequent events. [l2] Has management [l2b] put its answers in writing? It signs a letter that says, we gave you everything, and these statements are our job. That's [l2c] the representation letter. [l3] And when we look back at all of it, do we have [l3b] enough evidence? [mar] We do. So on March 5th, we sign the report, and the bank has it [ti2] in time. [un] It's an unmodified opinion, [cl] which most people call [cl2] a clean one. [fair] It says that the statements [fair2] present fairly, and it doesn't add a "but." [map] So here's the whole audit on one line. [ti3] Most of the steps came [ye] before the year ended. That's how an auditor can sign [aft] so soon after it. [pause 0.8] We took the job in [t1] July, planned in [t2] September, and tested the controls in [t3] October. Then we watched the count on [t4] December 31st, tested the balances, and signed on [t5] March 5th.

## What if the evidence is gone? (stuck)

```screen
# A flood ruins __@ti1 Bear Co.'s records__
[left 38]
image flooded-office 1:1 w=490
[right]
list plain
- @fl It happens __@fl2 in February__
- @ot We cannot get the evidence // __@ot2 any other way__
- @no So for some numbers, // we __@no2=yellow do not know__
--- @how
# How much of the statements __@ti2 does it touch__?
buckets
- @one Only what customers owe
  - @on15 __@on15+0.3 15%__ of Bear Co.'s assets
  - @qu __@qu2* A qualified opinion__
  - @ex The statements are fine, __@ex2 except for that__
- @mst Most of the accounts
  - @ds __@ds2* A disclaimer__
  - @dn We give __@dn2=yellow no opinion__
  - @wd Or we __@wd2 leave the audit__
text @dc Either way, we __@dc2 write down__ what happened
```

But let's change one fact. [fl] It's [fl2] February, and a flood [ti1] ruins Bear Co.'s records. [ot] We try to get the evidence [ot2] some other way, and we can't. [no] So for some of these numbers, [no2] we just don't know. [how] What we do depends on how much [ti2] it touches. [one] Say that it's only what customers owe, [on15] which is 15% of assets. That's material, but it's only one part. [qu] So we give [qu2] a qualified opinion. [ex] It says that the statements are fine, [ex2] except for that. [mst] Now say that it's most of the accounts. [ds] Then we write [ds2] a disclaimer, [dn] which means that we give [dn2] no opinion at all. [wd] Or [wd2] we leave the audit. [dc] And either way, we [dc2] write down what happened, and why.

## Other kinds of audits (kinds)

```screen
# Walmart's audit __@ti1 has two opinions__
logo walmart | ey
[left 38]
image two-books 1:1 w=470
[right]
big __@int* An integrated audit__
list numbers
- @k1 One opinion on __@k1b the statements__
- @k2 One on __@k2b internal control__ // over financial reporting
--- @oth
# Three more __@ti2 you should know__
cards h=200
- @o1 ![checklist] __@o1b A compliance audit__ ;; Did you follow // the law, or the terms // of a grant?
- @o2 ![government] __@o2b A single audit__ ;; $1 million or more // of federal awards // in a year
- @o3 ![piggybank] __@o3b A benefit plan audit__ ;; A retirement plan, // under ERISA
small @er ERISA is the __@er+0.3 Employee Retirement Income Security Act__
```

There are other kinds of audits, too. [int] Walmart gets an integrated audit, which means that it [ti1] has two opinions. [k1] One is on [k1b] the statements. [k2] And one is on [k2b] its internal control. The Sarbanes-Oxley Act asks for that at larger public companies. [oth] And here are [ti2] three more. [o1] A [o1b] compliance audit asks if somebody followed a law, or the terms of a grant. [o2] When a city or a charity spends $1 million or more of federal awards in a year, it needs [o2b] a single audit. [o3] And a company's retirement plan can need [o3b] an audit of its own. [pause 0.8] The law behind that one is called [er] ERISA, and it protects the people who are counting on the plan.

## One audit, start to finish (recap)

```screen
# One audit, from __@ti1 start to finish__
recap
- @r1 :search-check: An audit | A check from outside, __@r1+1.2* with an opinion__
- @r2 :gauge: Reasonable assurance | High, __@r2+1.2=yellow* not absolute__
- @r3 :scale: Whose standards | Nonissuer: __@r3+1.2* AICPA__. Issuer: __@r3+2.2* PCAOB__
- @r4 :handshake: Before the year ends | __@r4+1* Accept, plan, test controls__
- @r5 :calendar-check: Around and after | __@r5+1.2* Test balances, finish, sign__
- @r6 :cloud-rain: Evidence is gone | Qualify, disclaim, __@r6+1.5 or leave__
```

So here's an audit, [ti1] from start to finish. [r1] It's a check from outside, and it ends in an opinion. [r2] That opinion gives reasonable assurance, which is high, but not absolute. [r3] For a nonissuer, we follow the AICPA's standards, and for an issuer, the PCAOB's. [r4] Before the year ends, we accept the client, we plan, and we test the controls. [r5] Then we test the balances, finish up, and sign. [r6] And if the evidence is gone, we qualify, we disclaim, or we leave.

## Where to go next (outro)

[links] So the next time that you see an auditor's one-page report, you'll know about the eight months behind it. [next] In the next video, another company needs financial statements, but it may not need an audit. We'll see what else a CPA can do, and what each one is worth to a bank. [date] Come back when you're ready.
