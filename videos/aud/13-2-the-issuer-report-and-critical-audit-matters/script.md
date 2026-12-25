---
number: 13.2
title: The public company report // and its critical audit matters
subtitle: We read Apple's, and then we decide what belongs in one
bear: flag
question: MCQ-AUD-00889
---

## Page 54 (hook)

```screen
# Is this a warning?
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="cam" data-fx="sweep" x="35.5" y="364.8" width="320.4" height="13.1" fill="var(--marker)" />
<rect data-at="amt" data-fx="sweep" x="35.5" y="534.8" width="219.9" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Apple Inc., 2026 Form 10-K</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Report of Independent Registered</text>
<text x="343" y="154" text-anchor="middle" font-weight="500">Public Accounting Firm</text>
<text x="40" y="222" font-weight="500">Opinion on the Financial Statements</text>
<text x="40" y="266">...present fairly, in all material</text>
<text x="40" y="308">respects...</text>
<text x="40" y="376" font-weight="500">Critical Audit Matter</text>
<text x="40" y="420">Uncertain Tax Positions</text>
<text x="40" y="462">...the total amount of gross</text>
<text x="40" y="504">unrecognized tax benefits was</text>
<text x="40" y="546">$22.5 billion...</text>
</g>
[right]
note @op The opinion ;; Clean
note @cam Then, a whole section on one thing ;; @amt $22.5 billion of gross unrecognized tax benefits
```

This is Apple's annual report for fiscal 2026, and we're on page 54. It's the report from its auditor, Ernst & Young. [op] The opinion comes first, and it's clean. [cam] But then there's a section that you won't see in the report of a small private company. It's all about one thing, [amt] uncertain tax positions, and it's longer than the opinion itself. So is that a warning? Did the auditor find something wrong, and not want to say so out loud? [title] In this video, we'll read this report, and you'll learn what that section means, and how an auditor decides what goes in it.

## The title (letterhead)

```screen
# A public company's report follows other rules
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="ti" data-fx="sweep" x="83.6" y="104.8" width="518.9" height="13.1" fill="var(--marker)" />
<rect data-at="ti" data-fx="sweep" x="158.3" y="142.8" width="369.5" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Apple Inc., 2026 Form 10-K</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Report of Independent Registered</text>
<text x="343" y="154" text-anchor="middle" font-weight="500">Public Accounting Firm</text>
</g>
[right]
table | Bear Co. | Apple
- @kind Client | Nonissuer | Issuer
- @std Standards | AICPA | PCAOB
note @to Addressed to ;; The shareholders and the board
```

In the last video, we built a report for Bear Co. [kind] Bear is a nonissuer, and Apple is an issuer. That only means that its securities are registered with the SEC. [std] So its audit follows the PCAOB's standards, not the AICPA's. [ti] And you can tell from the title alone. This one isn't called an independent auditor's report. It's the Report of Independent Registered Public Accounting Firm. That's a mouthful, but the word to notice is "registered." [to] And it's addressed to the shareholders and the board.

## Two sections in two sentences (basis)

```screen
# Two whole sections turn into two sentences
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="bas+0.3" data-fx="sweep" x="35.5" y="320.8" width="269.9" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Apple Inc., 2026 Form 10-K</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Report of Independent Registered</text>
<text x="343" y="154" text-anchor="middle" font-weight="500">Public Accounting Firm</text>
<text data-at="op" data-fx="fade" x="40" y="222" font-weight="500">Opinion on the Financial Statements</text>
<rect data-at="op" data-fx="fade" x="40" y="250" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="op" data-fx="fade" x="40" y="268" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
<text data-at="bas" data-fx="fade" x="40" y="332" font-weight="500">Basis for Opinion</text>
<rect data-at="bas" data-fx="fade" x="40" y="360" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="bas" data-fx="fade" x="40" y="378" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
list
- @mg "These financial statements are the responsibility of the Company's management." ;; Bear's report had a section for this
- @us "Our responsibility is to express an opinion..." ;; And one for this
- @rg "...registered with the PCAOB..." ;; New here, and so are its standards
```

[op] The opinion works the way it did for Bear. The statements present fairly, in all material respects. The PCAOB calls a clean one unqualified. [bas] Then comes the basis for opinion. Now, Bear's report had one section on what management is responsible for, and another on what we're responsible for. Go looking for them here, and you won't find them. [mg] Management gets one sentence. These statements are its responsibility. [us] And the next sentence is about the auditor. [rg] Then the firm says that it's registered with the PCAOB, that it's required to be independent, and that it followed the PCAOB's standards. So the ideas haven't changed. They've just moved into one section.

