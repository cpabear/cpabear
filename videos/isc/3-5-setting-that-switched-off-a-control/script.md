---
number: 3.5
title: The setting that // switched off a control
subtitle: It ran on every bill, and it stopped almost none of them
bear: scale
spoken: shine
links: Change Management: the chapter, its practice questions, and a simulation
---

## Forty dollars, or forty-seven (hook)

```screen
# A control can run by itself, on __@set1 a setting__
[left 38]
image control-panel 1:1 w=480
[right]
big @chk The computer does the checking
text @typ __@typ+1 Somebody typed in__ the setting
big @wrg What if it's __@wrg+1=yellow wrong__?
--- @ord
# Bear Co. paid __@paid2=yellow too much__ for 100 chairs
table 100 office chairs | Price | Total
- @po The order | $40 | @po2 $4,000
- @bill The bill | __@bill+2=yellow $47__ | @diff $4,700
- @diff (total) Too much | $7 | ((@diff+0.5=black $700))
text @paid The system paid __@paid2+0.5=yellow all $4,700__
--- @has
# Was there a control? __@has+0.5 Yes__
[left 38]
image robot-matches-invoices 1:1 w=480
[right]
big @cmp It compares __@cmp+1 every bill with its order__
text @on Was it turned on? __@on2 Yes__
text @ran Did it run on this bill? __@ran2 Yes__
text @fine And it said, __@fine+0.5=yellow that's fine__
```

Some controls run by themselves. [chk] A computer does the checking, and it goes by [set1] a setting that [typ] somebody typed in. [wrg] So what happens when that setting is wrong? [ord] Bear Co. ordered 100 office chairs. [po] They agreed on $40 each, [po2] so that's $4,000. [bill] Then the bill came, and it said $47. [diff] That's $700 too much. [paid] And the system paid it, [paid2] all $4,700. [has] Now, Bear Co. has a control for exactly this. Before anything gets paid, [cmp] the system compares the bill with the order. Nobody can forget to do it. So on this bill, [on] was the control turned on? [on2] It was. [ran] Did it run? [ran2] It did. And it said, [fine] that's fine. [title] In this video, we'll find out how a control can be on, and do its job every single time, and stop almost nothing. Then we'll look at how you'd catch it.

## One number on a screen (setting)

```screen
# Bear Co.'s settings for paying bills
[left 38]
image one-slider-at-a-time 1:1 w=480
[right]
table Setting | <Now
- @a1 Check for duplicates | <On
- @a3 Second approval over | <$10,000
- @a2 Price can be off by | <((@a2+1 2%))
text @why0 Why let it be off __@why0+0.6 at all__?
--- @small
# Small differences are __@small+0.6 normal__
[left 38]
image bills 1:1 w=480
[right]
big @rnd Rounding, or a little shipping
list plain
- @tol Up to 2%: __@tol+0.8 it pays__
- @tol3 Over 2%: __@tol3+0.8=yellow it stops__, and a person looks
text @tol2 The 2% is called __@tol2+0.6* the tolerance__
--- @cp
# They're called __@cp+1* configuration parameters__
[left 38]
image typing 1:1 w=480
[right]
big @np It isn't programming
list numbers
- @np1 Go to a screen
- @np2 Type a number
- @np3 Click save
text @img From then on, it's __@img+1 the new number__ for every bill
--- @oth
# A lot of controls hang on __@oth+1.5 one setting__
cards h=230
- @ot1 ![padlock] Passwords ;; How long they have to be
- @ot2 ![customer-cards] Customers ;; How much they can owe
- @ot3 ![siren] The log ;; On, or off
```

Here are a few of Bear Co.'s settings for paying bills. [a1] The system looks for a bill that came in twice. [a3] Anything over $10,000 needs a second approval. [a2] And the price on a bill can be off by 2%. [why0] Why let it be off at all? [pause 1] [small] Because small differences are normal. [rnd] Something got rounded, or there's a little shipping, and you don't want to stop every bill over a penny. [tol] So up to 2%, it pays. [tol3] Over 2%, it stops, and a person has to look. [tol2] That 2% is called the tolerance, [cp] and settings like these are called configuration parameters. [np] This isn't programming. [np1] You go to a screen, [np2] you type a number, [np3] and you click save. [img] And from that second on, every bill gets measured against the new number. [pause 0.8] [oth] A lot of controls hang on one setting like that. [ot1] How long a password has to be. [ot2] How much a customer can owe you. [ot3] Even whether the system keeps a log, or not.

