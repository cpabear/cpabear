---
number: 12.9
title: Fix a draft SOC 2 report, // line by line
subtitle: Sun Bear Inc., and every sentence in the auditor's report
bear: trophy
spoken: shine
links: Reporting on SOC Engagements: the chapter, its practice questions, and a simulation
---

## A draft that sounds good (hook)

```screen
# Every sentence __@a0 has to be true__
[left 42]
image signs-report 1:1 w=480
[right]
big In a SOC 2 report, an auditor says
list plain
- @a1 What they __@a1b did__
- @a2 What they __@a2b found__
- @a3 And what they __@a3b think__
--- @b0
# The SOC 2 report on __@b1 Sun Bear Inc.__
[left 42]
image dentist-chair 1:1 w=500
[right]
list plain
- @b2 It books __@b2b appointments for dentists__
- @b3 Somebody has written __@b3b a draft__
--- @c0
# It says two things that __@c3=yellow nobody checked__
doc Independent Service Auditor's Report ;; Draft
- @c1 Polar Inc. hosts the system, and __@c1b* its controls were effective__.
- @c2 Management has trained a second approver, and __@c2b* we consider the matter closed__.
```

In a {SOC 2|sock two} report, an auditor says [a1] what they [a1b] did, [a2] what they [a2b] found, [a3] and what they [a3b] think. So every sentence [a0] has to be true. This is about checking a draft, one line at a time, before anybody signs it. [pause 0.8] [b0] Say that you're the senior on a job. Your firm has just finished a {SOC 2|sock two} examination of [b1] Sun Bear. [b2] It books [b2b] appointments for dentists. [b3] A staff accountant has written [b3b] a draft of the report, and it sounds very good. [c0] [c1] It says that the company that hosts the system [c1b] has good controls. [c2] And it says that a problem in May [c2b] has been taken care of. But [c3] nobody at your firm ever checked either one. And this goes out with your firm's name on it. [title] In this video, we'll fix the whole draft. First, [whole] what the finished report looks like, and [files] what's in your own files. Then we go line by line. [period] The dates, [fence] the work that nobody did, and [rules] the standards. Then it's [may] what went wrong in May, [gate] how to write it, and [fix] what management says about it. After that come [opinion] the opinion, and [last] the last two lines. And then we'll put it [done] all together.

## Start with the finished report (whole)

```screen
# What does the __@d0 finished report__ look like?
[left 42]
image report-anatomy 1:1 w=500
[right]
list numbers
- @d1 __@d1b What you looked at__, and when
- @d2 __@d2b The standards__ that you followed
- @d3 __@d3b The reason__ for a qualified opinion
- @d4 __@d4b The opinion__
- @d5 __@d5b Who__ may read it
- @d6 __@d6b The firm, the city, and the date__
--- @e0
# Why does it go __@e0b in that order__?
cards h=300
- @e1 ![empty-lot] First, the scope ;; @e1b The opinion is __@e1c only about that__
- @e2 ![broken-pattern] Next, the reason ;; @e2b The opinion __@e2c points back to it__
- @e3 ![calendar] Last, the date ;; @e3b It waits for __@e3c the last evidence__
```

Start at the end. What does [d0] the finished report look like? The auditor's part is only a few pages, and it goes in an order. [d1] First comes [d1b] what you looked at, and for which dates. That's the scope. [d2] Then [d2b] the standards that you followed. [d3] If the opinion's qualified, [d3b] the reason is next, [d4] and after it comes [d4b] the opinion. [d5] Then [d5b] who may read the report. [d6] And at the bottom, there's [d6b] your firm's name, the city, and the date. [e0] And why [e0b] in that order? [e1] The scope's first, [e1b] because the opinion [e1c] can only be about that. [e2] The reason is before the opinion, [e2b] because the opinion [e2c] points back to it. [e3] And the date's last, [e3b] because it waits for [e3c] the last thing that you need.

## Get your own files out (files)

```screen
# Don't start __@f0b=yellow with the draft__
[left 42]
image photo-against-room 1:1 w=500
[right]
list plain
- @f1 Your files say __@f1b what really happened__
- @f2 So the draft has to __@f2b* match your files__
--- @g0
# __@g0b Four things__ from your files
table Question | What your files say
- @g1 Which period? | July 1, Year 1, to __@g1b June 30, Year 2__
- @g2 What did nobody test? | Polar Inc., and __@g2b what the dentists do__
- @g3 What went wrong? | __@g3b One problem, in May__
- @g4 When did things finish? | __@g4b Three dates in August__
```

