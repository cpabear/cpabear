---
number: 8.2
title: Controls tested in October, // or last year
subtitle: How far one test can take you
bear: hourglass
voice: Gillian
spoken: shine
links: Tests of Controls: the chapter, practice questions, and simulations
---

## How long a test lasts (hook)

```screen
# A test covers __@ti1 the months it looked at__
[left 38]
image calendar 1:1 w=460
[right]
big How far does it go?
list plain
- @q1 Tested in October: // __@q1+0.6 what about December__?
- @q2 Tested last year: // __@q2+0.6 does it still count__?
--- @har
# One county's pay controls __@ti2 did well__
[left 38]
image pay-stubs 1:1 w=480
[right]
big Harford County, Maryland
list plain
- @r1 The test: __@r1+0.4 two years__, to June 2021
- @r2 About __@r2+0.3 88,000 payments__
- @r3 The result: __@r3+0.4* generally effective__
small Harford County Auditor, report 2022-A-08, // March 7, 2022
--- @out
# Then its time clocks __@ti3=yellow went down__
svg h=400
<trail y="180" stops="t1 170, t2 590, t3 1010, t4 1420" />
<g data-at="t1"><icon name="clipboard-check" x="170" y="68" size="74" /><text x="170" y="252" text-anchor="middle" hl="t1+0.4">June 2021</text><text class="ax" x="170" y="306" text-anchor="middle">The tests stop here</text></g>
<g data-at="t2"><icon name="clock-alert" x="590" y="68" size="74" /><text x="590" y="252" text-anchor="middle" hl="t2+0.4=yellow">December 2021</text><text class="ax" x="590" y="306" text-anchor="middle">The time system fails</text></g>
<g data-at="t3"><icon name="file-text" x="1010" y="68" size="74" /><text x="1010" y="252" text-anchor="middle" hl="t3+0.4">March 2022</text><text class="ax" x="1010" y="306" text-anchor="middle">The report</text></g>
<g data-at="t4"><icon name="search-check" x="1420" y="68" size="74" /><text x="1420" y="252" text-anchor="middle" hl="t4+0.4">May 2022</text><text class="ax" x="1420" y="306" text-anchor="middle">A second report</text></g>
--- @quo
# The report says __@ti4 where the test ends__
[left 38]
image dark-clock 1:1 w=500
[right]
text @quo "We did not confirm the accuracy of the // time tracked or __@qa=line test the controls in place__ // __@qb=line during the outage__ since it was // __@qc=line after the audit period__."
small @qd The county's own auditor. This was not // an audit of financial statements.
text @qe But __@qe2 the thinking is the same__
```

A test of a control covers [ti1] the months that it looked at, and no more. That decides how much work an auditor still has to do. [q1] If you tested a control in October, what about December? [q2] And if you tested it last year, does that still count? [har] Here's what can happen. The auditor of Harford County, in Maryland, checked how the county pays its people. [r1] The test covered two years, through June 2021, [r2] with about 88,000 payments. [r3] The controls [ti2] did well. They were "generally effective." [out] But look at the dates. [t1] The tests stop in June. [t2] In December, hackers attacked the company behind the county's time system, and it [ti3] went down. [t3] The report came out in March, [t4] and a second one, in May, looked at the ten months after June. [quo] The first one says exactly [ti4] where its test ends. The auditor didn't [qa] test the controls in place [qb] during the outage, because it was [qc] after the audit period. [qd] This wasn't an audit of financial statements, [qe] but [qe2] the thinking is the same. [title] In this video, we test a control [early] in October, find out [change] what changed, and [more paper] decide what else to do. [asking] We'll see if a question is ever enough. And then, [old sooner plan public] how long can we use last year's test?

## Tested in October (early)

```screen
# Every Monday, a manager __@ti1 approves the hours__
[left 38]
image monday-approval 1:1 w=500
[right]
big Moon Bear Grocers
list plain
- @m1 A private company: // __@m1+1.4 the AICPA's rules__
- @m2 12 stores, each with __@m2+0.4 a time clock__
- @m3 Each store's manager approves // __@m3+0.8 last week's hours__
- @m4 No approval, __@m4+0.3* no pay__
--- @why
# Why not wait __@ti2 until January__?
buckets h=200
- @y1 ![overtime] Less in January
  - @y1 The work is __@y1+0.6 spread out__
- @y2 ![hourglass] Time to act
  - @y2 A problem in October can // still __@y2+0.8* be dealt with__
  - @y3 We can test __@y3b more paychecks__
--- @cnt
# We tested __@ti3 39 weeks__, and 13 are left
blocks 52 ;; Week 1 | Week 52
- @c1 green 39
- @c4 gray 13
table | Stores | Weeks | Approvals
- @c1 Through September 30 | 12 | 39 | ((@c1b 468))
- @c4 October to December | 12 | 13 | ((@c4b=black 156))
text @c2 We tested __@c2+0.4 40 of the 468__, and found __@c3* no deviations__
```

