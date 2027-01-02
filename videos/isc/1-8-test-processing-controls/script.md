---
number: 1.8
title: Test the controls // over processing
subtitle: Five criteria, a program, a person, and three findings
bear: scale
voice: Tegan
spoken: shine
links: Enterprise and Accounting Information Systems: the chapter, its practice questions, and a simulation
---

## Water bills for 30 towns (hook)

```screen
# __@ti1 Processing integrity:__ __@ti1b it comes out right__
[left 40]
image clean-water-pipeline 1:1 w=540
[right]
text @a1 A company handles __@a1b other people's data__
text @a2 It has to __@a2b come out right__
text @a3 One subject of a __@a3b SOC 2 report__
--- @king
# Sun Bear Co. __@k0 works out water bills__
svg h=440
<g data-at="k1" data-fx="fade"><picture name="whole-city-model" x="240" y="240" width="250" height="240" /></g><text x="240" y="308" text-anchor="middle" font-weight="500" data-at="k1" hl="k1n">30 towns</text><text x="240" y="364" text-anchor="middle" class="ax" data-at="k2" hl="k2n">Send meter readings</text>
<g data-at="k3" data-fx="fade"><picture name="calculator-tape" x="790" y="240" width="230" height="220" /></g><text x="790" y="308" text-anchor="middle" font-weight="500" data-at="k3" hl="k3n">Sun Bear Co.</text><text x="790" y="364" text-anchor="middle" class="ax" data-at="k3b" hl="k3c">Works out each bill</text>
<g data-at="k4" data-fx="fade"><picture name="bills" x="1340" y="240" width="230" height="220" /></g><text x="1340" y="308" text-anchor="middle" font-weight="500" data-at="k4" hl="k4n">Every house</text><text x="1340" y="364" text-anchor="middle" class="ax" data-at="k4" hl="k4b">Gets a bill</text>
<road y="120" from="410" to="630" class="green" data-at="k2" /><road y="120" from="950" to="1180" class="green" data-at="k4" />
--- @see
# The towns __@ti2=yellow can't see the middle__
[left 40]
image report 1:1 w=500
[right]
big @r1 __@r1b* SOC 2 report__
text @r2 System and Organization __@r2b Controls__
text @r3 By a CPA who is __@r3b not part of the company__
```

When a company handles [a1] [a1b] other people's data, [a2] it has to [a2b] come out right. That's called [ti1] processing integrity, and it's [a3] one of the things that [a3b] a {SOC 2|sock two} report can cover. In this video, we'll [ti1b] test it. [pause 0.8] [king] Sun Bear Co. [k0] works out water bills. [k1] It works for [k1n] 30 towns. [k2] Every month, each town [k2n] sends in its meter readings. [k3] [k3n] Sun Bear [k3b] [k3c] works out what everybody owes, [k4] and [k4n] every house [k4b] gets a bill. [see] But the towns [ti2] can't see what happens in the middle. So they ask for [r1] [r1b] a {SOC 2|sock two} report. {SOC|Sock} is short for [r2] System and Organization [r2b] Controls. [r3] A {CPA|C P A} who [r3b] isn't part of Sun Bear tests its controls, and writes down what they found. [title] So first, we'll see [right] what coming out right means, and [soc] where it goes in the report. Then we'll follow the data through [map] five steps, [put] and put a control on each one. We'll test [once] a program, and then [person] a person. And then we'll sort [limit] [bad] three findings, and see what they do to [rep] the report.

## What right means (right)

```screen
# A bill can be right __@ti1 in five ways__
[left 36]
image bills 1:1 w=460
[right]
list ticks
- @c1 __@c1b Complete:__ every house __@c1c gets a bill__
- @c2 __@c2b Valid:__ a real house, and __@c2c a real reading__
- @c3 __@c3b Accurate:__ the amount __@c3c is right__
- @c4 __@c4b Timely:__ it comes __@c4c when it should__
- @c5 __@c5b Authorized:__ nobody changed it // __@c5c without permission__
```

