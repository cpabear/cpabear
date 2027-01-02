---
number: 12.5
title: Deleted on the screen, // alive on the backup
subtitle: Two promises to forget a customer
bear: member
spoken: shine
links: SOC 2 Control Cases: the chapter, its practice questions, and simulations
---

## The customer who came back (hook)

```screen
# When a customer leaves, __@ti1 is their data really gone__?
[left 42]
image privacy-shredder-vault 1:1 w=500
[right]
list plain
- @a1 The company promises to __@a1b delete it__
- @a2 In a SOC 2, __@a2b you test that__
- @a3 And "deleted" can mean // __@a3b=yellow less than you think__
--- @g9
# Cub Bakery __@ti2 has left__
[left 54]
doc Panda Industries ;; To Cub Bakery
- @g0 Your contract has ended
- @g1 Data deleted | __@g1b Within 90 days__
[right]
image contract 1:1 w=430
--- @l0
# Nobody added Cub Bakery, __@ti3=yellow and it's back__
svg h=420
<g data-at="l1!" data-fx="fade"><rect x="6" y="10" width="720" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="54" y="76" font-weight="500" style="font-size:40px;font-family:'Source Serif 4',serif">Panda Industries: customers</text></g><text data-at="l1!" data-fx="fade" x="54" y="136" class="ax" style="font-size:40px;font-family:'Source Serif 4',serif">Day 91</text><text data-at="l1+0.3" data-fx="fade" x="54" y="196" style="font-size:40px;font-family:'Source Serif 4',serif">Aspen Dental</text><text data-at="l1+0.3" data-fx="fade" x="54" y="252" style="font-size:40px;font-family:'Source Serif 4',serif">Birch Cafe</text><text data-at="l1+0.3" data-fx="fade" x="54" y="308" style="font-size:40px;font-family:'Source Serif 4',serif">Dune Travel</text><g data-at="l2!" data-fx="fade"><rect x="820" y="10" width="720" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="868" y="76" font-weight="500" style="font-size:40px;font-family:'Source Serif 4',serif">Panda Industries: customers</text></g><text data-at="l2!" data-fx="fade" x="868" y="136" class="ax" style="font-size:40px;font-family:'Source Serif 4',serif">Day 100</text><text data-at="l2+0.3" data-fx="fade" x="868" y="196" style="font-size:40px;font-family:'Source Serif 4',serif">Aspen Dental</text><text data-at="l2+0.3" data-fx="fade" x="868" y="252" style="font-size:40px;font-family:'Source Serif 4',serif">Birch Cafe</text><text data-at="cb!" data-fx="pop" x="868" y="308" font-weight="500" style="font-size:40px;font-family:'Source Serif 4',serif" hl="cb+0.2">Cub Bakery</text><text data-at="l2+0.3" data-fx="fade" x="868" y="364" style="font-size:40px;font-family:'Source Serif 4',serif">Dune Travel</text>
list plain
- @od Its orders, its prices, and __@od2 its people__
- @wh __@wh+0.3 Where did it come from__?
```

When a customer leaves, a company promises [a1] to [a1b] delete their data. [a2] In a {SOC 2|sock two} examination, [a2b] you test that, and you ask if [ti1] it's really gone. [a3] And "deleted" can mean [a3b] a lot less than you think. [pause 0.8] [g9] Cub Bakery used to be a customer of Panda's. Then [g0] [ti2] it left, and Panda promised [g1] to delete everything [g1b] within 90 days. [l0] [l1] On day 91, you look at the list of customers, and it's gone. [l2] On day 100, you look again, [cb] and [ti3] it's back. [od] Its orders are there, and its prices, and [od2] the names of the people who worked there. Nobody typed that in. [wh] So where did it come from? [pause 1.2] [title] Keep that in mind. First, we'll start with something easier. In this video, we'll go looking for 25 customers that Polar says it deleted, decide which of the ones that we find are a problem, and then work out how Cub Bakery came back.

## A ticket for every goodbye (ticket)

