---
number: 11.5
title: Can this firm take the job?
subtitle: Independence, scope, and what to plan for
bear: scale
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## An old photo of a door (hook)

```screen
# Before you take a SOC job, __@chk check three things__
cards h=250
- @in1 ![independence-fence] Independence ;; Are you far enough // __@in2* from the company__?
- @sc1 ![report] Scope ;; Will the report be // __@sc2* any use__?
- @mg1 ![management-signs-assertion] Management ;; Does it accept // __@mg3* its own part__?
text @nono One "no" is enough to __@nono1=yellow turn the job down__
--- @eml
# Bear Co. wants to __@hire hire your firm__
[left 56]
doc Email from Bear Co. ;; We need a SOC 1 Type 2 report on our payroll
- @e1 Employers | __@e1b 640__
- @e2 Servers | __@e2b At Kingfisher Industries__
- @e3 Can your firm start? | __@e3b January__
[right]
image letter 1:1 w=340
text @good It is __@good1 a good job__
--- @img
# Then you find __@img1 a photo__ in the old files
[left 38]
image closed-door 1:1 w=460
[right]
big @dr It's Kingfisher Industries' __@dr1 door__
text @lk Last year, your own firm // __@lk1=yellow* designed the locks on it__
```

Before a CPA firm takes a SOC job, [chk] it has to check three things. [in1] Is it independent, so far enough [in2] from the company to judge it fairly? [sc1] Is the scope, which is what the report covers, wide enough [sc2] to be any use? [mg1] And does the company's management [mg3] accept its own part of the work? [nono] If one answer is no, [nono1] the firm turns the job down. [pause 0.8] [eml] You're a partner at a CPA firm, and Bear has [hire] sent you an email. It wants a {SOC 1|sock one} report. [e1] It pays people for [e1b] 640 employers, [e2] its servers are at [e2b] Kingfisher's data center, [e3] and could you [e3b] start in January? [good] It's [good1] a good job, and you're about to say yes. [img] Then you open the old files, and you find [img1] a photo of a door. [dr] It's [dr1] Kingfisher's door. [lk] Last year, your own firm [lk1] designed the locks on it. [title] In this video, we'll [four] find out if your firm can still take this job, and [terms] what it has to think about before the work starts.

## Four parties, and who you owe distance (four)

```screen
# Who do you have to be __@dra independent of__?
svg h=600
<path data-at="kf" data-fx="fade" d="M900 250L1230 130" fill="none" stroke="var(--ahead)" stroke-width="5" />
<path data-at="em" data-fx="fade" d="M900 320L1230 420" fill="none" stroke="var(--ahead)" stroke-width="5" />
<g data-at="yo"><picture name="audit" x="130" y="370" width="220" height="200" /><text x="130" y="426" text-anchor="middle" font-weight="500" hl="yo">You</text></g>
<g data-at="be"><picture name="office" x="780" y="370" width="200" height="200" /><text x="780" y="426" text-anchor="middle" font-weight="500" hl="be">Bear Co.</text><text x="780" y="472" class="ax" text-anchor="middle">The client</text></g>
<g data-at="kf"><picture name="data-center" x="1380" y="190" width="240" height="180" /><text x="1380" y="236" text-anchor="middle" font-weight="500" hl="kf">Kingfisher Industries</text></g>
<g data-at="em"><picture name="shop" x="1380" y="470" width="190" height="180" /><text x="1380" y="520" text-anchor="middle" font-weight="500" hl="em">640 employers</text></g>
<path data-at="b!" data-fx="draw" d="M260 280H660" pathLength="1000" stroke-dasharray="1000" stroke="var(--green)" stroke-width="7" /><g data-at="b!"><text x="460" y="256" text-anchor="middle" hl="b+0.5">Always</text></g>
<g data-at="c!"><text x="1380" y="568" class="ax" text-anchor="middle" hl="c+0.3">No line needed</text></g>
<g data-at="rep!"><text x="1010" y="540" class="ax" text-anchor="middle" hl="rep">Not in the report</text></g>
--- @dep
# For Kingfisher Industries, __@dep1 it depends__
buckets h=250
- @k ![supplier-room-opened] Inclusive method ;; Its controls are inside the report
  - @k1 __@k1b* You need to be independent of it__
- @co ![closed-door] Carve-out method ;; Its controls are left out
  - @co1 __@co1b=yellow* You don't need to be__
```

