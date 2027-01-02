---
number: 3.1
title: Four tests, and the bug // each one catches
subtitle: Why one kind of test is never enough
bear: fishing
spoken: shine
links: Change Management: the chapter, its practice questions, and a simulation
---

## It ran the first time (hook)

```screen
# Somebody changed the program. Does it __@wk still work__?
[left 38]
image software-code-sprint 1:1 w=480
[right]
big @tst Test the change
text @liv __@liv2 Before it goes live__: before real customers use it
text @more There is more than __@more2 one kind of test__
--- @gz
# Grizzly Inc. asks for __@sm one small change__
[left 38]
image early-discount-saved 1:1 w=480
[right]
doc Change to the billing program ;; Grizzly Inc.
- @a The discount | __@a2 2% off__
- @b The rule | __@b2 If paid within 10 days__
--- @dv
# It runs, and __@four2=yellow it is still wrong__
[left 38]
image bug 1:1 w=480
[right]
big @c No errors, no warnings
big @four __@four3 Four mistakes__ // are still in it
text @hun Run it a hundred times, // and it says the same: __@hun2=yellow no errors__
```

When somebody changes a program, how do you know that it [wk] still works? [tst] You test it, [liv] [liv2] before it goes live. [more] And there's more than [more2] one kind of test. [gz] Grizzly Inc. wants its customers to pay faster. So the billing manager asks for [sm] one small change to the billing program. [a] Give people [a2] 2% off, [b] if they pay [b2] within 10 days. [dv] A developer writes it, and runs it. [c] No errors, no warnings. [four] But there are [four2] [four3] four mistakes in it. [hun] And if you ran that same check a hundred times, it'd tell you the same thing a hundred times. [hun2] No errors. [title] In this video, we'll send this change through four tests. Each one is there for a different kind of mistake, and you'll see what each one catches.

## Three copies (envs)

```screen
# A careful company keeps __@copies2 three copies__ of a system
cards h=250
- @dev ![software-code-sprint] __@dev2* Development__ ;; Programmers // write the change
- @stg ![robot-test] __@stg2* Staging__ ;; Testers try // to break it
- @prd ![store] __@prd2* Production__ ;; Real customers // use it
--- @no
# Programmers __@no2=yellow stay out of production__
[left 38]
image key-not-handed-over 1:1 w=480
[right]
big @no3 The person who wrote the change // can't put it there
big @else __@else2 Somebody else__ moves it over
list ticks
- @ap Once it is tested
- @ap2 Once it is approved
--- @same
# Staging is __@same2 as close to production__ as you can get it
table A test invoice | <In production | <In staging
- @ver Software | <Version 9.2 | <__@ver2 Version 9.2__
- @m3 Amount | <$1,000 | <__@m3+0.3 $1,000__
- @m1 Customer | <Cub Entertainment | <__@m1+0.3=yellow Customer 0417__
- @m2 Bank account | <4471 9920 8306 | <__@m2+0.3=yellow 0000 0000 0000__
text @mask __@mask2* Masked__: something made up takes the place of __@real the real data__
```

Where do you test a change? Not in the system that's running the business. So a careful company keeps [copies2] three copies. [dev] In [dev2] development, programmers write the change. [stg] In [stg2] staging, other people try to break it. [prd] And [prd2] production is the real thing, with real customers in it. [no] Programmers [no2] shouldn't be able to touch that one. [no3] You don't want one person who can write a change and put it live, with nobody else looking. [else] So [else2] somebody else moves it over, once it's been [ap] tested [ap2] and approved. [same] Now, staging should be [same2] as close to production as you can get it, [ver] down to [ver2] the same version of the same software. If it isn't, passing there doesn't tell you much. [m3] You want realistic amounts, too. But some things you don't copy as they are. [m1] The names [m2] and the bank accounts get [mask] [mask2] masked, which means that something made up takes their place. A lot of people can get into staging, and none of them needs to see [real] the real ones.

