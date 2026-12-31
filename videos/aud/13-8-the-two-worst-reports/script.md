---
number: 13.8
title: The two worst reports
subtitle: An adverse opinion and a disclaimer, line by line
bear: biplane
voice: Rob
spoken: shine
strip: Adverse | Disclaimer | AICPA vs. PCAOB | Exam traps
links: Sample Audit Reports: the chapter, practice questions, and simulations
---

## Opposite problems at the bottom (hook)

```screen
# Both sit at the __@ti1 bottom of the scale__
[left 38]
image adverse-vs-disclaimer-twin 1:1 w=480
[right]
big @both Two pervasive reports
list plain
- @ad __@ad+0.4* Adverse opinion__ ;; We know the statements // __@ad2=yellow are wrong__
- @di __@di+0.4* Disclaimer of opinion__ ;; We __@di2=yellow could not find out__
--- @why
# The same reach, and __@ti2 opposite causes__
cards h=240
- @c1 ![torn-report] Adverse ;; __@c1b* Material and pervasive__ // misstatement
- @c2 ![scope-limitation-locked-door] Disclaimer ;; __@c2b* Material and pervasive__ // lack of evidence
text @mix Mixing up their words costs __@mix2=yellow easy exam points__
--- @sig
# Four signals __@ti3 spot them in seconds__
table Check this line | Adverse opinion | Disclaimer
- @s1 Opening words | __@s1a=line "We have audited"__ | __@s1b=line "We were engaged to audit"__
- @s2 Conclusion | __@s2a=line "do not present fairly"__ | __@s2b=line "do not express an opinion"__
- @s3 Evidence sufficient? | __@s3a* Yes__ | __@s3b=yellow* No__
- @s4 KAMs or CAMs? | __@s4a=yellow* No__ | __@s4b=yellow* No__
```

An adverse opinion and a disclaimer sit at [ti1] the bottom of the reporting scale. [both] Both happen when a problem is material and pervasive, yet they say opposite things. [ad] An adverse opinion means we finished the audit and know the statements [ad2] are wrong. [di] A disclaimer means we [di2] couldn't find out. [why] They share [ti2] the same reach, with opposite causes. [c1] Adverse answers a [c1b] material and pervasive misstatement. [c2] A disclaimer answers a [c2b] material and pervasive lack of evidence. [mix] Mixing up their wording [mix2] costs easy exam points. [sig] Four quick signals [ti3] spot them in seconds. [s1] Adverse keeps [s1a] "We have audited," while a disclaimer shifts to [s1b] "We were engaged to audit." [s2] Adverse says [s2a] "do not present fairly," while a disclaimer says we [s2b] "do not express an opinion." [s3] Adverse still calls the evidence [s3a] sufficient, while a disclaimer drops that line [s3b] completely. [s4] And both drop key or critical audit matters: [s4a] no on adverse, [s4b] no on a disclaimer. [title] In this video, we'll read [adverse] an adverse report line by line, then [disclaimer] strip down a disclaimer. Next, we'll compare [compare] nonissuer and issuer versions, check [kams] what drops out of both, and finish with [traps] four classic exam traps.

## An adverse report, line by line (adverse)