## The hard part (cam)

```screen
# Then the report tells you what was hard
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="sec+0.3" data-fx="sweep" x="35.5" y="430.8" width="320.4" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Apple Inc., 2026 Form 10-K</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Report of Independent Registered</text>
<text x="343" y="154" text-anchor="middle" font-weight="500">Public Accounting Firm</text>
<text x="40" y="222" font-weight="500">Opinion on the Financial Statements</text>
<rect x="40" y="250" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="268" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="332" font-weight="500">Basis for Opinion</text>
<rect x="40" y="360" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="378" width="520" height="7" rx="3.5" fill="var(--line)" />
<text data-at="sec" data-fx="fade" x="40" y="442" font-weight="500">Critical Audit Matter</text>
<rect data-at="sec" data-fx="fade" x="40" y="470" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" /><rect data-at="sec" data-fx="fade" x="40" y="488" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.35" />
</g>
[right]
table | At Apple
- @w1 What | Uncertain tax positions
- @w2 Why | Significant judgment, and complex tax laws
- @w3 How | Tested controls, and brought in tax specialists
- @w4 Where | Note 8
```

[sec] And here's the section that we came for. It's a critical audit matter, and everybody says CAM. For each one, the report has to do four things. [w1] It says what the matter was. Here, it's uncertain tax positions. [w2] It says why that was hard. When Apple takes a position on a tax return, somebody has to judge if it would hold up, and the tax laws are complex, in this country and in others. [w3] It says what the auditor did about it. This one tested the controls, went through management's analysis, and brought in its own tax people. [w4] And it tells you where to look in the statements. That's Note 8.

## Is it a warning? (warning)

```screen
# A CAM says that it was hard, not that it was wrong
svg h=330
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="1680" height="316" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="al" data-fx="sweep" x="847.1" y="71.4" width="635.5" height="14.7" fill="var(--marker)" />
<rect data-at="sep" data-fx="sweep" x="752.6" y="187.4" width="656.1" height="14.7" fill="var(--marker)" />
<rect data-at="sep" data-fx="sweep" x="51.5" y="245.4" width="123.6" height="14.7" fill="var(--marker)" />
<text x="56" y="84" style="font-size:36px">The communication of the critical audit matter does not alter in any way our opinion</text>
<text x="56" y="142" style="font-size:36px">on the financial statements, taken as a whole, and we are not, by communicating</text>
<text x="56" y="200" style="font-size:36px">the critical audit matter below, providing a separate opinion on the critical audit</text>
<text x="56" y="258" style="font-size:36px">matter or on the account or disclosure to which it relates.</text>
</g>
[left 50]
note @so Still a clean opinion ;; Nothing was taken back
[right]
note @bad If something is wrong ;; It takes a qualified or adverse opinion
```

So, is it a warning? The report answers that itself, in the lines just above the matter. [al] Telling you about it doesn't change the opinion in any way. [sep] And it isn't a separate opinion on taxes, either. [so] So if you read it as "everything's fine, except for this," you've read too much into it. All it says is that this part of the audit was hard, and here's how we handled it. [bad] And it works the other way, too. If something in the statements really is wrong, an auditor can't just call it a CAM and move on. That takes a qualified or an adverse opinion.

## The last lines (tenure)

```screen
# One line at the end is new, too
[left 44]
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="556" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="ten+0.3" data-fx="sweep" x="35.5" y="236.8" width="511.4" height="13.1" fill="var(--marker)" />
<rect data-at="ten+0.3" data-fx="sweep" x="35.5" y="278.8" width="288.7" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Apple Inc., 2026 Form 10-K</text><path class="gr" d="M40 68H646" />
<rect x="40" y="94" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="112" width="520" height="7" rx="3.5" fill="var(--line)" />
<text data-at="sig" data-fx="fade" x="40" y="182">/s/ Ernst &amp; Young LLP</text>
<text data-at="ten" data-fx="fade" x="40" y="248">We have served as the Company's</text>
<text data-at="ten" data-fx="fade" x="40" y="290">auditor since 2009.</text>
<text data-at="city" data-fx="fade" x="40" y="356">San Jose, California</text>
<text data-at="date" data-fx="fade" x="40" y="398">November 3, 2026</text>
</g>
[right]
list
- @ten Auditor tenure ;; The year when the firm began, with no break since
- @city City and state ;; The office that issues the report
- @date The date ;; Not before the auditor has the evidence
```

