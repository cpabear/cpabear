---
number: 5.10
title: Significant risks, // and the step back
subtitle: What a significant risk requires, and the check on what was left out
bear: hub
voice: Gillian
spoken: shine
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## A few risks need extra care (hook)

```screen
# The ones at the top are __@to1* significant risks__
[left 38]
image clear 1:1 w=480
[right]
big An audit finds __@lo many risks__
list plain
- @fe A few need __@fe1 extra care__
- @x1 You look at __@x1b the controls__ around them
- @x2 You run tests made __@x2b for that one risk__
--- @ot
# Then there is __@ot1 what you left out__
[left 38]
image telescope 1:1 w=480
[right]
big Some __@ot2 big accounts__ never made the list
list plain
- @ot3 So you take __@ot4* a step back__
- @ot5 And you look at them __@ot6 once more__
--- @tw
# Two names __@tw1=yellow sound alike__
buckets h=210
- @s1 ![three-folders] __@s1b Significant account__
  - @s2 It has __@s2b a risk worth testing__
  - @s3 There are __@s3b many of these__
- @g1 ![gauge] __@g1b Significant risk__
  - @g2 It is __@g2b* near the top of the scale__
  - @g3 There are __@g3b only a few__
```

Every audit finds [lo] many risks. [fe] A few of them need [fe1] extra care, and those are called [to1] significant risks. In this lesson, you'll learn what that label asks of you. [x1] You look at [x1b] the controls around each one, [x2] and you run tests made [x2b] for that one risk. [ot] Then there's the other end, [ot1] what you left out. [ot2] Some big accounts never made it onto your list. [ot3] So you take [ot4] a step back, [ot5] and look at them [ot6] once more. [tw] First, two names that [tw1] sound alike. [s1] A [s1b] significant account [s2] has [s2b] a risk worth testing. [s3] You'll have [s3b] many of these. [g1] A [g1b] significant risk [g2] is [g2b] near the top of the scale. [g3] You'll have [g3b] only a few. [title] In this video, we'll see [where] how a risk gets near the top, and [rule] which ones are always there. Then [trap] two traps. After that, [controls] the controls, [tests] the tests, and [both] how the two sets of rules differ. And last, [back] the step back.

## How near the top is it? (where)

```screen
# We audit __@k0 Polar Software Corp.__
[left 38]
image software-code-sprint 1:1 w=500
[right]
big @k1 It writes __@k1b software for offices__
list plain
- @k2 Its shares are __@k2b not sold to the public__
- @k3 So we follow __@k3b the AICPA's standards__
- @k4 Material means about __@k4b* $500,000__
--- @sp
# Put each number on a scale of __@in1* inherent risk__
svg h=440
<bar x="0" y="236" width="1020" height="48" class="gray" data-at="sc" data-fx="sweep" /><bar x="1038" y="236" width="542" height="48" class="green" data-at="tp" data-fx="sweep" />
<text class="ax" x="0" y="424">Lower</text><text class="ax" x="1580" y="424" text-anchor="end" hl="tp1">Higher</text>
<g data-at="n1"><picture name="office" x="150" y="222" width="220" height="210" /><text x="150" y="346" text-anchor="middle">Office rent</text></g>
<g data-at="n2"><picture name="software-box" x="700" y="222" width="220" height="210" /><text x="700" y="346" text-anchor="middle">Software sales</text></g>
<g data-at="n3"><picture name="unfinished-invention" x="1340" y="222" width="230" height="210" /><text x="1340" y="346" text-anchor="middle">Robot shares</text></g>
--- @wy
# Why are __@wy1 the robot shares__ so risky?
[left 38]
image unfinished-invention 1:1 w=480
[right]
big @a1 Polar Software Corp. owns part of // __@a1b a robot maker__
list plain
- @a2 No market price: __@a2b* uncertainty__
- @a3 Managers decide the value: __@a3b* subjectivity__
- @a4 A high value helps their bonus: __@a4b* bias__
--- @li
# How likely? __@li1 And how big?__
[left 38]
image contract 1:1 w=440
[right]
stack max=2000 One contract, signed December 30
- @c1 green 2000 ((@c1b $2,000,000))
stack max=2000 What is material
- @c2 gray 500 ((@c2b=black $500,000))
list plain
- @c3 A mistake in the year is __@c3b not likely__
- @c4 But it would be __@c4b* very large__
```