```screen
# Polar Inc. opens __@ti1 a ticket__ when a contract ends
[left 52]
doc Deletion ticket ;; Polar Inc.
- @t1 Contract ended | __@t1b March 1__
- @t2 Delete by | __@t2b May 30__
- @t3 Script log | __@t3b Attached__
- @t4 Status | __@t4b Closed__
[right]
list plain
- @tp The promise: gone __@tpb in 90 days__
- @ts An engineer runs // __@tsb the script that deletes it__
--- @cr
# One control, __@ti2 two criteria__
buckets h=230
- @c1 ![locked-files] C1.2: confidential information
  - @c1 Such as __@c1b a customer's prices__
  - @c2 Is it gone __@c2b when you said__?
- @c3 ![pay-stubs] P4.3: personal information
  - @c3 About __@c4b their employees__
  - @c4 Polar Inc. runs payroll now
--- @pk
# Don't stop at the ticket. __@ti3 Go and look__
[left 42]
image search 1:1 w=480
[right]
list plain
- @pk ((@pkb=black 180)) customers, and you pick ((@pkc 25))
- @s1 A ticket only says that __@s1b=yellow somebody closed it__
- @s2 Type each name into __@s2b the live system__
--- @nb
# These two have __@ti4 neighbors__
table Criterion | What it is about
- @nb1 C1.1 | @nb1 Confidential: __@nb1b protect it__, and know how long to keep it
- @nb2 C1.2 | @nb2 Confidential: __@nb2b get rid of it__
- @nb3 P4.1 | @nb3 Personal: __@nb3b use it only as you said__
- @nb4 P4.2 | @nb4 Personal: __@nb4b keep it no longer than you need__
- @nb5 P4.3 | @nb5 Personal: __@nb5b get rid of it safely__
```

Polar makes the same promise, [tp] [tpb] 90 days. [t1] When a contract ends, [t1b] the billing system opens [ti1] a ticket, [t2] with [t2b] a date on it. [ts] An engineer runs [tsb] a script that deletes the customer's data, [t3] attaches [t3b] the log to show that it ran, [t4] and [t4b] closes the ticket. [cr] That one control answers for [ti2] two criteria. [c1] {C1.2|C one point two} is about getting rid of confidential information, such as [c1b] a customer's prices. [c2] Is it gone [c2b] when you said it would be? [c3] {P4.3|P four point three} is about getting rid of personal information. [c4] By now, Polar runs payroll for its customers, too. So it holds things about [c4b] their employees, and its report covers privacy as well. [pk] You pick [pkc] 25 of the [pkb] 180 customers whose date came up that year, and you look at their tickets. Is that enough? [s1] No. A ticket only says that [s1b] somebody closed it. [ti3] [s2] So you type each customer's name into [s2b] the live system, and see what comes up. [pause 0.8] [nb] Those two criteria have [ti4] neighbors that are easy to mix up with them. [nb1] {C1.1|C one point one} is about [nb1b] protecting confidential information, and knowing how long to keep it. [nb2] {C1.2|C one point two} is [nb2b] the end of its life. For personal information, {P4|P four} has three parts. [nb3] Use it [nb3b] only for what you said. [nb4] Keep it [nb4b] no longer than you need it. [nb5] And when you're done, [nb5b] get rid of it safely.

## Three of them are still there (three)

