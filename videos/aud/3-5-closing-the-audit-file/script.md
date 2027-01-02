---
number: 3.5
title: Closing the audit file: // 60 days or 14
subtitle: When the clock starts, and what you can do after it stops
bear: hourglass
voice: Reece
spoken: shine
links: Engagement Documentation: the chapter and practice questions
---

## After the audit, the file closes (hook)

```screen
# After the audit, __@ti1 the file closes__
[left 38]
image wrap-file 1:1 w=500
[right]
big The audit file
list plain
- @what What you __@b1 tested__, and what you __@b2 found__
- @proof It is __@b3* the proof behind the report__
- @lock After a deadline, // __@b4=yellow nothing can come out__
--- @kp
# At KPMG, inspections __@ti2 kept finding problems__
logo kpmg
[left 38]
image magnifier 1:1 w=460
[right]
big @insp Inspectors read __@afr finished files__
list plain
- @who They are from the Public Company // Accounting Oversight Board (__@pc PCAOB__)
- @rate In KPMG's files, they found // "a __@hi=line high rate__ of audit deficiency findings"
small @rate SEC press release 2019-95, June 17, 2019
--- @swap
# So some of its people __@ti3 changed old papers__
logo kpmg
[left 38]
image swap-page 1:1 w=480
[right]
list numbers
- @s1 They got __@s1a secret lists__ of which // audits would be inspected next
- @s2 They __@s2a went back__ to those files
- @s3 They revised the papers // __@s3a=yellow* after the reports were out__
--- @cost
# KPMG paid, and __@ti4 admitted the facts__
logo kpmg
[left 38]
image gavel 1:1 w=460
[right]
big ((@fifty $50 million)), in 2019
list plain
- @forx For __@fx1 changing audit papers__ // after the fact
- @cheat And for cheating on // the firm's own training exams
small SEC press release 2019-95, June 17, 2019
```

Every audit leaves a file behind it. [what] It shows what you [b1] tested, and what you [b2] found, so [proof] it's [b3] the proof behind the report. After the audit, [ti1] that file has to close. [lock] And once it has, [b4] nothing can come out. [kp] Here's why anybody cares. [insp] Inspectors come in later, and read [afr] finished files. [who] For public companies, they're from the [pc] PCAOB. [rate] At {KPMG|K P M G}, one of the biggest audit firms in the world, [ti2] they kept finding problems, at what the SEC called [hi] a high rate. [swap] So some of its people [ti3] did something about it. [s1] They got hold of [s1a] secret lists of which audits would be inspected next. [s2] They [s2a] went back to those files, and [s3] they revised the papers, [s3a] after the reports were already out. [cost] In 2019, {KPMG|K P M G} paid a penalty of [fifty] $50 million. [forx] That was for [fx1] changing the papers, [cheat] and for cheating on its own training exams. And it [ti4] admitted the facts. [title] In this video, we'll find out [dates clocks] when a file has to close, [tidy] what you can do before that, and [late reasons] what you can still do after. Then we'll see [keep] how long you keep it, [andersen] and what happened when a firm shredded its papers instead.

## Two dates that sound the same (dates)

```screen
# We audit __@ti1 two companies__
cards h=300
- @g1 ![canoe-shop] __@g1+0.3 Grizzly Inc.__ ;; Makes canoes ;; __@gp A private company__
- @h1 ![cinema] __@h1+0.3 Honey Entertainment__ ;; Runs movie theaters ;; __@hp A public company__
--- @rep
# First, __@ti2 the date on the report__
[left 38]
image report 1:1 w=460
[right]
big @rep The report date: __@f28 February 28__
list ticks
- @e1 You have __@e1a enough evidence__, // and somebody has reviewed it
- @e2 The statements are finished, __@e2a notes included__
- @e3 Management has said that they are __@e3a its own__
--- @rel
# The clock starts on __@ti3* the release date__
timeline -3..17.5 pad=0
- year gray -3..17.5 Year 2
- @d1 0 w=300 __@d1+0.3 February 24__ ;; Our last test
- @d2 4 ^ w=360 __@d2+0.3 February 28__ ;; The report date
- @d3 14 w=440 __@d3+0.3 March 10__ ;; The report release date
note @perm Report release date ;; The day that you __@pm let the client use the report__
```

