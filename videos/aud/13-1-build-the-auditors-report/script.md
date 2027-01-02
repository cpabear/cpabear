---
number: 13.1
title: Build the // auditor's report
subtitle: One section at a time, with the reason for each
bear: checklist
voice: Brendon
spoken: shine
links: Audit Reports: the chapter, sample reports, and practice questions
---

## What an auditor's report is (hook)

```screen
# A page or two, __@ti1 at the front__ of the statements
[left 38]
image signs-report 1:1 w=480
[right]
big The auditor's report
list plain
- @says It says whether a company's // __@fr* financial statements are fair__
- @use A bank or an investor // __@frs reads it first__
--- @wiki
# Wikipedia __@ti2 has one, too__
logo wikipedia
[left 57]
doc Independent Auditor's Report
- @np Wikimedia Foundation
- @bdo ...present fairly, in all
- @bdo+0.2 __@qq=line material respects__...
- @when October 5, 2026
[right]
note @np __@np+0.7 The nonprofit__ behind Wikipedia ;; Its auditor is BDO
note @two __@two+0.2 Two pages__ in all
small @bdo Wikimedia Foundation, financial statements for the year ended June 30, 2026
--- @heads
# The same parts, __@ti3 in the same order__
logo wikipedia
[left 38]
image report 1:1 w=420
[right]
big Its headings
list numbers
- @h1 __@h1+0.1 Opinion__
- @h2 __@h2+0.1 Basis for Opinion__
- @h3 __@h3+0.1 Other Matter__
- @h4 __@h4+0.3 Responsibilities of Management__...
- @h5 __@h5+0.3 Auditor's Responsibilities__...
```

An auditor's report is a page or two [ti1] at the front of a company's financial statements. [says] In it, an auditor says whether those [fr] statements are fair. [use] So when a bank or an investor opens them, this is what they [frs] read first. [wiki] Even Wikipedia [ti2] has one. [np] The Wikimedia Foundation is the nonprofit that runs it, and its auditor's report for 2026 is [two] just two pages long. [bdo] The auditor, {BDO|B D O}, says that the statements, quote, "present fairly, in all [qq] material respects." [when] It's dated October 5. [heads] And these are its headings. [h1] Opinion. [h2] Basis for opinion. [h3] Other matter. [h4] Management's responsibilities. [h5] And the auditor's responsibilities. Reports like this one have the same parts, [ti3] in the same order. [title] In this video, we'll build one, a part at a time. First, [opinion basis] what we concluded, and why anybody should believe us. Then [gap] the sections that only show up sometimes, [mgmt auditor both] who's responsible for what, and [date] the date at the bottom.

## Meet Bear Co. (client)

```screen
# Whose report __@ti1 are we building__?
[left 38]
image gear-shop 1:1 w=480
[right]
big Bear Co.
list plain
- @tents It sells __@tsh tents and sleeping bags__
- @loan It wants __@lon a loan from a bank__
- @we We are its auditors, // __@hh Honeycomb & Hollow LLP__
--- @rules
# Two kinds of companies, __@ti2 two sets of rules__
buckets h=190
- @non ![tagged-tents] __@non+0.7 A nonissuer__, like Bear Co.
  - @non Not a public company
  - @ai The report follows // __@aicpa* the AICPA's rules__
- @pub ![shareholders] An issuer
  - @pub __@pub+0.1 A public company__
  - @pc The report follows // __@pcaob* the PCAOB's rules__
--- @paper
# The whole report, __@ti3 before we fill it in__
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" data-at="name" hl="name">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" data-at="p1" hl="p1">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" data-at="p2" hl="p2">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" data-at="p2+30">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" data-at="p3" hl="p3">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" data-at="p3" hl="p3">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" data-at="p4" hl="p4">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" data-at="p4" hl="p4">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" data-at="sign" hl="sign">Signature, city and state, and date</text>
</g>
[right]
big @name The title says __@ind* "independent"__
text @addr It is addressed to __@who the board // and the shareholders__
text @fou Then __@fou+0.2 four parts__ that are always there
text @sign And at the bottom, __@sgn who signed, and when__
```