Start with who's who. [yo] You're on the left. [be] Bear's your client. [kf] Kingfisher works for Bear, [em] and the 640 employers buy from it. Now [dra] draw a line to everybody that you have to be independent of. [b] Bear, always. You're giving an opinion on its controls. [c] The employers? No. If you audit one of them, or a partner owns some of its stock, that doesn't stop you here. You aren't [rep] reporting on them. [dep] And Kingfisher? [dep1] That one depends. [k] If Bear uses the inclusive method, Kingfisher's controls are inside the report, [k1] and [k1b] you need a line to it, too. [co] If it's carved out, [co1] [co1b] you don't.

## The photo cuts one line (cut)

```screen
# If its locks are in the report, __@ds* you test your own work__
[left 38]
image test-the-lock 1:1 w=460
[right]
note @in Kingfisher Industries is inside ;; Somebody has to __@in3 test the locks__
text @sr That's you, // __@sr1=yellow checking your own work__
big @inn So you __@inn1=yellow* turn the job down__
--- @ou
# If it is carved out, __@ou1* the old job doesn't stop you__
[left 38]
image closed-door 1:1 w=460
[right]
note @ou2 Are its locks in your report? ;; __@ou3 No__
note @ou4 Who asks you about them? ;; __@ou5 Nobody__
--- @who
# But __@who1* management picks the method__, and you don't
[left 38]
image boss 1:1 w=460
[right]
list numbers
- @who2 Bear Co. __@who2b picks__
- @who3 You __@who3b look at what it picked__
- @who4 You see __@who4b if you can take the job__
```

So here's what the photo does. [ds] Your firm designed those locks. [in] If Kingfisher is inside the report, somebody has to [in3] test whether the locks were designed well. [sr] That's you, [sr1] grading your own homework. You can't, [inn] so [inn1] you turn the job down. [ou] But say that Kingfisher's carved out. [ou2] Then its locks [ou3] aren't in your report, and [ou4] [ou5] nobody's asking you about them. So [ou1] the old job doesn't stop you. [who] Just remember who picks. It's [who1] Bear's management that picks the method. [who2] [who2b] [who3] You [who3b] look at what they picked, [who4] and then you see [who4b] if you can take the job.

## Four things in the file on Bear Co. (threats)

```screen
# What if the old job was __@ti1 for Bear Co. itself__?
cards h=230
- @t1 ![self-appraisal] You set up // its user logins ;; __@t1n* Self-review__
- @t2 ![two-hats-partner] You approve // code changes ;; __@t2n* Management // participation__
- @t3 ![megaphone] You praise it // in your ads ;; __@t3n* Advocacy__
- @t4 ![golf-outing] A partner // is a friend ;; __@t4n* Familiarity__
--- @mg
# You can't do __@mgj management's job__
[left 38]
image threats-safeguards-shield 1:1 w=460
[right]
list plain
- @mga You __@mga1 decide__ on its controls
- @mgb You __@mgb1 design__ them
- @mgc You __@mgc1 run__ them
text @mg2 You aren't independent, // and __@mg4=yellow* no safeguard fixes it__
--- @adv
# You may still __@adv1* give advice__
table Before the job | Who does it?
- @av1 Point out a gap in the controls | __@av1b Your firm may__
- @av2 Decide what to do about it | __@av2b* Bear Co.__
- @av3 Build the fix | __@av3b* Bear Co.__
```

Now, that line to Bear is always there. So what could cut it? Think about what your firm might have done [ti1] for Bear. [t1] It set up Bear's user logins. You'd be checking your own work, [t1n] and that's a self-review threat. [t2] It approves Bear's program changes. Then you're doing part of Bear's job. [t2n] That's management participation. [t3] It recommends Bear in its ads. You're on Bear's side now, [t3n] and that's advocacy. [t4] Or the partner and Bear's owner are old friends, and it's hard to doubt a friend. [t4n] That's familiarity. [mg] The hardest line runs round [mgj] management's job. If your firm [mga] [mga1] decides on Bear's controls, [mgb] or [mgb1] designs them, [mgc] or [mgc1] runs them, [mg2] it isn't independent, and [mg4] there's no safeguard that fixes it. [pause 0.8] [adv] That doesn't mean that you can't [adv1] help at all. [av1] Before the job starts, your firm may look at Bear's controls, and [av1b] point out a gap. [av2] But then [av2b] Bear decides what to do about it, [av3] and [av3b] Bear's own people build the fix.