Our company is [k0] Polar Software Corp. [k1] It writes [k1b] software for offices. [k2] Its shares aren't [k2b] sold to the public, [k3] so we follow [k3b] the AICPA's standards. [k4] For Polar, material means about [k4b] $500,000. [sp] Start with [in1] inherent risk. That's the chance that a number is wrong, before you count on any controls. [sc] You put each number on a scale. [n1] Office rent is low. It's the same bill every month. [n2] Software sales are in the middle, because some contracts have several parts. [n3] And Polar's shares in a robot maker are close to the top. [tp] [tp1] That's where significant risks are. [wy] So why are [wy1] the robot shares so risky? [a1] Polar owns part of [a1b] a young robot maker. [a2] Its shares have no market price. That's [a2b] uncertainty. [a3] So Polar's own managers decide what they're worth. That's [a3b] subjectivity. [a4] And a high value would help their bonus. That's [a4b] bias. [li] The scale asks two things at once: how likely is a mistake, [li1] and how big would it be? [c1] On December 30, Polar signed a contract for [c1b] $2 million. [c2] That's four times [c2b] what's material. [c3] A mistake about the year [c3b] isn't very likely. [c4] But it would be [c4b] very large. So this one can sit near the top, too.

## Some are always significant (rule)

```screen
# A rule puts three of them __@ru1* at the top__
cards h=230
- @r1 ![covered-eyes] __@r1b Override__ ;; Managers can // __@r1c step over controls__
- @r2 ![register] __@r2b Revenue__ ;; You __@r2c presume__ a // risk of fraud
- @r3 ![handshake] __@r3b Related parties__ ;; Large deals that are // __@r3c not normal business__
--- @de
# What does the third one __@de1 look like__?
[left 38]
image commercial-building-sold 1:1 w=500
[right]
big @d1 Polar Software Corp. sells its office // to __@d1b its founder's brother__
list plain
- @d2 The price is ((@d2b $3,000,000))
- @d3 A software company __@d3b doesn't do this every day__
- @d4 So it is __@d4b* a significant risk__, // with no scale needed
```

Some risks don't need the scale at all. A rule puts three of them [ru1] at the top. [r1] The first is [r1b] override. Managers can [r1c] step over controls, in any company. [r2] The second is [r2b] revenue, where [r2c] you presume a risk of fraud. [r3] The third is [r3b] related parties, like an owner's family. It covers large deals that [r3c] aren't normal business. [de] What would that one [de1] look like? [d1] Say Polar sells its office building to [d1b] its founder's brother, [d2] for [d2b] $3 million. [d3] A software company [d3b] doesn't do this every day. [d4] So it's [d4b] a significant risk, and you don't have to argue about the scale.

## Two traps: size, and good controls (trap)

```screen
# The biggest number __@bi1=yellow may not be one__
[left 50]
columns h=340 max=9 $
- @b1 Salaries | ((@b1b=black 9.0))
- @b2 green Robot shares | ((@b2b 1.5))
small In millions
[right]
list plain
- @b3 Salaries: __@b3b the same steps__, // every two weeks
- @b4 So they are __@b4b=yellow not__ near the top
- @b5 Robot shares: a small number, // and __@b5b* a significant risk__
--- @go
# A good control __@go1=yellow doesn't pull it down__
svg h=430
<text x="0" y="60" font-weight="500" data-at="e1" hl="e1b">Inherent risk</text>
<bar x="0" y="90" width="1300" height="44" class="gray" data-at="e1" data-fx="sweep" /><circle cx="1130" cy="112" r="30" fill="var(--green)" data-at="e1" data-fx="fade" />
<text class="ax" x="0" y="184">Before any controls</text><text x="1130" y="190" text-anchor="middle" data-at="e2" hl="e2b*">Stays here</text>
<text x="0" y="290" font-weight="500" data-at="e3" hl="e3b">Control risk</text>
<bar x="0" y="320" width="1300" height="44" class="gray" data-at="e3" data-fx="sweep" /><circle cx="1130" cy="342" r="30" fill="var(--track)" stroke="var(--quiet)" stroke-width="3" data-at="e3" data-fx="fade" />
<pointer from="1080 342" to="640 342" class="green" data-at="e4" bend="-0.25" /><circle cx="590" cy="342" r="30" fill="var(--green)" data-at="e4+0.5" data-fx="fade" />
<text class="ax" x="0" y="414">What controls may miss</text><text x="590" y="420" text-anchor="middle" data-at="e4" hl="e4b">May come down</text>
```

