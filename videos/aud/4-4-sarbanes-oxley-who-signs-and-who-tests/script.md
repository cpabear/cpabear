---
number: 4.4
title: Sarbanes-Oxley: // who signs, who watches, // who tests
subtitle: One law for public companies, and the person behind each section
bear: high-five
voice: Reece
spoken: shine
links: Understanding the Entity and Its Environment: the chapter, practice questions, and a simulation
---

## Three papers, three names (hook)

```screen
# A law about __@ti1 who is responsible__
[left 38]
image ceo-cfo-sign 1:1 w=500
[right]
big The Sarbanes-Oxley Act of 2002
list plain
- @pub It is for __@pubb* public companies__
- @sg Who has to __@sgb sign__ the report
- @wt Who has to __@wtb watch__
- @te Who has to __@teb test__
--- @three
# Three papers, and __@nameb a name on each__
cards h=250
- @p1 ![letter] __@p1b Certifications__ ;; __@p1c CEO and CFO__
- @p2 ![checklist] __@p2b Management's // report__ ;; Do our // controls work?
- @p3 ![report] __@p3b* The auditor's // opinion__ ;; Do they really?
```

Sarbanes-Oxley is a law about [ti1] who's responsible when a company reports its numbers. Congress passed it in 2002, [pub] for [pubb] public companies. It says [sg] who has to [sgb] sign, [wt] who has to [wtb] watch, [te] and who has to [teb] test. [three] You can see it on three papers. [p1] First, [p1b] the certifications: [p1c] the CEO and the CFO each sign to stand behind the report. [p2] In the second paper, [p2b] management says whether its own controls work. [p3] And at a larger company, there's a third, where [p3b] an outside auditor says whether they really do. So nobody gets to say, "That wasn't my job." There's [nameb] a name on each one. [title] In this video, we'll meet [who] the people at one company, then take the law a section at a time: [hire] who picks the auditor, [sign] who signs, [ctl] who reports on the controls, [fix] what happens if they stay broken, [loan] who can't borrow money, [tell] two sections where a company only has to explain, [aud] what it means for an auditor, and [four] four things to sort out.

## Who is who at Polar Inc. (who)

```screen
# Polar Inc. is __@ti1 a public company__
[left 38]
image ski-factory 1:1 w=500
[right]
big Polar Inc.
list plain
- @sk It __@skb makes skis__
- @ex Its shares trade __@exb* on a stock exchange__
- @so So __@sob this law applies__ to it
--- @map
# Who does what at __@ti2 Polar Inc.__
svg h=620
<path d="M425 196V222M240 246V222H610V246" stroke="var(--line)" stroke-width="4" fill="none" />
<path d="M716 352H902" stroke="var(--line)" stroke-width="4" fill="none" />
<path d="M1200 250V560" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" fill="none" />
<g data-at="bd"><picture name="office" x="425" y="136" width="190" height="136" /><text x="425" y="182" text-anchor="middle" font-weight="500" hl="bd+0.2">Board of directors</text></g>
<g data-at="ac"><picture name="board" x="240" y="424" width="250" height="170" /><text x="240" y="478" text-anchor="middle" font-weight="500" hl="acb">Audit committee</text></g>
<g data-at="ac"><text class="ax" x="240" y="528" text-anchor="middle">Watches</text></g>
<g data-at="ceo"><picture name="signs-report" x="610" y="424" width="250" height="170" /><text x="610" y="478" text-anchor="middle" font-weight="500" hl="ceob">CEO</text></g>
<g data-at="ceo"><text class="ax" x="610" y="528" text-anchor="middle">Runs the company</text></g>
<g data-at="cfo"><picture name="consultant" x="990" y="424" width="250" height="170" /><text x="990" y="478" text-anchor="middle" font-weight="500" hl="cfob">CFO</text></g>
<g data-at="cfo"><text class="ax" x="990" y="528" text-anchor="middle">Runs the accounting</text></g>
<g data-at="oa"><picture name="audit" x="1390" y="424" width="250" height="170" /><text x="1390" y="478" text-anchor="middle" font-weight="500" hl="oab">Outside auditor</text></g>
<g data-at="oa"><text class="ax" x="1390" y="528" text-anchor="middle">Tests</text></g>
```

