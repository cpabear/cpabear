---
number: 3.3
title: Direct, parallel, phased, // or pilot: switching systems
subtitle: Four ways to replace a system, and three totals to check
bear: biplane
spoken: shine
links: Change Management: the chapter, its practice questions, and a simulation
---

## One weekend at a bank (hook)

```screen
# __@apr TSB, April 2018__: one weekend, and __@nw a new system__
[left 38]
image bank 1:1 w=480
[right]
big @dt What about the data?
text @dt2 __@dt3 It moved successfully__, // one of its regulators said
--- @f1
# TSB's new system __@f2=yellow started to fail__ right away
cards h=220
- @s1 ![teller] The branches
- @s2 ![flip-phone] The phones
- @s3 ![monitor] The website
- @s4 ![smartphone] The app
text @cus ((@cus+0.5 5.2 million)) customers, and // __@shr=yellow a significant share__ of them were affected
--- @back
# Could it __@bk go back__ to the old system?
[left 38]
image closed-door 1:1 w=430
[right]
big @imp "__@imp+0.3=line Essentially impossible__"
text @dec Back to normal __@dec2 in December__
text @fine Fined ((@fine2=black £48.65 million))
```

Over one weekend in April 2018, a British bank called [apr] {TSB|T S B} moved all of its customers from an old computer system [nw] to a new one. [dt] And [dt2] the data got there. One of its regulators looked into all of this later, and said that the data itself [dt3] moved successfully. [f1] But the new system [f2] started to fail right away. [s1] The branches, [s2] the phones, [s3] the website, [s4] and the app all had trouble. {TSB|T S B} had [cus] 5.2 million customers, and [shr] a significant share of them were affected. [back] Could it [bk] go back to the old system? The regulator called that [imp] essentially impossible. [dec] It took [dec2] until December before things were normal again. And the regulators [fine] fined it [fine2] {£48.65 million|forty-eight point six five million pounds}. [title] Switching from one system to another is called a system conversion. In this video, we'll look at four ways to do it, and what each one leaves you when something goes wrong. Then we'll check that the data really came along.

## All at once (direct)

```screen
# __@dir* Direct__: the old one stops, and the new one starts
svg h=400
<g data-at="old" data-fx="fade"><text x="0" y="62" style="font-size:44px">Old</text><bar x="160" y="8" width="700" height="80" class="gray" /></g>
<g data-at="fri" data-fx="fade"><text x="860" y="142" class="ax" text-anchor="end">Friday evening</text></g>
<g data-at="sw" data-fx="fade"><path class="gr" d="M880 0V320" /><text x="900" y="360" class="ax">Monday morning</text></g>
<g data-at="new" data-fx="fade"><text x="0" y="250" style="font-size:44px">New</text><bar x="900" y="196" width="680" height="80" class="green" /></g>
--- @cheap
# Cheap, and __@risk2=yellow nothing to fall back on__
[left 38]
image rope-ends-here 1:1 w=480
[right]
big @cheap The __@ch2* lowest cost__
text @ch3 One system, and nobody works twice
big @risk The __@r2b* highest risk__
text @gone If the new one fails, the old one is gone
text @tsb TSB moved most of its data this way
--- @whyd
# If you go direct, __@rdy get ready first__
[left 38]
image robot-test 1:1 w=480
[right]
list numbers
- @do1 __@do1+0.5 Test it__ with as much work as it will really have
- @do2 __@do2+0.5 Write down how to go back__, // and who decides
text @cut At TSB, one of those tests was __@cut2=yellow cut back__
text @cut3 The full test would probably have found // a problem that hit __@cut4=yellow the website and the app__
```

Bear Co. is replacing its billing system, and it has the same choice to make. The first way is [dir] a direct cutover. [old] On Friday evening, [fri] the old system shuts down. [sw] And on Monday morning, [new] everybody's on the new one. [cheap] It's [ch2] the cheapest way. [ch3] You only ever pay for one system, and nobody does their work twice. [risk] But if the new one fails on Monday, what do you do? [gone] The old one's gone. That's [r2b] [risk2] the highest risk of the four. [tsb] {TSB|T S B} moved most of its data in one go, too. [pause 0.8] [whyd] So why would anybody choose it? Sometimes the two systems just can't run side by side. Then you [rdy] get ready before the weekend. [do1] You test the new system with as much work as it'll really have. [do2] And you write down how you'd go back, and who decides. [cut] At {TSB|T S B}, the regulator found that one of those tests had been [cut2] cut back. [cut3] And it said that the full test would probably have found a problem that took down [cut4] the website and the app.