```screen
# 25 customers, and __@ti1 how long each one's data stayed__
svg h=375
<column x="8" y="238" width="40" height="112" class="gray" data-at="co+0.00" data-fx="up" /><column x="70" y="260" width="40" height="90" class="gray" data-at="co+0.04" data-fx="up" /><column x="132" y="236" width="40" height="114" class="gray" data-at="co+0.08" data-fx="up" /><column x="194" y="268" width="40" height="82" class="gray" data-at="co+0.12" data-fx="up" /><column x="256" y="243" width="40" height="107" class="gray" data-at="co+0.16" data-fx="up" /><column x="318" y="236" width="40" height="114" class="gray" data-at="co+0.20" data-fx="up" /><column x="380" y="251" width="40" height="99" class="gray" data-at="co+0.24" data-fx="up" /><column x="442" y="45" width="40" height="305" class="green" data-at="ov" data-fx="up" /><column x="504" y="240" width="40" height="110" class="gray" data-at="co+0.32" data-fx="up" /><column x="566" y="236" width="40" height="114" class="gray" data-at="co+0.36" data-fx="up" /><column x="628" y="262" width="40" height="88" class="gray" data-at="co+0.40" data-fx="up" /><column x="690" y="246" width="40" height="104" class="gray" data-at="co+0.44" data-fx="up" /><column x="752" y="92" width="40" height="258" class="green" data-at="ov" data-fx="up" /><column x="814" y="236" width="40" height="114" class="gray" data-at="co+0.52" data-fx="up" /><column x="876" y="256" width="40" height="94" class="gray" data-at="co+0.56" data-fx="up" /><column x="938" y="238" width="40" height="112" class="gray" data-at="co+0.60" data-fx="up" /><column x="1000" y="273" width="40" height="77" class="gray" data-at="co+0.64" data-fx="up" /><column x="1062" y="242" width="40" height="108" class="gray" data-at="co+0.68" data-fx="up" /><column x="1124" y="236" width="40" height="114" class="gray" data-at="co+0.72" data-fx="up" /><column x="1186" y="250" width="40" height="100" class="gray" data-at="co+0.76" data-fx="up" /><column x="1248" y="147" width="40" height="203" class="green" data-at="ov" data-fx="up" /><column x="1310" y="245" width="40" height="105" class="gray" data-at="co+0.84" data-fx="up" /><column x="1372" y="259" width="40" height="91" class="gray" data-at="co+0.88" data-fx="up" /><column x="1434" y="236" width="40" height="114" class="gray" data-at="co+0.92" data-fx="up" /><column x="1496" y="265" width="40" height="85" class="gray" data-at="co+0.96" data-fx="up" /><path d="M0 350H1560" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="ln!" data-fx="fade"><path d="M0 236H1560" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" /><text x="1560" y="218" text-anchor="end" font-weight="500" hl="ln+0.3">90 days</text></g>
list plain
- @in __@inb 22 gone__ in time
- @w0 3 still there. __@w1=yellow Before you count them__, find out __@w1b why__
```

[co] Here are all 25. Each bar is one customer, and its height is [ti1] how long the data stayed after the contract ended. [ln] The line's the promise, 90 days. [in] [inb] 22 of them are gone in time. [ov] And three are still there. So is that three failures in 25? [pause 1] [w0] Not yet. [w1] You don't know [w1b] why they're there. Maybe somebody forgot. Or maybe somebody was told not to delete them.

## Two with a reason (hold)

```screen
# "Two of those are __@ti1 on legal hold__"
[left 42]
image courthouse 1:1 w=480
[right]
list plain
- @lh There is __@lhb a lawsuit__
- @lk So the lawyer says __@lkb keep the data__, // past its date
- @lc Polar Inc.'s control allows it: // __@lcb the script waits__
--- @m1
# The manager's word is __@ti2=yellow a start, not evidence__
[left 52]
doc Legal hold notice ;; For one of the two customers
- @m2b What it says | __@m2c Keep the data__
- @d1 Why | __@d1b A subpoena__
- @d2 Approved by | __@d2h General counsel__
[right]
list plain
- @mw "They are on hold": __@mwb=yellow only a word__
- @m2 So ask for the notices, // and __@m2b read them__
--- @d3
# Was it signed __@ti3 before the deletion date__?
timeline 0..30 pad=150
- @d3h 3 w=340 The hold is signed
- @d3i 13 w=340 Deletion date ;; The script waits
- @dl 22 ^ w=300 You ask
- @dlb 28 w=380 Signed here? Too late
list plain
- @d4 Both are in __@d4h the register of holds__
- @m3 The control did __@m3b its job__
- @m4 So these two are __@m4b* neither one__: not a bad day, and not bad design
```

You ask the manager. "Oh, two of those are [ti1] on legal hold." That means that [lh] there's [lhb] a lawsuit, [lk] and the company's lawyer has ordered it [lkb] to keep something past its date, because a court may want it. [lc] And Polar's control has a place for that. If there's a hold, [lcb] the script waits. [pause 0.8] [m1] But so far, [mw] you only have [mwb] the manager's word, and [ti2] that isn't evidence. [m2] So you ask for the notices, and [m2b] [m2c] you read them. [d1] Each customer's in a lawsuit, and there's [d1b] a subpoena, an order to hand something over. [d2] Who approved the hold? [d2h] The general counsel, who's the company's top lawyer, and the only one who can. [d3] And when? [d3h] [ti3] Before the data [d3i] was due to be deleted. That matters. [dl] If it was signed the week after you asked, it wouldn't explain [dlb] why nobody deleted anything back then. [d4] [d4h] And both are in the register of holds. [m3] So the control did [m3b] exactly what it should. [m4] Those two are [m4b] neither one, not a bad day, and not bad design.