Meet Polar Inc. [sk] It [skb] makes skis, [ex] and [ti1] its shares trade [exb] on a stock exchange, [so] so [sob] the law applies. [map] Here's who works there. [bd] The board of directors is at the top. [ac] A few directors make up [acb] the audit committee, and they watch. [ceo] [ceob] The CEO runs the company. [cfo] [cfob] The CFO runs the accounting. [oa] And [oab] the outside auditor tests. By the end, every section will have one of [ti2] these people next to it.

## 301: the committee hires the auditor (hire)

```screen
# Section 301: __@ti1 the audit committee__
[left 38]
image board 1:1 w=500
[right]
big Every member is __@ind* independent__
text @hr The committee is in charge of the auditor:
list
- (v@h1) @h1 It __@h1b hires__ the auditor
- (v@h2) @h2 It __@h2b sets the pay__
- (v@h3) @h3 It __@h3b oversees the work__
--- @why
# Why not __@ti2 let the CFO choose__?
buckets h=200
- @w1 ![consultant] If the CFO hired the auditor
  - @w2 The auditor would be checking // __@w2b=yellow* the person who hired them__
- @w3 ![board] When the committee does it
  - @w4 The auditor __@w4b* answers to the committee__
--- @box
# Employees can __@ti3 tell the committee__, too
[left 38]
image complaint-box 1:1 w=500
[right]
list plain
- @b1 The committee must have a way // to take __@b1b complaints about the accounting__
- @b2 An employee can write // __@b2b* without giving a name__
--- @cost
# Costco's committee __@ti4 has a way to do it__
logo costco
text @cq "...the __@cq1=line confidential and anonymous submission__ // __@cq2=line by employees of concerns__ // regarding __@cq3=line questionable accounting__..."
small Costco Wholesale, proxy statement, 2026
--- @ret
# Section 806: __@ti5 no punishment__ for telling
[left 38]
image shield 1:1 w=440
[right]
list plain
- @ret1 It protects __@ret1b* whistleblowers__
- @ret2 The company cannot __@ret2b=yellow fire or demote__ them // for reporting what looks like fraud
- @ret3 If it does: __@ret3b* the job back, and the lost pay__
```

Start with the people who watch. Section 301 is about [ti1] the audit committee. Every member has to be [ind] independent. [hr] And the committee is in charge of the outside auditor: [h1] it [h1b] hires the auditor, [h2] [h2b] sets the pay, [h3] and [h3b] oversees the work. [why] Why not let [ti2] the CFO choose? [w1] Well, the CFO runs the accounting. [w2] So the auditor would be checking [w2b] the person who hired them, and who could fire them. [w3] When the committee does it, [w4] the auditor [w4b] answers to people who don't keep the books. [box] Section 301 does [ti3] one more thing. [b1] The committee needs a way to take [b1b] complaints about the accounting, [b2] and an employee can send one [b2b] without giving a name. [cost] Here's how [ti4] Costco puts it. Its audit committee looks after, quote, [cq] [cq1] "the confidential and anonymous submission [cq2] by employees of concerns [cq3] regarding questionable accounting." [ret] And what if the company finds out who wrote? [ret1] Then Section 806 protects [ret1b] the whistleblower: [ti5] no punishment for telling. [ret2] The company can't [ret2b] fire or demote somebody for reporting what looks like fraud. [ret3] If it does, that person can get [ret3b] the job back, and the lost pay.

## 302: two people sign (sign)