So what does right mean? It means [ti1] five things, and you can see them all in a water bill. [c1] It's [c1b] complete, so every house [c1c] gets one. [c2] It's [c2b] valid, so there's a real house and [c2c] a real reading behind it. [c3] It's [c3b] accurate, so [c3c] the amount is right. [c4] It's [c4b] timely, so it comes [c4c] when it should. [c5] And it's [c5b] authorized, so nobody sent it or changed it [c5c] without permission.

## Where it goes in the report (soc)

```screen
# A SOC 2 report covers __@ti1 up to five subjects__
svg h=220
<rect x="0" y="0" width="250" height="110" rx="10" fill="var(--tint)" data-at="s1" data-fx="fade" /><text x="125.0" y="68" text-anchor="middle" data-at="s1" hl="s1n">Security</text>
<text x="0" y="180" class="ax" data-at="s1b">Always in</text>
<rect x="280" y="0" width="270" height="110" rx="10" fill="var(--track)" data-at="s3" data-fx="fade" /><text x="415.0" y="68" text-anchor="middle" data-at="s3">Availability</text>
<rect x="580" y="0" width="410" height="110" rx="10" fill="var(--tint)" data-at="s5" data-fx="fade" /><text x="785.0" y="68" text-anchor="middle" data-at="s5" hl="s5n">Processing integrity</text>
<rect x="1020" y="0" width="320" height="110" rx="10" fill="var(--track)" data-at="s3" data-fx="fade" /><text x="1180.0" y="68" text-anchor="middle" data-at="s3">Confidentiality</text>
<rect x="1370" y="0" width="210" height="110" rx="10" fill="var(--track)" data-at="s4" data-fx="fade" /><text x="1475.0" y="68" text-anchor="middle" data-at="s4">Privacy</text>
text @s6 The company chooses __@s6b what its customers need__
--- @want
# What __@ti2 the towns want__ tested
svg h=420
<rect x="0" y="0" width="1400" height="130" rx="10" fill="var(--building)" data-at="k1" data-fx="fade" /><text x="700" y="82" text-anchor="middle" font-weight="500" data-at="k1" hl="k1n">Security: the common criteria</text>
<rect x="0" y="170" width="264" height="130" rx="10" fill="var(--tint)" data-at="k2" data-fx="fade" /><text x="132" y="252" text-anchor="middle" font-weight="500" data-at="k2" hl="k2a">PI1.1</text>
<rect x="284" y="170" width="264" height="130" rx="10" fill="var(--tint)" data-at="k2" data-fx="fade" /><text x="416" y="252" text-anchor="middle" font-weight="500" data-at="k2">PI1.2</text>
<rect x="568" y="170" width="264" height="130" rx="10" fill="var(--tint)" data-at="k2" data-fx="fade" /><text x="700" y="252" text-anchor="middle" font-weight="500" data-at="k2">PI1.3</text>
<rect x="852" y="170" width="264" height="130" rx="10" fill="var(--tint)" data-at="k2" data-fx="fade" /><text x="984" y="252" text-anchor="middle" font-weight="500" data-at="k2">PI1.4</text>
<rect x="1136" y="170" width="264" height="130" rx="10" fill="var(--tint)" data-at="k2" data-fx="fade" /><text x="1268" y="252" text-anchor="middle" font-weight="500" data-at="k2" hl="k2e">PI1.5</text>
<text x="700" y="380" text-anchor="middle" data-at="k3" hl="k3n">Five more, on top of the common criteria</text>
```

A {SOC 2|sock two} report can cover [ti1] up to five subjects. [s1] [s1n] Security [s1b] is always in. [s3] Then there's availability, confidentiality, [s4] and privacy. And there's ours, [s5] [s5n] processing integrity. [s6] The company adds [s6b] what its customers need. [want] And [ti2] the towns want to know that the bills are right. So the auditor tests [k1] the rules for security, which are called [k1n] the common criteria. [k2] And then there are five more, from [k2a] {PI1.1|P I one point one} to [k2e] {PI1.5|P I one point five}. {PI|P I} is for processing integrity. [k3] They go [k3n] on top of the common criteria. They never take their place.

## Five steps, in the order of the data (map)