We'll build one [ti1] for Bear Co. [tents] It sells [tsh] tents and sleeping bags, [loan] and it wants [lon] a loan from a bank. [we] We're its auditors, [hh] Honeycomb and Hollow. [rules] First, [ti2] whose rules do we follow? Bear isn't a public company. [non] The exam calls that a nonissuer, [ai] and its report follows [aicpa] the AICPA's rules. [pub] A public company is an issuer, [pc] and its report follows [pcaob] the PCAOB's rules. We'll get to that one next time. [paper] So here's the whole report, [ti3] before we fill it in. [name] The title has to have the word [ind] "independent" in it. If we worked for Bear, our opinion wouldn't help the bank. [addr] It's addressed to [who] the board and the shareholders, not to the managers who prepared the numbers. Then there are [fou] four parts that you'll always see. [p1] Our opinion, [p2] the basis for it, [p3] management's responsibilities, [p4] and ours. [sign] And at the bottom, [sgn] who signed it, and when.

## What did you conclude? (opinion)

```screen
# __@ti1 "What did you conclude__?"
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" hl="op*">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" />
<text x="40" y="256" font-weight="500" class="ax">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" class="ax">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" class="ax">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" class="ax">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" class="ax">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" class="ax">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" class="ax">Signature, city and state, and date</text>
</g>
[right]
image banker-reads 1:1 w=360
list tight
- @co __@co+0.1 The company__: Bear Co.
- @st __@st+0.1 Every statement__ that we audited
- @dt __@dt+0.1 The dates__ that they cover
--- @each
# Each statement has __@tj its own date__
table | What the opinion covers
- @bs __@bs+0.1 The balance sheet__ | As of __@bs2* December 31, Year 2__
- @is __@is+0.2 Income, equity, and cash flows__ | For __@is2* the year__ that ended that day
- @nt __@nt+0.1 The notes__ | They are __@nt2 part of the statements__
--- @sen
# The sentence that __@ti4 the whole audit was for__
svg h=560
<g style="font-family:'Source Serif 4',serif">
<rect x="0" y="0" width="900" height="550" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="74" font-weight="500">Opinion</text>
<text x="50" y="156" data-at="s1">In our opinion, the financial statements</text>
<text x="50" y="226" data-at="s2" line="s2+0.1">present fairly, in all material respects,</text>
<text x="50" y="296" data-at="s4" line="s4+0.1">the financial position of Bear Co....</text>
<text x="50" y="366" data-at="s5" line="s5+0.3">and the results of its operations</text>
<text x="50" y="436" data-at="s6" line="s6+0.1">and its cash flows...</text>
<text x="50" y="506" data-at="s7" line="s7+0.1">in accordance with... (U.S. GAAP)</text>
</g>
<pointer from="1000 284" to="650 284" class="green" data-at="bsh" bend="0.15" />
<text x="1020" y="296" data-at="bsh" hl="bsh">The balance sheet</text>
<pointer from="1000 390" to="600 356" class="green" data-at="s5+1.2" bend="0.15" />
<pointer from="1000 394" to="420 428" class="green" data-at="s6+0.5" bend="-0.1" />
<text x="1020" y="404" data-at="s5+1.2" hl="s5+1.4">The other statements</text>
--- @wds
# One sentence, and __@ti2 every piece matters__
table The words | What they tell the bank
- @fair __@fair+0.1=line "...present fairly,__ | @nc It does __@nc+0.2=yellow* not say "correct"__
- @mat __@mat+0.1=line in all material respects__... | @sm __@sm+0.6* Small mistakes__ may still be there
- @acc __@acc+0.1=line in accordance with__..." | @full __@us* U.S. GAAP__, written out in full
--- @names
# A clean opinion __@ti3 has three names__
cards h=210
- @unm ![tagged-tents] __@unm+0.1* Unmodified__ ;; The AICPA's word
- @unq ![shareholders] __@unq+0.8* Unqualified__ ;; The PCAOB's word
- @cln ![report] __@cln+0.6* Clean__ ;; Everybody's word
```

Picture the banker with Bear's report. Their first question is, [ti1] what did you conclude? [op] So the opinion goes first. It names [co] the company. It names [st] every statement that we audited, and [dt] the dates that they cover. [each] Now, each statement [tj] has its own. [bs] The balance sheet is for [bs2] one day, December 31. [is] The others, like the income statement, are for [is2] the whole year. [nt] And the notes count, too. They're [nt2] part of the statements. [sen] Then comes the sentence that [ti4] the whole audit was for. [s1] In our opinion, the statements [s2] present fairly, in all material respects, [s4] the company's financial position. That's [bsh] the balance sheet. [s5] Then the results of its operations, [s6] and its cash flows, [s7] and all of it in accordance with U.S. GAAP. [wds] It's one long sentence, and [ti2] every piece of it matters. [fair] "Present fairly." [nc] That isn't the same as "correct." [mat] "In all material respects." [sm] So there may be some small mistakes in there, and that's fine. [acc] And "in accordance with." Fair by whose rules? [full] The report has to name them. For Bear, that's [us] U.S. GAAP, written out in full. [names] An opinion like this one [ti3] has three names. The AICPA calls it [unm] unmodified. The PCAOB calls it [unq] unqualified. And everybody else just calls it [cln] clean. They all mean the same thing.

