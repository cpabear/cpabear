---
number: 4.6
title: Materiality 2: performance materiality, // and changing your mind
subtitle: A smaller number to test with, and what to do when the year changes
bear: biplane
voice: Brendon
spoken: shine
links: Materiality: the chapter, practice questions, and a simulation
---

## Small mistakes add up (hook)

```screen
# Auditors test with __@ti1 a smaller number__
[left 38]
image fish-scale 1:1 w=480
[right]
list plain
- @mz Materiality: how big a mistake has to be // __@mzb before it matters__
- @add But small mistakes __@addb=yellow add up__
- @pm So there is a second number, below it: // __@pmb* performance materiality__
- @ts The auditor __@tsb plans the testing__ with it
--- @net
# The gap is __@ti2 a cushion__
[left 50]
image net-wide 1:1 w=400
text @hol Big holes: __@slp=yellow the small fish get out__
[right]
image net-fine 1:1 w=400
text @fin Small holes: __@fin2* few get out__
--- @t1
# __@ti3 Tesco's auditor__ left a cushion, too
logo tesco
[left 34]
image supermarket 1:1 w=440
[right]
stack max=125 Materiality: __@t1b £125 million__
- @t2 green 81.25 __@t2b* About £81 million__ ;; __@t2c 65% of it__
- @t2 (hatch) 43.75 The cushion
small An audit under __@brb British rules__, not the AICPA's. // The £81 million is our arithmetic. // Tesco PLC, annual report 2026, auditor's report
--- @srv
# Why not __@srv2 more than 65%__?
logo tesco
[left 34]
image servers 1:1 w=440
[right]
list plain
- @wk Its IT systems __@wkb=yellow* had weaknesses__, // for part of the year
- @wk2 Weaker controls, __@wk3* bigger cushion__
```

[mz] Materiality is how big a mistake has to be [mzb] before it matters. But an auditor doesn't test with that number, because [add] small mistakes [addb] add up. [ti1] There's a smaller one, called [pm] [pmb] performance materiality, and [ts] that's what you [tsb] plan the testing with. [net] Think of a fishing net. If [hol] the holes are big, you catch the big fish, and [slp] the small ones swim out. [fin] Make the holes smaller, and [fin2] fewer of them get away. A few still do, so the gap between the two numbers is [ti2] a cushion for them. [t1] Take Tesco, a British supermarket chain. Its audit follows [brb] British rules, not the AICPA's, but they use the same two terms. [ti3] The auditor set materiality at [t1b] 125 million pounds. [t2] But it tested with [t2c] 65% of that, [t2b] about 81 million. [srv] Why not [srv2] more? [wk] The report says that Tesco's IT systems [wkb] had weaknesses for part of the year. [wk2] When controls are weaker, you want [wk3] a bigger cushion. [title] In this video, we'll see [cush] how small mistakes add up, [size] how big the cushion should be, and [two] what each number is for. We'll use one [sample] inside a test, and [list] decide which mistakes to write down. Then [rev enough] the year goes wrong, and we have to change our minds. We'll see [mns] a store chain where both numbers moved, and [page] we'll leave a record of it all.

## Three mistakes that nobody found (cush)