## The client's second email (scope)

```screen
# Now Bear Co. wants to __@ti1 make the job smaller__
[left 54]
doc Second email from Bear Co.
- @s1 Please cover __@s1a only the paper paychecks__
[right]
image pay-stubs 1:1 w=340
text @s1b Most employers __@s1d pay by direct deposit__
text @s1c So the report would be // __@s1e=yellow no use to anybody__
--- @s2
# It also wants to __@s2a=yellow keep you away__ from some people
[left 54]
doc Second email from Bear Co.
- @s2 Our database team is busy, // so __@s2d please don't ask them // for anything__
[right]
image scope-limitation-locked-door 1:1 w=340
text @s2b They have __@s2e the evidence__
text @s2c You need __@s2f* everything, and everybody__
--- @s3
# So what do you __@s3a answer__?
[left 38]
image signing-no 1:1 w=460
[right]
big @s4 __@s4a* No__, unless it changes both
list plain
- @s5 A wider scope
- @s6 The people you __@s6+0.2 need to talk to__
```

Say that you're independent. You still aren't done. The next day, there's a second email. [s1] Bear would like you [ti1] to cover [s1a] only the paper paychecks. [s1b] Most of these employers [s1d] pay by direct deposit. [s1c] So a report on paper checks would tell their auditors almost nothing, and you don't take a job that's so narrow that [s1e] it's no use to anybody. [s2] And its database team is busy, so [s2a] [s2d] please don't ask them for anything. [s2b] But they're the ones with [s2e] the evidence. [s2c] Management has to give you [s2f] all the information, and let you talk to the people that you need. [s3] So you [s3a] explain what's missing, [s4] and [s4a] you say no, [s5] unless Bear [s6] fixes both.

## What the client has to agree to (terms)

```screen
# What has to be true __@ti1 on your side__?
[left 56]
doc About you
- @y1 You __@y1b know enough__ about payroll and IT
- @y4 The criteria are __@y4b suitable__, and readers __@y4c can get them__
- @y2 You expect to get __@y2b enough evidence__
- @y3 The scope is __@y3b wide enough__
[right]
image two-partners 1:1 w=340
--- @mgt
# What does __@mgt1 management accept__?
[left 60]
doc About Bear Co.'s management
- @m1 Writes the description, and __@m1b* signs the assertion__
- @m2 Sets the __@m2b control objectives__
- @m3 __@m3b Designs__ the controls
- @m4 Gives you __@m4b access__, and signs __@m4c a letter__ at the end
[right]
image management-signs-assertion 1:1 w=340
text @nas No assertion, // __@nas1=yellow no engagement__
--- @ltr
# Then __@ltr1* put it all in writing__
[left 56]
doc Engagement letter ;; Your firm and Bear Co.
- @h1 What __@h1b the report will cover__
- @h2 Which __@h2b criteria__ you will use
- @h3 What __@h3b each side is responsible for__
- @h4 What __@h4b kind of report__ to expect
[right]
image signing 1:1 w=340
text @h5 Agreed __@h5b before the work starts__
```

Bear gives in on both. So here's what has to be true before you sign. [ti1] On your side, [y1] your team [y1b] knows enough about payroll systems and IT. [y4] The criteria are [y4b] suitable, and the readers [y4c] can get them. [y2] You expect to get [y2b] enough evidence. [y3] And the scope's [y3b] wide enough. [mgt] On the other side, Bear's management [mgt1] accepts its part. [m1] It writes the description, and [m1b] it signs an assertion. [nas] If it won't sign one, [nas1] there's no engagement. [m2] In a {SOC 1|sock one}, it sets [m2b] the control objectives, [m3] and [m3b] it designs the controls that meet them. [m4] It gives you [m4b] access to everything, and at the end, [m4c] it signs a letter. We'll read that letter next time. [pause 0.8] [ltr] Then you [ltr1] put all of this in writing, in an engagement letter. [h1] It says what [h1b] the report will cover, [h2] and which [h2b] criteria you'll use. [h3] It says what [h3b] each side is responsible for, [h4] and what [h4b] kind of report Bear should expect. [h5] You both agree to it [h5b] before the work starts.

## Two findings, and which one matters (matter)

