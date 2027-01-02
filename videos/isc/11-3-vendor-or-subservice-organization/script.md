---
number: 11.3
title: Vendor or subservice organization?
subtitle: Which companies belong in the report, and how to show them
bear: chapters
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## The lights go out in another city (hook)

```screen
# Some of a company's vendors __@bel belong in its SOC 2 report__
cards h=250
- @sub ![company-behind-company] __@sub1* Subservice organization__ ;; The reader has to // __@sub2 know about it__
- @ven ![delivery-truck] __@ven1* Vendor__ ;; It __@ven2 stays out__
--- @storm
# The power fails __@bld in somebody else's building__
[left 38]
image data-center 1:1 w=460
[right]
note @own Owned by Polar Inc.? ;; __@own+0.3=yellow No__
note @run Run by Polar Inc.? ;; __@run+0.3=yellow No__
note @dn Who notices? ;; __@dn 1,850 businesses__ that // can't open their books
text @so Does it belong in Polar Inc.'s report, // or is it __@els somebody else's problem__?
```

A company that gets a SOC 2 report hires other companies, too. [sub] Some of them matter so much to the service that [bel] they have to be in the report. They're called [sub1] subservice organizations, and [sub2] a reader has to know about them. [ven] All the others are [ven1] just vendors, [ven2] and they stay out. [pause 0.8] [storm] Say there's a storm in another city, and the power fails [bld] in one of the buildings. [own] Polar doesn't own that building. [run] Nobody from Polar works there. But Polar's servers are inside, and when they stop, [dn] 1,850 businesses can't open their books. [so] So does that building belong in Polar's {SOC 2|sock two} report, or is it [els] somebody else's problem? [title] In this video, we'll [test] take four companies that work for Polar, decide which ones belong in its report, and [carve] see the two ways [inside] to put them there.

## Two questions for each company (test)

```screen
# Four companies __@ti1 work for Polar Inc.__
cards h=230
- @k ![data-center] Kingfisher Industries ;; Runs the two // __@k0 data centers__
- @s ![bank] A subsidiary ;; Loads __@s0 the bank files__ // every night
- @t ![typing] A translator ;; Writes the __@t0 help pages__ // in Spanish
- @c ![meal-delivery] A caterer ;; Brings __@c0 lunch__ // to the office
--- @q1
# First: __@q1b is its work part of the service__?
table Company | What it does | Part of the service?
- Kingfisher Industries | The servers | @k1 __@k1+0.3* Yes__
- Subsidiary | The bank files | @s1 __@s1+0.3* Yes__
- Translator | The help pages | @t1 __@t1+0.3* Yes__
- Caterer | Lunch | @c1 __@c1+0.3=yellow* No__
text @c3 Lunch is __@c3b just a vendor__, and you're done with it
--- @q2
# Then: does Polar Inc. __@q2b need its controls__?
table Company | Why | Its controls needed?
- @k2 Kingfisher Industries | Who else can __@k2c guard that door__? | __@k2b* Yes__
- @s2 Subsidiary | It loads the files __@s2b alone__ | __@s2b* Yes__
- @t2 Translator | Polar Inc. __@t2c reads every page__ | @t2n __@t2n+0.3=yellow* No__
text @t3 The translator is __@t3b a vendor, too__
--- @res
# Two yeses __@res1* make it a subservice organization__
cards h=260
- @rk ![data-center] Kingfisher Industries ;; __@rk1* Subservice__
- @rs ![bank] The subsidiary ;; __@rs1* Subservice__
text @rt The translator and the caterer are __@rt1 vendors__
```