```screen
# The five criteria __@ti1 follow the data__
svg h=360
<g data-at="p1" data-fx="fade"><picture name="promise-to-customers" x="130" y="200" width="200" height="190" /></g>
<text x="130" y="270" text-anchor="middle" font-weight="500" data-at="p1" hl="p1a">PI1.1</text><text x="130" y="328" text-anchor="middle" data-at="p1" hl="p1b">Say what you do</text>
<road y="100" from="242" to="343" class="green" data-at="p2" />
<g data-at="p2" data-fx="fade"><picture name="invoice-keying-clerk" x="455" y="200" width="200" height="190" /></g>
<text x="455" y="270" text-anchor="middle" font-weight="500" data-at="p2" hl="p2a">PI1.2</text><text x="455" y="328" text-anchor="middle" data-at="p2" hl="p2b">What comes in</text>
<road y="100" from="567" to="678" class="green" data-at="p3" />
<g data-at="p3" data-fx="fade"><picture name="calculator-tape" x="790" y="200" width="200" height="190" /></g>
<text x="790" y="270" text-anchor="middle" font-weight="500" data-at="p3" hl="p3a">PI1.3</text><text x="790" y="328" text-anchor="middle" data-at="p3" hl="p3b">The work</text>
<road y="100" from="902" to="1013" class="green" data-at="p4" />
<g data-at="p4" data-fx="fade"><picture name="bills" x="1125" y="200" width="200" height="190" /></g>
<text x="1125" y="270" text-anchor="middle" font-weight="500" data-at="p4" hl="p4a">PI1.4</text><text x="1125" y="328" text-anchor="middle" data-at="p4" hl="p4b">What goes out</text>
<road y="100" from="1237" to="1338" class="green" data-at="p5" />
<g data-at="p5" data-fx="fade"><picture name="filing-cabinet" x="1450" y="200" width="200" height="190" /></g>
<text x="1450" y="270" text-anchor="middle" font-weight="500" data-at="p5" hl="p5a">PI1.5</text><text x="1450" y="328" text-anchor="middle" data-at="p5" hl="p5b">What is kept</text>
--- @mix
# A number needs __@ti2 a meaning__
table The meter says | It means | The bill
- @m1 1,000 gallons | __@m1b 1,000 gallons__ | __@m1c $10__
- @m2 1,000 cubic feet | __@m2b about 7,500 gallons__ | __@m2c=yellow about $75__
text @m3 So the towns get a rule: __@m3b count in gallons__
text @m4 It checks nothing. It says what a number means: __@m4b* PI1.1__
```

These five [ti1] follow the data, so they're easy to keep in order. [p1] [p1a] {PI1.1|P I one point one} comes before anything arrives. Sun Bear [p1b] says what it does, and what every number means. [p2] [p2a] {PI1.2|P I one point two} is [p2b] what comes in. Are the readings complete, and accurate? [p3] [p3a] {PI1.3|P I one point three} is [p3b] the work. Does the program do what it's supposed to? [p4] [p4a] {PI1.4|P I one point four} is [p4b] what goes out. Is every bill there, and right, and on time? [p5] And [p5a] {PI1.5|P I one point five} is [p5b] what's kept. Are the stored files still complete, and still accurate? [pause 0.8] [mix] Why does a number need [ti2] a meaning? Well, water costs one cent a gallon here. [m1] If a meter says 1,000, and it counts [m1b] in gallons, the bill is [m1c] $10. [m2] But some towns have meters that count in cubic feet. Then 1,000 is [m2b] about 7,500 gallons, and the bill is [m2c] about $75. [m3] So every town gets the same rule. [m3b] Count in gallons. And which step is that rule? It sounds like the one for what comes in. But [m4] it doesn't check anything. It tells people what a number means, so it's [m4b] {PI1.1|P I one point one}.

## A control on each step (put)