```screen
# Which one __@wor worries you more__?
cards h=250
- @f1 ![calendar] __@f1a 2 of 25__ pay runs ;; Review signed __@f1c a day late__. // __@f1b The supervisor was sick__
- @f2 ![no-review] __@f2a 1 of 25__ pay runs ;; No review at all. // __@f2b=yellow Skipped, to hide a raise__
--- @f2c
# The smaller number __@f2d* matters more__
buckets h=230
- @g1 ![user-auditor-reads-report] Not __@g1a one employer's books__ ;; What matters __@g1b to the readers__ // of this report
- @g2 ![key-not-handed-over] Not only numbers ;; One __@g2b administrator's login // left on__ can be material
```

You sign, and you start to plan. What would be bad enough to matter? Picture two findings. [f1] In [f1a] two pay runs out of 25, the review was signed [f1c] a day late. [f1b] The supervisor was sick. [f2] In [f2a] another one, nobody reviewed it at all. [f2b] And that's because a clerk skipped it, to hide a raise that nobody approved. Which one [wor] worries you more? [pause 1] [f2c] The second, and [f2d] it's the smaller number. Materiality works like that here. [g1] You aren't asking what's material to [g1a] one employer's financial statements. You're asking what matters about Bear's description, and its controls, [g1b] to the people who read the report. [g2] And a lot of that can't be counted. In a {SOC 2|sock two}, [g2b] one administrator's login that's left on might be material, with no dollars in it at all.

## Put the tests where the risk is (risk)

```screen
# Each dot is a test, and __@dot most sit near the risk__
svg h=540
<text x="368" y="432" class="sm" text-anchor="middle">Jan</text>
<text x="472" y="432" class="sm" text-anchor="middle">Feb</text>
<text x="576" y="432" class="sm" text-anchor="middle">Mar</text>
<text x="680" y="432" class="sm" text-anchor="middle">Apr</text>
<text x="784" y="432" class="sm" text-anchor="middle">May</text>
<text x="888" y="432" class="sm" text-anchor="middle">Jun</text>
<text x="992" y="432" class="sm" text-anchor="middle">Jul</text>
<text x="1096" y="432" class="sm" text-anchor="middle">Aug</text>
<text x="1200" y="432" class="sm" text-anchor="middle">Sep</text>
<text x="1304" y="432" class="sm" text-anchor="middle">Oct</text>
<text x="1408" y="432" class="sm" text-anchor="middle">Nov</text>
<text x="1512" y="432" class="sm" text-anchor="middle">Dec</text>
<path class="gr" d="M316 388H1560" />
<g data-at="ba"><text x="0" y="136" hl="ba">Backups</text></g><g data-at="ba" data-fx="fade"><circle cx="368" cy="124" r="12" fill="var(--ahead)" /><circle cx="680" cy="124" r="12" fill="var(--ahead)" /><circle cx="992" cy="124" r="12" fill="var(--ahead)" /><circle cx="1304" cy="124" r="12" fill="var(--ahead)" /></g>
<g data-at="db"><text x="0" y="372" hl="db">Database access</text></g><g data-at="db" data-fx="fade"><circle cx="368" cy="360" r="12" fill="var(--green)" /><circle cx="472" cy="360" r="12" fill="var(--green)" /><circle cx="576" cy="360" r="12" fill="var(--green)" /><circle cx="576" cy="328" r="12" fill="var(--green)" /><circle cx="680" cy="360" r="12" fill="var(--green)" /><circle cx="680" cy="328" r="12" fill="var(--green)" /><circle cx="680" cy="296" r="12" fill="var(--green)" /><circle cx="680" cy="264" r="12" fill="var(--green)" /><circle cx="784" cy="360" r="12" fill="var(--green)" /><circle cx="784" cy="328" r="12" fill="var(--green)" /><circle cx="784" cy="296" r="12" fill="var(--green)" /><circle cx="784" cy="264" r="12" fill="var(--green)" /><circle cx="784" cy="232" r="12" fill="var(--green)" /><circle cx="888" cy="360" r="12" fill="var(--green)" /><circle cx="888" cy="328" r="12" fill="var(--green)" /><circle cx="888" cy="296" r="12" fill="var(--green)" /><circle cx="888" cy="264" r="12" fill="var(--green)" /><circle cx="992" cy="360" r="12" fill="var(--green)" /><circle cx="992" cy="328" r="12" fill="var(--green)" /><circle cx="1096" cy="360" r="12" fill="var(--green)" /><circle cx="1200" cy="360" r="12" fill="var(--green)" /><circle cx="1304" cy="360" r="12" fill="var(--green)" /><circle cx="1408" cy="360" r="12" fill="var(--green)" /><circle cx="1512" cy="360" r="12" fill="var(--green)" /></g>
<g data-at="nw"><rect x="736" y="450" width="96" height="6" fill="var(--green)" /><text x="784" y="504" text-anchor="middle" hl="nw+0.4">New database</text></g>
--- @ba2
# The internal auditors can help __@ba3 with how many__
[left 38]
image three-copies-two-media 1:1 w=460
[right]
note @ba4 They tested the backups this year ;; You still __@ba5 do your own tests__
note @ba6 Their work counts ;; When you decide __@ba7 how many__
--- @al
# Two more places __@al0 to look__
cards h=260
- @al1 ![torn-report] Last year's report ;; What __@al2 went wrong__?
- @al3 ![fake-receipt] Fraud ;; Where could somebody __@al4 cheat__?
```