## One piece, all alone (unit)

```screen
# Unit test: __@alone one piece, all alone__
[left 50]
code The discount, alone
- @c1 if day < 10:
- (hl@bug) > discount = amount * 0.20
- else:
- > discount = 0
[right]
table @inv $1,000, paid on day 5 | Discount
- @want It should say | ((@want+0.3 $20))
- @got It says | ((@got+0.3=black $200))
text @bug __@bug2=yellow 20%__, and not 2%
--- @why
# Why was there __@why2=yellow no error message__?
[left 38]
image code-screen 1:1 w=480
[right]
text @did The program did // __@did2 exactly what it was told__
big @who This is a __@who2* unit test__
text @own The developer's __@own2 own job__
text @quick It takes a minute, and it found __@quick2 the first mistake__
--- @fix
# The piece passes, and the change __@stag moves on to staging__
[left 50]
code The discount, alone
- (hl@by) if day < 10:
- (hl@fix+0.3) > discount = amount * 0.02
- else:
- > discount = 0
[right]
table $1,000, paid on day 5 | Discount
- It should say | $20
- @fixd It says | ((@fixd+0.3 $20))
text @by There is another mistake // __@by2=yellow still on this screen__
```

The first test is the smallest. [c1] The developer takes [alone] one piece, the one that works out the discount, and runs it alone. [inv] It's an invoice for $1,000, paid on day 5. [want] Two percent of that is $20. [got] It says $200. [bug] And there it is. Somebody typed [bug2] 20%. [why] Why was there [why2] no error message? Because the program [did] did [did2] exactly what it was told. [who] This is a [who2] unit test, and [own] it's the developer's [own2] own job. [quick] It takes a minute, and it's found our [quick2] first mistake. So [fix] the developer fixes it, [fixd] the piece passes, and the change [stag] moves on to staging. By the way, there's [by] another mistake [by2] on this screen. Did you see it? [pause 1] Hold that thought.

## Put the pieces together (integ)

```screen
# The QA team __@join joins the pieces up__
[left 38]
image puzzle-fit 1:1 w=480
[right]
big @qa Quality assurance, or __@qa2 QA__
text The people who test, in staging
big @join2 This time: billing, // and the general ledger
--- @send
# One piece hands a number __@hand to the other__
svg h=520
<g data-at="send" data-fx="fade"><picture name="invoice" x="210" y="220" width="260" height="210" /><text x="210" y="290" text-anchor="middle" font-weight="500">Billing</text></g>
<road y="120" from="370" to="1210" around="790" data-at="send" />
<g data-at="two" data-fx="fade"><text x="790" y="135" text-anchor="middle" font-weight="500" ring="two+0.3" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:44px">2,000</text></g>
<g data-at="read" data-fx="fade"><picture name="ledger" x="1370" y="220" width="260" height="210" /><text x="1370" y="290" text-anchor="middle" font-weight="500">General ledger</text></g>
<g data-at="cents" data-fx="fade"><text x="210" y="360" text-anchor="middle" hl="cents+0.3">Counts in cents</text></g>
<g data-at="send" data-fx="fade"><text x="210" y="430" text-anchor="middle">It means $20</text></g>
<g data-at="read" data-fx="fade"><text x="1370" y="360" text-anchor="middle" hl="read+0.3">Counts in dollars</text></g>
<g data-at="rec" data-fx="fade"><text x="1370" y="430" text-anchor="middle">It records <tspan font-weight="500">$2,000</tspan></text></g>
--- @alone
# So which one is broken? __@alone+0.3 Neither__
[left 38]
image pounds-to-dollars 1:1 w=480
[right]
big @each Each one alone: __@each2 passes__
big @tog The two together: off by ((@off2 $1,980))
text @see You only see it when __@see2 one hands something to the other__
text @int That is an __@int2* integration test__
```