Let's work one out. Moon Bear Grocers [m1] is a private company with 12 stores, so we follow the AICPA's rules. [m2] Its workers use a time clock. [m3] And every Monday, each store's manager [ti1] approves the hours for the week before. [m4] No approval, no pay. We test that control in October. [why] Why don't we wait [ti2] until January? [y1] It spreads the work out, [y2] and if there's a problem, there's still time to do something about it. [y3] We could test [y3b] more paychecks, for example. [cnt] By the end of September, [ti3] 39 weeks have gone by. [c1] So 12 stores, times 39 weeks, is [c1b] 468 approvals. [c2] We test 40 of them, [c3] and there isn't one deviation. [c4] But we want to rely on this control for the whole year, and there are 13 weeks left, with [c4b] 156 more approvals. That's called rolling forward, and it takes two steps.

## Step one: what changed? (change)

```screen
# First, ask __@ti1 what changed__
[left 40]
image review-talk 1:1 w=530
[right]
big The head of payroll
list plain
- @a1 "Is anything different // __@a1+0.8 since September__?"
- @a2 "No, it's __@a2+0.5=line the same system__."
text @a3 By itself, an answer // is __@a3+0.7=yellow not enough evidence__
--- @ins
# Then __@ti2 inspect something__
doc Since September 30 ;; Moon Bear Grocers
- @d1 Changes to the time system | __@d1+1.2 None__
- @d2 Changes to who can approve | __@d2+1.0 None__
- @d3 Store managers | __@d3b=yellow* Two new names__
text @d4 The head of payroll __@d4b=yellow did not mention them__
--- @new
# New people can __@ti3 change a control__
[left 38]
image new-manager 1:1 w=510
[right]
big At two of the 12 stores
list
- (v@n1) @n1 The same __@n1+0.2 screen__
- (x@n2) @n2 The same __@n2+0.2=yellow care__?
text @n3 Look for changes in __@n3+0.8 the system__, // __@n4 the process__, and __@n5* the people__
```

Step one is to find out [ti1] what's changed. In January, we ask the head of payroll. [a1] Is anything different since September? [a2] "No, it's the same system." [a3] But by itself, an answer isn't enough evidence. [ins] So we [ti2] inspect something, too. [d1] The log of the time system shows no changes to the program. [d2] And nobody changed who can approve. [d3] But on the list of store managers, there are [d3b] two new names. [d4] The head of payroll [d4b] didn't think of that. [new] Does it matter? Yes. [ti3] New people can change a control. [n1] They tap the same screen. [n2] But do they look at the hours before they tap? We don't know. So when you ask what changed, ask about [n3] the system, [n4] the process, [n5] and the people.

## Step two: how much more? (more)

```screen
# The rules give __@ti1 factors, not a number__
buckets
- @f0 Points to more work
  - @f1 Two __@f1+0.3 new managers__
  - @f2 We plan to test __@f2+0.6 few paychecks__
- @g0 Points to less work
  - @g1 __@g1+0.6 No deviations__ in our test
  - @g2 __@g2+0.3 Not a significant risk__
  - @g3 A good __@g3+0.4 control environment__
text @f3 And a quarter of the year __@f3+0.6* is left__
--- @ext
# One way is to __@ti2 test some more__
table | Stores | From each | Approvals
- @e1 The same manager | 10 | @e1b 1 | @e1c ((@e1c 10))
- @e2 A new manager | 2 | @e2b __@e2b+0.2 3__ | @e2c ((@e2c 6))
- (total) @e3 To test | 12 | | ((@e3 16))
--- @mon
# The other is to test __@ti3 who checks the managers__
[left 40]
image head-office 1:1 w=520
[right]
big Every Tuesday, at the head office
list plain
- @o1 Did __@o1+0.4 all 12__ approvals come in?
- @o2 Do any hours __@o2+0.4 look strange__?
- @o3 If this worked through December, // __@o3+1.2* it counts for us__
--- @trp
# No mistakes in the pay is __@ti4=yellow not proof__
[left 38]
image shrug 1:1 w=480
[right]
list
- (v@z1) @z1 December's pay is __@z1+0.6 right__
- (x@z2) @z2 So __@z2+0.6=yellow the control worked__?
text @z3 Maybe nobody looked, // and __@z3+0.8* nobody made a mistake__
```

