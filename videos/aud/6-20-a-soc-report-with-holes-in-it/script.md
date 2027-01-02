---
number: 6.20
title: A SOC report // with holes in it
subtitle: How much does each hole matter, and how do you fill it?
bear: laptop
voice: Brendon
spoken: shine
links: SOC Reports: the chapter, practice questions, and a simulation
---

## The opinion is clean (hook)

```screen
# Someone else does __@h0 our client's payroll__
cards h=230
- @a1 ![shop] Panda Retail Corp. ;; __@a1+0.3 Our client__
- @a2 ![pay-stubs] Polar Payroll Co. ;; __@a2+0.4 Pays the workers__
- @a3 ![report] A SOC 1 report ;; __@a3+0.4* On Polar's controls__
--- @o0
# The opinion is clean. __@o00=yellow Are we done__?
[left 38]
image broken-bridge 1:1 w=500
[right]
text It has four holes:
list numbers
- @o1 It __@o1+0.3=yellow stops too soon__
- @o2 One control __@o2+0.4=yellow failed__
- @o3 Our client __@o3+0.3=yellow didn't do its part__
- @o4 Another company is __@o4+0.6=yellow* left out__
```

Somebody else does [h0] our client's payroll, and all that we get from them is a SOC 1 report. [a1] Our client is Panda Retail, which has a chain of shops. [a2] Every month, Polar Payroll works out the pay, and sends it to the workers. [a3] And the SOC 1 report tells us about Polar's controls. A CPA has tested them. You turn to the opinion, [o0] and it's clean. So [o00] are we done? No. This one has four holes in it. [o1] It stops too soon. [o2] One of the controls failed. [o3] Our client didn't do its part. [o4] And another company is left out. [title] In this video, we'll take the holes one at a time, and work out how much each one matters. First, can we [trust] trust it at all? Then we'll see what to do when a report [gap] stops in June, and when [fail] a control fails. We'll look at what happens when [line] two of the holes line up. We'll find out if we need [other] the company behind the company. And at the end, we'll see [ours] what it does to our own opinion.

## Can we trust it at all? (trust)

```screen
# Is this __@ti1 the right report__?
doc SOC 1 report, type 2 ;; Polar Payroll Co.
- @b1 About | __@b1+0.3 Controls that affect the financial statements__
- @b2 Tests | __@b2+0.3 Whether the controls worked__
- @b3 Covers | __@b3+0.4 Monthly payroll__
text @b4 Does it cover __@b4+1.0* what our client uses__?
--- @wh
# Who wrote it, and __@wh0 are they any good__?
[left 38]
image audit 1:1 w=480
[right]
list ticks
- (v@c1) @c1 They __@c1+0.3 know this kind of work__
- (v@c2) @c2 They followed __@c2+0.5 good standards__
- (v@c3) @c3 They're __@c3+0.3 independent__
--- @ind
# Independent of __@ind0 which company__?
cards h=240
- (v@d1) @d1 ![pay-stubs] __@d1+0.4* Polar Payroll Co.__ ;; They tested its controls
- (x@d2) @d2 ![shop] Panda Retail Corp. ;; They never worked for it
text @d3 We don't need __@d3+0.7 their working papers__: // the report __@d4* stands on its own__
```

Before we look at any holes, is this even [ti1] the right report? [b1] It's a SOC 1, so it's about controls that affect our client's financial statements. [b2] It's a type 2, so somebody tested whether the controls worked. [b3] And it covers monthly payroll, which is what our client uses. [b4] Always check that last one, because a company may sell other things that the report doesn't cover. [wh] Next, who wrote it, and [wh0] are they any good? We ask around about the CPA firm. The exam calls it the service auditor. [c1] Does it know this kind of work? [c2] Did it follow good standards? [c3] And is it independent? [ind] But independent of [ind0] which company? [d1] It's Polar, because that's whose controls they tested. [d2] They don't have to be independent of Panda Retail. They've never worked for it. [d3] And we don't need to see their working papers. The same report goes to all of Polar's customers, [d4] and it's written to stand on its own.