```screen
# Now put __@ti1 a control on each step__
table Step | Control at Sun Bear Co.
- @o1 PI1.1 Say what you do | __@o1b The rule__ for the towns
- @o2 PI1.2 What comes in | Count the readings. __@o2b Check each one__
- @o3 PI1.3 The work | Stop if __@o3b a reading goes missing__
- @o4 PI1.4 What goes out | __@o4b Compare__ the bills with the readings
- @o5 PI1.5 What is kept | Few people get in, and __@o5b a log shows who__
--- @one
# One town, and __@ti3 one number all the way__
svg h=440
<g data-at="y1" data-fx="fade"><picture name="invoice-keying-clerk" x="240" y="230" width="230" height="220" /></g><text x="240" y="298" text-anchor="middle" font-weight="500" data-at="y1" hl="y1n">4,200 readings</text><text x="240" y="354" text-anchor="middle" class="ax" data-at="y1">Come in</text>
<g data-at="y2" data-fx="fade"><picture name="calculator-tape" x="790" y="230" width="230" height="220" /></g><text x="790" y="298" text-anchor="middle" font-weight="500" data-at="y2" hl="y2n">4,200 worked out</text><text x="790" y="354" text-anchor="middle" class="ax" data-at="y2">In the program</text>
<g data-at="y3" data-fx="fade"><picture name="bills" x="1340" y="230" width="230" height="220" /></g><text x="1340" y="298" text-anchor="middle" font-weight="500" data-at="y3" hl="y3n">4,200 bills</text><text x="1340" y="354" text-anchor="middle" class="ax" data-at="y3">Go out</text>
<road y="110" from="410" to="620" class="green" data-at="y2" /><road y="110" from="960" to="1170" class="green" data-at="y3" />
text @y4 Encryption hides a file. It __@y4b=yellow doesn't count it__
--- @err
# A reading that __@ti4=yellow fails the check__
[left 40]
image triage-sorting 1:1 w=500
[right]
list numbers
- @z1 It goes on __@z1b an error list__
- @z2 Somebody __@z2b fixes it__
- @z3 And __@z3b sends it through again__
text @z4 If nobody looks, that house __@z4b=yellow never gets a bill__
--- @ask
# How do you test a control? __@ti2 Four ways__
[left 62]
table In plain words | The exam's word
- @i1 Ask somebody | __@i1b Inquiry__
- @i2 Look at a document | __@i2b Inspection__
- @i3 Watch it happen | __@i3b Observation__
- @i4 Do it again yourself | __@i4b Reperformance__
text @i5 Asking is __@i5b=yellow never enough on its own__
[right]
image review-talk 1:1 w=460
```

So let's put [ti1] a control on each one. [o1] Before anything arrives, there's [o1b] the rule. [o2] When the readings come in, Sun Bear counts the readings, and [o2b] checks each one against a limit. [o3] The program that works out the bills stops if [o3b] a reading has gone missing. [o4] Before the bills go out, the billing manager [o4b] compares them with the readings. [o5] And only a few people can get to the stored files, [o5b] with a log of what they do. [one] Say that one town sends [y1] [y1n] 4,200 readings. Then you should see [ti3] the same number all the way. [y2] [y2n] 4,200 worked out, [y3] and [y3n] 4,200 bills. [y4] And encryption doesn't help with this. It hides a file, but it [y4b] doesn't count what's in it. [err] And what about a reading that [ti4] fails the check? [z1] It goes on [z1b] an error list. [z2] Somebody has to [z2b] fix it, [z3] and [z3b] send it through again. [z4] If nobody looks at that list, the house [z4b] never gets a bill. [pause 0.8] [ask] Now you're the auditor. There are [ti2] four ways to test a control. [i1] You can ask somebody, and that's [i1b] inquiry. [i2] You can look at a document. That's [i2b] inspection. [i3] You can watch somebody do it, which is [i3b] observation. [i4] Or you can do it again yourself, and that's [i4b] reperformance. [i5] Asking is [i5b] never enough on its own. You always need one of the other three.

## Testing a program (once)