## Both at once (parallel)

```screen
# __@par* Parallel__: run both, and compare them
svg h=400
<g data-at="old2" data-fx="fade"><text x="0" y="62" style="font-size:44px">Old</text><bar x="160" y="8" width="980" height="80" class="gray" /></g>
<g data-at="new2" data-fx="fade"><text x="0" y="214" style="font-size:44px">New</text><bar x="580" y="160" width="1000" height="80" class="green" /></g>
<g data-at="both" data-fx="fade"><path class="gr" d="M562 0V290M1158 0V290" /><text x="860" y="336" class="ax" text-anchor="middle" hl="both+0.3">Three months, both running</text></g>
--- @cmp
# Why pay for both? So that you can __@cmp2 compare them__
[left 64]
table Billed | Old | New | Off by
- @oct October | $318,420 | @oct2 $318,420 | @oct3 ((@oct3+0.2 $0))
- @nov November | $322,905 | @nov2 $322,150 | @nov3 ((@nov3+0.2=black $755))
text @why Something is wrong, and // __@why2 the old one still does the real work__
[right]
image notes-tieout-clipboard 1:1 w=380
--- @low
# Safe, and __@high2 you pay for it__
[left 38]
image invoice-keying-clerk 1:1 w=480
[right]
big @low The __@low2* lowest risk__
big @high The __@high+0.5* highest cost__
text @twice The billing clerks do everything __@twice2=yellow twice__
--- @dif
# Is the new system __@dif2 always the one that's wrong__?
[left 38]
image old-computer 1:1 w=480
[right]
big @oldw No: __@oldw2=yellow the old one__ may have been // wrong for years
text @exp Somebody has to __@exp2 explain the $755__ // before the old one goes off
```

The second way is the most careful. It's [par] a parallel conversion. [old2] The old system keeps running, [new2] the new one starts beside it, [both] and for three months, every bill goes through both. [cmp] Why would anybody pay for that? [oct] [oct2] Because [cmp2] you can compare them. In October, they agree, [oct3] to the dollar. [nov] [nov2] In November, they don't. [nov3] The new one is $755 short. [why] So something's wrong, and you've found out while [why2] the old one is still doing the real work. [low] That's [low2] the lowest risk of the four. [high] [high2] It's also the highest cost, because [twice] the billing clerks are doing everything [twice2] twice. [pause 0.8] [dif] And when the two don't agree, it isn't [dif2] always the new one that's wrong. [oldw] Sometimes [oldw2] the old system has had a mistake in it for years, and nobody noticed. Either way, [exp] somebody has to [exp2] explain that $755 before the old system goes off.

## One place first (pilot)

```screen
# __@p1* Pilot__: one place goes first
svg h=420
<text x="0" y="48" style="font-size:44px" hl="p1+0.5">Denver</text><bar x="260" y="0" width="330" height="66" class="gray" />
<g data-at="p1" data-fx="fade"><bar x="606" y="0" width="974" height="66" class="green" /></g>
<text x="0" y="152" style="font-size:44px">Austin</text><bar x="260" y="104" width="830" height="66" class="gray" />
<g data-at="p2" data-fx="fade"><bar x="1106" y="104" width="474" height="66" class="green" /></g>
<text x="0" y="256" style="font-size:44px">Tampa</text><bar x="260" y="208" width="830" height="66" class="gray" />
<g data-at="p2+0.2" data-fx="fade"><bar x="1106" y="208" width="474" height="66" class="green" /></g>
<text x="0" y="360" style="font-size:44px">Boston</text><bar x="260" y="312" width="830" height="66" class="gray" />
<g data-at="p2+0.4" data-fx="fade"><bar x="1106" y="312" width="474" height="66" class="green" /></g>
text @pgood If it fails, it fails __@pgood+1.5 in Denver only__
--- @pbad
# What could a pilot __@miss=yellow still miss__?
[left 38]
image invoice 1:1 w=480
[right]
big @den Denver: __@den2 a few hundred bills__
text @fin The new system is fine with those
big @all All four offices at once
text @chk It might __@chk2=yellow choke__
--- @typ
# So which office __@typ2 should go first__?
[left 38]
image office 1:1 w=440
[right]
big @nos Not __@nos2=yellow the smallest__ one
text @evr One that does __@evr2 a bit of everything__
```

