---
number: 12.8
title: Read the whole report: // SOC 1 beside SOC 2
subtitle: Five sections, and where to look for what
bear: graduate
spoken: shine
links: Reporting on SOC Engagements: the chapter, its practice questions, and a simulation
---

## Two envelopes (hook)

```screen
# Another company __@a1 does part of your work__
[left 42]
image many-clients-one-provider 1:1 w=520
[right]
list plain
- @a2 You __@a2b=yellow can't see__ its controls
- @a3 So you ask for __@a3b a SOC report__, // where an auditor looked at them
- @a4 Two kinds: __@a4b* SOC 1 and SOC 2__
--- @b0
# You work __@b0b at the insurance company__ now
[left 42]
image insurance 1:1 w=480
[right]
list plain
- @b0c Kodiak Corp. __@b0d handles your claims__
- @b0e This morning, it sent you __@b0f two reports__
--- @c1
# __@b1 Two reports__ from Kodiak Corp.
[left 50]
doc SOC 1 ;; Type 2 report
- __@k1 Kodiak Corp.__
- __@k2 Claims processing system__
- __@k3 January 1 to June 30__
[right]
doc @c2 SOC 2 ;; Type 2 report
- __@k1 Kodiak Corp.__
- __@k2 Claims processing system__
- __@k3 January 1 to June 30__
[full]
text @k5 Each one is about __@k5b 80 pages__, and only __@dd* one digit is different__
```

When another company [a1] does part of your work, [a2] you [a2b] can't see its controls. [a3] So you ask for [a3b] a SOC report, where an auditor has looked at them for you. [a4] There are two kinds that people mix up, [a4b] {SOC 1|sock one} and {SOC 2|sock two}, and this video's about how to read both. [pause 0.8] [b0] Do you remember the insurance company that asked you if Kodiak passed? Change chairs, because now [b0b] you work there. [b0c] Kodiak [b0d] handles your claims, and [b0e] this morning, it sent you [b0f] two reports. [c1] [b1] Here's one, [c2] and here's the other. It's [k1] the same company, [k2] the same system, [k3] the same six months, and the same auditor. [k5] Each one's about [k5b] 80 pages long, and on the cover, [dd] one digit is different. Do you have to read them both? [title] In this video, we'll open them side by side, and turn the pages together, so you know where to look, and what each one can't tell you. [pause 0.8] We start with [five] what's the same. Then it's [scope] the page before the opinion, [gap] the months that nobody tested, [opinion] the two opinions, and [readers] who each one is for. After that, we turn to [describe] the description, [tests] the tests, and [other] management's own words. Then there's [type] an old report in the folder, and [try] four questions from your boss.

## The same five sections (five)

```screen
# Both reports have __@s0 five sections__
[left 40]
image report-anatomy 1:1 w=500
[right]
list plain
- @s1 Section I: // __@s1b the auditor's report__, with the opinion
- @s2 Section II: // __@s2b management's assertion__
--- @s2c
# __@sm Management says it first__
[left 40]
image management-signs-assertion 1:1 w=500
[right]
list ticks
- @s2d The description __@s2e is right__
- @s2f The controls were __@s2g designed well__
- @s2h And they __@s2i worked__
text @sm1 Then the auditor __@sm2* gives an opinion on it__
--- @s3
# What is in each section?
table Section | What is in it | Who wrote it
- I | The auditor's report | The auditor
- II | The assertion | Management
- @s3 III | __@s3b The description__ of the system | __@s3c Management__
- @s4 IV | Controls, __@s4b tests, and results__ | Both of them
- @s5 V | Anything else, __@s5b if they want to__ | Management
text @hb The numbers are __@hb1 only a habit__
```

Start with what's the same. Both of them have [s0] five sections. [s1] First, [s1b] the auditor's own report, with the opinion in it. [s2] Then a page that management signs, called [s2b] its assertion. [s2c] It says that [s2d] the description [s2e] is right, and that [s2f] the controls were [s2g] designed well, [s2h] and [s2i] worked. [sm] Management says it first, [sm1] and then the auditor [sm2] gives an opinion on the same points. [s3] Then [s3b] a long description of the system, and that's [s3c] management's, too. [s4] Then the controls, with [s4b] what the auditor did to test them, and what came out. [s5] And at the end, anything else that [s5b] management wants to say. That one's optional. [hb] The numbers are [hb1] only a habit, but nearly everybody uses them. Now let's open the first one.

