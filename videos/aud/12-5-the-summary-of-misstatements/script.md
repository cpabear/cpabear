---
number: 12.5
title: Add up the errors: // the summary of misstatements
subtitle: Three small errors, a limit that moves, and the opinion
bear: pie
voice: Boyd
spoken: shine
links: Misstatements and Internal Control Deficiencies: the chapter, practice questions, and simulations
---

## Small errors can change the opinion (hook)

```screen
# The errors that __@ti1 nobody fixed__
[left 38]
image audit 1:1 w=500
[right]
big @sum The __@sum+0.6* summary of // uncorrected misstatements__
list plain
- @lst The errors that we found, // and the company __@lsn has not fixed__
- @dec It helps decide __@op* our opinion__
--- @peb
# Together, they can __@ti2 outweigh a big one__
[left 38]
image pebbles 1:1 w=500
[right]
list plain
- @peb Each one may __@pb1 look small__
- @pb2 But they __@pb2* add up__
- @pb3 And one small error can matter // because of __@pb4* what it does__
--- @fm
# Fannie Mae left out __@ti3 part of an expense__
logo fannie-mae
[left 34]
image house 1:1 w=440
[right]
stack max=439 In 1998, its systems asked for __@f4 $439 million__
- @f240 gray 240 $240 million ;; Recorded
- @f199 green 199 __@f1 $199 million__ ;; Left out
text @pct Left out: __@p43 4.3%__ of its earnings before taxes
small @fm SEC, complaint against Fannie Mae, May 23, 2006
--- @eps
# And look at __@ti4 what that did__
logo fannie-mae
svg h=400
<text x="0" y="34" font-weight="500">Earnings per share, 1998</text>
<g data-at="eps"><path d="M0 264H1480" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="low"><path d="M412 250V278" stroke="var(--text)" stroke-width="3" /><text x="412" y="330" text-anchor="middle">$3.13</text><text class="ax" x="412" y="380" text-anchor="middle" hl="non=yellow*">Any bonus</text></g>
<g data-at="top"><path d="M1236 250V278" stroke="var(--text)" stroke-width="3" /><text x="1236" y="330" text-anchor="middle">$3.23</text><text class="ax" x="1236" y="380" text-anchor="middle" hl="tp2">The top bonus</text></g>
<g data-at="rep"><circle cx="1243" cy="264" r="13" fill="var(--green)" /><text x="1243" y="162" text-anchor="middle" ring="r32">$3.2309</text><text class="ax" x="1243" y="222" text-anchor="middle">Reported</text></g>
<g data-at="full"><circle cx="165" cy="264" r="13" fill="var(--text)" /><text x="165" y="162" text-anchor="middle" ring="f31=black">$3.10</text><text class="ax" x="0" y="222">With the whole expense, the SEC said</text></g>
small @set Fannie Mae settled in 2006, and did not admit or deny it
```

At the end of an audit, there are usually some errors that [ti1] nobody fixed. They go on a list, called [sum] the summary of uncorrected misstatements. [lst] It has the errors that we found, and that the company [lsn] hasn't corrected. [dec] And it helps decide [op] our opinion. [peb] Each one [pb1] may look small. [pb2] But small errors add up, and together, they can [ti2] outweigh a big one. [pb3] And sometimes, a single small error matters because of [pb4] what it does. [fm] Take Fannie Mae, which buys home loans from banks. The SEC said that in 1998, its own systems asked for [f4] $439 million more expense. [f240] It recorded $240 million, [f199] and [ti3] left out [f1] 199. [pct] That was only [p43] 4.3% of its earnings before taxes. [eps] But look at [ti4] what it did. [low] The smallest bonus needed $3.13 a share, [top] and the [tp2] top bonus needed $3.23. [rep] Fannie Mae reported [r32] just barely more than that. [full] With the whole expense, it would've been [f31] $3.10, [non] too low for any bonus, the SEC said. [set] Fannie Mae settled, and it didn't admit or deny any of it. [title] In this video, we'll look at [kinds] three kinds of errors, and [keep] which ones go on the list. Then we'll [fill] fill it in, see [line] why the limit moves, and [last] deal with last year's errors. And we'll see [small] when a small one matters, and [report] what it does to our report.