Here are the four. [ti1] [k] Kingfisher runs the two [k0] data centers. [s] A subsidiary of Polar's own loads [s0] the bank files every night. [t] A translator writes [t0] the help pages in Spanish. [c] And a caterer brings [c0] lunch to the office. [q1] Ask about each one: [q1b] is its work part of the service that customers get? [k1] The servers are. [s1] The bank files are. [t1] So are the help pages, since customers read them inside the software. [c1] Lunch isn't, [c3] so that's [c3b] just a vendor, and you're done with it. [q2] Then ask: to keep its promises, does Polar [q2b] need that company's own controls to work? [k2] Kingfisher's, [k2b] yes. Polar can't [k2c] guard a door in another city. [s2] The subsidiary's, [s2b] yes. [t2] But the translator's? Somebody at Polar [t2c] reads every page before it goes up. If the translator has a bad day, [t2n] Polar catches it alone. [t3] So that's [t3b] a vendor, too. [res] Two yeses [res1] make it a subservice organization. [pause 0.8] [rk] So Kingfisher [rk1] is one, [rs] and so is [rs1] the subsidiary. [rt] The other two [rt1] are vendors.

## One company stays outside (carve)

```screen
# There are __@two two ways__ to show one
[left 38]
image include-or-leave-out 1:1 w=460
[right]
big @mg Management picks the way // __@mg2 separately for each company__
note @w1 Kingfisher Industries ;; One way
note @w2 The subsidiary ;; The same way, or __@w2b the other__
--- @out
# The carve-out method __@out2* leaves its controls outside__
[left 56]
doc Polar Inc.'s SOC 2 report ;; From the description
- @nm __@nm1 Kingfisher Industries__ __@nm2 runs the data centers__
- @cs0 Polar Inc. counts on it to:
- @cs1 __@cs1b Keep strangers out__ of the building
- @cs2 __@cs2b Protect the servers__ from fire, flooding, and power loss
[right]
image data-center 1:1 w=300
text @cso __@cso1* CSOCs__: complementary // subservice organization controls
--- @tst
# You don't test __@tst1 Kingfisher Industries' controls__
table Whose control | Do you test it?
- @x1 Kingfisher Industries guards the door | __@x1b=yellow* No__
- @mon Polar Inc. checks on Kingfisher Industries | __@mon1* Yes__
--- @big
# It is __@big1* the usual way with a big host__
[left 38]
image badge-at-every-door 1:1 w=460
[right]
big @door It won't __@door1 open its doors // for every customer's auditor__
--- @ownr
# Readers can ask for __@ownr1* its own SOC report__
table In this report | Service organization | Customer
- Polar Inc.'s SOC 2 | Polar Inc. | The bakery
- @kr Kingfisher Industries' SOC 2 | __@kr1* Kingfisher Industries__ | @cust __@cust1* Polar Inc.__
text @nam The names go __@nam1 with the report__, // and not with the company
```

So Kingfisher's in the picture. Now, [two] how do you show it? [mg] Management picks one of two ways, and it picks [mg2] separately [w1] for each [w2] [w2b] company. [out] The first is the carve-out method. [out2] Kingfisher's controls stay outside the report. [nm] Polar's description [nm1] still names it and [nm2] says what it does. [cs0] And it lists the controls that Polar's counting on, [cso] called [cso1] complementary subservice organization controls. [cs1] Kingfisher [cs1b] keeps strangers out of the building. [cs2] It [cs2b] protects the servers from fire, flooding, and power loss. [tst] You don't test [tst1] any of those. [x1] [x1b] [mon] What you do test is [mon1] the way that Polar checks on them, since that's Polar's own control. [big] This is [big1] the usual way with a big hosting company, [door] since it won't [door1] open its doors for the auditors of every customer. [ownr] And if Polar's customers want to know more about Kingfisher, they ask for [ownr1] Kingfisher's own {SOC|sock} report. [kr] In that one, [kr1] Kingfisher is the service organization, [cust] and Polar's [cust1] just a customer. [nam] The names go [nam1] with the report, and not with the company.

## The subsidiary goes inside (inside)

