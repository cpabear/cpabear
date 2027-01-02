---
number: 12.7
title: Which opinion // on a SOC 2 report?
subtitle: Three questions, and an answer to each one
bear: jumping-for-joy
spoken: shine
links: Reporting on SOC Engagements: the chapter, its practice questions, and a simulation
---

## Did they pass? (hook)

```screen
# The __@a1 opinion__ in a SOC 2 report
[left 40]
image signs-report 1:1 w=480
[right]
list plain
- @a2 What the auditor thinks // of __@a2b the company's controls__
- @a3 No big problem: // __@a3b* a clean opinion__
- @a4 Or __@a4b=yellow something else__
--- @m0
# "Did __@m0b Kodiak Corp.__ __@m2b pass__?"
[left 56]
doc New message ;; From __@m0c an insurance company__
- @m1 We send Kodiak Corp. all our claims.
- @m2 Did they pass their SOC 2?
- @m3 __@m3b=yellow Yes or no__ is fine.
[right]
image insurance 1:1 w=400
--- @o0
# It isn't __@o0b=yellow one question__
table Your report on Kodiak Corp. | The opinion
- @o1 The description of its system | __@o1b Clean__
- @o2 The design of its controls | __@o2b Clean__
- @o3 How they operated | __@o3h=yellow* Qualified__
text @o4 One report, and __@o4b* three opinions__
```

When an auditor finishes a {SOC 2|sock two} report, the page that everybody turns to is [a1] the opinion. [a2] It says what the auditor thinks of [a2b] the company's controls. [a3] If there's no big problem, it's [a3b] a clean opinion. [a4] This video's about [a4b] what else it can be, and why. [pause 0.8] [m0] You've just finished a new {SOC 2|sock two} report on [m0b] Kodiak, which handles claims for insurance companies. And [m0c] one of them writes to you. [m1] "We send Kodiak all of our claims. [m2] Did they [m2b] pass? [m3] [m3b] Yes or no is fine." So, yes or no? [pause 1] [o0] You can't answer that, because it isn't [o0b] one question. [o1] On the description, your opinion's [o1b] clean. [o2] On the design, it's [o2b] clean. [o3] And on how the controls operated, [o3h] it's qualified. [o4] One report, and [o4b] three opinions. [title] In this video, we'll send Kodiak through the same three gates five times, with something different wrong each time, and see which opinion changes. [pause 0.8] First come [gates] the three gates. Then there's [one] a break-in that nobody mentions, and [point] a paragraph that can't fix it. There's [two] a control that can't work, [three] a control that people skip, and [clean] one that turns out fine. [try] The last two are much worse. Then we'll see [far] how to choose the word, and [words] how to write it.

## The three gates (gates)

```screen
# A SOC 2 Type 2 report has __@g0 three gates__
cards h=300
- @g1 ![owner-writes-the-story] __@g1a Description__ ;; Is it right, // and __@g1b complete__?
- @g2 ![bike-design] __@g2a Design__ ;; __@g2b Would__ it work?
- @g3 ![samples-through-the-year] __@g3a Operation__ ;; __@g3b Did__ it work?
--- @t0
# The criteria are __@t0b what you measure against__
table Report | It covers | It asks about
- @t1 Type 2 | A whole period | All __@t1b three gates__
- @t2 Type 1 | __@t2b One day__ | __@t2c=yellow Only the first two__
--- @ex
# What __@ex0 closes a gate__?
[left 42]
image three-gates 4:3 w=620
[right]
list plain
- @ex1 One exception? __@ex1b=yellow Not by itself__
- @ex2 A criterion that __@ex2b* isn't met__
- @ex3 If it's still met, the exception // __@ex3b goes in the results__
- @ex4 And the opinion stays clean, // or __@ex4b* unmodified__
```

A {SOC 2|sock two} Type 2 report has [g0] three gates, and you give an opinion at each one. [g1] The first is [g1a] the description, where Kodiak says what its system is. Is it right, and is it [g1b] complete? [g2] The second is [g2a] the design of the controls. If people did them, [g2b] would they work? [g3] And the third is [g3a] operation. [g3b] Did they work, all through the period? [t0] To answer that, you need something to measure against. Those are [t0b] the criteria, a standard list of things that the controls have to achieve. [t1] A Type 2 report covers a whole period, so it has [t1b] all three gates. [t2] A Type 1 is about [t2b] one day, so [t2c] the third gate isn't there. [ex] Now, what [ex0] closes a gate? An exception is one time that a control didn't work. [ex1] And one of those doesn't close a gate [ex1b] by itself. [ex2] What closes it is a criterion [ex2b] that isn't met. [ex3] If it's still met, you put the exception [ex3b] in the results, [ex4] and your opinion stays clean. The technical word for clean is [ex4b] unmodified.