## One with no reason (third)

```screen
# The ticket says closed, and __@ti1=yellow the customer is still there__
[left 54]
doc Deletion ticket ;; The third customer
- @k1 Delete by | __@k1b=black May 4__
- @k4 Status | __@k4b=black Closed, May 2__
- @k2 Script log | __@k3=yellow None__
- @k5 Still there on | __@k5b=yellow August 25__
[right]
list plain
- @y1 __@y1b=yellow 113 days__ late
- @y2 One engineer had // __@y2b two tickets__ that day
- @y2c And ran the script // __@y2d=yellow for one__
--- @ol
# A deviation. Is it __@ti2 only this once__?
svg h=250
<many name="ticket" count="180" across="36" x="0" y="0" size="36" step="43.6" green="101 101" data-at="al" />
list plain
- @y3 You test 15 more customers: __@y3b all gone__
- @al All 180 tickets: __@y4 only 1__ was closed with no log
- @y5 So 1 failure in 40, from a cause that __@y5b happened once__
- @y6 Both criteria __@y6b* are met__
```

And the third one? Nobody's suing anybody. [k1] It was due [k1b] on May 4. [k4] The ticket was closed [k4b] on May 2. [k2] And there's [k3] no log. That's your clue. [k5] [k5b] On August 25, when you looked, [ti1] the data was still there, [y1] [y1b] 113 days late. [y2] It turns out that an engineer had [y2b] two tickets that day, [y2c] ran the script [y2d] for one, and closed them both. So it's a deviation. [ol] Is it [ti2] only this once? [y3] You test 15 more, and they're [y3b] all gone. Then you do something better. [al] You ask the system for every ticket that was closed with no log, out of all 180. [y4] There's one. [y5] So it's one failure in 40, with a cause that [y5b] happened once. [y6] Both criteria [y6b] are met, and the opinion doesn't change. And that one customer still goes in the results.

## One line in the report (result)

```screen
# It still goes __@ti1 in the results__
doc Results of the test
- @q1 Exception noted. For ==@q2 1 of the 40 contracts sampled==, the customer's data had not been deleted when inspected on August 25, ==@q3 113 days after the deletion due date==, and the deletion ticket had been closed ==@q4 without a script log==.
list plain
- @v1 Two criteria, but still __@v1b one deviation__
- @v2 The two holds? __@v2b Not exceptions__
--- @v3
# And if they delete it __@ti2=yellow after you ask__?
[left 47]
doc Results of the test ;; Written by the auditor
- @v4 Exception noted | __@v4b It stays__
- @v4c What you found | __@v4d=black August 25__
[right]
doc Management's response ;; Written by Polar Inc.
- @v5 Data deleted | __@v5b=black August 26__
[full]
text @v6 Fixing it now __@v6b doesn't change what you found__
```

Here's how that line reads. [q1] "Exception noted. [q2] For one of the 40 contracts sampled, the customer's data had not been deleted." [q3] It says how late it was, [q4] and that there wasn't a log. [v1] You weigh it against both criteria, and [ti1] it's still [v1b] one deviation, not two. [v2] And the two legal holds [v2b] aren't exceptions, because nothing went wrong. [v3] What if Polar deletes the data [ti2] the day after you ask? That's good, and [v4] the exception [v4b] stays, [v4c] because that's what you found on [v4d] the day that you looked. [v5] Polar can say that it's gone now, and [v5b] when, in its own response. [v6] But fixing it [v6b] doesn't change what you found.

## The copies in the back room (panda)

