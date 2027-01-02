---
number: 11.1
title: Four readers, four reports
subtitle: SOC 1, SOC 2, SOC 3, and SOC for Cybersecurity
bear: guest
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Four messages (hook)

```screen
# A __@ti1 SOC report__ gives a CPA's opinion on controls
[left 38]
image report 1:1 w=460
[right]
big @soc System and // Organization Controls
list plain
- @k4 There are __@k4b four kinds__ to know
- @k5 It depends on __@k5b who is asking__
--- @co
# Bear Co. runs payroll for __@six 640 companies__
[left 50]
image many-clients-one-provider 1:1 w=560
[right]
big Monday morning
text @msg Bear Co. has __@msg2 four messages__
--- @a
# All four want __@same a SOC report__ from Bear Co.
cards h=230
- @a ![audit] An auditor ;; __@a2 Its client__ // uses Bear Co.
- @b ![handshake] A new client, // maybe ;; It __@b2 might sign up__
- @c ![laptop] Anybody ;; Just __@c2 reading // the website__
- @d ![shareholders] Investors ;; Of Grizzly Inc., // __@d2 a client__
text @dif Each one needs __@dif2* a different report__
```

[ti1] A SOC report is how a CPA tells people whether a company's controls are any good. [soc] SOC stands for System and Organization Controls, [k4] and there are [k4b] four kinds to know. [k5] Which one you write depends on [k5b] who's asking. [pause 0.8] [co] Bear Co. runs payroll for [six] 640 other companies, and on Monday morning [msg] it has [msg2] four messages. [a] One's from an auditor, [a2] whose client uses Bear. [b] One's from a company that [b2] might sign up. [c] One's from somebody who's just [c2] reading the website. [d] And one's from Grizzly, [d2] a client of Bear's, whose investors have been asking questions. All four of them want the same thing, [same] a {SOC|sock} report. [dif] And each of them needs [dif2] a different one. [title] In this video, we'll start with [numbers] who's asking, and [promises] what they need to know, and [tree] find the right report for each of them.

## You are the one who writes it (who)

```screen
# This time, __@ti1 you write the report__
buckets h=250
- @aud ![user-auditor-reads-report] In AUD ;; You read one
  - @cl You sat with __@cl2 a client's auditor__
- @now ![it-auditor-at-rack] __@now2 In ISC__ ;; You write one
  - @go You __@go2 go to Bear Co.__, and do the testing
  - @sa You are __@sa2* the service auditor__
--- @bear
# One look at Bear Co., __@many2 for all of its clients__
svg h=480
<g data-at="bear"><picture name="it-auditor-at-rack" x="130" y="250" width="230" height="230" /><text x="130" y="316" text-anchor="middle" font-weight="500">You</text><text x="130" y="364" class="ax" text-anchor="middle">Service auditor</text></g>
<road y="134" from="260" to="460" data-at="bear" />
<g data-at="bear"><picture name="office" x="590" y="250" width="230" height="230" /><text x="590" y="316" text-anchor="middle" font-weight="500">Bear Co.</text><text x="590" y="364" text-anchor="middle" hl="bear+0.5*">Service organization</text></g>
<road y="134" from="720" to="980" data-at="many" />
<path data-at="many" data-fx="fade" d="M1032 24H1560M1032 41H1560M1032 58H1560M1032 75H1560M1032 92H1560M1032 109H1560M1032 126H1560M1032 143H1560M1032 160H1560M1032 177H1560M1032 194H1560M1032 211H1560M1032 228H1560M1032 245H1560M1032 262H1560M1032 279H1560M1032 296H1560M1032 313H1560M1032 330H1560M1032 347H1560" fill="none" stroke="var(--road)" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 17" />
<circle data-at="gz!" data-fx="pop" cx="1236" cy="160" r="14" fill="var(--green)" />
<g data-at="many"><text x="1027" y="410" font-weight="500">640 clients</text></g><text data-at="ue" data-fx="fade" x="1290" y="410" hl="ue+0.3*">User entities</text>
<g data-at="gz" data-fx="fade"><text x="1027" y="464">Green: <tspan font-weight="500">Grizzly Inc.</tspan></text></g>
```