Step two is to decide how much more to do. The rules [ti1] give you factors to weigh, and not a number. [f0] Some point to more work. [f1] There are two new managers, [f2] and we plan to test only a few paychecks. [g0] Others point to less. [g1] Our test found no deviations, [g2] this isn't a significant risk, [g3] and the control environment is good: the head office keeps an eye on its stores. [f3] And a quarter of the year is still left. [ext] There are two ways to get more evidence. One is to [ti2] test some more approvals from those months. [e1] Ten stores have the same manager, [e1b] so we take one from each. [e1c] That's 10. [e2] The two new managers get [e2b] three each. [e2c] That's six, [e3] and 16 in all. [mon] The other way is to test [ti3] the person who checks the managers. [o1] Every Tuesday, somebody at the head office makes sure that all 12 approvals came in, [o2] and calls any store where the hours look strange. [o3] If we test that, and it worked through December, it counts, too. [trp] But one thing [ti4] doesn't count. [z1] Say that we check December's pay, and it's all right. [z2] Does that show that the managers did their job? No. [z3] Maybe nobody looked at anything, and nobody happened to make a mistake.

## When the clocks stop (paper)

```screen
# What if the clocks __@ti1=yellow stop in December__?
svg h=300
<g data-at="b1"><bar x="0" y="70" width="1185" class="green" /><text x="0" y="200" hl="b1+0.4">39 weeks</text><text class="ax" x="0" y="254">Tested in October</text></g>
<g data-at="b2"><bar x="1197" y="70" width="291" class="gray" /><text x="1197" y="200" hl="b2+0.4">10 weeks</text><text class="ax" x="1197" y="254">Rolled forward</text></g>
<g data-at="b3"><bar x="1500" y="70" width="80" class="hatch" /><text x="1580" y="40" text-anchor="end" hl="b3+0.6=yellow*">3 weeks, on paper</text></g>
text @b4 The last part has __@b4+0.4=yellow* no test at all__
--- @sgn
# Paper is __@ti2 a different control__
[left 40]
image paper-hours 1:1 w=530
[right]
big Three weeks at 12 stores
list plain
- @s1 __@s1+0.4 36 approvals__, signed by hand
- @s2 No other test __@s2+0.6=yellow covers them__
- @s3 So __@s3+0.3* test some of them__
- @s4 Or __@s4+0.3* test the pay itself__
```

Now remember Harford County. What if Moon Bear's time clocks [ti1] stop in December? [b1] We tested 39 weeks in October. [b2] We rolled that forward for ten more. [b3] But for the last three weeks, there's no system, so the workers write their hours on paper. [b4] Nobody has tested that. [sgn] The managers sign the sheets, but it's [ti2] a different control. [s1] It has 36 approvals of its own, [s2] and none of our tests cover them. [s3] So we test some of those. [s4] Or we decide not to rely on any control for those weeks, and test the pay itself.

## Is a question ever enough? (asking)

```screen
# In an integrated audit, __@ti1 maybe__
[left 38]
image shareholders 1:1 w=520
[right]
big To roll a test forward
list plain
- @p0 In a financial statement audit alone: // __@p0+1.2=yellow never by itself__
- @p1 In an integrated audit, if the control // probably still works: "inquiry alone // __@p1b=line might be sufficient__"
- @p2 __@p2b=yellow Never__ for the test in October
small @p1 PCAOB standards (and AICPA rules for integrated audits)
--- @two
# When __@ti2 could it be enough__?
table | Maybe | Not likely
- @w1 The risk of the control | __@w1+0.6 Low__ | @w1b __@w1b+0.2=yellow Higher__
- @w2 The test in October | __@w2+0.8 Nearly all we need__ | @w2b __@w2b+0.2=yellow Small, or it had exceptions__
- @w3 The time left | __@w3+0.6 Short__ | @w3b __@w3b+0.2=yellow Much of the year__
- @w4 Changes | __@w4+0.4 None that matter__ | @w4b __@w4b+0.2=yellow* Something important__
small @w1 PCAOB, Staff Audit Practice Alert No. 11, October 24, 2013
```