## The night in April (one)

```screen
# 1. A break-in that __@a01=yellow nobody mentions__
[left 42]
image one-key-many-doors 4:3 w=600
[right]
list plain
- @a0 With __@a0b a stolen password__, // somebody reads __@a0c 300 claims__
- @a0d The alarm goes off, // and Kodiak Corp. __@a0e shuts them out__
- @a00 In the description: __@a00b=yellow* not a word__
--- @a0g
# Only __@aq0 the description__ changes
cards h=300
- @a1 ![owner-writes-the-story] Description ;; @aq! __@aq1=yellow* Qualified__
- @a2 ![bike-design] Design ;; @a2b! __@a2c Unmodified__
- @a3 ![samples-through-the-year] Operation ;; @a3b! __@a3c Unmodified__
text @a4 It has to __@a4b disclose a serious incident__, and management won't add it
```

So here's Kodiak, the first time. [a0] One night in April, somebody signs in with [a0b] a stolen password, and reads [a0c] 300 claims. [a0d] The alarm goes off, and Kodiak [a0e] shuts them out. It's a serious incident, [a01] [a00] and in the description, there [a00b] isn't a word about it. [a0g] Take it through the gates. [a1] The description [a4] has to [a4b] disclose something like that. It doesn't, and management won't add it. So that gate says no. [a2] Were the controls designed well? You've looked, [a2b] [a2c] and yes. [a3] Did they work? You've tested them, [a3b] [a3c] and the criteria were met. So you modify [aq0] the opinion on the description. The rest of the description is fine, [aq] [aq1] so it's qualified, and the other two stay clean.

## A paragraph can't fill a hole (point)

```screen
# Could you __@p0=yellow just add a paragraph__?
[left 40]
image megaphone 1:1 w=440
[right]
list plain
- @p1 An __@p1b* emphasis-of-matter__ paragraph
- @p2 It points at something that // the description __@p2b already says__
- @p3 And the opinion __@p3b stays clean__
--- @q0
# It can point, but it __@q0b=yellow can't fill a hole__
table The break-in is | What you do
- @q1 In the description, // and told correctly | Your choice: __@q1b point to it__ // __@q1c Clean opinion__
- @q2 Not in the description | __@q2b=yellow* Modify the opinion__
```

Couldn't you leave the opinion clean, and [p0] just add a paragraph about the break-in? There is a paragraph for pointing things out. [p1] It's called [p1b] an emphasis-of-matter paragraph. [p2] But it can only point at something that the description [p2b] already says, [p3] and it [p3b] doesn't change your opinion. [q0] [q1] So say that Kodiak had written about the break-in, and told it correctly. If you think that it's important enough, you can [q1b] point your readers to it, and the opinion [q1c] is clean. [q2] But here, it isn't in the description at all. There's nothing to point to, and you [q0b] can't fill the hole for them. So you have to [q2b] modify the opinion.

## Four times a year, right on time (two)

```screen
# 2. Done __@b0a every quarter__, right on time
text Old logins come off once a quarter
timeline 0..3
- @b01 0.4 ;; Somebody quits // in January
- @b02 span gray 0.4..3 They can still sign in
- @b03 3 ^ March 31 ;; The login comes off
--- @b1
# A control that __@b2a=yellow can't do the job__
cards h=300
- @b1a ![owner-writes-the-story] Description ;; @b1b! __@b1c Unmodified__
- @b2 ![bike-design] Design ;; @b2b! __@b2c=yellow* Criterion not met__
- @bq ![samples-through-the-year] Operation ;; @bq2! They never // __@bq3 missed a quarter__
text @bq4 Did the control operate effectively? __@b3=yellow No__
--- @b4
# The third opinion asks: __@b5 did it do the job__?
[left 40]
image left-but-still-has-keys 1:1 w=480
[right]
list plain
- @b6 If it can't do it by design, // it __@b6b=yellow didn't do it in practice__
--- @b7
# A design problem changes __@b7b two opinions__
cards h=300
- ![owner-writes-the-story] Description ;; Unmodified
- @bz ![bike-design] Design ;; @bz! __@bz1=yellow* Qualified__
- @bz2 ![samples-through-the-year] Operation ;; @bz2! __@bz3=yellow* Qualified__
text @b8 In a Type 1 report, it changes __@b8b only one__
```