## Why should I believe you? (basis)

```screen
# "Why should I __@ti1 believe you__?"
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" class="ax">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" hl="bas*">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" />
<text x="40" y="358" class="ax">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" class="ax">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" class="ax">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" class="ax">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" class="ax">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" class="ax">Signature, city and state, and date</text>
</g>
[right]
big @aft It __@aft+0.2* always comes right after__ // the opinion
text @thr And it gives // __@thr+0.7 three reasons__
--- @r1
# Three reasons to believe an opinion
cards h=230
- @r1 ![law-books] __@r1+0.5 The rules__ ;; __@gaas Generally accepted // auditing standards__ // (GAAS)
- @r2 ![scale] __@in2 Independence__ ;; And our __@eth other // ethical duties__
- @r3 ![filing-cabinet] __@r3+0.6 Our evidence__ ;; __@suf* Sufficient // and appropriate__
```

The next question is, [ti1] why should I believe you? [bas] That's the basis for opinion. It [aft] always comes right after the opinion, [thr] and it gives three reasons. [r1] We followed the auditing rules. For Bear, those are [gaas] generally accepted auditing standards, or GAAS. [r2] We have to be [in2] independent of Bear, and meet [eth] our other ethical duties. [r3] And we believe that our evidence is [suf] sufficient and appropriate. In other words, there's enough of it, and it's good enough.

## Sections that come and go (gap)

```screen
# Some sections __@ti1 only show up sometimes__
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" class="ax">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" class="ax">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" hl="gp*">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" class="ax">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" class="ax">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" class="ax">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" class="ax">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" class="ax">Signature, city and state, and date</text>
</g>
[right]
image signpost 1:1 w=330
text @gp They go __@gp+0.9 right after the basis__
text @wo Wikipedia's __@om "Other Matter"__ // is one of these
--- @gc
# What can go there, __@ti2 and when__
cards h=210
- @gc ![hourglass] __@gc+0.3 Going concern__ ;; __@las* Substantial doubt__ // that it can // stay in business
- @kam ![search] __@kam+0.1 Key audit matters__ ;; What mattered most // in the audit. __@opt* Optional // for a nonissuer__
- @eom ![notes] __@eom+0.3 Emphasis of matter__ ;; Something __@nte* in the // notes__ that readers // should not miss
--- @later
# A few come __@tk near the end__
[left 38]
image three-folders 1:1 w=440
[right]
big @sup After the auditor's own section
list plain
- @sup A report on __@sup+0.3 supplementary information__
- @oth A report on __@oth+0.3 other information__, // such as the rest of an annual report
text @none Bear Co. __@nn=yellow* needs none of these__
```

What comes next depends on the client. [gp] Right after the basis, there's a place for sections that [ti1] only show up sometimes. [wo] That's where Wikipedia's report had [om] "Other Matter." [gc] Here's what else can go there. If there's [las] substantial doubt that the company can stay in business, that's a going concern section. [kam] Key audit matters are the things that mattered most in the audit. For a nonissuer, they're [opt] optional. You'll only see them if the client hired us to report them, or if a law says so. [eom] And an emphasis of matter points readers to something [nte] in the notes that they shouldn't miss. [ti2] So each one needs a reason to be there. [later] A few others come [tk] near the end, after our own section. [sup] One reports on supplementary information, like an extra schedule. [oth] And one reports on other information, like the rest of an annual report. [none] Bear [nn] doesn't need any of these, so we go on.

## Whose numbers are these? (mgmt)