The other two are in between. Bear Co. has four offices. [p1] In a pilot, Denver goes first, and the other three stay where they are. [pgood] If the new system falls over, it falls over in Denver, and you fix it there. [p2] Once it's working, the rest of them switch. [pbad] So what could you [miss] still miss? [den] Denver only sends [den2] a few hundred bills. [fin] The new system might be fine with those, [all] and [chk] [chk2] choke when all four offices are on it. [pause 0.8] [typ] So think about [typ2] which office goes first. [nos] Don't pick [nos2] the smallest one, just because it's easy. [evr] Pick one that does [evr2] a bit of everything, so that it runs into the same problems that the others would have.

## One piece at a time (phased)

```screen
# __@pha* Phased__: one piece goes first
svg h=420
<text x="0" y="48" style="font-size:44px" hl="h1+0.3">Billing</text><bar x="260" y="0" width="250" height="66" class="gray" />
<g data-at="h1" data-fx="fade"><bar x="526" y="0" width="1054" height="66" class="green" /></g>
<text x="0" y="152" style="font-size:44px" hl="h2+0.3">Payables</text><bar x="260" y="104" width="510" height="66" class="gray" />
<g data-at="h2" data-fx="fade"><bar x="786" y="104" width="794" height="66" class="green" /></g>
<text x="0" y="256" style="font-size:44px" hl="h3+0.3">Inventory</text><bar x="260" y="208" width="770" height="66" class="gray" />
<g data-at="h3" data-fx="fade"><bar x="1046" y="208" width="534" height="66" class="green" /></g>
<text x="0" y="360" style="font-size:44px" hl="h4+0.3">Ledger</text><bar x="260" y="312" width="1030" height="66" class="gray" />
<g data-at="h4" data-fx="fade"><bar x="1306" y="312" width="274" height="66" class="green" /></g>
text @prt Not offices anymore: __@prt2 parts of the system__
--- @hgood
# Each step is small, but __@yr=yellow old and new have to connect__
[left 38]
image new-bridge 1:1 w=500
[right]
big @hbad New billing, and the old ledger
text @hbad2 For a year, one passes its numbers to the other
text @bld Somebody __@bld2 has to build that__
--- @so
# What goes first: __@pl a place__, or __@pc a piece__?
cards h=250
- @so ![office] __@so+0.5* Pilot__ ;; One place, // with the whole system
- @ph ![puzzle-fit] __@ph+0.5* Phased__ ;; Every place, // with one piece
```

A phased conversion [pha] looks a lot like that, so watch what's on the left now. [prt] It isn't offices anymore. It's [prt2] parts of the system. [h1] Everybody at Bear Co. gets the new billing first. [h2] A few months later, everybody gets payables, [h3] and then inventory, [h4] and then the ledger. [hgood] Each step is small enough to handle. But [hbad] [hbad2] for a year, the new billing has to pass its numbers [yr] to the old ledger, and [bld] somebody [bld2] has to build that. [so] So a pilot is [pl] one place, with the whole system. [ph] Phased is every place, with [pc] one piece.

## What you pay, and what you risk (trade)

```screen
# The less you spend, __@scary the more you risk__
svg h=540
<g data-at="ax1" data-fx="fade"><path d="M240 0V450" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="212" y="44" class="ax" text-anchor="end">More risk</text><text x="212" y="442" class="ax" text-anchor="end">Less risk</text></g>
<g data-at="ax2" data-fx="fade"><path d="M240 450H1580" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="240" y="508" class="ax">Less cost</text><text x="1580" y="508" class="ax" text-anchor="end">More cost</text></g>
<g data-at="dd" data-fx="fade"><circle cx="340" cy="60" r="20" fill="var(--green)" /><text x="382" y="75" style="font-size:44px" hl="dd+0.5">Direct</text></g>
<g data-at="pp" data-fx="fade"><circle cx="1280" cy="380" r="20" fill="var(--green)" /><text x="1322" y="395" style="font-size:44px" hl="pp+0.5">Parallel</text></g>
<g data-at="mm" data-fx="fade"><circle cx="770" cy="220" r="20" fill="var(--green)" /><text x="812" y="235" style="font-size:44px" hl="mm+0.5">Pilot and phased</text></g>
--- @pick
# Which one should Bear Co. __@pick+1 pick for billing__?
cards h=250
- @bil ![bills] Billing ;; __@bear It's easy to see why // a company pays for parallel__
- @rooms ![coworking] Meeting rooms ;; __@rooms2 You'd probably just switch__
text @fs Every sale that it reports __@fs2 starts with a bill__
```