## Section I, before the opinion (scope)

```screen
# Read __@p0 the page before__ the opinion
[left 40]
image user-auditor-reads-report 1:1 w=480
[right]
list plain
- @p0b It says what the opinion // __@p0c=yellow doesn't cover__
- @p0d It's __@p0e nearly the same__ in both reports
--- @p1
# What does the opinion __@p2g=yellow leave out__?
table Section I, in both reports | 
- @p1 The period | __@p1b January 1 to June 30__
- @p1h July | __@p1i=yellow You don't know__
- @p2 The company that hosts the system | __@p2h=yellow Not examined__
- @p3 What customers have to do | __@p3h=yellow Not checked__
- @p4 Next spring | __@p4b=yellow No promise__
```

People turn to the opinion right away. Read [p0] the page before it first, because it tells you [p0b] what the opinion [p0c] doesn't cover. [p0d] This part's [p0e] nearly the same in both. [p1] The period is [p1b] January to June. [p1h] So for July, [p1i] you don't know anything yet. [p2] Another company hosts Kodiak's system, and it's [p2g] carved out. [p2h] Nobody examined it, so you'd need a report on that one, too. [p3] Kodiak counts on its customers to do some things. That's you. [p3h] And the auditor didn't check if you do them. [p4] And it says that controls can fail, and that last spring [p4b] doesn't tell you about next spring.

## Six months that nobody tested (gap)

```screen
# __@g0=yellow Half of your year__ isn't in the reports
timeline 0..12
- @g1 span green 0..6 Both reports
- @g2 span gray 6..12 Nobody tested this
- @g1 6 ^ June 30
- @g0a 12 ^ December 31 ;; Your year ends
--- @g3
# A letter to __@g3b cross the gap__
[left 42]
image soc-report-gap-bridge 1:1 w=520
[right]
list plain
- @g4 Ask for __@g4b* a bridge letter__
- @g5 Did anything important // __@g5b change after June 30__?
- @g6 No auditor tested it: // __@g6b=yellow only management's word__
- @g7 So also ask for __@g7b* the next report__
```

Let's stay with the period for a minute. [g0a] Your company's year ends on December 31. [g1] The reports stop in June, [g2] so [g0] half of your year isn't in them. [g3] What can you use to [g3b] cross that gap? [g4] You can ask Kodiak for [g4b] a bridge letter. [g5] In it, management says whether anything important [g5b] has changed since the end of June. [g6] But no auditor tested what's in that letter. It's [g6b] only management's word, so it's weaker than a report. [g7] For six whole months, you'd want [g7b] the next report, too.

## Two opinions (opinion)

```screen
# The opinion __@q0 in the SOC 1__
[left 60]
doc Section I ;; Opinion
- In our opinion, in all material respects, ...
- @q1 the description __@q1b* fairly presents__ the system ...
- @q2 the controls operated effectively ... // __@q2b* the control objectives__ ... were achieved.
[right]
image report 1:1 w=340
text @q2c One objective: // __@q2d payments are authorized__
--- @q3
# The opinion __@q3a in the SOC 2__
doc Section I ;; Opinion
- In our opinion, __@q5b=yellow except for__ the effects of the matter ...
- @q3c the description is presented in accordance with __@q3b the description criteria__ ...
- @q4 the controls operated effectively ... based on the applicable __@q4b trust services criteria__.
text @q4c __@q4d The same criteria__ for every company
--- @q6
# Two words: __@q5c=yellow "except for"__
[left 40]
image broken-pattern 1:1 w=500
[right]
list plain
- @q6b The SOC 2 opinion is __@q6c=yellow* qualified__
- @q7 Something is wrong, // but only __@q7b in one place__
- @q8 We'll __@q8b find out why__
```