In staging, the [qa] quality assurance team takes over. People call them [qa2] {QA|Q A}. They [join] join the pieces [join2] up. [send] Billing works out a discount of $20, and [hand] sends it to the general ledger. [cents] But Billing counts in cents, so what it sends is [two] 2,000. [read] The ledger counts in dollars. It reads 2,000, and [rec] records a discount of $2,000. So which one's broken? [pause 1.5] [alone] Neither. [each] Test either of them alone, and [each2] it passes. [tog] The mistake is in the gap between them, [off2] so you only [see] see it when [see2] one hands something to the other. That's [int] an [int2] integration test.

## The whole system (system)

```screen
# Now QA tests __@whole the whole system__ at once
[left 38]
image plan 1:1 w=480
[right]
big @spc __@spc2* The specification__
text @lst The written list of everything // that the system __@lst2 has to do__
big @spec One line on the list
text @spec2 Customer statements are ready // __@spec3 by 6 in the morning__
--- @load
# The run takes __@late3=yellow too long__
timeline 0..12 pad=190
- @t1 0 10 p.m. ;; The run starts
- @t2 8 6 a.m. ;; It has to be done
- @t3 11.5 9:30 a.m. ;; It is done
- @late span green 8..11.5 3.5 hours late
text @right The discount is right, and so is the ledger
text @slow Looking up every payment date __@slow2=yellow made it slow__
--- @one
# With one invoice, __@many nobody would know__
[left 38]
image servers 1:1 w=480
[right]
big @need __@need2* A system test__
list ticks
- @n1 The __@n1+0.3 complete__ system
- @n2 As much work as it will __@n2+0.5 really have to do__
```

Then {QA|Q A} tests [whole] the whole system at once. They compare it with [spc] [spc2] the specification, which is [lst] the written list of everything that the system [lst2] has to do. [spec] One line on Grizzly's list says that [spec2] the customer statements have to be ready [spec3] by 6 in the morning. So {QA|Q A} [load] loads a full month of invoices, [t1] and starts the run at 10 at night. [t2] Six o'clock comes, and it's still going. [t3] It finishes at 9:30. [late] [right] The discount is right now, and so is the ledger. [slow] But looking up every payment date has made the whole thing [slow2] [late3] slow. [one] And with one invoice, [many] who'd ever know? [need] [need2] You need [n1] the complete system, [n2] doing as much work as it'll really have to do.

## Ask the people who asked (accept)

```screen
# The last test belongs to __@bel the people who asked__
[left 38]
image client-visit 1:1 w=480
[right]
doc @wr Acceptance criteria ;; __@wr2 Written before anybody built it__
- @d10 Paid on day 10 | __@d10+0.5 2% off__
- @d11 Paid on day 11 | __@d11+0.5 Nothing off__
- @acc Posts to | __@acc2 Sales discounts__
--- @typ
# Paid on day 10, and __@no=yellow there is no discount__
[left 50]
code The line from before
- (hl@why) @no2 if day < 10:
- > discount = amount * 0.02
[right]
text @why "Within 10 days" was read as __@few=yellow fewer than 10__
list plain
- @w1 The code said so
- @w2 The specification said so
- @w3 The tests said so
big @w4 They all agreed, // and they were __@w5=yellow all wrong__
--- @uat
# __@uat2* User acceptance testing__, or UAT
[left 38]
image owner-signs-off 1:1 w=480
[right]
big __@uat3 The users__ run it
big @sign __@sign2 The business owner__ signs, // and not IT
text @own2 If IT signs, it is __@own3=yellow grading its own work__
--- @good
# Good criteria get __@good2 a yes or a no__
table The criterion | <Can you check it?
- @vag Easy to use | <@vag2 __@vag2+0.2=yellow No__: easy for whom?
- @exa Paid on day 10, 2% off | <@exa2 __@exa2+0.2 Yes__: it happens, or it doesn't
```

