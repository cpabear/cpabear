---
number: 11.11
title: Before the SOC work starts
subtitle: Preconditions, readiness, materiality, and the final letter
bear: coffee
voice: Tegan
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, practice questions, and a simulation
---

## No report, no contract (hook)

```screen
# Most of it is settled __@bf before the first test__
[left 38]
image explains-books 1:1 w=500
[right]
text Before a CPA firm writes a SOC report:
list numbers
- @s1 Is the firm __@s1+0.3 still independent__?
- @s2 What does management __@s2+0.5 put in writing__?
- @s3 How bad is __@s3+0.3 bad enough to matter__?
--- @nv
# Polar Inc. needs __@nv2 its first SOC 2 report__
cards h=260
- @cus ![demanding-customer] Its biggest customer ;; "__@cus+0.8=yellow No report, no contract__"
- @cal ![phonecall] Polar Inc. calls a CPA firm ;; __@hh Honeycomb & Hollow LLP__
```

Before a CPA firm can write a {SOC|sock} report, a lot has to be settled, and most of it [bf] comes before anybody tests a single control. [s1] Is the firm still independent? [s2] What will management put in writing? [s3] And how bad is bad enough to matter? [nv] Polar's [nv2] never had a {SOC 2|sock two} report. [cus] Now its biggest customer says, "No report, no contract." [cal] So Polar calls a CPA firm, [hh] Honeycomb and Hollow. [title] In this video, we'll follow the two of them, from that phone call to the day that the report is signed.

## A practice run first (practice)

```screen
# The plan: __@fi fix things first__, then get examined
timeline 0..26 pad=0
- @pl 0 w=300 Year 1
- @yr2 12 w=300 Year 2
- @sgn 24 w=420 Year 3 ;; The report is signed
- @pr span gray 0..4 Practice run
- @fi span gray 4..12 Fixing things
- @yr2 span green 12..24 The examination covers this year
--- @ra
# The practice run is called __@rn* a readiness assessment__
[left 38]
image gym-training 1:1 w=480
[right]
text The firm looks at the company's controls:
list ticks
- @m1 Holds them up __@m1+1=line against the criteria__
- @m2 Points out __@m2+0.3 the gaps__
- @m3 Suggests __@m3+0.3 fixes__
--- @no
# It is advice, and there is __@no+1 no opinion__
table | <Readiness assessment | <SOC 2 examination
- @wh What you get | <__@wh+0.5=black Findings__ | <__@wh3 An opinion__
- @wf Who it is for | <__@wf+0.3=black Management__ | <__@wf3 Customers, too__
- @nm The name on the exam | <__@nm+0.8=black A nonattest service__ | <__@nm3 An attest engagement__
```

[pl] Polar isn't sure that it would pass. So in Year 1, [pr] it asks for a practice run. Then [fi] it has time to fix things, before [yr2] the real examination, which covers all of Year 2. [sgn] And the report is signed early in Year 3. [ra] The practice run is called [rn] a readiness assessment. The firm takes the trust services criteria, [m1] and holds Polar's controls up against them. [m2] It points out the gaps, [m3] and it suggests fixes. [no] What it doesn't do is give an opinion. [wh] You get a list of findings, [wh3] not an opinion. [wf] And it's for Polar's management. [wf3] It isn't for customers, like the real report. [nm] So it's only advice. On the exam, that's called a nonattest service, [nm3] and the real one is an attest engagement.

## Who closes the gap? (gap)