```screen
strip 1
# Meet __@ti1 Grizzly Timber Inc.__
[left 38]
image office 1:1 w=440
[right]
big @co Grizzly Timber Inc.
list plain
- @lum Sells lumber and // __@lum2 building supplies__
- @non Private company: __@aicpa AICPA__ // auditing standards (__@gaas GAAS__)
--- @sub
# A subsidiary __@ti1b left off the statements__
[left 38]
image two-books 1:1 w=440
[right]
big @cub Cub Credit Corp.
list plain
- @own Wholly owned finance subsidiary // since __@own2 Year 1__
- @cost Carried at cost, // __@noc=yellow* not consolidated__
--- @perv
# Leaving out a subsidiary __@ti2 touches every statement__
[left 52]
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:34px">
<rect x="0" y="0" width="780" height="552" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="58" font-weight="500">Grizzly Timber Inc.</text><path class="gr" d="M40 82H740" />
<text x="40" y="140" class="ax">Balance sheet</text>
<text x="40" y="202" hl="p1=yellow*">Receivables</text>
<text x="40" y="262">Inventory</text>
<text x="40" y="322" hl="p2=yellow*">Subsidiary debt</text>
<text x="40" y="382" hl="p3=yellow*">Stockholders' equity</text>
<text x="40" y="442" hl="p4=yellow*">Cash flows</text>
<text x="410" y="140" class="ax">Income statement</text>
<text x="410" y="202" hl="p5=yellow*">Finance revenue</text>
<text x="410" y="262" hl="p6=yellow*">Interest expense</text>
<text x="410" y="322">Operating wages</text>
<text x="410" y="382" hl="p7=yellow*">Net income</text>
</g>
[right]
note @asc Under ASC 810 ;; A controlled subsidiary // __@asc2* must be consolidated__
note @reach Why it is pervasive ;; Many elements across // __@reach2* every statement__ are wrong
--- @op
# The nonissuer __@ti3 Adverse Opinion__ section
[left 58]
doc Adverse Opinion
- @op1 __@w1=line We have audited__ the financial
- @op1 statements of Grizzly Timber Inc...
- @op2 __@w2=line Because of the significance__ of
- @op3 the matter, they __@w3=line do not present fairly__...
[right]
note @op1 Still "We have audited" ;; The audit __@op1b* was finished__
note @op2 Renamed heading ;; __@op2b* "Adverse Opinion"__
--- @subt
# Two small shifts __@ti3b inside the opinion__
table Watch this phrase | Unmodified opinion | Adverse opinion
- @sw1 Materiality phrase | "in all material respects" | __@drop=yellow* Dropped completely__
- @sw2 Joining the statements | position, __@and1 "and"__ results, // __@and2 "and"__ cash flows | position, __@or1* "or"__ results, // __@or2* "or"__ cash flows
text @none None of the statements is __@none2* fairly presented__
--- @bas
# The __@ti4 Basis for Adverse Opinion__ section
[left 58]
doc Basis for Adverse Opinion
- @b1 Left out Cub Credit Corp. (carried at cost)...
- @b2 Effects __@b2a=line have not been determined__.
- @b3 Audited under GAAS; evidence is
- @b4 __@b4a=line sufficient and appropriate__ for __@b4b=line adverse__ opinion.
[right]
note @b2 No dollar total? ;; Still adverse: state // __@b2c* not determined__
note @b4 Strong evidence ;; Proof that // __@b4c* statements fail__
--- @stay
# What __@ti5 stays the same__ in an adverse report
strip done 1 @st3 Misstated
cards h=230
- @st1 ![boss] Management's // Responsibilities ;; __@st1b* Completely unchanged__
- @st2 ![audit] Auditor's // Responsibilities ;; __@st2b* Completely unchanged__
text @st3 Only the opinion, its heading, and __@st3b* the basis section__ change
```

Let's follow one client from start to finish. [co] [ti1] Grizzly Timber Inc. [lum] sells lumber and [lum2] building supplies. [non] It's a private company, so our firm, Clover, follows the [aicpa] AICPA's generally accepted auditing standards, or [gaas] GAAS. [sub] Here is the problem: [ti1b] a subsidiary left off the statements. [own] Since [own2] Year 1, Grizzly has owned 100% of [cub] Cub Credit Corp., a customer-financing subsidiary. Management refuses to consolidate it and [cost] [noc] carries it at cost. [perv] [asc] Under ASC 810, a controlled subsidiary [asc2] must be consolidated. Leaving it out [ti2] touches almost every line: [p1] receivables, [p2] debt, [p3] equity, [p4] cash flows, [p5] finance revenue, [p6] interest expense, [p7] and net income. [reach] Spreading across [reach2] every statement makes it material and pervasive. [op] Now read the nonissuer [ti3] Adverse Opinion section. [op1] Even with the [op2b] "Adverse Opinion" heading, the first line still says [w1] "We have audited," because [op1b] we finished the audit. [op2] It says [w2] "because of the significance" of the matter, [op3] the statements [w3] "do not present fairly." [subt] Catch [ti3b] two small shifts inside that sentence. [sw1] First, "in all material respects" is [drop] dropped completely. [sw2] Second, [and1] "and" [and2] "and" turn into [or1] "or" and [or2] "or," [none] because none of the statements is [none2] fairly presented. [bas] Next is [ti4] Basis for Adverse Opinion. [b1] We describe the GAAP departure. [b2] Management never calculated the dollar impact, so we state the effects [b2a] "have not been determined." [b2c] Missing numbers don't make it a disclaimer. [b3] Then we keep the GAAS paragraph, [b4] calling our evidence [b4a] "sufficient and appropriate" for our [b4b] "adverse" opinion. [b4c] We proved the statements fail. [stay] And look at what [ti5] stays the same. [st1] Management's Responsibilities is [st1b] unchanged. [st2] Auditor's Responsibilities is [st2b] unchanged. [st3] Only the opinion, its heading, and [st3b] the basis section change.