## Three kinds of errors (kinds)

```screen
# Panda Industries __@ti1 did not fix three errors__
[left 38]
image chair-factory 1:1 w=500
[right]
list plain
- @mk It makes __@mk+0.2 garden furniture__
- @prv It is __@prv+0.4 not a public company__
- @mt Our materiality is __@mt2* $200,000__
--- @three
# Three errors, __@ti2 three kinds__
cards h=250
- @k1 ![bills] __@k1b* Factual__ ;; A repair bill that // __@nob nobody recorded__ ;; $40,000
- @k2 ![chair-fix] __@k2b* Judgmental__ ;; A warranty cost that // is __@unr not reasonable__ ;; $60,000
- @k3 ![chair-check] __@k3b* Projected__ ;; Wrong prices, // found __@smp in a sample__ ;; $70,000
--- @rng
# How wrong is __@ti3 the warranty__?
svg h=400
<g data-at="rng"><path d="M0 250H1500" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="ours" data-fx="sweep"><rect x="840" y="232" width="400" height="36" fill="var(--marker)" /></g>
<g data-at="ours+0.4"><path d="M840 226V274M1240 226V274" stroke="var(--text)" stroke-width="3" /><text x="840" y="330" text-anchor="middle" hl="near2">$150,000</text><text x="1240" y="330" text-anchor="middle">$190,000</text><text class="ax" x="1040" y="380" text-anchor="middle">What we think is reasonable</text></g>
<g data-at="rec"><path d="M240 226V274" stroke="var(--text)" stroke-width="3" /><text x="240" y="330" text-anchor="middle">$90,000</text><text class="ax" x="240" y="380" text-anchor="middle">Panda Industries recorded</text></g>
<arrow x="250" y="130" width="580" class="green" data-at="near!" />
<g data-at="near+0.4"><text x="540" y="92" text-anchor="middle" ring="n60">$60,000</text></g>
text @ins A number __@ins2* inside the range__, such as $155,000, is not a misstatement at all
--- @smpl
# How wrong is __@ti4 the inventory__?
stack max=200000 What we found in the sample
- @smpl green 6000 __@s6 $6,000__
stack max=200000 What it points to, in all of the inventory
- @proj green 70000 __@s70 $70,000__
list plain
- @use Use the $70,000. The $6,000 is __@use2 already in it__
- @lrg It is our best estimate, and the real amount __@lrg2=yellow could be larger__
```

Here's our client. Panda Industries [mk] makes garden furniture, [prv] and it's not a public company. [mt] When we planned the audit, we set materiality at [mt2] $200,000. We've found three errors that Panda [ti1] didn't fix, and they come in [three] [ti2] three kinds. [k1] The first is a repair bill from December that [nob] nobody recorded. That's [k1b] a factual misstatement. We have the bill, so there's no doubt about it. [k2] The second is the warranty, what Panda thinks it'll cost to fix the chairs that it sold. That's [k2b] judgmental. It's an estimate, and we think it's [unr] not reasonable. [k3] The third is inventory. We checked the prices on [smp] a sample of it, and some were wrong. That's [k3b] projected. [rng] So how wrong is [ti3] the warranty? [rec] Panda recorded $90,000. [ours] Our work says that anything from $150,000 to $190,000 is reasonable. [near] So measure to [near2] the nearest end, and not to the middle. It's [n60] $60,000 too low. [ins] And what if Panda had recorded $155,000? That's [ins2] inside the range, so there's no misstatement. [smpl] Now, [ti4] the inventory. In our sample, we found [s6] $6,000 of errors. [proj] But we only looked at part of the inventory. For all of it, that points to [s70] $70,000. [use] So we use the $70,000. The $6,000 is [use2] already in it. [lrg] And it's only an estimate, so the real amount [lrg2] could be larger.

## Which errors go on the list? (keep)