And where do you look hardest? You look where something's likely to go wrong. Every dot here is a test. [nw] In May, Bear moved its payroll to a new database. A big change is a risk, [db] so you do [dot] more tests of who can get into the database, before the move and after it. [ba] The backups didn't change, [ba2] and Bear's internal auditors [ba4] tested them this year. You still [ba5] do your own tests. [ba6] But you may take their work into account when you decide [ba3] [ba7] how many. [al] You'd also [al0] look at [al1] what [al2] went wrong in last year's report, [al3] and at where [al4] somebody could cheat.

## Yes or no? (try)

```screen
# A different client, and __@ti1 three facts__
cards h=250
- @v1 ![audit] You audit // __@v1b one of its customers__
- @v2 ![backup-ages-out] Your staff __@v2b run // its backups__ every night
- @v3 ![signing-no] Its management __@v3b won't sign // an assertion__
text @whi Which one __@whi1 still lets you say yes__?
--- @ans
# __@onl Only the first one__ is all right
table What you find | Can you take it? | Why
- @a1 You audit a customer | __@a1b* Yes__ | __@a1c It isn't in the report__
- @a2 You run its backups | __@a2b=yellow* No__ | __@a2c You run one of its controls__
- @a3 No assertion | __@a3b=yellow* No__ | __@a3c Management has to sign one__
```

Now take a new client, and [ti1] three more facts. [v1] You audit the financial statements of [v1b] one of its customers. [v2] Your staff [v2b] run its backups every night. [v3] Or its management [v3b] won't sign an assertion. [whi] Which one [whi1] still lets you say yes? [pause 1.5] [ans] [a1] Auditing a customer [a1b] is fine. [a1c] You don't have to be independent of the customers. [a2] Running the backups [a2b] isn't. [a2c] That's one of its controls, and your own staff do it. [a3] And without an assertion, [a3b] there's no engagement, [a3c] even if everything else is perfect. [onl]

## Before you say yes (recap)

```screen
# Before you say yes, __@ti1 check six things__
recap
- @r1 :building-2: The client | @r1b You are __@r1c* always independent of it__
- @r2 :server: A subservice organization | @r2b __@r2c* Only under the inclusive method__
- @r3 :store: The customers | @r3b __@r3c* No need__
- @r4 :settings: Its controls | @r4b __@r4c* Never yours__ to decide, design, or run
- @r5 :maximize: The scope | @r5b __@r5c* Wide enough__, with nobody off limits
- @r6 :pen-line: Management | @r6b It __@r6c* signs an assertion__
```

So before you say yes, [ti1] go down this list. [r1] You're [r1b] [r1c] always independent of the client. [r2] You're independent of a subservice organization [r2b] [r2c] only if it's inside the report. [r3] For the customers, [r3b] [r3c] there's no need. [r4] Your firm [r4b] [r4c] never decides on the client's controls, designs them, or runs them. [r5] The scope is [r5b] [r5c] wide enough, and nobody's off limits. [r6] And management [r6b] [r6c] signs its assertion.

## Where to go next (outro)

[links] So before you say yes, find out who's inside the report, and look in your own files. [next] In the next video, the year is over, and the testing's done, and then somebody tells you something new. We'll see what you have to do about it.