Let's say that we audit [ti1] two companies. [g1] Grizzly Inc. makes canoes, and it's [gp] private. [h1] Honey Entertainment runs movie theaters, and it's [hp] public. [rep] Every report has [ti2] a date on it. Here, it's [f28] February 28, for both. You can't pick just any date. By then, [e1] you need [e1a] enough evidence, and somebody has to have reviewed it. [e2] The statements have to be finished, [e2a] with their notes. [e3] And management has to have said that those statements are [e3a] its own. [rel] So here's the order. [d1] We finish our last test on February 24. [d2] The report is dated February 28. [d3] And on March 10, both reports go out. That's called the release date, [perm] the day that you [pm] let the client use the report. The two dates sound the same, and the exam knows it. The clock for closing the file starts on [ti3] the release date.

## How long you have (clocks)

```screen
# On March 10, __@ti1 two clocks__ start
timeline -10..70 pad=0
- year gray -10..70 Year 2
- 0 w=260 March 10 ;; Both reports go out
- @hny 14 w=300 __@m24 March 24__ ;; Honey Entertainment
- @grz 60 w=300 __@m9 May 9__ ;; Grizzly Inc.
- @hny span green 0..14 14 days
- @grz span gray row=2 0..60 60 days
note @dcd Documentation completion date ;; The last day to __@fin finish putting the file together__
--- @who2
# __@ti2 Whose rule__ is it?
table | Grizzly Inc. | Honey Entertainment
- @w1 The company is | __@w1a Private__, a nonissuer | @w4 __@w4a Public__, an issuer
- @w2 The rule comes from | __@w2a The AICPA__ | @w5 __@w5a The PCAOB__
- @w3 The file closes within | ((@w3a 60 days)) | @w6 ((@w6a 14 days))
small American Institute of CPAs (AICPA). Public Company Accounting Oversight Board (PCAOB).
--- @old
# __@ti3=yellow 45 days__ is the old rule
stack max=45 For public companies
- @old gray 45 __@o45 45 days__ ;; What the PCAOB used to allow
stack max=45
- @new14 green 14 __@n14* 14 days__ ;; What it allows now
text @every Every firm is on 14 days for fiscal years that begin // on or after __@dec15 December 15, 2025__
```

How long do you have? [ti1] That depends on the client. [hny] For Honey, you have 14 days, so its file has to close by [m24] March 24. [grz] For Grizzly, you have 60 days, so that's [m9] May 9. [dcd] The exam calls this the documentation completion date. It's the last day to [fin] finish putting the file together. [who2] Why are they different? It's a question of [ti2] whose rule it is. [w1] Grizzly is [w1a] private. The exam calls that a nonissuer. So [w2] you follow [w2a] the AICPA, [w3] and that gives you [w3a] 60 days. [w4] Honey is [w4a] public, which the exam calls an issuer. So [w5] you follow [w5a] the PCAOB, [w6] and you get [w6a] 14. [old] And if your notes say [ti3] 45 days for a public company, they're old. The PCAOB used to allow [o45] 45. [new14] Now it's [n14] 14. [every] Small firms got one more year to get used to that, but for any fiscal year that begins on or after [dec15] December 15, 2025, it's 14 for everybody.

## What you can do before it closes (tidy)

```screen
# Until then, you can __@ti1 tidy up__
[left 38]
image refile 1:1 w=480
[right]
list ticks
- @a1 Put the papers __@a1a in order__
- @a2 Add __@a2a cross-references__
- @a3 Sign off on the __@a3a checklists__
- @a4 Throw out __@a4a old drafts__
--- @m15
# On March 15, __@ti2 what can we still do__?
cards h=270
- @w1 ![typing] __@w1a Write up a test__ from February 24 ;; __@w1b We all agreed on the result__ by February 28 ;; @y1! __@y1+0.4* Yes__
- @w2 ![packages] Test __@w2a ten more shipments__ ;; It would be new evidence ;; @n1! __@n1+0.4=yellow* No__
--- @need
# What if you really __@ti3 need new work__?
[left 38]
image search 1:1 w=460
[right]
big @fact A subsequently discovered fact
list plain
- @fact2 It was __@fct already true__ on the report date
- @do You __@doa do the work__, and write down // what it means for __@dob the report__
- @lab You __@laba* label it as an addition__: // __@lw when__, __@lwh who did and reviewed it__, and __@ly why__
```

