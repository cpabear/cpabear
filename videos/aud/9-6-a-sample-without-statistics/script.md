---
number: 9.6
title: A sample without statistics
subtitle: One nonstatistical sample, from the size to the decision
bear: pie
voice: Wren
spoken: shine
links: Sampling for Substantive Tests: the chapter, practice questions, and simulations
---

## No statistics, and still a sample (hook)

```screen
# You can sample __@ti0 without statistics__
[left 42]
image own-judgment 1:1 w=520
[right]
big @n1 __@n1b Nonstatistical sampling__
list plain
- @n2 You still __@n22 pick items__, and say // what they mean for the whole account
- @n3 Your __@n32* judgment__ says how sure you are, // not a formula
--- @pc
# But it has to be __@ti1 a real sample__
[left 42]
image fertilizer-top 1:1 w=520
[right]
big China Green Agriculture ;; It sells fertilizer
list plain
- @p1 In 2025, the PCAOB __@p12 fined its auditor__, // a small firm in Texas
- @p2 Sales at one unit were __@p22=yellow a fraud risk__
- @p3 The firm tested __@p32 the 35 largest sales__
small PCAOB: Public Company Accounting Oversight Board
--- @sh
# Most of the sales __@ti2=yellow never had a chance__
[left 40]
columns h=400 $
- @s1 green Tested | ((@s12 6.5))
- @s2 All of them | ((@s22=black 59.4))
[right]
big Sales at one unit, in millions
text @q1 "the selection // __@q2=line did not constitute audit sampling__"
text @set The firm settled, and __@set2=yellow did not admit__ // or deny anything
small PCAOB Release No. 105-2025-002, January 14, 2025. Sales are for fiscal 2021.
```

You can take [ti0] a sample without any statistics. [n1] It's called [n1b] nonstatistical sampling. [n2] You still [n22] pick items, and you still say what they mean for the whole account. [n3] But your [n32] judgment says how sure you are, and not a formula. [pc] It does have to be [ti1] a real sample, though. [p1] In 2025, the PCAOB, which oversees the auditors of public companies, [p12] fined a small audit firm in Texas. [p2] The firm audited a company that sells fertilizer, and at one unit, sales were [p22] a fraud risk. [p3] And the firm tested [p32] the 35 largest sales. [sh] [s1] That was [s12] $6.5 million, [s2] out of [s22] $59.4 million, and it didn't test the rest in detail. [q1] The PCAOB said that this [q2] wasn't audit sampling, because the other sales [ti2] never had a chance to be picked. [set] The order lists other failures, too, and the firm settled [set2] without admitting or denying them. [title] In this video, we'll do one right, from start to finish: [big] the big balances, [size] how many to test, and [pick] which ones. Then we'll see [rate bal] what the mistakes mean for the rest, and [judge] when it's too much. And last, [buses] a real one, about school buses.

## Test the big ones in full (big)

```screen
# Customers owe Kodiak Corp. __@ti1 $1,600,000__
[left 42]
image canoe-shop 1:1 w=520
[right]
big Kodiak Corp. ;; A private company that makes canoes
list plain
- @k2 It has __@k22 665 customers__ who owe it money
- @k3 We are its auditors, and we ask: // __@k32* is this what you owe__?
--- @tm
# One of these could be __@ti2=yellow too wrong by itself__
svg h=430
<text x="0" y="34" class="ax">What each customer owes Kodiak Corp.</text>
<bar x="0" y="70" width="1050" height="36" class="gray" data-at="five" /><bar x="0" y="124" width="850" height="36" class="gray" data-at="five+0.15" /><bar x="0" y="178" width="750" height="36" class="gray" data-at="five+0.3" /><bar x="0" y="232" width="700" height="36" class="gray" data-at="five+0.45" /><bar x="0" y="286" width="650" height="36" class="gray" data-at="five+0.6" />
<text x="1120" y="100" data-at="five" ring="fv2">5 store chains</text>
<bar x="0" y="352" width="100" height="36" class="green" data-at="five+0.8" /><text x="130" y="382">One canoe shop</text>
<path d="M600 52V412" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" data-at="tm" /><text x="624" y="406" ring="tm2" data-at="tm">$60,000<tspan dx="20" class="ax">Tolerable misstatement</tspan></text>
--- @out
# Take the five out, and __@ti3 sample the rest__
stack max=1600000 Kodiak Corp.: $1,600,000
- @o1 400000 $400,000 ;; Test all 5
- @o2 green 1200000 ((@o22 $1,200,000)) ;; Sample the other 660
text @asf A mistake in the five counts __@asf2* as found__
--- @oth
# Big is __@ti4=yellow not the only reason__
cards h=250
- @oa ![handshake] __@oa2 A related party__ ;; Test it in full
- @ob ![aging-piles] __@ob2 A balance that is very late__ ;; Test it in full
text @oc Take out anything that you think __@oc2* is high risk__, // and then sample the rest
```