```screen
# Section 302: __@ti1 two signatures__, every time
timeline 0..15 pad=0
- year gray 0..12 Year 1
- year gray 12..15 Year 2
- @s1 4.2 w=250 __@s1b Quarter 1__ ;; The CEO and the CFO sign
- @s2 7.2 w=250 __@s2b Quarter 2__ ;; They sign
- @s3 10.2 w=250 __@s3b Quarter 3__ ;; They sign
- @s4 13.9 w=250 __@s4b The full year__ ;; They sign
text @same The SEC gives the words, so they are __@sameb* the same at every company__
--- @doc
# What __@ti2 they sign__
[left 64]
doc Certification ;; Polar Inc., annual report
- @c1 __@c1b=line Based on my knowledge__, this report
- @c2 __@c2b=line does not contain any untrue statement__
- @c2 __@c2c=line of a material fact__ __@omb=line or omit to state__
- @om a material fact...
- @c3 ...the financial statements...
- @c3 __@c3b=line fairly present in all material respects__...
[right]
note @cn Not a promise // that it's perfect ;; Only __@cna what they know__, // and what is __@cnb* material__
--- @more
# They answer for __@d0 two kinds of controls__
buckets h=220
- @d1 ![safe] __@d1b* Internal control__
  - @d1 Are __@d1c the numbers__ right?
- @d2 ![report] __@d2b* Disclosure controls__
  - @d2 Does __@d2c everything that belongs__ // in the report get there?
  - @law A lawsuit, for example
--- @told
# They say what they __@ti3 told the auditor__
[left 42]
image review-talk 1:1 w=500
[right]
text @d3 The auditor and the audit committee know about:
list
- @d4 __@d4b Significant deficiencies__ and // __@d4c material weaknesses__ in the controls
- @d5 Any fraud, __@d5b even a small one__, // by __@d5c* management__, or by anyone with // a significant role in the controls
--- @crim
# Section 906 makes a lie __@ti4=yellow a crime__
[left 36]
image sox-civil-criminal 1:1 w=460
[right]
list plain
- @s906 Section 302 is civil
- @s906b __@s906b* Section 906__ is criminal
table @kn A false signature | Fine, up to | Prison, up to
- @kn Knowing | __@kn1 $1 million__ | __@kn2 10 years__
- @wl Willful | __@wl1=yellow* $5 million__ | __@wl2=yellow* 20 years__
```

Next, the people who sign. Section 302 needs [ti1] two signatures, from the CEO and CFO, not only once a year. Polar files [s1] [s1b] after the first quarter, [s2] [s2b] the second, [s3] [s3b] the third, [s4] and for [s4b] the full year, and they sign each time. [same] The SEC gives the wording, so it's [sameb] the same at every company. [doc] Here's [ti2] what each of them signs. [c1] "[c1b] Based on my knowledge, this report [c2] [c2b] does not contain any untrue statement [c2c] of a material fact." [om] [omb] And it doesn't leave one out. [c3] Then, that the statements [c3b] "fairly present in all material respects" how the company is doing. [cn] So it isn't a promise that the report is perfect. It covers [cna] what they know, and what's [cnb] material. [more] They also answer for [d0] two kinds of controls. [d1] [d1b] Internal control keeps [d1c] the numbers right. [d2] [d2b] Disclosure controls make sure that [d2c] everything that belongs in the report gets there. [law] If somebody sues Polar, the CFO has to hear about it in time. [told] And they sign that they've [ti3] told [d3] the auditor and the audit committee two things. [d4] One is every [d4b] significant deficiency and [d4c] material weakness in the controls. [d5] The other is any fraud, [d5b] even a small one, by [d5c] management, or by anyone with a significant role in those controls. [crim] What if the signature is a lie? [s906] Section 302 is civil, and the SEC enforces it. [s906b] Section 906 adds a second certification, [ti4] and that one is criminal. [kn] An officer who knows that the report is wrong faces a fine of up to [kn1] $1 million, [kn2] up to 10 years in prison, or both. [wl] And if it's willful, it's up to [wl1] $5 million, [wl2] and up to 20 years.

## 404: a report on the controls (ctl)