And here are the two opinions. In [q0] the {SOC 1|sock one}, [q1] the description [q1b] "fairly presents" the system, [q2] and the controls achieve [q2b] the control objectives. Those are goals that Kodiak writes for itself. [q2c] One of them is that claim payments [q2d] are authorized. [q3] In [q3a] the {SOC 2|sock two}, [q3c] the description follows [q3b] the description criteria, [q4] and the controls are measured against [q4b] the trust services criteria. Kodiak didn't write those. [q4c] They're [q4d] the same for every company. And did you see the two words [q5b] near the start? [q6] [q5c] "Except for." [q6b] That one's [q6c] qualified. [q7] It means that something's wrong, but only [q7b] in one place. [q8] Keep a finger on it, because we'll [q8b] find out why.

## Who is each one for? (readers)

```screen
# __@u0 Who__ may read each one?
[left 42]
image two-reports-two-readers 1:1 w=520
[right]
list plain
- @u1 SOC 1: Kodiak Corp., its customers, // and __@u1b* their auditors__
- @u2 SOC 2: __@u2b* more people__, who know // enough to follow it
--- @u3
# Which one goes __@u3b to whom__?
table At your company | The report | Why
- @u4 Your financial statement auditor | __@u4b SOC 1__ | __@u4c Claims are in your books__
- @u5 Your security team | __@u5b SOC 2__ | __@u5c It covers access__
- @u6 Your website | __@u6b=yellow Neither__ | __@u6c They're restricted__
text @u7 For everybody: __@u7b* a SOC 3__, with no tests and no results in it
```

So [u0] who may read them? [u1] The {SOC 1|sock one} is for Kodiak, its customers, and [u1b] their auditors. [u2] The {SOC 2|sock two} lets in [u2b] more people who know enough to follow it, like a regulator, or somebody who might sign up. [u3] So at your company, [u3b] who gets which one? [u4] Your financial statement auditor will ask for [u4b] the {SOC 1|sock one}, because [u4c] your claims are in your books. [u5] And [u5b] the {SOC 2|sock two} goes to your security team, because it's about things like [u5c] who can get in. [u6] And what goes on your website? [u6b] Neither one. [u6c] Their use is restricted. [u7] If you want something that anybody can read, ask if there's [u7b] a {SOC 3|sock three}. It's much shorter. It has an opinion, but the tests and the results aren't in it.

## Section III, the description (describe)

```screen
# Section III: __@d0 the description__
[left 50]
doc @d1 SOC 1 ;; Description of the system
- @d1b How a claim __@d1c comes in__
- @d1d How it's __@d1e paid__
- @d1f How it's __@d1g recorded__
[right]
doc @d2 SOC 2 ;; Description of the system
- @d2b What Kodiak Corp. __@d2c promises__
- @d2d What the system is __@d2e made of__
- @d2f Serious __@d2g incidents__
--- @d3a
# Look for the part __@d3b that is about you__
[left 40]
image your-half-of-the-lock 1:1 w=500
[right]
list plain
- @d3 SOC 1: __@d3c compare claims paid__ // with your own records
- @d4 SOC 2: __@d4c tell them right away__ // when somebody leaves
- @ue "User entities" __@ue2* means you__
- @un Long name: __@un2 complementary // user entity controls__
text @ud If you don't, __@ud2=yellow a clean opinion doesn't help__
```

Now turn to Section {III|three}, [d0] the description. [d1] In the {SOC 1|sock one}, it's about how a claim [d1b] [d1c] gets in, [d1d] [d1e] gets paid, and [d1f] [d1g] gets into the records. [d2] In the {SOC 2|sock two}, it's about what Kodiak [d2b] [d2c] promises, what the system's [d2d] [d2e] made of, [d2f] and any [d2g] serious incidents. You'd like to know about those. [d3a] But whichever one you have, look for [d3b] the part that's about you. [d3] "User entities should [d3c] compare claims paid with their own records every month." [d4] "User entities should [d4c] tell Kodiak right away when somebody with a login leaves." [ue] And "user entities" [ue2] means you. They're different in the two reports, because the goals are different. [un] The long name for them is [un2] complementary user entity controls. [ud] And if you don't do your part, [ud2] a clean opinion doesn't help you.

## Section IV, the tests (tests)