[aud] In AUD, [cl] you sat with [cl2] a client's auditor, and read one of these. [now] [now2] Now you're the CPA who [go] [go2] goes to Bear, does the testing, and [ti1] writes the report. [sa] That's [sa2] the service auditor. [bear] Bear's the service organization. [many] And you do it once, [many2] for all 640 clients. [ue] The exam calls them user entities. [gz] Grizzly's one of them. So let's start with Grizzly's auditor.

## The client's auditor (numbers)

```screen
# Grizzly Inc.'s auditor is __@ti1* a user auditor__
cards h=250
- @u1 ![gear-shop] Grizzly Inc. ;; __@u1b Buys its payroll__ // from Bear Co.
- @u2 ![many-clients-one-provider] A user ;; __@u2+0.3 Of Bear Co.'s service__
- @u3 ![audit] Its auditor ;; __@u3b Audits Grizzly Inc.__
--- @is
# Grizzly Inc. __@not=yellow didn't work out__ one of these numbers
[left 54]
doc Income statement ;; Grizzly Inc., Year 2
- @is __@own Sales__ | $30,000,000
- @is+0.1 Cost of goods sold | 17,000,000
- @is+0.2 (hl@num) Payroll | 5,000,000
- @is+0.3 __@own2 Rent__ and other costs | 3,000,000
- @is+0.4 (total) Income | $5,000,000
[right]
note @bear2 Payroll is worked out by ;; __@bear2+0.3 Bear Co.__
note @ask What the auditor asks ;; Are __@ask2 the controls__ behind it any good?
note @at Where are they? ;; Not here. __@at2 They are at Bear Co.__
--- @open
# A SOC 1 is about __@cust the customer's numbers__
[left 54]
doc SOC 1 report ;; Bear Co.'s payroll system
- @obj (label) Control objective
- @obj+0.4 (hl@obj2) Payroll changes are authorized
- @tst (label) What we tested
- @tst+0.4 Who approved 40 changes
- @res (label) Result
- @res+0.4 No exceptions noted
[right]
text @goal The goal is __@goal2* a control objective__
text @mgt Who chose this goal? // __@mgt2* Bear Co.'s own management__
--- @may
# Only __@may2 three groups__ may read a SOC 1
cards h=240
- @m1 ![office] Bear Co.
- @m2 ![many-clients-one-provider] Its clients
- @m3 ![audit] Their auditors
text @non A company that might sign up: __@non2=yellow not on the list__
--- @ic
# The words to look for __@ti4 in a SOC 1__
[left 38]
image three-folders 1:1 w=460
[right]
big @ic2 __@ic2+0.3* Internal control over // financial reporting__
text @ic3 Also called __@ic3+0.3 ICFR__
```

[u1] Grizzly buys [u1b] its payroll from Bear, so Grizzly is [u2] a user of Bear's service. [u3] That makes its auditor, [u3b] who audits Grizzly, [ti1] a user auditor. [pause 0.8] [is] Here's Grizzly's income statement. Its own people worked out [own] the sales, and [own2] the rent. But they [not] didn't work out [num] the payroll. [bear2] Bear did. [ask] So Grizzly's auditor wants to know if [ask2] the controls behind that number are any good, [at] and those controls aren't at Grizzly. [at2] They're at Bear. [open] That's a {SOC 1|sock one}. It covers the controls that matter to [cust] a customer's financial reporting, and if you open one up, this is what's inside. [obj] There's a goal, [goal] called [goal2] a control objective. [obj2] "Payroll changes are authorized." [tst] Then there's what you tested, [res] and what you found. [mgt] Now, who decided that this was the goal? [mgt2] Bear's own management. [may] And only [may2] three groups may read the report: [m1] Bear, [m2] its clients, and [m3] those clients' auditors. [non] A company that might sign up [non2] isn't on that list. [pause 0.8] [ic] There's a phrase to look for, too. [ic2] Internal control over financial reporting, [ic3] or ICFR. When that's what the reader cares about, [ti4] it's a SOC 1.

## The company that might sign up (promises)