So is it ever enough just to ask? [p0] In a financial statement audit alone, like Moon Bear's, no. The AICPA's rules want more than that. [p1] In an integrated audit, such as for a public company, [ti1] maybe: the PCAOB says that when there's little risk that the control has stopped working, inquiry alone [p1b] might be sufficient to roll a test forward. [p2] That's only for the months after the test, and [p2b] never for the test itself. [two] So when [ti2] could it be enough? [w1] First, look at the control. Asking may do if its risk is low, [w1b] but not if it's higher. [w2] Next, October's test. It has to give us nearly everything that we need. [w2b] A small test won't do, and neither will one with exceptions. [w3] Then, the time that's left. It should be short, [w3b] and not a big part of the year. [w4] And last, nothing important has changed. [w4b] Two new managers would be a reason to do more.

## Can last year's test count? (old)

```screen
# AICPA: yes, if __@ti1 all three are true__
stairs
- @k1 Is the risk less // than significant? | No > Test it every year
- @k2 Is the control // still the same? | No > Test it now
- @k3 Tested in the // last two audits? | No > Test it now
- @k4 (end) The old test // __@k4+0.6 can count__
--- @chk
# Every year, __@ti2 check that it's the same__
[left 38]
image old-folder 1:1 w=500
[right]
list numbers
- @h1 __@h1+0.2 Ask__ if anything changed
- @h2 __@h2+0.2 Observe or inspect__, too
- @h3 __@h3+0.2* Write down__ why you can // still rely on the old test
--- @whc
# Which change __@ti3 matters__?
buckets h=190
- (yes) @x1 ![report] A new weekly report
  - @x1 The __@x1+0.6 same hours__, // approved in the same way
  - @x1b The old test __@x1b+0.3* still counts__
- (no) @x2 ![calculator-tape] Overtime by the week
  - @x2 It used to be __@x2+1.0=yellow by the day__
  - @x2b __@x2b+0.2=yellow* Test it again__
```

Now, last year. Moon Bear is private, so the AICPA's rules let you use an old test, if [ti1] three things are true. [k1] First, the control isn't for a significant risk. If you rely on one of those, you test it every year. [k2] Second, it hasn't changed. [k3] And third, you tested it in one of the last two audits, because you have to test it at least once in every third one. [k4] If all three are true, the old test can count. [chk] But every year, you [ti2] check that it's the same control. [h1] You ask, [h2] and you also observe or inspect. [h3] And you write down why you can still rely on it. [whc] So what kind of change [ti3] matters? [x1] Say that the time system prints a new weekly report. The managers still approve the same hours, in the same way, [x1b] so the old test still counts. [x2] But what if the system used to count overtime by the day, and now it counts by the week? [x2b] Then test it again.

## What makes you test sooner (sooner)

```screen
# Every third audit is __@ti1=yellow the longest you can wait__
cards h=165
- @v1 ![careless] __@v1+0.3 Weak control // environment__
- @v2 ![no-review] __@v2+0.3 Weak // monitoring__
- @v3 ![monday-approval] __@v3+0.3 A person // does it__
- @v4 ![new-manager] __@v4+0.3 New // people__
- @v5 ![shops] __@v5+0.3 A changed // business__
- @v6 ![servers] __@v6+0.3 Weak general // IT controls__
--- @cmp
# A person or a program: __@ti2 which can wait__?
table | A manager's approval | A program, with strong // general IT controls
- @i1 The same every time? | __@i1+0.5=yellow Maybe not__ | @i1b __@i1b+0.3 Yes__
- @i2 Wait for the third audit? | @i2 __@i2+0.4=yellow Test it sooner__ | @i2b __@i2b+0.3* It often can__
```

And every third audit is [ti1] the longest you can wait. Six things can make it shorter, or mean that you can't use the old test at all. [v1] A weak control environment, such as owners who tell people to ignore the rules. [v2] Weak monitoring, so nobody checks that the control works. [v3] A control that a person does by hand. [v4] New people. [v5] A business that has changed, so the control should've changed, too. [v6] And weak general {IT|I T} controls. [cmp] So [ti2] which one can wait? [i1] A manager can be careful one week, and quick the next. [i2] So test that one sooner. [i1b] A program does the same thing every time, if the general {IT|I T} controls around it are strong. [i2b] So it can often wait longer.

