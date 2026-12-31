---
number: 12.7
title: Which opinion // on a SOC 2 report?
subtitle: Three questions, and an answer to each one
bear: jumping-for-joy
question: MCQ-ISC-00813
links: Reporting on SOC Engagements: the chapter, a simulation on opinions, and practice questions
---

## Did they pass? (hook)

```screen
# "Did Kodiak pass?"
[left 50]
doc New message ;; From an insurance company
- @m1 We send Kodiak all our claims.
- @m2 Did they pass their SOC 2?
- @m3 Yes or no is fine.
[right]
table Your report on | <Opinion
- @o1 The description | <Unmodified
- @o2 The design | <Unmodified
- (hl@o3h) @o3 How it operated | <Qualified
```

You've just finished a new {SOC 2|sock two} report on Kodiak, which handles claims for insurance companies. It's a year after the one in 11.6. And one of them writes to you. [m1] "We send Kodiak all of our claims. [m2] Did they pass? [m3] Yes or no is fine." So, yes or no? [pause 1] You can't answer that, because it isn't one question. [o1] On the description, your opinion's clean. [o2] On the design, it's clean. [o3] And on how the controls operated, [o3h] it's qualified. One report, and three opinions. [title] In this video, we'll send Kodiak through the same three gates five times, with something different wrong each time, and see which opinion changes.

## Three gates (gates)

```screen
# A Type 2 report has three gates
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="g1" data-fx="fade"><icon name="scroll-text" x="250" y="76" size="88" /></g><text data-at="g1" data-fx="fade" x="250" y="274" text-anchor="middle" font-weight="500">Description</text><text data-at="g1" data-fx="fade" x="250" y="320" text-anchor="middle">Is it right and complete?</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="g2" data-fx="fade"><icon name="ruler" x="840" y="76" size="88" /></g><text data-at="g2" data-fx="fade" x="840" y="274" text-anchor="middle" font-weight="500">Design</text><text data-at="g2" data-fx="fade" x="840" y="320" text-anchor="middle">Would it work?</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="g3" data-fx="fade"><icon name="calendar-check" x="1430" y="76" size="88" /></g><text data-at="g3" data-fx="fade" x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><text data-at="g3" data-fx="fade" x="1430" y="320" text-anchor="middle">Did it work?</text>
note @ex One exception doesn't close a gate ;; @ex2 A criterion that isn't met does
```

Here are the gates. [g1] The first one is about the description. Is it what the description criteria ask for? That's what you checked in 11.8. [g2] The second one's about design. If the controls worked, would they meet the criteria? [g3] And the third is about operation. Did they work, all through the period? If you only do a Type 1, the third gate isn't there. [ex] Now, what closes a gate? Not every exception does. In 12.2, one missed morning didn't. [ex2] The question is whether a criterion still got met. If it did, the exception goes in the results, and your opinion stays clean. The technical word for clean is unmodified.

## The night in April (one)

```screen
# 1. The description leaves out a break-in
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="a1" data-fx="pop" data-hide="1"><circle cx="250" cy="122" r="46" fill="var(--text)" /><path d="M233.4 105.4L266.6 138.6M266.6 105.4L233.4 138.6" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" aria-hidden="true" /></g><text x="250" y="274" text-anchor="middle" font-weight="500">Description</text><rect data-at="aq+0.3" data-fx="sweep" data-hide="1" x="169.6" y="311.4" width="160.8" height="14.8" fill="var(--marker)" /><text data-at="aq" data-fx="fade" data-hide="1" x="250" y="324" text-anchor="middle" font-weight="500">Qualified</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="a2" data-fx="pop" data-hide="1"><circle cx="840" cy="122" r="46" fill="var(--quiet)" /><path d="M821.6 122.9L836.3 135.8L859.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="840" y="274" text-anchor="middle" font-weight="500">Design</text><text data-at="a2+0.6" data-fx="fade" data-hide="1" x="840" y="324" text-anchor="middle">Unmodified</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="a3" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--quiet)" /><path d="M1411.6 122.9L1426.3 135.8L1449.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><text data-at="a3+0.6" data-fx="fade" data-hide="1" x="1430" y="324" text-anchor="middle">Unmodified</text>
note @a0 300 claims were read by a stranger in April ;; @a00 The description doesn't mention it
```