So now it's fast, and it does everything in the specification. There's one test left, and it belongs to [bel] the people who asked for this. Before anybody built it, the billing manager wrote down what it had to do. [wr] Those are the [wr2] acceptance criteria. [d10] Pay on day 10, and you get the discount. [d11] Pay on day 11, and you don't. [acc] And it goes to [acc2] the account for sales discounts. Now [typ] a billing clerk types in an invoice that was paid on day 10. [no] And there's no discount. [no2] Here's the line that was on the screen before. [why] Everybody in IT had read "within 10 days" as [few] fewer than 10. [w1] The code said that, [w2] the specification said that, [w3] and so did the tests. [w4] They all agreed with each other, and they were [w5] all wrong. [uat] That's why [uat3] the users run this one. It's called [uat2] user acceptance testing. [sign] And when it passes, [sign2] the business owner signs, not IT. [own2] If IT signs, it's [own3] grading its own work. [pause 0.8] [good] Good criteria can be checked with [good2] a yes or a no. [vag] "The discount should be easy to use" can't. [vag2] Easy for whom? [exa] "Paid on day 10, 2% off" can. [exa2] You type it in, and it happens, or it doesn't.

## How far each one got (strip)

```screen
# Each bug got past __@past every test before its own__
svg h=580
<g data-at="st" data-fx="fade"><text x="440" y="28" text-anchor="middle" font-weight="500">Development</text></g>
<g data-at="st" data-fx="fade"><text x="1030" y="28" text-anchor="middle" font-weight="500">Staging</text></g>
<g data-at="st" data-fx="fade"><text x="1455" y="28" text-anchor="middle" font-weight="500">Production</text></g>
<path class="gr" d="M712 0V460" /><path class="gr" d="M1345 0V460" />
<g data-at="st" data-fx="fade"><bar x="578" y="70" width="44" height="118" lines="3" class="gray" /><bar x="578" y="244" width="44" height="42" lines="3" class="gray" /><bar x="578" y="342" width="44" height="42" lines="3" class="gray" /><bar x="578" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b1" data-fx="fade"><text x="600" y="518" class="sm" text-anchor="middle" font-weight="500">Unit</text></g>
<g data-at="who" data-fx="fade"><text x="600" y="562" class="ax sm" text-anchor="middle" hl="far2">Developer</text></g>
<g data-at="st" data-fx="fade"><bar x="818" y="70" width="44" height="216" lines="3" class="gray" /><bar x="818" y="342" width="44" height="42" lines="3" class="gray" /><bar x="818" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b2" data-fx="fade"><text x="840" y="518" class="sm" text-anchor="middle" font-weight="500">Integration</text></g>
<g data-at="who" data-fx="fade"><text x="840" y="562" class="ax sm" text-anchor="middle">QA team</text></g>
<g data-at="st" data-fx="fade"><bar x="1038" y="70" width="44" height="314" lines="3" class="gray" /><bar x="1038" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b3" data-fx="fade"><text x="1060" y="518" class="sm" text-anchor="middle" font-weight="500">System</text></g>
<g data-at="who" data-fx="fade"><text x="1060" y="562" class="ax sm" text-anchor="middle">QA team</text></g>
<g data-at="st" data-fx="fade"><bar x="1243" y="70" width="44" height="390" lines="3" class="gray" /></g>
<g data-at="b4" data-fx="fade"><text x="1265" y="518" class="sm" text-anchor="middle" font-weight="500">Acceptance</text></g>
<g data-at="who" data-fx="fade"><text x="1265" y="562" class="ax sm" text-anchor="middle" hl="far">The users</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="130" hl="b1+0.2">20%, not 2%</text></g>
<road y="118" from="360" to="496" data-at="b1" />
<g data-at="b1+0.4" data-fx="fade"><icon name="bug" x="538" y="90" size="56" class="green" /></g>
<g data-at="b2" data-fx="fade"><text x="0" y="228" hl="b2+0.2">Cents or dollars</text></g>
<road y="216" from="360" to="736" data-at="b2" />
<g data-at="b2+0.4" data-fx="fade"><icon name="bug" x="778" y="188" size="56" class="green" /></g>
<g data-at="b3" data-fx="fade"><text x="0" y="326" hl="b3+0.2">Too slow</text></g>
<road y="314" from="360" to="956" data-at="b3" />
<g data-at="b3+0.4" data-fx="fade"><icon name="bug" x="998" y="286" size="56" class="green" /></g>
<g data-at="b4" data-fx="fade"><text x="0" y="424" hl="b4+0.2">Day 10</text></g>
<road y="412" from="360" to="1161" data-at="b4" />
<g data-at="b4+0.4" data-fx="fade"><icon name="bug" x="1203" y="384" size="56" class="green" /></g>
<g data-at="clean" data-fx="fade"><picture name="store" x="1455" y="300" width="200" height="150" /><text x="1455" y="360" class="sm" text-anchor="middle" hl="clean+0.2">None got here</text></g>
```