Take Kodiak Corp., a private company that makes canoes. Its customers owe it [ti1] $1,600,000. [k2] There are [k22] 665 of them. [k3] We're the auditors, so we write to them, and ask if [k32] that's what they owe. [tm] First, how much can be wrong before it matters? Say that it's [tm2] $60,000. That's our tolerable misstatement. [five] Now look at [fv2] these five store chains. Each one owes more than that, so a mistake in just one of them [ti2] could be too much. We won't leave that to a sample. We'll test all five. [out] [o1] That takes $400,000 out, [o2] and [o22] $1,200,000 is left. [ti3] That's the part that we'll sample. [asf] And if we find a mistake in the five big ones, it counts [asf2] as found, because it doesn't stand for anyone else. [oth] Being big is [ti4] not the only reason to test something in full. [oa] Maybe one customer is owned by the boss's sister, so it's [oa2] a related party. [ob] Maybe one balance is [ob2] very late. [oc] Whatever you think is [oc2] high risk, you can take it out and test it, and then sample the rest.

## How many from the rest? (size)

```screen
# Divide, and then __@ti1 multiply for the risk__
[left 36]
image calculator-tape 1:1 w=460
[right]
eq @d1 $1,200,000 | @d2 ÷ $60,000 | @d3 = 20
eq @e2 20 | @e2 × 3.0 | @e3 = [g:**60 balances**]
text @af The 3.0 is __@af2 the assurance factor__
small The formula is in the AICPA's audit sampling guide
--- @two
# The factor comes from __@ti2 two risks__
cards h=170
- @w1 :triangle-alert: __@w12 The balance is wrong__ ;; By a material amount
- @w2 :search-x: __@w22 Our other tests miss it__ ;; They would not find it
table Both risks are | Factor | Kodiak Corp.'s sample
- @t1 Low | 1.0 | 20
- @t2 At the maximum | 3.0 | ((@t22 60))
--- @cmp
# Without statistics, it is __@ti3=yellow not smaller__
[left 40]
image scale 1:1 w=480
[right]
columns h=420
- @c1 A statistical sample | 60
- @c2 green Our sample | ((@c22 60))
text @ev As much evidence __@ev2* either way__
```

So how many do we need? [d1] Take the $1,200,000, [d2] and divide it by the $60,000 that we can tolerate. [d3] That's 20. [e2] Then [ti1] multiply for the risk. [af] This number is called [af2] the assurance factor. [e3] Here it's 3, so we need 60 balances. [two] The factor comes from [ti2] two risks. [w1] The first is that [w12] the balance is wrong by a material amount. [w2] The second is that [w22] our other tests would miss it. [t1] If both of them are low, the factor is 1, and we'd test 20. [t2] If both are as high as they can be, it's 3, and that's [t22] our 60. [cmp] And look, it's [ti3] not a smaller sample. [c1] With statistics, we'd need about 60 here. [c2] Without them, we need [c22] about 60, too. [ev] You need as much evidence [ev2] either way. The formula is only a guide, so you can still test a few more.

## Which 60? (pick)

```screen
# Sort them into __@ti1 two groups__
buckets h=230
- @g1 ![gear-shop] 60 canoe shops
  - @g12 $5,000 to $60,000 each
  - @g13 __@g14 $600,000__ together
- @g2 ![one-canoe] 600 small customers
  - @g22 Less than $5,000 each
  - @g23 __@g24 $600,000__ together
--- @each
# Half of the money, so __@ti2 half of the sample__
svg h=400
<text x="0" y="40" ring="h1" data-at="each">30 of the 60 shops</text><text x="860" y="40" ring="h2" data-at="each">30 of the 600 small customers</text>
<many name="store" count="60" across="10" x="0" y="82" size="40" step="52" green="1 3 4 6 9 10 12 15 16 18 20 21 23 26 27 29 30 32 35 36 38 41 43 44 47 49 52 54 57 60" data-at="h1" />
<many name="circle" count="600" across="40" x="860" y="82" size="12" step="17" green="8 31 47 66 89 104 127 142 163 188 201 226 239 262 281 297 318 335 356 377 391 414 433 452 470 493 511 536 558 587" data-at="h2" />
text @hf We test __@hf1* 1 shop in 2__, and __@hf2* 1 small customer in 20__
--- @how
# Pick them __@ti3 without favorites__
[left 42]
image pick-cards 1:1 w=520
[right]
big @hap __@hap2 Haphazard__, or at random
list
- (x@x1) @x1 Skip the ones that are __@x12=yellow hard to reach__
- (x@x2) @x2 Always take the __@x22=yellow first name on a page__
- (v@x3) @x3 Give every balance __@x32* a chance__
```