[sig] On the next page, the firm signs. [ten] And then there's a line that Bear's report didn't need. We have served as the company's auditor since 2009. That's called auditor tenure. It's the year when the firm began serving this company, with no break since then. [city] After that, it's the city and state, [date] and the date, which works the way it did for Bear.

## Four matters (try)

```screen
# It starts with what we told the audit committee
[left 50]
image committee 4:3 ;; Two auditors sit across a table from three members of an audit committee, one of them turning a page of the auditors' short report
[right]
table tight Our client |
- @gz Grizzly Inc. | An issuer
- @four Matters we raised | 4
--- @m1-0.6
# Which of these belongs in the report?
[left 66]
table Told to Grizzly's audit committee | What it was like
- @m1 The plan and timing of the audit | <We explained it
- @m2 A patent, $40,000 | <Took a complex model
- @m3 Inventory, $9 million | <Every count agreed
- @m4 Long contracts, $30 million | <Rests on estimates of future costs
[right]
countdown
```

So how does an auditor decide? Let's do one ourselves. [gz] Grizzly Inc. is an issuer, too, and we're its auditor. An auditor of a public company has to talk to its audit committee, and tell it what came up. [four] We told Grizzly's about four things this year. [m1] Our plan for the audit, and when we'd do it. [m2] A patent, for $40,000, which took a complex model to value. [m3] The inventory, for $9 million. Every count agreed. [m4] And the revenue on its long contracts, $30 million, which rests on estimates of what those jobs will cost to finish. Which of them are CAMs? [stop] Stop the video here, and work it out. [pause 8]

## Two filters (filters)

```screen
# A matter has to pass both filters
svg h=600
<g data-at="g1"><text x="840" y="36" text-anchor="middle" font-weight="500">A material account</text><text x="840" y="80" text-anchor="middle" font-weight="500">or disclosure?</text></g><path data-at="g1" data-fx="fade" d="M840 116V590" stroke="var(--text)" stroke-width="3" />
<g data-at="g2"><text x="1260" y="36" text-anchor="middle" font-weight="500">Especially hard</text><text x="1260" y="80" text-anchor="middle" font-weight="500">for us to judge?</text></g><path data-at="g2" data-fx="fade" d="M1260 116V590" stroke="var(--text)" stroke-width="3" />
<text x="0" y="186">The audit plan</text>
<path data-at="s1" data-fx="fade" d="M540 174H740" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><g data-at="s1+0.6" data-fx="fade"><circle cx="776" cy="174" r="24" fill="var(--quiet)" /><path d="M767 165L785 183M785 165L767 183" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="306">Patent, $40,000</text>
<path data-at="s2" data-fx="fade" d="M540 294H740" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><g data-at="s2+0.6" data-fx="fade"><circle cx="776" cy="294" r="24" fill="var(--quiet)" /><path d="M767 285L785 303M785 285L767 303" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="426">Inventory, $9 million</text>
<path data-at="s3" data-fx="fade" d="M540 414H800M780 400L800 414L780 428" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="s3+0.8" data-fx="fade" d="M880 414H1160" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><g data-at="s3+1.4" data-fx="fade"><circle cx="1196" cy="414" r="24" fill="var(--quiet)" /><path d="M1187 405L1205 423M1205 405L1187 423" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="546">Long contracts, $30 million</text>
<path data-at="s4" data-fx="fade" d="M540 534H800M780 520L800 534L780 548" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="s4+0.8" data-fx="fade" d="M880 534H1220M1200 520L1220 534L1200 548" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="s4+1.6" data-fx="fade" d="M1300 534H1500M1480 520L1500 534L1480 548" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="s4+2.2" data-fx="fade"><circle cx="1552" cy="534" r="14" fill="var(--green)" /><text x="1582" y="546" font-weight="500">CAM</text></g>
```

A CAM has to be something that we told the audit committee, or were required to tell it. All four of these were, so they all get in the door. [g1] Then there's the first filter. Is it about an account or a disclosure that's material? [s1] The audit plan isn't about any account, so it stops here. [s2] The patent was hard to value, but $40,000 isn't material to Grizzly, so it stops here, too. [g2] The second filter is about us. Did it take especially challenging, subjective, or complex judgment from the auditor? [s3] The inventory is material, but there wasn't much to judge. We counted, and it agreed. [s4] And the long contracts get through both. The amount is large, and we had to judge somebody's estimate of the future. So Grizzly's report will have one CAM.