```screen
# The inclusive method __@in2* brings it inside__
cards h=250
- @i1 ![laptop] Polar Inc.'s controls ;; Described, and // __@i1b* tested__
- @i2 ![bank] The subsidiary's ;; Described, and // __@i2b* tested__
- @i3 ![data-center] Kingfisher Industries ;; Still __@i3b* carved out__
--- @more
# It __@more1 asks for more__
buckets h=230
- @sg ![management-signs-assertion] A second assertion ;; __@sg1* The subsidiary signs, too__
  - @sg2 In writing, by __@sg3 its own management__
- @ind ![independence-fence] Independence ;; __@ind1* You need it from both__
  - @cv A carve-out __@cv1=yellow doesn't need it__
--- @why
# It takes a company that is __@why1* willing to open up__
[left 38]
image supplier-room-opened 1:1 w=460
[right]
big @grp Usually, that is // __@grp1 one in the same group__
```

The second is the inclusive method. [in2] The other company comes inside. [i1] Management describes Polar's controls, [i1b] and you test them. [i2] It describes the subsidiary's, too, [i2b] and you test those as well, all in one report. [i3] Kingfisher can [i3b] stay carved out in that same report. [more] But this way [more1] asks for more. [sg] The subsidiary's management [sg1] has to sign [sg2] [sg3] its own assertion. [ind] And you have to be [ind1] independent of the subsidiary, the way that you are of Polar. [cv] With a carve-out, [cv1] you don't. [why] So it only works with a company that's [why1] willing to open up, and [grp] that's usually [grp1] one in the same group.

## The report nobody opened (monitor)

```screen
# The company __@chk has to keep checking__ on its data centers
[left 56]
doc Email ;; To: Polar Inc.'s vendor manager
- @rep __@rep1 Kingfisher Industries' SOC 2 report__ for the year is attached
- @fil (label) Reply
- @fil __@fil1 Thanks!__ __@fil2 Saved__ to the vendor folder
[right]
image filing-pile 1:1 w=340
text @isc Is that __@isc1 a control__?
--- @no
# Getting the report __@no1=yellow* isn't a control__
[left 38]
image open-door 1:1 w=460
[right]
big @nob __@nob1 Nobody read it__
text @any What if it said that // __@any1=yellow anybody can walk in__?
--- @here
# Here is __@here1* one that you can test__
[left 60]
doc Review ;; Kingfisher Industries' SOC 2 report
- @m1 Does it cover our two data centers? | __@m1b Yes__
- @m2 Deviations, and what they mean | __@m2b 2__
- @m3 The controls that we have to do | __@m3b Done__
- @m4 (label) Approved by the chief information officer, March 3
[right]
image user-auditor-reads-report 1:1 w=340
text @m4b __@m4c Written down, // and approved__
--- @oth
# Reading the report __@oth1 isn't the only way__ to check
cards h=250
- @y1 ![supplier-room-opened] __@y1b Visit__ the building
- @y2 ![board] __@y2b Meet__ every month, and // go over what went wrong
- @y3 ![watching-the-provider] __@y3b Watch the service__, // such as every outage
--- @dat
# A report can __@dat1 stop too early__
timeline 0..12 pad=150
- @g1 4.5 w=420 January to September ;; __@g1b Its report covers this__
- @g2 10.5 w=420 October to December ;; __@g2b=yellow Nobody has looked__
buckets h=170
- @g3 ![letter] __@g3b* A bridge letter__ ;; Says __@g3c what has changed since__
- @g4 ![signing] It is only // __@g4b=yellow management's word__ ;; No auditor __@g4c has checked it__
```