## Two percent, or twenty (math)

```screen
# Three bills, with a limit of __@lim 2%__
table Bill | Off by | <At 2%
- @m1 Shelving, $6,000 | 1.5% | <@m1b Pay
- @m2 Chairs, $4,000 | @m2p ((@m2p+0.5=black 17.5%)) | <@m2b __@m2b+0.3* Stop__
- @m3 Laptops, $8,000 | 23% | <@m3b __@m3b+0.3* Stop__
text @m2c The chairs: $700 on $4,000
--- @chg
# Somebody changes __@chg+1=yellow 2 to 20__
table Bill | Off by | <At 2% | <At 20%
- Shelving, $6,000 | 1.5% | <Pay | <@n1 Pay
- Chairs, $4,000 | 17.5% | <Stop | <@n2 __@n2+0.3=yellow Pay__
- Laptops, $8,000 | 23% | <Stop | <@n3 __@n3+0.3* Stop__
text @nasty It still stops something, __@nasty2=yellow so it looks fine__
--- @prc
# Is a percent __@prc+1.5=yellow enough__?
[left 38]
image scale 1:1 w=440
[right]
big @big9 A bill for $90,000
text @two9 2% of it is ((@two9+1=black $1,800))
big @cap 2%, or $500, __@cap+2* whichever is less__
text @cap2 Above $500, __@cap2+0.5 a person looks__
```

Let's run three bills through it. [m1] The shelving was off by 1.5%. [lim] At a limit of 2%, [m1b] it gets paid. [m2] [m2c] The chairs were $700 over on $4,000. [m2p] That's 17.5%, [m2b] so they stop. [m3] And the laptops were 23% over. [m3b] Stop. [chg] Now somebody changes one number, from 2 to 20. What happens to the same three bills? [pause 1.5] [n1] The shelving still gets paid. [n2] And now the chairs do, too. That's our $4,700. [n3] The laptops still get stopped. And that's the nasty part. [nasty] The control still catches something now and then, [nasty2] so everybody thinks that it works. [pause 0.8] [prc] And is a percent enough by itself? [big9] Take a bill for $90,000. [two9] 2% of that is $1,800, and it would get paid with nobody looking. [cap] So a lot of companies set two limits, like 2%, or $500, whichever is less. [cap2] If a bill is off by more than $500, a person looks.

## A year of bills (dots)