## Plan three years of tests (plan)

```screen
# Seven controls, and __@ti1 three tests a year__
svg h=470
<g><text x="700" y="40" text-anchor="middle">Year 1</text><text x="960" y="40" text-anchor="middle">Year 2</text><text x="1220" y="40" text-anchor="middle">Year 3</text><text x="1480" y="40" text-anchor="middle">Year 4</text></g>
<path class="gr" d="M0 72H1580" /><path class="gr" d="M0 172H1580" /><path class="gr" d="M0 272H1580" /><path class="gr" d="M0 372H1580" />
<text data-at="l1" x="0" y="136" hl="l1+0.8">A: a significant risk</text><text data-at="l2" x="0" y="236">B and C</text><text data-at="l3" x="0" y="336">D and E</text><text data-at="l4" x="0" y="436">F and G</text>
<g data-at="l1"><icon name="flask-conical" x="700" y="99" size="50" class="green" /><icon name="flask-conical" x="960" y="99" size="50" class="green" /><icon name="flask-conical" x="1220" y="99" size="50" class="green" /><icon name="flask-conical" x="1480" y="99" size="50" class="green" /></g>
<g data-at="l2"><icon name="flask-conical" x="700" y="199" size="50" class="green" /></g><g data-at="l3"><icon name="flask-conical" x="960" y="299" size="50" class="green" /></g><g data-at="l4"><icon name="flask-conical" x="1220" y="399" size="50" class="green" /></g><g data-at="l5"><icon name="flask-conical" x="1480" y="199" size="50" class="green" /></g>
<g data-at="l6"><icon name="eye" x="960" y="202" size="44" class="gray" /><icon name="eye" x="1220" y="202" size="44" class="gray" /><icon name="eye" x="700" y="302" size="44" class="gray" /><icon name="eye" x="1220" y="302" size="44" class="gray" /><icon name="eye" x="1480" y="302" size="44" class="gray" /><icon name="eye" x="700" y="402" size="44" class="gray" /><icon name="eye" x="960" y="402" size="44" class="gray" /><icon name="eye" x="1480" y="402" size="44" class="gray" /></g>
text @l6 A flask is a test. An eye means: __@l6+0.6* check that nothing changed__
--- @all
# Why not test it all __@ti2=yellow in Year 1__?
columns h=390 lines=1
- (legend) Controls tested
- @u1 gray Year 1 | ((@u1+0.6=black 7))
- @u2 gray Year 2 | ((@u5=black 1))
- @u3 gray Year 3 | ((@u5+0.6=black 1))
text @u4 The rule has a second half: test __@u4+1.0* some of them in every audit__
--- @chg
# Control G is replaced __@ti3=yellow in Year 2__
svg h=490
<g><text x="700" y="36" text-anchor="middle">Year 1</text><text x="960" y="36" text-anchor="middle">Year 2</text><text x="1220" y="36" text-anchor="middle">Year 3</text><text x="1480" y="36" text-anchor="middle">Year 4</text></g>
<path class="gr" d="M0 63H1580" /><path class="gr" d="M0 149H1580" /><path class="gr" d="M0 235H1580" /><path class="gr" d="M0 321H1580" /><path class="gr" d="M0 407H1580" />
<text x="0" y="120">A: a significant risk</text><text x="0" y="206">B and C</text><text x="0" y="292">D and E</text><text x="0" y="378">F</text><text x="0" y="464" hl="chg+1.2=yellow*">G</text>
<g><icon name="flask-conical" x="700" y="83" size="50" class="green" /><icon name="flask-conical" x="960" y="83" size="50" class="green" /><icon name="flask-conical" x="1220" y="83" size="50" class="green" /><icon name="flask-conical" x="1480" y="83" size="50" class="green" /></g>
<g><icon name="flask-conical" x="700" y="169" size="50" class="green" /><icon name="eye" x="960" y="172" size="44" class="gray" /><icon name="eye" x="1220" y="172" size="44" class="gray" /><icon name="flask-conical" x="1480" y="169" size="50" class="green" /></g>
<g><icon name="eye" x="700" y="258" size="44" class="gray" /><icon name="flask-conical" x="960" y="255" size="50" class="green" /><icon name="eye" x="1220" y="258" size="44" class="gray" /><icon name="eye" x="1480" y="258" size="44" class="gray" /></g>
<g><icon name="eye" x="700" y="344" size="44" class="gray" /><icon name="eye" x="960" y="344" size="44" class="gray" /><icon name="flask-conical" x="1220" y="341" size="50" class="green" /><icon name="eye" x="1480" y="344" size="44" class="gray" /></g>
<g><icon name="eye" x="700" y="430" size="44" class="gray" /></g><g data-at="g2"><icon name="flask-conical" x="960" y="427" size="50" class="green" /></g><g data-at="g3"><icon name="eye" x="1220" y="430" size="44" class="gray" /><icon name="eye" x="1480" y="430" size="44" class="gray" /></g>
text @g2 Year 2: __@g4 four tests__. Year 3: __@g5 only two__. Then G again, __@g7* by Year 5__.
```