But [f0b] don't start with the draft. Start with your own files, [f1] because they say [f1b] what really happened. [f2] The draft has to [f2b] match them. [g0] So take a sheet of paper, and write down [g0b] four things. [g1] Which period did you test? July 1 to [g1b] June 30, a whole year. [g2] What did nobody test? Polar, which hosts the system, [g2b] and the things that the dentists have to do themselves. [g3] What went wrong? [g3b] One problem, in May. [g4] And when did each thing finish? There are [g4b] three dates, all in August.

## One day, or a whole year? (period)

```screen
# The draft says __@h1=yellow "as of June 30"__
[left 42]
image calendar 1:1 w=440
[right]
list plain
- @h0 The draft: one day, __@h1b=yellow June 30__
- @h2 Your tests: __@h2b a whole year__
- @h2c So it's __@h2d a Type 2 report__
- @h3 Fixed: "throughout the period // __@h3b* July 1 to June 30__"
--- @i0
# The period is __@i3 the time that you tested__
timeline 0..14
- @i1 span green 0..12 You tested controls in this year
- @i1 0.02 ;; July 1
- @i1 12 ;; June 30
- @i2 13.6 ^ August ;; You finished
text @i4 "As of" one day would be right __@i4b for a Type 1__
```

Now the first line of the draft. [h0] It says that you've examined Sun Bear's description [h1] [h1b] as of June 30. That's one day. But you tested [h2] the controls [h2b] for a whole year, [h2c] so this is [h2d] a Type 2 report. [h3] It has to say, [h3b] "throughout the period July 1 to June 30." [i0] [i1] And should the period run until August, [i2] when you finished? No. You didn't test any controls in July or August. [i3] It's the time that you tested, and not the time that you worked. [i4] And "as of" is fine [i4b] for a Type 1, because that one's only about one day.

## Work that nobody did (fence)

```screen
# The draft says that __@j1=yellow Polar Inc. was tested__
[left 42]
image cloud-hosts-duties 1:1 w=500
[right]
list plain
- @j2 Polar Inc. __@j2b hosts the system__
- @j3 It didn't want to take part, // so __@j3b=yellow nobody tested it__
- @j4 The word for that: __@j4b* carved out__
--- @k0
# Do you just __@k1=yellow cross it out__?
[left 42]
image strike-line 1:1 w=500
[right]
list plain
- @k2 No. Readers __@k2b need to know__ about it
- @k3 Out of the work: __@k3b yes__
- @k4 Out of the report: __@k4b=yellow* no__
--- @l0
# So __@l0b name it__ in the report
doc Scope ;; Fixed
- @l1 __@l1b Polar Inc.__ hosts the booking system ...
- @l2 Our examination __@l2b did not extend__ to the controls of Polar Inc.
text @l2c A dentist can ask for __@l2d* Polar Inc.'s own report__
--- @l3
# Did the dentists __@l3b do their part__?
[left 42]
image left-but-still-has-keys 1:1 w=480
[right]
list plain
- @l4 When somebody leaves, // the dentist has to __@l4b tell Sun Bear Inc.__
- @l6 The draft says that __@l6b=yellow they do__
- @l7 Fixed: "We have // __@l5* not evaluated__ those controls"
```

The next line says that Polar's controls [j1] were effective. [j2] Polar [j2b] hosts the system. [j3] But it didn't want to take part, so [j3b] nobody at your firm tested anything there. [j4] The word for that is [j4b] carved out. [k0] So do you just [k1] cross that line out? [k2] No, because readers [k2b] need to know that Polar's there. [k3] You left it out [k3b] of your work. [k4] You can't leave it out [k4b] of the report. [l0] So you say [l0b] who it is, [l1] [l1b] and what it does. And then you say, [l2] "Our examination [l2b] did not extend to the controls of Polar Inc." [l2c] Now a dentist knows to ask for [l2d] Polar's own report. [l3] It's the same with the dentists, who have [l3b] their own part to do. [l4] When somebody leaves, the dentist has to [l4b] tell Sun Bear. [l6] The draft says that [l6b] they do. But you never looked. So the report says that it's necessary, and [l7] that [l5] you haven't evaluated it.

## Which standards? (rules)