```screen
# A program: __@ti1 test each case once__
[left 66]
table The town says | The file has | The program
- @e1 10 readings | __@e1b 10__ | __@e1c Goes on__
- @e2 10 readings | __@e2b 9__ | __@e2c* Stops__
- @e3 10 readings | __@e3b 11__ | __@e3c* Stops__
[right]
image test-once-machine 1:1 w=420
--- @why
# Why is once enough?
buckets h=250
- @w1 ![calculator-tape] It does __@w1b the same thing every time__
- @w2 ![software-code-sprint] Unless somebody __@w2b=yellow changes the program__
text @w3 So also test __@w3b* who can change it__, for the whole year
text @w4 The exam calls these __@w4b general IT controls__
```

Start with the one that [ti1] a program does. It counts the readings, and stops if any are missing. So you send it a small test file. [e1] The town says 10 readings, and there are [e1b] 10. It [e1c] goes on. [e2] Then you take one out, so there are [e2b] 9. It [e2c] stops. [e3] And you put in one too many, [e3b] 11. It [e3c] stops again. So you've tried each kind of case once, and you don't need a hundred more. [why] Why is once enough? [w1] Because a program does [w1b] the same thing every time. [w2] That's true [w2b] until somebody changes it. [w3] So there's a second half to this test. You also check [w3b] who could change the program, and who approved it, for the whole year. [w4] Those are called [w4b] general IT controls. If they didn't work, your test only tells you about the day that you did it.

## Testing a person (person)

```screen
# A person: __@ti1 test a sample of days__
[left 46]
image samples-through-the-year 1:1 w=600
[right]
list plain
- @d1 With 30 towns, some bills // go out __@d1b every working day__
- @d4 People get __@d4b=yellow sick, tired, and busy__
- @d5 So __@d5b one good day__ isn't enough
--- @pick
# Pick days __@ti3 from the whole year__
svg h=420
<text x="0" y="44" data-at="d2" hl="d2">Every working day of the year</text><text x="1400" y="44" text-anchor="end" data-at="d3" hl="d3">25 of them</text>
<rect x="0" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="53" y="214" text-anchor="middle" class="ax sm" data-at="d2">Jan</text>
<circle cx="37" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="69" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="118" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="171" y="214" text-anchor="middle" class="ax sm" data-at="d2">Feb</text>
<circle cx="155" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="187" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="236" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="289" y="214" text-anchor="middle" class="ax sm" data-at="d2">Mar</text>
<circle cx="273" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="305" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="354" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="407" y="214" text-anchor="middle" class="ax sm" data-at="d2">Apr</text>
<circle cx="391" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="423" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="472" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="525" y="214" text-anchor="middle" class="ax sm" data-at="d2">May</text>
<circle cx="493" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="525" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="557" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="590" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="643" y="214" text-anchor="middle" class="ax sm" data-at="d2">Jun</text>
<circle cx="627" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="659" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="708" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="761" y="214" text-anchor="middle" class="ax sm" data-at="d2">Jul</text>
<circle cx="745" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="777" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="826" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="879" y="214" text-anchor="middle" class="ax sm" data-at="d2">Aug</text>
<circle cx="863" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="895" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="944" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="997" y="214" text-anchor="middle" class="ax sm" data-at="d2">Sep</text>
<circle cx="981" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="1013" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="1062" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="1115" y="214" text-anchor="middle" class="ax sm" data-at="d2">Oct</text>
<circle cx="1099" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="1131" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="1180" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="1233" y="214" text-anchor="middle" class="ax sm" data-at="d2">Nov</text>
<circle cx="1217" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="1249" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<rect x="1298" y="80" width="106" height="90" rx="8" fill="var(--track)" data-at="d2" data-fx="fade" /><text x="1351" y="214" text-anchor="middle" class="ax sm" data-at="d2">Dec</text>
<circle cx="1335" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<circle cx="1367" cy="125" r="11" fill="var(--green)" data-at="d6" data-fx="fade" data-hide="1" />
<g data-at="d7" data-fx="fade" data-hide="1"><rect x="0" y="270" width="106" height="90" rx="8" fill="var(--track)" /><circle cx="18" cy="281" r="6" fill="var(--text)" /><circle cx="36" cy="281" r="6" fill="var(--text)" /><circle cx="53" cy="281" r="6" fill="var(--text)" /><circle cx="70" cy="281" r="6" fill="var(--text)" /><circle cx="88" cy="281" r="6" fill="var(--text)" /><circle cx="18" cy="298" r="6" fill="var(--text)" /><circle cx="36" cy="298" r="6" fill="var(--text)" /><circle cx="53" cy="298" r="6" fill="var(--text)" /><circle cx="70" cy="298" r="6" fill="var(--text)" /><circle cx="88" cy="298" r="6" fill="var(--text)" /><circle cx="18" cy="315" r="6" fill="var(--text)" /><circle cx="36" cy="315" r="6" fill="var(--text)" /><circle cx="53" cy="315" r="6" fill="var(--text)" /><circle cx="70" cy="315" r="6" fill="var(--text)" /><circle cx="88" cy="315" r="6" fill="var(--text)" /><circle cx="18" cy="332" r="6" fill="var(--text)" /><circle cx="36" cy="332" r="6" fill="var(--text)" /><circle cx="53" cy="332" r="6" fill="var(--text)" /><circle cx="70" cy="332" r="6" fill="var(--text)" /><circle cx="88" cy="332" r="6" fill="var(--text)" /><circle cx="18" cy="349" r="6" fill="var(--text)" /><circle cx="36" cy="349" r="6" fill="var(--text)" /><circle cx="53" cy="349" r="6" fill="var(--text)" /><circle cx="70" cy="349" r="6" fill="var(--text)" /><circle cx="88" cy="349" r="6" fill="var(--text)" /></g><text x="150" y="328" data-at="d7!" hl="d7b=yellow">All 25 from one week?</text>
--- @do
# On each of the 25 days, __@ti2 do it again__
[left 40]
image audit 1:1 w=500
[right]
list numbers
- @f1 Count the bills, and __@f1b count the readings__
- @f2 Do they __@f2b agree?__
- @f3 Did the manager sign, __@f3b and when?__
```