```screen
# How far off were the bills that got paid?
svg h=580
<path d="M150 516H1500" fill="none" stroke="var(--quiet)" stroke-width="3" />
<text x="205.2" y="570" class="ax" text-anchor="middle">Jan</text>
<text x="425.9" y="570" class="ax" text-anchor="middle">Mar</text>
<text x="645.7" y="570" class="ax" text-anchor="middle">May</text>
<text x="866.4" y="570" class="ax" text-anchor="middle">Jul</text>
<text x="1087.1" y="570" class="ax" text-anchor="middle">Sep</text>
<text x="1307.0" y="570" class="ax" text-anchor="middle">Nov</text>
<g data-at="pay" data-fx="fade"><circle cx="177.6" cy="498" r="10" fill="var(--quiet)" /><circle cx="216.1" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="243.7" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="293.3" cy="493.5" r="10" fill="var(--quiet)" /><circle cx="337.3" cy="484.5" r="10" fill="var(--quiet)" /><circle cx="392.4" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="431.0" cy="489" r="10" fill="var(--quiet)" /><circle cx="464.1" cy="496.9" r="10" fill="var(--quiet)" /><circle cx="513.6" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="563.3" cy="500.2" r="10" fill="var(--quiet)" /><circle cx="612.9" cy="491.2" r="10" fill="var(--quiet)" /><circle cx="656.9" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="690.0" cy="486.8" r="10" fill="var(--quiet)" /><circle cx="739.6" cy="494.6" r="10" fill="var(--quiet)" /><circle cx="778.1" cy="487.9" r="10" fill="var(--quiet)" /><circle cx="833.3" cy="495.8" r="10" fill="var(--quiet)" /><circle cx="905.0" cy="486.8" r="10" fill="var(--quiet)" /><circle cx="987.5" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="1114.3" cy="490.1" r="10" fill="var(--quiet)" /><circle cx="1241.1" cy="492.4" r="10" fill="var(--quiet)" /><circle cx="1356.8" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="866.3" cy="421.5" r="11" fill="var(--quiet)" /><circle cx="954.5" cy="356.2" r="11" fill="var(--quiet)" /><circle cx="1026.2" cy="403.5" r="11" fill="var(--quiet)" /><circle cx="1075.7" cy="246" r="11" fill="var(--quiet)" /><circle cx="1158.4" cy="318" r="11" fill="var(--quiet)" /><circle cx="1202.5" cy="122.2" r="11" fill="var(--quiet)" /><circle cx="1279.6" cy="214.5" r="11" fill="var(--quiet)" /><circle cx="1318.2" cy="97.5" r="11" fill="var(--quiet)" /><circle cx="1400.8" cy="174" r="11" fill="var(--quiet)" /><circle cx="1439.4" cy="88.5" r="11" fill="var(--quiet)" /></g>
<g data-at="two" data-fx="fade"><path d="M150 471H1500" fill="none" stroke="var(--text)" stroke-width="4" /><text x="0" y="486" style="font-size:44px" hl="two+0.3">2%</text></g>
<g data-at="half" data-fx="fade"><text x="170" y="430" style="font-size:40px" hl="half+0.5">All under the line</text></g>
<g data-at="over" data-fx="fade"><circle cx="866.3" cy="421.5" r="13" fill="var(--green)" /><circle cx="954.5" cy="356.2" r="13" fill="var(--green)" /><circle cx="1026.2" cy="403.5" r="13" fill="var(--green)" /><circle cx="1075.7" cy="246" r="13" fill="var(--green)" /><circle cx="1158.4" cy="318" r="13" fill="var(--green)" /><circle cx="1202.5" cy="122.2" r="13" fill="var(--green)" /><circle cx="1279.6" cy="214.5" r="13" fill="var(--green)" /><circle cx="1318.2" cy="97.5" r="13" fill="var(--green)" /><circle cx="1400.8" cy="174" r="13" fill="var(--green)" /><circle cx="1439.4" cy="88.5" r="13" fill="var(--green)" /></g>
<g data-at="p5" data-fx="fade"><text x="1026.2" y="382" text-anchor="middle" style="font-size:40px">5%</text></g>
<g data-at="p12" data-fx="fade"><text x="1075.7" y="224" text-anchor="middle" style="font-size:40px">12%</text></g>
<g data-at="p19" data-fx="fade"><text x="1463.4" y="102" style="font-size:40px">19%</text></g>
<g data-at="chairs" data-fx="fade"><text x="1176.5" y="137" text-anchor="end" style="font-size:40px" hl="chairs+0.3">The chairs</text></g>
<g data-at="twenty" data-fx="fade"><path d="M150 50H1500" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="65" style="font-size:44px" hl="twenty+0.3=yellow">20%</text></g>
<g data-at="jun" data-fx="fade"><path d="M811.2 92V516" fill="none" stroke="var(--green)" stroke-width="5" /><text x="791.2" y="210" text-anchor="end" style="font-size:40px" hl="jun+0.3">End of June</text></g>
```

So you're the auditor, and it's the end of December. Take the bills that Bear Co. paid this year, [pay] and put a dot for each one. The higher the dot, the further off the price was. [two] Here's the line at 2%, where the limit's supposed to be. [half] In the first half of the year, everything that got paid is under it. [pause 1] Then look at the summer. [over] The dots start to climb. [p5] 5%, [p12] 12%, [p19] 19%. Every green one should've stopped, and they all got paid. [chairs] There are our chairs, in October. [twenty] And here's the line that the system was really using, up at 20. You haven't even opened the settings yet, and you already know [jun] that something changed around the end of June.

## Who moved the line? (who)

