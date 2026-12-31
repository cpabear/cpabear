---
number: 3.1
title: Four tests, and the bug // each one catches
subtitle: Why one kind of test is never enough
bear: fishing
question: MCQ-ISC-00090
links: Change Management: the chapter, its practice questions, and a simulation
---

## It ran the first time (hook)

```screen
# Would you let this go live?
[left 48]
doc Change request 4417 ;; Grizzly Inc., billing
- @a Give 2% off
- @b If paid within 10 days
- @c It ran, with no errors
[right]
image @img cicd-release-gate 1:1 w=430
```

Grizzly Inc. wants its customers to pay faster. So the billing manager asks for one small change to the billing program. [a] Give people 2% off, [b] if they pay within 10 days. A developer writes it, and runs it. [c] No errors, no warnings. So can it go live? Not yet. [img] There are four mistakes in it. And if you ran that same check a hundred times, it'd tell you the same thing a hundred times. No errors. [title] In this video, we'll send this change through four tests. Each one is there for a different kind of mistake, and you'll see what each one catches.

## Three copies (envs)

```screen
# Three copies of one system
svg h=290
<g data-at="dev" data-fx="fade"><icon name="terminal" x="230" y="20" size="120" /><text x="230" y="222" text-anchor="middle" font-weight="500">Development</text><text x="230" y="272" class="ax" text-anchor="middle">Programmers write it</text></g>
<road y="80" from="370" to="700" data-at="stg" />
<g data-at="stg" data-fx="fade"><icon name="flask-conical" x="840" y="20" size="120" /><text x="840" y="222" text-anchor="middle" font-weight="500">Staging</text><text x="840" y="272" class="ax" text-anchor="middle">Testers try to break it</text></g>
<road y="80" from="980" to="1310" class="green" data-at="prd" />
<g data-at="prd" data-fx="fade"><icon name="store" x="1450" y="20" size="120" /><text x="1450" y="222" text-anchor="middle" font-weight="500">Production</text><text x="1450" y="272" class="ax" text-anchor="middle">Real customers use it</text></g>
[left 50]
note @no Programmers stay out ;; They cannot change production
[right]
note @else Somebody else moves it ;; Once it is tested and approved
image conveyor 1:1 w=200
--- @same
# Staging is the real thing, without real people's data
[left 68]
table A test invoice | <In production | <In staging
- @ver Software | <Version 9.2 | <Version 9.2
- @m3 Amount | <$1,000 | <$1,000
- @m1 Customer | <Cub Entertainment | <==@m1+0.8 Customer 0417==
- @m2 Bank account | <4471 9920 8306 | <==@m2+0.8 0000 0000 0000==
[right]
image checklist 1:1 w=260
```

AUD followed one change from the request to the day it went live, and said that it gets tested in a copy of the system. Here, we'll open up that one step. A careful company keeps three copies. [dev] In development, programmers write the change. [stg] In staging, other people try to break it. [prd] And production is the real thing, with real customers in it. [no] Programmers shouldn't be able to touch that one. [else] Somebody else moves the change over, once it's been tested and approved. [same] Now, staging should be as close to production as you can get it, [ver] down to the same version of the same software. If it isn't, passing there doesn't tell you much. [m3] You want realistic amounts, too. But some things you don't copy as they are. [m1] The names [m2] and the bank accounts get masked, because a lot of people can get into staging, and none of them needs to see those.

## One piece, all alone (unit)

```screen
# Unit test: one piece, all alone
[left 50]
code The discount, alone
- @c1 if day < 10:
- (hl@bug) > discount = amount * 0.20
- else:
- > discount = 0
[right]
table $1,000, paid on day 5 | Discount
- @want It should say | $20
- @got It says | $200
- @fixd After the fix | $20
note @who The developer runs it ;; @quick In a minute or two
```

The first test is the smallest. [c1] The developer takes one piece, the one that works out the discount, and runs it alone. It's an invoice for $1,000, paid on day 5. [want] Two percent of that is $20. [got] It says $200. [bug] And there it is. Somebody typed 20%. Why was there no error message? Because the program did exactly what it was told. [who] This is a unit test, and it's the developer's own job. [quick] It takes a minute, and it's found our first mistake. So the developer fixes it, [fixd] the piece passes, and the change moves on to staging. By the way, there's another mistake on this screen. Did you see it? [pause 1] Hold that thought.