## A disclaimer, line by line (disclaimer)

```screen
strip 2
# Flip the facts: __@ti1 uncounted inventory__
[left 38]
image warehouse 1:1 w=440
[right]
big @d1 Missing physical counts
list plain
- @d1b __@d1b+0.3 $9.6 million__ at Year 2 year-end
- @d1c __@d1c+0.3 $8.8 million__ at Year 1 year-end
- @d1d Perpetual records __@d1e=yellow* cannot be verified__
--- @sys
# Plus a __@ti1b broken receivables system__
[left 38]
image servers 1:1 w=440
[right]
big @d2 September, Year 2 rollout
list plain
- @d2b __@d2b+0.3 $7.4 million__ of receivables // full of system errors
- @d2c Management still fixing errors // at __@d2d report date__
- @d3 No other tests can check __@d3b=yellow* either balance__
--- @share
# Over two-thirds of assets __@ti2=yellow cannot be checked__
big Grizzly Timber Inc. total assets, Year 2: __@tot $25.0 million__
stack max=25
- @i1 (hatch) 9.6 __@i1b=yellow $9.6M__ ;; Uncounted // inventory
- @i2 (hatch) 7.4 __@i2b=yellow $7.4M__ ;; Unverified // receivables
- @i3 green 8.0 __@i3b $8.0M__ ;; Verified // assets
text @pct __@pct2* $17.0 million (68%)__ cannot be verified, plus __@inc revenue and cost of sales__
--- @dop
# Nonissuer __@ti3 Disclaimer of Opinion__
[left 58]
doc Disclaimer of Opinion
- @do1 We __@do1a=line were engaged to audit__...
- @do2 __@do2a=line We do not express an opinion__...
- @do3 We __@do3a=line have not been able to obtain__
- @do3 sufficient appropriate evidence...
[right]
note @do1 Never "We have audited" ;; That wording // __@do1b=yellow* overstates work__
note @do2 No opinion at all ;; We have __@do2b* no basis__ // to judge
--- @dbas
# The __@ti4 Basis for Disclaimer__ section
[left 58]
doc Basis for Disclaimer of Opinion
- @db1 No inventory counts ($9.6M and $8.8M)...
- @db2 Broken receivables system ($7.4M)...
- @db3 __@db3a=line Unable to determine__ whether any
- @db3 adjustments were necessary...
[right]
note @db4 Dropped completely ;; No GAAS line, // __@db4a=yellow* no "sufficient"__
note @db5 Why? ;; Would __@db5a=yellow* contradict__ // the disclaimer
--- @daud
# Auditor's Responsibilities __@ti5 shrinks to two paragraphs__
[left 58]
doc Auditor's Responsibilities
- @da1 Conduct an audit under GAAS and report.
- @da2 However, we __@da2a=line were not able to obtain__
- @da2 sufficient appropriate audit evidence...
- @da3 We are __@da3a=line required to be independent__...
[right]
note @da3 Independence moves here ;; GAAS paragraph in // Basis __@da3b* is gone__
note @da4 Cut out completely ;; No assurance text, // no bullets, // __@da4b=yellow* no governance__
--- @dcut
# What stays and what gets cut under __@ti6 GAAS__
strip done 2 @dc4 No evidence
table Nonissuer disclaimer section | Status
- @dc1 Management's Responsibilities | __@dc1b* Stays unchanged__
- @dc2 Independence statement | __@dc2b* Moves__ to Auditor's Responsibilities
- @dc3 Reasonable assurance and bullets | __@dc3b=yellow* Omitted__
- @dc4 Other Information section | __@dc4b=yellow* Precluded__
```