Now two traps. The first is size. The biggest number [bi1] may not be a significant risk. [b1] Polar's salaries are [b1b] $9 million a year. [b2] Its robot shares are only [b2b] $1.5 million. [b3] But salaries take [b3b] the same steps every two weeks, and no one has to guess. [b4] So they're [b4b] not near the top. [b5] The shares are much smaller, and they're [b5b] a significant risk. [go] The second trap is a good control. Polar's finance chief checks the value of those shares every quarter. Doesn't that lower the risk? [go1] Not this one. [e1] [e1b] Inherent risk is measured before any controls, [e2] so it [e2b] stays where it is. [e3] What a good control can lower is [e3b] control risk, the chance that the controls miss a mistake. [e4] That one [e4b] may come down, if you test the control and it works.

## First, look at the controls (controls)

```screen
# For each significant risk, __@co1 ask two questions__
buckets h=210
- @f1 ![blueprint-small-edits] __@f1b* Design__
  - @f2 __@f2b Would it catch__ a mistake?
  - @f3 The value is compared // with __@f3b two outside prices__
- @f4 ![test-the-lock] __@f4b* Implementation__
  - @f5 Is it __@f5b really in use__?
  - @f6 You ask to see // __@f6b last quarter's check__
--- @al
# You do this __@al1* every time__
table What you ask | When
- @h1 Design: would it catch a mistake? | __@h1b Always__
- @h2 Implementation: is it in use? | __@h2b Always__
- @h3 Operating effectiveness: // did it work all year? | @h4 __@h4b=yellow Only if you rely on it__
--- @yr
# If you rely on it, __@yr1 test it this year__
timeline 0..4
- @i1 0.7 w=300 Year 1 ;; You tested it, // and __@i1b it worked__
- @i2 2.2 w=300 Year 2 ;; You test it // __@i2b* again__
- @i3 3.5 w=300 Year 3 ;; And __@i3b again__
text @i4 For other controls, last year's test __@i4b may still count__
--- @pa
# Sometimes you __@pa1 have to test them__
[left 38]
image robot-matches-invoices 1:1 w=480
[right]
big @p1 A system bills every customer, // and __@p1b nobody touches it__
list plain
- @p2 There is __@p2b no paper__ to look at
- @p3 Tests of the amounts __@p3b=yellow are not enough__
- @p4 So you test __@p4b* the controls__, too
```

So you have a significant risk. What now? First, you look at the controls around it, and [co1] ask two questions. [f1] One is about [f1b] design. [f2] If people follow this control, [f2b] would it catch a mistake? [f3] Here, the finance chief compares the value with [f3b] two outside prices. That could catch a bad guess. [f4] The other is about [f4b] implementation. [f5] Is the control [f5b] really in use? [f6] So you ask to see [f6b] last quarter's check, with a signature on it. [al] You do this [al1] every time. [h1] Design, [h1b] always. [h2] Implementation, [h2b] always, even if you never plan to rely on that control. [h3] There's a third question: did it work all year? That's called operating effectiveness. [h4] You test that [h4b] only if you rely on the control. [yr] And if you do rely on it, you [yr1] test it this year. [i1] Say you tested it in Year 1, [i1b] and it worked. [i2] In Year 2, you test it [i2b] again, [i3] and in Year 3, [i3b] again. [i4] For an ordinary control that hasn't changed, last year's test [i4b] may still count. For a significant risk, it doesn't. [pa] And sometimes, you [pa1] have to test the controls. [p1] Say a system bills every customer, and [p1b] nobody touches it. [p2] There's [p2b] no paper to look at, [p3] so tests of the amounts [p3b] aren't enough. [p4] You test [p4b] the controls, too.

## Then test that one risk (tests)