## Hole one: it stops in June (gap)

```screen
# Our year goes on for __@ti1=yellow six more months__
timeline -6..12 pad=0
- year gray -6..0 Year 1
- year gray 0..12 Year 2
- @e1 -6 w=340 July 1 ;; It starts
- @e2 6 w=340 June 30 ;; It stops
- @e3 11.8 w=340 December 31 ;; Our year ends
- @e4 span green -6..6 Polar Payroll's report
- @e5 span gray 6..12 __@e5+0.3=yellow* Nobody tested this__
--- @am
# How much money is __@am0 in those six months__?
eq @f1 $18 million ÷ 12 | @f1b = $1.5 million a month
eq @f2 6 months × $1.5 million | @f2b = ((@f2b+0.4 $9 million))
text @f3 To us, __@f3+0.5=yellow $600,000__ is material
--- @le
# Polar Payroll sends __@le0 a letter__
[left 38]
image letter 1:1 w=470
[right]
text @g1 "Nothing big has changed since June"
list plain
- @g2 Who signed it? __@g2+0.9 Polar's own managers__
- @g3 Who tested it? __@g3+0.8=yellow* Nobody__
--- @en
# Is a letter __@en0 enough__?
buckets h=200
- @i1 ![calendar] It may be
  - @i2 The gap is __@i2+0.5 a month or two__
  - @i3 Our client __@i3+0.3 checks the pay__
- @i4 ![longday] It isn't
  - @i5 The gap is __@i5+0.5=yellow six months__
  - @i6 We rely on those controls __@i6+1.0=yellow* a lot__
--- @nx
# Can we wait for __@nx0 the next report__?
timeline 0..12 pad=0
- year gray 0..12 Year 3
- @j1 2 w=420 End of February ;; Our report is due
- @j2 8 w=420 August ;; The next one comes out
text @j3 It comes __@j3+0.5=yellow too late__, so we need // __@j4* our client's own checks__
```

Here's hole one. The report stops, and our year goes on for [ti1] six more months. [e1] It starts on July 1 of last year, [e2] and it stops on June 30. [e3] Our client's year ends on December 31. [e4] So this part is tested, [e5] and nobody has tested the rest. [am] How much money is [am0] in there? [f1] Panda pays its workers $18 million a year, [f1b] or $1.5 million a month. [f2] Six months of that [f2b] is $9 million. [f3] And to us, $600,000 is material. So this is a big hole. [le] Polar knows about the gap, so it sends us [le0] a letter. People call it a bridge letter, or a gap letter. [g1] It says that nothing big has changed since June. [g2] But who signed it? Polar's own managers did. [g3] And who tested it? Nobody. So to us, it's only somebody telling us that all is well. [en] Is that ever [en0] enough? [i1] It may be, [i2] if the gap is only a month or two, [i3] and our client checks the payroll itself, every month. [i4] But it isn't enough here. [i5] Six months is a long time, [i6] and we rely on those controls a lot. [nx] So could we wait for [nx0] the next report? [j1] Our own report is due at the end of February. [j2] Polar's next one comes out in August. [j3] That's too late. [j4] So let's see if our client has checks of its own. Keep that in mind, because we'll need it soon.

## Hole two: a control that failed (fail)