```screen
# __@ti1 Nearly all of them__ go on the list
[left 38]
image receipts 1:1 w=440
[right]
big @triv Leave out only what is __@trv* clearly trivial__
list plain
- @two Such as __@tw2 $2,000__ of travel receipts // in the wrong year
- @imm An error can be __@imn immaterial__, // and __@imo* still go on the list__
--- @five
# Clearly trivial is __@ti2 a very low bar__
svg h=300
<g data-at="five"><text x="0" y="34">Materiality: $200,000</text></g>
<g data-at="five" data-fx="sweep"><bar x="0" y="66" width="1500" height="72" class="gray" /></g>
<g data-at="eight" data-fx="sweep"><bar x="0" y="184" width="60" height="72" class="green" /></g>
<g data-at="eight+0.3"><text x="90" y="232">Clearly trivial: under <tspan font-weight="500">$8,000</tspan></text></g>
text @many Many firms use __@mn5 5% of materiality__, or less
--- @ask
# Ask the company to __@ti3 fix every one__
[left 38]
image plan 1:1 w=440
[right]
list plain
- @fx It did fix one: $25,000 of sales, __@fx2 recorded twice__
- @clue We keep a record of it, // because __@ctl* its controls missed it__
- @mw A material error that we had to find: // a sign of __@mw2* a material weakness__
--- @why
# When it says no, __@ti4 ask why__
[left 38]
image tilted-scale 1:1 w=480
[right]
list
- (v@up) @up Fixes what makes its profit __@up2 look too low__
- (x@dn) @dn Refuses to fix what makes it __@dn2=yellow look too high__
text @bias Together, that may be __@bias+0.8=yellow* bias__
```

So which errors go on the list? [ti1] Nearly all of them. [triv] We only leave one out if it's [trv] clearly trivial, [two] like [tw2] $2,000 of travel receipts that went into the wrong year. [imm] That's not the same as [imn] immaterial. An error can be too small to change anybody's mind, and [imo] still go on the list. [five] So clearly trivial is [ti2] a very low bar. [many] Many firms use [mn5] 5% of materiality, or less. [eight] For Panda, we said $8,000. [ask] Next, we ask Panda to [ti3] fix every error on the list, not only the big ones. [fx] It did fix one, $25,000 of sales that were [fx2] recorded twice. [clue] We keep a record of that one, too, because [ctl] Panda's controls missed it. [mw] And if we ever find an error that's material, and the controls would've missed it, that's a sign of [mw2] a material weakness, even after it's fixed. [why] When Panda says no, [ti4] ask why. [up] Say that it fixes every error that makes its profit look [up2] too low. [dn] And it refuses to fix the ones that make it look [dn2] too high. [bias] That may be bias, so look harder at the rest of its numbers.

## Fill in the schedule (fill)

```screen
# What does each one __@ti1 do to income__?
table Not fixed | Income before taxes | Assets | Liabilities
- @s1 The bill | @s1 ((@i1 +$40,000)) | @s1 0 | @l1 ((@l1b=black -$40,000))
- @s2 The warranty | @s2 ((@i2 +60,000)) | @s2 0 | @s2+0.8 -60,000
- @s3 The inventory | @s3 ((@i3 +70,000)) | @s3+0.4 +70,000 | @s3+0.4 0
- (total) @tot The total | @tot ((@i4 +$170,000)) | @tot +$70,000 | @tot -$100,000
small @s1 + is overstated, and - is understated
--- @rent
# The right total, on __@ti2 the wrong line__
stack max=4250000 As recorded: $4,250,000 of expenses
- @rec2 green 2400000 $2,400,000 ;; Selling, __@r150 with $150,000 of office rent__
- @rec2 gray 1850000 $1,850,000 ;; Administrative
stack max=4250000 As it should be: $4,250,000 of expenses
- @shd green 2250000 $2,250,000 ;; Selling
- @shd gray 2000000 $2,000,000 ;; Administrative, __@shd+0.8 with the rent__
list plain tight
- @same Income __@sm2* does not change__, so judge it against __@lns* the lines that it moves__
- @mil Next to these two lines, it is __@mil+0.8 not material__
--- @gp
# Which line? __@ti3 It makes a difference__
table The cost is in selling expenses | Income | Gross profit
- @g1 It belongs in administrative | @g1 No change | @g1b __@g1b No change__
- @g2 It belongs in cost of sales | @g2 No change | @g3 __@g3=yellow* Too high__
text @rat A __@rt2 loan promise, or a bonus__, may depend on gross profit
```