```screen
# Panda Industries makes __@ti1 a bigger promise__
[left 42]
image three-copies-two-media 1:1 w=500
[right]
list plain
- @p1 From __@p1b all our systems__
- @p1c Within __@p1d 90 days__
- @p1e __@p1f=yellow Backups included__
--- @li
# Deleted on day 90, and __@ti2=yellow a backup still had it__
svg h=375
<text x="0" y="78">Live system</text><bar x="250" y="30" width="886" height="72" class="gray" data-at="li" data-fx="grow" /><text x="0" y="218">Backups</text><bar x="250" y="170" width="886" height="72" class="gray" data-at="li" data-fx="grow" /><bar x="1146" y="170" width="336" height="72" class="green" data-at="bk" data-fx="grow" /><text data-at="bk!+0.4" data-fx="fade" x="1314" y="154" text-anchor="middle" font-weight="500" hl="bk+0.5">35 more days</text><path d="M250 290H1572" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path d="M250 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="250" y="350" text-anchor="start">Contract ends</text><g data-at="ld!" data-fx="fade"><path d="M1141 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="1141" y="350" text-anchor="middle" font-weight="500" hl="ld+0.3">Day 90</text></g><g data-at="e5!" data-fx="fade"><path d="M1488 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="1488" y="350" text-anchor="middle" font-weight="500" hl="e5+0.3">Day 125</text></g><path data-at="ld!" data-fx="fade" d="M1141 14V286" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" />
list plain
- @p2 Each backup is kept for __@p2b 35 days__
- @p2c You can't take one customer __@p2d=yellow out of a backup__
--- @p3
# Then it restores __@ti3 an old backup__
[left 42]
image restore-test 1:1 w=500
[right]
list plain
- @p3 __@p3a Day 100__: something goes wrong
- @p3b It restores a backup __@p3c from day 85__
- @p4 And Cub Bakery __@p4b=yellow comes back with it__
```

So how did Cub Bakery come back? [p1] Panda's promise is [ti1] a little bit bigger. "We'll delete your data from [p1b] all our systems [p1c] [p1d] within 90 days, [p1e] [p1f] backups included." [li] On day 90, the script runs, and it runs perfectly. The live system's clean. [p2] But Panda makes a backup every night, and it keeps each one for [p2b] 35 days. [p2c] You can't open up a backup and [p2d] take out one customer. So [ti2] the last backup with Cub Bakery in it [bk] sits there for another 35 days, [e5] until day 125. [ld] And the promise ran out on day 90. [p3] Then, [p3a] on day 100, something goes wrong, and [p3b] Panda has to restore [ti3] a backup [p3c] from day 85. [p4] That backup has everything in it, and so [p4b] Cub Bakery's back on the screen.

## Whose mistake was it? (design)

```screen
# A bad day, or __@ti1 bad design__?
text @uq Say that the script runs __@uqb perfectly on day 90, every time__
table Where | Is the data gone?
- @u0 The live system | @u0 __@u0b Yes__
- @u2 The backups | @u2 __@u2b=yellow No, never in time__
text @u3 So it is __@u3b* a design deficiency__
text @u4 Even if nobody __@u4b ever restores anything__
--- @fx
# How do you fix it? __@ti2 Count backwards__
svg h=375
<text x="0" y="78">Live system</text><bar x="250" y="30" width="540" height="72" class="gray" data-at="f1" data-fx="grow" /><text x="0" y="218">Backups</text><bar x="250" y="170" width="540" height="72" class="gray" data-at="f1" data-fx="grow" /><bar x="800" y="170" width="336" height="72" class="green" data-at="f2" data-fx="grow" /><text data-at="f2!+0.4" data-fx="fade" x="968" y="154" text-anchor="middle" font-weight="500" hl="f2+0.5">35 days</text><path d="M250 290H1572" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path d="M250 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="250" y="350" text-anchor="start">Contract ends</text><g data-at="f1b!" data-fx="fade"><path d="M794 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="794" y="350" text-anchor="middle" font-weight="500" hl="f1b+0.3">Day 55</text></g><g data-at="f3!" data-fx="fade"><path d="M1141 290V304" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="1141" y="350" text-anchor="middle" font-weight="500" hl="f3+0.3">Day 90: the promise</text></g><path data-at="f3!" data-fx="fade" d="M1141 14V286" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" />
list plain
- @f0 So the script has to run __@f0b* by day 55__
--- @kk
# Two more ways to __@ti3 keep the promise__
buckets h=230
- @k1 ![backup-ages-out] Keep backups for less time
  - @k1 So the last one runs out __@k1b before day 90__
- @k2 ![pen-change] Promise what you really do
  - @k2 Live system: __@k2b in 90 days__
  - @k2c Backups: __@k2d when they expire__
--- @k3
# Or lock the data, and __@ti4 destroy the key__
[left 42]
image keys 1:1 w=480
[right]
list plain
- @k3 Each customer has __@k3b its own encryption key__
- @k4 The customer leaves, and __@k4b you destroy that key__
- @k5 The copies are there, // and __@k5b nobody can read them__
- @k6 One key for everybody? __@k6b=yellow Then you can't__
```

