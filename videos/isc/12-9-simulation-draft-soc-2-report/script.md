---
number: 12.9
title: Simulation: // fix a draft SOC 2 report
subtitle: Ferrisgate Logistics, and ten passages to check
bear: trophy
strip: What we covered | What we found | The last page
links: This simulation, more like it, and the chapter
---

## Work that nobody did (hook)

```screen
# Three sentences from the draft
doc Independent Service Auditor's Report ;; Draft
- @b1 ... our examination included tests of ==@bb1 those controls==.
- @b2 We tested the complementary user entity controls at ==@bb2 a sample of five user entities==.
- @b3 It has been subjected to the procedures applied in our examination, and accordingly, ==@bb3 we express an opinion on it==.
```

Your firm has just finished a {SOC 2|sock two} examination, and a staff accountant has drafted the report. It sounds very good. [b1] They tested the controls at the company that hosts the system. [b2] They went to five of the customers. [b3] They even examined what management had to say. There's one problem. [bb1] Nobody did that. [bb2] Nobody did that, either. [bb3] Or that. And on March 6, this goes to the client, with your firm's name on it. [title] You're the senior on the job. Let's work the whole simulation, and fix it.

## What is on the screen (view)

```screen
# Ten underlined passages in one draft
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@und) box 2006,230,940,1400 ;; 1
- @und box 192,1338,972,54 ;; 2
[right]
list numbers
- @exh Exhibits ;; A memo, an exception, and management's response
- @und The draft ;; Ten underlined passages
note @act For each passage ;; Keep it, change it, or delete it
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view, and the link's below the video. [exh] There are three exhibits, [open] and each one opens beside the task. [und] In the draft, ten passages are underlined. You worked one like this in 10.9. You click a passage, [act] and then you keep it, swap it for another version, or delete it. Some of them are right already, so don't change something just because you can.

## What each exhibit is for (plan)

```screen
# One tells you what was done, and by when
table Exhibit | <What to take from it
- @x1 Engagement Completion Memo | <What the team did, what it decided, and the dates
- @x2 Summary of A1.2 Exception | <What failed, for how long, and why
- @x3 Section V: Management's Response | <What management says, and nobody tested
```

[x1] The memo's the one that you'll use the most. It says what the team did and didn't do, what it concluded, and when each thing was finished. Read it first, and keep it open. [x2] The second one has the whole story of one exception, for {A1.2|A one point two}. That's the criterion about backups. [x3] And the third is management's response. Remember whose words those are.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Decide all ten before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image signs-report 1:1 w=280
```

Now try it yourself. [go] Open it from the link below. [time] Give it about 18 minutes, [no] and decide all ten before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Two to leave alone (keep)

```screen
strip 1
# Two passages are right, so leave them alone
table The draft says | <Tempting | <Why not
- @k1 Throughout the period January 1 to December 31 | <@k1b As of December 31 | <@k1c That's a Type 1
- @k2 Attestation standards of the AICPA | <@k2b Generally accepted auditing standards | <@k2c Those are for financial statements
```

Good, you're back. Let's start with two that are right. [k1] The draft says, "throughout the period January 1 to December 31." The memo says that it's a Type 2, for that whole year. So it stays. [k1b] "As of December 31" [k1c] is how you'd write a Type 1. There's another choice that runs the period up to the date of the report, but nobody tested January and February. [k2] And further down, the draft says that you followed the attestation standards of the {AICPA|A I C P A}. That stays, too. [k2b] Auditing standards [k2c] are for an audit of financial statements, and this isn't one.

## Outside the fence (fence)