Now we fill in the schedule. For each error, ask what it does to [ti1] income before taxes. [s1] The bill is missing, so expenses are too low, and income is [i1] $40,000 too high. [l1] Panda also owes [l1b] $40,000 more than it says. [s2] The warranty works the same way, for [i2] $60,000. [s3] Inventory is $70,000 too high. So cost of sales is too low, and income is [i3] too high again. [tot] All together, income is [i4] $170,000 too high. [rent] There's one more error, and it's a different kind. The total is right, and it's on [ti2] the wrong line. [rec2] Panda put [r150] $150,000 of office rent in its selling expenses, [shd] and it belongs in administrative. [same] Income [sm2] doesn't change, so we don't add it to that total. We judge it against [lns] the lines that it moves. [mil] Here, both lines are in the millions, so we decide that it isn't material. [gp] But [ti3] it makes a difference which line it is. [g1] Selling and administrative costs both come after gross profit, so gross profit [g1b] doesn't change. [g2] But say that the cost really belonged in cost of sales. Income still wouldn't change, [g3] but gross profit would be too high. [rat] And [rt2] a loan promise, or a manager's bonus, may depend on gross profit.

## The limit moved (line)

```screen
# Set materiality again, __@ti1 before you judge__
table | Income before taxes | 5% of it
- @plan When we planned the audit | @m4 $4,000,000 | @m2 ((@m2b=black $200,000))
- @act What it really earned | @m3 $3,200,000 | @now ((@m16 $160,000))
text @slow Sales were __@slow+0.3=yellow slow at the end__ of the year, so the limit __@now+0.5* went down__
--- @one
# First, __@ti2 one at a time__
stack max=200000 The bill
- @b1 gray 40000 $40,000
- (mark) @lim 160000 $160,000
stack max=200000 The warranty
- @b2 gray 60000 $60,000
- (mark) @lim 160000
stack max=200000 The inventory
- @b3 gray 70000 $70,000
- (mark) @lim 160000
--- @tog
# Then, __@ti3 all together__
stack max=200000
- @tog gray 40000 $40,000 ;; Bill
- @tog+0.3 gray 60000 $60,000 ;; Warranty
- @tog+0.6 green 70000 $70,000 ;; Inventory
- (mark) @lm2 160000 $160,000
list plain
- @ovr They are __@ov2 $10,000 over__, so they are __@agg* material in the aggregate__
- @jst Just under the limit? __@jst2 Do more work__
--- @off
# One big error is __@ti4=yellow not canceled__ by another
svg h=350
<g data-at="sls"><text x="0" y="34">Sales are too high: income +$180,000</text></g>
<g data-at="sls" data-fx="sweep"><bar x="0" y="62" width="1350" height="72" class="gray" /></g>
<g data-at="oth"><text x="0" y="222">Expenses are too high: income -$170,000</text></g>
<g data-at="oth" data-fx="sweep"><bar x="0" y="250" width="1275" height="72" class="gray" /></g>
<g data-at="lm3" data-fx="fade"><path d="M1200 46V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g><g data-at="lm3"><text x="1200" y="30" text-anchor="middle" hl="alo">$160,000</text></g>
list plain
- @net The net is __@net+0.4 only $10,000__
- @big But sales are still __@alo* materially wrong__
```

So is $170,000 material? Don't decide yet. [plan] When we planned the audit, we expected Panda to earn [m4] $4 million, and 5% of that is [m2] [m2b] $200,000. [act] But [slow] sales were slow at the end of the year, and it really earned [m3] $3.2 million. So we set materiality again, [ti1] before we judge anything. [now] Now it's [m16] $160,000. [one] First, look at the errors [ti2] one at a time. [b1] The bill is $40,000. [b2] The warranty is $60,000. [b3] And the inventory is $70,000. [lim] Each one is well under the limit of $160,000. [tog] Then put them [ti3] all together. [lm2] They're [ovr] [ov2] $10,000 over. The words for that are [agg] "material in the aggregate." [jst] And what if they were just under it? Then we'd [jst2] do more work, because there may be errors that we didn't find. [off] But a big error doesn't go away because of another one. [sls] Say that sales are $180,000 too high, [oth] and expenses are $170,000 too high. [net] The net is only $10,000. [big] But sales are [lm3] over the limit [alo] all by themselves, so the other error [ti4] doesn't cancel it.