So put all four on one picture. [ax1] Up is more risk, [ax2] and to the right is more cost. [dd] Direct is up here. It's cheap, and it's [scary] scary. [pp] Parallel is down here. It's safe, and it's expensive. [mm] And pilot and phased are both in the middle. [pick] Which one should Bear Co. pick for billing? [pause 1.5] [bil] It could go either way, but [fs] every sale that it reports [fs2] starts with one of those bills. When the financial statements depend on a system, [bear] it's easy to see why a company would pay for parallel. For the software that books the meeting rooms, [rooms] [rooms2] you'd probably just switch.

## How each one sounds (which)

```screen
# Listen for __@lis what goes first__
table What the company does | <The approach
- @w1 __@w1+2 One of 40 stores__ tries it for two months | <@w1b __@w1b+0.1* Pilot__
- @w2 Payroll runs __@w2+1 in both systems__ | <@w2b __@w2b+0.1* Parallel__
- @w3 Purchasing __@w3+1 in spring__, and the ledger __@w3+2 in fall__ | <@w3b __@w3b+0.1* Phased__
- @w4 The old one is __@w4+0.5 switched off__ on Sunday night | <@w4b __@w4b+0.1* Direct__
--- @st
# Three questions __@st2 sort them out__
fork
- @q1 Do both systems do the same work? | @q1b Yes > Parallel
- @q2 Did one place go first? | @q2b Yes > Pilot
- @q3 Did one piece go first? | @q3b Yes > Phased
- (end) @q4 Direct
```

Nobody at a company will tell you which of the four it is. They'll tell you what they're doing, and you [lis] listen for what goes first. [w1] A chain has 40 stores, and one of them tries the new system for two months. One place goes first, so [w1b] that's a pilot. [w2] Payroll gets run in both systems, and somebody compares every check. Nothing's been switched off yet, so [w2b] that's parallel. [w3] Purchasing goes live in the spring, and the ledger in the fall. That's one piece, and then another, so [w3b] it's phased. [w4] And when the old one gets switched off on Sunday night, for everybody, [w4b] that's direct. [st] If you get stuck, [st2] three questions sort them out. [q1] Do both systems do the same work, side by side? [q1b] Then it's parallel. [q2] Did one place go first? [q2b] Pilot. [q3] Did one piece go first? [q3b] Phased. [q4] And if it's none of those, it's direct.

## Did the data come along? (totals)

```screen
# Whichever way you go, __@mv the old data has to move__
[left 38]
image moving 1:1 w=500
[right]
list numbers
- @cl __@cl+0.3 Clean it up__: who left ten years ago?
- @mo __@mo+0.3 Move it__
- @pr __@pr+0.3 Prove__ that it got there
--- @c1
# 4,800 open invoices, before and after
table Added up | Old system | New system | <If it's off
- @c1 How many | ((@c1+1.5 4,800)) | @c1b 4,800 | <@m1 One is lost, // or there twice
- @c2 Dollars | $2,150,000 | @c2b ((@c2b+0.3 $2,150,000)) | <@m2 An amount changed
- @c3 Customer numbers | @c3n ((@c3n+0.5 231,648,210)) | @c3b ((@c3b+0.3=black 231,648,930)) | <@m3 __@m3+1=yellow One is on the // wrong customer__
text @hash __@hash2* A hash total__: a sum that means nothing by itself. Off by ((@c720=black 720))
```