```screen
# Who can change __@ti1 where the money goes__?
[left 38]
image bank 1:1 w=450
[right]
text @k1 Polar needs __@k1+0.5 a second person's yes__ // to change a worker's bank account
list plain
- @k2 The CPA tested __@k2+0.5 25__ changes
- @k3 __@k3+0.2=yellow 2__ had nobody's yes: // the report calls them __@k4 deviations__
- @k5 The opinion is __@k5+0.4* still clean__
- @k6 But it may matter __@k6+0.6* to us__
--- @wy
# The number is small, so ask __@wy0* why__
buckets h=190
- @l1 ![form] A slip
  - @l2 One form, signed a day late
  - @l3 It probably won't __@l3+0.8 happen again__
- @l4 ![servers] Something broke
  - @l5 An update turned the check off
  - @l6 From February 1 to March 5, // it stopped __@l6+1.8=yellow nothing__
  - @l7 So it's __@l7+0.9=yellow* every change__ // in those weeks
--- @cl
# So what does it mean __@cl0 for our client__?
table Panda Retail Corp., February 1 to March 5 |
- @m1 Bank accounts that changed | @m1b 14
- @m2 The worker really asked for it | @m2b 14
text @m3 The control failed, and __@m3+0.8 no money went wrong__
text @m4 A deviation is __@m4+0.5* a reason to look__, and not an amount
```

Hole two is in the back of the report, where the tests are. It's about who can change [ti1] where the money goes. [k1] When a worker gets a new bank account, Polar needs a second person to say yes. [k2] The CPA tested 25 of those changes, [k3] and two had nobody's yes. The report calls those [k4] deviations. [k5] The opinion is still clean, because overall, Polar's controls met their goals. [k6] But we need to know about this one. Two doesn't sound like much. [wy] So ask [wy0] why it happened. [l1] It could be a slip. [l2] Say that somebody signed one form a day late. [l3] That probably won't happen again. [l4] Or something broke. And that's what it was. [l5] An update to the program turned the check off. [l6] So from February 1 to March 5, it stopped nothing. [l7] So it wasn't two changes. It was every change in those weeks. [cl] So what does that mean [cl0] for our client? We ask Polar for a list. [m1] In those weeks, it changed the bank accounts [m1b] of 14 workers at Panda. [m2] We ask each worker, and look at the form that they signed. [m2b] All 14 really asked for it. [m3] So the control failed, and no money went wrong. [m4] That's why a deviation isn't an amount. It's a reason to look.

## Two holes line up (line)

```screen
# Polar's report has __@ti1 a list for customers__
table Polar expects each customer to | Does our client?
- @n1 Approve each worker's hours | @n1b __@n1b Yes__
- @n2 Tell Polar when somebody leaves | @n2b __@n2b Yes__
- @n3 Read the payroll report every month | @n3b __@n3b=yellow* Until September__
text @n4 Complementary user entity controls (CUECs): // __@n5+0.6* we have to test them__
--- @qu
# The manager's desk is empty, and __@qu0=yellow nobody reads the report__
[left 38]
image no-review 1:1 w=470
[right]
list plain
- @q1 The payroll manager __@q1+0.6 quit in September__
- @q2 We were going to use her check // __@q2+1.6=yellow* to fill the gap__
--- @st
# Now put the two __@st0 on one line__
timeline 0..12 pad=0
- year gray 0..12 Year 2
- @r1 span green 0..6 __@r1+0.3 Polar Payroll's report__
- @r2 span green 6..9 __@r2+0.3 Her check__
- @r3 span gray 9..12 __@r3+0.3=yellow Nothing__
eq @r4 3 months × $1.5 million | @r4b = ((@r4b+0.4 $4.5 million))
text @r5 Each hole had something behind it, // until __@r5+1.7=yellow* the two lined up__
--- @fi
# So we test __@fi0 the payroll itself__
svg h=400
<trail y="250" stops="s1 200, s2 720, s3 1240" />
<g data-at="s1"><picture name="contract" x="200" y="198" width="200" height="190" /><text x="200" y="342" text-anchor="middle" hl="s1+0.5">Their pay rates</text></g>
<g data-at="s2"><picture name="longday" x="720" y="198" width="200" height="190" /><text x="720" y="342" text-anchor="middle" hl="s2+0.3">Their hours</text></g>
<g data-at="s3"><picture name="bank" x="1240" y="198" width="210" height="190" /><text x="1240" y="342" text-anchor="middle" hl="s3+0.5*">What the bank paid</text></g>
--- @te
# Her check stopping is __@te0=yellow a deficiency__
[left 38]
image client-visit 1:1 w=500
[right]
text @t1 We tell Panda Retail Corp. // __@t1+0.9 about it, too__
text @t2 If it's serious, we do it __@t2+0.6* in writing__
```

