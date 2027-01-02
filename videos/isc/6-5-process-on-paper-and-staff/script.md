---
number: 6.5
title: The process on paper, // and what staff do
subtitle: One gap: who would catch it, how often it happened, and how to close it
bear: laptop
spoken: shine
voice: Reece
links: Enterprise and Accounting Information Systems: the chapter, practice questions, and a simulation
---

## Two jobs, one clerk (hook)

```screen
# The manual says one thing, and __@dif people may do another__
[left 40]
image desk-differs-from-chart 1:1 w=480
[right]
big @m1 The manual ;; How the work is __@m1b supposed to go__
big @m2 The people ;; What __@m2b really happens__
text @m3 Find the difference, and __@m3b* fix it__
--- @man
# At Grizzly Inc., paying a bill __@two takes two people__
svg h=430 w=1680
<g data-at="j1" data-fx="fade"><picture name="clerk" x="330" y="300" width="290" height="290" /><text x="330" y="362" text-anchor="middle" hl="j1b">One clerk enters it</text></g>
<g data-at="j2" data-fx="fade"><path d="M560 170L1060 170M1049 159L1060 170L1049 181" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="j2" data-fx="fade"><picture name="signing" x="1290" y="300" width="290" height="290" /><text x="1290" y="362" text-anchor="middle" hl="j2b">Somebody else pays it</text></g>
--- @see
# But in the system, __@sam=yellow one clerk can do both__
svg h=430 w=1680
<picture name="clerk" x="330" y="300" width="290" height="290" /><text x="330" y="362" text-anchor="middle">The clerk</text>
<g data-at="s1" data-fx="fade"><path d="M1060 20H1360V318C1285.0 294 1150.0 344 1060 320Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1095" y="90" font-weight="500">Bill 408</text><text x="1095" y="150" hl="s1b">Entered</text></g>
<g data-at="s2" data-fx="fade"><rect x="1095" y="205" width="230" height="74" rx="14" fill="var(--green)" /><text x="1210" y="256" text-anchor="middle" style="fill:#fff" font-weight="500">Pay</text></g>
<g data-at="s1" data-fx="fade"><path d="M560 170L1010 170M999 159L1010 170L999 181" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @why
# Why does that matter?
[left 42]
image fake-receipt 1:1 w=480
[right]
list numbers
- @y1 A clerk could __@y1b=yellow make up__ a bill
- @y2 Then __@y2b=yellow enter__ it
- @y3 Then __@y3b=yellow pay__ it
text @y4 And __@y4b=yellow nobody else__ would see it
```

Every company has a manual. [m1] It says how the work is [m1b] supposed to go. And then there's [m2] what [dif] [m2b] really happens. [m3] This video is about finding the difference, and [m3b] fixing it. [man] Here's one. At Grizzly Inc., the manual says that paying a bill [two] takes two people. [j1] One clerk [j1b] enters the bill in the system. [j2] Then somebody else [j2b] checks it and pays it. [see] So we sat down with a clerk, and we watched. [s1] The clerk [s1b] entered a bill. [s2] And then the same clerk's screen had a button that said pay. [sam] One clerk can do both. [why] Why does that matter? [y1] Well, a clerk could [y1b] make up a bill, [y2] [y2b] enter it, [y3] and [y3b] pay it. [y4] And [y4b] nobody else would ever see it. [title] In this video, we'll [name] give that problem a name. We'll ask [comp] who would catch it, and [often] how often it really happened. Then we'll [fix] fix it, and see [worth] whether the fix pays for itself.

## Give it a name (name)