```screen
# The wrong __@m0=yellow set of standards__
table Standards | What they are for
- @m1 __@m1b=yellow Auditing__ standards | __@m1c Financial statements__
- @m2 __@m2b* Attestation__ standards | Other things, like __@m2c a system's controls__
text @m3 Both come from __@m3b the AICPA__
--- @n0
# One line is __@n2 already right__
[left 42]
image blueprint-small-edits 1:1 w=500
[right]
list plain
- @n1 "Controls may fail, and next year // __@n1b may be different__"
- @n3 True, and __@n3b it belongs there__
- @n4 So __@n4b* leave it alone__
```

After that, the draft says that you followed generally accepted [m0] auditing standards. That sounds right. [m1] But [m1b] auditing standards are [m1c] for an audit of financial statements, and there aren't any here. [m2] This is an examination of something else, [m2c] the controls of a system. So it follows [m2b] the attestation standards. [m3] Those are [m3b] from the {AICPA|A I C P A}, too, and that's what the line has to say. [n0] [n1] Then there's a line about the limits of controls. They can fail, and next year [n1b] may be different. What's wrong with that one? Nothing. [n2] [n3] It's true, and [n3b] it belongs there. [n4] So [n4b] leave it alone. Don't change a good line, only because you've got a pen in your hand.

## What went wrong in May (may)

```screen
# Sun Bear Inc. changes its software __@o1 all the time__
[left 42]
image cicd-release-gate 1:1 w=520
[right]
list plain
- @o2 60 changes a month, // or __@o2b 720 in the year__
- @o3 A second programmer __@o3b has to approve__ // every one of them
--- @p0
# You tested __@p0b 40 of the 720__
[left 54]
svg h=450 w=720
<many name="code-xml" count="40" across="8" x="10" y="10" size="62" step="88" green="5" data-at="p1" />
[right]
list plain
- @p1b __@p1c=yellow 5 had no approval__
- @p3 That's __@p3b one in eight__
- @p2a And all five were __@p2* in May__
--- @q0
# Why __@q0b only in May__?
[left 42]
image no-review 1:1 w=500
[right]
list plain
- @q1 The approver __@q1b was away__ all month
- @q2 Somebody had __@q2b=yellow turned that step off__
--- @r0
# So you look at __@r0b all 60 changes__ from May
[left 54]
svg h=450 w=740
<many name="code-xml" count="60" across="10" x="10" y="10" size="52" step="72" green="8" data-at="r2" />
[right]
list plain
- @r1 Approved: __@r1b=yellow none__
- @r2 Broke something: __@r2b 8__
- @r3 Did anything catch it? __@r3b=yellow* No__
--- @s0
# Criterion CC8.1 __@s1=yellow isn't met__
[left 42]
image one-bad-apple 1:1 w=520
[right]
list plain
- @s2 It would matter to a reader, // so it's __@s2b material__
- @s3 It stays in one criterion, // so it __@s3b* isn't pervasive__
```

Now for the hard part, which is what went wrong. Sun Bear changes its software [o1] all the time. [o2] There are 60 changes a month, and that's [o2b] 720 in the year. [o3] Before one goes live, a second programmer [o3b] has to approve it. [p0] You tested [p0b] 40 of them. [p1] [p1b] And [p1c] five had no approval. [p3] That's [p3b] one in eight. [p2a] And all five were [p2] in May. [q0] So you asked what was different [q0b] about May. [q1] The person who approves the changes [q1b] was away for the whole month, [q2] and somebody had [q2b] turned that step off. [r0] Then you went through [r0b] all 60 changes from May. [r1] How many were approved? [r1b] None. [r2] And [r2b] eight of them broke something. One of those sent people the wrong time for their appointment, [r3] and [r3b] nothing else caught it. [s0] So {CC8.1|C C eight point one}, the criterion about changes, [s1] isn't met. [s2] That would matter to a reader, so it's [s2b] material. [s3] But it stays in that one criterion, so it [s3b] isn't pervasive.

## Write down what happened (gate)

```screen
# The draft __@t0=yellow blames the design__
cards h=300
- @t1 ![bike-design] Design ;; Eleven months // __@t1b went well__
- @t2 ![no-review] Operation ;; In May, // __@t2b=yellow nobody did it__
text @t3 And the draft has __@t3b=yellow* no numbers__
--- @u0
# The reason, __@u0b with the facts in it__
doc Basis for Qualified Opinion ;; Fixed
- @u1 Changes have to be approved __@u1b before they are released__.
- @u2 For __@u2b all 60 changes__ released in May, Year 2, there was no approval.
- @u3 The controls __@u3b* were not operating effectively__ ...
- @u4 ... to meet __@u4b criterion CC8.1__.
```