```screen
strip 1
# The team only examined Ferrisgate
svg h=410
<rect x="4" y="66" width="480" height="330" rx="24" fill="var(--ahead)" fill-opacity=".35" /><rect data-at="fe" data-fx="sweep" data-hide="1" x="-1" y="27.4" width="330" height="14.8" fill="var(--marker)" /><text x="4" y="40" font-weight="500">What we examined</text><icon name="truck" x="244" y="120" size="120" /><text x="244" y="296" text-anchor="middle" font-weight="500">Ferrisgate</text><text x="244" y="342" text-anchor="middle">RouteLedger</text><g data-at="f1" data-fx="fade"><icon name="server" x="620" y="28" size="84" /><text x="704" y="62" font-weight="500">Cirrane</text><text x="704" y="108">Hosts RouteLedger</text></g><rect data-at="f1b" data-fx="sweep" data-hide="1" x="1195.0" y="72.4" width="446.9" height="14.8" fill="var(--marker)" /><text data-at="f1b" data-fx="fade" data-hide="1" x="1200" y="85">Named, and not examined</text><g data-at="f2" data-fx="fade"><icon name="users" x="620" y="162" size="84" /><text x="704" y="196" font-weight="500">The customers</text><text x="704" y="242">Have four controls to do</text></g><rect data-at="f2b" data-fx="sweep" data-hide="1" x="1195.0" y="206.4" width="427.4" height="14.8" fill="var(--marker)" /><text data-at="f2b" data-fx="fade" data-hide="1" x="1200" y="219">Listed, and not evaluated</text><g data-at="f3" data-fx="fade"><icon name="scroll-text" x="620" y="296" size="84" /><text x="704" y="330" font-weight="500">Section V</text><text x="704" y="376">Management's response</text></g><rect data-at="f3b" data-fx="sweep" data-hide="1" x="1195.0" y="340.4" width="442.5" height="14.8" fill="var(--marker)" /><text data-at="f3b" data-fx="fade" data-hide="1" x="1200" y="353">Read, and no opinion on it</text>
```

Now for those three sentences. Ferrisgate makes software that plans deliveries for trucks, and it's called RouteLedger. [fe] That's what the team examined. Everything else is outside the fence. [f1] Cirrane hosts RouteLedger on its servers. The memo says that Cirrane didn't want to take part, so it's carved out. [f1b] The report names it, and says that you didn't examine its controls. [f2] The customers have four controls of their own to do. The memo says that you didn't test those. [f2b] So the report says that they're necessary, and that you haven't evaluated them. [f3] And Section {V|five} is management's own response. [f3b] You read it, and you don't give an opinion on it.

## Which version of the sentence? (carve)

```screen
strip done 1 @g3 Only Ferrisgate
# Carved out doesn't mean left out
[left 68]
table The choices about Cirrane | <What's wrong with it
- @g1 "... included tests of those controls" | <Nobody tested them
- @g2 "... does not identify Cirrane" | <It has to, ==@nm even with a carve-out==
- @g4 "We tested ...", without an assertion | <Nobody tested them
- (hl@g3h) @g3 "... did not extend to Cirrane's controls" | <Nothing
[right]
image sql-table-join 1:1 w=350
```

For Cirrane, there are four versions, and it's worth looking at the ones that you shouldn't pick. [g1] The draft says that you tested its controls. You didn't. [g2] The next one says that because Cirrane's carved out, the description doesn't even name it. That's the trap. Carved out doesn't mean left out. [nm] The description still has to name Cirrane, and list the kinds of controls that Ferrisgate counts on it to have. [g4] The next one says that you tested them, but Cirrane didn't sign an assertion. You still didn't test them. [g3] So it's this one. [g3h] The examination didn't extend to Cirrane's controls. That's part one.

## Twenty-three mornings (days)