```screen
# A new client would hand over __@ti1 its people's data__
cards h=230
- @q1 ![stolen-badge] Can a stranger // __@q1b get in__?
- @q2 ![calendar] Will it run // __@q2b on payday__?
- @q3 ![payslips-sealed] What happens // to __@q3b their details__?
--- @so
# That is __@so+0.4 a SOC 2__
[left 38]
image criteria-measuring-stick 1:1 w=460
[right]
big @s1 __@s1+0.3* Security__ ;; Always covered
big @s2 Up to __@s2+0.3 four more__ ;; If Bear Co.'s management adds them
--- @crit
# Bear Co. __@ti3=yellow doesn't write the criteria__ in a SOC 2
[left 50]
doc SOC 1 report ;; Bear Co.'s payroll system
- (hl@own1) (label) Control objective
- Payroll changes are authorized
big @bow Set by // __@bow+0.3 Bear Co.'s management__
[right]
doc SOC 2 report ;; Bear Co.'s payroll system
- (hl@aic) (label) Criterion CC6.2
- Access is given, and taken away
big @aicpa Set by // __@aicpa+0.3 the AICPA__
--- @rst
# A SOC 2 is restricted too, but to __@wid2 a wider circle__
[left 38]
image readers-by-name 1:1 w=460
[right]
big @wid People who __@wid+0.6 know enough // to understand it__
list ticks
- @pro A company that __@pro2 might sign up__
--- @five
# A SOC 2 has __@fv five subjects__ to choose from
table Subject | In the report?
- @f1 :lock: __@f1+0.2* Security__ | Always
- @f2 :power: __@f2+0.2* Availability__ | If Bear Co. adds it
- @f3 :list-checks: __@f3+0.2* Processing integrity__ | If Bear Co. adds it
- @f4 :file-lock: __@f4+0.2* Confidentiality__ | If Bear Co. adds it
- @f5 :contact: __@f5+0.2* Privacy__ | If Bear Co. adds it
text @cat Together: __@cat2* the trust services categories__
```

So what does that company want to know? It'd be sending Bear the bank account of [ti1] everybody who works there. [q1] So, can a stranger [q1b] get in? [q2] Will Bear be up and running [q2b] on payday? [q3] And what will Bear do with all those people's [q3b] details, while it has them, and after that? [so] That's a {SOC 2|sock two}. [s1] It always covers security, [s2] and management can add up to four more subjects. [crit] Inside, it looks a lot like a {SOC 1|sock one}. There's a goal, a test, and a result. But look at where the goal comes from. [own1] In a {SOC 1|sock one}, [bow] Bear's management sets it. [aic] In a {SOC 2|sock two}, [ti3] it's one of the trust services criteria, [aicpa] and those come from the {AICPA|A I C P A}. [rst] A {SOC 2|sock two} is restricted, too. But its circle [wid2] is wider. [wid] It takes in people who know enough to understand it, [pro] and a company that [pro2] might sign up can be one of them. [pause 0.8] [five] Here are [fv] all five of those subjects. [f1] Security, [f2] availability, [f3] processing integrity, [f4] confidentiality, [f5] and privacy. [cat] They're called [cat2] the trust services categories, and we'll go through them one by one in the next video.

## Somebody reading the website (public)

```screen
# On the website, the reader could be __@ti1 anybody__
[left 38]
image laptop 1:1 w=460
[right]
big @res2 Bear Co. __@res3=yellow can't send them // a restricted report__
text @wi So what is __@wi2 in a SOC 2__, // and what could come out?
--- @op
# A SOC 3 __@ti2 leaves out the tests__
svg h=560
<g data-at="op" data-fx="fade"><rect x="190" y="14" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="218" y="72" font-weight="500">Our opinion</text><path d="M218 112h230M218 140h205M218 168h140" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="as" data-fx="fade"><rect x="530" y="14" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="558" y="72" font-weight="500" hl="as2">Its assertion</text><path d="M558 112h235M558 140h180" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="de" data-fx="fade"><rect x="894" y="38" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="882" y="26" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="870" y="14" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="898" y="72" font-weight="500">The system</text><path d="M898 112h235M898 140h215M898 168h235M898 196h200M898 224h225" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="te" data-fx="fade"><rect x="1244" y="38" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="1232" y="26" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="1220" y="14" width="290" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1248" y="72" font-weight="500">Our tests</text><path d="M1248 112h235M1248 140h225M1248 168h210M1248 196h235M1248 224h220" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="380" font-weight="500">SOC 2</text>
<g data-at="op"><text x="335" y="380" text-anchor="middle">Yes</text></g><g data-at="as"><text x="675" y="380" text-anchor="middle">Yes</text></g><g data-at="de"><text x="1015" y="380" text-anchor="middle">In detail</text></g><g data-at="te"><text x="1365" y="380" text-anchor="middle">All of them</text></g>
<path class="gr" d="M0 420H1560" />
<g data-at="s3"><text x="0" y="484" font-weight="500" hl="s3n*">SOC 3</text></g>
<g data-at="s3a"><text x="335" y="484" text-anchor="middle" hl="s3a+0.2">Yes</text><text x="675" y="484" text-anchor="middle" hl="s3a+0.5">Yes</text></g><g data-at="s3b"><text x="1015" y="484" text-anchor="middle" hl="s3b+0.2">Briefly</text></g><g data-at="s3c"><text x="1365" y="484" text-anchor="middle" hl="s3c+0.2*">None</text></g>
--- @gen
# A SOC 3 is __@gen2 for general use__
[left 38]
image megaphone 1:1 w=460
[right]
list plain
- @sub The __@sub2 same subjects__ as a SOC 2
- @web It can go __@web2 on the website__
```