Before we pick, let's sort these 660 into [ti1] two groups. Inside a group, the balances are more alike, so each one tells you more about the others. [g1] 60 canoe shops owe [g12] between $5,000 and $60,000 each. [g13] That's [g14] $600,000 together. [g2] And 600 small customers owe [g22] less than $5,000 each. [g23] That's [g24] $600,000, too. [each] So each group has half of the money, and we give each one [ti2] half of the sample. [h1] We'll test 30 shops, [h2] and 30 small customers. [hf] So we test [hf1] one shop out of every two, but only [hf2] one small customer out of every 20, because each of them owes so little. [how] Now, which 30? [hap] You can pick at random, or [hap2] haphazardly. Haphazard means that you don't have a system, but you do pick [ti3] without favorites. [x1] You don't skip a customer because it's [x12] hard to reach. [x2] You don't always take [x22] the first name on a page. [x3] Every balance needs [x32] a chance, because these 60 speak for all 660.

## Project the percentage (rate)

```screen
# The shops are __@ti1 1% too high__
[left 36]
image notes-check 1:1 w=460
[right]
text @sho 30 canoe shops, $300,000 on the books
eq @a2 $3,000 | @a2+0.8 ÷ $300,000 | @a3 = __@a32 1%__
text @a4 All 60 of them
eq @a4 1% | @a4+0.8 × $600,000 | @a5 = [g:**$6,000**]
--- @sma
# The small ones are __@ti2 2% too high__
[left 36]
image one-canoe 1:1 w=460
[right]
text @sma 30 small customers, $24,000 on the books
eq @b2 $480 | @b2+0.8 ÷ $24,000 | @b3 = __@b32 2%__
text @b4 All 600 of them
eq @b4 2% | @b4+0.8 × $600,000 | @b5 = [g:**$12,000**]
text @st Each dollar that we tested __@st2* stands for 25__
--- @add
# Now __@ti3 add up__ the whole account
bridge h=430 $
- @c1 (start) 5 chains, // as found | 3,000
- @c2 60 shops | +6,000
- @c3 600 small // customers | +12,000
- @c4 (total) Kodiak Corp. // in all | ((@c42 21,000))
--- @trap
# One rate for everything is __@ti4=yellow too low__
table Kodiak Corp.'s projected misstatement |
- @w1 One rate for the whole balance | ((@w12=black $14,320))
- @w2 Group by group | ((@w22 $21,000))
text @w3 The big ones __@w32=yellow* hide the small ones__
```

The answers come back. [sho] Start with the 30 shops. They owe $300,000, on the books. [a2] It should be $3,000 less, [a3] so the shops are [a32] [ti1] 1% too high. [a4] Now project that. 1% of the $600,000 that all 60 shops owe [a5] is $6,000. [sma] The 30 small customers owe only $24,000, [b2] and it's $480 too high. [b3] That's [b32] [ti2] 2%. [b4] And 2% of $600,000 [b5] is $12,000. [st] In this group, a small mistake means a lot, because every dollar that we tested [st2] stands for 25. [add] So let's [ti3] add it all up. [c1] In the five store chains, we found $3,000, and it counts as found. [c2] The shops add 6,000, [c3] and the small customers add 12,000. [c4] It's [c42] $21,000. [trap] And here's a trap. Don't use one rate for everything. [w1] It would only give you [w12] $14,320. [w2] We have [w22] $21,000, [ti4] so that's too low. [w3] We tested so many dollars in the big balances that they [w32] hide what's wrong in the small ones.

## Or project the dollars (bal)

```screen
# Or take __@ti1 the average mistake__
table Kodiak Corp. | Average mistake | Balances | Projected
- @j1 60 shops | $3,000 ÷ 30 = __@j12 $100__ | @j2 × 60 | @j2+0.6 ((@j22 $6,000))
- @j3 600 small ones | $480 ÷ 30 = __@j32 $16__ | @j4 × 600 | @j4+0.6 ((@j42 9,600))
text @ne $9,600 is __@ti2=yellow less than the $12,000__ from the percentage
--- @why
# Our small ones were __@ti3 smaller than most__
[left 58]
columns h=430 $
- @u1 The 30 we tested, // on average | ((@u12 800))
- @u2 All 600, // on average | ((@u22=black 1,000))
[right]
list plain
- @rat The percentage // __@rat2* allows for that__
- @rat3 The average mistake // __@rat4=yellow* does not__
```