```screen
# Say we test __@ti1=yellow with the full $200,000__
[left 38]
image bakery 1:1 w=460
[right]
big Grizzly Inc.
list plain
- @bk It sells bread to __@gro grocery stores__
- @mat Materiality is __@matb* $200,000__: // 5% of income before taxes
- @loo A mistake of $80,000 __@loob=yellow can slip through__
--- @three
# Three of them do, and they __@ti2=yellow all raise profit__
table What went wrong | Too high by
- @a1 Bread that was __@a1b thrown out__, still in inventory | ((@a1c=black $80,000))
- @a2 A sale from __@a2b January__, booked in December | ((@a2c=black $80,000))
- @a3 A customer who __@a3b will never pay__ | ((@a3c=black $80,000))
- (total) @sum Nobody found any of it | ((@sumb $240,000))
--- @over
# Each one is small, and __@ti3 together they are material__
svg h=330
<g data-at="over" data-fx="sweep"><bar x="0" y="130" width="432" class="gray" /></g>
<g data-at="over+0.5" data-fx="sweep"><bar x="442" y="130" width="432" class="gray" /></g>
<g data-at="over+1" data-fx="sweep"><bar x="884" y="130" width="432" class="green" /></g>
<g data-at="over"><text class="ax" x="0" y="256">$80,000</text></g>
<g data-at="over+0.5"><text class="ax" x="442" y="256">$80,000</text></g>
<g data-at="over+1"><text class="ax" x="884" y="256">$80,000</text></g>
<g data-at="lim" data-fx="fade"><path d="M1097 78V232" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="lim"><text x="1097" y="44" text-anchor="middle" hl="limb">$200,000</text></g>
text @bad The statements are __@badb=yellow* materially misstated__, and we said they were fine
--- @pmn
# So we test with __@ti4 less__
stack max=200000 Materiality: $200,000
- @pmn green 140000 __@pmc* $140,000__ ;; Performance materiality
- @cu (hatch) 60000 __@cub* $60,000__ ;; The cushion
text @un For mistakes that __@unb nobody finds__, and ones that // we find and __@uc the company does not fix__
--- @lo
# A cushion makes that __@lo2 less likely__
doc Performance materiality ;; What it is for, in the AICPA's words
- @dl1 ...to reduce to __@dl1b=line an appropriately low level__
- @dl2 the probability that the aggregate of
- @dl2 __@dl2b=line uncorrected and undetected misstatements__
- @dl3 __@dl3b=line exceeds materiality__...
text @imp Unlikely, but __@impb=yellow not impossible__
```

Here's our client. [bk] Grizzly Inc. sells bread to [gro] grocery stores, [mat] and its materiality is [matb] $200,000. [loo] Say we test with [ti1] the full amount, so our tests are built to find a mistake that big. Then one of [loob] $80,000 can slip through. [three] Say that three of them do. [a1] Some bread was [a1b] thrown out, but it's [a1c] still in inventory. [a2] A sale from [a2b] January was [a2c] booked in December. [a3] And a customer [a3b] who'll never pay [a3c] is still on the books. [ti2] They all make profit look higher, and [sum] together, they're [sumb] $240,000. [over] [ti3] Each mistake was small. But [lim] materiality is [limb] $200,000. The total is over it, [bad] and we'd have [badb] signed a report that says everything is fine. [pmn] So we test with [ti4] less. For Grizzly, it's [pmc] $140,000. [cu] That leaves a cushion of [cub] $60,000. [un] It's there for mistakes that [unb] nobody finds, and for ones that we find, and [uc] the company doesn't fix. [lo] A smaller number means more testing, and that makes a bad surprise [lo2] less likely. [dl1] The standard says that it reduces, [dl1b] to an appropriately low level, [dl2] the chance that [dl2b] uncorrected and undetected mistakes [dl3] add up to [dl3b] more than materiality. [imp] So it's unlikely, but it's [impb] not impossible.

## How big should the cushion be? (size)

```screen
# Often, the auditor tests with __@ti1 50% to 75%__
stack max=200000 75% of $200,000
- @s1 green 150000 __@s1b $150,000__
- @s1 (hatch) 50000 __@s1c A small cushion__
stack max=200000 50% of $200,000
- @s2 green 100000 __@s2b $100,000__
- @s2 (hatch) 100000 __@s2c A big cushion__
--- @fac
# Expect more mistakes, __@ti2 test with less__
cards h=250
- @f1 ![marked-return] Last year's audit // found __@f1b* a lot of mistakes__
- @f2 ![careless] You expect // __@f2b* more this year__
- @f3 ![empty-page] You don't know // the company __@f3b* well yet__
--- @gr
# Grizzly Inc. gets __@ti3 70%__
table What we ask | Grizzly Inc.
- @g1 Did last year's audit find a lot? | @g1b __@g1c* Yes__
- @g2 Do we expect more this year? | @g2b No
- @g3 Is it our first year here? | @g3b No
eq @g4 $200,000 × 70% | @g5 = ((@g5b $140,000))
small @g6 The percentage is __@g6b* a judgment__. The standards do not give one.
```