Then there's the person on the website. That could be [ti1] anybody, [res2] so Bear [res3] can't send them a restricted report. [wi] What's [wi2] in a {SOC 2|sock two}? [op] Your opinion, [as] a written statement from Bear's management, called its [as2] assertion, [de] a long description of the system, [te] and every test you did. [s3] Now take out what a stranger couldn't follow. [s3a] Keep the opinion and the assertion. [s3b] Shorten the description. [s3c] And leave out [ti2] the tests. That's a [s3n] {SOC 3|sock three}. [gen] [sub] It's about [sub2] the same subjects as a {SOC 2|sock two}, but it's [gen2] for general use, [web] so Bear can put it [web2] on the website.

## The investors (whole)

```screen
# The investors ask about __@ti1 cyber risk__
[left 38]
image gear-shop 1:1 w=460
[right]
big Grizzly Inc. __@gear makes outdoor gear__
text @inv Its investors want to know // __@inv2 how it handles cyber risk__
--- @b1
# Grizzly Inc. __@none=yellow doesn't run a system for anybody__
svg h=540
<g data-at="b1"><text x="0" y="96" font-weight="500">Bear Co.</text><text x="0" y="144" hl="b1+0.5">SOC 1, 2, or 3</text></g>
<g data-at="b1"><picture name="pay-stubs" x="700" y="150" width="150" height="140" /><text x="700" y="206" text-anchor="middle" hl="one">Payroll</text></g>
<g data-at="b2"><g style="filter:grayscale(1) opacity(0.5)"><picture name="invoice" x="950" y="150" width="150" height="140" /></g><text x="950" y="206" class="ax" text-anchor="middle">Billing</text><g style="filter:grayscale(1) opacity(0.5)"><picture name="id-badge" x="1200" y="150" width="150" height="140" /></g><text x="1200" y="206" class="ax" text-anchor="middle">Hiring</text><g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="1450" y="150" width="150" height="140" /></g><text x="1450" y="206" class="ax" text-anchor="middle">Website</text></g>
<path class="gr" d="M0 262H1560" />
<g data-at="gzl"><text x="0" y="386" font-weight="500">Grizzly Inc.</text></g><text data-at="cyb" data-fx="fade" x="0" y="434" hl="cyb+0.5*">SOC for Cybersecurity</text>
<g data-at="g1"><picture name="blueprint-small-edits" x="700" y="440" width="150" height="140" /><text x="700" y="496" text-anchor="middle">Design</text></g>
<g data-at="g1+0.35"><picture name="packages" x="950" y="440" width="150" height="140" /><text x="950" y="496" text-anchor="middle">Orders</text></g>
<g data-at="g1+0.70"><picture name="id-badge" x="1200" y="440" width="150" height="140" /><text x="1200" y="496" text-anchor="middle">Hiring</text></g>
<g data-at="g1+1.05"><picture name="monitor" x="1450" y="440" width="150" height="140" /><text x="1450" y="496" text-anchor="middle">Website</text></g>
--- @any
# __@any2 Any kind of company__ can have this one
[left 38]
image whole-city-model 1:1 w=480
[right]
big @gu For general use
list ticks
- @i1 Investors
- @i2 Lenders
- @i3 Anybody else
--- @in0
# Inside a __@ti4 SOC for Cybersecurity__ report
cards h=230
- @in1 ![owner-writes-the-story] Description ;; Management's // __@in1b cyber program__
- @in2 ![management-signs-assertion] Assertion ;; __@in2b Signed__ // by management
- @in3 ![signs-report] Your opinion ;; On the __@in3b description__ // and the __@in3c controls__
text @cr The controls can be measured against the __@cr2 NIST Cybersecurity Framework__
small NIST: the National Institute of Standards and Technology
```