```screen
# The test has to __@te1* fit the risk__
table What could go wrong | A test that fits
- @m1 The robot shares are worth less | __@m1b Work out a value of your own__
- @m2 The contract is in the wrong year | __@m2b See when the customer got the software__
- @m3 The brother paid a strange price | __@m3b Compare it with similar buildings__
--- @ow
# Work out __@ow1 a value of your own__
[left 34]
image unfinished-invention 1:1 w=420
[right]
table 100,000 shares | Each | Value
- @o1 In the books | $15 | $1,500,000
- @o2 An outsider paid | __@o2b $8__ | 800,000
- @o3 (total) May be too high by | | ((@o3b $700,000))
text @o4 That is __@o4b* material__
--- @ki
# __@ki0* Substantive procedures__ come in __@ki1 two kinds__
buckets h=220
- @q1 ![trend] __@q1b* Analytical procedures__
  - @q2 Compare __@q2b whole totals__
  - @q3 Do they __@q3b make sense__?
- @q4 ![magnifier] __@q4b* Tests of details__
  - @q5 Pick __@q5b single items__
  - @q6 Look at __@q6b the proof__
```

Next come your tests. A general check isn't enough, because the test has to [te1] fit the risk. [m1] Maybe the robot shares are worth less than Polar says. So you [m1b] work out a value of your own. [m2] Maybe the big contract is in the wrong year. So you [m2b] see when the customer got the software. [m3] Maybe the brother paid a strange price. So you [m3b] compare it with similar buildings. [ow] Take the first one, and work out [ow1] a value of your own. Polar owns 100,000 robot shares. [o1] The books have them at $15 a share, or $1.5 million. [o2] But in November, an outside investor paid only [o2b] $8 a share. At that price, they'd be worth $800,000. [o3] So the books may be too high by [o3b] $700,000. [o4] That's [o4b] material, and a general check would have missed it. [ki] Tests of amounts are called [ki0] substantive procedures, and they come in [ki1] two kinds. [q1] With [q1b] analytical procedures, [q2] you compare [q2b] whole totals, and ask [q3] if they [q3b] make sense. [q4] With [q4b] tests of details, [q5] you pick [q5b] single items, [q6] and look at [q6b] the proof.

## Two sets of rules, one big difference (both)

```screen
# Do you need __@bo1 tests of details__?
table Your plan | AICPA | PCAOB
- @u1 Substantive procedures only | @u2 __@u2b Yes__ | @u3 __@u3b Yes__
- @u4 Controls tested too, and they work | @u5 __@u5b=yellow Not always__ | @u6 __@u6b* Yes__
--- @pu
# Say Polar Software Corp. __@pu1 sells shares to the public__
[left 38]
image stock-exchange-bell 1:1 w=500
[right]
big @v1 Now it follows __@v1b the PCAOB's standards__
list plain
- @v2 Its controls over sales __@v2b work well__
- @v3 You test details for a significant risk __@v3b* anyway__
--- @de2
# The PCAOB has __@v40 its own words__, too
[left 38]
image pcaob-board 1:1 w=480
[right]
list plain
- @v4 A risk is significant when it needs // __@v4b* special audit consideration__
- @v5 Every __@v5b fraud risk__ counts
--- @te9
# Under both, you __@t90 tell the board__
[left 38]
image board 1:1 w=500
[right]
list plain
- @t91 Early in the audit, you say __@t92* which risks are significant__
- @t93 You do not say __@t94=yellow exactly what you will test__
```

So which kind do you need for a significant risk? Do you need [bo1] tests of details? That depends on your plan, and on whose rules you follow. [u1] Say you plan substantive procedures only, and you don't rely on controls. [u2] The AICPA says [u2b] yes, you need them. [u3] The PCAOB says [u3b] yes, too. [u4] Now say you test the controls as well, and they work. [u5] The AICPA says [u5b] not always. Analytical procedures may be enough. [u6] But the PCAOB still says [u6b] yes. [pu] So let's say Polar [pu1] sells shares to the public. [v1] Now its audit follows [v1b] the PCAOB's standards. [v2] Polar's controls over sales [v2b] work well. [v3] But for a significant risk, you test details [v3b] anyway. [de2] The PCAOB has [v40] its own words for the label, too. [v4] A risk is significant when it needs [v4b] special audit consideration, [v5] and every [v5b] fraud risk counts. [te9] And under both sets of rules, you [t90] tell the board, or whoever oversees the company. [t91] Early in the audit, you say [t92] which risks are significant. [t93] But you don't say [t94] exactly what you'll test, or your tests would surprise nobody.