How does the draft explain that? [t0] It says that the controls weren't suitably designed. But was the design bad? [t1] For the other 11 months, people followed it, [t1b] and it worked. [t2] In May, [t2b] nobody did it. So it's about the operation, and not the design. And [t3] the draft has [t3b] no numbers, so a reader can't see how bad it was. [u0] Put [u0b] the facts in. [u1] What should've happened? Somebody approves each change [u1b] before it's released. [u2] What did happen? For [u2b] all 60 changes in May, there was no approval. [u3] So the controls [u3b] weren't operating effectively, [u4] and you name [u4b] the criterion that they didn't meet.

## The fix, and whose story it is (fix)

```screen
# __@v1=yellow "We consider the matter closed"__
[left 42]
image lectern 1:1 w=500
[right]
list plain
- @v2 Who says it's fixed? __@v2b Management__
- @v3 Did you test that? __@v3b=yellow No__
- @v4 So __@v4b* take the line out__
--- @w0
# What if it __@w0b really is fixed__?
timeline 0..14
- @w1 span green 0..12 The year that your opinion is about
- @w2 10.5 ;; May
- @w3 12.7 ^ July ;; A second approver
text @w4 May is __@w4b* still in the year__, so the opinion stays the same
--- @x0
# Management's side goes __@x0b in Section V__
[left 42]
image typewriter 1:1 w=460
[right]
list plain
- @x1 It's at __@x1b the back of the report__
- @x2 Your opinion __@x2b=yellow* doesn't cover it__
```

And then the draft goes on. Management has trained a second approver, and [v1] "we consider the matter closed." [v2] Who says that they trained somebody? [v2b] Management does. [v3] Did you test it? [v3b] No. [v4] So [v4b] take that line out. You don't change it, you delete it. [w0] And what if it [w0b] really is fixed? [w1] Your opinion's about the whole year. [w3] They trained that person in July, after the year was over. [w2] And May [w4] [w4b] is still in it, so your opinion stays the same. [x0] Management can still tell its side of the story. It goes [x0b] in Section {V|five}, [x1] at [x1b] the back of the report, [x2] and the report says that your opinion [x2b] doesn't cover it.

## Two missing words (opinion)

```screen
# The draft gives __@y1=yellow a clean opinion__
doc Opinion ;; Draft
- @y0 In our opinion, in all material respects, ...
- @y1b the controls __@y1c=yellow operated effectively__ ...
text @y1d Right after a paragraph that says __@y1e=yellow* something failed__
--- @y2
# Two words are missing: __@y2b "except for"__
doc Opinion ;; Fixed
- In our opinion, __@y2c* except for the effects of the matter__ ... in the preceding paragraph, ... the controls operated effectively ...
--- @z0
# Is __@z0b qualified__ the right one?
table Opinion | When you use it | Here
- @z1 Adverse | It reaches __@z1b nearly everything__ | __@z1c=yellow One criterion__
- @z2 Disclaimer | You __@z2b couldn't find out__ | __@z2c=yellow You did__
- @z3 Qualified | Material, but __@z3b in one place__ | __@z3c* Yes__
text @z4 The description and the design: __@z4b still clean__
```

After the reason comes the opinion. [y0] The draft says, "In our opinion, in all material respects," and then that [y1b] the controls [y1c] worked. [y1] That's a clean opinion, [y1d] right after a paragraph that says [y1e] something failed. [y2] Two words are missing, and they're [y2b] "except for." [y2c] Except for the effects of the matter in the paragraph before. [z0] But is [z0b] qualified the right one? Check the other two. [z1] Adverse is for a problem that reaches [z1b] nearly everything, and [z1c] this is one criterion. [z2] A disclaimer's for when you [z2b] couldn't find out, and [z2c] you looked at every change in May. [z3] So it's material, [z3b] it's in one place, and [z3c] it's qualified. [z4] And that's for the operation. Your opinions on the description and the design [z4b] are still clean.

## Who may read it, and the date (last)