And the last message was from Grizzly. It [gear] makes outdoor gear, [inv] and its investors want to know [inv2] how it handles [ti1] cyber risk. [b1] Now, all of Bear's reports are about [one] one system, the one that it runs for its clients. [b2] They don't cover everything else that Bear does. [gzl] But Grizzly [none] doesn't run a system for anybody. So what would a {SOC 2|sock two} even be about? [cyb] There's a fourth report for this, called {SOC|sock} for Cybersecurity. [g1] It looks at how a whole company manages cyber risk, [any] and [any2] any kind of company can have one. [gu] It's for general use, so Grizzly can show it to [i1] investors, [i2] lenders, [i3] or anybody else. [pause 0.8] [in0] So what's inside [ti4] this one? [in1] Management describes [in1b] its program for cyber risk. [in2] It [in2b] signs an assertion. [in3] And you give an opinion, on [in3b] that description, and on [in3c] the controls. [cr] For the controls, Grizzly can pick a framework that people already know, such as [cr2] the NIST Cybersecurity Framework.

## A new system has no history (type)

```screen
# SOC 1 and SOC 2 reports come in __@ti1 two types__
[left 38]
image too-new-for-history 1:1 w=460
[right]
big @k1 Kodiak Corp. ;; It __@k1b processes insurance claims__
list plain
- @t0 __@t0b September 1__: a new system starts
- @yr Its clients want a report __@yr2 this year__
- @hy A whole year to test? __@hy2=yellow Not yet__
--- @t1
# You __@ti2=yellow can't test months__ that haven't happened
timeline 0..10 pad=170
- @t1 0 September 1 ;; New system starts
- @t1 3 November 30 ;; Type 1
- @t2 10 June 30 ;; Type 2
- @t2a span green 4..10 Six months, tested
buckets h=200
- @t1b ![photo-camera] __@t1b+0.3* Type 1__ covers one day ;; __@t1c The description__, and __@t1d the design__
- @t2b ![samples-through-the-year] __@t2b+0.3* Type 2__ covers a period ;; Those two, and __@t2c whether it worked__
--- @say
# Management __@say2 goes first__, and then you
[left 38]
image management-signs-assertion 1:1 w=460
[right]
big @sg It signs __@sg2 the assertion__
big @yo Your opinion covers // __@yo2 the same points__
--- @fp
# SOC 1 and SOC 2 __@ti4 word it differently__
[left 50]
doc Bear Co.'s assertion ;; SOC 1, Type 2
- The description ==@fp2 fairly presents== the system
- Controls are suitably designed
- (hl@opr) They operated effectively
[right]
doc Bear Co.'s assertion ;; SOC 2, Type 2
- The description follows ==@dc2 the description criteria==
- Controls are suitably designed
- (hl@opr+0.3) They operated effectively
[full]
text @wd If management won't sign: __@wd2=yellow withdraw__, where the law lets you
--- @rel
# A user auditor usually needs __@ti5 a Type 2__
[left 38]
image user-auditor-reads-report 1:1 w=460
[right]
list plain
- @rl1 Type 1: were the controls __@rl1b designed well, // on one day__?
- @rl2 Type 2: did they __@rl2b work all through the period__?
- @rl3 That period has to __@rl3b overlap the client's year__
```