So what do you do with those days? Mostly, you [ti1] tidy up. [a1] You put the papers [a1a] in order, [a2] and add [a2a] cross-references, so that one page points to another. [a3] You sign off on [a3a] the checklists. [a4] And you throw out [a4a] old drafts that a newer page has replaced. What you can't do is go back to auditing. [m15] Say that it's [ti2] March 15, and both files are still open. [w1] The senior wants to [w1a] write up a test from February 24. The work was done, and the team talked about it and [w1b] agreed on the result, all before the report date. [y1] So that's fine. [w2] Then the senior wants to test [w2a] ten more shipments. [n1] That isn't tidying up. It's new evidence, for a report that's already out. [need] Now, sometimes you really do [ti3] need new work. [fact] You might find out about [fact2] something that was [fct] already true on the report date, and nobody told you. [do] Then you [doa] do the work, and you write down what it means for [dob] the report. [lab] and you [laba] label it as an addition. You write down [lw] when you made it, [lwh] who did and reviewed it, and [ly] why.

## What you can do after it closes (late)

```screen
# After the deadline, __@ti1 it only grows__
[left 38]
image case-closed 1:1 w=460
[right]
big The file is closed
list
- (x@del) @del You cannot __@del+0.4=yellow delete__ a page
- (x@rpl) @rpl You cannot __@rpl+0.4=yellow replace__ one
- (v@add) @add You can still __@add+0.4* add__ one
--- @jul
# In July, __@ti2 an inspector has a question__
[left 55]
doc Sales testing ;; Honey Entertainment, Year 1
- Sales tested | __@s40 40__
- Errors found | None
- (hl@how) How we chose them |
- Prepared by the senior | February 18
- Reviewed by the partner | February 23
[right]
image asks-page 1:1 w=470
text @how How did you choose these?
--- @memo
# The old page stays, and __@ti3 a memo goes in__
[left 47]
doc Sales testing ;; Honey Entertainment
- Sales tested | 40
- Errors found | None
- How we chose them |
- Prepared | February 18
- Reviewed | February 23
[right]
doc Memo ;; Added on __@on8 July 8, Year 2__
- @mw __@mwa Who__ | By the senior, // reviewed by the partner
- @my __@mya Why__ | The PCAOB's inspectors // asked about this page
- @mh What | We chose the 40 sales // __@mha at random__
--- @never
# __@ti4=yellow Two shortcuts__ that you can never take
cards h=270
- @c1 ![swap-page] __@c1a=yellow Swap in a better page__ ;; __@c1b Some people at KPMG did__
- @c2 ![calendar] __@c2a=yellow Date the memo February__ ;; It was written in July
```

After the deadline, the rule gets simple. The file [ti1] can grow, and it can't shrink. [del] You can't delete a page, [rpl] and you can't replace one. [add] But you can still add one. [jul] Here's how that works. In July, [ti2] an inspector is reading Honey's file. They stop at the page on sales. It says that we tested [s40] 40 sales, [how] but it never says how we chose them. We did choose them properly. We just didn't write it down. [memo] So the old page stays exactly as it is, and [ti3] we add a memo. It has [on8] the date that we really wrote it, July 8. It says [mw] [mwa] who wrote it, and who reviewed it. And it says [my] [mya] why: the inspectors asked. [mh] Then it answers the question: we chose those 40 sales [mha] at random. [never] There are [ti4] two shortcuts here, and you can't take either one. [c1] You can't [c1a] swap in a better page. [c1b] That's what those people at {KPMG|K P M G} did. [c2] And you can't [c2a] put a February date on something that you wrote in July.

## Why you would add something (reasons)

```screen
# __@ti1 Two reasons__ to add something late
cards h=270
- @r1 ![magnifier] __@r1a Somebody checks the file__ ;; An inspector, or __@prv another firm__, in a peer review ;; __@r1b You explain work that you did__
- @r2 ![search] __@r2a You learn an old fact__ ;; It was already true on the report date ;; __@r2b You add what you did about it__
--- @fake
# One of Grizzly Inc.'s __@ti2 customers was never real__
text @cf Our file has __@cfa a signed confirmation__ from that customer
buckets h=190
- @b1 ![letter] This stays
  - @b1 __@b1a Its signed confirmation__
  - @b2 Our old conclusion, __@b2a=yellow even though it was wrong__
- @b3 ![add-memo] This goes in
  - @b3 A memo with __@b3a today's date__
  - @b4 __@b4a What we learned__, and what we did
```