```screen
# The system is called an __@ais accounting information system__
[left 42]
image monitor 1:1 w=460
[right]
big @a0 AIS, for short
list ticks
- @a1 What you __@a1b buy__
- @a2 What you __@a2b sell__
- @a3 What you __@a3b pay__
--- @wal
# What we just did is called __@wk a walkthrough__
[left 42]
image map-and-footprints 1:1 w=480
[right]
list numbers
- @w1 Pick __@w1b one bill__
- @w2 Follow it from __@w2b start to finish__
- @w3 Don't only ask. Look at __@w3b the screens and the records__
--- @rec
# Then __@rc reconcile__: put the two side by side
table Paying a bill | <The manual | <What we saw
- @c1 Who enters it? | <__@c1b One clerk__ | <__@c1c One clerk__
- @c2 Who pays it? | <__@c2b Somebody else__ | <__@c2c=yellow The same clerk can__
text @c3 Every difference __@c3b gets a name__
--- @four
# Three of the names __@nof don't fit here__
cards h=230
- @d1 ![filing-pile] __@d1b Inefficient step__ ;; A page is printed, // and nobody reads it
- @d2 ![dusty-files] __@d2b Outdated manual__ ;; The work is fine, // the manual is old
- @d3 ![no-review] __@d3b Deviation__ ;; A good rule, // skipped one day
--- @gap
# This one is __@gp* a control gap__
[left 42]
image open-gate 1:1 w=480
[right]
list
- (x@g1) Nobody __@g1b skipped__ anything
- (x@g2) The system __@g2b=yellow never had a rule__ to stop it
text @g3 On a perfect day, one clerk // could __@g3b still do both__
--- @sod
# Splitting a job on purpose __@spl has a name, too__
[left 42]
image scissors 1:1 w=400
[right]
big __@so Segregation of duties__
text @so2 Split the job, so that // __@so3 no one person can do all of it__
```

Grizzly records its bills in an [ais] accounting information system, [a0] or AIS. That's the system that keeps track of what a company [a1] [a1b] buys, [a2] what it [a2b] sells, and [a3] what it [a3b] pays. [wal] And what we just did with the clerk is called [wk] a walkthrough. [w1] You pick [w1b] one bill, and [w2] you follow it from [w2b] start to finish. [w3] And you don't only ask people. You look at [w3b] the screens, and at the records. [rec] Then you [rc] reconcile. That means you put what you saw next to what the manual says. [c1] Who enters the bill? The manual says [c1b] one clerk, and that's [c1c] what we saw. [c2] Who pays it? The manual says [c2b] somebody else. We saw that [c2c] the same clerk can. [c3] So there's a difference, and every difference [c3b] gets a name. [four] There are four of them. [d1] If a clerk prints a page that nobody reads, that's [d1b] an inefficient step. [d2] If the work is fine, and the manual is just old, that's [d2b] an outdated manual. [d3] If there's a good rule, and one day somebody skipped it, that's [d3b] a deviation. [nof] None of those fits here. [gap] [g1] Nobody [g1b] skipped anything. [g2] The manual has a rule, but the system [g2b] never had one that could stop the clerk. [g3] So even on a perfect day, one clerk [g3b] could still do both. That's called [gp] a control gap. [sod] And when you split [spl] a job between two people on purpose, [so2] so that [so3] no one person can do all of it, that's called [so] segregation of duties. Here, it's missing.

## Who would catch it? (comp)

```screen
# If a fake bill got paid, __@wc who would catch it__?
[left 42]
image safety-net-below 1:1 w=480
[right]
big __@cc Compensating control__
text @cc2 Another control, for __@cc3 the same risk__
text @cc4 Grizzly Inc. has __@cc5 three checks__ to try
--- @i1
# Check 1: the clerk __@in signs every payment__
[left 42]
image clerk 1:1 w=480
[right]
list
- (x@i2) Is it somebody else? __@i2b=yellow No__
text @i3 The one who checks is // __@i3b=yellow the one you're worried about__
--- @b1
# Check 2: compare __@bu all spending with the budget__
svg h=430 w=1680
<g data-at="b2" data-fx="fade"><text x="0" y="40">One quarter of spending</text><text x="560" y="40" font-weight="500" ring="b2n">$750,000</text></g><g data-at="b2" data-fx="fade"><rect x="0" y="80" width="1638" height="90" fill="var(--building)" /></g>
<g data-at="b3" data-fx="fade"><rect x="1641" y="62" width="3" height="126" fill="var(--green)" /><text x="1644" y="245" text-anchor="end" hl="b3n">A fake bill for $900</text></g>
<g data-at="b2s" data-fx="fade"><icon name="circle-check" x="22" y="300" size="40" style="color:var(--green)" /><text x="66" y="334" hl="b2t">Is it somebody else? Yes, a manager</text></g>
<g data-at="b4" data-fx="fade"><text x="66" y="404" hl="b4b">Would the fake bill show? No</text><icon name="circle-x" x="22" y="370" size="40" style="color:var(--quiet)" /></g>
--- @k1
# Check 3: match __@ma every payment to its bill__
[left 42]
image magnifier 1:1 w=480
[right]
list
- (v@k2) It's __@k2b somebody else__: the controller
- (v@k3) It looks at __@k3b each bill__, one at a time
- (v@k4) It's done __@k4b every week__
--- @q1
# Ask three questions about __@an any compensating control__
list numbers
- @q2 Does it cover __@q2b the same risk__?
- @q3 Is it done by __@q3b somebody else__?
- @q4 Is it close enough, and often enough, __@q4b to catch it__?
text @q5 And was it __@q5b really done__?
--- @low
# The gap is __@le* less serious__, but it's still a gap
[left 42]
image shield 1:1 w=440
[right]
list ticks
- (v@l1) You __@l1b still report__ it
- (v@l2) You __@l2b still fix__ it
```