So was that a bad day, or [ti1] bad design? Ask what you'd ask about any control. [uq] If the script ran perfectly [uqb] on day 90, every time, would it be enough? [u0] [u0b] The live system would be clean. [u2] But [u2b] it'd miss the backups every time. [u3] So this one's [u3b] bad design, [u4] even [u4b] if nobody ever restores anything. [pause 0.8] [fx] How do you fix it? [ti2] Count backwards. [f3] The promise is day 90. [f2] The last backup needs 35 days to run out. [f1] So the script has to run [f0] [f1b] [f0b] by day 55. [kk] That's one way, [k1] or you can keep the backups for a shorter time, [k1b] so the last one's gone by day 90. [k2] Another way is to [ti3] promise what you really do. Gone from the live system [k2b] in 90 days, [k2c] and from the backups [k2d] when they expire. [pause 0.8] [k3] And there's one more, and it's clever. You lock each customer's data with [k3b] its own encryption key. [k4] When the customer leaves, [ti4] [k4b] you destroy that key. [k5] The copies are still there, and [k5b] nobody can read them. [k6] But it only works if every customer has a key of their own. If they all share one, [k6b] you can't destroy it, because everybody else still needs it.

## Everywhere it went (copies)

```screen
# Make a list of __@ti1 everywhere the data goes__
[left 42]
image copies-everywhere 1:1 w=480
[right]
list plain
- @e1 __@e1b The live system__
- @e2 The copy that is __@e2b ready to take over__
- @e3 __@e3b The backups__
- @e4 Files that somebody __@e4b exported__
- @e5x Other companies that __@e5b were sent some__
--- @e6
# Ask each one __@ti2 two questions__
table Where it is | What deletes it? | By when?
- @e7 The live system | @e7 The script | @e7 __@e7b Day 90__
- @e8 The backups | @e8 __@e8b=yellow Nothing, until they expire__ | @e8 __@e8c=yellow Day 125__
text @e9 One blank, or one late date, is __@e9b* your finding__
```

So how do you test a promise that says "all our systems"? [ti1] You make a list of everywhere the data goes. [e1] There's [e1b] the live system. [e2] There may be a second copy, [e2b] ready to take over if the first one fails. [e3] There are [e3b] the backups. [e4] There are files that [e4b] somebody exported to a laptop or a shared folder. [e5x] And there are [e5b] other companies that Panda sent some of it to. [e6] For each one, you ask [ti2] two questions. What deletes it, and by when? [e7] The script cleans the live system [e7b] on day 90. [e8] For the backups, [e8b] nothing does, until they expire, [e8c] on day 125. [e9] If there's a blank in that table, or a date that's too late, [e9b] you've found your problem before anybody restores a thing.

## Four customers (recap)

```screen
# Four customers whose data __@ti1 was still there__
recap
- @r1 :scale: Two at Polar Inc. | @r1b A real legal hold: __@r1c* the control worked__
- @r2 :ticket-x: One at Polar Inc. | @r2b Skipped once: __@r2c* an operating deviation__
- @r3 :database-backup: Cub Bakery | @r3b Never reached the backups: __@r3c* a design deficiency__
text @r4 It looks the same every time, so __@r4b ask why it is there__
```

So that's four customers whose data [ti1] was still there, and three different answers. [r1] Two had [r1b] a legal hold, and you saw the notices, so [r1c] the control worked. [r2] One got [r2b] skipped, once, and that's [r2c] an operating deviation. [r3] And at Panda, the script was [r3b] never going to reach the backups, so that's [r3c] a design deficiency. [r4] It looks the same on the screen every time. You have to [r4b] ask why it's there.

## Where to go next (outro)

[links] So when somebody tells you that it's been deleted, ask where the copies are. [next] In the next video, you've done the testing, and now you have to write it down. We'll take one bad line from a report, and fix it word by word.