Where does the second number come from? Often, it's between [ti1] 50 and 75% of materiality. [s1] At 75%, we'd test with [s1b] $150,000, [s1c] and the cushion is small. [s2] At 50%, we'd test with [s2b] $100,000, [s2c] and it's a big one. [fac] The more mistakes you [ti2] expect, the bigger the cushion. [f1] Go lower if last year's audit [f1b] found a lot of them, [f2] if you expect [f2b] more this year, [f3] or if you don't know the company [f3b] well yet, as in a first-year audit. [gr] Now for Grizzly. [g1] Last year's audit [g1b] did find [g1c] a lot of mistakes. [g2] We don't expect any more than that [g2b] this year, [g3] and it isn't [g3b] our first time there. So we won't use the full 75, [ti3] and we don't need 50. [g4] We take 70%, [g5] and that's [g5b] $140,000. [g6] It's [g6b] a judgment. The standards don't give a percentage.

## Two numbers, two jobs (two)

```screen
# One number to test, __@ti1 one to judge__
buckets h=200
- @j1 ![audit] __@j1b* Performance materiality__
  - @j1c $140,000
  - @j2 __@j2b During the audit__: how much to test
- @j3 ![scale] __@j3b* Materiality__
  - @j3c $200,000
  - @j4 __@j4b At the end__: do the mistakes // that are left matter?
--- @rp
# An item with its own number __@ti2 gets a cushion, too__
table Grizzly Inc. | Materiality | We test with 70%
- The statements as a whole | $200,000 | $140,000
- @rp1 __@rp1b Related party transactions__ | ((@rp2=black $20,000)) | @rp3 ((@rp3b $14,000))
--- @who
# A public company: __@ti3 another name__
table | The AICPA // Not a public company | The PCAOB // A public company
- @n1 To judge the total | Materiality | Materiality
- @n2 To plan the testing | @n2 __@n2b* Performance materiality__ | @n3 __@n3b* Tolerable misstatement__
text @n4 Tolerable misstatement is set __@n4b for an account or a disclosure__
```

So now there are two numbers, and it's easy to mix them up. [j1] [j1b] Performance materiality, [j1c] the $140,000, works [j2] [j2b] during the audit. It tells us how much to test. [j3] [j3b] Materiality, [j3c] the $200,000, comes back [j4] [j4b] at the end, when we look at every mistake that the company didn't fix, and ask if [ti1] together, they matter. [rp] One item can have a lower materiality of its own. At Grizzly, it's [rp1] [rp1b] related party transactions, like a deal with the boss's own company, [rp2] at $20,000. [rp3] That one [ti2] gets a cushion, too. 70% of it is [rp3b] $14,000. [who] And if the client is a public company, watch [ti3] the words. [n1] There's still materiality. [n2] But the PCAOB doesn't say [n2b] performance materiality. [n3] It says [n3b] tolerable misstatement, [n4] and it means a number [n4b] for one account, or one disclosure. It does the same job.

## Inside one test (sample)

```screen
# A sample has __@ti1 a limit of its own__
[left 38]
image ledger 1:1 w=440
[right]
big @tm __@tmb* Tolerable misstatement__ ;; The AICPA's term, for a sample
list plain
- @tm2 The most that we can accept // __@tm3 in what we are sampling__
- @tm4 The same as performance materiality, // __@tm5 or lower__
--- @let
# We write to some of __@let2 Grizzly Inc.'s customers__
[left 38]
image postbox 1:1 w=460
[right]
list numbers
- @let3 Ask some of them __@let3b what they owe__
- @let4 Add up __@let4b the mistakes__
- @let5 __@let5b* Project__ them onto all the customers
--- @pr
# What does __@ti2 the sample point to__?
stack max=160000 If it points to $30,000
- @p1 green 30000 __@p1b $30,000__ ;; __@p1c Well under__
- (mark) @lim 140000 $140,000
stack max=160000 If it points to $135,000
- @p2 gray 135000 __@p2b=yellow $135,000__ ;; __@p2c=yellow* Too close__
- (mark) @p2 140000 $140,000
text @more Close to the limit, or over it: __@moreb* we do more work__
```