So how worried should Grizzly be? That depends on one thing. If a fake bill did get paid, [wc] who would catch it? Maybe there's another control, [cc2] later on, for [cc3] the same risk. That's called [cc] a compensating control. [cc4] Grizzly has [cc5] three checks that might do it, so let's try each one. [i1] First, the clerk [in] signs every payment. Does that help? [i2] [i2b] No. [i3] The person who checks is [i3b] the person that we're worried about. [b1] Second, every quarter, a manager compares [bu] all spending with the budget. [b2s] This time, it's [b2t] somebody else, so that's better. [b2] But Grizzly spends [b2n] $750,000 in a quarter. [b3] Put a fake bill for [b3n] $900 in there, [b4] and [b4b] nobody would notice. You can hardly see it on this bar. [k1] And third, somebody matches [ma] every payment to its bill. [k2] It's the controller who does it, so it's [k2b] somebody else. [k3] It looks at [k3b] each bill, one at a time. [k4] And it's done [k4b] every week. So this one works. [q1] Those are the questions to ask about [an] any compensating control. [q2] Does it cover [q2b] the same risk? [q3] Is it done by [q3b] somebody else? [q4] And is it close enough, and often enough, [q4b] to catch the problem? [q5] Then make sure that it was [q5b] really done. [low] If it was, the gap is [le] less serious. But it doesn't go away. [l1] You [l1b] still report it, and [l2] you [l2b] still fix it.

## Did anybody ever do it? (often)

```screen
# A walkthrough follows __@one one bill__, on one day
[left 42]
image calendar 1:1 w=460
[right]
list
- (v@o1) It shows how the work __@o1b is set up__ today
- (x@o2) It doesn't show the // other __@o2b=yellow 2,999 bills__ this year
--- @log
# The system keeps __@ev an event log__
table <Case ID | <Activity | <Timestamp | <User
- @g1 __@g1b 408__ | <__@g2b Entered__ | <__@g3b 9:12__ | <__@g4b Clerk 4__
- @g5 __@g5b 408__ | <__@g6b Paid__ | <__@g7b 9:18__ | <__@g8b=yellow Clerk 4__
--- @g9
# Every line in a log __@g9b needs three things__
list numbers
- @ga __@ga2 Case ID__ ;; Which bill is it?
- @gb __@gb2 Activity__ ;; What happened to it?
- @gc __@gc2 Timestamp__ ;; When?
text @gd Without all three, you __@gd2=yellow can't put the story together__
--- @mine
# __@pm Process mining__ draws how every bill really moved
svg h=560 w=1680
<g data-at="n0" data-fx="fade"><picture name="invoice" x="210" y="330" width="250" height="250" /><text x="210" y="392" text-anchor="middle" font-weight="500" ring="n0b">3,000 bills</text></g>
<g data-at="n1" data-fx="fade"><path d="M360 250C470 250 470 130 580 130" fill="none" stroke="var(--road)" stroke-width="5" /><picture name="clerk" x="700" y="210" width="180" height="180" /><path d="M820 130L960 130M949 119L960 130L949 141" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><picture name="signing" x="1080" y="210" width="180" height="180" /><text x="1230" y="115">Two people</text><text x="1230" y="178" font-weight="500" ring="n1b">2,958</text></g>
<g data-at="n2" data-fx="fade"><path d="M360 250C470 250 470 420 580 420" fill="none" stroke="var(--road)" stroke-width="5" /><picture name="clerk" x="700" y="500" width="180" height="180" /><path d="M820 420L960 420M949 409L960 420L949 431" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><picture name="clerk" x="1080" y="500" width="180" height="180" /><text x="1230" y="405">The same clerk</text><text x="1230" y="468" font-weight="500" ring="n2b">42</text></g>
--- @con
# Are those 42 bills all fraud? __@nf No__
[left 42]
image second-partner-review 1:1 w=460
[right]
big @x1 __@x1b Conformance checking__ ;; Every bill, against the manual
text @x2 It gives you __@x2b 42 bills to look at__
--- @bli
# A log __@cs=yellow can't see everything__
[left 42]
image phonecall 1:1 w=460
[right]
list
- (x@t1) An approval __@t1b=yellow by email or phone__
- (x@t2) A __@t2b=yellow spreadsheet__ on the side
- (x@t3) __@t3b=yellow Why__ somebody did it
--- @use
# So __@bo use both__
table What you want to know | <Where to look
- @u1 How often does it happen? | <__@u1b Process mining__
- @u2 How do people work, and why? | <__@u2b A walkthrough__
```