## Last year's errors, two ways (last)

```screen
# The warranty was wrong __@ti1 last year__, too
[left 34]
image review-talk 1:1 w=440
[right]
stack max=60000 How much too low is it?
- @ly gray 45000 __@l45 $45,000__ ;; Already wrong last year
- @ny green 15000 __@l15 $15,000__ ;; New this year
text @chf "So this year, we are only __@chf+1 $15,000__ more wrong"
--- @ways
# There are __@ti2 two ways to look at it__
svg h=600
<g data-at="way1"><text x="0" y="34" font-weight="500">1. This year's income</text><text class="ax" x="1500" y="34" text-anchor="end">Only what went wrong this year</text></g>
<g data-at="way1b" data-fx="sweep"><bar x="0" y="100" width="300" height="72" class="gray" /></g>
<g data-at="p15" data-fx="sweep"><bar x="312" y="100" width="112" height="72" class="green" /></g>
<g data-at="p15+0.5" data-fx="sweep"><bar x="436" y="100" width="525" height="72" class="gray" /></g>
<g data-at="way1b"><text x="0" y="222" class="sm">$40,000</text></g><g data-at="p15"><text x="312" y="222" class="sm">$15,000</text></g><g data-at="p15+0.5"><text x="560" y="222" class="sm">$70,000</text></g>
<g data-at="t125"><text x="1002" y="152" ring="t125+0.3">$125,000</text></g>
<g data-at="u160" data-fx="fade"><path d="M1224 84V192" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="u160"><text x="1252" y="152" class="ax">Under $160,000</text></g>
<g data-at="way2"><text x="0" y="344" font-weight="500">2. The balance sheet at the end of the year</text><text class="ax" x="1500" y="344" text-anchor="end">Everything that is still wrong</text></g>
<g data-at="way2b" data-fx="sweep"><bar x="0" y="410" width="300" height="72" class="gray" /></g>
<g data-at="p60" data-fx="sweep"><bar x="312" y="410" width="450" height="72" class="green" /></g>
<g data-at="p60+0.5" data-fx="sweep"><bar x="774" y="410" width="525" height="72" class="gray" /></g>
<g data-at="way2b"><text x="0" y="532" class="sm">$40,000</text></g><g data-at="p60"><text x="312" y="532" class="sm">$60,000</text></g><g data-at="p60+0.5"><text x="774" y="532" class="sm">$70,000</text></g>
<g data-at="t170"><text x="1345" y="462" ring="t170+0.3">$170,000</text></g>
<g data-at="o160" data-fx="fade"><path d="M1224 394V502" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="o160"><text x="1224" y="552" class="ax" text-anchor="middle">Over $160,000</text></g>
--- @names
# Material __@ti3 either way__ is material
table The way | It asks | The total | Material?
- @nm1 __@nm1+0.2* Rollover__ | __@nm1b What is wrong with this year's income?__ | $125,000 | No
- @nm2 __@nm2+0.2* Iron curtain__ | __@nm2b What is wrong with the balance sheet now?__ | $170,000 | @nm2 __@nm3=yellow* Yes__
text @sec The SEC's staff wants __@sec+0.8 public companies__ to look both ways. // Our firm does the same for Panda Industries.
--- @grow
# Say it gets __@ti4 $50,000 worse__ every year
svg h=500
<g data-at="grow" data-fx="rise"><column x="60" y="310" width="200" height="90" class="gray" /></g>
<g data-at="grow+0.5" data-fx="rise"><column x="420" y="220" width="200" height="180" class="gray" /></g>
<g data-at="grow+1" data-fx="rise"><column x="780" y="130" width="200" height="270" class="gray" /></g>
<g data-at="yr4" data-fx="rise"><column x="1140" y="40" width="200" height="360" class="green" /></g>
<path d="M0 402H1480" fill="none" stroke="var(--line)" stroke-width="2" />
<g><text class="ax" x="160" y="454" text-anchor="middle">Year 1</text><text class="ax" x="520" y="454" text-anchor="middle">Year 2</text><text class="ax" x="880" y="454" text-anchor="middle">Year 3</text><text class="ax" x="1240" y="454" text-anchor="middle">Year 4</text></g>
<g data-at="grow"><text x="160" y="290" text-anchor="middle">$50,000</text></g><g data-at="grow+0.5"><text x="520" y="200" text-anchor="middle">$100,000</text></g><g data-at="grow+1"><text x="880" y="110" text-anchor="middle">$150,000</text></g><g data-at="yr4"><text x="1240" y="20" text-anchor="middle" ring="g200">$200,000</text></g>
text @inc This year's income is off by __@inc+0.8 only $50,000__, and the balance sheet by __@g200 $200,000__
text @nev Look at income alone, and __@nev+0.6=yellow you never see it__
```

