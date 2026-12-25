---
number: 13.1
title: Build the // auditor's report
subtitle: One section at a time, with the reason for each
bear: checklist
question: MCQ-AUD-00925
---

## A banker reads the report (hook)

```screen
# What does a clean report promise?
[left 50]
image desk 4:3 ;; A banker at a desk, reading a short report, while a business owner waits on the other side
[right]
list
- (x@none) @one Every number is right
- (x@none+0.25) @two Nobody committed fraud
- (x@none+0.5) @three The company can pay you back
```

Bear Co. wants a loan. The banker opens its financial statements, and goes straight to the auditor's report. It's a clean one. So what does that promise her? [one] That every number is right? [two] That nobody committed fraud? [three] That Bear can pay the loan back? [none] No, no, and no. The report never says any of those things. [title] In this video, we'll build that report on a blank letterhead, one section at a time. By the end, you'll know what every part says, and what comes after it.

## The letterhead (letterhead)

```screen
# Start with the letterhead and the title
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text data-at="name" data-fx="fade" x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
</g>
[right]
list
- @firm The auditor ;; Honeycomb & Hollow LLP
- @non The client ;; Bear Co., a nonissuer
- @std The rules ;; AICPA standards
- @name The title ;; @word It has to say "independent"
- @to Addressed to ;; The board of directors and the shareholders
```

Here's the letterhead. [firm] Honeycomb and Hollow is Bear's auditor. [non] Bear is a nonissuer, which means that its stock isn't registered with the SEC. So this audit [std] follows the AICPA's standards. A public company's report follows other rules, and that's the next video. [name] The title comes first, [word] and it has to have the word "independent" in it. Why? An opinion about the numbers is only worth something if it comes from somebody who has nothing riding on them. [to] And it's addressed to Bear's board and its shareholders, not to the managers who prepared the numbers.

## What did you conclude? (opinion)

```screen
# Opinion: what did you conclude?
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<rect data-at="op+0.3" data-fx="sweep" x="35.5" y="172.8" width="132.7" height="13.1" fill="var(--marker)" />
<text data-at="op" data-fx="fade" x="40" y="184" font-weight="500">Opinion</text>
<rect data-at="op" data-fx="fade" x="40" y="212" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="op" data-fx="fade" x="40" y="230" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
list
- @fair "present fairly" ;; Not "correct"
- @mat "in all material respects" ;; Small mistakes may remain
- @gaap "in accordance with..." ;; Fair by which rules? GAAP, spelled out
note @clean Unmodified ;; The PCAOB calls it unqualified. Everybody calls it clean.
```

Now the banker starts asking questions, and the first one is, what did you conclude? [op] So the opinion goes first. It names the company, every statement that we audited, and the dates. Then there's one long sentence, and you should be able to take it apart. [fair] The statements "present fairly." It doesn't say that they're correct. [mat] "In all material respects." So there may still be small mistakes in there, and the opinion can still be clean. [gaap] And "in accordance with," followed by the full name of U.S. GAAP. Fair isn't just a feeling. It's measured against a set of rules, and the report has to name them. [clean] An opinion like this one is called unmodified. The PCAOB says unqualified, and it means the same thing.

## Why should I believe you? (basis)

```screen
# Basis for Opinion: why should I believe you?
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Opinion</text>
<rect x="40" y="212" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="230" width="520" height="7" rx="3.5" fill="var(--line)" />
<rect data-at="bas+0.3" data-fx="sweep" x="35.5" y="282.8" width="270.0" height="13.1" fill="var(--marker)" />
<text data-at="bas" data-fx="fade" x="40" y="294" font-weight="500">Basis for Opinion</text>
<rect data-at="bas" data-fx="fade" x="40" y="322" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="bas" data-fx="fade" x="40" y="340" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
list plain
- @std :book-open: The rules we followed ;; GAAS, the auditing standards
- @ind :scale: Who we are to Bear ;; Required to be independent
- @ev :folder-check: What we have ;; @suf Evidence that is sufficient and appropriate
```

Next question. Why should I believe you? [bas] That's the basis for opinion, and it always comes right after the opinion. It gives her three reasons. [std] We followed the auditing standards. [ind] We have to be independent of Bear, and meet our other ethical responsibilities. [ev] And we believe that we have the evidence. [suf] It's sufficient and appropriate. In other words, there's enough of it, and it's good enough, to support what we just told you. If one of those three weren't true, the opinion above it wouldn't be worth much.

