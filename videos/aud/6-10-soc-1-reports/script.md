---
number: 6.10
title: SOC 1 reports: relying on // someone else's controls
subtitle: How to check on a company that isn't your client
bear: guest
question: MCQ-AUD-00432
links: SOC Reports: the chapter, practice questions, and a simulation
---

## Somebody else sells the tickets (hook)

```screen
# Another company sells three out of four tickets
[left 56]
stack max=12 Ticket sales at Grizzly Cinemas, Year 2
- @paw green 9 $9 million ;; Online, by Paw Tickets
- @door gray 3 $3 million ;; At the door
[right]
image phone 4:3 ;; A person outside a small movie theater at night, buying a ticket on a phone
```

Grizzly Cinemas sold $12 million of tickets this year. [door] It sold $3 million of them at its own front door. [paw] The other $9 million were sold online, by another company, called Paw Tickets. Paw takes the order, takes the money, and sends Grizzly a statement every month. You're Grizzly's auditor. You've never been to Paw's office. You can't tell anybody there what to do. And it's three quarters of the ticket sales. So how do you sign your name under that number? [title] In this video, we'll take the one report that makes it possible, and the four mistakes that people make with it.

## One report for everybody (who)

```screen
# Paw gets checked once, for all of its customers
svg h=330
<trail y="150" stops="a 160, b 500, c 840, d 1180, e 1520" />
<g data-at="a"><icon name="globe" x="160" y="60" size="52" /><text x="160" y="222" text-anchor="middle">Paw Tickets</text><text x="160" y="270" class="ax" text-anchor="middle">Service<tspan x="160" dy="44">organization</tspan></text></g>
<g data-at="b"><icon name="search" x="500" y="60" size="52" /><text x="500" y="222" text-anchor="middle">Paw's CPA</text><text x="500" y="270" class="ax" text-anchor="middle">Service<tspan x="500" dy="44">auditor</tspan></text></g>
<g data-at="c"><icon name="scroll-text" x="840" y="60" size="52" /><text x="840" y="222" text-anchor="middle">SOC report</text><text x="840" y="270" class="ax" text-anchor="middle">One for all<tspan x="840" dy="44">customers</tspan></text></g>
<g data-at="d"><icon name="user" x="1180" y="60" size="52" /><text x="1180" y="222" text-anchor="middle">Us</text><text x="1180" y="270" class="ax" text-anchor="middle">User<tspan x="1180" dy="44">auditor</tspan></text></g>
<g data-at="e"><icon name="ticket" x="1520" y="60" size="52" /><text x="1520" y="222" text-anchor="middle">Grizzly</text><text x="1520" y="270" class="ax" text-anchor="middle">User<tspan x="1520" dy="44">entity</tspan></text></g>
note @std Our rules for this ;; AU-C 402, since Grizzly is a private company. For an issuer, it's AS 2601.
```

[a] Paw sells tickets for lots of theaters. If every one of their auditors showed up, nobody there would get any work done. [b] So Paw hires its own CPA, once, to check its controls. [c] That CPA writes a report, [d] and Paw gives it to the auditors of all its customers. That's us. [e] And Grizzly is our client. The exam has names for everybody. Paw is the service organization, and its CPA is the service auditor. Grizzly is the user entity, and we're the user auditor. If you mix them up, read it as who uses the service, and who gives it. [std] Grizzly's a private company, so our rules are in AU-C 402.

## Three reports with almost the same name (kinds)

```screen
# Only one of these is about the ticket money
svg h=400
<rect data-at="s1" data-fx="fade" x="12" y="20" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="s2" data-fx="fade" x="590" y="20" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="s3" data-fx="fade" x="1168" y="20" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="one" data-fx="sweep" x="56" y="79.4" width="104" height="14.8" fill="var(--marker)" />
<g data-at="s1" data-fx="fade"><text x="56" y="92" font-weight="500">SOC 1</text></g>
<g data-at="s1" data-fx="fade"><text x="56" y="168">Controls behind a</text></g>
<g data-at="s1" data-fx="fade"><text x="56" y="216">financial statement</text></g>
<g data-at="s1+0.6" data-fx="fade"><text x="56" y="296" class="ax">Customers and auditors</text></g>
<g data-at="s2" data-fx="fade"><text x="634" y="92" font-weight="500">SOC 2</text></g>
<g data-at="s2" data-fx="fade"><text x="634" y="168">Security, and</text></g>
<g data-at="s2" data-fx="fade"><text x="634" y="216">sometimes privacy</text></g>
<g data-at="s2+0.6" data-fx="fade"><text x="634" y="296" class="ax">Specified parties</text></g>
<g data-at="s3" data-fx="fade"><text x="1212" y="92" font-weight="500">SOC 3</text></g>
<g data-at="s3" data-fx="fade"><text x="1212" y="168">The same as SOC 2,</text></g>
<g data-at="s3" data-fx="fade"><text x="1212" y="216">without test details</text></g>
<g data-at="s3+0.6" data-fx="fade"><text x="1212" y="296" class="ax">Anybody</text></g>
```