The AICPA uses [tm] that name, too, [tmb] tolerable misstatement, but for [ti1] a sample. [tm2] It's the most that we can accept [tm3] in whatever we're sampling. [tm4] It can be the same as performance materiality, [tm5] or lower. [let] Here's one. We write to [let2] some of Grizzly's customers, [let3] and ask them [let3b] what they owe. [let4] We add up [let4b] the mistakes in that sample, [let5] and from that, we estimate the total for all the customers. That's called [let5b] projecting. [pr] [lim] Our limit is $140,000. [p1] If [ti2] the sample points to [p1b] $30,000, that's [p1c] well under. [p2] But what about [p2b] $135,000? It's under, but it's [p2c] too close. We only saw some of the customers, so the real total could be higher. [more] When it's close, or it's over, [moreb] we do more work before we accept that balance.

## Which mistakes go on the list (list)

```screen
# Some mistakes are __@ti1 too small to write down__
[left 38]
image car-in-big 1:1 w=460
[right]
big @ct __@ct2* Clearly trivial__
list plain
- @ct3 At Grizzly Inc., __@ct4 under $10,000__
- @ct5 So small that they would not matter, // __@ctb even added together__
--- @tbl
# Everything else goes on __@tbl2 the list__
table What we found at Grizzly Inc. | Amount | On the list?
- @c1 A postage bill | $4,000 | @c1 __@c1b=yellow No__
- @c3 Flour, counted twice | $30,000 | @c3 $30,000
- @c4 A repair, booked late | $45,000 | @c4 $45,000
- (total) @c5 The list | | ((@c5b $75,000))
text @thr $30,000 is immaterial by itself, and __@thr2* still on the list__
--- @imm
# Trivial is __@ti2 not the same as immaterial__
logo tesco
columns h=320 lines=2
- (legend) green Millions of pounds, for the year ended February 2026
- @v1 gray Materiality | ((@v1b=black 125))
- @v2 gray Performance materiality, // about | ((@v2b=black 81))
- @v3 green __@v3c Reported__ to the audit // committee, if over | ((@v3b 6.25))
text @pl Plenty of mistakes are immaterial, and __@pl2* still get reported__
small Tesco PLC, annual report 2026, auditor's report. The £81 million is our arithmetic.
```

As we work, we keep a list of the mistakes. But some of them are [ti1] too small to write down. [ct] The word for those is [ct2] clearly trivial. [ct5] They're so small that [ctb] even all together, nobody would care. [ct3] For Grizzly, we said [ct4] under $10,000. [tbl] So what goes on [tbl2] the list? [c1] We find a mistake of $4,000. [c1b] Leave it out. [c3] $30,000 goes on, all of it, not only the part over $10,000. [c4] And so does $45,000. [c5] So the list says [c5b] $75,000. [thr] That $30,000 is immaterial by itself, and it's [thr2] still on the list. [imm] So trivial is [ti2] not the same as immaterial. Look at Tesco again. [v1] Materiality is [v1b] 125 million pounds, [v2] and performance materiality is [v2b] about 81. [v3] But the auditor [v3c] tells the audit committee about every difference over [v3b] 6.25 million. That's only a twentieth of materiality. [pl] So plenty of mistakes are immaterial, [pl2] and still get reported.

## A customer leaves (rev)

```screen
# The plan was right, __@ti1=yellow in October__
timeline 8.6..14.6 pad=0
- year gray 8.6..12 Year 1
- @d3 year gray 12..14.6 Year 2
- @d1 9.4 w=300 __@d1b October__ ;; We expect income // of $4,000,000
- @d2 10.7 w=300 __@d2b=yellow November__ ;; The biggest // customer leaves
- @d3 13.4 w=300 __@d3b February__ ;; Actual income: // __@d4 $3,000,000__
text @ask Would we have picked another number // __@askb* if we had known this at the beginning__?
--- @new
# Then __@ti2 we revise it__
table Grizzly Inc. | October | February
- @e1 Income before taxes | $4,000,000 | $3,000,000
- @e2 Materiality, at 5% | $200,000 | @e3 ((@e3b $150,000))
- @e4 Performance materiality, at 70% | $140,000 | @e5 ((@e5b $105,000))
- @e6 The cushion | $60,000 | @e6 $45,000
--- @why
# What makes __@ti3 the number change__?
cards h=250
- @y1 ![trend] Income is // __@y1b* far from the plan__
- @y2 ![handshake] __@y2b* A related party__ // nobody told us about
- @y3 ![factory] The company __@y3b* buys // or sells__ a big business
--- @no
# What does __@no2=yellow not change materiality__?
[left 38]
image review-talk 1:1 w=480
[right]
list
- (x@o1) @o1 The client __@o1b=yellow asks for a higher number__
- (x@o2) @o2 A control __@o2b=yellow failed__
- (x@o3) @o3 A small mistake is __@o3b=yellow already fixed__
text @care The readers still care about __@care2* the same amounts__
```