Now the billing manager, who compares the bills with the readings. [d1] With 30 towns, some bills go out [d1b] every working day. And a person isn't a program. [d4] People get [d4b] sick, and tired, and busy. [d5] So [d5b] one good day doesn't tell you much, and [ti1] you need a sample. [pick] Here's [d2] the whole year. For something that's done every day, [d3] 25 is a typical number. [d6] And you pick them [ti3] from the whole year. [d7] If all of them are [d7b] from the week that you're there, you know about one week. [do] For each of those days, [ti2] you do it again yourself. [f1] You count the bills, and [f1b] you count the readings. [f2] Do they [f2b] agree? [f3] And did the manager sign, [f3b] and when?

## A check that misses three towns (limit)

```screen
# One extra zero __@ti1=yellow on a water bill__
table A reading | Gallons | Bill, at 1 cent a gallon
- @g1 On the paper | __@g1b 8,000__ | __@g1c $80__
- @g2 What the clerk types | __@g2b=yellow 80,000__ | __@g2c=yellow* $800__
text @g3 The limit is 50,000. Why __@g3b didn't it stop?__
--- @scale
# Which readings __@ti2=yellow does the check see?__
svg h=560
<circle cx="20" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="54" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="88" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="122" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="156" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="190" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="224" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="258" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="292" cy="70" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="20" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="54" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="88" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="122" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="156" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="190" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="224" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="258" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="292" cy="110" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="20" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="54" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="88" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="122" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="156" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="190" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="224" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="258" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<circle cx="292" cy="150" r="12" fill="var(--green)" data-at="h1" data-fx="fade" />
<text x="0" y="216" data-at="h1" hl="h1">27 towns: a file</text>
<road y="110" from="340" to="540" class="green" data-at="h2" /><g data-at="h2" data-fx="fade"><picture name="min-max-gate" x="660" y="190" width="200" height="190" /></g><text x="660" y="256" text-anchor="middle" font-weight="500" data-at="h2" hl="h2n">Limit check</text><road y="110" from="780" to="1080" class="green" data-at="h2" />
<circle cx="20" cy="430" r="12" fill="var(--text)" data-at="h3" data-fx="fade" />
<circle cx="54" cy="430" r="12" fill="var(--text)" data-at="h3" data-fx="fade" />
<circle cx="88" cy="430" r="12" fill="var(--text)" data-at="h3" data-fx="fade" />
<text x="0" y="500" data-at="h3" hl="h3n=yellow">3 towns: paper</text>
<road y="430" from="340" to="540" data-at="h4" /><g data-at="h4" data-fx="fade"><picture name="invoice-keying-clerk" x="660" y="500" width="190" height="180" /></g><text x="660" y="552" text-anchor="middle" font-weight="500" data-at="h4" hl="h4n">Typed by hand</text><road y="430" from="780" to="1080" data-at="h4" />
<text x="930" y="390" text-anchor="middle" data-at="h5" hl="h5=yellow">No check</text>
<rect x="1110" y="0" width="440" height="556" rx="10" fill="var(--tint)" data-at="h1" data-fx="fade" /><text x="1330" y="290" text-anchor="middle" font-weight="500" data-at="h1">The program</text>
--- @des
# If it worked perfectly, __@ti3 would it be enough?__
[left 38]
image min-max-gate 1:1 w=480
[right]
text @n1 No. It would __@n1b still miss three towns__
big @n2 __@n2b=yellow* Design deficiency__
text @n3 Also a control that is too weak, // or __@n3b isn't there at all__
```