## The gap (gap)

```screen
# Some sections appear only when they apply
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Opinion</text>
<rect x="40" y="212" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="230" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="294" font-weight="500">Basis for Opinion</text>
<rect x="40" y="322" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="340" width="520" height="7" rx="3.5" fill="var(--line)" />
<g data-at="gap" data-fx="fade"><text x="40" y="404" font-weight="500" class="ax">Only when it applies</text><path d="M43 436H646M43 454H560" fill="none" stroke="#c9ced4" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 15" /></g>
</g>
[right]
table Section | When it appears
- @gc Going concern | Substantial doubt about staying in business
- @kam Key audit matters | The client engaged us to report them
- @eom Emphasis of matter | A note that readers should not miss
text @none Bear needs none of these.
```

What comes next depends on the client. [gap] Right here, after the basis, there's room for sections that you only see when they apply. [gc] If there's substantial doubt that the company can stay in business, there's a going concern section. [kam] If the client engaged us to report key audit matters, they go here. And that's a choice, for a nonissuer. [eom] And there may be an emphasis-of-matter paragraph, which points readers to something in the notes that they really shouldn't miss. A few others, like supplementary information, come later, near the end. [none] Does Bear need any of these? No. So we'll leave the gap empty, and go on.

## Whose numbers are these? (mgmt)

```screen
# Whose numbers are these? Management's
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Opinion</text>
<rect x="40" y="212" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="230" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="294" font-weight="500">Basis for Opinion</text>
<rect x="40" y="322" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="340" width="520" height="7" rx="3.5" fill="var(--line)" />
<rect data-at="mg+0.3" data-fx="sweep" x="35.5" y="392.8" width="493.3" height="13.1" fill="var(--marker)" />
<rect data-at="mg+0.3" data-fx="sweep" x="35.5" y="430.8" width="434.6" height="13.1" fill="var(--marker)" />
<text data-at="mg" data-fx="fade" x="40" y="404" font-weight="500">Responsibilities of Management</text>
<text data-at="mg" data-fx="fade" x="40" y="442" font-weight="500">for the Financial Statements</text>
<rect data-at="mg" data-fx="fade" x="40" y="470" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="mg" data-fx="fade" x="40" y="488" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
list
- @prep Prepares the statements ;; And presents them fairly
- @ic Runs internal control ;; Designs it, implements it, and maintains it
- @year Looks a year ahead ;; Can the company stay in business?
```

The banker's third question is an easy one to get wrong. Whose numbers are these? A lot of people think that the auditor prepared them. [mg] So the report has a section just for management's responsibilities. [prep] Management prepares the statements, and it's responsible for presenting them fairly. [ic] It designs, implements, and maintains the internal control behind them. [year] And it has to evaluate whether there's substantial doubt that Bear can stay in business, for one year after the date that the statements are available to be issued. None of that is our job. We come in after it's done.

## What did you do? (auditor)

```screen
# What did you do, and what can you not promise?
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Opinion</text>
<rect x="40" y="212" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="230" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="294" font-weight="500">Basis for Opinion</text>
<rect x="40" y="322" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="340" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="404" font-weight="500">Responsibilities of Management</text>
<text x="40" y="442" font-weight="500">for the Financial Statements</text>
<rect x="40" y="470" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="488" width="520" height="7" rx="3.5" fill="var(--line)" />
<rect data-at="aud+0.3" data-fx="sweep" x="35.5" y="540.8" width="503.0" height="13.1" fill="var(--marker)" />
<rect data-at="aud+0.3" data-fx="sweep" x="35.5" y="578.8" width="510.1" height="13.1" fill="var(--marker)" />
<text data-at="aud" data-fx="fade" x="40" y="552" font-weight="500">Auditor's Responsibilities for the</text>
<text data-at="aud" data-fx="fade" x="40" y="590" font-weight="500">Audit of the Financial Statements</text>
<rect data-at="aud" data-fx="fade" x="40" y="618" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="aud" data-fx="fade" x="40" y="636" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
list
- @obj The goal ;; Reasonable assurance about **material** misstatement
- @how The work ;; Judgment, skepticism, and tests
- @gov The follow-up ;; We communicate with those charged with governance
--- @scale
# Reasonable assurance is high, but it is not a guarantee
svg h=300
<path class="gr" d="M0 0" />
<g data-at="scale+0.4" data-fx="fade"><rect x="0" y="130" width="1680" height="4" rx="2" fill="var(--ahead)" /><rect x="0" y="116" width="4" height="32" rx="2" fill="var(--ahead)" /><rect x="1676" y="116" width="4" height="32" rx="2" fill="var(--ahead)" />
<text x="0" y="200" font-weight="500">None</text></g>
<circle data-at="high" data-fx="fade" data-hide="1" cx="1380" cy="132" r="10" fill="var(--green)" /><g data-at="high"><text x="1380" y="80" text-anchor="middle" font-weight="500">An audit</text><text x="1380" y="200" text-anchor="middle" font-weight="500">Reasonable</text></g>
<circle data-at="rev" data-fx="fade" data-hide="1" cx="760" cy="132" r="10" fill="var(--quiet)" /><g data-at="rev"><text x="760" y="80" text-anchor="middle" font-weight="500">A review</text><text x="760" y="200" text-anchor="middle" font-weight="500">Limited</text></g>
<text data-at="abs" x="1680" y="200" text-anchor="end" font-weight="500">Absolute</text>
note @fraud Fraud is harder to find than a mistake ;; Somebody is hiding it.
```