We ask Paw for its report, and it sends us three. [s3] SOC 3 is the one that it puts on its website. It's short, and anybody can read it. [s2] SOC 2 is long. It's about whether the system is secure, and it may cover things like privacy, too. That's good to know. But a system can be perfectly safe from hackers, and still send Grizzly the wrong amount of money. [s1] SOC 1 is about the controls that matter to a customer's financial statements. Were the right tickets sold, at the right price, and did the money get to the right theater? [one] That's our question. So for an audit, you want the SOC 1.

## A photo, or a movie (type)

```screen
# A Type 1 is a photo. A Type 2 is a movie.
svg h=420
<g data-at="t1" data-fx="fade"><text x="0" y="40" font-weight="500">Type 1</text></g>
<path class="gr" d="M0 110H1060" />
<circle data-at="t1" data-fx="pop" cx="1060" cy="110" r="17" fill="var(--text)" />
<g data-at="t1" data-fx="fade"><text x="1060" y="178" class="ax" text-anchor="end">As of September 30</text></g>
<g data-at="t1b" data-fx="fade"><text x="1150" y="122">The design looks right</text></g>
<g data-at="t2" data-fx="fade"><text x="0" y="262" font-weight="500">Type 2</text></g>
<g data-at="t2" data-fx="sweep"><bar x="0" y="286" width="1060" class="green" lines="71" /></g>
<g data-at="t2" data-fx="fade"><text x="0" y="408" class="ax">October 1</text></g>
<g data-at="t2" data-fx="fade"><text x="1060" y="408" class="ax" text-anchor="end">September 30</text></g>
<g data-at="t2b" data-fx="fade"><text x="1150" y="336">And the controls worked</text></g>
```

Now look at the front page, because it comes in two types. [t1] A Type 1 is a photo. It's about one day. [t1b] It tells you what the controls are, and that they're designed well. It helps you understand Paw. But it doesn't say that any of them worked, because nobody tested them. [t2] A Type 2 is a movie. It covers a period, and Paw's CPA tested the controls all the way through it. [t2b] It says if they really worked, and it lists every test. If we want to rely on Paw's controls, we need the Type 2. With a Type 1 alone, we'd have to test those controls some other way. And Paw's is a Type 2, so that's good.

## Three months with nobody looking (gap)