```screen
# __@ti1 "Whose numbers__ are these?"
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" class="ax">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" class="ax">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" class="ax">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" hl="mg*">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" hl="mg*">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" />
<text x="40" y="562" font-weight="500" class="ax">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" class="ax">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" class="ax">Signature, city and state, and date</text>
</g>
[right]
big @no Not ours. They are __@mgs* management's__
list numbers
- @j1 It __@j1+0.2 prepares the statements__, // and presents them fairly
- @j2 It __@j2+0.2 sets up internal control__, // and keeps it working
- @j3 It asks if the company // can __@yr last another year__
--- @yr2
# Management __@ti2 looks a year ahead__
[left 38]
image telescope 5:4 w=520
[right]
big @frm One year from the day the statements // are __@avl* available to be issued__
text @dbt Is there __@dbt+0.6 substantial doubt__ that // Bear Co. can stay in business?
```

The next question is easy to get wrong. [ti1] Whose numbers are these? A lot of people think that the auditor prepared them. [no] No. They're [mgs] management's. [mg] So management gets its own section, with three jobs. [j1] It prepares the statements, and presents them fairly. [j2] It sets up internal control, and keeps it working. [j3] And it has to ask whether the company can [yr] last another year. [yr2] So management [ti2] looks a year ahead, [frm] starting from the day that the statements are [avl] available to be issued, [dbt] and decides if there's substantial doubt.

## What did you do? (auditor)

```screen
# "And __@ti1 what did you do__?"
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" class="ax">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" class="ax">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" class="ax">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" class="ax">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" class="ax">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" hl="au*">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" hl="au*">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--quiet)" opacity="0.4" />
<text x="40" y="702" class="ax">Signature, city and state, and date</text>
</g>
[right]
big @goal Our goal: __@ra* reasonable assurance__
list
- @jud We use __@jud+0.2 judgment and skepticism__
- @rsk We __@rsk+0.2 look for risks, and test__
- @gov We report to __@tel those charged // with governance__
--- @scale
# __@ti2 How sure__ is "reasonable"?
svg h=330
<path class="gr" d="M0 0" />
<rect x="0" y="150" width="1560" height="4" rx="2" fill="var(--ahead)" /><rect x="0" y="136" width="4" height="32" rx="2" fill="var(--ahead)" /><rect x="1556" y="136" width="4" height="32" rx="2" fill="var(--ahead)" />
<text x="0" y="224" class="ax">None</text>
<g data-at="rev"><circle cx="640" cy="152" r="11" fill="currentColor" /><text x="640" y="96" text-anchor="middle" font-weight="500" hl="rev+0.2">A review</text><text x="640" y="224" text-anchor="middle">Limited</text></g>
<g data-at="aud"><circle cx="1240" cy="152" r="11" fill="var(--green)" /><text x="1240" y="96" text-anchor="middle" font-weight="500" hl="aud+0.2">An audit</text><text x="1240" y="224" text-anchor="middle" hl="hi*">High</text></g>
<text data-at="abs" x="1560" y="224" text-anchor="end" hl="abs+0.5=yellow">Absolute</text>
text @hi "...a __@hi2=line high level of assurance__ but is not absolute assurance // and therefore is __@ng=line not a guarantee__..."
--- @not
# What a clean report __@ti3 does not tell the bank__
[left 38]
image hidden-bills 1:1 w=480
[right]
big @not It does not say that
list
- (x@n1) @n1 __@n1+0.4=yellow Every number__ is right
- (x@n2) @n2 There is __@n2+0.5=yellow no fraud__. People hide it, // so it is __@hard* harder to find__ than a mistake
- (x@n3) @n3 Bear Co. __@n3+0.8=yellow can pay back__ the loan
```

[ti1] And what did you do? [au] That's our own section, and it's the longest one. [goal] Our goal is [ra] reasonable assurance that the statements have no material misstatement. The section describes the work. [jud] We use our judgment, and stay skeptical. [rsk] We look for risks, and we test. [gov] And we report what we find to the people who oversee Bear. The exam says [tel] "those charged with governance." [scale] So [ti2] how sure is "reasonable"? [rev] A review only gives limited assurance. [aud] An audit gives a lot more. [hi] The report calls it [hi2] "a high level of assurance." [abs] But it isn't absolute. The report says that it's [ng] "not a guarantee." [not] So here's what a clean report [ti3] doesn't tell the bank. [n1] It doesn't say that every number is right. [n2] It doesn't say that there's no fraud. When people hide something, it's [hard] harder to find than a mistake. [n3] And it doesn't say that Bear can pay back the loan.

## Two topics, both sections (both)