Second Kodiak. When people leave, their logins come off [b0a] once a quarter. And that gets done, every quarter, right on time. [b01] But somebody who quits in January [b02] can still sign in [b03] until the end of March. [b1] [b1a] The description says all of that, truthfully. So the first gate's [b1b] [b1c] fine. [b2] The design isn't. Even when it's done perfectly, [b2a] it doesn't take people's access away in time, [b2b] so the criterion [b2c] isn't met. [bq] Now, what about the third gate? [bq2] They [bq3] never missed a quarter. [bq4] So did the control operate effectively? [pause 2] [b3] No. This is the one that people get wrong. [b4] The third opinion asks whether the controls [b5] did the job, [b6] and a control that can't do it by design [b6b] didn't do it in practice, either. [b7] So a design problem [b7b] changes two opinions. [bz] [bz1] And it's only one criterion, [bz2] [bz3] so both are qualified. [pause 0.8] [b8] In a Type 1 report, there's no third opinion, so the same problem would [b8b] only change one.

## Nobody signed (three)

```screen
# 3. A good control that __@c01=yellow people skipped__
[left 46]
svg h=540 w=640
<many name="user-plus" count="25" across="5" x="20" y="10" size="72" step="106" green="6" data-at="c00" />
[right]
list plain
- @c0 For every new login, // __@c0b a manager has to approve__
- @c00 For __@c00b=yellow 6 of the 25__, nobody did
- @c02 And __@c02b=yellow nothing else__ caught it
- @c03 So the criterion __@c03b=yellow isn't met__
--- @c1
# Only __@c4 the operation__ changes
cards h=300
- @c1a ![owner-writes-the-story] Description ;; @c1b! __@c1c Unmodified__
- @c2 ![bike-design] Design ;; @c2b! __@c2c Unmodified__
- @c3 ![samples-through-the-year] Operation ;; @c3b! __@c3c=yellow* Qualified__
text @c5 The design is good. People __@c6=yellow didn't do it__
```

Third Kodiak. [c0] Before anybody gets a login, [c0b] their manager has to approve it. That's a good control. [c00] But in your sample, for [c00b] six out of 25, [c01] nobody did. [c02] And [c02b] nothing else caught it, [c03] so the criterion [c03b] isn't met. [c1] [c1a] The description is right, [c1b] so that opinion is [c1c] unmodified. [c2] The design is right, too. If people did this, it would work. [c2b] So that one's [c2c] unmodified. [c3] [c5] But people [c6] didn't do it. So here, you modify [c4] the third opinion, and only that one. [c3b] It's [c3c] qualified. And this is the Kodiak from the email.

## The same six, and a clean opinion (clean)

```screen
# The same six, but __@k0 something else worked__
[left 40]
image compensating-control-bridge 1:1 w=500
[right]
list plain
- @k1 The manager __@k1b=yellow didn't approve__ six logins
- @k2 But human resources also has to // __@k2b confirm the person__
- @k3 It had confirmed __@k3b all six__
- @k4 So the criterion __@k4b* is met__
--- @k5
# A __@k5b clean opinion__, with six exceptions
table Your report | What it says
- @k6 The three opinions | __@k6b* All unmodified__
- @k7 The results | __@k7b Exception noted__: 6 of 25
text @k8 So clean __@k8b=yellow doesn't mean perfect__
```

Now change one thing. [k1] It's the same six logins, and the manager [k1b] didn't approve them. [k2] But at this Kodiak, the system doesn't make a login until human resources [k2b] confirms who the person is, and what job they have. You tested that control, too, and it worked all through the period. [k3] Human resources had confirmed [k3b] all six. [k0] So something else did the job, [k4] and the criterion [k4b] is met. [k5] That gives you [k5b] a clean opinion. [k6] In fact, [k6b] all three are unmodified. [k7] And the six logins? They still go in the results, [k7b] as an exception, because every one of them does. [k8] So a clean opinion [k8b] doesn't mean a perfect company.