Now flip the facts. Say Grizzly consolidated properly, yet we hit [ti1] uncounted inventory. [d1] Grizzly skipped physical counts at both year-ends: [d1b] $9.6 million at Year 2 [d1c] and $8.8 million at Year 1. [d1d] Its perpetual records [d1e] can't be verified another way. [sys] Add [ti1b] a broken receivables system. [d2] Rolled out in September of Year 2, it produced widespread errors across [d2b] $7.4 million of receivables. [d2c] Management is still fixing them at the [d2d] report date, [d3] and no alternative tests can check [d3b] either balance. [share] Out of [tot] $25.0 million in total assets, [i1] [i1b] $9.6 million in inventory and [i2] [i2b] $7.4 million in receivables [ti2] can't be checked, leaving only [i3] [i3b] $8.0 million verified. [pct] That's [pct2] $17.0 million, or 68% of assets, plus [inc] revenue and cost of sales. The possible effects are material and pervasive, so we disclaim. [dop] Read the nonissuer [ti3] Disclaimer of Opinion section. [do1] The opening shifts to [do1a] "We were engaged to audit," since "We have audited" [do1b] overstates our work. [do2] Next comes [do2a] "We do not express an opinion," because [do2b] we have no basis to judge. [do3] We state we [do3a] "have not been able to obtain" sufficient appropriate evidence. [dbas] Next is [ti4] Basis for Disclaimer of Opinion. [db1] We explain the uncounted inventory [db2] and broken receivables system, [db3] ending with [db3a] "unable to determine" whether adjustments were needed. [db4] Notice what vanishes: no GAAS line and [db4a] no "sufficient and appropriate," [db5] because that would [db5a] contradict the disclaimer. [daud] Now [ti5] Auditor's Responsibilities shrinks to two short paragraphs. [da1] Paragraph one states our duty under GAAS [da2] and explains we [da2a] couldn't get evidence. [da3] Paragraph two states we are [da3a] required to be independent, moved here because the GAAS paragraph in Basis [da3b] is gone. [da4] Reasonable assurance, procedure bullets, [da4b] and the governance line disappear. [dcut] Under [ti6] GAAS, a disclaimer changes more of the report than any other opinion. [dc1] Management's Responsibilities [dc1b] stays unchanged. [dc2] Independence [dc2b] moves to Auditor's Responsibilities. [dc3] Reasonable assurance and bullets are [dc3b] omitted. [dc4] And an Other Information section is [dc4b] precluded.

## Nonissuer vs. issuer reports (compare)