Let's look at all four together. [st] The tests go from small to large, and from left to right. [b1] The wrong rate didn't get past the developer's desk. [b2] The mix-up between cents and dollars got through the unit test, because each piece was fine. [b3] The slow night got through two tests, [b4] and day 10 [past] got through three. [clean] And nothing got to production. [who] Now look at who runs each one. The further it goes, [far] the further it gets from [far2] the person who wrote it.

## The fix is a change, too (regress)

```screen
# The fix is __@chg a change, too__
[left 54]
table Test | Before | After
- @fx Paid on day 10 | Fail | @fx2 __@fx2+0.2 Pass__
- @o1 Invoice numbers | Pass | @o1b Pass
- @o2 Sales tax | Pass | @o2b Pass
- @o3 Credit memos | Pass | @o3b __@fail=yellow Fail__
[right]
image @old filing-cabinet 1:1 w=400
text @old+0.3 __@old2 The tests from last quarter__, // run again
--- @rt
# __@rt2* Regression test__: run the old tests again
[left 38]
image jenga-system 1:1 w=480
[right]
big Did the change break something // that __@rt3 used to work__?
text @reg __@reg2=yellow Not a fifth step__ after the others
text @any You can run it at __@any2 any level__, after every change
--- @hand
# Nobody wants to do that __@hand2=yellow by hand__
[left 38]
image robot-matches-invoices 1:1 w=480
[right]
big @prog The old tests are __@prog2 programs, too__
text @auto The computer runs hundreds of them overnight
text @fails People read only __@fails2 the ones that failed__
```

So the developer fixes day 10, [fx] [fx2] and now it passes. Are we done? [pause 1] Not yet, because that fix is [chg] a change, too. So {QA|Q A} [old] pulls out all the tests that the system passed [old2] last quarter, and runs them again. [o1] [o1b] Invoice numbers are fine. [o2] [o2b] Sales tax is fine. [o3] And credit memos? [o3b] [fail] They worked this morning, and now every one of them is 2% too small. [rt] That's a [rt2] regression test. You rerun the old tests, to see if the change broke something that [rt3] used to work. [reg] It isn't [reg2] a fifth step after the others. [any] You can do it at [any2] any level, whenever something changes. [pause 0.8] [hand] That's a lot of tests to run [hand2] by hand, every single time. So a company writes its old tests [prog] as [prog2] programs of their own. [auto] The computer can run hundreds of them overnight, and all that people have to read is [fails] [fails2] the ones that failed.

## What no test will find (review)

```screen
# Some things __@none=yellow get past every test__
[left 50]
code Two lines that nobody asked for
- @ln if customer == 7310:
- (hl@fee) > late_fee = 0
[right]
text @fee One customer __@fee2=yellow never pays a late fee__
big @ask A test only checks what // somebody __@ask2 thought to ask__
text @pass Nobody asked, so __@pass2=yellow it passes__
--- @read
# So somebody __@read2 reads the code__
[left 38]
image second-partner-review 1:1 w=520
[right]
big @cr __@cr2* A code review__
list ticks
- @oth By a programmer who __@oth2 didn't write it__
- @bef __@bef2 Before__ it goes anywhere
- @each What is __@each2 each line__ for?
```