```screen
strip 2
# Somebody has to look every morning
[left 64]
list numbers
- @e1 Every night, the backups are copied to a second region
- @e2 Every morning, an engineer reads the report and signs it
- @e3 Anything that failed runs again the same day
[right]
image soc-trust-boundary 1:1 w=390
--- @e4
strip 2
# Nobody looked for 23 mornings
svg h=330
<rect data-at="n1+0.00" data-fx="pop" x="4" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.00" class="gr" d="M14 82H46M14 96H36" fill="none" /><rect data-at="n1+0.05" data-fx="pop" x="66" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.05" class="gr" d="M76 82H108M76 96H98" fill="none" /><rect data-at="n1+0.10" data-fx="pop" x="128" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.10" class="gr" d="M138 82H170M138 96H160" fill="none" /><rect data-at="n1+0.15" data-fx="pop" x="190" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.15" class="gr" d="M200 82H232M200 96H222" fill="none" /><rect data-at="n1+0.20" data-fx="pop" x="252" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.20" class="gr" d="M262 82H294M262 96H284" fill="none" /><rect data-at="n1+0.25" data-fx="pop" x="314" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.25" class="gr" d="M324 82H356M324 96H346" fill="none" /><rect data-at="n1+0.30" data-fx="pop" x="376" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.30" class="gr" d="M386 82H418M386 96H408" fill="none" /><rect data-at="n1+0.35" data-fx="pop" x="438" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.35" class="gr" d="M448 82H480M448 96H470" fill="none" /><rect data-at="n1+0.40" data-fx="pop" x="500" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.40" class="gr" d="M510 82H542M510 96H532" fill="none" /><rect data-at="n1+0.45" data-fx="pop" x="562" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.45" class="gr" d="M572 82H604M572 96H594" fill="none" /><rect data-at="n1+0.50" data-fx="pop" x="624" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.50" class="gr" d="M634 82H666M634 96H656" fill="none" /><rect data-at="n1+0.55" data-fx="pop" x="686" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.55" class="gr" d="M696 82H728M696 96H718" fill="none" /><rect data-at="n1+0.60" data-fx="pop" x="748" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.60" class="gr" d="M758 82H790M758 96H780" fill="none" /><rect data-at="n1+0.65" data-fx="pop" x="810" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.65" class="gr" d="M820 82H852M820 96H842" fill="none" /><rect data-at="n1+0.70" data-fx="pop" x="872" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.70" class="gr" d="M882 82H914M882 96H904" fill="none" /><rect data-at="n1+0.75" data-fx="pop" x="934" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.75" class="gr" d="M944 82H976M944 96H966" fill="none" /><rect data-at="n1+0.80" data-fx="pop" x="996" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.80" class="gr" d="M1006 82H1038M1006 96H1028" fill="none" /><rect data-at="n1+0.85" data-fx="pop" x="1058" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.85" class="gr" d="M1068 82H1100M1068 96H1090" fill="none" /><rect data-at="n1+0.90" data-fx="pop" x="1120" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.90" class="gr" d="M1130 82H1162M1130 96H1152" fill="none" /><rect data-at="n1+0.95" data-fx="pop" x="1182" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+0.95" class="gr" d="M1192 82H1224M1192 96H1214" fill="none" /><rect data-at="n1+1.00" data-fx="pop" x="1244" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+1.00" class="gr" d="M1254 82H1286M1254 96H1276" fill="none" /><rect data-at="n1+1.05" data-fx="pop" x="1306" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+1.05" class="gr" d="M1316 82H1348M1316 96H1338" fill="none" /><rect data-at="n1+1.10" data-fx="pop" x="1368" y="62" width="52" height="70" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 9px rgb(28 30 33 / 16%))" /><path data-at="n1+1.10" class="gr" d="M1378 82H1410M1378 96H1400" fill="none" /><text data-at="n1" data-fx="fade" x="4" y="40" font-weight="500">September 8</text><text data-at="n1+1" data-fx="fade" x="1420" y="40" text-anchor="end" font-weight="500">September 30</text><rect data-at="n2" data-fx="sweep" data-hide="1" x="-1" y="177.4" width="219" height="14.8" fill="var(--marker)" /><text data-at="n1" data-fx="fade" x="4" y="190">23 mornings with nobody's name on the report</text><g data-at="n4" data-fx="fade"><icon name="rotate-ccw" x="1560" y="62" size="70" /><text x="1680" y="40" text-anchor="end" font-weight="500">October 2</text><text x="1680" y="190" text-anchor="end">Run again</text></g><rect data-at="n3+0.00" data-fx="pop" data-hide="1" x="4" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.06" data-fx="pop" data-hide="1" x="66" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.12" data-fx="pop" data-hide="1" x="128" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.18" data-fx="pop" data-hide="1" x="190" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.24" data-fx="pop" data-hide="1" x="252" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.30" data-fx="pop" data-hide="1" x="314" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.36" data-fx="pop" data-hide="1" x="376" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.42" data-fx="pop" data-hide="1" x="438" y="258" width="52" height="52" rx="6" fill="var(--green)" /><rect data-at="n3+0.48" data-fx="pop" data-hide="1" x="500" y="258" width="52" height="52" rx="6" fill="var(--green)" /><text data-at="n3" data-fx="fade" data-hide="1" x="576" y="296" font-weight="500">The copy failed on 9 of the 23</text>
note @n5 Nothing else would've caught it ;; @n6 So A1.2 wasn't met, and it's only A1.2
```