```screen
# Section 404 has __@ti1 two parts__
table | Who does it | What it says
- @a1 404(a) | __@a1b* Management__ | Our controls __@a2 are effective__, // or they are not
- @b1 404(b) | __@b1b* The auditor__ | Our own opinion // __@b2 on those controls__
text @icfr "Controls" here means __@icfrb internal control over financial reporting__ (ICFR): // the ones that keep __@icfrc* the numbers right__
--- @size
# Part (b) is only for __@ti2 larger companies__
cards h=240
- @z1 ![shop] Small ;; A non-accelerated // filer ;; __@z1b 404(a) only__
- @z3 ![openday] New ;; An emerging // growth company ;; __@z3b 404(a) only__
- @z2 ![ski-factory] Larger ;; Accelerated or large // accelerated filer ;; __@z2b* Both parts__
--- @pap
# Polar Inc. shows __@m1 both of them__
[left 52]
doc Management's report ;; Section 404(a)
- @m1 We are __@m1b=line responsible__ for internal control
- @m2 We used __@m2b=line the COSO framework__
- @m3 On December 31, Year 1, // it was __@m3b=line effective__
[right]
doc The auditor's opinion ;; Section 404(b)
- @m4 The Company __@m4b=line maintained__,
- @m4 in all material respects,
- @m4 effective internal control
- @m4 over financial reporting...
[full]
small COSO: Committee of Sponsoring Organizations of the Treadway Commission
--- @yr
# 302 all year, and 404 __@ti3 only once__
table | Quarter 1 | Quarter 2 | Quarter 3 | Full year
- @y1 302: they sign | @y1 Yes | @y1+0.4 Yes | @y1+0.8 Yes | @y1+1.2 __@y1b Yes__
- @y2 404: the controls | | | | @y3 ((@y3b Yes))
```

Section 404 is about controls, and it has [ti1] two parts. [a1] In part (a), [a1b] management says whether its own controls [a2] are effective. [b1] In part (b), [b1b] the auditor gives its own opinion [b2] on them. [icfr] Which controls? [icfrb] Internal control over financial reporting, the ones that keep [icfrc] the numbers right. [size] Part (b) is only for [ti2] larger companies. The SEC sorts them, mostly by how much of their stock the public owns. [z1] A small one, called a non-accelerated filer, does [z1b] part (a) only. [z3] So does a newly public [z3b] emerging growth company. [z2] An accelerated or large accelerated filer like Polar needs [z2b] both. [pap] Here are Polar's two papers. In the first, management says three things. [m1] It's [m1b] responsible for the controls. [m2] It measured them against a framework, [m2b] the one from COSO. [m3] And at year-end, [m3b] they were effective. [m4] The auditor doesn't just read that and agree. It tests the controls itself, and then it says that Polar [m4b] maintained, in all material respects, effective internal control. [yr] Now watch a mix-up that the exam likes. [y1] The 302 certifications come [y1b] with every report, quarter after quarter. [y2] But [ti3] 404 comes only once a year, [y3] [y3b] with the annual report.

## 404: say it, and then fix it (fix)

```screen
# What if there is __@ti1=yellow a material weakness__?
[left 36]
image clubhouse 1:1 w=440
[right]
table | What it has to say
- @v1 Management's report | __@v1b=yellow Not effective__
- @v2 The auditor, on controls | __@v2b=yellow Adverse__
- @v3 The auditor, on the statements | It can __@v3b* still be unqualified__
--- @ty
# They said it, and it was __@ti4=yellow still there__
columns h=370 lines=2
- (legend) green Years in a row with material weaknesses in their controls
- @g1 green Grupo // Simec | ((@g1b 10))
- @g2 green Lifeway // Foods | ((@g2b 9))
- @g3 gray CytoDyn | 9
- @g3+0.3 gray Digital // Turbine | 7
small SEC press release 2019-6, January 29, 2019
--- @fx
# Say it, and __@ti5 then fix it__
text @fq "__@fq1=line Disclosure of material weaknesses__ // __@fq2=line is not enough without meaningful remediation__."
small @fq An SEC official, in the same press release
list plain
- @pd All four __@pdb paid penalties__, without admitting or denying it
- @rm "Remediation" means __@rmb* fixing it__
```