```screen
# The system remembers __@h0 who changed it__
[left 38]
image notes-check 1:1 w=440
[right]
doc Change history ;; Price can be off by
- @h1 Before | 2%
- @h2 After | __@h2+0.3=yellow 20%__
- @h3 When | __@h3+1 June 28__
- @h4 Who | An administrator
- @h5 Change ticket | @none __@none+0.3=yellow None__
--- @w1
# Was somebody __@w1+0.4=yellow stealing__?
[left 38]
image filing-pile 1:1 w=480
[right]
big @w2 You don't know
text @w3 Maybe the bills were piling up
big @w4 Your answer is the same: __@w5=yellow for six months, // this wasn't the control they thought__
--- @x1
# Is putting it back to 2% __@x1+1.5=yellow enough__?
[left 38]
image magnifier 1:1 w=460
[right]
big @x2 No. __@x2+1 Look at every bill__ since June 28 // that was more than 2% off
--- @ten
# What did they find?
table Since June 28 | Bills
- @ten2 More than 2% off, and paid | ((@ten2+0.5 10))
- @sev With a good reason, like rush shipping | 7
- @thr (total) Plain mistakes | __@thr+0.5=yellow 3__
text @ask Bear Co. asks for a credit: // $700 + $1,150 + $420 = ((@crd=black $2,270))
```

Now open the history of that one setting. [h0] [h1] It used to say 2. [h2] It says 20. [h3] Somebody changed it on June 28, [h4] and it was an administrator in IT. [h5] The change ticket? [none] There isn't one. So there's no sign that anybody asked for it, approved it, or tested it. [w1] Was somebody stealing? [w2] You don't know. [w3] Maybe the bills were piling up, and somebody wanted them to go away. [w4] It doesn't change your answer. [w5] For six months, this control wasn't the one that Bear Co. thinks it has. [x1] So putting it back to 2% isn't enough. [x2] Somebody has to go back through every bill since June 28 that was more than 2% off. [pause 0.8] [ten] So they do. [ten2] Ten bills were more than 2% off. [sev] Seven of them had a good reason, like rush shipping. [thr] But three were plain mistakes, and the chairs were one of them. [ask] So Bear Co. asks those three suppliers for a credit, [crd] $2,270 in all.

## Where did it break? (four)

```screen
# Four places where a setting can go wrong
table The setting has to be | <At Bear Co.
- @q1 Picked __@q1+0.8 by the right people__ | <@q1b Yes: the controller approved 2%
- @q2 __@q2+0.8 In the system__ like that | <@q2b Yes: 2% in January
- @q3 Changed __@q3+1.5 only with approval__ | <@q3b __@q3b+0.5=yellow No__: one person did it alone
- @q4 Compared with __@q4+1.5 the approved list__ | <@q4b __@q4b+0.2=yellow No__: nobody looked
--- @base
# The approved list is called __@base+1* a baseline__
[left 38]
image night-watch 1:1 w=500
[right]
big @worst A tool checks it __@worst+2 every night__
text @j29 Somebody knows on __@j29+0.5 June 29__
big @day __@day+0.8 One day__ of bills, and __@day2=yellow not six months__
--- @two2
# Two kinds of control, and __@both you need both__
cards h=250
- @pv ![closed-door] __@pv+0.5* Preventive__ ;; Only two people can change it, // and only with a ticket
- @dt ![alarm-watch] __@dt+0.5* Detective__ ;; A tool compares it // with the baseline
text @both2 The first can fail. __@both3 Then the second one finds it__
```

So where did it go wrong? There are four places to look, and they go in order. [q1] Did the right people pick the number? [q1b] Yes. The controller approved 2%. [q2] Did it get into the system like that? [q2b] Yes. In January, it was 2%. [q3] After that, can somebody change it without approval? [q3b] That's where it broke. One person could do it alone. [q4] And the last one. Does anybody compare the settings with the approved list? [q4b] Nobody did. [base] That approved list is called a baseline. [worst] If a tool checked the system against it every night, [j29] somebody would've known on June 29. [day] And this would be a problem with one day of bills, [day2] and not six months. [pause 0.8] [two2] So there are two kinds of control here. [pv] One is preventive. Only two people can change the setting, and only with an approved ticket. [dt] The other one is detective. It finds a change after it happened. [both] You need both, [both2] because the first one can fail, [both3] and then the second one finds it.

## How would you test it? (test)