Part two is the exception. [e1] Every night, Ferrisgate copies its backups to a second region. [e2] Every morning, an engineer reads the report, signs it, [e3] and gets anything that failed run again the same day. [e4] In September, that engineer left, and nobody took over. [n1] So from September 8 to September 30, there are 23 mornings with nobody's name on them. The sample found three, and then the team went [n2] and looked at all 23, like you did in 12.4. [n3] On nine of them, the copy had failed. [n4] Nobody ran those again until October 2. [n5] And nothing else would've noticed. [n6] So the memo says that {A1.2|A one point two} wasn't met, that it's material, and that it stays in that one criterion.

## Which gate? (basis)

```screen
strip 2
# Four reasons to pick from, and the exhibits rule out three
[left 68]
table The reason | <What the exhibits say | <So
- @h1 The design was bad | <The control is suitably designed | <No
- @h2 The description is wrong | <It follows the criteria | <No
- @h3 You couldn't get evidence | <You looked at all 23 days | <No
- (hl@h4h) @h4 It didn't operate | <Not from September 8 to 30 | <@h4h Yes
[right]
image data-center 1:1 w=340
```

So what does the paragraph before the opinion say? It's four versions again, and they're the gates from 12.7. [h1] The draft says that the design was bad. Was it? If that engineer had been there every morning, it would've worked, and the exhibit says that it's suitably designed. [h2] Is the description wrong? The memo says that it isn't. [h3] Were you unable to get the evidence? You looked at all 23 days. You know exactly what happened. [h4] So the control didn't operate effectively throughout the period. [h4h] That's the one to pick.

## The sentence that has to go (delete)

```screen
strip 2
# This one can't be fixed, so delete it
doc Draft
- ~~@m1 Management assigned a new engineer to the review rotation~~ // ~~@m1+0.4 on October 2, Year 2, and failed jobs now page the on-call~~ // ~~@m1+0.8 engineer, so ==@m0 we consider the matter resolved.==~~
[left 50]
note @m2 "It was corrected in the period" ;; @m3 It still didn't work for 23 days
[right]
note @m4 "It's described in Section IV" ;; @m5 No, in Section V
```

The next sentence starts out fine. Management got a new engineer on October 2, and failed jobs now page somebody. That's what management says. And then the draft says, "so [m0] we consider the matter resolved." You never looked at that. [m1] So this one goes. You don't change it, you delete it. There are two versions that try to save it. [m2] One says that they corrected it before the end of the year, so it doesn't affect your opinion. [m3] But the opinion's about the whole period, and it didn't work for 23 days of it. [m4] The other one says that the fix is in Section {IV|four}, with your tests. [m5] It's in Section {V|five}, with the rest of management's response.

## Two words before the opinion (except)