Say Polar's auditor finds [ti1] a material weakness. It's like a hole in a roof: a material mistake could get through. [v1] One is enough, so management's report says [v1b] not effective. [v2] And the auditor's opinion on controls is [v2b] adverse. [v3] The opinion on the statements can [v3b] still be unqualified if the numbers turned out right. [ty] So is admitting it every year enough? [g1] Grupo Simec reported material weaknesses [g1b] 10 years in a row. [g2] Lifeway Foods did it for [g2b] nine. [g3] In 2019, the SEC charged those two, and two more, because [ti4] the weaknesses were still there. [fx] An SEC official put it like this: [fq] [fq1] "Disclosure of material weaknesses [fq2] is not enough without meaningful remediation." [pd] All four [pdb] paid penalties, without admitting or denying it. [rm] And remediation just means [rmb] fixing it. So say that it's broken, [ti5] and then fix it.

## 402: no loans to the boss (loan)

```screen
# The CFO __@ti1 wants a loan__
[left 38]
image loan-ask 1:1 w=500
[right]
big @l0 From Polar Inc., to buy __@l0b a house__
list
- (v@l1) @l1 The interest rate __@l1b is fair__
- (v@l2) @l2 The board __@l2b says yes__
--- @no
# Section 402 __@l3=yellow says no__
[left 38]
image refund-check 1:1 w=460
[right]
big @l4 Generally, no personal loans to // __@l4b* directors or executive officers__
list
- (x@l5) @l5 A fair rate __@l5b does not help__
- (x@l6) @l6 The board's approval __@l6b does not help__
--- @ex
# The exceptions __@ti3 are narrow__
buckets h=220
- @x1 ![bank] A bank
  - @x2 The CEO can have __@x2b a credit card__, // on the same terms __@x2c* as the public__
- @x3 ![ski-factory] Polar Inc.
  - @x3 It __@x3b* isn't a lender__, // so there is no exception
--- @fk
# __@ti2 Three questions__ about a loan
flow
- @k1 A public company? | @k1+0.5 No > Not covered
- @k2 A director or an executive officer? | @k2+0.5 No > Not covered
- @k3 Is there an exception? | @k3+0.5 Yes > Allowed | No
- @k4 (end) The loan is prohibited
```

Now for the money. Polar's CFO [ti1] wants a loan [l0] from the company for [l0b] a house. [l1] They'd pay [l1b] a fair interest rate, [l2] and the board [l2b] says yes. What's the problem? [no] Section 402 [l3] says no. [l4] A public company generally can't make personal loans to [l4b] its directors or executive officers. [l5] A fair rate [l5b] doesn't change that, [l6] and neither [l6b] does the board. [ex] There are exceptions, but [ti3] they're narrow. [x1] Lending is what a bank does all day. [x2] So it can give its own CEO [x2b] a credit card, on the same terms [x2c] as everybody else's. [x3] But Polar makes skis. It [x3b] isn't a lender, so no exception fits. [fk] Ask [ti2] three questions. [k1] Is it a public company? Polar is. [k2] Is it for a director or executive officer? A CFO is one; a ski factory mechanic isn't. [k3] Any exception? Not here, so [k4] the loan is prohibited.

## 406 and 407: explain it (tell)

```screen
# Two sections that only __@ti1 make you tell__
table Section | What it asks | If not
- @t1 406 | A __@t1b code of ethics__ for the CFO // and other senior financial officers? | @t2 __@t2b* Say why not__
- @t3 407 | A __@t3b financial expert__ // on the audit committee? | @t4 __@t4b* Say why not__
text @cst Costco Wholesale says that __@cstb* every member__ is one
small @cst Proxy statement, 2026
--- @em
# Polar Inc. has __@ti2 no financial expert__
[left 38]
image empty-chair 1:1 w=500
[right]
list
- (v@e1) @e1 It __@e1b says so__ in its report
- (v@e2) @e2 It explains __@e2b why__
- (!) @e3 It did __@e3b=yellow* not break Section 407__
```

