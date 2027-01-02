---
number: 13.6
title: Reporting on internal control: // one weakness is enough
subtitle: Two opinions on one company, and why they can differ
bear: isc
voice: Tegan
spoken: shine
links: Reporting on Internal Control: the chapter, practice questions, and a simulation
---

## Two opinions on one company (hook)

```screen
# A large public company gets __@ti1 two opinions__
cards h=300
- @a1 ![report] The financial statements ;; __@a1b* Are the numbers right?__
- @a2 ![locked-files] Internal control ;; __@a2b* Do the controls work?__
--- @wk
# WK Kellogg got __@ti2 a yes and a no__
logo wk-kellogg
table One report, from August 2025 | The auditor's opinion
- @w1 The corrected 2024 statements | They "__@w1b=line present fairly__..."
- @w2 Its internal control | It "__@w2b=line did not maintain__" effective control
text @w3 It took __@w3b=yellow* one material weakness__
small PwC's report in WK Kellogg Co's Form 10-K/A for 2024, dated August 7, 2025
```

Every year, a large public company gets [ti1] two opinions from its auditor. [a1] One is on the financial statements: [a1b] are the numbers right? [a2] The other is on the controls behind those numbers: [a2b] do they work? [wk] And the answers can be different. In August 2025, the auditor of {WK|W K} Kellogg, which makes cereal, gave it [ti2] a yes and a no: [w1] its corrected statements [w1b] were fair, [w2] but its internal control [w2b] wasn't effective. [w3] It took only [w3b] one material weakness. [title] In this video, we'll see [who] who gets that second opinion, [two] and what each one covers. We'll see [path] where to start, [weak] what counts as a material weakness, [opinions] and which opinion it leads to. Then we'll look at [fair] the statements, [mgmt] what management can say, [time] a weakness that gets fixed, [writing] and who has to hear about it.

## Who gets the second opinion? (who)

```screen
# Which controls __@ti1 are we talking about__?
[left 38]
image locked-files 1:1 w=460
[right]
note @ic Internal control over financial reporting ;; __@ic2* ICFR__, on the exam
text @ic3 The controls that keep // __@ic4 the financial statements right__
--- @tab
# Management __@ti2 always reports__
table Section 404 of the Sarbanes-Oxley Act | 404(a): management reports | 404(b): the auditor reports
- @b1 Accelerated and large accelerated filers | Yes | __@b1b* Yes__
- @b2 Smaller public companies, and emerging growth companies | __@b2b Yes__ | __@b2c=yellow* No__
--- @sp
# There are __@ti3 three special cases__
cards h=240
- @x1 ![shareholders] Newly public ;; It starts with its // __@x1b* second annual report__
- @x2 ![banker] Some banks ;; Their auditors __@x2b* have to report__
- @x3 ![bike-shop] A private company ;; It __@x3b* can choose to__, // under AICPA rules
```

So [ti1] which controls is the second opinion about? It's [ic] internal control over financial reporting. On the exam, that's [ic2] {ICFR|I C F R}. [ic3] It means the controls that [ic4] keep the statements right. [tab] So who gets one? Section 404 of the Sarbanes-Oxley Act has two parts. Management at every public company [ti2] has to report on its own controls, every year. [b1] At the larger ones, the accelerated filers, [b1b] the auditor reports on them, too. [b2] At a smaller public company, or a new one that's an emerging growth company, management [b2b] still reports, but its auditor [b2c] doesn't have to. [sp] There are [ti3] three special cases. [x1] At a new public company, management starts with its [x1b] second annual report. [x2] Some banks [x2b] have to get an auditor's opinion, too. [x3] And a private company [x3b] can choose to get one, under the AICPA's rules.

## A whole year, and one day (two)

```screen
# Panda Industries makes __@ti1 bamboo chairs__
[left 38]
image bamboo-chairs 1:1 w=480
[right]
text @pub It is __@pub2 a large public company__, // so we follow the PCAOB's rules
note @int An integrated audit ;; We do __@int2* both audits together__
--- @per
# What does __@ti2 each opinion cover__?
timeline 0..13 pad=0
- @y1 year green 0..12 Year 2
- @y2 12 ^ w=420 December 31 ;; __@y2b Internal control__
note @y1 The statements ;; Do they present fairly? They cover __@y1b* the whole year__.
note @y2 Internal control ;; Was it effective? The opinion is __@y2c* as of one day__.
```