And now it's our turn. What did you do? [aud] This is the auditor's responsibilities, and it's the longest section in the report. [obj] Our goal is reasonable assurance that the statements as a whole have no material misstatement, whether it comes from fraud or from error. [how] It describes the work: we use judgment, we stay skeptical, we assess the risks, and we test. [gov] And it says that we have to communicate with those charged with governance, about things like our plan and our findings. But the banker should read this section for what it doesn't promise. [scale] So how sure is "reasonable"? [rev] A review gives you limited assurance. [high] An audit gives you a lot more than that. The report calls it a high level of assurance. [abs] But it isn't absolute, and the report says that, too. It's "not a guarantee." [fraud] And we're more likely to miss a fraud than a mistake. When it's a mistake, nobody is trying to keep it from you.

## Two topics, two sections (twice)

```screen
# Two topics show up in both sections
table  | Management | The auditor
- @ctl Internal control | @ctla Designs and maintains it | @ctlb Studies it to plan the tests, with **no opinion** on it
- @con Going concern | @cona Evaluates it for the statements | @conb Reaches a conclusion of our own
```

There's a trap in those last two sections. The same two topics show up in both. [ctl] Take internal control. [ctla] In management's section, it's something that management designs and maintains. [ctlb] In ours, it's something that we study, so that we can plan the right tests. And right after that, we say that we're not giving an opinion on it. So if a question mentions internal control, look at who's doing what. [con] It's the same with going concern. [cona] Management evaluates it when it prepares the statements. [conb] And we reach our own conclusion about whether there's substantial doubt.

## When did you stop looking? (date)

```screen
# The date says when you stopped looking
timeline 0..10 pad=190
- 0 December 31 ;; Year-end
- @doc 3.6 March 2 ;; Audit files reviewed
- @resp 6.6 March 5 ;; Management takes responsibility
- @del 10 March 15 ;; Delivered to the board
- @why span green 0..6.6 We search for later events
[left 44]
note @sig Signed by the firm ;; @city With its city and state
[right]
note @ask Dated ;; @ans! March 5
```

There are only a few lines left. [sig] The firm signs it, [city] and adds its city and state. Then comes the date, and that one matters more than you'd think. Here's how Bear's audit ended. [doc] By March 2, the audit files have been reviewed. [resp] On March 5, the statements are final, and management tells us in writing that it takes responsibility for them. [del] And on March 15, the report goes to the board. [ask] So which date goes on the report? [pause 1.5] [ans] March 5. It can't be earlier than the day we have all of our evidence, and what management tells us is part of that evidence. The day we hand it over doesn't matter. [why] And that date tells the banker something. We searched for events after year-end up to March 5, and then we stopped. If something happens on March 9, this report doesn't cover it.

## Four lines from the report (sort)