## What goes in our file (file)

```screen
# Our file explains two of the four
table | In the report | In our own file
- @f4 Long contracts | A CAM | @f4b Why it is one
- @f3 Inventory | Nothing | @f3b Why it is **not** one
- @f1 Patent, and the audit plan | Nothing | @f1b Nothing
text @cand Past the first filter, a matter is a candidate, and ==@cand+0.6 every candidate gets a reason==
```

There's a second half to this, and it's easy to miss. Our audit file has to explain what we decided. For which matters? [cand] For every one that got past the first filter. [f4] So we write down why the long contracts are a CAM. [f4b] No surprise there. [f3] But we also write down why the inventory isn't, [f3b] even though no reader will ever see that. [f1] The other two were never candidates, [f1b] so they need nothing.

## When a report has none (when)

```screen
# Does this issuer's report need a CAM section?
table The report | CAMs
- @y1 Clean opinion | Yes, or it says that there are none
- @y2 Qualified opinion | Yes
- @n1 Adverse opinion, or a disclaimer | Not required
- @n2 Emerging growth company | Only by choice
note @kam For a nonissuer, they are key audit matters ;; Only when the auditor is engaged to report them
```

Does every issuer's report have this section? Nearly. [y1] With a clean opinion, yes. And if there weren't any CAMs, the report has to say that, too. [y2] With a qualified opinion, it's still there. [n1] With an adverse opinion, or a disclaimer, it isn't required, since the reader has bigger things to worry about. [n2] And some issuers are exempt, such as emerging growth companies, brokers and dealers, most investment companies, and employee benefit plans. Their auditors can still include CAMs if they want to. [kam] And what about a nonissuer, like Bear? There, they're called key audit matters, and you'll only see them if the auditor was engaged to report them.

## Side by side (recap)

```screen
# Tell the two reports apart at a glance
table | Nonissuer | Issuer
- @r1 Title | Independent Auditor's Report | ...Registered Public Accounting Firm
- @r2 Standards | AICPA | PCAOB
- @r3 Duties | Two sections | In the basis for opinion
- @r4 What was hard | Only if engaged | Critical audit matters
- @r5 Auditor tenure | Not required | Required
```

So let's put the two reports next to each other. [r1] The title tells you which one you've got. [r2] So do the standards. [r3] A nonissuer's report has two sections on who does what, and an issuer's puts that inside the basis. [r4] An issuer's report has CAMs, unless it's exempt. [r5] And it says how long the auditor has been there.

## Your turn (question)

Now you try one from the book. Polar Inc. is an issuer, and it isn't an emerging growth company, so it's not exempt. All four matters went to its audit committee, so that part is done for you. Run each one through the two filters. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Run the same two filters
table Polar's matter | Material account? | Especially hard?
- @a1 Private investment | No |
- @a2 The firm's independence | No |
- @a3 Cash | Yes | @a3b No
- (hl@a4c) @a4 Goodwill | Yes | @a4b Yes
--- @ok
# Only goodwill gets through both
answers
- @ok+0.4 Goodwill impairment for a material reporting unit...
- @x1 Fair value of an immaterial private company investment... ;; Hard, but too small
- @x3 Existence of material cash balances... ;; Large, but easy
- @x2 The firm's independence from Polar... ;; Not about any account
```

First filter. Is it about a material account? [a1] The private investment is immaterial, so it stops. [a2] The firm's independence isn't about an account at all. [a3] Cash is material, so it goes on. [a3b] But was it hard? Every bank confirmed it, with no trouble. [a4] And then goodwill, for a material reporting unit, [a4b] where the judgment was especially subjective. [a4c] It passes both. [ok] So goodwill is the CAM. [x1] If you picked the investment, the complex model caught your eye. It's just like our patent. [x3] If you picked cash, you stopped after the first filter. [x2] And independence is something that an auditor has to tell the committee. But that's only the way in the door.

## Where to go next (outro)

So a CAM isn't bad news. It's the auditor showing you the hardest part of the work. [links] The full chapter is free on cpabear.com, along with sample reports for issuers and nonissuers, and practice questions on all of this. [next] In the next video, something really is wrong, and you'll decide which opinion it gets. [date] See you there.