Now, did anybody ever do it? The walkthrough can't tell you that. You followed [one] one bill, on one day. [o1] So you know how the work [o1b] is set up today. [o2] You don't know anything about the other [o2b] 2,999 bills this year. [log] But the system does. Every time somebody does something, it writes down a line. That's called [ev] an event log. [g1] Here's one line. First, there's the number of the bill, [g1b] 408. That's the case ID. Then, what happened. [g2b] It was entered. That's the activity. Then [g3b] the time, or the timestamp. And most logs also say [g4b] who did it. That was clerk 4. [g5] Now look at the next line. It's [g5b] the same bill. [g6b] It was paid, [g7b] six minutes later, by [g8b] clerk 4. So there it is. [g9] Every line in a log [g9b] needs three things. [ga] The [ga2] case ID, [gb] the [gb2] activity, and [gc] the [gc2] timestamp. [gd] Without those, you [gd2] can't put the story together. [mine] Software can read all of those lines, and draw how every bill really moved. That's called [pm] process mining. [n0] Grizzly had [n0b] 3,000 bills this year. [n1] For [n1b] 2,958 of them, one person entered the bill, and another person paid it. [n2] For [n2b] 42, it was the same clerk. [con] [x1] Checking every bill against the manual like this is called [x1b] conformance checking. So were there 42 frauds? [nf] No. [x2] There are [x2b] 42 bills that somebody has to go and look at. [bli] And a log [cs] can't see everything. [t1] If somebody says yes [t1b] by email or on the phone, there's no line for it. [t2] If somebody keeps [t2b] a spreadsheet on the side, there's no line for that, either. [t3] And it never tells you [t3b] why. [use] So you [bo] use both. [u1] To find out how often something happens, you use [u1b] process mining. [u2] To find out how people work, and why, you do [u2b] a walkthrough.

## Stop it, or only warn? (fix)