## Put the pieces together (integ)

```screen
# Integration test: do the pieces agree?
svg h=250
<g data-at="send" data-fx="fade"><icon name="receipt-text" x="210" y="20" size="104" /><text x="210" y="186" text-anchor="middle" font-weight="500">Billing</text></g>
<road y="72" from="350" to="1330" around="840" data-at="send" />
<g data-at="send" data-fx="fade"><text x="840" y="86" text-anchor="middle" font-weight="500" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:44px">2,000</text></g>
<g data-at="read" data-fx="fade"><icon name="book-text" x="1470" y="20" size="104" /><text x="1470" y="186" text-anchor="middle" font-weight="500">General ledger</text></g>
<g data-at="cents" data-fx="fade"><text x="210" y="236" class="ax" text-anchor="middle">Counts in cents: $20</text></g>
<g data-at="read" data-fx="fade"><text x="1470" y="236" class="ax" text-anchor="middle">Counts in dollars: $2,000</text></g>
[left 50]
note @alone Each one alone ;; Passes its own test
[right]
note @tog The two together ;; @off Off by $1,980
image pipeline 1:1 w=280
```

In staging, the quality assurance team takes over. People call them {QA|Q A}. They join the pieces up. [send] Billing works out a discount of $20, and sends it to the general ledger. [cents] But Billing counts in cents, so what it sends is 2,000. [read] The ledger counts in dollars. It reads 2,000, and records a discount of $2,000. So which one's broken? [pause 1.5] [alone] Neither. Test either of them alone, and it passes. [tog] The mistake is in the gap between them, [off] so you only see it when one hands something to the other. That's an integration test.

## The whole system (system)

```screen
# System test: does all of it do what the specification says?
timeline 0..12 pad=190
- @t1 0 10 p.m. ;; The run starts
- @t2 8 6 a.m. ;; It has to be done
- @t3 11.5 9:30 a.m. ;; It is done
- @late span green 8..11.5 3.5 hours late
[left 50]
note @spec The specification ;; Customer statements ready by 6 a.m.
[right]
note @one With one invoice ;; @many Nobody would ever notice
image cicd-release-gate 1:1 w=280
```

Then {QA|Q A} tests the whole system at once. They compare it with the specification, which is the written list of everything that the system has to do. [spec] One line on Grizzly's list says that the customer statements have to be ready by 6 in the morning. So {QA|Q A} loads a full month of invoices, [t1] and starts the run at 10 at night. [t2] Six o'clock comes, and it's still going. [t3] It finishes at 9:30. [late] The discount is right now, and so is the ledger. But looking up every payment date has made the whole thing slow. [one] And with one invoice, [many] who'd ever know? You need the complete system, doing as much work as it'll really have to do.

## Ask the people who asked (accept)

```screen
# Acceptance test: is it what they asked for?
[left 54]
doc @crit Acceptance criteria ;; Written before anybody built it
- @d10 (hl@no) Paid on day 10 | 2% off
- @d11 Paid on day 11 | Nothing off
- @acc Posts to | Sales discounts
[right]
code
- (hl@why) @no2 if day < 10:
- > discount = amount * 0.02
note @uat The users run this one ;; @sign And the billing manager signs
```

So now it's fast, and it does everything in the specification. There's one test left, and it belongs to the people who asked for this. Before anybody built it, the billing manager wrote down what it had to do. [crit] Those are the acceptance criteria. [d10] Pay on day 10, and you get the discount. [d11] Pay on day 11, and you don't. [acc] And it goes to the account for sales discounts. Now a billing clerk types in an invoice that was paid on day 10. [no] And there's no discount. [no2] Here's the line that was on the screen before. [why] Everybody in IT had read "within 10 days" as fewer than 10. The code said that, the specification said that, and so did the tests. They all agreed with each other, and they were all wrong. [uat] That's why the users run this one. It's called user acceptance testing. [sign] And when it passes, the business owner signs, not IT. If IT signs, it's grading its own work.