```screen
strip 3
# Adverse opinion: __@ti1 AICPA vs. PCAOB__
svg h=590
<g style="font-family:'Source Serif 4',serif;font-size:29px">
<rect x="0" y="0" width="700" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="350" y="42" text-anchor="middle" class="ax" data-at="na0">Nonissuer (AICPA / GAAS)</text>
<path class="gr" d="M36 58H664" />
<text x="36" y="102" font-weight="500" hl="na1*">Adverse Opinion</text>
<rect x="36" y="124" width="628" height="7" rx="3.5" fill="var(--line)" />
<text x="36" y="184" font-weight="500" hl="na2*">Basis for Adverse Opinion</text>
<text x="36" y="226" class="ax" data-at="na2b">Explains departure + GAAS + "sufficient"</text>
<rect x="36" y="248" width="580" height="7" rx="3.5" fill="var(--line)" />
<text x="36" y="314" font-weight="500">Responsibilities of Management</text>
<rect x="36" y="336" width="580" height="7" rx="3.5" fill="var(--line)" />
<text x="36" y="402" font-weight="500">Auditor's Responsibilities</text>
<rect x="36" y="424" width="580" height="7" rx="3.5" fill="var(--line)" />
<text x="36" y="492" class="ax">No Key Audit Matters</text>
<rect x="820" y="0" width="700" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1170" y="42" text-anchor="middle" class="ax">Issuer (PCAOB)</text>
<path class="gr" d="M856 58H1484" />
<text x="856" y="102" font-weight="500" hl="ia1*">Opinion on the Financial Statements</text>
<text x="856" y="144" class="ax" data-at="ia1b">"do not present fairly... or... or..."</text>
<rect x="844" y="170" width="652" height="84" rx="8" fill="var(--tint)" data-at="ia2" />
<text x="864" y="206" font-weight="500" data-at="ia2" hl="ia2b*">Paragraph right after opinion</text>
<text x="864" y="242" class="ax" data-at="ia2">Explains the GAAP departure</text>
<text x="856" y="308" font-weight="500" hl="ia3*">Basis for Opinion</text>
<text x="856" y="350" class="ax" data-at="ia3">Unchanged: keeps "reasonable basis"</text>
<rect x="856" y="372" width="580" height="7" rx="3.5" fill="var(--line)" />
<text x="856" y="440" class="ax" data-at="ia4" hl="ia4b=yellow*">No Critical Audit Matters</text>
<text x="856" y="502" class="ax">Signature, tenure, city, and date</text>
</g>
--- @idisc
# Disclaimer: __@ti2 AICPA vs. PCAOB__
svg h=590
<g style="font-family:'Source Serif 4',serif;font-size:29px">
<rect x="0" y="0" width="700" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="350" y="42" text-anchor="middle" class="ax">Nonissuer (AICPA / GAAS)</text>
<path class="gr" d="M36 58H664" />
<text x="36" y="102" font-weight="500">Disclaimer of Opinion</text>
<text x="36" y="144" class="ax">"were engaged to audit" + no opinion</text>
<text x="36" y="204" font-weight="500">Basis for Disclaimer of Opinion</text>
<text x="36" y="246" class="ax">Reasons only; no GAAS paragraph</text>
<text x="36" y="310" font-weight="500">Responsibilities of Management</text>
<text x="36" y="374" font-weight="500">Auditor's Responsibilities</text>
<text x="36" y="416" class="ax">Two short paragraphs + independence</text>
<text x="36" y="492" class="ax">No KAMs, no Other Information</text>
<rect x="820" y="0" width="700" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1170" y="42" text-anchor="middle" class="ax">Issuer (PCAOB)</text>
<path class="gr" d="M856 58H1484" />
<text x="856" y="100" font-weight="500" hl="id1*">Disclaimer of Opinion on</text>
<text x="856" y="136" font-weight="500" hl="id1*">the Financial Statements</text>
<text x="856" y="178" class="ax" data-at="id1b">"were engaged to audit" + no opinion</text>
<rect x="844" y="202" width="652" height="82" rx="8" fill="var(--tint)" data-at="id2" />
<text x="864" y="238" font-weight="500" data-at="id2" hl="id2b*">Paragraph right after disclaimer</text>
<text x="864" y="272" class="ax" data-at="id2">Explains all substantive reasons</text>
<text x="856" y="338" font-weight="500" hl="id3*">Basis for Disclaimer of Opinion</text>
<text x="856" y="380" class="ax" data-at="id3">Only management duty, PCAOB</text>
<text x="856" y="416" class="ax" data-at="id3">registration, and independence</text>
<text x="856" y="476" class="ax" data-at="id4" hl="id4b=yellow*">No audit procedures described</text>
<text x="856" y="528" class="ax">No CAMs; keeps signature and tenure</text>
</g>
--- @hdr
# Watch the __@ti2b PCAOB heading__ trap
cards h=230
- @hd1 ![torn-report] Issuer adverse ;; Keeps __@hd1b* "Opinion on the // Financial Statements"__
- @hd2 ![scope-limitation-locked-door] Issuer disclaimer ;; Renames to __@hd2b* "Disclaimer of // Opinion on..."__
text @hd3 Both still put reasons __@hd3b* right after__ the opinion or disclaimer
--- @grid
# Put both reports __@ti3 side by side__
table tight Feature | Adverse | Disclaimer
- @g1 Opening line | "We have audited" | __@g1b* "We were engaged to audit"__
- @g2 Nonissuer reasons | Basis for Adverse | Basis for Disclaimer
- @g3 Issuer reasons | __@g3a* After opinion__ | __@g3b* After disclaimer__
- @g4 Procedures & evidence | __@g4a* Kept__ (finished) | __@g4b=yellow* Omitted__ (no basis)
--- @sec
# Why you rarely see them __@ti4 in a Form 10-K__
strip done 3 @sc2 Both rulebooks
[left 38]
image pcaob-board 1:1 w=440
[right]
big @sc1 The exam tests __@sc1b PCAOB wording__
list plain
- @sc2 In practice, SEC staff generally // __@sc2b=yellow* rejects__ adverse or disclaimed filings
- @sc3 Issuers fix the problem to earn // an __@sc3b unqualified report__
```