```screen
strip 2
# Read the draft's opinion again
doc Opinion ;; Draft
- In our opinion, ==@w0 in all material respects== ...
note @wa That's a clean opinion ;; @wb Right after a paragraph about what failed
--- @w1
strip done 2 @w1 Qualified, for A1.2
# The opinion needs an "except for"
doc Opinion
- In our opinion, ==@w1 except for the effects of the matter== ==@w1+0.5 described in the preceding paragraph==, in all material respects ...
[left 50]
note @w2 "We do not express an opinion" ;; @w3 For when you couldn't find out
[right]
note @w4 "Without regard to the matter" ;; @w5 A clean opinion, with a new name
```

And then comes the opinion. The draft goes straight to [w0] "in all material respects." [wa] That's a clean opinion, [wb] right after a paragraph that says something failed. It's material, and it stays in one criterion, so it's qualified. [w1] "Except for the effects of the matter described in the preceding paragraph." [w2] One of the others says that you don't express an opinion. [w3] That's a disclaimer, and you had all the evidence. [w4] And one says, "without regard to the matter." [w5] That's telling the reader to ignore it.

## The last page (last)

```screen
strip done 3 @d3 March 4, Year 3
# The report is dated when the last evidence is in
timeline 0..16 pad=170
- @d1 1 w=300 February 20 ;; Tests done
- @d2 8 ^ w=360 February 27 ;; Files reviewed
- @d3 13 w=440 March 4 ;; Final description, and signed assertion
- @d4 15 ^ w=300 March 6 ;; Delivery
note @u1 Who may read it? ;; @u1b The draft has the full list, so keep it
note @u2 "Anyone" ;; @u2+1 That would be a SOC 3
```

There are two passages left. The first is who may use the report. [u1] The draft lists Ferrisgate, its customers, its business partners, their practitioners, possible customers, and regulators, as long as they know enough to understand it. [u1b] That's right, so keep it. [u2] If it said that anybody could read it on the website, that'd be a {SOC 3|sock three}. And the last one's the date. [d1] The draft says February 20, and that's when the tests were done. [d2] On the 27th, you finished reviewing your files. [d4] On March 6, it goes to the client. But your opinion covers the description, and management's assertion. When did you get the final ones? [d3] On March 4. You can't have all your evidence before that, so that's the date.

## All ten (done)

```screen
# Three stay, six change, and one goes
[left 68]
stack max=10 Ten passages
- @t1 gray 3 Keep 3
- @t2 green 6 Change 6
- @t3 dark 1 Delete 1
table tight Keep | <Change | <Delete
- @t1 The period | <@t2 Cirrane, the customers, Section V | <@t3 "Resolved"
- @t1 The standards | <@t2 The reason, the opinion |
- @t1 Who may use it | <@t2 The date |
[right]
image cicd-release-gate 1:1 w=340
```

So that's all ten. [t1] Three were right, and you left them alone. [t2] Six needed another version. [t3] And one had to go. If you changed all ten, look again at those first three. On the exam, leaving a good sentence alone counts just as much as fixing a bad one.

## The habits to keep (recap)

```screen
# Before you sign anybody's draft
[left 66]
recap
- @r1 For each claim | Who did that work, and where is it?
- @r2 For each problem | Description, design, or operation?
- @r3 For management's answers | Section V, and nowhere else
- @r4 For the date | When did the last evidence come in?
[right]
image tracker 1:1 w=360
```

Here's what to keep, for this kind of simulation, and for your first job. [r1] Whenever a report claims that you did something, find the work. [r2] When something went wrong, ask if it's the description, the design, or the operation, because each one has its own words. [r3] Keep management's answers to your findings in a section of their own. [r4] And for the date, look for the last piece of evidence.

## The end of the series (outro)

And that's the last video in the ISC series. We started with one journal entry that somebody changed over a weekend, and we've ended with a report that tells other people whether they can trust a whole system. [links] This simulation's free on cpabear.com, along with others on {SOC|sock} reports, and the full chapter. [date] If there's a topic that you're still not sure about, go back to its video, and then do its questions. Good luck on the exam.