```screen
# Section IV: __@t00 the tests, and the results__
[left 42]
image statement-detective 1:1 w=500
[right]
list plain
- @t01 __@t02 Most of the pages__ are here
- @t03 And the reason for __@t04=yellow "except for"__
--- @t0
# Section IV of the SOC 2: __@t1 who gets a login__
table Criterion CC6.2 | The result
- @t1b A manager __@t1c approves__ // every new login | @t2 __@t2b=yellow* Exception noted__: // 6 of 25 not approved
--- @t3
# Section IV of the SOC 1: __@t3c are payments authorized__?
table Claim payments are authorized | The result
- @t3b A manager approves // every new login | @t4 Exception noted: // __@t4b=yellow 6 of 25__ not approved
- @t5 __@t5b A second person__ approves // every payment | @t5c! __@t5d* No exceptions noted__
text @t4c But the SOC 1 opinion __@t4d is clean__. Why? __@t4e The goal is different__
--- @t6
# It counts in __@t6f only one report__
table  | SOC 1 | SOC 2
- @t6a Another control did it? | Yes | __@t6b=yellow* No__
- @t6c The opinion | __@t6e* Clean__ | __@t6d=yellow* Qualified__
text @t7 Read Section IV, __@t7b even when the opinion is clean__
--- @x0
# What does an exception __@x0b mean for you__?
[left 42]
image review-talk 1:1 w=520
[right]
list numbers
- @x1 __@x1b How many__, and when?
- @x2 Did __@x2b something else__ catch it?
- @x3 Could it __@x3b touch your claims__?
text @x4 Ask Kodiak Corp. __@x4b who the six people are__, // and __@x5* what they can open__
```

And [t00] Section {IV|four} is where [t01] [t02] most of the pages are. [t03] Remember [t04] "except for"? Here's why. [t0] In the {SOC 2|sock two}, look under {CC6.2|C C six point two}, about [t1] who gets a login. [t1b] A manager has to [t1c] approve every new one. [t2] For six of the 25 that the auditor tested, [t2b] nobody did. [t3] Now look in the {SOC 1|sock one}. [t3b] It's the same control, [t4] and it's [t4b] the same six. [t4c] But that opinion [t4d] was clean. How can it be? [pause 1.5] [t4e] The goal's different. Here, the goal is that [t3c] claim payments are authorized. [t5] And there's another control for that. [t5b] A second person approves every payment, [t5c] and [t5d] it never failed. [t6] [t6a] For {CC6.2|C C six point two}, [t6b] nothing else did the job. [t6c] So the same exception can count [t6d] in one report, and [t6e] [t6f] not in the other. [t7] That's why you read Section {IV|four} [t7b] even when the opinion's clean. [pause 0.8] [x0] And when you find an exception, think about [x0b] what it means for you. [x1] [x1b] How many were there, and when? [x2] Did [x2b] something else catch it? [x3] And could it [x3b] touch your claims? [x4] Here, ask Kodiak [x4b] which six people got those logins, and if any of them [x5] can open your files. The auditor doesn't know your business. You do.

## Section V, management's own words (other)

```screen
# Section V: __@o1 management's own words__
[left 42]
image lectern 1:1 w=500
[right]
list plain
- @o2 Their answer to __@o2b an exception__
- @o3 Their __@o3b plans__ for next year
- @o4 The opinion __@o4b=yellow* doesn't cover it__
--- @o5
# What if it __@o5b=yellow isn't true__?
[left 50]
doc Section V ;; Kodiak Corp. writes
- @o6 "We fixed this __@o6b in March__."
[right]
doc @o7 Section IV ;; The auditor's results
- @o7 One of the six: __@o7b=yellow in June__
[full]
text @o8 The auditor asks them __@o8b to correct it__
text @o9 If they won't: __@o9b the opinion stays__, and the auditor may __@o10* tell you about it__
```

The last one is Section {V|five}, and it's [o1] management's own words. [o2] They may answer [o2b] an exception here, [o3] or tell you about [o3b] their plans. [o4] But the auditor's opinion [o4b] doesn't cover it. [o5] So what if something in it [o5b] isn't true? Say that Kodiak writes, [o6] "We fixed this problem [o6b] in March." [o7] But in Section {IV|four}, one of the six logins was made [o7b] in June. The auditor does read Section {V|five}, and will see that. [o8] They ask Kodiak [o8b] to correct it. [o9] And if Kodiak won't, [o9b] the opinion stays the same, because that section was never part of it. But the auditor can add a paragraph that [o10] tells you about it, or hold the report back.

## The oldest one in the folder (type)