```screen
# Which section does each line come from?
[left 62]
table tight  | From the report
- @l1 1 | <"...required to be independent..."
- @l2 2 | <"...is not a guarantee..."
- @l3 3 | <"...maintenance of internal control..."
- @l4 4 | <"...no such opinion is expressed."
[right]
countdown
--- @back
# Ask what each line is doing for the reader
table From the report | Section
- @a1 "...required to be independent..." | Basis for Opinion
- @a2 "...is not a guarantee..." | Auditor's Responsibilities
- @a3 "...maintenance of internal control..." | Responsibilities of Management
- @a4 "...no such opinion is expressed." | Auditor's Responsibilities
```

Let's see if you can find your way around it. Here are four lines from Bear's report. [l1] Required to be independent. [l2] Not a guarantee. [l3] Maintenance of internal control. [l4] And, no such opinion is expressed. Which section does each one come from? [stop] Stop the video here, and work it out. [pause 8] [back] Ready? [a1] Being independent is a reason to believe us, so it's in the basis for opinion. [a2] "Not a guarantee" is about the limits of our work, so it's in the auditor's responsibilities. [a3] Maintaining internal control is a job, and it's management's. [a4] And the last one is the trap. The opinion that we don't express is the one on internal control, so that's back in our own section.

## The whole report (recap)

```screen
# Every section answers a question
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Opinion</text>
<rect x="40" y="212" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="230" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="294" font-weight="500">Basis for Opinion</text>
<rect x="40" y="322" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="340" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="404" font-weight="500">Responsibilities of Management</text>
<text x="40" y="442" font-weight="500">for the Financial Statements</text>
<rect x="40" y="470" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="488" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="552" font-weight="500">Auditor's Responsibilities for the</text>
<text x="40" y="590" font-weight="500">Audit of the Financial Statements</text>
<rect x="40" y="618" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="636" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="700" class="ax">Signature, city and state, and date</text>
</g>
<g data-at="r1"><path class="gr" d="M706 104H796" /><text x="820" y="116">Who is it from, and is it independent?</text></g>
<g data-at="r2"><path class="gr" d="M706 172H796" /><text x="820" y="184">What did you conclude?</text></g>
<g data-at="r3"><path class="gr" d="M706 282H796" /><text x="820" y="294">Why should I believe you?</text></g>
<g data-at="r4"><path class="gr" d="M706 347H796" /><text x="820" y="359">Does anything else apply?</text></g>
<g data-at="r5"><path class="gr" d="M706 412H796" /><text x="820" y="424">Whose numbers are these?</text></g>
<g data-at="r6"><path class="gr" d="M706 560H796" /><text x="820" y="572">What did you do, and what are its limits?</text></g>
<g data-at="r7"><path class="gr" d="M706 688H796" /><text x="820" y="700">When did you stop looking?</text></g>
```

Here's the whole report, from the top. [r1] The title, with the word "independent," and who it's for. [r2] The opinion. [r3] The basis for it. [r4] Then the sections that only appear when they apply. [r5] Management's responsibilities, [r6] then ours. [r7] And at the bottom, the firm's signature, the city and state, and the date. If you forget the order, think of the banker. She wants the answer first, then a reason to believe it, and then who did what.

## Your turn (question)

Now you try one from the book. It's the report we just built, for the same client, and it asks what comes right after the opinion. Watch the facts about key audit matters and going concern, since they tell you what isn't in the report. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The basis comes right after the opinion
[left 44]
list numbers
- @o1 Opinion
- @o2 [g:Basis for Opinion]
- @o3 ~~@o3b Sections that may apply~~
- @o4 Management's responsibilities
- @o5 Auditor's responsibilities
[right]
answers
- @x1 Responsibilities of Management... ;; After the basis
- @x2 Auditor's Responsibilities... ;; After management's
- @x3 Key Audit Matters ;; Bear did not ask for them
- @ok Basis for Opinion
```

Put the sections in order. [o1] The opinion is first. [o2] [ok] And the basis for opinion comes right after it, in every one of these reports. It's the answer to, "Why should I believe you?" [o3] Next would be the sections that might apply. [o3b] But the question says that Bear didn't engage the firm to report key audit matters, [x3] so there isn't a section for them. [o4] Then management's responsibilities, [x1] which follow the basis, not the opinion. [o5] And the auditor's responsibilities [x2] come after that.

## Where to go next (outro)

So when you see a report, ask what each section is telling the reader, and the order will make sense. [links] The full chapter is free on cpabear.com, along with sample reports and practice questions on all of this. [next] In the next video, we'll build the same report for a public company, and that one has to tell readers what the hardest parts of the audit were. [date] See you there.