Our client is Panda Industries, which makes [ti1] bamboo chairs. [pub] It's [pub2] a large public company, so we follow the PCAOB, [int] and we do [int2] both audits together. That's called an integrated audit. [per] But the two opinions [ti2] don't cover the same thing. [y1] The statements are about [y1b] the whole year: the sales, the income, and the cash flows. [y2] The opinion on internal control is [y2b] as of [y2c] one day, the last day of the year. Keep that date in mind, because a lot depends on it.

## Start at the top (path)

```screen
# We __@ti1 do not test every control__
svg h=360
<trail y="150" stops="t1 150, t2 470, t3 790, t4 1110, t5 1430" />
<g data-at="t1"><icon name="file-text" x="150" y="66" size="52" /><text class="sm" x="150" y="214" text-anchor="middle">The statements<tspan x="150" dy="42">as a whole</tspan></text></g>
<g data-at="t2"><icon name="building" x="470" y="66" size="52" /><text class="sm" x="470" y="214" text-anchor="middle">Controls over the<tspan x="470" dy="42">whole company</tspan></text></g>
<g data-at="t3"><icon name="list-checks" x="790" y="66" size="52" /><text class="sm" x="790" y="214" text-anchor="middle">Accounts that<tspan x="790" dy="42">matter most</tspan></text></g>
<g data-at="t4"><icon name="footprints" x="1110" y="66" size="52" /><text class="sm" x="1110" y="214" text-anchor="middle">A walkthrough<tspan x="1110" dy="42">of one sale</tspan></text></g>
<g data-at="t5"><icon name="flask-conical" x="1430" y="66" size="52" /><text class="sm" x="1430" y="214" text-anchor="middle" font-weight="500" hl="t5b*">Controls to test</text></g>
--- @sd
# Anybody in shipping __@ti2=yellow can change a ship date__
[left 38]
image ship-date 1:1 w=480
[right]
note @s1 Who reviews the change? ;; __@s1b=yellow* Nobody__
note @s2 What could go wrong? ;; A sale in __@s2b* the wrong year__
```

Panda has hundreds of controls, and we [ti1] don't test them all. We work from the top down. [t1] First come the statements as a whole. [t2] Then the controls over the whole company, like its audit committee, and the way that the books get closed. [t3] Then the accounts that could have a material mistake. At Panda, sales is one of them. [t4] Then we follow one sale through the system, and ask what could go wrong. That's a walkthrough. [t5] And that tells us [t5b] which controls to test. [sd] Here's what we find at Panda. Anybody in the shipping department [ti2] can change a ship date, [s1] and [s1b] nobody reviews the changes. [s2] The ship date decides when a sale counts, so a sale could end up in [s2b] the wrong year.

## Could, not did (weak)

```screen
# One wrong date __@ti1 moves a sale__
timeline -2.6..5
- @d1 3 w=340 January 3 ;; The chairs __@d1b really leave__
- @d2 -1 w=380 December 30 ;; __@d2b=yellow The system says so__
- @d0 span green -2.6..0 Year 2
- @d0 span gray 0..5 Year 3
text @d3 So a sale from Year 3 is __@d3b=yellow* in Year 2__
--- @co
# Did it happen, or __@ti2 could it happen__?
[left 38]
image open-workshop 1:1 w=480
[right]
note @c1 The statements ;; __@c1b Did__ a sale move?
note @c2 Internal control ;; __@c2b* Could__ a material mistake // get through?
text @dr An open door __@dr2* is a weakness__, // even if nothing is gone
--- @mw
# So when is it __@ti3 a material weakness__?
fork
- @m1 Is there a __@m1b reasonable possibility__? ;; More than remote | No > Not a material weakness
- @m2 Could the mistake __@m2b be material__? ;; And nobody catches it in time | No > Not a material weakness
- @m3 (end) __@m3b* A material weakness__
--- @comp
# Could __@tc another control__ catch it?
[left 38]
image notes-check 1:1 w=460
[right]
note @cc1 A compensating control ;; Like comparing all sales with // __@cc1b shipping papers__, every month
note @cc2 Is it precise enough? ;; It has to catch __@cc2b* a material mistake__
text @cc4 Panda Industries has __@cc4b=yellow* nothing like it__
--- @four
# Four __@ti4 indicators__ of a material weakness
list numbers
- @f1 __@f1b* Fraud by senior management__, of any size
- @f2 Statements __@f2b* corrected__ for a material mistake
- @f3 A material mistake that __@f3b* we found__, and the controls would have missed
- @f4 __@f4b* An audit committee__ that does not oversee the reporting well
--- @ask
# Two more things __@ti5 to ask__
cards h=280
- @k1 ![dominoes] Several smaller problems ;; Together, they can // __@k1b* add up to one__
- @k2 ![judge] Would a prudent official // be satisfied? ;; If not, it is // __@k2b* a sign of one, too__
```