```screen
# A system can __@st stop you__, or only __@wn warn you__
[left 42]
image barrier-or-bump 1:1 w=500
[right]
big @h1 __@h1b A block__, or hard stop ;; The system says no
big @h2 __@h2b A warning__, or soft stop ;; You can click OK, and go on
--- @blk
# Grizzly Inc. should __@bk* block this one__
svg h=430 w=1680
<g data-at="p1" data-fx="fade"><picture name="clerk" x="260" y="300" width="270" height="270" /><text x="260" y="362" text-anchor="middle">The clerk tries to pay</text></g>
<g data-at="p2" data-fx="fade"><path d="M450 170L640 170M629 159L640 170L629 181" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="p2" data-fx="fade"><picture name="closed-door" x="840" y="300" width="270" height="270" /><text x="840" y="362" text-anchor="middle" hl="p2b">The system says no</text></g>
<g data-at="p3" data-fx="fade"><path d="M1040 170L1230 170M1219 159L1230 170L1219 181" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="p3" data-fx="fade"><picture name="signing" x="1420" y="300" width="270" height="270" /><text x="1420" y="362" text-anchor="middle" hl="p3b">Somebody else pays</text></g>
--- @dup
# The same supplier, amount, and day: __@sb the same bill twice__?
[left 42]
image packages 1:1 w=460
[right]
list
- (x@r1) Maybe __@r1b=yellow yes__: don't pay it again
- (v@r2) Maybe there were __@r2b two deliveries__
text @r3 A block would __@r3b=yellow stop good bills__, // so __@r3c only warn__
--- @ovr
# A warning needs __@al a list, and a reader__
[left 42]
image logbook 1:1 w=460
[right]
list ticks
- (v@v1) The system lists __@v1b every warning // that was clicked away__
- (v@v2) __@v2b Somebody else__ reads the list
--- @trp
# Can the clerk __@tof turn the block off__?
[left 42]
image keys 1:1 w=460
[right]
big Then it's __@tb=yellow not a block__
text @tc It's a warning that __@tc2=yellow nobody reads__
--- @yr
# Did the block work __@ay all year__?
[left 42]
image audit 1:1 w=460
[right]
list numbers
- @z1 Test that it __@z1b really says no__
- @z2 Check who could __@z2b change it__
text @z3 Those are the __@z3b* IT general controls__
```

So let's fix it. A system can do one of two things. [h1] It can [st] stop you. That's called [h1b] a block, or a hard stop. [h2] Or it can only [wn] warn you. That's [h2b] a warning, or a soft stop. A message comes up, you click {OK|okay}, and you go on. [blk] So which one does Grizzly want? There's no good reason for one clerk to enter a bill and pay it. So [bk] block it. [p1] The clerk tries to pay, [p2] and the system [p2b] says no. [p3] Somebody else [p3b] has to do it. [dup] So when would you only warn? Say that two bills come in from the same supplier, for the same amount, on the same day. Is that [sb] the same bill twice? [r1] Maybe [r1b] it is. [r2] But maybe there were [r2b] two deliveries. [r3] A block would [r3b] stop good bills, too. So here, you [r3c] only warn, and the clerk decides. [ovr] But then somebody has to check what the clerk decided. So a warning needs [al] two more things. [v1] The system keeps a list of [v1b] every warning that was clicked away, and who did it. [v2] And [v2b] somebody else reads that list. [trp] Now, here's a trap. What if the clerk can [tof] turn the block off? Then it's [tb] not a block anymore. [tc] It's just a warning that [tc2] nobody reads. [yr] And once the block is on, how do you know that it worked [ay] all year? [z1] You test that it [z1b] really says no. [z2] Then you check who could [z2b] change it. [z3] The controls over that are called [z3b] IT general controls.

## Does the fix pay for itself? (worth)

```screen
# The new setup __@co costs money__
[left 42]
image straight-through-invoice 1:1 w=480
[right]
table Grizzly Inc. |
- @e1 To start | ((@e1b $30,000))
- @e2 The fee, every year | ((@e2b $5,000))
- @e3 Clerk time saved, every year ;; 100 hours at $40 | ((@e3b $4,000))
text @e4 So it looks like __@e4b=yellow a bad deal__
--- @dis
# But suppliers give __@of 2% off__, if you pay fast
timeline 0..30
- @f1 0 w=300 Day 0 ;; The bill comes
- @f2 10 ^ w=420 __@f2b Day 10__ ;; Pay by now, and take 2% off
- @f3 16 w=420 __@f3b=yellow Day 16__ ;; Grizzly Inc. is ready to pay
- @f4 30 ^ w=360 __@f4b Day 30__ ;; The whole amount is due
text @f5 The bill says: __@f5b 2/10, net 30__
--- @amt
# What would Grizzly Inc. save on __@am its bills__?
table One year |
- @j1 All its bills ;; $250,000 a month | ((@j1b $3,000,000))
- @j2 Paid by day 10 with the new setup ;; 60% | ((@j2b 1,800,000))
- (total) @j3 The discount ;; 2% | ((@j3b $36,000))
--- @yrr
# The new setup brings in __@i4b* $35,000__ a year
bridge h=430 $
- @i1 (start) Discounts | ((@i1b 36,000))
- @i2 Clerk time | ((@i2b +4,000))
- @i3 The fee | ((@i3b -5,000))
- (total) @i4 A year | 35,000
--- @tot
# Count everything, and it's __@o5b* $75,000 ahead__
table Three years | Only the hours | Everything
- @oy A year | __@o6 -$1,000__ | __@oyb $35,000__
- @o3 Three years of that | __@o6b -3,000__ | ((@o3b 105,000))
- @o4 Less the cost to start | __@o7 -30,000__ | ((@o4b -30,000))
- (total) @o5 After three years | ((@o8=black -$33,000)) | ((@o5c $75,000))
--- @all
# Count a benefit __@cw when it's fair to__
[left 42]
image scale 1:1 w=460
[right]
list ticks
- (v@aa) It __@aa2 comes from the change__
- (v@ab) You can __@ab2 put a fair number on it__
- (v@ac) You count it for __@ac2 every option that brings it__
```