```screen
# The firm finds __@ga=yellow a login that nobody approved__
[left 38]
image badge-at-every-door 1:1 w=480
[right]
list plain
- @g1 Somebody new __@g1+0.5=line starts at Polar Inc.__
- @g2 They get a login __@g2+0.5=line on the first day__
- @g3 __@g3+0.3=yellow Nobody has approved it__
--- @sg
# The firm suggests, and __@bld the company decides and builds__
table The step | <Who may do it
- @sg Suggest that a manager approves it | <__@sgy=black The firm__
- @dc Decide how | <__@dc+0.3 Polar Inc.'s security director__
- @bd Build it | <__@bd+0.5 Polar Inc.'s engineers__
--- @had
# Say that __@had+0.5=yellow the firm had built it__
[left 38]
image builder 1:1 w=480
[right]
text @nx Next year, the same firm __@nx+1=line has to test it__
big @ow It would be __@ow+0.3=yellow checking its own work__
text @mj It did __@mj+0.3=yellow management's job__
list
- @o1 (x) "Another team built it" ;; The rule covers __@o1b=yellow the whole firm__
- @o2 (x) "We told the readers" ;; It is __@o2b=yellow still not independent__
```

Here's one thing that the firm finds. [g1] When somebody new starts at Polar, [g2] they get a login on the first day, and [ga] [g3] nobody has approved it. [sg] So the firm says, "A manager should approve it first." [sgy] Can it say that? Yes, that's a suggestion. But deciding is management's job. [dc] So Polar's security director decides how it will work, with a request that a manager has to approve. [bd] And Polar's own engineers [bld] build it. [had] Now say that the firm had built it. [nx] Next year, the same firm would have to test it. [ow] It'd be checking its own work, and [mj] it'd have done management's job. So it wouldn't be independent any more, and it couldn't take the examination. [o1] It doesn't help if another team built it, because [o1b] the rule covers the whole firm. [o2] And it doesn't help to tell the readers. The firm [o2b] still isn't independent.

## Four things to agree on (agree)

```screen
# Before the practice run, management __@ag agrees to four things__
buckets h=170
- @f1 ![boss] Decide
  - @f1b It makes // __@f1b+0.5=line the decisions__
- @f2 ![in-charge] Oversee
  - @f2b A person who // __@f2c=line knows enough__
- @f3 ![magnifier] Evaluate
  - @f3b Was the work // __@f3b+0.3=line good enough__?
- @f4 ![stamp] Accept
  - @f4b It answers // __@f4b+0.5=line for the result__
text @wd The firm __@wd+0.3 puts it in writing__
--- @pk
# Who can __@pk+0.5 oversee the work__?
table Somebody at Polar Inc. | <Is that enough?
- @p1 The newest assistant | <__@p1b=yellow No: cannot tell good advice from bad__
- @p2 The security director | <__@p2b Yes: can judge the work__
text @p3 They __@p3+0.5=line do not have to do it__ themselves, // only __@p4 understand it__
```

So the firm may do the practice run, as long as Polar's management [ag] agrees to four things. [f1] It decides. [f1b] Whatever is management's decision stays management's. [f2] It oversees the work. [f2b] It picks somebody for that, best of all somebody senior, [f2c] who knows enough. [f3] It evaluates. [f3b] Was the work good enough? [f4] And it accepts [f4b] responsibility for the result. [wd] The firm puts all of that in writing. [pk] So who should oversee it at Polar? [p1] The newest assistant? [p1b] No, because they can't tell good advice from bad. [p2] The security director [p2b] can. [p3] They don't have to be able to do the firm's work. They only have to [p4] understand it well enough to judge it.

## Can the firm say yes? (accept)

```screen
# The firm is independent of __@iw whoever is in the report__
[left 38]
image independence-fence 1:1 w=480
[right]
text @fst First: __@fst+0.5=line is the firm independent__?
table Independent of ... |
- @i1 Polar Inc.? | <__@i1b Always__
- @i2 Its 1,850 customers? | <__@i2b=black No need__
- @i3 Kingfisher Industries? | <__@i3b Only if it is in the report__
--- @fv
# Then __@fv+0.5 five things__ have to be true
list numbers
- @c1 The team __@c1+0.5=line knows enough__
- @c2 The criteria are suitable, and __@c2b=line readers can get them__
- @c3 The firm expects to __@c3+0.5=line get the evidence__
- @c4 The report covers __@c4+0.5=line enough to be useful__
- @c5 Management __@c5+0.3=line accepts its part__
--- @ex
# What if one of the five __@ex+0.5=yellow is not true__?
[left 38]
image covered-eyes 1:1 w=480
[right]
text @sl Polar Inc. wants to be judged // by __@sl+1=yellow a secret list of its own__
big @cs If no reader can see it, // "passed" __@cs+1.5=yellow means nothing__
text @tn Ask for the change, or __@tn+0.5 turn the job down__
```