## Two that are worse (try)

```screen
# 4. After February, __@d1b=yellow nobody does the controls__
[left 40]
image leaving 1:1 w=480
[right]
list plain
- @d1c Not for __@d1d access__
- @d1e Not for __@d1f changes__
- @d1g Not for __@d1h monitoring__
text @d2 You tested it all. __@d2b You have the evidence__
--- @d3
# 5. In week two, Kodiak Corp. __@d3b=yellow locks you out__
[left 40]
image scope-limitation-locked-door 1:1 w=640
[right]
list plain
- @d4 No __@d4b=yellow records__
- @d5 No __@d5b=yellow staff__ to talk to
- @d6 No __@d6b=yellow reason__
--- @e0
# 4. You know, and it's __@e2 bad nearly everywhere__
cards h=300
- @x1 ![owner-writes-the-story] Description ;; @x1b! __@x1c Unmodified__
- @x2 ![bike-design] Design ;; @x2b! __@x2c Unmodified__
- @x3 ![samples-through-the-year] Operation ;; @e1! __@e1b=yellow* Adverse__
text @x4 The description even __@x4b mentions the layoff__
--- @e3
# 5. You __@e5=yellow couldn't find out__
cards h=300
- @e4 ![owner-writes-the-story] Description ;; @e3a! __@e3b=yellow* Disclaimer__
- @e4 ![bike-design] Design ;; @e3a! __@e3b=yellow* Disclaimer__
- @e4 ![samples-through-the-year] Operation ;; @e3a! __@e3b=yellow* Disclaimer__
text @e6 So you __@e6b* don't give an opinion__
```

The last two are worse. Fourth Kodiak: there's a layoff in February, and after that, [d1b] nobody does the controls. [d1c] Not for [d1d] access, [d1e] not for [d1f] changes, [d1g] and not for [d1h] monitoring. [d2] You've tested all of it, [d2b] and it's in your files. [d3] And the fifth: in week two, Kodiak [d3b] locks you out. [d4] You can't see [d4b] the records, [d5] you can't talk to [d5b] the staff, [d6] and [d6b] nobody will tell you why. So what's the opinion for each one? [pause 1.5] [e0] [e1] The fourth is [e1b] adverse. You know what happened, and it's [e2] bad nearly everywhere. [x1] The description's [x1b] [x1c] still true, [x4] and it even tells readers [x4b] about the layoff. [x2] The design's [x2b] [x2c] still good. [x3] So it's adverse on operation. [e3] The fifth is [e3a] [e3b] a disclaimer. [e4] You don't know if it's bad. You [e5] couldn't find out. [e6] So you say that [e6b] you aren't giving an opinion.

## How far does it reach? (far)

```screen
# __@f0 Two questions__ give you the word
table  | It stays in one place | It reaches nearly everything
- @f1 You have the evidence, // and __@f1b it's wrong__ | @f2 __@f2b* Qualified__ | @f3 __@f3b=yellow* Adverse__
- @f4 You __@f4b couldn't get__ // the evidence | @f5 __@f5b* Qualified__ | @f6 __@f6b=yellow* Disclaimer__
text @f9 Nearly everything: __@f9b* pervasive__
text @f7m All of it is for things that are __@f7n* material__
--- @f7
# What does a disclaimer __@f7t leave out__?
[left 40]
image wrong-or-unknown 1:1 w=480
[right]
list plain
- @f7a The tests that you did: __@f7b=yellow out__
- @f8 A problem that you found: __@f8b* it stays in__
text @h1 Material: it could __@h1b change a reader's decision__
--- @h0
# Lost records, __@h0b in one small office__
[left 40]
image lost-records 1:1 w=480
[right]
list plain
- @h2 The visitor records are gone: // you __@h2b=yellow can't test that control__
- @h3 You have the evidence // __@h3b for everything else__
- @h4 So it's __@h4b* qualified__
```