The next two are softer. They don't make a company do anything; they [ti1] make it tell. [t1] Section 406 asks if you have [t1b] a code of ethics for your CFO and senior financial officers. [t2] If you don't, [t2b] say why not. [t3] Section 407 asks if there's [t3b] at least one financial expert on the audit committee. [t4] If there isn't, [t4b] say why not. [cst] Costco says that on its committee, [cstb] every member is one. [em] Suppose Polar has [ti2] no expert. [e1] It [e1b] says so in its annual report [e2] and explains [e2b] why. Has it broken Section 407? [e3] [e3b] No. It would break it by keeping quiet.

## What it means for the auditor (aud)

```screen
# __@entb* Entity-level controls__ sit at the top
cards h=220
- @e1 ![signs-report] __@e1b* Tone // at the top__ ;; What the CEO // allows
- @e2 ![board talk] __@e2b* Audit // committee__ ;; Asks // questions
- @e3 ![law-books] __@e3b* Code of // conduct__ ;; People // follow it
- @e4 ![magnifier] __@e4b* Internal // audit__ ;; Checks // the rest
--- @weak
# If the top is weak, __@ti2=yellow everything under it is__
tree
- @x0 A weak tone at the top
  - @x1 __@x1b* Sales__: did anybody // approve them?
  - @x2 __@x2b* Payroll__: did anybody // review it?
  - @x3 __@x3b* Inventory__: did anybody // count it?
--- @ut
# Do we have to __@ti3 test the controls__?
table | Understand them | Test them
- @u1 Every audit | @u1 __@u1b* Yes__ | @u2 __@u2b* Only if we rely on them__, or if // other tests can't give us enough
- @u3 An audit with 404(b) | @u3 Yes | @u4 __@u4b* Yes__, for our opinion on them
text @mat With 404(b), we use __@matb* the same materiality__ for both opinions
```

Why does an auditor care about all this? Because much of it is about [entb] entity-level controls at the top of a company. [e1] There's [e1b] the tone at the top: what does the CEO allow? [e2] There's [e2b] an audit committee that asks questions, [e3] [e3b] a code of conduct, [e4] and [e4b] internal audit. [weak] When these are weak, [ti2] the problem doesn't stay in one place. [x0] Say that the CEO tells people to skip steps when it's busy. [x1] Then you wonder about [x1b] sales: did anybody really approve them? [x2] You wonder about [x2b] payroll: did anybody review it? [x3] And about [x3b] inventory: did anybody count it? [ut] So do we have to [ti3] test the controls? [u1] In every audit, public or private, we have to [u1b] understand them. [u2] We test them [u2b] only if we plan to rely on them, or if other tests can't give us enough evidence. [u3] But when 404(b) applies, [u4] [u4b] we always test them, because we're giving an opinion on them. [mat] It's one audit with two opinions, so we use [matb] the same materiality for both.

## Four things at Polar Inc. (four)