By the end of Year 1, the gaps are closed, and Polar asks for the real thing. Does the firm say yes? [fst] First, it has to be independent. [i1] Of Polar, [i1b] always. [i2] Of Polar's 1,850 customers? [i2b] There's no need. [i3] And Kingfisher, which runs the data center? [i3b] [iw] Only if Kingfisher's controls are in the report. [fv] Then five things have to be true. [c1] The team knows enough about this kind of system. [c2] The criteria are suitable, and [c2b] the readers can get them. [c3] The firm expects to get the evidence that it needs. [c4] The report will cover enough to be useful. [c5] And management accepts its part. [ex] What if one of them isn't true? [sl] Say that Polar wants to be judged by a secret list of its own. [cs] If no reader can see that list, then "passed" doesn't mean anything. [tn] So the firm asks Polar to change it, and if Polar won't, it turns the job down.

## What management puts in writing (assert)

```screen
# A __@wa* written assertion__ says what is true
[left 38]
image management-signs-assertion 1:1 w=480
[right]
text Management says, for all of Year 2:
list ticks
- @a1 The description __@a1+0.5=line follows the criteria__
- @a2 The controls were __@a2+0.5=line well designed__
- @a3 They __@a3+0.3=line worked__
text @sm The opinion is about __@sm+0.5 the same three things__
--- @ws
# "It is all true, but __@ws+1=yellow we will not sign__"
[left 38]
image shrug 1:1 w=480
[right]
list
- @r1 (x) Take their word __@r1+0.5=yellow for it__
- @r2 (x) Go on, and __@r2+0.5=yellow qualify the opinion__
- @r3 (v) __@r3+0.5 Withdraw__, if the law allows it
```

Part of that is a paper called [wa] the written assertion. In it, management says what's true. For Polar's report, it says three things. [a1] The description follows the description criteria. [a2] The controls were well designed. [a3] And they worked, for all of Year 2. [sm] The firm's opinion is about the same three things. [ws] Now, what if management says, "It's all true, but we won't sign that"? [r1] The firm can't just take their word for it. [r2] And it can't go on, and qualify its opinion. [r3] With no written assertion, there's no engagement. So the firm withdraws, if the law allows it.

## Two clues in the wording (five)

```screen
# The first clue: what it says about __@k1+0.8 the description__
table The assertion says | <The report
- @w1 The description __@w1=line "fairly presents"__ the system | <__@w1b=black SOC 1__
- @w2 It is __@w2+0.3=line "in accordance with"__ the criteria | <__@w2b=black SOC 2__
- @w3 __@w3+0.5=line Nothing__ about a description | <__@w3b=black SOC 3__
--- @k2
# The second clue: __@k2+0.8 one day, or a period__?
timeline 0..12 pad=0
- @t1 2 w=440 __@t1+0.3 One day: Type 1__
- @t2 span green 5..12 __@t2+0.3=line A period: Type 2__
text @t1b Type 1: the controls were __@t1b+0.5=line well designed__
text @t2b Type 2: they also __@t2b+0.5=line worked__
text @t3 SOC 3: always __@t3+0.8=line a period__
--- @tr
# Put __@tr+0.8 the two clues__ together
big "The description is // __@x1=line in accordance with the criteria__, // __@x2=line as of September 30__."
table The clue | <What it tells you
- @y1 __@y1=line "In accordance with"__ | <__@y1b SOC 2__
- @y2 __@y2=line "As of September 30"__ | <__@y2b Type 1__
```