You'll usually add something for one of [ti1] two reasons. [r1] The first is that somebody [r1a] checks the file. It might be an inspector, or it might be [prv] another firm, in what's called a peer review. They need [r1b] a better explanation of work that you already did. [r2] The second is that you [r2a] learn an old fact, one that was already true on the report date, and you have to [r2b] add what you did about it. [fake] Say that in August, we find out that one of Grizzly's customers [ti2] was never real. [cf] But our file has [cfa] a signed confirmation from that customer. It's embarrassing, and you'd love to take it out. [b1] It [b1a] stays. [b2] So does our old conclusion, [b2a] even though it was wrong. [b3] What goes in is a memo, with [b3a] today's date, [b4] that says [b4a] what we learned, and what we did about it.

## Two files, on May 1 (try)

```screen
# __@ti1 When does each file close__?
table | Cub Co. | Ursa Corp.
- @t1 The company is | __@t1a Private__ | __@t1b Public__
- @t2 Report date | __@t2a=yellow March 27__ | March 27
- @t3 Report release date | __@t3a April 1__ | April 1
- @t5 Time to close the file | @c60! __@c60a 60 days__ | @u14! __@u14a 14 days__
- @t4 The file closes | @cub! ((@c31 May 31)) | @urs! ((@u15 April 15))
--- @may
# On May 1, we find __@ti2 an old draft__ in each file
timeline -9..67 pad=0
- year gray -9..67 Year 2
- 0 w=200 April 1 ;; Released
- 14 w=300 April 15 ;; Ursa Corp. closed
- @may 30 ^ w=240 __@may+0.3 May 1__ ;; Today
- 60 w=230 May 31 ;; Cub Co. closes
- span green 0..60 Cub Co.: 60 days
- span gray row=2 0..14 Ursa Corp.
list
- (v@cd) @cd! Cub Co.: __@cda* throw it out__
- (x@ud) @ud! Ursa Corp.: __@uda=yellow* it stays__
```

Let's try it on two more clients. [t1] Cub Co. is [t1a] private, and Ursa Corp. is [t1b] public. [t2] Both reports are dated [t2a] March 27, [t3] and both are released on [t3a] April 1. So [ti1] when does each file close? First, which date do you start from? Not March 27. You count from April 1. [t5] Then, how many days? [c60] Cub is private, so it gets [c60a] 60. [u14] Ursa is public, so it gets [u14a] 14. [t4] Count forward, [cub] and Cub's file closes on [c31] May 31. [urs] Ursa's closes much sooner, on [u15] April 15. [may] Now it's May 1. You look through both files, and in each one, you find [ti2] an old draft that nobody needs. Can you throw it out? [cd] Cub's file is still open, so yes, [cda] out it goes. [ud] Ursa's file closed two weeks ago. Useless or not, [uda] that draft stays.

## How long you keep it (keep)

```screen
# __@ti1 Five years__, or __@ti2 seven__
timeline 1.4..10 pad=0
- @k0 2.19 w=300 __@k0+0.4 March 10, Year 2__ ;; Both reports go out
- @k5 7.19 w=280 __@k5a March 10, Year 7__ ;; Grizzly Inc.
- @k7 9.19 w=280 __@k7a March 10, Year 9__ ;; Honey Entertainment
- @k5 span gray 2.19..7.19 5 years
- @k7 span green row=2 2.19..9.19 7 years
--- @min
# Those are __@mn1 minimums__
[left 38]
image government 1:1 w=460
[right]
big @elm El Mirage, a city in Arizona
list plain
- @elc A city is __@el1 not a public company__, // so its auditor could stop at 5 years
- @elq Its auditor promises "at __@el2=line least seven years__"
small @elq City of El Mirage, Arizona, audit engagement letter, June 9, 2025
--- @safe
# Until then, the file has to stay __@ti3 safe__
cards h=230
- @p1 ![cabinet-guard] __@p1a Private__ ;; Only the right people can open it
- @p2 ![locked-files] __@p2a Unchanged__ ;; Nobody can quietly edit it
- @p3 ![laptop] __@p3a Readable__ ;; You can still find it and open it
--- @elec
# What that means for __@ti4 electronic files__
table The risk | What a firm does about it
- @q1 The wrong person gets in | __@q1a Access controls__
- @q2 Somebody changes a page | __@q2a An audit trail__: a record of every change
- @q3 A page did not scan | __@q3a Check every scan__ before the paper goes
```