Does the fix pay for itself? The new setup [co] costs [e1] [e1b] $30,000 to start, [e2] and then [e2b] $5,000 a year. [e3] It sends each bill to the next person by itself, so it saves 100 hours of clerk time a year. At $40 an hour, that's [e3b] $4,000. [e4] So every year you'd pay $5,000, and save $4,000. It looks like [e4b] a bad deal. [dis] But something else changes, too. [f1] When a bill comes in, a lot of suppliers give you [of] [f2] 2 percent off, [f2b] if you pay within 10 days. [f4] If you don't, you pay the whole amount [f4b] within 30. [f5] On the bill, that's written as [f5b] {2/10, net 30|two ten, net thirty}. [f3] And right now, Grizzly needs [f3b] 16 days to approve a bill. So it never gets the 2 percent. [amt] What would that [am] be worth? [j1] Grizzly buys $250,000 a month. That's [j1b] $3,000,000 a year. [j2] With the new setup, it could pay 60 percent of that in time. That's [j2b] $1,800,000. [j3] And 2 percent of that is [j3b] $36,000. Every year. [yrr] So now put it together. [i1] That's [i1b] $36,000 of discounts, [i2] plus [i2b] $4,000 of clerk time, [i3] less [i3b] the $5,000 fee. [i4] And that makes [i4b] $35,000 a year. [tot] [oy] [oyb] Every year, for three years. [o3] That's [o3b] $105,000. [o4] Take off [o4b] the $30,000 to start, [o5] and Grizzly is [o5b] [o5c] $75,000 ahead. Now look at the other column. If you'd only counted the hours, you'd lose [o6] $1,000 a year, [o6b] or $3,000 in three years. [o7] Add what it costs to start, and you'd think that Grizzly [o8] loses $33,000. [all] So when do you [cw] count something? [aa] When it [aa2] comes from the change, and [ab] when you can [ab2] put a fair number on it. [ac] And if another option would bring the same discounts, [ac2] count them there, too.

## The whole way, once more (recap)

```screen
# From the gap __@fr to the fix__
recap
- @r1 :tag: Name it | Is it the work, the manual, __@r1b* or the control__?
- @r2 :life-buoy: Who'd catch it? | __@r2b* Same risk__, somebody else, often enough
- @r3 :list: How often? | __@r3b* Every bill__ is in the log
- @r4 :octagon-x: Stop it | __@r4b* Block it__, or warn and read the list
- @r5 :calculator: Count it all | __@r5b* Discounts__, and not only hours
```

So here's the whole way, [fr] from the gap to the fix. [r1] First, give it a name. Is it the work, the manual, [r1b] or the control? [r2] Then ask who would catch it. It has to be [r2b] the same risk, somebody else, and often enough. [r3] Ask the log how often it happened, because [r3b] every bill is in there. [r4] Then stop it. [r4b] Block it, or warn, and have somebody read the list. [r5] And when you add up what the fix is worth, count [r5b] the discounts, and not only the hours.

## Where to go next (outro)

[links] So the manual tells you what should happen, a clerk shows you what can, and the log tells you how often it did. [next] That's the last one about business processes. Next comes the law, and we'll start with HIPAA, which protects health information. Seven people all want to see one patient's record, and somebody has to decide who may. [date] See you there.