So what did you find? Three things. Here's the first. [g1] A house uses [g1b] 8,000 gallons, so the bill should be [g1c] $80. [g2] But a clerk types one zero too many, and it's [g2b] 80,000. [ti1] Now the bill says [g2c] $800. [g3] Sun Bear's check stops any house that goes over 50,000. So why [g3b] didn't it stop this one? [scale] Well, look at [ti2] which readings it sees. [h1] 27 of the towns send a file. [h2] Every file [h2n] goes through the check. [h3] But 3 of the towns still send [h3n] paper. [h4] A clerk types those [h4n] straight into the program, and [h5] they go right past the check. So the check isn't broken. [des] Ask the first question. [ti3] If it worked perfectly, every time, would it be enough? [n1] It wouldn't. It'd [n1b] still miss three towns. [n2] So that's [n2b] a design deficiency. [n3] You'd say the same about a control that's too weak to catch the mistake, or one that [n3b] isn't there at all.

## Too late, and not at all (bad)

```screen
# The bills left __@ti1=yellow before the check__
[left 56]
doc One of the 25 days ;; Sun Bear Co.
- @l1 Bills sent | __@l1b 12:00 noon__
- @l2 Manager's signature | __@l2b=yellow* 3:00 p.m.__
[right]
text @l6 Done on time, __@l6b it is enough__
big @l4 __@l4b=yellow* Operating deviation__
text @l5 A good design, // that __@l5b didn't operate__
--- @blank
# The day __@ti2=yellow with nothing on it__
[left 40]
image no-review 1:1 w=520
[right]
list plain
- @b1 One of the 25 days: __@b1b an empty folder__
- @b2 "We do that __@b2b every day__"
- @b3 Nothing shows it, // so it is __@b3b=yellow* a deviation too__
--- @luck
# "But every bill __@ti3 was right"__
[left 40]
image bills 1:1 w=460
[right]
list plain
- @u1 On those days, they __@u1b=yellow were lucky__
- @u2 The question is whether the control // __@u2b would have stopped a wrong one__
--- @cause
# Before you write it down, __@ti4 ask why__
table Why was it late? | So it is
- @q1 The manager was away, // and nobody __@q1b stepped in__ | __@q1c Operating deviation__
- @q2 The report is ready at 2, // __@q2b=yellow on every last day of the month__ | __@q2c=yellow* Design deficiency__
text @q3 Bills leave at noon, so __@q3b nobody could do it in time__
```