Now Panda's finance chief makes a point. The warranty was wrong [ti1] last year, too. [ly] It was already [l45] $45,000 too low, and nobody fixed it. [ny] So this year, it only got [l15] $15,000 worse. [chf] Shouldn't we count just that? [ways] There are [ti2] two ways to look at it. [way1] One is this year's income. [way1b] The bill counts for $40,000, [p15] the warranty for only $15,000, and the inventory for $70,000. [t125] That's $125,000, [u160] which is under the limit. [way2] The other is the balance sheet at the end of the year. [way2b] The bill is still $40,000, [p60] but now the warranty counts for all $60,000. [t170] With the inventory, that's $170,000, [o160] and it's over. [names] [nm1] The first way is called rollover. It looks at [nm1b] this year's income. [nm2] The second is called the iron curtain. It looks at [nm2b] everything that's wrong with the balance sheet now. If the total is material [ti3] either way, [nm3] then it's material, and Panda has to fix something. [sec] The SEC's staff wants public companies to look both ways, and our firm does the same here. [grow] Why both? Say that an estimate gets [ti4] $50,000 worse every year. [yr4] By Year 4, the balance sheet is wrong by [g200] $200,000. [inc] But each year's income is only off by $50,000, so [nev] if that's all you look at, you never see it.

## Small, and still material (small)

```screen
# Now ask __@ti1 what each error does__
cards h=210
- @c1 ![bank] Hides a broken // __@c1b* loan covenant__
- @c2 ![bonus-reach] Earns managers __@c2b* a bonus__
- @c3 ![covered-eyes] Was __@c3b* hidden // on purpose__
- @c4 ![stake] Is large for // __@c4b* one segment__
--- @ltp
# It can turn __@ti2=yellow a loss into a profit__
svg h=560
<path d="M0 220H1300" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="rp" data-fx="rise"><column x="100" y="90" width="230" height="130" class="gray" /></g>
<g data-at="rp"><text x="215" y="64" text-anchor="middle" hl="rp2">$10,000 profit</text><text class="ax" x="215" y="274" text-anchor="middle">Reported</text></g>
<g data-at="ls" data-fx="fade"><column x="900" y="222" width="230" height="260" class="green" /></g>
<g data-at="ls"><text x="1015" y="540" text-anchor="middle" hl="ls2*">$20,000 loss</text><text class="ax" x="1015" y="196" text-anchor="middle">With the bill</text></g>
<g data-at="b30"><text x="615" y="150" text-anchor="middle">A $30,000 bill</text></g><pointer from="450 178" to="800 330" class="green" data-at="b30+0.3" bend="0.3" />
text @story Small next to __@big20 $20 million of sales__, and it changes __@st2* the whole story__
--- @exam
# On the exam, __@ti3 read the next sentence__
note @x1 The first sentence ;; The error is $30,000, and materiality is $160,000
note @x2 The next sentence ;; Without the error, the company __@x2b=yellow* breaks its loan covenant__
text @x3 The second fact makes the small error __@x4* material__
```