Now, the year goes wrong. [d1] We set all of this in [d1b] October, when we expected income of $4 million. [d2] In [d2b] November, Grizzly's biggest customer leaves. [d3] And in [d3b] February, the real number comes in, and it's [d4] $3 million. [ti1] So ask one question. [ask] Would we have picked a different number [askb] if we'd known this at the beginning? Yes, we would. [new] [ti2] So we revise it. [e1] Take 5% of the new income, [e2] and materiality goes from $200,000 [e3] to [e3b] $150,000. [e4] Performance materiality is 70% of that, [e5] [e5b] $105,000. [e6] And the cushion shrinks to $45,000. [why] So the number [ti3] can change when [y1] income is [y1b] far from the plan. [y2] It can change when you find [y2b] a related party that nobody told you about, [y3] or when the company [y3b] buys or sells a big business. [no] Some things [no2] don't change materiality. [o1] The client [o1b] asks for a higher number. [o2] A control [o2b] failed. That changes your tests, but not this number. [o3] Or you found a small mistake, and it's [o3b] already fixed. [care] After all three, the readers still care about [care2] the same amounts.

## Is the work still enough? (enough)

```screen
# Lower materiality means __@ti1 more work__
stack max=160000 How we tested what customers owe
- @k1 gray 140000 With __@k1b=yellow $140,000__ ;; @k3 __@k3b=yellow* Not enough now: add to it__
- (mark) @k2 105000 $105,000
stack max=160000 How we tested inventory
- @k4 green 90000 With __@k4b $90,000__ ;; @k5 __@k5b* Still enough__
- (mark) @k2 105000 $105,000
--- @bk
# __@bk2=yellow Don't get this backwards__
[left 38]
image net-fine 1:1 w=480
[right]
big @bk3 Materiality goes __@bk3b* down__ ;; Smaller holes in the net
big @bk4 The work __@bk4b* goes up__ ;; More to look at
--- @fix
# __@ti2 Three ways__ to close the gap
cards h=250
- @x1 ![magnifier] __@x1b* Nature__ ;; Use a stronger kind of test
- @x2 ![calendar] __@x2b* Timing__ ;; Test closer // to year-end
- @x3 ![receipts] __@x3b* Extent__ ;; Test more items
```

A lower number means [ti1] more testing. But some of our work is already done, so what happens to it? We keep it, and we ask if it's still enough. [k1] We tested what customers owe with [k1b] $140,000. [k2] Now it's $105,000. [k3] So that test [k3b] isn't enough anymore, and we add to it. [k4] We tested inventory more closely, with [k4b] $90,000. [k5] That's under $105,000, so it's [k5b] still enough. [bk] [bk2] Don't get this backwards on the exam. [bk3] When materiality goes [bk3b] down, the holes in the net get smaller. So there's more to look at, [bk4] and the work [bk4b] goes up. [fix] There are [ti2] three things that you can change. [x1] [x1b] The nature: use a stronger kind of test, like checking that the customers really paid. [x2] [x2b] The timing: test closer to the end of the year. [x3] And [x3b] the extent: test more items.

## M&S: both numbers moved (mns)

```screen
# M&S, after __@ti1 a cyber incident__
logo marks-and-spencer
[left 38]
image bookkeeper 1:1 w=440
[right]
list plain
- @m0 A British chain: __@m0b clothes and food__
- @m1 In 2025, someone __@m1b=yellow broke into // its network__
- @m2 For months, people did work // __@m2b by hand__
- @m3 And __@m3b its profit fell__
--- @tab
# Two numbers, __@ti2 two different reasons__
logo marks-and-spencer
table | Fiscal 2025 | Fiscal 2026 | Why
- @q1 Materiality | £37.0 million | @q1 ((@q1b £33.5 million)) | @q2 __@q2b* Lower profit__
- @q3 Performance // materiality | 65% of it | @q3 ((@q3b 55% of it)) | @q4 __@q4b* Mistakes are // more likely__
text Materiality follows __@fol1* the benchmark__. // Performance materiality follows __@fol2* the risk__.
small Two audits under British rules. Marks and Spencer Group plc, // annual report 2026, auditor's report, pages 106 and 107
```