Hole three is at our own client. Polar's report has [ti1] a list for customers. It says what Polar expects each one to do. [n1] Approve each worker's hours. [n1b] Panda does that. [n2] Tell Polar when somebody leaves. [n2b] It does that, too. [n3] And read the payroll report every month, before the money goes out. [n3b] Panda did, until September. [n4] These are called complementary user entity controls, and nobody has tested them for us. [n5] We have to do that. [qu] And here's the hole. The payroll manager's desk is empty, and [qu0] nobody reads the report. [q1] She quit at the end of September, and nobody took over. [q2] And remember that gap? We were going to use her check to fill it. [st] So let's put the two [st0] on one line. [r1] Polar's report covers January to June. [r2] Her check covers July to September, and we tested it, and it worked. [r3] But for the last three months, there's nothing. No controls that we can rely on. [r4] And that's three months at $1.5 million, [r4b] or $4.5 million. [r5] Each hole had something behind it, until the two of them lined up. [fi] So for those months, we test [fi0] the payroll itself. [s1] We pick some workers, and look up their pay rates. [s2] We look up their hours, and work out the pay. [s3] And we compare that with what the bank paid. [te] We also have something to tell Panda. When a check like hers just stops, that's [te0] a deficiency in its own controls. [t1] So we tell them about it, too. [t2] And if it's serious, we have to do that in writing.

## Hole four: the company behind it (other)

```screen
# Whose __@ti1 computers__ are they?
cards h=230
- @u1 ![pay-stubs] Polar Payroll Co. ;; Works out the pay
- @u2 ![data-center] Kodiak Data Corp. ;; __@u2+0.6* Runs the computers__
--- @ca
# Polar Payroll's report __@ca0=yellow leaves Kodiak out__
[left 38]
image tax-tables-left-out 1:1 w=470
[right]
list plain
- @w1 It says __@w1+0.5 what Kodiak does__
- @w2 It lists the controls that // Kodiak __@w2+0.9 should have__
- @w3 __@w3+0.3=yellow* Nobody tested them__ for this report
--- @do
# Do we care? __@do0 It depends what they can do__
table Kodiak's workers can... | Do we care?
- @x1 Keep the room cool | __@x1b Not much__
- @x2 Get into the payroll files | __@x2b=yellow* Yes__
--- @so
# So we get __@so0 Kodiak's own report__
[left 38]
image report 1:1 w=450
[right]
list plain
- @y1 It's a type 2, and covers __@y1+1.0 all of Year 2__
- @y2 Its workers' access was tested, // __@y2+1.0* and it worked__
```

And hole four. Polar works out the pay, but whose [ti1] computers are those? [u1] They aren't Polar's. [u2] They belong to Kodiak Data, which runs them. Kodiak is what's called a subservice organization. [ca] And Polar's report [ca0] leaves it out. That's allowed, and it's the carve-out method. [w1] The report says what Kodiak does, [w2] and lists the controls that Kodiak should have. [w3] But nobody tested them for this report. [do] Do we care? [do0] It depends what they can do. [x1] If Kodiak's workers only keep the room cool, [x1b] then not much. [x2] But these workers can get into the payroll files. [x2b] So yes, we care a lot. [so] We ask for [so0] Kodiak's own report. [y1] It's a type 2, and it covers all of Year 2. [y2] It says that the CPA tested who can get in, and the controls worked. So that hole is closed.

## What it does to our opinion (ours)