```screen
# Two topics are __@ti1 in both sections__
buckets h=190
- ![gear-shop] Management
  - @icm __@icm+0.4* Runs__ internal control
  - @gcm __@gcm+0.2* Evaluates__ going concern first
- ![signs-report] The auditor
  - @ica __@ica+0.2* Studies__ internal control, // and gives __@nop=yellow* no opinion__ on it
  - @gca Reaches __@gca+0.6* its own conclusion__ // on going concern
--- @try
# Read one line, and __@ti2 name the section__
table From the report | Where it belongs
- @l1 "...required to be __@l1+0.6=line independent__..." | @a1 __@a1+0.1 Basis for Opinion__
- @l3 "...__@l3+0.1=line maintenance__ of internal control..." | @a3 __@a3+0.1 Management's section__
- @l4 "...__@l4+0.2=line no such opinion__ is expressed." | @a4 __@a4+0.1* The auditor's section__
text @icx That is, no opinion on __@icx+0.1 internal control__
```

[ti1] Two topics show up in both of those sections, so look at who's doing what. [icm] Management runs internal control. [ica] We study it, so we know what to test, and we say that we [nop] don't give an opinion on it. [gcm] And management evaluates going concern first. [gca] Then we reach our own conclusion. [try] So say that you're given one line from Bear's report, and you have to [ti2] name the section. [l1] "Required to be independent." That's a reason to believe us, so it's in [a1] the basis for opinion. [l3] "Maintenance of internal control." That's a job, and it's [a3] management's. [l4] And, "no such opinion is expressed." This one fools people. The opinion that we don't give is [icx] the one on internal control. So it's in [a4] our section, and not in the opinion.

## The date at the bottom (date)

```screen
# "When did you __@ti1 stop looking__?"
[left 44]
svg h=744
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="686" height="740" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="343" y="44" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M40 60H646" />
<text x="343" y="100" text-anchor="middle" font-weight="500" class="ax">Independent Auditor's Report</text>
<text x="40" y="154" font-weight="500" class="ax">Opinion</text>
<rect x="40" y="180" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="196" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="256" font-weight="500" class="ax">Basis for Opinion</text>
<rect x="40" y="282" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="298" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="358" class="ax">Other sections, if they apply</text>
<text x="40" y="424" font-weight="500" class="ax">Responsibilities of Management</text>
<text x="40" y="460" font-weight="500" class="ax">for the Financial Statements</text>
<rect x="40" y="486" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="502" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="562" font-weight="500" class="ax">Auditor's Responsibilities for the</text>
<text x="40" y="598" font-weight="500" class="ax">Audit of the Financial Statements</text>
<rect x="40" y="624" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="640" width="520" height="7" rx="3.5" fill="var(--line)" />
<text x="40" y="702" hl="en*">Signature, city and state, and date</text>
</g>
[right]
image signs-report 1:1 w=360
list tight
- @sig __@fir* The firm__ signs, not one partner
- @cit Then __@cit+0.3 the city and state__
- @dat And __@dat+0.2 the date__
--- @wait
# The date waits for __@ti5 three things__
cards h=210
- @w1 ![workpaper-review-notes] __@w1+0.4 The files__ ;; Somebody has // __@w1b* reviewed them__
- @w2 ![notes] __@w2+0.3 The statements__ ;; They are finished, // __@w2b* notes included__
- @w3 ![signing] __@w3+0.3 Management__ ;; It __@w3b* takes // responsibility__ // for them
--- @tl
# Which day __@ti2 goes on Bear Co.'s report__?
timeline -1.6..11.6 pad=0
- year gray -1.6..0 Year 2
- year gray 0..11.6 Year 3
- 0 w=300 December 31 ;; Year-end
- @m2 3.2 w=300 __@m2+0.1 March 2__ ;; The files are reviewed
- @m5 6.4 w=380 __@m5+0.1 March 5__ ;; Statements done, // and management // takes responsibility
- @m12 10 w=330 __@m12+0.2 March 12__ ;; The board gets the report
big @ans The report is dated __@d5* March 5__
text @all No earlier than the day we have // __@alh* sufficient appropriate evidence__
--- @reach
# What the date __@tm tells the reader__
timeline -1.6..11.6 pad=0
- year gray -1.6..0 Year 2
- year gray 0..11.6 Year 3
- 0 w=300 December 31 ;; Year-end
- @stp 5 w=330 March 5 ;; Report date
- @m9 7.6 w=330 __@m9+0.2 March 9__ ;; A flood
- 10 w=330 March 12 ;; The board gets the report
- @stp span green 0..5 We look for later events
- @sto span gray 5..10 We have __@sto+0.5=yellow stopped__
text @cov So this report __@cov=yellow* does not cover the flood__
--- @two
# Sometimes there are __@ti3 two dates__
[left 38]
image calendar 1:1 w=440
[right]
big @dd "March 5, except for Note 15, as to // which the date is __@dd2=line March 10__"
text @dn We checked __@dn3 that one note__ later, // and __@nel* nothing else__
```