[d0] Say that some chairs [d1] really [d1b] leave on January 3. [d2] Somebody types December 30, and that's what [d2b] the system says. [d3] Now a sale from Year 3 [ti1] is [d3b] in Year 2. [co] Did anybody really do that? We don't know yet. [c1] For the statements, we do have to find out [c1b] if it happened. [c2] But for internal control, the question is [ti2] if it [c2b] could happen. [dr] Think of a workshop that nobody locks at night. That's [dr2] a weakness, even if nothing is gone. [mw] So when is it [ti3] a material weakness? [m1] There has to be [m1b] a reasonable possibility, and that only means more than remote. [m2] And the mistake that gets through could [m2b] be material. [m3] At Panda, it's yes to both, so this is [m3b] a material weakness. [comp] Could [tc] another control make up for it? [cc1] Say that somebody compared all sales with [cc1b] the shipping papers, every month. That's a compensating control. [cc2] If it's precise enough to catch [cc2b] a material mistake, the problem is less severe. [cc4] But Panda has [cc4b] nothing like it. [four] And there are four [ti4] indicators, which are strong signs of one. [f1] There's [f1b] fraud by senior management, of any size. [f2] The company had to [f2b] correct statements that it already issued, for a material mistake. [f3] In this year's audit, [f3b] we found a material mistake that the controls would have missed. [f4] Or [f4b] the audit committee doesn't watch the reporting closely enough. [ask] There are two more things [ti5] to ask. [k1] Are there several smaller problems? Together, they can [k1b] add up to a material weakness. [k2] And would a careful, or prudent, official be satisfied with these controls? If not, [k2b] that's a sign of one, too.

## One weakness is enough (opinions)

```screen
# __@ti1 One__ is enough
table What we have at year-end | Opinion on internal control
- @o1 No material weakness | Unqualified
- @o2 Only significant deficiencies | __@o2b Unqualified__
- @o3 One material weakness, or more | __@o3b=yellow* Adverse__
- @o4 We could not do the tests | Disclaimer, or we withdraw
--- @noq
# There is __@ti2=yellow no qualified opinion__ here
cards h=230
- @n1 ![one-chair-broken] The statements ;; "Except for" one account // __@n1b* is allowed__
- @n2 ![open-workshop] Internal control ;; "Effective, except for..." // __@n2b=yellow* is never allowed__
```

So what does our opinion say? [o1] With no material weakness, it's unqualified, so it's clean. [o2] What if there are only significant deficiencies? They're less severe, so it's [o2b] still unqualified. [o3] And with a material weakness, it's [o3b] adverse. It doesn't take two, or five. [ti1] One is enough. [o4] If somebody won't let us do the tests, we disclaim an opinion, or we withdraw. [noq] Do you see what's missing? There's [ti2] no qualified opinion. [n1] On statements, we can say that they're fair, except for one account, [n1b] and a reader can still use the rest. [n2] But internal control is effective, or it isn't. So nobody can write [n2b] effective, except for.

## Are the statements still fair? (fair)

```screen
# We __@ti1 test more sales__
[left 52]
columns h=470
- @c1 The plan | 40
- @c2 After the weakness | ((@c2b 220))
[right]
list
- @p1 __@p1b Closer__ to year-end
- @p2 Matched to __@p2b shipping papers__
note @res Every sale is in __@res2* the right year__ ;; So the statements are fair
--- @both
# Two opinions, and __@ti2 both are true__
[left 38]
image icfr-two-opinions 1:1 w=480
[right]
note @b1 Opinion on the financial statements ;; Unqualified: "__@b1b* present fairly, // in all material respects__"
note @b2 Opinion on internal control (ICFR) ;; Adverse: "__@b2b=yellow* has not maintained__ // effective internal control"
text @k The numbers are right, and __@k2* a ship date can still change__
--- @rep
# One report, or __@ti3 two reports__
cards h=230
- @r1 ![report] Combined ;; Both opinions __@r1b in one report__
- @r2 ![signs-report] Separate ;; Each one __@r2b* mentions the other__
text @r3 Either way, they have __@r3b* the same date__
```