So here's Kodiak, the first time. [a0] One night in April, somebody signs in with a stolen password, and reads 300 claims. The alarm goes off, and Kodiak shuts them out. It's a serious incident, [a00] and in the description, there isn't a word about it. Take it through the gates. [a1] The description has to disclose something like that. It doesn't, and management won't add it. So that gate says no. [a2] Were the controls designed well? You've looked, and yes. [a3] Did they work? You've tested them, and the criteria were met. So you modify the opinion on the description. The rest of the description is fine, [aq] so it's qualified, and the other two stay clean.

## Four times a year, right on time (two)

```screen
# 2. The control runs perfectly, and it can't work
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="b1" data-fx="pop" data-hide="1"><circle cx="250" cy="122" r="46" fill="var(--quiet)" /><path d="M231.6 122.9L246.3 135.8L269.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="250" y="274" text-anchor="middle" font-weight="500">Description</text><text data-at="b1+0.6" data-fx="fade" data-hide="1" x="250" y="324" text-anchor="middle">Unmodified</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="b2" data-fx="pop" data-hide="1"><circle cx="840" cy="122" r="46" fill="var(--text)" /><path d="M823.4 105.4L856.6 138.6M856.6 105.4L823.4 138.6" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" aria-hidden="true" /></g><text x="840" y="274" text-anchor="middle" font-weight="500">Design</text><rect data-at="bz+0.3" data-fx="sweep" data-hide="1" x="759.6" y="311.4" width="160.8" height="14.8" fill="var(--marker)" /><text data-at="bz" data-fx="fade" data-hide="1" x="840" y="324" text-anchor="middle" font-weight="500">Qualified</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="bq" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--text)" /><text x="1430" y="141" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:54px">?</text></g><g data-at="b3" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--text)" /><path d="M1413.4 105.4L1446.6 138.6M1446.6 105.4L1413.4 138.6" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" aria-hidden="true" /></g><text x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><rect data-at="bz+0.6" data-fx="sweep" data-hide="1" x="1349.6" y="311.4" width="160.8" height="14.8" fill="var(--marker)" /><text data-at="bz+0.3" data-fx="fade" data-hide="1" x="1430" y="324" text-anchor="middle" font-weight="500">Qualified</text>
note @b0 Old logins come off once a quarter ;; @b00 It's done every quarter, right on time
```

Second Kodiak. [b0] When people leave, their logins come off once a quarter. [b00] And that gets done, every quarter, right on time. But somebody who quits in January can still sign in until the end of March. [b1] The description says all of that, truthfully. So the first gate's fine. [b2] The design isn't. Even when it's done perfectly, it doesn't take people's access away in time, so the criterion isn't met. [bq] Now, what about the third gate? They never missed a quarter. So did the control operate effectively? [pause 2] [b3] No. This is the one that people get wrong. The third opinion asks whether the controls did the job, and a control that can't do it by design didn't do it in practice, either. So a design problem [bz] changes two opinions. And it's only one criterion, so both are qualified.

## Nobody signed (three)

```screen
# 3. A good control that people skipped
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="c1" data-fx="pop" data-hide="1"><circle cx="250" cy="122" r="46" fill="var(--quiet)" /><path d="M231.6 122.9L246.3 135.8L269.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="250" y="274" text-anchor="middle" font-weight="500">Description</text><text data-at="c1+0.6" data-fx="fade" data-hide="1" x="250" y="324" text-anchor="middle">Unmodified</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="c2" data-fx="pop" data-hide="1"><circle cx="840" cy="122" r="46" fill="var(--quiet)" /><path d="M821.6 122.9L836.3 135.8L859.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="840" y="274" text-anchor="middle" font-weight="500">Design</text><text data-at="c2+0.6" data-fx="fade" data-hide="1" x="840" y="324" text-anchor="middle">Unmodified</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="c3" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--text)" /><path d="M1413.4 105.4L1446.6 138.6M1446.6 105.4L1413.4 138.6" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" aria-hidden="true" /></g><text x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><rect data-at="c3+0.9" data-fx="sweep" data-hide="1" x="1349.6" y="311.4" width="160.8" height="14.8" fill="var(--marker)" /><text data-at="c3+0.6" data-fx="fade" data-hide="1" x="1430" y="324" text-anchor="middle" font-weight="500">Qualified</text>
note @c0 A manager has to approve every new login ;; @c00 For 6 of the 25, nobody did
```

Third Kodiak. [c0] Before anybody gets a login, their manager has to approve it. That's a good control. [c00] But in your sample, for six out of 25, nobody did, and nothing else caught it. [c1] The description is right. [c2] The design is right. If people did this, it would work. [c3] And they didn't do it. So here, you modify the third opinion, and only that one. That's the Kodiak from the email, and it's the kind that you saw in 12.4.