Even when the total is under the limit, there's one more thing to ask, and it's the Fannie Mae question: [ti1] what does each error do? [c1] Does it hide a broken [c1b] loan covenant, a promise to the bank? [c2] Does it earn the managers [c2b] a bonus? [c3] Did somebody [c3b] do it on purpose? Then it's fraud, and that can matter at any size. [c4] Is it large for [c4b] one segment, one part of the business? [ltp] Or does it turn [ti2] a loss into a profit? Say that a company has [big20] $20 million of sales, [rp] and reports [rp2] a profit of only $10,000. [b30] It left out a bill for $30,000. [ls] So it really had [ls2] a loss of $20,000. [story] That's a small error, and it changes [st2] the whole story. [exam] The exam loves this. [x1] First, it gives you an error that's far below materiality, and it looks too small to matter. Then [ti3] read the next sentence. [x2] Without the error, the company [x2b] breaks a promise to its bank. [x3] And that one fact makes the small error [x4] material.

## What it does to our report (report)

```screen
# We ask again, and this time __@ti1 we ask the board__
[left 40]
image board 1:1 w=500
[right]
list numbers
- @t1 Each __@t1b material__ error, by itself
- @t4 The small ones, as __@t4b* a number and a total__
- @t2 What they could do to __@t2b* our opinion__
- @t3 And we ask to __@t3b* have them all fixed__
small @gov On the exam, the board is "those charged with governance"
--- @fix
# Then __@ti2 the answer decides__ the opinion
fork
- @q1 Is what is left material? ;; We __@tst test the fixes__, and __@lft $100,000__ is left | @q1n No > Our opinion can be __@q1n+0.6 clean__
- @q2 (no) Is it __@per* pervasive__? ;; Or only in __@few a few accounts__? | @q2y No > __@q2y+0.4* Qualified__
- (end) __@adv* Adverse__
--- @imm2
# And if what is left __@ti3 is not material__?
[left 38]
image signing 1:1 w=480
[right]
big @rl The list goes with __@rl2* the representation letter__
list plain
- @sg Management signs that the errors are // __@sg2* immaterial, one by one and together__
- @cln And our opinion can be __@cln+0.6 clean__
```

So what does this do to our report? We take the list to [ti1] the board, [gov] which the exam calls "those charged with governance." [t1] We name each [t1b] material error by itself. [t4] If there are many small ones, we can give [t4b] their number and their total. [t2] We say what they could all do to [t2b] our opinion. [t3] And we ask again to [t3b] have every one of them fixed. [fix] Then [ti2] the answer decides. [q1] Say that Panda goes through its inventory, and fixes the prices. We [tst] test it again, and only the bill and the warranty are left. That's [lft] $100,000, [q1n] so our opinion can be clean. But if Panda says no, the statements are materially misstated. [q2] Here, the problem is only in [few] a few accounts, [q2y] so the opinion is qualified. If it ran all through the statements, the exam's word is [per] pervasive, and our opinion would be [adv] adverse. [imm2] And what if everything that's left [ti3] isn't material? [rl] Then the list goes with [rl2] the representation letter. [sg] Management signs that it believes the errors are [sg2] immaterial, one by one and together, [cln] and our opinion can be clean.

## The whole thing on one screen (recap)

```screen
# From an error to an opinion
recap
- @r1 :list-checks: The list | Everything that is __@z1* more than clearly trivial__
- @r2 :plus: The amount | What it does __@z2* to income__, and projected errors count
- @r3 :refresh-cw: The limit | Set it again, __@z3* with real results__
- @r4 :layers: The test | One by one, and then __@z4* together__
- @r5 :history: Last year | Look at __@z5* this year's income, and the balance sheet__
- @r6 :search: A small one | Ask __@z6* what it does__
```

So, from the top. [r1] The list has every error that's [z1] more than clearly trivial. [r2] For each one, find what it does [z2] to income, and the projected ones count. [r3] Set materiality again, [z3] with the real results. [r4] Judge the errors one by one, and then [z4] together. [r5] When some of them started last year, look at [z5] this year's income, and at the balance sheet. [r6] And when an error is small, ask [z6] what it does.

## Where to go next (outro)

[links] The next time somebody tells you that an error is too small to matter, ask what it changes. [next] In the next video, we'll work through a whole case, where a few small errors hide a broken promise to a bank.