Now, are Panda's statements wrong? We have to find out. We'd planned to rely on that control, [c1] and test only 40 sales. Now it can't help us, so we [ti1] test more. [c2] We test [c2b] 220 of them, [p1] we do it [p1b] closer to year-end, [p2] and we match each one to its [p2b] shipping papers. [res] And every sale is in [res2] the right year. [both] So here are our two opinions. [b1] The statements [b1b] are fair, in all material respects. [b2] And Panda has [b2b] not maintained effective internal control. Can [ti2] both be true? Yes. [k] The numbers are right, and [k2] somebody can still change a ship date. [rep] We can put them [r1] in [r1b] one report, or write [ti3] two reports. [r2] If there are two, each one [r2b] mentions the other, and the one on internal control says if the weakness changed our opinion on the statements. [r3] Either way, they have [r3b] the same date, because we finish both audits together.

## What management can say (mgmt)

```screen
# Management writes __@ti1 its own report__
[left 60]
doc Management's Report ;; Panda Industries, draft
- @g1 ...internal control over
- @g1 financial reporting was effective,
- @g2 __@g2b=yellow* except for controls over__
- @g2 __@g2b+0.4=yellow* changes to ship dates__...
[right]
note @g3 What it has to say ;; __@g3b* "Not effective"__
note @g4 And then ;; __@g4b* Describe the weakness__
note @lv If it leaves that out ;; __@lv2* Our report says so__
--- @parts
# That report has __@ti2 four parts__
[left 34]
image boss 1:1 w=430
[right]
list numbers
- @q1 Management __@q1b is responsible__ for the controls
- @q2 The framework that it used, __@q2b almost always COSO__
- @q3 Effective or not, __@q3b as of year-end__
- @q4 That the auditor has reported, too, __@q4b if it has to__
```

There's one more report in the filing. Management writes [ti1] its own, and here's Panda's draft. [g1] It says that internal control was effective, [g2] [g2b] except for the ship dates. [g3] And management can't say that, either. It has to say [g3b] not effective, [g4] and [g4b] describe the weakness. [lv] What if management leaves the weakness out? Then [lv2] our report says so, and we describe it ourselves. [parts] The whole report has [ti2] four parts. [q1] Management [q1b] is responsible for the controls. [q2] It names the framework that it used, and that's [q2b] almost always COSO. [q3] It says if the controls were effective [q3b] as of year-end. [q4] And at a larger company like Panda, it says that [q4b] the auditor has reported on them, too.

## What if it gets fixed? (time)

```screen
# It has to work __@ti1 by December 31__
timeline 0..14
- @t1 5 ^ w=300 June ;; We find it
- @t2 7.4 w=360 August ;; __@t2b The company fixes it__
- @t3 span green 8.6..11.4 We test the fix
- @t4 12 ^ w=380 December 31 ;; __@t4b It works__
[left 50]
note @ok Our opinion on internal control ;; __@ok2* Unqualified__, if there is nothing else
[right]
note @bef Sales before August ;; We still __@bef2* test more of them__
--- @roll
# What if we test __@tr1 before year-end__?
timeline 9..13.4 pad=0
- @ro1 span green 9..10 October: tested
- @ro2 span gray 10..12 __@ro2b=yellow What changed?__
- @ro3 12 w=560 December 31 ;; The opinion is as of this day
list
- @ro4 Is it __@ro4b still the same__ control?
- @ro5 How much time __@ro5b is left__ in the year?
- @ro6 How risky is it? More risk needs __@ro6b* more tests__
--- @t5
# And if the fix comes __@t5b=yellow in January__?
[left 38]
image calendar 1:1 w=460
[right]
note @dec On December 31 ;; The weakness __@dec2=yellow is still there__
note @no Our opinion ;; __@no2=yellow* Still adverse__
note @say Management may write that it is fixed ;; We __@say2* give no opinion__ on that part
--- @mac
# Macy's fixed its weakness __@ti2 in time__
logo macys
table Its last day of the year | The opinion on internal control
- @y1 February 3, 2024 | "...__@y1b=line should no longer be relied upon__"
- @y2 February 1, 2025 | __@y2b* Clean__: the new controls worked
text @y3 In December 2024, it said that __@y3b* only about internal control__
small Macy's, Form 10-K for fiscal 2024, Item 9A, and Form 8-K, December 11, 2024
```