So let's plan it. Say that we rely on [ti1] seven of Moon Bear's controls, and none of them has changed since it was last tested. [l1] Control A is for a significant risk, so it's tested every year. [l2] The other six take turns, two a year. B and C in Year 1, [l3] D and E in Year 2, [l4] and F and G in Year 3. [l5] In Year 4, it's B and C again. [l6] And in the years between, we check that nothing changed. [all] Why not test [ti2] all of them in Year 1, [u1] and then only A, [u2] for the next [u3] two years? [u4] Because the rule has a second half: test some of them in every audit. And A alone [u5] tells you nothing new about the other six. [chg] Now say that control G is replaced [ti3] in Year 2. It can't wait for Year 3. [g2] We test the new one right away, so Year 2 has [g4] four tests. And Year 3 has [g5] only two, A and F. [g3] After that, we check each year that the new G hasn't changed. And we test it again [g7] by Year 5, at the latest.

## If it's a public company (public)

```screen
# PCAOB: evidence __@ti1* every year__
[left 38]
image two-kinds 1:1 w=490
[right]
big @n0 A public company, or any // __@n00 integrated audit__
list plain
- @n1 For __@n1+0.2 every control__ that we rely on
- @n2 What we knew before can only // change __@n2+0.6 how much we do__
text @n3 So the three-year plan is only for a // private company's __@n3+1.6=yellow financial statement audit__
--- @srp
# And don't be __@ti2=yellow easy to predict__
[left 40]
image expected-visit 1:1 w=530
[right]
big Change it from year to year
list plain
- @j1 Come in __@j1+0.2 a different month__
- @j2 Test __@j2+0.2 more, or fewer__
- @j3 Mix the tests __@j3+0.3 in another way__
small @j1 PCAOB standards, for an integrated audit
```

[n0] What if Moon Bear were a public company? Or what if it had [n00] an integrated audit, with an opinion on its internal control? Then that plan wouldn't work. The PCAOB wants evidence [ti1] every year, [n1] for every control that you rely on. [n2] What you learned before can only change how much you do. [n3] So a three-year plan like this one is for a private company's financial statement audit alone. [srp] And in an integrated audit, you shouldn't be [ti2] easy to predict. If you always come in the first week of October, everybody knows when to be careful. [j1] So come in a different month, [j2] test more or fewer items, [j3] or mix your tests in another way.

## Recap (recap)

```screen
# How far does __@ti1 one test__ go?
recap
- @z1 :calendar-check: The months tested | __@z1b* And no more__
- @z2 :message-circle-question-mark: Step one | Find out __@z2b* what changed__
- @z3 :scale: Step two | Weigh __@z3b* how much more to do__
- @z4 :clock-alert: A control that stopped | __@z4b* Test what took its place__
- @z5 :history: Last year, AICPA | At least __@z5b* every third audit__
- @z6 :refresh-cw: Last year, PCAOB | Evidence __@z6b* every year__
```

So how far does [ti1] one test go? [z1] It covers the months that you tested, [z1b] and no more. [z2] To roll it forward, step one is to find out [z2b] what changed. Ask, and inspect. [z3] Step two is to weigh [z3b] how much more to do. [z4] If the control stopped, [z4b] test what took its place. [z5] Can last year's test count? Under the AICPA's rules, yes, if nothing changed, and you test it at least once in [z5b] every third audit, and every year for a significant risk. [z6] Under the PCAOB's, you need evidence [z6b] every year.

## Where to go next (outro)

[links] One test speaks only for the months that it looked at. The rest of the year still needs your work. [next] Next time, a manager reads a report and signs it, and we have to find out if anybody really looked.