Whichever way you go, [mv] the old data has to move into the new system. [cl] First, you clean it up. There's no point in moving customers who left ten years ago. [mo] Then you move it, [pr] and prove that it got there. [c1] Bear Co. has 4,800 unpaid invoices, so count them on both sides. [c1b] 4,800, and 4,800. [m1] If that were off, an invoice got lost, or came in twice. [c2] Now add up the dollars. [c2b] $2,150,000 on both sides. [m2] So no amount has changed. Is that enough? [pause 1.5] [c3] One more. Add up all of the customer numbers. [c3n] That sum doesn't mean anything. It's only good for this. [hash] It's called [hash2] a hash total. [c3b] And it's off by [c720] 720. [m3] So the invoices are all there, and the amounts are right, but at least one of them is on the wrong customer.

## Find it before you sign (fix)

```screen
# One invoice, __@wr=yellow on the wrong account__
[left 38]
image customer-cards 1:1 w=430
[right]
doc Invoice 20715 ;; ((@amt=black $6,400))
- @o Customer, old system | 48__@o+1.5 19__2
- @n Customer, new system | 48__@n+1=yellow 91__2
text @diff Two digits traded places: ((@diff+1.5=black 720))
text @nob Nobody lost a dollar
--- @s1
# Then __@sgn the people who own the numbers__ sign
[left 38]
image explains-books 1:1 w=500
[right]
list numbers
- @s1 __@s1+0.5 Fix it__, and run the totals again
- @s2 Old closing balances, new opening balances: __@s2b do they agree__?
- @s3c The controller signs, __@s2c=yellow and not IT__
--- @s3
# After the switch
cards h=230
- @s3 ![case-closed] The old data ;; Kept, but // __@s3b* nobody can change it__
- @s4 ![after-the-move-in] __@s4c* Post-implementation review__ ;; A few months later: does it do // __@s4b what it was bought to do__?
--- @even
# Even three totals __@even2=yellow can miss something__
[left 62]
table Invoice | <Customer before | <Customer after
- @tr 30118 | <48201 | <__@tr+1.5=yellow 48355__
- @tr+0.5 30119 | <48355 | <__@tr+1.5=yellow 48201__
text @sam The count, the dollars, and the hash total: __@sam2=yellow all the same__
text @som So __@som2 compare some invoices one by one__, too
[right]
image search 1:1 w=380
```

Here's what happened. [o] Invoice 20715 belonged to customer 48192. [n] In the new system, it's on customer 48912. [diff] Two digits traded places, and that's your 720. [nob] Nobody lost a dollar, but one customer is about to get a bill for [amt] $6,400 [wr] that isn't theirs. [s1] So you fix it, and run the totals again. [s2] Then [sgn] the people who own the numbers, like the controller, compare [s2b] the old closing balances with the new opening ones, and [s3c] they sign. [s2c] It shouldn't be IT. [s3] The old data gets kept, so that anybody can still look something up, but [s3b] nobody can change it. [s4] And a few months later, somebody should ask if the new system [s4b] does what it was bought to do. That's [s4c] the post-implementation review. [pause 0.8] [even] One warning. Even those three totals [even2] can miss something. [tr] Say that two invoices trade customers with each other. [sam] The count is the same. The dollars are the same. And the customer numbers still add up to [sam2] the same sum. [som] So you also pick some invoices, and [som2] compare them one by one.

## What you can fall back on (recap)

```screen
# If the new system fails, __@left what do you have left__?
recap
- @r1 :zap: Direct | __@r1+1* Nothing__: highest risk, lowest cost
- @r2 :copy: Parallel | __@r2+1* The whole old system__: lowest risk, highest cost
- @r3 :map-pin: Pilot | __@r3+1* Every other place__
- @r4 :puzzle: Phased | __@r4+1* Every other piece__
- @r5 :sigma: The data | __@r5+2* A count, the dollars, and a hash total__
```

So here's one question that sorts them out. If the new system fails, [left] what do you have left? [r1] With direct, nothing. It's the riskiest and the cheapest. [r2] With parallel, you have the whole old system, still running. That's the safest, and you pay for it. [r3] With a pilot, only one place is in trouble. [r4] With phased, only one piece is. [r5] And whichever one you pick, prove the data with a count, a dollar total, and a hash total.

## Where to go next (outro)

[links] So before anybody turns the old system off, ask them what they'll do if the new one doesn't work. [next] In the next video, we go the other way. The changes are tiny, there are more than a dozen a day, and nobody presses a button to send them out. So where did the approval go?