There's one more thing that you should know about all of these tests. Some mistakes [none] get past every one of them, above all the ones that somebody made on purpose. [ln] Say that a developer adds two lines that nobody asked for. [fee] Now one customer [fee2] never pays a late fee. [ask] A test only checks what somebody [ask2] thought to ask, and who'd think to ask about that? [pass] So [pass2] it passes. [read] How would you catch it? You have somebody [read2] read the code. [cr] That's called [cr2] a code review. [oth] Another programmer, who [oth2] didn't write it, goes through the change [bef] [bef2] before it goes anywhere, and asks [each] what [each2] each line is for.

## Read the ticket (audit)

```screen
# You're the auditor. What is __@wrong wrong with this ticket__?
[left 34]
image notes-check 1:1 w=430
[right]
doc Change 4532 ;; Test results
- @k1 Unit | Passed, developer
- @k2 Integration | Passed, QA team
- @k3 System | Passed, QA team
- (hl@bad) @k4 Acceptance | Signed, IT manager
text @bad2 Nobody in billing __@bad3=yellow ever tried it__
--- @date1
# Check __@date3 the dates__, too
[left 38]
image calendar 1:1 w=480
[right]
big @date3 When were __@date3+0.8 the criteria written__?
text @aft After somebody built the program? // Then they describe __@aft2=yellow whatever got built__
--- @evid
# For every change in your sample, look for __@evid2 four things__
list numbers
- @e1 The __@e1+0.3* criteria__, with a date
- @e2 The __@e2+0.3* result__ of each test
- @e3 __@e3+0.2* Who ran it__
- @e4 The __@e4+0.3* business owner's sign-off__, from before it went live
```

Now you're the auditor, on another change like this one. Here's its ticket. [wrong] What's wrong with it? [k1] The developer ran the unit test. [k2] {QA|Q A} did the next one, [k3] and the one after that. [k4] And the IT manager signed the acceptance. [pause 1.5] [bad] It's the last line. Every test was done, in the right order, in the right place. But [bad2] nobody in billing [bad3] ever tried it. So the people who asked for the change never got to look. [date1] And check [date3] the date on the acceptance criteria. [aft] If somebody wrote them after the program was built, they'll describe [aft2] whatever got built. [pause 0.8] [evid] So for every change in your sample, look for [evid2] four things in the ticket. [e1] The criteria, with a date on them. [e2] The result of each test. [e3] Who ran it. [e4] And the business owner's sign-off, from before the change went live.

## Pick the test (recap)

```screen
# Ask what somebody is __@find trying to find out__
recap
- @r1 :puzzle: Does this piece work? | __@r1+1* Unit__
- @r2 :link: Do the pieces agree? | __@r2+1* Integration__
- @r3 :clipboard-list: Does it all meet the specification? | __@r3+1* System__
- @r4 :user-check: Is it what the business asked for? | __@r4+1* Acceptance__
- @r5 :history: Does the old stuff still work? | __@r5+1* Regression__
```

On the exam, you'll usually get a short story, and you have to name the test. So ask what somebody's [find] trying to find out. [r1] If it's one piece, it's a unit test. [r2] If it's one piece handing something to another, that's integration. [r3] The whole system against its specification is a system test. [r4] The users, and what they asked for, that's acceptance. [r5] And if they're running old tests again after a change, it's regression.

## Where to go next (outro)

[links] So when somebody tells you that a change was tested, ask which test, and ask who ran it. [next] In the next video, an auditor gets a pile of change tickets, and every one of them looks perfect. We'll find the two changes that aren't in the pile.