```screen
# The report stops before Grizzly's year does
svg h=440
<g data-at="rep" data-fx="fade"><text x="0" y="40" font-weight="500">What Paw's CPA tested</text></g>
<g data-at="rep" data-fx="sweep"><bar x="0" y="64" width="1336" class="dark" lines="90" /></g>
<g data-at="gap" data-fx="sweep"><bar x="1344" y="64" width="336" class="hatch" lines="23" /></g>
<g data-at="gap" data-fx="fade"><text x="1344" y="40" font-weight="500">Nobody</text></g>
<g data-at="rep" data-fx="fade"><text x="0" y="184" class="ax">October 1, Year 1</text></g>
<g data-at="rep" data-fx="fade"><text x="1336" y="184" class="ax" text-anchor="end">September 30, Year 2</text></g>
<g data-at="yr" data-fx="fade"><text x="336" y="280" font-weight="500">Grizzly's year</text></g>
<g data-at="yr" data-fx="sweep"><bar x="336" y="304" width="1344" class="gray" lines="90" /></g>
<g data-at="yr" data-fx="fade"><text x="336" y="424" class="ax">January 1, Year 2</text></g>
<g data-at="yr" data-fx="fade"><text x="1680" y="424" class="ax" text-anchor="end">December 31, Year 2</text></g>
--- @busy
# And those are the months when people go to the movies
svg h=460
<path d="M0 386.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="cov+0" data-fx="grow"><column x="0" y="217" width="100" height="168" class="gray" /></g><text x="50" y="435" class="ax" text-anchor="middle">Jan</text> <g data-at="cov+0.08" data-fx="grow"><column x="143" y="241" width="100" height="144" class="gray" /></g><text x="193" y="435" class="ax" text-anchor="middle">Feb</text> <g data-at="cov+0.16" data-fx="grow"><column x="286" y="229" width="100" height="156" class="gray" /></g><text x="336" y="435" class="ax" text-anchor="middle">Mar</text> <g data-at="cov+0.24" data-fx="grow"><column x="429" y="241" width="100" height="144" class="gray" /></g><text x="479" y="435" class="ax" text-anchor="middle">Apr</text> <g data-at="cov+0.32" data-fx="grow"><column x="572" y="193" width="100" height="192" class="gray" /></g><text x="622" y="435" class="ax" text-anchor="middle">May</text> <g data-at="cov+0.4" data-fx="grow"><column x="715" y="181" width="100" height="204" class="gray" /></g><text x="765" y="435" class="ax" text-anchor="middle">Jun</text> <g data-at="cov+0.48" data-fx="grow"><column x="858" y="169" width="100" height="216" class="gray" /></g><text x="908" y="435" class="ax" text-anchor="middle">Jul</text> <g data-at="cov+0.56" data-fx="grow"><column x="1001" y="217" width="100" height="168" class="gray" /></g><text x="1051" y="435" class="ax" text-anchor="middle">Aug</text> <g data-at="cov+0.64" data-fx="grow"><column x="1144" y="265" width="100" height="120" class="gray" /></g><text x="1194" y="435" class="ax" text-anchor="middle">Sep</text> <g data-at="hot+0" data-fx="grow"><column x="1287" y="241" width="100" height="144" class="green" /></g><text x="1337" y="435" class="ax" text-anchor="middle">Oct</text> <g data-at="hot+0.08" data-fx="grow"><column x="1430" y="169" width="100" height="216" class="green" /></g><text x="1480" y="435" class="ax" text-anchor="middle">Nov</text> <g data-at="hot+0.16" data-fx="grow"><column x="1573" y="97" width="100" height="288" class="green" /></g><text x="1623" y="435" class="ax" text-anchor="middle">Dec</text>
<g data-at="cov" data-fx="fade"><text x="0" y="44" font-weight="500">$6.3 million, tested</text></g>
<g data-at="hot" data-fx="fade"><text x="1673" y="44" text-anchor="end" font-weight="500">$2.7 million, not tested</text></g>
```

So here's the first mistake, which is to think that it covers the whole year. [rep] Paw's report runs from October 1 of last year, through September 30. [yr] Grizzly's year runs from January through December. Do you see it? [gap] In October, November, and December, nobody tested anything. That's not strange at all. Paw has lots of customers, and it can't end its report on everybody's year-end. [busy] But look at what Paw sold for Grizzly each month. [cov] The report covers $6.3 million of it. [hot] And the last three months are $2.7 million, because of the holidays. So it's a quarter of the year, and 30% of the online sales. We can't just hope that nothing changed.

## A letter for the gap (letter)

```screen
# Paw says that nothing changed
[left 54]
doc Bridge letter ;; Paw Tickets, October 1 to December 31
- @l1 Significant changes | None
- @l2 Deficiencies we know of | None
- (hl@who) @l3 Signed by | Paw's management
[right]
note @chk Who examined it? ;; Nobody
note @inq What is it worth? ;; As much as an answer to a question
note @inq+11 What else? ;; Test Grizzly's own monthly check
```

Paw knows about this problem, so it sends a bridge letter. Some people call it a gap letter. [l1] It says that there've been no significant changes since September 30, [l2] and that Paw doesn't know of any deficiencies. That helps, and it's worth asking for. [l3] But look at who signed it. [who] It isn't the CPA. It's Paw's own management. [chk] No CPA has examined it, and there's no opinion in it. [inq] So treat it like any other answer to a question. It's a good start, and it isn't enough alone when we're leaning on Paw this much. So we go back to Grizzly. Every month, somebody there compares Paw's statement with the tickets that were scanned at the door. We test that comparison, for October, November, and December. If the gap were short, and we weren't relying on Paw very much, the letter and a look at Grizzly's own reviews might be enough.

## Read past the opinion (try)

```screen
# The opinion is clean. Now turn to the tests.
[left 54]
doc SOC 1 Type 2 report ;; Test: a second person approves every price
- @o1 Opinion | Unmodified
- @o2 Price changes tested | 40
- @o3 Not approved | 3
- @o4 When | All in July
[right]
countdown Can we rely on this one?
--- @goal
# Paw's CPA and we are asking different things
table | Paw's CPA | Us
- @g1 The question | Did Paw meet its goal? | Can we rely on this control?
- @g2 The answer | Yes, overall | @g3 ==@g3 Not for July==
```