```screen
# __@ti1 Four things happen__ in one year
table At Polar Inc. | Section | So
- @q1 The CFO wants to pick the auditor | @r1 ((@r1b 301)) | @r1 The committee does
- @q2 The second quarter's report is ready | @r2 ((@r2b 302)) | @r2 __@r2c* Two people__ sign
- @q3 A clerk writes in, with no name | @r3 ((@r3b 301)) | @r3 The committee reads it
- @q4 The audit committee has no expert | @r4 ((@r4b 407)) | @r4 Polar Inc. says why
--- @pins
# Now __@ti2 pin each section__ to a person
svg h=620
<path d="M425 196V222M240 246V222H610V246" stroke="var(--line)" stroke-width="4" fill="none" />
<path d="M716 352H902" stroke="var(--line)" stroke-width="4" fill="none" />
<path d="M1200 250V560" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" fill="none" />
<g><picture name="office" x="425" y="136" width="190" height="136" /><text x="425" y="182" text-anchor="middle" font-weight="500">Board of directors</text></g>
<g data-at="n0"><text x="604" y="182" hl="n0b">402</text></g>
<g><picture name="board" x="240" y="424" width="250" height="170" /><text x="240" y="478" text-anchor="middle" font-weight="500">Audit committee</text></g>
<g data-at="n1"><text x="240" y="530" text-anchor="middle" hl="n1b">301, 407</text></g>
<g><picture name="signs-report" x="610" y="424" width="250" height="170" /><text x="610" y="478" text-anchor="middle" font-weight="500">CEO</text></g>
<g data-at="n2"><text x="610" y="530" text-anchor="middle" hl="n2b">302, 402, 906</text></g>
<g data-at="n2"><text x="610" y="576" text-anchor="middle" hl="n2c">404(a)</text></g>
<g><picture name="consultant" x="990" y="424" width="250" height="170" /><text x="990" y="478" text-anchor="middle" font-weight="500">CFO</text></g>
<g data-at="n3"><text x="990" y="530" text-anchor="middle" hl="n3b">302, 402, 906</text></g>
<g data-at="n3"><text x="990" y="576" text-anchor="middle" hl="n3c">404(a), 406</text></g>
<g><picture name="audit" x="1390" y="424" width="250" height="170" /><text x="1390" y="478" text-anchor="middle" font-weight="500">Outside auditor</text></g>
<g data-at="n4"><text x="1390" y="530" text-anchor="middle" hl="n4b">404(b)</text></g>
```

Let's use it. [ti1] Four things happen at Polar this year. [q1] The CFO has a favorite audit firm and wants to pick it. [r1] That's [r1b] 301: the audit committee picks. [q2] The second-quarter report is ready. [r2] [r2b] 302: [r2c] the CEO and CFO sign it. Not 404, because that comes once a year. [q3] A clerk writes about strange entries without signing the letter. [r3] That's [r3b] 301 again. [q4] And there's still no financial expert. [r4] [r4b] 407, so Polar says why. [pins] Now [ti2] pin each section to our map. [n0] Directors have [n0b] 402. [n1] The audit committee has [n1b] 301 and 407. [n2] The CEO has [n2b] 302, 402, 906, [n2c] and 404(a). [n3] The CFO has [n3b] those [n3c] plus 406. [n4] And the auditor has [n4b] 404(b).

## The whole law on one screen (recap)

```screen
# Who does what under Sarbanes-Oxley
recap
- @o1 :binoculars: 301 | The audit committee __@z1* hires the auditor__
- @o2 :signature: 302, 906 | The CEO and the CFO __@z2* sign every report__
- @o3 :hand-coins: 402 | __@z3* No personal loans__ to the people at the top
- @o4 :clipboard-check: 404 | Management reports __@z4* once a year__, and at // larger companies, __@z5* the auditor does, too__
- @o5 :message-square-text: 406, 407 | Ethics, and an expert, or __@z6* a reason why not__
- @o6 :shield-check: 806 | Nobody may __@z7* punish a whistleblower__
```

Here's the whole law. [o1] 301: the audit committee [z1] hires the auditor. [o2] 302 and 906: the CEO and the CFO [z2] sign every report, and a lie is a crime. [o3] 402: [z3] no personal loans to directors or executive officers. [o4] 404: management reports on the controls [z4] once a year, and at larger companies, [z5] the auditor does, too. [o5] 406 and 407: a code of ethics and a financial expert, or [z6] a reason why not. [o6] And 806: [z7] nobody gets punished for speaking up.

## Where to go next (outro)

[links] When you see a section number on the exam, think of the person first. [next] In the next video, we'll decide how big a mistake has to be before anybody cares, and we'll put a number on it.