Here's a real one, where both numbers moved. [m0] {M&S|M and S} is a British chain that sells [m0b] clothes and food, and its audit follows British rules, too. [m1] In 2025, [ti1] somebody [m1b] broke into its network. [m2] For months, people did [m2b] by hand what the computers used to do, [m3] and [m3b] profit fell. [tab] This isn't a change in the middle of an audit. It's two audits, a year apart. [q1] Materiality went from 37 million pounds to [q1b] 33.5, [q2] because [q2b] profit was lower. [q3] And performance materiality went from 65% of that, to [q3b] 55. [q4] More work was done by hand, [q4b] so mistakes were more likely. So there are [ti2] two reasons. The first number follows [fol1] the benchmark, and the second one follows [fol2] the risk.

## Leave a record of both (page)

```screen
# The file keeps __@ti1 the old numbers, too__
doc Workpaper: materiality, revised ;; Grizzly Inc., Year 1, under __@au AICPA standards__
- @w1 In October: materiality $200,000 | We test with __@w1b $140,000__
- @w2 In February: materiality $150,000 | We test with __@w2b $105,000__
- @w3 Why we changed it | __@w3b* Lost its biggest customer__
- @w4 Why 70% | __@w4b Many mistakes in last year's audit__
- @w5 Related party transactions | $20,000
- @w6 Clearly trivial | Under __@w6b $7,500__, was $10,000
--- @w7
# Management __@w7b=yellow does not approve__ the numbers
[left 38]
image covered-eyes 1:1 w=480
[right]
big @hid What if they knew // that we test with __@hid2 $105,000__?
text @hid3 What size of mistake // would they __@hid4=yellow* hide__?
--- @pub
# When we give an opinion __@ti2 on controls__, too
[left 38]
image shield 1:1 w=420
[right]
big @u1 __@u1b* A material weakness__
text @u2 A weakness in controls that could // reasonably __@u2b let a material mistake through__
text @u3 It is the __@u3b same materiality__ // as for the financial statements
```

Last, we write it down. [au] AICPA auditing standards ask for each number, and the reasons behind it. [w1] So the page has October, with [w1b] $140,000, [w2] and it has February, with [w2b] $105,000. [ti1] You don't erase the old numbers. [w3] It says why we changed them: [w3b] Grizzly lost its biggest customer. [w4] It says [w4b] why we chose 70%. [w5] It has the number for related parties, [w6] and the clearly trivial amount, which is [w6b] lower now, too. [w7] Grizzly's management [w7b] doesn't approve any of this. [hid] If they knew that we test with [hid2] $105,000, [hid3] what size of mistake would they [hid4] hide? [pub] At a larger public company, we also give an opinion [ti2] on the controls. [u1] So is a weakness in them [u1b] a material weakness? [u2] It is if it could reasonably [u2b] let a material mistake through. [u3] And that's the [u3b] same number.

## The whole thing on one screen (recap)

```screen
# From one number to a record
recap
- @r1 :fish: The cushion | Test with less, because __@z1* small mistakes add up__
- @r2 :percent: How much less | Often 50% to 75%, and __@z2* lower if you expect more mistakes__
- @r3 :scale: At the end | Compare the total with __@z3* materiality itself__
- @r4 :list-checks: The list | Everything that is __@z4* more than clearly trivial__
- @r5 :refresh-cw: A new fact | Would it have __@z5* changed the number__ at the beginning?
- @r6 :shovel: A lower number | __@z6* More work__, and a record of both
```

So here's the pair. [r1] You test with a smaller number, because [z1] small mistakes add up. [r2] It's often 50 to 75% of materiality, and [z2] lower when you expect more of them. [r3] At the end, you compare what's left with [z3] materiality itself. [r4] The list has everything that's [z4] more than clearly trivial. [r5] When you learn something new, ask if it would have [z5] changed the number at the beginning. [r6] And when the number goes down, there's [z6] more work, and the file keeps both.

## Where to go next (outro)

[links] Grizzly's $200,000 lasted until February, and that's normal. [next] In the next video, we'll take one account at one client, and write its audit plan, line by line.