```screen
# One more, from __@y0 two winters ago__
[left 42]
image old-folder 1:1 w=520
[right]
list plain
- @y00 Sent when __@y00b the system was new__
- @y0b A SOC 1, and __@y0c* a Type 1__
--- @y1
# Something __@y2c=yellow is missing__ in Section IV
table Control objective | Control | Tests | Results
- __@y1b Claim payments // are authorized__ | @y1c __@y1d A second person // approves every payment__ | @y2 __@y2a=yellow None__ | @y2d __@y2b=yellow None__
--- @y3
# A Type 1 is about __@y4 one day__
[left 42]
image good-plan-good-work 1:1 w=500
[right]
list plain
- @y3b Did the controls work? // __@y3c=yellow No opinion on it__
- @y4a As of one day: __@y4b November 30__
- @y5 So you know there was __@y5b* a good plan__
- @y6 To lean on it, your auditor // needs __@y6b* a Type 2__
```

There's one more in the folder. Kodiak sent it [y0] two winters ago, [y00] when [y00b] its system was new. [y0b] It's a {SOC 1|sock one}, and it's [y0c] a Type 1. [y1] Turn to Section {IV|four}. [y1b] The objectives are there, [y1c] and so are [y1d] the controls. [y2c] But there [y2] [y2a] aren't any tests, and there [y2d] [y2b] aren't any results. It even says so on the auditor's page. [y3] They didn't do any procedures on [y3b] whether the controls worked, so [y3c] they don't give an opinion on it. [y4] And it's as of one day, [y4a] [y4b] November 30. [y5] It tells you that Kodiak had [y5b] a good plan. [pause 0.8] [y6] So your own auditor can't use it to say that the controls worked, and do less work because of it. For that, they need [y6b] a Type 2, and its period has to overlap your year.

## Four questions from your boss (try)

```screen
# __@z0 Four questions__ from your boss
[left 40]
image boss 1:1 w=480
[right]
list numbers
- @z1 What do we have to __@z1b do ourselves__?
- @z2 Did it cover __@z2b all of last year__?
- @z3 What __@z3b went wrong__ in the tests?
- @z4 Did the auditor __@z4b check the fix__?
--- @za
# Each answer is in its own section
table Your boss asks | Look in | You find
- @z5 Our part? | __@z5b Section III__ | A list
- @z6 All year? | __@z6b Section I__ | __@z6c=yellow Half a year__
- @z7 What went wrong? | __@z7b Section IV__ | 6 of 25
- @z8 Is it fixed? | __@z8b Section V__ | __@z8c=yellow No opinion__
```

So now your boss has [z0] four questions. [z1] What do we have to [z1b] do ourselves? [z2] Did it cover [z2b] all of last year? [z3] What [z3b] went wrong in the tests? [z4] And Kodiak says that it's fixed. Did the auditor [z4b] check? Which section is each one in? [pause 1.5] [za] [z5] What you have to do is in the description, [z5b] Section {III|three}. [z6] The period is in [z6b] Section {I|one}, and it's [z6c] half a year. [z7] What went wrong is in [z7b] Section {IV|four}. [z8] And management's answer is in [z8b] Section {V|five}. The auditor reads that one, and says right in the report that [z8c] the opinion doesn't cover it.

## Front to back (recap)

```screen
# How to read __@r0 either one__
table Section | | What to look for
- @r1 I | The auditor's report | The period, and __@r1b* "except for"__
- @r2 II | The assertion | __@r2b The same points__, signed
- @r3 III | The description | __@r3b What you have to do__
- @r4 IV | Tests and results | __@r4b* Every exception__
- @r5 V | Other information | __@r5b=yellow Management talking__
```

So here's how to read [r0] either one. [r1] In the auditor's report, look for the period, what's left out, and the words [r1b] "except for." [r2] Management signs for [r2b] the same points. [r3] In the description, find [r3b] what you have to do. [r4] Read [r4b] every exception, even if the opinion's clean. [r5] And take the last section for what it is, which is [r5b] management talking.

## Where to go next (outro)

[links] So the next time somebody sends you 80 pages, you know which ones to open first. [next] The next video is the last one in the ISC series. Somebody has drafted a {SOC 2|sock two} report, and it has mistakes in it, and we'll fix them one at a time.