Now suppose Grizzly Timber were an issuer under [ti1] PCAOB standards, the Public Company Accounting Oversight Board. [na0] Watch the adverse layout shift. On the left, the nonissuer report uses [na1] Adverse Opinion and [na2] Basis for Adverse Opinion, [na2b] keeping GAAS and sufficient evidence. On the right, the issuer report keeps [ia1] Opinion on the Financial Statements, [ia1b] saying "do not present fairly... or... or." [ia2] Instead of renaming the basis section, PCAOB places the departure in [ia2b] a paragraph right after the opinion. [ia3] Basis for Opinion stays unchanged, keeping "reasonable basis," [ia4] and [ia4b] Critical Audit Matters drops out. [idisc] Now compare [ti2] the disclaimer. Under PCAOB rules, the issuer report renames its first heading to [id1] Disclaimer of Opinion on the Financial Statements, [id1b] opening with "We were engaged to audit." [id2] The reasons sit in [id2b] a paragraph right after the disclaimer. [id3] Next comes Basis for Disclaimer of Opinion, keeping only management's duty plus PCAOB registration and independence. [id4] Why leave out [id4b] audit procedures? Describing them could overshadow the disclaimer. [hdr] Catch that [ti2b] PCAOB heading trap. [hd1] An issuer adverse report keeps [hd1b] "Opinion on the Financial Statements." [hd2] An issuer disclaimer renames it to [hd2b] "Disclaimer of Opinion." [hd3] Yet both put reasons [hd3b] right after the first paragraph. [grid] Put both [ti3] side by side. [g1] Only a disclaimer says [g1b] "We were engaged to audit." [g2] Nonissuer reports explain reasons in renamed basis sections; [g3] issuer reports put them [g3a] after the opinion [g3b] or after the disclaimer. [g4] Audit procedures and sufficient evidence are [g4a] kept on adverse and [g4b] omitted on a disclaimer. [sec] Why are both rare [ti4] in a Form 10-K? [sc1] The exam tests [sc1b] PCAOB wording, [sc2] yet SEC staff generally [sc2b] rejects adverse or disclaimed filings, [sc3] so issuers resolve the problem for an [sc3b] unqualified report.

## What drops out of both (kams)

```screen
# Two sections that __@ti1 disappear at the bottom__
buckets h=190
- @k1 ![magnifier] Key audit matters (KAMs)
  - @k1a Nonissuers under __@k1b AICPA__ rules
  - @k1c Reported __@k1d* only if engaged__
- @k2 ![three-gates] Critical audit matters (CAMs)
  - @k2a Issuers under __@k2b PCAOB__ rules
  - @k2c __@k2d* Required__ for most issuers
--- @ktab
# Which opinions __@ti2 keep them__, and which drop them?
table tight Opinion | Nonissuer KAMs (AICPA) | Issuer CAMs (PCAOB)
- @t1 Clean | If engaged | Required
- @t2 Qualified | __@t2a* If engaged__ | __@t2b* Required__
- @t3 Adverse | __@t3a=yellow* Not permitted__ | __@t3b=yellow* Not required__
- @t4 Disclaimer | __@t4a=yellow* Not permitted__ | __@t4b=yellow* Not required__
--- @kwhy
# Why __@ti3 KAMs and CAMs__ are left out
[left 38]
image filing-cabinet 1:1 w=440
[right]
note @kw1 With an adverse opinion ;; The statements as a whole // __@kw1b=yellow do not present fairly__
note @kw2 With a disclaimer ;; Listing matters could imply // __@kw2b=yellow* more evidence than obtained__
text @kw3 Under GAAS, KAMs stay out even if engaged, // __@kw3b* unless law or regulation requires them__
--- @oi
# One more cut in a __@ti4 nonissuer disclaimer__
[left 38]
image notes-check 1:1 w=440
[right]
big @oi1 No Other Information section
list plain
- @oi2 Suppose Grizzly Timber Inc. prints // a __@oi2b president's letter__ in its annual report
- @oi3 Under GAAS, a disclaimer __@oi3b=yellow* precludes__ // an Other Information section
- @oi4 Adding one could __@oi4b overshadow__ // the disclaimer of opinion
```