```screen
# "Anybody __@aa1=yellow may read this report__"
[left 42]
image readers-by-name 1:1 w=500
[right]
list plain
- @aa2 Sun Bear Inc., and __@aa2b dentists who use it__
- @aa3 Dentists who __@aa3b might sign up__
- @aa4 __@aa4b Regulators__, and a few others
- @aa5 For everybody else: __@aa5b* a SOC 3__
--- @bb0
# Which date goes __@bb0b at the bottom__?
timeline 0..23
- @bb1 3 ^ August 3 ;; Tests are done
- @bb2 10 ;; August 10 // Your files // are checked
- @bb3 17 ^ __@bb5* August 17__ ;; Final description, // __@bb3b signed assertion__
- @bb4 20 ;; August 20 // You mail it
text @bb6 No earlier than __@bb6b the last evidence__ that you need
```

There are two lines left. The draft says that [aa1] anybody may read this report. But not everybody knows enough to use it, so it's restricted. [aa2] It's for Sun Bear, [aa2b] and the dentists who use it now. [aa3] It's for the ones who [aa3b] might sign up, too, [aa4] and for [aa4b] regulators, and a few others. [aa5] For everybody else, there's [aa5b] a {SOC 3|sock three}. [pause 0.8] [bb0] And the last line is [bb0b] the date. [bb1] The draft says August 3, because that's when you finished your tests. [bb2] On August 10, somebody finished checking your files. [bb3] On August 17, Sun Bear sent you its final description, [bb3b] and the assertion, which is the statement that its management signs. [bb4] And on August 20, you mail the report. So which is it? Your opinion's about that description. [bb6] You don't have [bb6b] all of your evidence until you have that, [bb5] so it's August 17.

## The finished report (done)

```screen
# The finished report, __@cc0 line by line__
table Line | Draft | Fixed
- @cc1 The period | As of June 30 | __@cc1b The whole year__
- @cc2 Polar Inc. | Effective | __@cc2b Not examined__
- @cc3 Standards | Auditing | __@cc3b Attestation__
- @cc4 May | Bad design | __@cc4b Operation, 60 of 60__
--- @cc5a
# The other four lines
table Line | Draft | Fixed
- @cc5 The fix | Closed | __@cc5b Deleted__
- @cc6 Opinion | Clean | __@cc6b "Except for"__
- @cc7 Readers | Anybody | __@cc7b Restricted__
- @cc8 Date | August 3 | __@cc8b* August 17__
--- @dd0
# __@dd0b=yellow Two places__ where people slip
[left 42]
image careless 1:1 w=500
[right]
list numbers
- @dd1 They cross Polar Inc. // __@dd1b=yellow out of the report__
- @dd2 They let __@dd2b=yellow a fix in July__ // change an opinion about May
```

So here's the finished report, [cc0] line by line. [cc1] The period is [cc1b] the whole year, because that's what you tested. [cc2] Polar's in it, [cc2b] and it says that you didn't examine it. [cc3] The standards are [cc3b] the attestation standards. [cc4] The problem in May is about [cc4b] operation, and it has its numbers, all 60. [cc5a] [cc5] The line about the fix [cc5b] is gone. [cc6] The opinion says [cc6b] "except for." [cc7] The readers [cc7b] are restricted. [cc8] And the date is [cc8b] August 17, when the last of your evidence came in. [dd0] There are [dd0b] two places where people slip. [dd1] They cross Polar [dd1b] out of the report, when they only left it out of the work. [dd2] And they let [dd2b] a fix in July change an opinion about May.

## How to check any draft (recap)

```screen
# How do you check __@r0 any draft__?
recap
- @r1 :folder-open: Your files | Open them __@r1b* before the draft__
- @r2 :search: "We tested" | __@r2b* Find the work__
- @r3 :triangle-alert: A problem | Description, design, or operation? __@r3b* With numbers__
- @r4 :message-square: Management's answer | __@r4b* In Section V__
- @r5 :calendar: The date | __@r5b* The last evidence__
```

So here's how to check [r0] any draft. [r1] Open your own files [r1b] before you read it. [r2] When it says that you tested something, [r2b] find the work. [r3] When something went wrong, ask if it's the description, the design, or the operation, [r3b] and give the numbers. [r4] Keep management's answers [r4b] in a section of their own. [r5] And for the date, look for [r5b] the last piece of evidence.

## The end of the series (outro)

[links] And that's the last video in the ISC series. We started with one journal entry that somebody changed over a weekend, and we've ended with a report that tells other people whether they can trust a whole system. [date] If there's a topic that you're still not sure about, go back to its video, and then do its questions. Good luck on the exam.