So once a gate says no, there are [f0] two questions. What do you have, and how far does it go? [f1] If you have the evidence, and it shows that [f1b] something's wrong, [f2] and it stays in one place, such as one criterion, [f2b] that's qualified. [f3] If it reaches nearly everything, [f3b] that's adverse. [f9] The word for that is [f9b] pervasive. [f4] If you [f4b] couldn't get the evidence, [f5] and it's only for one small part, [f5b] that's qualified, too. [f6] And if it could reach nearly everything, [f6b] you disclaim. [f7m] All of this is for things that are [f7n] material. [f7] And in [f7t] a disclaimer, [f7a] you [f7b] don't list the tests that you did do, because they could draw attention away from the disclaimer. [f8] But if you'd already found a problem, [f8b] you still have to say so. [pause 0.8] [h1] Material means that it [h1b] could change what a reader decides. [h0] And here's a problem that stays [h0b] in one place. [h2] Kodiak has lost the visitor records for one small office, so you [h2b] can't test that control. [h3] But you got the evidence [h3b] for everything else. [h4] So that's [h4b] qualified. It isn't a disclaimer.

## How the report says it (words)

```screen
# __@w1t The reason__ comes first, and __@w3t then the opinion__
doc Your report on Kodiak Corp.
- @w1 **Basis for Qualified Opinion**
- @w1b For __@w2 6 of the 25 new logins sampled__, there was no approval ... controls were not operating effectively ... to meet criterion CC6.2.
- @w3 **Opinion**
- @w3b In our opinion, __@w4* except for the effects of the matter__ giving rise to the modification described in the preceding paragraph ...
--- @w5
# It's about __@w6 the controls themselves__
[left 40]
image management-signs-assertion 1:1 w=480
[right]
list plain
- @w7 Management's statement: // __@w7b the assertion__
- @w8 They may __@w8b change it__, // and admit the problem
- @w9 Your opinion __@w9b* is still qualified__
--- @v0
# The __@v0b other two__ say something else
table Opinion | In plain words
- @v1 Qualified | __@v1b "Except for"__ this
- @v2 Adverse | It __@v2b=yellow did not operate effectively__
- @v3 Disclaimer | __@v3b=yellow "We do not express an opinion"__
```

Let's go back to the third Kodiak, and write it down. There's a paragraph before the opinion that gives [w1t] [w1] the reason. If there's more than one reason, they all go in. [w1b] It has the facts, with the numbers: [w2] six of the 25 new logins. [w3] [w3t] Then comes the opinion, [w3b] and it says [w4] "except for." Except for the effects of that matter, the controls operated effectively. [w5] And look at what your opinion's about. It's about [w6] the controls themselves. [w7] Kodiak's management signs a statement about them, too, called [w7b] the assertion. [w8] They may [w8b] rewrite it, and admit the problem. But that doesn't fix the controls, [w9] so your opinion [w9b] is still qualified. [v0] The [v0b] other two don't say [v1] [v1b] "except for." [v2] An adverse opinion says that the controls [v2b] did not operate effectively. [v3] And a disclaimer says, [v3b] "We do not express an opinion."

## Five times through the gates (recap)

```screen
# __@r0 Which opinion__ changes?
table What went wrong | Description | Design | Operation
- @r1 1. A break-in left out | __@r1b=yellow* Qualified__ | - | -
- @r2 2. Logins off once a quarter | - | __@r2b=yellow* Qualified__ | __@r2c=yellow* Qualified__
- @r3 3. Approvals skipped | - | - | __@r3b=yellow* Qualified__
- @r4 4. Nobody does any of it | - | - | __@r4b=yellow* Adverse__
- @r5 5. Locked out | __@r5b=yellow* Disclaimer__ | __@r5b=yellow* Disclaimer__ | __@r5b=yellow* Disclaimer__
text @r6 "Did they pass?" __@r7* Which part?__
```

So here are all five of them. [r0] [r1] Something's missing from the description, and it changes [r1b] the first opinion. [r2] A bad design changes [r2b] the second one, [r2c] and the third. [r3] Good controls that people skip change [r3b] only the third. [r4] If they skip nearly all of them, [r4b] it's adverse. [r5] And if you can't find out, [r5b] you disclaim. [r6] So when somebody asks you whether they passed, ask them, [r7] "Which part?"

## Where to go next (outro)

[links] So if somebody asks you for a yes or a no, give them three answers. [next] In the next video, we'll open two whole reports side by side, a {SOC 1|sock one} and a {SOC 2|sock two}, and read them from front to back.