There's a second way to project. You take [ti1] the average mistake, and multiply it by the number of balances. [j1] In the shops, $3,000 over 30 balances is [j12] $100 each. [j2] Times 60, it's [j22] $6,000 again. [j3] In the small ones, $480 over 30 is [j32] $16 each, [j4] and times 600, that's [j42] $9,600. [ne] It's [ti2] less than the $12,000 that we had before. [why] Why? [u1] The small balances that we picked were [u12] $800 on average, [u2] and the average for all 600 is [u22] $1,000. [ti3] So ours were a bit smaller than most. [rat] The percentage [rat2] allows for that, [rat3] and the average mistake [rat4] doesn't. So when larger balances have larger mistakes, use the percentage.

## Is $21,000 too much? (judge)

```screen
# It is __@ti1 far below__ what we can tolerate
timeline 0..60 pad=60
- 0 $0
- @v1 21 w=300 ((@v12 $21,000)) ;; Projected
- @v2 60 w=330 __@v22 $60,000__ ;; Tolerable misstatement
text @ok The sample __@ok2* supports Kodiak Corp.'s balance__
--- @lst
# It still goes __@ti6 on the list__
[left 42]
image strike-line 1:1 w=500
[right]
doc Uncorrected misstatements ;; Kodiak Corp.
- @lst2 Receivables, projected | ((@lst3 $21,000))
- ... |
text @lst4 Not only __@lst5=yellow the $6,480 that we found__
--- @no
# One letter __@ti2=yellow never comes back__
[left 42]
image no-answer 1:1 w=520
[right]
list plain
- @l1 A small customer in the sample // owes Kodiak Corp. __@l12 $1,200__
- @l2 No payment, and __@l22=yellow no shipping record__
- @l3 So it counts as __@l32* a misstatement__
--- @cal
# So $1,200 adds __@ti3 $30,000__
[left 36]
image calculator-tape 1:1 w=460
[right]
eq @m1 $480 | @m1+0.7 + $1,200 | @m12 = $1,680
eq @m2 $1,680 | @m2+0.4 ÷ $24,000 | @m22 = __@m23 7%__
eq @m3 7% | @m3+0.4 × $600,000 | @m32 = [g:**$42,000**]
--- @cls
# $51,000 is __@ti4=yellow too close__
timeline 0..60 pad=60
- 0 $0
- 21 w=300 $21,000 ;; Before
- @y1 51 ^ w=300 ((@y12 $51,000)) ;; With the $1,200
- 60 w=330 $60,000 ;; Tolerable misstatement
list plain
- @z1 Ask the company to __@z12* look into its small balances__
- @z2 Or __@z22* test more__ of them
--- @cmp
# Check it against __@ti5 two numbers__
cards h=210
- @e1 ![scale] __@e12 What you can tolerate__ ;; Is it far below $60,000?
- @e2 ![checklist] __@e22 What you expected__ ;; Is it no higher?
text @e3 If it is more than you expected, // the sample __@e32=yellow* may not be enough__
--- @rk
# Many mistakes can mean __@ti7=yellow more risk__
[left 42]
image search 1:1 w=460
[right]
list plain
- @rk1 You thought that the risk was low
- @rk2 Then the sample is __@rk22=yellow full of mistakes__
- @rk3 So go back to __@rk32* the risk__, // and to the other tests that rely on it
```