The second finding's about the billing manager. On two of your 25 days, [l1] the bills went out [l1b] at noon. [l2] And the manager signed [l2b] at three. [ti1] A check at three can't stop a bill that left at noon. So ask the question again. If it's done every day, [l6] before the bills go, is it enough? [l6b] Yes. So [l5] the design's good, and on those days it [l5b] didn't operate. [l4] That's [l4b] an operating deviation. [blank] And the third one. [b1] On one of your 25 days, [ti2] there's nothing. [b1b] The folder's empty. You ask, and somebody says, [b2] oh, we do that [b2b] every day. Maybe they do. [b3] But nothing shows it, so it counts as [b3b] a deviation too. [pause 0.8] [luck] Then Sun Bear goes back over those days, and tells you that [ti3] every bill was right. Does that change anything? It doesn't. [u1] On those days, they [u1b] were lucky. [u2] You're not asking if there was a wrong bill. You're asking if the control [u2b] would have stopped one. [cause] And before you write any of this down, [ti4] ask why it happened. [q1] Say the manager was away, and nobody [q1b] stepped in. Then it's still [q1c] an operating deviation. [q2] But say the report that the manager needs isn't ready until 2, [q2b] on the last day of every month. [q3] The bills leave at noon. So [q3b] nobody could do it in time, however careful they are. It's built in, and that makes it [q2c] a design deficiency.

## What it does to the report (rep)

```screen
# Two types __@ti1 of SOC 2 report__
table The report | Type 1 | Type 2
- @t1 Covers | __@t1b One day__ | __@t1c A period, like a year__
- @t2 Is the design good enough? | __@t2b Yes__ | __@t2c Yes__
- @t3 Did the controls work? | __@t3b Not tested__ | __@t3c* Yes__
text @t4 A Type 1 can't say if anybody __@t4b really did them__
--- @hit
# What a finding __@ti2 can change__
table A finding | Opinion on design | Opinion on operation
- @v1 Operating deviation | __@v1b No__ | __@v1c=yellow Yes__
- @v2 Design deficiency | __@v2b=yellow Yes__ | __@v2c=yellow* Yes__
text @v3 The opinion changes only if a criterion __@v3b isn't met__
```

So what does this do [ti1] to the report? There are two types. [t1] A Type 1 is about [t1b] one day, and a Type 2 covers [t1c] a period, like a year. [t2] Both of them ask if [t2b] [t2c] the design is good enough. [t3] But whether the controls really worked is [t3b] only tested [t3c] in a Type 2. [t4] So a Type 1 can't tell you if anybody [t4b] really did them. [hit] The towns want a Type 2, and [ti2] a finding can change its opinion in two places. [v1] An operating deviation [v1b] leaves the design alone, and can change [v1c] the part about operation. [v2] A design deficiency [v2b] can change [v2c] both. If a check never sees three towns, it can't have worked for them, on any day of the year. [v3] But the opinion only changes if it's bad enough that a criterion [v3b] isn't met.

## From the rule to the finding (recap)

```screen
# Testing __@rt processing integrity__
recap
- @r1 :layers: __@r1b The criteria__ | The common criteria, __@r1c* and PI1.1 to PI1.5__
- @r2 :cpu: __@r2b A program__ | Each case once, __@r2c* and who can change it__
- @r3 :user: __@r3b A person__ | A sample __@r3c* from the whole period__
- @r4 :ruler: __@r4b Never enough__ | __@r4c=yellow* Design deficiency__
- @r5 :power-off: __@r5b Enough, but not done__ | __@r5c=yellow* Operating deviation__
```

So here's how you test [rt] processing integrity. [r1] You use [r1b] the common criteria, [r1c] and five more on top, which follow the data from the first rule to the stored files. [r2] If [r2b] a program does the control, you test each case once, [r2c] and check who can change it. [r3] If [r3b] a person does it, you test a sample [r3c] from the whole period. [r4] And when something turns up, you ask if the control would be enough if it worked perfectly. If it's [r4b] never enough, it's [r4c] a design deficiency. [r5] If it's [r5b] good enough, and somebody didn't do it, it's [r5c] an operating deviation.

## Where to go next (outro)

[links] All of these controls need one more thing, and that's a system that's running. [next] In the next video, one goes down on a Tuesday afternoon, and we'll see how long a company can wait, and how much data it can stand to lose.