Let's go back to that check on Kingfisher, [chk] because this is where it often goes wrong. You ask how Polar does it. The vendor manager opens a folder, and there it is: [rep] [rep1] Kingfisher's report. [fil] It came by email, somebody wrote back [fil1] "thanks," and [fil2] saved it. [isc] Is that [isc1] a control? [pause 1] [no] [no1] No. [nob] Nobody [nob1] read it. [any] If it said that [any1] anybody can walk into the building, Polar still wouldn't know. [here] Here's [here1] one that you can test. [m1] Somebody reads the report, and makes sure that it [m1b] covers the buildings that Polar uses. [m2] They look at each deviation, and [m2b] what it means for Polar. [m3] They check that Polar [m3b] does its own part. [m4] And they write it down, and [m4b] [m4c] somebody approves it. [pause 0.8] [oth] Reading the report [oth1] isn't the only way to check. [y1] Polar can [y1b] visit the building. [y2] It can [y2b] meet with Kingfisher every month, and go over what went wrong. [y3] And it can [y3b] watch the service itself, and follow up on every outage. [pause 0.8] [dat] And it has to look at the dates, because a report can [dat1] stop too early. [g1] Say Kingfisher's report [g1b] goes from January to September, [g2] but Polar's year runs until December. For those last three months, [g2b] nobody has looked. [g3] So Polar asks Kingfisher for [g3b] a bridge letter. It's a short letter that says [g3c] whether anything important has changed since the report ended. [g4] It helps, but it's only [g4b] the word of Kingfisher's management. No auditor [g4c] has checked it.

## A request in November (switch)

```screen
# A letter comes __@mid in the middle of your testing__
[left 56]
doc Letter from Polar Inc. ;; __@let November 14__
- This year, please __@sig1 carve out // our subsidiary__
- @sig (label) Polar Inc.'s management
[right]
image letter 1:1 w=340
text @pk Management __@pk1 picks the method__. // Can it do that?
--- @ask
# Ask __@ask1 why__
[left 38]
image interview-the-teams 1:1 w=460
[right]
note @r1 Has the subsidiary changed? ;; @r2 __@r2* No__
note @r3 So what is new? ;; @r4 __@r4=yellow* The deviations that you just found__
--- @when
# The letter came __@aft right after the deviations__
timeline 0..12 pad=150
- @w1 0 January ;; Method __@w1b agreed__
- @w2 9.9 w=300 Late October ;; __@w2b=yellow Deviations found__
- @w3 10.45 ^ November 14 ;; The __@w3b letter__
text @dis Carved out now, those deviations // would __@dis1=yellow disappear from the report__
--- @rsn
# A change needs __@rsn1* a reasonable justification__
cards h=250
- @no2 ![signing-no] __@no3* You say no__ ;; __@hid=yellow Hiding what you found__ // isn't a good reason
- @wd ![lastday] You __@wd1* withdraw__ ;; If Polar Inc. won't let // you finish, and __@law the law lets you__
```

Now it's November, and you're [mid] in the middle of testing. [let] A letter comes in. [sig] Polar would like to [sig1] carve out the subsidiary after all. [pk] Management [pk1] picks the method, so can it do that? [ask] [ask1] Ask why. [r1] Did something change at the subsidiary? [r2] No, nothing. [r3] So what's new? [r4] You are. You've just found deviations there, in who can get into the bank files. [when] Put it on a line. [w1] In January, everybody [w1b] agreed on the inclusive method. [w2] Late in October, [w2b] you found the deviations. [w3] And two weeks later, [aft] here's [w3b] the letter. [dis] If the subsidiary's carved out now, those deviations [dis1] disappear from the report. [rsn] A change like this needs [rsn1] a reasonable justification, and [no2] [hid] hiding what you found isn't one. [no3] So you say no. [wd] And if Polar won't let you finish the job that it agreed to, [wd1] you withdraw, [law] where the law lets you.

## What the reader sees (report)

```screen
# The two methods __@ti1 look different to a reader__
table  | <Carve-out | <Inclusive
- @o1 The description | <__@o1a A name, and CSOCs__ | <__@o1b Its controls__
- @o2 The assertions | <__@o2a One__ | <__@o2b Two__
- @o3 Your tests | <__@o3a How it is checked on__ | <__@o3b Its own controls, too__
--- @o4
# A carve-out opinion has __@if* an "if" in it__
cards h=250
- @ca ![data-center] Carve-out ;; Polar Inc.'s controls worked, // __@ca1* if the CSOCs did__
- @inc ![supplier-room-opened] Inclusive ;; Your opinion // __@inc1* covers both__
```