So, is that too much? We don't have a formula for the risk, so we use our judgment. [v2] We can tolerate [v22] $60,000, [v1] and we have [v12] $21,000. [ti1] That's far below, so if we expected about that much, [ok] the sample [ok2] supports the balance. [lst] It still counts, though. We keep [ti6] a list of the misstatements that the company doesn't correct. [lst2] If Kodiak corrects nothing, we list the projected amount, [lst3] all $21,000, [lst4] and not only [lst5] the $6,480 that we found. [no] But now change one thing. Say that [ti2] one letter never comes back. [l1] It's a small customer, and it owes [l12] $1,200. [l2] We look for a payment, and for [l22] a shipping record, and there's nothing. [l3] Then we have to count it as [l32] a misstatement. [cal] [m1] So now that group has $480, plus $1,200, [m12] and that's $1,680. [m2] Divide that by what we tested, [m22] and it's [m23] 7%. [m3] And 7% of $600,000 [m32] is $42,000. [ti3] One small balance added $30,000. [cls] So the total goes up to [y1] [y12] $51,000. It's still below $60,000, but it's [ti4] too close. With another sample, it could be over. [z1] So we ask the company to [z12] look into its small balances, [z2] or we [z22] test more of them. [cmp] So there are always [ti5] two numbers to check. [e1] One is [e12] what you can tolerate. [e2] The other is [e22] what you expected when you planned the sample. [e3] If you find more than that, your sample [e32] may not be enough, even below the $60,000. [rk] And [ti7] many mistakes can tell you something else. [rk1] Say you thought that the risk was low, [rk2] and then your sample is [rk22] full of mistakes. [rk3] Then go back and look at [rk32] the risk again, and at the other tests that you planned around it.

## A real one: school buses (buses)

```screen
# Schools billed Medicaid __@ti1 for driving students__
[left 42]
image school-bus-check 1:1 w=520
[right]
big New Hampshire's schools
list plain
- @b1 In 2012, federal auditors // reported on __@b12 about 228,000 bills__
- @b2 They tested __@b22* 115 of them__
- @b3 It was a statistical sample, // but __@b32 the adding up is the same__
--- @grp
# All 15 of the biggest, and __@ti2 100 of the rest__
table New Hampshire's bills | Tested | Errors found | For the whole group
- @r1 $15,000 or more | 15 of 15 | ((@r12 $266,841)) | @t1 $266,841
- @r2 One day of driving | 60 of 207,009 | ((@r22 1,458)) | @t2 ((@t22 5,030,319))
- @r3 Several days | 40 of 20,529 | ((@r32 4,028)) | @t3 ((@t32 2,067,270))
small Department of Health and Human Services, Office of Inspector General, A-01-11-00008, October 2012. We worked out each group's amount.
--- @tot
# The small ones __@ti3 are most of the answer__
bridge h=430 $
- @t4 (start) 15 biggest, // as found | 0.3
- @t4+0.4 One day // of driving | +5.0
- @t4+0.8 Several days | +2.1
- (total) @t5 New Hampshire, // in millions | ((@t52 7.4))
text @dis Most errors came from the state's __@dis2 misreading of the rules__, and it disputed some of them
```

Here's a real one. In New Hampshire, schools billed Medicaid [ti1] for driving students in special education. [b1] In 2012, federal auditors reported on [b12] about 228,000 of those bills. [b2] They tested [b22] 115. [b3] It was a statistical sample, so they could measure the risk, too. But [b32] the adding up is the same as ours. [grp] [r1] They tested all 15 of the biggest bills, and [r12] $267,000 was wrong. [r2] Then they took [ti2] 100 of the rest, from two groups. In the bills for one day of driving, they found [r22] $1,458, [r3] and in the bills for several days, [r32] $4,028. So project each group by itself. [t1] The big ones count as found. [t2] The one-day bills come to [t22] about $5 million, [t3] and the others to [t32] about $2 million. [tot] [t4] Put it together, [t5] and it's [t52] about $7.4 million. So nearly all of the dollars that they found were in the big bills, and still, [ti3] the small ones are most of the answer. [dis] Most of the errors came from the state [dis2] misreading the rules, and it disputed some of them.

## The whole thing on one screen (recap)

```screen
# A sample without statistics, __@ti1 start to finish__
recap
- @r1 :target: The big ones | __@z1* Test them all__
- @r2 :calculator: The size | The rest ÷ tolerable, __@z2* × the assurance factor__
- @r3 :layers: The picks | Sort them, and give each one __@z3* a chance__
- @r4 :percent: The mistakes | Project them __@z4* group by group__
- @r5 :plus: The total | Add the big ones __@z5* as found__
- @r6 :scale: The decision | Far below tolerable, and __@z6* not over what you expected__
```

So that's a sample without statistics, [ti1] from start to finish. [r1] Take the big ones out, and [z1] test them all. [r2] For the size, divide the rest by tolerable misstatement, and [z2] multiply by the assurance factor. [r3] Sort them into groups, and give every balance [z3] a chance. [r4] Project the mistakes [z4] group by group, [r5] and add the ones in the big balances [z5] as found. [r6] Then see if the total is far below what you can tolerate, and [z6] not over what you expected.

## Where to go next (outro)

[links] So you don't need statistics to take a sample, but you do need a reason for every step. [next] In the next video, we'll take everything that makes a sample bigger or smaller, and put it side by side.