## How far each one got (strip)

```screen
# Each bug got past every test before its own
svg h=580
<g data-at="st" data-fx="fade"><text x="490.0" y="28" text-anchor="middle" font-weight="500">Development</text></g>
<g data-at="st" data-fx="fade"><text x="1070.0" y="28" text-anchor="middle" font-weight="500">Staging</text></g>
<g data-at="st" data-fx="fade"><text x="1560" y="28" text-anchor="middle" font-weight="500">Production</text></g>
<path class="gr" d="M730 0V460" /><path class="gr" d="M1422 0V460" />
<g data-at="st" data-fx="fade"><bar x="598" y="70" width="44" height="118" lines="3" class="gray" /><bar x="598" y="244" width="44" height="42" lines="3" class="gray" /><bar x="598" y="342" width="44" height="42" lines="3" class="gray" /><bar x="598" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b1" data-fx="fade"><text x="620" y="518" class="sm" text-anchor="middle" font-weight="500">Unit</text></g>
<g data-at="who" data-fx="fade"><text x="620" y="562" class="ax sm" text-anchor="middle">Developer</text></g>
<g data-at="st" data-fx="fade"><bar x="878" y="70" width="44" height="216" lines="3" class="gray" /><bar x="878" y="342" width="44" height="42" lines="3" class="gray" /><bar x="878" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b2" data-fx="fade"><text x="900" y="518" class="sm" text-anchor="middle" font-weight="500">Integration</text></g>
<g data-at="who" data-fx="fade"><text x="900" y="562" class="ax sm" text-anchor="middle">QA team</text></g>
<g data-at="st" data-fx="fade"><bar x="1108" y="70" width="44" height="314" lines="3" class="gray" /><bar x="1108" y="440" width="44" height="20" lines="3" class="gray" /></g>
<g data-at="b3" data-fx="fade"><text x="1130" y="518" class="sm" text-anchor="middle" font-weight="500">System</text></g>
<g data-at="who" data-fx="fade"><text x="1130" y="562" class="ax sm" text-anchor="middle">QA team</text></g>
<g data-at="st" data-fx="fade"><bar x="1338" y="70" width="44" height="390" lines="3" class="gray" /></g>
<g data-at="b4" data-fx="fade"><text x="1360" y="518" class="sm" text-anchor="middle" font-weight="500">Acceptance</text></g>
<g data-at="who" data-fx="fade"><text x="1360" y="562" class="ax sm" text-anchor="middle">The users</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="130">20%, not 2%</text></g>
<road y="118" from="360" to="516" data-at="b1" />
<g data-at="b1+0.4" data-fx="fade"><icon name="bug" x="558" y="90" size="56" class="green" /></g>
<g data-at="b2" data-fx="fade"><text x="0" y="228">Cents or dollars</text></g>
<road y="216" from="360" to="796" data-at="b2" />
<g data-at="b2+0.4" data-fx="fade"><icon name="bug" x="838" y="188" size="56" class="green" /></g>
<g data-at="b3" data-fx="fade"><text x="0" y="326">Too slow</text></g>
<road y="314" from="360" to="1026" data-at="b3" />
<g data-at="b3+0.4" data-fx="fade"><icon name="bug" x="1068" y="286" size="56" class="green" /></g>
<g data-at="b4" data-fx="fade"><text x="0" y="424">Day 10</text></g>
<road y="412" from="360" to="1256" data-at="b4" />
<g data-at="b4+0.4" data-fx="fade"><icon name="bug" x="1298" y="384" size="56" class="green" /></g>
<g data-at="clean" data-fx="fade"><icon name="store" x="1560" y="204" size="84" /><text x="1562" y="346" class="sm" text-anchor="middle">None got here</text></g>
```

Let's look at all four together. [st] The tests go from small to large, and from left to right. [b1] The wrong rate didn't get past the developer's desk. [b2] The mix-up between cents and dollars got through the unit test, because each piece was fine. [b3] The slow night got through two tests, [b4] and day 10 got through three. [clean] And nothing got to production. [who] Now look at who runs each one. The further it goes, the further it gets from the person who wrote it.