## Two more, and they're worse (try)

```screen
# Now the trouble is everywhere
[left 60]
note @d1 4. After February, nobody does the controls ;; @d2 You tested them all, and it's in your files
note @d3 5. In week two, Kodiak locks you out ;; @d4 No records, no staff, and no reason
[right]
countdown Which opinion does each one get?
image signs-report 1:1 w=280
--- @e0
# 4. You know, and it's bad nearly everywhere
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="x1" data-fx="pop" data-hide="1"><circle cx="250" cy="122" r="46" fill="var(--quiet)" /><path d="M231.6 122.9L246.3 135.8L269.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="250" y="274" text-anchor="middle" font-weight="500">Description</text><text data-at="x1+0.6" data-fx="fade" data-hide="1" x="250" y="324" text-anchor="middle">Unmodified</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="x2" data-fx="pop" data-hide="1"><circle cx="840" cy="122" r="46" fill="var(--quiet)" /><path d="M821.6 122.9L836.3 135.8L859.3 109.1" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><text x="840" y="274" text-anchor="middle" font-weight="500">Design</text><text data-at="x2+0.6" data-fx="fade" data-hide="1" x="840" y="324" text-anchor="middle">Unmodified</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="x3" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--text)" /><path d="M1413.4 105.4L1446.6 138.6M1446.6 105.4L1413.4 138.6" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" aria-hidden="true" /></g><text x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><rect data-at="x3+0.9" data-fx="sweep" data-hide="1" x="1354.6" y="311.4" width="150.8" height="14.8" fill="var(--marker)" /><text data-at="x3+0.6" data-fx="fade" data-hide="1" x="1430" y="324" text-anchor="middle" font-weight="500">Adverse</text>
note @e1 Adverse ;; @e2 You have the evidence, and it shows that the controls failed
--- @e3
# 5. You couldn't find out
svg h=366
<path d="M145 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M100 216H400" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="e4" data-fx="pop" data-hide="1"><circle cx="250" cy="122" r="46" fill="var(--text)" /><text x="250" y="141" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:54px">?</text></g><text x="250" y="274" text-anchor="middle" font-weight="500">Description</text><rect data-at="e4+0.9" data-fx="sweep" data-hide="1" x="156.4" y="311.4" width="187.1" height="14.8" fill="var(--marker)" /><text data-at="e4+0.6" data-fx="fade" data-hide="1" x="250" y="324" text-anchor="middle" font-weight="500">Disclaimer</text><path d="M735 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M690 216H990" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="e4+0.3" data-fx="pop" data-hide="1"><circle cx="840" cy="122" r="46" fill="var(--text)" /><text x="840" y="141" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:54px">?</text></g><text x="840" y="274" text-anchor="middle" font-weight="500">Design</text><rect data-at="e4+1.2" data-fx="sweep" data-hide="1" x="746.5" y="311.4" width="187.1" height="14.8" fill="var(--marker)" /><text data-at="e4+0.9" data-fx="fade" data-hide="1" x="840" y="324" text-anchor="middle" font-weight="500">Disclaimer</text><path d="M1325 216V95a105 95 0 0 1 210 0V216Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" aria-hidden="true" /><path d="M1280 216H1580" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="e4+0.6" data-fx="pop" data-hide="1"><circle cx="1430" cy="122" r="46" fill="var(--text)" /><text x="1430" y="141" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:54px">?</text></g><text x="1430" y="274" text-anchor="middle" font-weight="500">Operation</text><rect data-at="e4+1.5" data-fx="sweep" data-hide="1" x="1336.5" y="311.4" width="187.1" height="14.8" fill="var(--marker)" /><text data-at="e4+1.2" data-fx="fade" data-hide="1" x="1430" y="324" text-anchor="middle" font-weight="500">Disclaimer</text>
note @e3+0.4 Disclaimer ;; @e4 You couldn't get the evidence, so you don't give an opinion
```

The last two are worse, so you try them. [d1] Fourth Kodiak: there's a layoff in February, and after that, nobody does the controls. Not for access, not for changes, and not for monitoring. [d2] You've tested all of it, and it's in your files. [d3] And the fifth: in week two, Kodiak locks you out. [d4] You can't see the records, you can't talk to the staff, and nobody will tell you why. Neither one's going to be qualified. So what's each one? [stop] Stop the video, and decide. [pause 8] [e0] [e1] The fourth is adverse. [e2] You know what happened, and it's bad nearly everywhere. [x1] The description's still true, and it even tells readers about the layoff. [x2] The design's still good. [x3] So it's adverse on operation. [e3] The fifth is a disclaimer. [e4] You don't know if it's bad. You couldn't find out. So you say that you aren't giving an opinion.