## Step back: what did you leave out? (back)

```screen
# The AICPA says: look at what is __@ba1=yellow not on your list__
table Polar Software Corp. | Amount | On your list?
- @w1 Robot shares | $1,500,000 | Yes
- @w2 Office furniture | $900,000 | __@w2b=yellow No__
- @w3 Refunds owed | $650,000 | __@w3b=yellow No__
- @w4 Office supplies | $40,000 | No
text @w5 Material, and not on the list: __@w5b* two need a second look__
--- @fu
# The furniture __@fu1 stays off__
[left 38]
image desk 1:1 w=440
[right]
big Office furniture: ((@fu0 $900,000))
list plain
- @y1 Bought __@y1b three years ago__
- @y2 Nothing was __@y2b bought or sold__ since
- @y3 So __@y3b* leaving it off is still right__
--- @rf
# The refunds __@rf1 go on__
[left 38]
image money-back 1:1 w=480
[right]
big Refunds owed: ((@rf0 $650,000))
list plain
- @z1 In September, __@z1b the terms changed__
- @z2 Customers had 30 days to ask // for a refund, and __@z2b now have 90__
- @z3 Polar Software Corp. may owe // __@z3b* more than it shows__
--- @wm
# Why does the list __@wm1 matter so much__?
buckets h=210
- @aa ![checklist] On the list
  - @ab You __@ab1* must test__ each relevant assertion
  - @ac Even when the risk __@ac1=yellow is low__
- @ad ![filing-cabinet] Off the list
  - @ae No test __@ae1=yellow is required__
  - @af So be sure it __@af1* belongs there__
```

Now you have your list of significant accounts. So the AICPA's standards ask you to stand back, and look at what's [ba1] not on it. [w1] Polar's robot shares are on the list. [w2] The office furniture, at $900,000, [w2b] isn't. [w3] The refunds it owes, at $650,000, [w3b] aren't. [w4] Neither are the office supplies, but they're only $40,000. [w5] We're looking for items that are material, and were left off. So [w5b] two need a second look. [fu] Take the furniture, [fu0] at $900,000. [y1] It was bought [y1b] three years ago, [y2] and nothing has been [y2b] bought or sold since. [y3] So [y3b] leaving it off is still right, and it [fu1] stays off. [rf] Now the refunds, [rf0] at $650,000. [z1] In September, [z1b] the terms changed. [z2] Customers used to have 30 days to ask for their money back. [z2b] Now they have 90. [z3] So Polar may owe [z3b] more than it shows. That's a new risk, so the refunds [rf1] go on the list. [wm] Why does this list [wm1] matter so much? [aa] When an account is on it, [ab] you [ab1] must test each relevant assertion with substantive procedures, [ac] even when [ac1] the risk is low. [ad] When it's off the list, [ae] no test [ae1] is required. [af] So be sure that it [af1] belongs there.

## The whole thing on one screen (recap)

```screen
# Significant risks, and the step back
recap
- @ra :gauge: Significant risk | @rab Near the top of __@rac* inherent risk__, or a rule says so
- @rb :shield-check: Its controls | @rbb __@rbc* Design and implementation__, always
- @rc :calendar-check: If you rely on them | @rcb Test them __@rcc* this year__
- @rd :search-check: Your tests | @rdb They __@rdc* fit that one risk__
- @re :landmark: PCAOB | @reb __@rec* Tests of details__, every time
- @rf9 :telescope: The step back | @rfb Material, and __@rfc* not on the list__
```

Here's all of it on one screen. [ra] A significant risk [rab] is near the top of [rac] inherent risk, or a rule says so. [rb] For its controls, [rbb] you check [rbc] design and implementation, always. [rc] If you rely on them, [rcb] you test them [rcc] this year. [rd] Your own tests [rdb] have to [rdc] fit that one risk. [re] Under the PCAOB's rules, [reb] they include [rec] tests of details, every time. [rf9] And before you move on, step back, [rfb] and look at what's material, and [rfc] not on the list.

## Where to go next (outro)

[links] So give the few risks at the top your best work, and give the accounts that you left out one more look. [next] In the next video, a risk goes up, and we'll change what we test, when we test it, and how much. [date] Keep at it.