A closed file still has a long life ahead of it. [k0] You count from the same day, the release date. [k5] For a private company like Grizzly, you keep it [ti1] five years, until [k5a] March of Year 7. [k7] For a public one like Honey, it's [ti2] seven, until [k7a] March of Year 9. [min] And those are [mn1] minimums. A firm can keep its papers longer, and some laws say that it has to. [elm] Take El Mirage, a city in Arizona. [elc] A city [el1] isn't a public company, so five years would do. [elq] But its auditor promises to keep the papers for [el2] at least seven. [safe] All that time, the firm has to [ti3] look after it. [p1] It stays [p1a] private, so only the right people can open it. [p2] It stays [p2a] unchanged, so nobody can quietly edit it. [p3] And it stays [p3a] readable, so you can still find it and open it years from now. [elec] For [ti4] electronic files, that takes some work. [q1] You need [q1a] access controls, so that only the right people get in. [q2] You need [q2a] an audit trail that records every change. [q3] And if you scan paper, [q3a] check that every page came out before you throw the paper away.

## The firm that shredded its papers (andersen)

```screen
# In 2001, __@ti1 Enron was falling apart__
[left 38]
image shredder 1:1 w=480
[right]
list plain
- @sec The SEC was __@sec1 asking questions__
- @aa Enron's auditor was __@aa1 Arthur Andersen__
- @pol Andersen told its people to follow // its __@pol1 document retention policy__
text @des "__@des1=line substantial destruction__ of // paper and electronic documents"
small @des Arthur Andersen LLP v. United States, // 544 U.S. 696 (2005)
--- @pw
# What did __@ti2 the policy itself__ say?
text @qt "in cases of __@thr=line threatened litigation__, ... // __@nod=line no related information will be destroyed__"
small @qt Andersen's own policy, quoted in 544 U.S. 696 (2005)
timeline 0..12
- @o1 1.5 w=360 __@o1+0.3 October 2001__ ;; The shredding begins
- @o2 6 w=360 __@o2+0.3 November 8__ ;; The SEC's subpoena arrives
- @o3 10.5 w=360 __@o3+0.3 November 9__ ;; "No more shredding"
--- @court
# How the case __@ti3 ended__
cards h=250
- @j1 ![jury] __@j1a 2002__ ;; A jury convicted Andersen
- @j2 ![courthouse] __@j2a 2005__ ;; The Supreme Court __@rev* reversed the conviction__ ;; The jury had been told // the wrong thing about the law
text @les If you expect an investigation, __@les1* you destroy nothing__
```

There's one time when none of those dates matter. [ti1] In 2001, the energy company Enron was falling apart. [sec] The SEC was [sec1] asking questions. [aa] And that October, Enron's auditor, [aa1] Arthur Andersen, [pol] told its people to follow the firm's [pol1] document retention policy. What came next, the Supreme Court later called [des] [des1] "substantial destruction of paper and electronic documents." [pw] The strange part is what [ti2] the policy said. [qt] When somebody is [thr] threatening to sue, [nod] "no related information will be destroyed." But [o1] the shredding went on from October [o2] until the SEC's subpoena came on November 8. [o3] The next day, an e-mail went out: no more shredding. [court] So [ti3] what happened to the firm? [j1] In [j1a] 2002, a jury convicted Andersen. [j2] And in [j2a] 2005, the Supreme Court, with every justice agreeing, [rev] reversed that conviction, because the jury had been told the wrong thing about the law. You don't need the legal details. [les] Just remember that if you expect an investigation, [les1] you destroy nothing, no matter what the calendar says.

## The whole thing on one screen (recap)

```screen
# From the release date to the last day
recap
- @r1 :calendar-check: The clock starts | On __@z1* the release date__, not the report's date
- @r2 :timer: The file closes | __@z2* 60 days__ if it is private, __@z3* 14__ if it is public
- @r3 :folder-open: Before it closes | __@z4* Tidy up__, with no new testing
- @r4 :lock: After it closes | __@z5* Only add__: when, who, and why
- @r5 :archive: Keep it | __@z6* 5 years__ if it is private, __@z7* 7__ if it is public
- @r6 :triangle-alert: If trouble is coming | __@z8=yellow* Destroy nothing__
```

So, one more time. [r1] The clock starts on [z1] the release date, not the date on the report. [r2] You have [z2] 60 days for a private company, and [z3] 14 for a public one. [r3] Before the file closes, you can [z4] tidy up, but you don't do new testing. [r4] After it closes, you can [z5] only add, and you say when, who, and why. [r5] You keep it for [z6] 5 years, or [z7] 7 for a public company. [r6] And if you expect an investigation, [z8] destroy nothing.

## Where to go next (outro)

[links] A closed file tells the truth about the work, mistakes included, and that's what makes it worth something. [next] In the next video, we'll sit down with an audit committee, and see what we have to tell it, and when.