Every {SOC|sock} report has an assertion, but the words aren't the same. Two clues tell you which report it is. [k1] First, what does it say about the description? [w1] "Fairly presents" [w1b] means {SOC 1|sock one}. [w2] "In accordance with the description criteria" [w2b] means {SOC 2|sock two}. [w3] And if it says nothing about a description, [w3b] it's a {SOC 3|sock three}, because that report doesn't have a detailed one. [k2] Second, is it about one day, or a whole period? [t1] One day is a Type 1, [t1b] so it only says that the controls were well designed. [t2] A period is a Type 2, [t2b] so it also says that they worked. [t3] And a {SOC 3|sock three} always covers a period. [tr] Let's put the two together, and read one. [x1] "The description is in accordance with the criteria, [x2] as of September 30." The first clue is [y1] "in accordance with," so [y1b] it's a {SOC 2|sock two}. The second is [y2] "as of September 30." That's one day, [y2b] so it's a Type 1. It can't tell you that the controls worked all year.

## How bad is bad enough? (mat)

```screen
# Material means it __@mt could change a reader's decision__
[left 38]
image tilted-scale 1:1 w=480
[right]
text Material to what?
list
- @n1 (v) The __@n1+0.3 description__, and the __@n1b controls__
- @n2 (x) A customer's __@n2+0.5=yellow financial statements__
--- @ct
# Some of it __@ct+0.8 you can count__
text @dv A deviation: a control __@dv+0.5=line slips once__
table What you count | <SOC 1 | <SOC 2
- @u1 __@u1=line The tolerable rate__ of deviation | <__@u1b Yes__ | <__@u1c Yes__
- @u2 Transactions and dollars | <__@u2b Yes__ | <__@u2c=black None to count__
--- @qs
# And a lot of it __@qs+0.5=yellow you cannot__
[left 38]
image who-got-my-file 1:1 w=480
[right]
list numbers
- @v1 How __@v1+0.3 secret__ is the data?
- @v2 Who __@v2+0.3 gets hurt__?
- @v3 Was it __@v3+0.3 on purpose__?
- @v4 Left out, would it __@v4+0.8 mislead a reader__?
```

Now the firm can plan its tests. So how bad is bad enough? The word is material. It means that [mt] it could change what a reader decides. [n1] You're asking about Polar's description, [n1b] and its controls. [n2] You aren't asking about any customer's financial statements. [ct] Some of this, you can count. [dv] Each time that a control slips, that's a deviation. You decide how often you could live with that, and [u1] that's called the tolerable rate of deviation. [u1b] You use it in a {SOC 1|sock one}, [u1c] and in a {SOC 2|sock two}. [u2] In a {SOC 1|sock one}, you also look at [u2b] how many transactions it touched, and how many dollars. [u2c] A {SOC 2|sock two} isn't about those. [qs] And a lot of this, you can't count. [v1] How secret is the data? [v2] Who gets hurt? [v3] Did somebody do it on purpose? [v4] And if it were left out of the report, would that mislead a reader?

## One miss can be enough (one)

```screen
# One miss in 50 is __@lk less than you allowed for__
[left 38]
image two-key-encryption 1:1 w=480
[right]
text @lv A file that leaves is encrypted: // no key, __@lv2=line nobody can read it__
stack max=50 Files you test: ((@fty=black 50))
- @ok green 49 ((@ok2 49)) ;; Encrypted
- @ms gray 1 ((@ms2=black 1)) ;; Not encrypted
text @two Missed: __@two+0.3=black 2%__. You could live with __@fiv+0.3=black 5%__.
--- @wo
# Then look at __@wo+0.5=yellow which file it was__
[left 38]
image weak-lock-or-left-open 1:1 w=500
[right]
list plain
- @z1 It held a customer's __@z1+1=yellow payroll__
- @z2 With __@z2+0.3=yellow everybody's bank account__
- @z3 Somebody skipped the step __@z3+1=yellow on purpose__
big @z4 One miss __@z4+0.5* can be material__, // __@z6=line even if nobody opened it__
text @z5 In a Type 2, __@z5+1=line every deviation is listed__
```