{SOC 1|sock one} and {SOC 2|sock two} reports also come in [ti1] two types. Say that [k1] Kodiak [k1b] processes insurance claims, [t0] and it started on a new system on [t0b] September 1. [yr] Its clients want a report [yr2] by the end of the year. [hy] Can you test whether the controls worked all year? [hy2] There isn't any year yet. [t1] So the first report is [ti2] a Type 1, as of November 30. [t1b] It covers [t1c] the description, and [t1d] how the controls are designed, on that day. [t2] Then comes a Type 2, [t2a] once there are six months to look at. [t2b] It covers those same two things, [t2c] and whether the controls worked. That's what most readers are waiting for. [say] In both of them, [say2] management goes first. [sg] It signs [sg2] that assertion, [yo] and your opinion covers [yo2] the same points. [fp] For a {SOC 1|sock one}, the description [fp2] fairly presents the system. [dc2] For a {SOC 2|sock two}, [ti4] it follows the description criteria. [opr] And a Type 2 adds a line, that the controls really worked. [wd] If management won't sign, you [wd2] withdraw, where the law lets you. [pause 1.5] [rel] So which type does Grizzly's auditor need? [rl1] A Type 1 only says that the controls were [rl1b] designed well, on one day. [rl2] To rely on them, the auditor has to know that they [rl2b] worked. [ti5] That takes a Type 2, [rl3] and its period has to [rl3b] overlap Grizzly's own year.

## Start from the reader (tree)

```screen
# Start with __@ti1 who is asking__
svg h=640
<g data-at="f1"><text x="200" y="40" text-anchor="middle" hl="f1+0.3">A service</text><text x="200" y="86" text-anchor="middle" hl="f1+0.3">for customers?</text></g>
<g data-at="f2"><text x="600" y="40" text-anchor="middle" hl="f2+0.3">Their financial</text><text x="600" y="86" text-anchor="middle" hl="f2+0.3">statements?</text></g>
<g data-at="f3"><text x="1000" y="40" text-anchor="middle" hl="f3+0.3">Can anybody</text><text x="1000" y="86" text-anchor="middle" hl="f3+0.3">read it?</text></g>
<g data-at="f4"><text x="1400" y="40" text-anchor="middle" hl="f4+0.3">They need</text><text x="1400" y="86" text-anchor="middle" hl="f4+0.3">the details</text></g>
<trail y="160" stops="f1 200, f2 600, f3 1000, f4 1400" />
<g data-at="f2"><text x="400" y="134" class="ax" text-anchor="middle">Yes</text></g><g data-at="f3"><text x="800" y="134" class="ax" text-anchor="middle">No</text></g><g data-at="f4"><text x="1200" y="134" class="ax" text-anchor="middle">No</text></g>
<g data-at="f1n" data-fx="fade"><path d="M200 186V262M190 250L200 262L210 250" fill="none" stroke="var(--text)" stroke-width="3" /><text x="224" y="236" class="ax">No</text></g>
<g data-at="f2y" data-fx="fade"><path d="M600 186V262M590 250L600 262L610 250" fill="none" stroke="var(--text)" stroke-width="3" /><text x="624" y="236" class="ax">Yes</text></g>
<g data-at="f3y" data-fx="fade"><path d="M1000 186V262M990 250L1000 262L1010 250" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1024" y="236" class="ax">Yes</text></g>
<g data-at="f4r" data-fx="fade"><path d="M1400 186V262M1390 250L1400 262L1410 250" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="f1n"><picture name="shareholders" x="200" y="450" width="220" height="170" /><text x="200" y="506" text-anchor="middle" font-weight="500" hl="f1n+0.5*">SOC for</text><text x="200" y="552" text-anchor="middle" font-weight="500" hl="f1n+0.5*">Cybersecurity</text><text data-at="f1w" x="200" y="604" class="ax" text-anchor="middle">The investors</text></g>
<g data-at="f2y"><picture name="audit" x="600" y="450" width="220" height="170" /><text x="600" y="506" text-anchor="middle" font-weight="500" hl="f2y+0.5*">SOC 1</text><text data-at="f2w" x="600" y="558" class="ax" text-anchor="middle">The client's auditor</text></g>
<g data-at="f3y"><picture name="laptop" x="1000" y="450" width="220" height="170" /><text x="1000" y="506" text-anchor="middle" font-weight="500" hl="f3y+0.5*">SOC 3</text><text data-at="f3w" x="1000" y="558" class="ax" text-anchor="middle">The website</text></g>
<g data-at="f4r"><picture name="handshake" x="1400" y="450" width="220" height="170" /><text x="1400" y="506" text-anchor="middle" font-weight="500" hl="f4r+0.5*">SOC 2</text><text data-at="f4w" x="1400" y="558" class="ax" text-anchor="middle">A company that</text><text data-at="f4w" x="1400" y="604" class="ax" text-anchor="middle">might sign up</text></g>
```