```screen
# Did we __@ti1 fill them all__?
table The hole | What filled it
- @z1 It stops in June | Her check, and __@z1b our tests from October on__
- @z2 A control failed | We __@z2b looked at all 14 changes__
- @z3 Nobody read the report | The __@z3b same tests__, from October on
- @z4 Kodiak was left out | __@z4b* Its own report__
--- @cn
# Then our opinion is clean, and __@cn0 says nothing of this__
[left 50]
doc Our report ;; Panda Retail Corp., Year 2
- @aa1 Opinion | __@aa1+0.3 Unmodified__
- @aa2 The other CPA firm | __@aa2+0.5* Not named__
[right]
text @aa3 It's __@aa3+0.3* our opinion__, and we // did the work to get there
--- @np
# What if there were __@np0=yellow no report at all__?
cards h=230
- @p1 ![audit] We __@p1+1.2 test the controls__ // at Polar Payroll
- @p2 ![consultant] Another CPA // __@p2+0.8 does it for us__
- @p3 ![calculator-tape] We do more tests // of __@p3+1.0* the payroll itself__
--- @wi
# What if __@wi0=yellow nothing works__?
text @bb0 The time cards are gone, and we can't test // the last __@bb0+2.4=yellow $4.5 million__: __@bb3 our scope is limited__
table How far could it reach? | Our opinion
- @bb1 Material, but only to part of the statements | @bb1b __@bb1b Qualified__
- @bb2 Material, and all through them | @bb2b __@bb2b* A disclaimer__, or we withdraw
```

So let's go back over them. Did we [ti1] fill them all? [z1] The report stops in June. We have the manager's check until September, [z1b] and our own tests from October on. [z2] A control failed, [z2b] and we looked at all 14 changes. [z3] Then nobody read the payroll report, [z3b] and the same tests cover that. [z4] And for Kodiak, [z4b] we have its own report. [cn] So our opinion is clean, and it [cn0] says nothing of this. [aa1] It's unmodified. [aa2] We don't name the CPA who wrote Polar's report, because it might look as if we were sharing the blame. [aa3] It's our opinion, and we did the work to get there. [np] And what if Polar had [np0] no report at all? We'd still have three ways to get evidence. [p1] We could go to Polar, and test its controls ourselves. [p2] We could ask another CPA to do it for us. [p3] Or we could do more tests of the payroll itself, at our client. [wi] But what if [wi0] nothing works? [bb0] Say that the time cards are gone, and there's no way to test that last $4.5 million. [bb3] Then our scope is limited. [bb1] If that could be material, but only to part of the statements, [bb1b] our opinion is qualified. [bb2] If it could reach all through them, [bb2b] we disclaim an opinion, or withdraw from the audit.

## Recap (recap)

```screen
# For every hole, __@ti1 ask how much is behind it__
recap
- @v01 :files: First | The right report, from __@v1b* somebody good__
- @v02 :calendar-x: It stops early | How long, and __@v2b* how much money__?
- @v03 :circle-alert: A control failed | __@v3b* Why__, and for how long?
- @v04 :user-check: The client's part | __@v4b* Test it__, and see if it covers the gap
- @v05 :server: The company behind it | __@v5b* What can they do__ to the numbers?
- @v06 :signature: Our opinion | Clean, if __@v6b* every hole is filled__
```

So for every hole, [ti1] ask how much is behind it. [v01] First, get the right report, from [v1b] somebody good. [v02] If it stops early, ask how long, and [v2b] how much money. [v03] If a control failed, ask [v3b] why, and for how long. [v04] The client has a part, too. [v4b] Test it, and see if it covers the gap. [v05] If there's a company behind the company, ask [v5b] what it can do to the numbers. [v06] And our own opinion is clean, if [v6b] every hole is filled.

## Send-off (outro)

[links] A clean opinion on the first page is where your reading starts. [next] In the next video, we leave controls behind, and turn to evidence. We'll take six pieces of it, all for the same number, and ask which ones you'd trust. [date] You've finished all of internal control, so take a real break.