Here's how the two go together. [lv] Before a file leaves Polar, it's supposed to be encrypted. Without the key, [lv2] nobody can read it. So the firm tests [fty] 50 of those files. [ok] [ok2] 49 were encrypted. [ms] [ms2] One wasn't. [two] That's 2 percent, [fiv] and the firm had said that it could live with 5. So by the count, [lk] it's fine. [wo] Then somebody looks at which file it was. [z1] It was the payroll of one of Polar's customers, [z2] with the bank account of everybody who works there. [z3] And it was no accident. Somebody was in a hurry, and skipped the step on purpose. A reader would want to know that. [z4] So one miss can be material, all by itself, [z6] even if nobody else ever opened that file. [z5] And it goes in the report either way. In a Type 2, every deviation that you find is listed with the test results.

## One last letter (letter)

```screen
# On the last day, management __@ls signs a letter__
[left 38]
image letter-desk 1:1 w=480
[right]
text @sd The same date __@sd+0.5=line as the report__
list ticks
- @l1 The assertion __@l1+0.5=line still stands__
- @l2 You __@l2+0.5=line got everything__ you asked for
- @l3 You were told of every failure, // every incident, and __@l3b=line any fraud__
--- @cr
# What if somebody __@cr+0.5=yellow crosses out a line__?
[left 38]
image pen-change 1:1 w=480
[right]
text @yl "We told you what happened // __@yl+1=line since December 31__"
text @yt "No. That is __@yt+0.5=yellow next year's business__"
big @nr The letter goes up to __@nr+0.8 the report date__
text @jn News in January __@jn+0.5=line can be about last year__
list numbers
- @e1 __@e1+0.5 Talk__ to management
- @e2 Ask if you can __@e2+0.8 trust the rest__
- @e3 Still missing? __@e3b=yellow No clean opinion__, usually
```

After the tests, there's one more paper. Before the firm signs, Polar's management [ls] signs a letter of its own. These are the written representations, [sd] and they have the same date as the report. [l1] The assertion still stands. [l2] The firm got everything that it asked for. [l3] And it was told about every failure, every incident, and [l3b] any fraud that management knows of. [cr] Now, say that somebody crosses out a line. [yl] It's the one that says, "We told you about anything important that's happened since December 31." [yt] "That's next year's business," they say. [nr] But it isn't. The letter goes right up to the date of the report, because [jn] something that comes out in January can change what you think about last year. [e1] So the firm talks to management, [e2] and asks itself if it can trust everything else that they said. [e3] If the line stays out, that's a limit on the scope, and [e3b] the firm usually can't give a clean opinion.

## From the phone call to the signature (recap)

```screen
# What has to be settled, __@or in order__
recap
- @b1 :dumbbell: The practice run | @b1b The firm suggests, and __@b1b+1* the company builds__
- @b2 :shield-check: Independence | @b2b Of __@b2b+0.3* whoever is in the report__
- @b3 :clipboard-check: Five conditions | @b3b If one fails, __@b3b+0.5* turn the job down__
- @b4 :pen-line: The assertion | @b4b Not signed? __@b4b+0.5* Withdraw__
- @b5 :scale: Material | @b5b Count, then ask __@b5b+0.8* what it really was__
- @b6 :mail: The letter | @b6b __@b6b+0.3* The same date__ as the report
```

So here it is, [or] in order. [b1] In the practice run, [b1b] the firm suggests, and the company decides and builds. [b2] The firm has to be independent [b2b] of whoever is in the report. [b3] Five conditions have to be true, [b3b] and if one fails, it turns the job down. [b4] Management signs an assertion, [b4b] or the firm withdraws. [b5] To see if something's material, [b5b] count it, and then ask what it really was. [b6] And at the end comes the letter, [b6b] with the same date as the report.

## Where to go next (outro)

[links] So before a test begins, know who decides, who builds, and what has to be in writing. [next] In the next video, the testing has started, and four things have gone wrong at Polar. We'll work out which are bad design, and which are just a bad day. [date] Take care until then.