## How far does it reach? (far)

```screen
# Two questions give you the word
[left 68]
table  | <It stays in one place | <It reaches nearly everything
- @f1 You have the evidence, and it's wrong | <@f2 Qualified | <@f3 Adverse
- @f4 You couldn't get the evidence | <@f5 Qualified | <@f6 Disclaimer
note @f7 In both cases, it has to be material ;; @f8 And if you found something before they locked you out, you still report it
[right]
image sql-table-join 1:1 w=340
```

So once a gate says no, there are two questions. What do you have, and how far does it go? [f1] If you have the evidence, and it shows that something's wrong, [f2] and it stays in one place, such as one criterion, that's qualified. [f3] If it reaches nearly everything, that's adverse. The word for that is pervasive. [f4] If you couldn't get the evidence, [f5] and it's only for one small part, that's qualified, too. [f6] And if it could reach nearly everything, you disclaim. [f7] All of this is for things that are material. And in a disclaimer, you don't list the tests that you did do, because they could draw attention away from the disclaimer. [f8] But if you'd already found a problem, you still have to say so.

## The words (words)

```screen
# The reason comes first, and then the opinion
doc Your report on Kodiak
- @w1 **Basis for Qualified Opinion**
- @w1+0.5 For ==@w2 6 of the 25 new logins sampled==, there was no approval ... controls were not operating effectively ... to meet criterion CC6.2.
- @w3 **Opinion**
- @w3+0.5 In our opinion, ==@w4 except for the effects of the matter== giving rise to the modification described in the preceding paragraph ...
note @w5 What is your opinion about? ;; @w6 The controls themselves
```

Let's go back to the third Kodiak, and write it down. [w1] There's a paragraph before the opinion that gives the reason. All of the reasons, if there's more than one. [w2] It has the facts and the numbers, the way you learned to write them in 12.6. [w3] Then comes the opinion, [w4] and it says "except for." Except for the effects of that matter, the controls operated effectively. [w5] And look at what your opinion's about. [w6] It's about the controls themselves.

## Five Kodiaks (recap)

```screen
# Which opinion changes?
table What went wrong | <Description | <Design | <Operation
- @r1 1. A break-in left out | <Qualified | <- | <-
- @r2 2. Old logins, once a quarter | <- | <Qualified | <Qualified
- @r3 3. Approvals skipped | <- | <- | <Qualified
- @r4 4. Nobody does any of it | <- | <- | <Adverse
- @r5 5. Locked out | <Disclaimer | <Disclaimer | <Disclaimer
```

So here are all five of them. [r1] Something's missing from the description, and it changes the first opinion. [r2] A bad design changes the second one, and the third. [r3] Good controls that people skip change only the third. [r4] If they skip nearly all of them, it's adverse. [r5] And if you can't find out, you disclaim. So when somebody asks you whether they passed, ask them, "Which part?"

## One from the book (question)

Here's one from the chapters. Polar has a problem with {CC8.1|C C eight point one}, which is about changes, and its management has decided to admit it. Does that change your report? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# How far, and on what?
[left 36]
note @k1 How far does it go? ;; @k2 One criterion, so qualified
note @k3 On what? ;; @k4 The controls themselves
image torn-report 1:1 w=260
[right]
answers
- @x1 Unmodified, on management's revised assertion, since it is now accurate ;; Admitting it doesn't fix it
- @ok Qualified, expressed directly on the controls, not on the assertion
- @x3 Qualified, expressed on management's revised assertion ;; Right word, wrong thing
- @x4 Adverse, since management has acknowledged the problem ;; It's still one criterion
```

[k1] It's material, and it stays in one criterion, [k2] so the word is qualified. [x4] It isn't adverse. Management admitting it doesn't make it any bigger. [x1] And it isn't unmodified. Admitting it doesn't make it go away, either. [x3] So that leaves two that say "qualified." This one's about management's assertion. [k3] But what do you give your opinion on? [k4] On the controls themselves, even though management has changed what it says. [ok] So it's qualified, and directly on the controls.

## Where to go next (outro)

So if somebody asks you for a yes or a no, give them three answers. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you pick the opinions yourself. [next] In the next video, we'll open two whole reports side by side, a {SOC 1|sock one} and a {SOC 2|sock two}, and read them from front to back. [date] See you there.