Now look at [ti1] two sections that vanish from both reports. [k1] For private companies under [k1b] AICPA rules, [k1a] key audit matters, or KAMs, appear [k1c] [k1d] only if the firm is engaged to report them. [k2] For public companies under [k2b] PCAOB rules, [k2a] critical audit matters, or CAMs, are [k2c] [k2d] required for most issuers. [ktab] Which opinions [ti2] keep them? [t1] Clean reports keep them. [t2] Qualified reports still keep them: [t2a] if engaged for a nonissuer, [t2b] and required for an issuer. [t3] On an adverse opinion, KAMs are [t3a] not permitted under AICPA rules, and CAMs are [t3b] not required under PCAOB rules. [t4] On a disclaimer, the same holds: [t4a] not permitted for KAMs, [t4b] not required for CAMs. [kwhy] Why drop [ti3] KAMs and CAMs? [kw1] With an adverse opinion, the statements as a whole [kw1b] fail, so spotlighting one estimate distracts readers. [kw2] With a disclaimer, listing individual areas could imply [kw2b] more evidence than we got. [kw3] Under GAAS, KAMs stay out even if engaged, [kw3b] unless law or regulation requires them. [oi] And remember [ti4] one more cut in a nonissuer disclaimer. [oi1] Suppose [oi2] Grizzly prints a [oi2b] president's letter in its annual report. [oi3] Under GAAS, a disclaimer [oi3b] precludes an Other Information section, [oi4] so nothing can [oi4b] overshadow the disclaimer.

## Four traps on the exam (traps)

```screen
strip 4
# First, trace the __@ti1 two-question split__
fork
- @f1 Do we have __@f1b sufficient appropriate evidence__? ;; If not, the problem is scope | @f2 No > Material and pervasive: __@f2b* Disclaimer__
- @f3 Are the statements __@f3b materially and pervasively misstated__? ;; GAAP departure across statements | @f4 No > Qualified or clean
- @f5 (end) __@f5b* Adverse opinion__
--- @tr1
# Trap 1: __@ti2=yellow never disclaim__ a known misstatement
[left 38]
image tilted-scale 1:1 w=440
[right]
note @x1 The exam setup ;; Grizzly Timber Inc. breaks GAAP // across the statements and // __@x1b refuses to fix it__
note @x2 The wrong instinct ;; "We can't sign off, so disclaim"
text @x3 Saying "we can't tell" when you __@x3b* know it is wrong__ // __@x3c=yellow* misleads readers__
--- @tr2
# Trap 2: __@ti3 unquantified effects__ are still adverse
[left 38]
image notes 1:1 w=440
[right]
note @y1 The exam setup ;; Management never calculated // the dollar impact of leaving out // __@y1b Cub Credit Corp.__
note @y2 The right report ;; Still an __@y2b* adverse opinion__
text @y3 Basis for Adverse Opinion states the effects // __@y3b* have not been determined__
--- @tr3
# Trap 3: __@ti4 client-imposed__ restrictions (issuer)
[left 38]
image cabinet-guard 1:1 w=440
[right]
big @z1 Public company (PCAOB)
list plain
- @z1a Management bars access to // __@z1b material records__ or counts
- @z1c Significant client restriction: auditor // generally __@z1d=yellow* disclaims an opinion__
--- @tr3b
# Client-imposed restrictions: __@ti4b nonissuer steps__
svg h=390
<trail y="140" stops="n1 160, n2 555, n3 950, n4 1345" />
<g data-at="n1"><icon name="message-circle" x="160" y="54" size="56" /><text x="160" y="216" text-anchor="middle" font-weight="500" hl="n1b">Ask management</text><text x="160" y="272" text-anchor="middle" class="ax">Remove the<tspan x="160" dy="46">restriction</tspan></text></g>
<g data-at="n2"><icon name="users" x="555" y="54" size="56" /><text x="555" y="216" text-anchor="middle" font-weight="500" hl="n2b">Tell governance</text><text x="555" y="272" text-anchor="middle" class="ax">If management<tspan x="555" dy="46">refuses</tspan></text></g>
<g data-at="n3"><icon name="search" x="950" y="54" size="56" /><text x="950" y="216" text-anchor="middle" font-weight="500" hl="n3b">Try alternatives</text><text x="950" y="272" text-anchor="middle" class="ax">Other audit<tspan x="950" dy="46">procedures</tspan></text></g>
<g data-at="n4"><icon name="file-x" x="1345" y="54" size="56" /><text x="1345" y="216" text-anchor="middle" font-weight="500" hl="n4b*">Disclaim</text><text x="1345" y="272" text-anchor="middle" class="ax">Or withdraw:<tspan x="1345" dy="46">auditor's choice</tspan></text></g>
text @gn Under AICPA rules (GAAS), __@gn2* disclaiming or withdrawing__ is the auditor's choice
--- @tr4
# Trap 4: __@ti5=yellow never put scope limits__ in a footnote
strip done 4 @w3 Cleared
[left 38]
image report 1:1 w=440
[right]
note @w1 The client's request ;; "Explain the missing counts // __@w1b=yellow in Note 12__ instead of your report"
note @w2 The PCAOB and GAAS rule ;; Explaining audit scope is // __@w2b* the auditor's job__, not management's
text @w3 The reasons belong __@w3b* in the auditor's report__, // never in the notes
```