What if Panda fixes the control? [t1] Say that we find the problem in June. [t2] In August, [t2b] Panda fixes it: now a second person reviews every change. [t3] It has to run long enough for us to test it, so we do that in the fall, [t4] and on [ti1] December 31, [t4b] it works. [ok] So our opinion is [ok2] unqualified, if there's nothing else. [bef] For the months before August, we still [bef2] test more sales, because the statements cover the whole year. [roll] And what if we test a control [tr1] before year-end? [ro1] Say that we test in October. [ro3] The opinion is as of December 31, [ro2] so we have to ask [ro2b] what changed after that. [ro4] Is it [ro4b] still the same control? [ro5] How much time [ro5b] is left in the year? [ro6] And how risky is it? More risk needs [ro6b] more tests. [t5] Now say that Panda's fix comes [t5b] in January. [dec] On December 31, the weakness [dec2] was still there. [no] So our opinion is [no2] still adverse, even if the fix is a good one. [say] Management can write that it's fixed, and we say that we [say2] give no opinion on that part. [mac] Macy's shows how much that one day matters. In the fall of 2024, it found a material weakness. [y1] So in December, it said that the opinion on its internal control for the year before [y1b] "should no longer be relied upon." [y2] But it put in new controls, and by the last day of the next year, [ti2] they worked. That opinion was [y2b] clean. [y3] And what it said in December was [y3b] only about internal control, not about its financial statements.

## Who has to hear about it? (writing)

```screen
# We put it __@ti1 in writing__
table What we found | Who hears about it
- @h1 Material weaknesses | Management and the audit committee, // __@h1b* before our report on internal control__
- @h2 Significant deficiencies | __@h2b* The audit committee__
- @h3 Every deficiency, of any size | __@h3b* Management__
text @h4 We never write that we found __@h4b=yellow no smaller problems__
--- @lim
# Our report __@ti2 has limits__, too
[left 38]
image review-talk 1:1 w=460
[right]
note @l1 It says what a material weakness is ;; And points to __@l1b Panda Industries' own // description of it__
note @l2 It says what controls cannot do ;; They may __@l2b* not stop every mistake__
note @l3 It is about year-end ;; Controls that work today // __@l3b* may not work later__
```

So who has to hear about all this? We put it [ti1] in writing. [h1] Material weaknesses go to management and the audit committee, [h1b] before we issue our report. [h2] Significant deficiencies go to [h2b] the audit committee. [h3] And every deficiency, of any size, goes to [h3b] management. We tell the audit committee that we did that. [h4] And we never write that we found [h4b] no smaller problems, because we didn't look for all of them. [lim] The report itself [ti2] has limits, too. [l1] It says what a material weakness is, and it points to [l1b] the one that management described. [l2] And it warns readers that even good controls may [l2b] not stop every mistake, [l3] and that controls that work today [l3b] may not work later.

## Two questions, two answers (recap)

```screen
# __@ti1 Two questions__, and two answers
recap
- @r1 :file-text: The statements | Are they fair, for __@z1* the whole year__?
- @r2 :shield-check: Internal control | Was it effective, on __@z2* the last day__?
- @r3 :circle-alert: A material weakness | What __@z3* could__ happen
- @r4 :scale: One of them is enough | __@z4=yellow* Adverse__, and never "except for"
- @r5 :search-check: The statements can still be fair | If __@z5* more tests__ show it
- @r6 :calendar: Fixed after year-end | __@z6=yellow* Still adverse__
```

So an integrated audit asks [ti1] two questions. [r1] Are the statements fair, for [z1] the whole year? [r2] And was internal control effective, on [z2] the last day of it? [r3] A material weakness is about what [z3] could happen, not what did. [r4] One of them is enough for [z4] an adverse opinion, and nobody can write "except for." [r5] The statements can still be fair, if [z5] more tests show it. [r6] And a fix that comes after year-end is too late, so the opinion is [z6] still adverse.

## Where to go next (outro)

[links] So Panda's sales are in the right year, and it still has a control to fix. [next] In the next video, there's one part of a company that the auditor can't check at all. So what does the report say, when nobody knows if the number is right?