Here's how [ti1] the two look to somebody who reads the report. [o1] With a carve-out, they see [o1a] a name, and the controls that Polar's counting on. With the inclusive method, they see [o1b] the other company's controls. [o2] [o2a] One assertion, [o2b] or two. [o3] Your tests cover only [o3a] how Polar checks on it, [o3b] or its own controls, too. [o4] And with a carve-out, there's [if] an "if" in your opinion. [ca] Polar's controls did their job, [ca1] if Kingfisher's did theirs. [inc] With the inclusive method, your opinion [inc1] covers both.

## Three companies at Kodiak Corp. (try)

```screen
# Kodiak Corp. __@ins handles insurance claims__
cards h=250
- @v1 ![postbox] A mailing company ;; __@v1a Prints the checks__; // __@v1b nobody looks again__
- @v2 ![payslips-sealed] Bear Co. ;; Runs Kodiak Corp.'s // __@v2b own payroll__
- @v3 ![doctor] A doctor ;; Sees __@v3a hard claims__; // __@v3b staff check each one__
text @wh Which are __@wh1 subservice organizations__?
--- @ans
# __@only Only the first one__ gets two yeses
table Company | Part of the service? | Its controls needed? | So it is
- @a1 The mailing company | __@a1+0.3 Yes__ | @a1b __@a1b Yes__ | @a1c __@a1c* Subservice__
- @a2 Bear Co. | @a2b __@a2b=yellow No__ |  | @a2c __@a2c* A vendor__
- @a3 The doctor | __@a3+0.3 Yes__ | @a3b __@a3b=yellow No__ | @a3c __@a3c* A vendor__
```

Now take the same two questions to a different company. [ins] Kodiak handles insurance claims for its clients. [v1] One company [v1a] prints the checks, and mails them, and [v1b] nobody at Kodiak sees them again. [v2] Bear runs the payroll for [v2b] Kodiak's own people. [v3] And a doctor looks at [v3a] the hard claims, and then Kodiak's staff [v3b] go over every one again. [wh] Which of them are [wh1] subservice organizations? [pause 1.5] [ans] [a1] The checks are part of what clients pay for, [a1b] and nobody at Kodiak would catch a wrong one, [a1c] so that's a subservice organization. [a2] Bear is a service organization, and a big one. But it [a2b] isn't part of the claims service. [a2c] For this report, it's a vendor. [a3] The doctor's work is part of the service, [a3b] but Kodiak goes over all of it, [a3c] so that's a vendor, too. [only]

## The two questions, and the two ways (recap)

```screen
# __@ti1 Two questions__, and __@ti2 two ways__ to show the company
recap
- @e1 :layers: Question 1 | @e1b Is its work __@e1c* part of the service__?
- @e2 :key-round: Question 2 | @e2b Do you __@e2c* need its controls__?
- @e3 :check: Two yeses | @e3b It is __@e3c* a subservice organization__
- @e4 :scissors: Carve-out | @e4b __@e4c* Name it, list the CSOCs__, and don't test them
- @e5 :log-in: Inclusive | @e5b __@e5c* Describe it and test it__, with a second assertion
- @e6 :eye: Either way | @e6b The company __@e6c* has to keep checking on it__
```

So you have [ti1] two questions, and [ti2] two ways. [e1] First, [e1b] is its work [e1c] part of the service? [e2] Second, [e2b] do you [e2c] need its controls to work? [e3] With two yeses, [e3b] it's [e3c] a subservice organization. [e4] The carve-out method [e4b] [e4c] names it, and lists the controls you're counting on, but you don't test them. [e5] The inclusive method [e5b] [e5c] describes its controls and tests them, and its management signs an assertion, too. [e6] And either way, [e6b] the company that hired it [e6c] has to keep checking on it.

## Where to go next (outro)

[links] So being important to a company isn't enough. Ask if it's part of the service, and if you need its controls. [next] In the next video, we'll look at the controls that nobody at Polar or Kingfisher can do, because they belong to the customer. [date] See you there.