## The fix is a change, too (regress)

```screen
# Regression test: does the old stuff still work?
[left 54]
table Test | Before | After
- @fx Paid on day 10 | Fail | @fx2 Pass
- @o1 Invoice numbers | Pass | @o1b Pass
- @o2 Sales tax | Pass | @o2b Pass
- @o3 (hl@fail) Credit memos | Pass | @o3b! Fail
[right]
note @reg Not a fifth level ;; You can run it at any of the four
image sql-table-join 1:1 w=280
```

So the developer fixes day 10, [fx] [fx2] and now it passes. Are we done? [pause 1] Not yet, because that fix is a change, too. So {QA|Q A} pulls out all the tests that the system passed last quarter, and runs them again. [o1] [o1b] Invoice numbers are fine. [o2] [o2b] Sales tax is fine. [o3] And credit memos? [o3b] [fail] They worked this morning, and now every one of them is 2% too small. That's a regression test. You rerun the old tests, to see if the change broke something that used to work. [reg] It isn't a fifth step after the others. You can do it at any level, whenever something changes.

## Read the ticket (audit)

```screen
# What is wrong with this ticket?
[left 56]
doc Change 4532 ;; Test results
- @k1 Unit | Passed, developer
- @k2 Integration | Passed, QA team
- @k3 System | Passed, QA team
- (hl@bad) @k4 Acceptance | Signed, IT manager
[right]
note @bad2! Nobody in billing tried it ;; @ask IT graded its own work
note @date1 Check the dates, too ;; @date2 Criteria first, and then the program
image three-gates 1:1 w=280
```

Now you're the auditor, on another change like this one. Here's its ticket. What's wrong with it? [k1] The developer ran the unit test. [k2] {QA|Q A} did the next one, [k3] and the one after that. [k4] And the IT manager signed the acceptance. [pause 1.5] [bad] It's the last line. [bad2] Every test was done, in the right order, in the right place. But nobody in billing ever tried it. [ask] So the people who asked for the change never got to look. [date1] And check the date on the acceptance criteria. [date2] If somebody wrote them after the program was built, they'll describe whatever got built.

## Pick the test (recap)

```screen
# Match the test to its question
[left 66]
recap
- @r1 Does this piece work? | Unit
- @r2 Do the pieces agree? | Integration
- @r3 Does it all meet the specification? | System
- @r4 Is it what the business asked for? | Acceptance
- @r5 Does the old stuff still work? | Regression
[right]
image product-test 1:1 w=360
```

On the exam, you'll usually get a short story, and you have to name the test. So ask what somebody's trying to find out. [r1] If it's one piece, it's a unit test. [r2] If it's one piece handing something to another, that's integration. [r3] The whole system against its specification is a system test. [r4] The users, and what they asked for, that's acceptance. [r5] And if they're running old tests again after a change, it's regression.

## One from the book (question)

Here's one from the chapter. It's Bear Co. this time, and a new sales tax module. Look at what's been tested already, and then at what the team is checking now. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One module hands a number to two others
[left 42]
note @a1 Tested already ;; The tax module, alone
note @a2 Being tested now ;; Tax, passed to receivables and the ledger
image system-setup 1:1 w=260
[right]
answers
- @ok Integration testing
- @x1 Unit testing ;; Already done
- @x2 System testing ;; Three modules, not all of it
- @x3 User acceptance testing ;; The users come last
```

[a1] The developers have tested the module alone, so the unit test is done. [a2] Now {QA|Q A} wants to know if the tax gets passed correctly to two other modules. [ok] One piece hands a number to another, so it's integration testing. [x1] If you picked unit testing, that's the step before this one. [x2] System testing would take in the whole system and its specification, and this is only three modules. [x3] And acceptance testing asks the users if it's what they wanted. Nobody has asked them yet.

## Where to go next (outro)

So when somebody tells you that a change was tested, ask which test, and ask who ran it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, an auditor gets a pile of change tickets, and every one of them looks perfect. We'll find the two changes that aren't in the pile. [date] See you there.