Finish with four exam traps. [f1] First, trace [ti1] the two-question split. Do we have [f1b] sufficient appropriate evidence? [f2] If not, and the possible effects are material and pervasive, issue a [f2b] disclaimer. [f3] If we do have evidence and the statements are [f3b] materially and pervasively misstated, [f4] it isn't qualified or clean; [f5] it's an [f5b] adverse opinion. [tr1] Trap one: [ti2] never disclaim a known misstatement. [x1] Grizzly breaks GAAP across the statements and [x1b] refuses to fix it. [x2] Don't think "I can't sign off, so I'll disclaim." [x3] Saying "we can't tell" when you [x3b] know they're wrong [x3c] misleads readers. [tr2] Trap two: [ti3] unquantified effects are still adverse. [y1] Management never computed consolidation numbers for [y1b] Cub Credit. [y2] The opinion stays [y2b] adverse, [y3] and Basis for Adverse Opinion states the effects [y3b] have not been determined. [tr3] Trap three: [ti4] client-imposed restrictions. [z1] For an issuer under PCAOB standards, [z1a] if management blocks access to [z1b] material records or counts, [z1c] the auditor generally [z1d] disclaims an opinion. [tr3b] For a nonissuer, follow [ti4b] four steps. [n1] [n1b] Ask management to remove the restriction. [n2] If it refuses, [n2b] tell those charged with governance. [n3] [n3b] Try alternative procedures. [n4] If pervasive gaps remain, [n4b] disclaim or withdraw. [gn] Under AICPA rules, GAAS makes [gn2] disclaiming or withdrawing the auditor's choice. [tr4] Trap four: [ti5] never put scope limits in a footnote. [w1] Management asks to explain missing counts [w1b] in Note 12 instead of your report. [w2] Both PCAOB and GAAS say no: explaining audit scope is [w2b] the auditor's job. [w3] The reasons belong [w3b] in the auditor's report, never in the notes.

## Adverse vs. disclaimer on one screen (recap)

```screen
strip off
# __@ti1 Two pervasive reports__, six rules to keep
recap
- @r1 :scale: Adverse | __@z1* Pervasive misstatement__: "do not present fairly"
- @r2 :lock: Disclaimer | __@z2* Pervasive scope limit__: "were engaged to audit"
- @r3 :check-circle-2: Evidence | Adverse says __@z3* sufficient__; disclaimer __@z3b=yellow* drops it__
- @r4 :file-minus: Duties | Adverse __@z4* keeps them__; disclaimer __@z4b* cuts procedures__
- @r5 :landmark: Reasons | AICPA: __@z5* renamed Basis__; PCAOB: __@z5b* after opinion__
- @r6 :ban: KAMs & CAMs | __@z6=yellow* Dropped from both__ (kept when qualified)
```

Here are [ti1] the two pervasive reports on one screen. [r1] Adverse answers a [z1] pervasive misstatement and says "do not present fairly." [r2] A disclaimer answers a [z2] pervasive scope limit and opens with "We were engaged to audit." [r3] Adverse calls the evidence [z3] sufficient; a disclaimer [z3b] drops that line. [r4] Adverse [z4] keeps auditor responsibilities; a disclaimer [z4b] cuts the procedures. [r5] Under AICPA rules, reasons go in a [z5] renamed basis section; under PCAOB rules, right [z5b] after the opinion or disclaimer. [r6] And KAMs and CAMs are [z6] dropped from both, while qualified reports keep them.

## Where to go next (outro)

Knowing which sentences stay and which vanish turns the two worst reports into quick exam points. [links] Read the full sample reports free on cpabear.com, along with practice questions and simulations. [next] Next, we'll look at extra paragraphs in a public company's report, and key audit matters for a private company. [date] See you there.