```screen
# How would __@au an auditor test__ a setting?
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
list numbers
- @t1 Read __@t1+1.2 the baseline__: who approved it?
- @t2 See __@t2+1 who can change__ the setting
- @t3 Compare __@t3+1 the live settings__ with the baseline
- @t4 Take a change, and __@t4+2 find its ticket__
--- @ask2
# Is it enough to __@ask2+1=yellow ask IT__?
[left 38]
image phonecall 1:1 w=440
[right]
big @say "It's always been 2%"
text @may And they may __@may+0.5=yellow really believe it__
big @own __@own+1 Look at the screen yourself__
--- @tryit
# Then __@tryit+0.8 try the control__
table A bill that's | <Should
- @o1 1% off | <@o1b __@o1b+0.3* Pay__
- @o3 3% off | <@o3b __@o3b+0.3* Stop__
text @one One of each is enough, __@one2=yellow if the setting never changed__
```

So how would an auditor test this, before anything goes wrong? [au] There are four steps. [t1] You read the baseline, and see who approved it. [t2] You look at who's able to change a setting. [t3] You compare the live settings with the baseline. [t4] And you take a change from this year, and find its ticket. [ask2] What you don't do is just ask somebody in IT. [say] They'll tell you that it's always been 2%, [may] and they may really believe it. [own] So look at the screen yourself. [tryit] Then you try the control. [o1] Put in a bill that's 1% off, [o1b] and it should pay. [o3] Put in one that's 3% off, [o3b] and it should stop. [one] It's a computer, and it does the same thing every time. So one of each is enough, [one2] as long as nobody changed the setting during the year.

## Out of the box (defaults)

```screen
# A new system comes with __@fil=yellow its settings filled in__
[left 38]
image new-purchasing-system 1:1 w=480
[right]
table Setting | <From the vendor
- @d1 Price can be off by | <__@d1+1=yellow 15%__
- @d2 Check for duplicates | <__@d2+0.8=yellow Off__
- @d3 Second approval | <__@d3+1=yellow None__
text @ven Picked so that it __@ven+1.5 runs anywhere__, for everybody
text @ven2 They don't know __@ven2+1=yellow what you can live with__
--- @own1
# Who decides, __@own1+1 before it goes live__?
[left 38]
image explains-books 1:1 w=500
[right]
text @nit __@nit+0.3=yellow Not IT__, and not the consultant
list numbers
- @own2 __@own2+0.5* The process owner__ picks the limit
- @then1 The controller __@then1+0.6 approves__ it
- @then2 It goes on __@then2+0.5 the baseline__
- @then3 It gets __@then3+0.5 tested__
--- @upg
# After an upgrade, __@upg+1 check them all again__
[left 38]
image machine-setup 1:1 w=480
[right]
big @up2 An upgrade can add new settings
big @up3 Or __@up3+0.2=yellow reset the ones you had__
```

One more way to end up here, and nobody has to change a thing. When you buy a system, it comes [fil] with settings already filled in. [d1] This one would let a price be off by 15%. [d2] It doesn't look for duplicates, [d3] and nothing needs a second approval. [ven] The vendor picked those so that it would run anywhere, on the first day, for everybody. [ven2] They don't know what your company can live with. So [own1] before it goes live, somebody has to go through them. [nit] And it isn't IT, and it isn't the consultant. [own2] It's whoever owns the process. The accounts payable manager picks the limit, [then1] the controller approves it, [then2] it goes on the baseline, [then3] and it gets tested. [upg] And check them all again after an upgrade, because [up2] an upgrade can add new settings, [up3] or reset the ones you had.

## Four questions (recap)

```screen
# Four words, for __any setting__
recap
- @r1 :mouse-pointer-click: Selected | Did __@r1+1.5* the right person__ choose it?
- @r2 :settings: Implemented | Is that what's __@r2+1.5* in the system__?
- @r3 :file-pen: Maintained | Did each change __@r3+2* get approved__?
- @r4 :scan-eye: Monitored | Is it __@r4+1.5* compared with the baseline__?
text @tk A change like any other: __@tk2 it needs a ticket__
```

The exam has four words for this. [r1] Selected. Did the right person choose it? [r2] Implemented. Is that really what's in the system? [r3] Maintained. When it changed, did that go through change management? [r4] And monitored. Is anybody comparing it with the baseline? [tk] Changing a setting is a change like any other. [tk2] It needs a ticket, even when it's only one number.

## Where to go next (outro)

[links] So when somebody tells you that a control is automatic, ask what it's set to. [next] In the next video, a fix comes out for a security hole, and one machine can't take it. We'll look at what to do when there's no time, or no fix, or not enough people to do it the normal way. [date] Take a short break first, if you need one.