[en] Only the bottom is left. [sig] The [fir] firm signs it, not one partner. [cit] Then come the city and state, [dat] and the date. And that date answers the last question: [ti1] when did you stop looking? We stop when our evidence is complete, and [wait] for that, [ti5] three things have to be done. [w1] Somebody has [w1b] reviewed our files. [w2] The statements are finished, [w2b] and that includes the notes. [w3] And management has told us that it [w3b] takes responsibility for them. [tl] So [ti2] which day goes on Bear's report? [m2] On March 2, all of our files had been reviewed. [m5] On March 5, the statements were done, and management took responsibility for them. [m12] And on March 12, the board got the report. [ans] The date is [d5] March 5, when the last of the three was done. [all] The rule is that it can't be any earlier than the day when we have [alh] sufficient appropriate evidence. The day we hand it over isn't the one to use. [reach] So here's what the date [tm] tells the reader. [stp] Up to March 5, we were looking for things that happened after year-end. [sto] After that, we stopped. So if there's a flood on [m9] March 9, this report [cov] doesn't cover it. [two] Unless you see [ti3] two dates. [dd] Say that Bear adds a note about the flood before the report goes out. We can keep March 5, and put [dd2] March 10 on that one note. [dn] It tells the reader that we checked [dn3] that note later, and [nel] nothing else.

## A date that came too soon (soon)

```screen
# In 2015, a college needed a report __@ti1 that same day__
[left 38]
image rushed-report 1:1 w=500
[right]
big __@ny A college__ in New York, // November 30, 2015
list plain
- @opn The auditors __@opn+0.4=yellow still had questions__
- @out The report went out __@aft2 that afternoon__
- @cle And it was __@cle+0.3 clean__
--- @sec
# What the SEC found __@ti2 in the files__
[left 38]
image no-review 1:1 w=440
[right]
list plain
- @thr About __@thr+0.2 a third of the audit files__ showed // no sign of being prepared or reviewed
- @net Net assets were __@mil=yellow $33.8 million too high__
- @wd A year later, the firm __@wd2* took back its opinion__
small @sec SEC, administrative order of February 23, 2021 (Release No. 34-91185)
```

Here's what can happen when the date comes too soon. On November 30, 2015, [ny] a college in New York needed audited statements for its bank [ti1] that same day. [opn] Its auditors still had open questions. [out] The report went out [aft2] that afternoon, [cle] and it was clean. [sec] Later, [ti2] the SEC looked into it. [thr] It found that about a third of the audit files showed no sign that anybody had prepared or reviewed them. [net] The college's net assets were [mil] $33.8 million too high, because somebody there had hidden its bills and taxes. [wd] And a year after the report, the audit firm [wd2] took back its opinion.

## The whole report (recap)

```screen
# Every part answers a question
recap
- @r1 :file-check: Opinion | __@z1* What did you conclude__?
- @r2 :folder-check: Basis | __@z2* Why should I believe you__?
- @r3 :list-plus: Other sections | __@z3* Only when they apply__
- @r4 :building-2: Management | __@z4* Whose numbers__ are these?
- @r5 :search: The auditor | __@z5* What did you do__, and what can't you promise?
- @r6 :calendar-check: The date | __@z6* When__ did you have all of your evidence?
```

So here's the whole report, from the top. [r1] The opinion says [z1] what you concluded. [r2] The basis comes right after it, and says [z2] why anybody should believe you. [r3] Then the other sections, [z3] only when they apply. [r4] Management's section says [z4] whose numbers these are. [r5] The auditor's says [z5] what you did, and what you can't promise. [r6] And the date says [z6] when you had all of your evidence.

## Where to go next (outro)

[links] If you ever lose the order, think of the banker, and what they'd ask you next. [next] In the next video, we'll build the same report for a public company, and that one has to say what the hardest part of the audit was. [date] Try explaining today's idea to somebody before then.