The second mistake is to stop at the opinion. You try this one. [o1] Paw's CPA gave it an unmodified opinion, so it's clean. But we want to rely on one control, where a second person approves every ticket price. [o2] The CPA tested 40 price changes, [o3] and 3 weren't approved. [o4] They were all in July, when the person who approves them was on leave. So can we rely on that control? [stop] Stop the video here, and work it out. [pause 8] [goal] How can the opinion be clean, with 3 misses? [g1] Because Paw's CPA asks if Paw met its goal, taken as a whole. [g2] It did. Other controls may have caught it. But we need this one control. [g3] And in July, it wasn't there. So we do more work on July. We go to Grizzly, and compare the prices that Paw charged that month with the prices that Grizzly set.

## The half that belongs to Grizzly (half)

```screen
# Paw's controls only work if Grizzly does its part
table Paw expects each theater to | Does Grizzly?
- @h1 Compare Paw's statement with its own count | @a1 Yes
- @h2 Approve each price within two days | @a2 Yes
- @h3 Take away the login when somebody leaves | @a3 ==@a3 No==
note @cu Complementary user entity controls ;; The report lists them, and we test them at Grizzly
```

The third mistake is to skip one of the lists in the report. Paw built its system for customers who do their part. [cu] Those are called complementary user entity controls. [h1] Every theater should compare the statement with its own count. [a1] Grizzly does. [h2] It should approve each price that Paw sends back. [a2] It does. [h3] And when somebody leaves, it should take away their login to Paw's website. [a3] It doesn't. A manager who left in March can still sign in, and change a price. Did Paw do anything wrong? No. Everything in its report could be true, and that control still wouldn't work at Grizzly. So we can't rely on it without more testing.

## Whose opinion is it? (ours)

```screen
# A clean opinion doesn't mention Paw's CPA
[left 54]
doc Independent Auditor's Report ;; Grizzly Cinemas, Year 2
- @r1 Opinion | Unmodified
- @r2 Signed by | Our firm
- (hl@r3) @r3 Paw's CPA | Not a word
[right]
note @why It would sound like sharing ;; The opinion is all ours
```

The last mistake is in our own report. [r1] Say that everything works out, and we give Grizzly a clean opinion. [r2] We sign it. Should we say that Paw's CPA did some of the work? [r3] No. Unless a law requires it, you don't mention them. [why] It'd sound like we're sharing the responsibility, and we aren't. We decided how much that report was worth.

## Before you answer (recap)

```screen
# What to ask about any SOC 1 report
recap
- @c1 Which type? | Type 2, if you want to rely on it
- @c2 Does it reach year-end? | Get a letter, and test at your client
- @c3 Any misses in the tests? | Read past a clean opinion
- @c4 Does your client do its half? | Test that, too
```

So when somebody hands you a SOC 1 report, ask four things. [c1] Is it a Type 2? [c2] Does it go all the way to your client's year-end? If it doesn't, get the letter, and then get more. [c3] Were there any misses, in a control that you need? [c4] And does your client do its half?

## Your turn again (question)

This one's from the book, and it's about Bear Co. Its payroll processor sent a report that stops three months early, and a bridge letter for the rest of the year. The question is what that letter is really worth. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look at who signed it
[left 38]
table The letter | At Bear
- @k1 Written by | **Management**
- @k2 Examined by | No CPA
- @k3 Covers | Three months
- @k4 Worth | One answer
[right]
answers
- @x1 It extends the service auditor's opinion... ;; That stops on September 30
- @x2 It must be signed by the service auditor... ;; Management signs it
- @x3 It replaces the need for evidence... ;; It's only a start
- @ok It is management's representation...
```

Who wrote it? [k1] The processor's own management. [k2] And no CPA has looked at it. [x1] So it can't stretch the opinion to December 31. The opinion stops where the testing stopped. [x2] Does a CPA have to sign it, before you can use it? No. You can use it the way it is, as long as you know what it is. [k3] It covers three months. [x3] Does that mean you don't need anything else from Bear for those months? No, and that's the one that catches people. [k4] It's an answer to a question, so you decide what else you need. [ok] It's management's representation, and no CPA has examined it.

## Where to go next (outro)

So you can rely on somebody else's controls. You just have to know where their report stops. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll have six pieces of evidence that all say the same thing, and we'll decide which one to believe. [date] See you there.