So on Monday afternoon, you can answer [ti1] all four of them. [f1] First, is it about a service that somebody runs for customers? [f1n] If it isn't, that's {SOC|sock} for Cybersecurity, [f1w] and that's for Grizzly's investors. [f2] If it is, are we talking about those customers' financial statements? [f2y] That's a {SOC 1|sock one}, [f2w] for Grizzly's auditor. [f3] If not, does anybody at all have to be able to read it? [f3y] That's a {SOC 3|sock three}, [f3w] for the website. [f4] And if the readers need the details, and know enough to follow them, [f4r] it's a {SOC 2|sock two}. [f4w] That's for the company that might sign up.

## Three more on Tuesday (try)

```screen
# On Tuesday, there are __@ti1 three more__
cards h=240
- @p1 ![four-regulators-desk] A regulator ;; How does Bear Co. // __@p1b keep out strangers__?
- @p2 ![banker] An investment fund ;; It asks __@p2b the same thing__
- @p3 ![audit] Another client's // auditor ;; About __@p3b that client's payroll__
text @wh What does __@wh2 each of them__ get?
--- @ans
# The question can be the same, and __@ti2 the report isn't__
table Who is asking | What they get | Why
- @a1 The regulator | __@a1b* SOC 2__ | __@a1c Knows the business__
- @f0 The fund | __@f0b* SOC 3__ | __@f0c=yellow Not a party__ to the SOC 2
- @e1 The client's auditor | __@e1b* SOC 1__ | About __@e1c the client's numbers__
text @sm What matters is __@sm2 the subject__, and __@sm3 the reader__
```

And on Tuesday, there are [ti1] three more. [p1] A regulator that oversees payroll companies asks how Bear [p1b] keeps strangers out of its system. [p2] An investment fund that might buy Bear's shares asks [p2b] the same thing. [p3] And the auditor of another client writes, [p3b] about that client's payroll. [wh] So what does [wh2] each of them get? [pause 1.5] [ans] [a1] The regulator can have [a1b] the {SOC 2|sock two}, because it [a1c] knows this business well enough to understand it. [f0] The fund asked the same question, but it [f0c] isn't one of the parties that report is meant for, [f0b] so it gets the {SOC 3|sock three}. [e1] And the auditor [e1b] gets the {SOC 1|sock one}. [e1c] [sm] So [sm2] the subject matters, [ti2] and so does [sm3] the reader.

## All four, side by side (recap)

```screen
# __@ti1 Four reports__, and two types
recap
- @r1 :calculator: SOC 1 | @r1b The customer's __@r1c* financial statements__
- @r2 :lock: SOC 2 | @r2b __@r2c* Security__ and more, for readers who __@r2d know enough__
- @r3 :globe: SOC 3 | @r3b The short one, __@r3c* for anybody__
- @r4 :building-2: SOC for Cybersecurity | @r4b How __@r4c* a whole company__ manages cyber risk
- @r5 :calendar: Type 1 | @r5b The design, __@r5c* on one day__
- @r6 :calendar-range: Type 2 | @r6b __@r6c* Did the controls work__, over a period?
```

Here are [ti1] all four, side by side. [r1] A SOC 1 is about [r1b] the controls behind [r1c] a customer's financial statements. [r2] A SOC 2 is [r2b] about [r2c] security, and whatever else management adds, for readers who [r2d] know enough. [r3] A SOC 3 is [r3b] the short version, [r3c] for anybody. [r4] And SOC for Cybersecurity is [r4b] about how [r4c] a whole company manages cyber risk. [r5] Then there's the type. A Type 1 looks at [r5b] the design, [r5c] on one day. [r6] A Type 2 goes on to ask [r6b] whether [r6c] the controls worked, over a period.

## Where to go next (outro)

[links] So before you pick a report, ask who's going to open it. [next] In the next video, we'll take three promises that Polar makes to its customers, and see which criteria each one brings into its {SOC 2|sock two}.
