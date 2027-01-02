---
number: 9.4
title: Monetary unit sampling: // every dollar gets a number
subtitle: Pick the dollars, project the errors, and decide
bear: coins
voice: Gillian
spoken: shine
links: Sampling for Substantive Tests: the chapter, practice questions, and simulations
---

## Which fifty? (hook)

```screen
# Monetary unit sampling: __@ti0 you pick dollars__
image dollar-line 2:1 w=1000
text @mus A test of a balance that is __@mus2* too big to check in full__
--- @mk
# Customers owe it __@ti1 $1,000,000__
[left 40]
image bike-line 1:1 w=490
[right]
big Grizzly Industries
list plain
- @mk It makes __@mk2 bicycles__
- @cust __@c6 600 bike shops__ owe it money
- @fifty We are its auditors, // and we will check __@fi2 about 50__
--- @hat
# Which 50? You could __@ti2 draw names__
[left 40]
image hat-draw 1:1 w=490
[right]
table A bike shop that owes | Gets
- @sm $300 | ((@k1 1 chance))
- @lg $30,000 | ((@k2=black 1 chance))
text @bd You would rather look // __@bd2=yellow where the money is__
text @num So give __@num2* every dollar__ a number
```

Monetary unit sampling is a way to test a balance that's too big to check in full. [ti0] You pick dollars, not customers, [mus] so the biggest balances are [mus2] the most likely to be tested. [mk] Take Grizzly Industries. It makes [mk2] bicycles, and it says that its customers owe it [ti1] $1,000,000. [cust] There are [c6] 600 of them, all bike shops. [fifty] We're its auditors, and we'll check [fi2] about 50. So which 50? [hat] You could [ti2] draw names out of a hat. [sm] But then a shop that owes $300 gets [k1] one chance, [lg] and a shop that owes $30,000 gets [k2] one chance, too. [bd] You'd rather look [bd2] where the money is. [num] So give [num2] every dollar a number, and draw dollars. [title] In this video, we'll see [dollars] how it works, and [interval picking] how to choose the dollars. Then we'll work out [project small] what a few mistakes say about the whole $1,000,000. We'll add [limit] some room for bad luck, and [decide] decide. And we'll see [blind] what this method can miss.

## Draw dollars, not shops (dollars)

```screen
# __@ti1 One chance__ for every dollar
stack max=30000 A shop that owes $300
- @s1 green 300 __@x1 300 chances__
stack max=30000 A shop that owes $30,000
- @s2 green 30000 __@x2 30,000 chances__
text @hun A __@hun2* hundred times__ the money, and a hundred times the chances
--- @line
# Put them __@ti2 in one long line__
svg h=360
<g data-at="c1" data-fx="fade"><picture name="bike-shop" x="44" y="140" width="104" height="104" /><bar x="0" y="160" width="59" class="gray" /><text x="0" y="296" text-anchor="start" font-weight="500">1</text><text class="ax" x="0" y="342" text-anchor="start">4,000</text></g>
<g data-at="c2" data-fx="fade"><picture name="bike-shop" x="166" y="140" width="104" height="104" /><bar x="79" y="160" width="158" class="gray" /><text x="166" y="296" text-anchor="middle" font-weight="500">2</text><text class="ax" x="166" y="342" text-anchor="middle">9,000</text></g>
<g data-at="c3" data-fx="fade"><picture name="bike-shop" x="563" y="140" width="104" height="104" /><bar x="257" y="160" width="612" class="gray" /><text x="563" y="296" text-anchor="middle" font-weight="500">3</text><text class="ax" x="563" y="342" text-anchor="middle">32,000</text></g>
<g data-at="c4" data-fx="fade"><picture name="bike-shop" x="978" y="140" width="104" height="104" /><bar x="889" y="160" width="178" class="gray" /><text x="978" y="296" text-anchor="middle" font-weight="500">4</text><text class="ax" x="978" y="342" text-anchor="middle">10,000</text></g>
<g data-at="c4+0.3" data-fx="fade"><picture name="bike-shop" x="1155" y="140" width="104" height="104" /><bar x="1086" y="160" width="138" class="gray" /><text x="1155" y="296" text-anchor="middle" font-weight="500">5</text><text class="ax" x="1155" y="342" text-anchor="middle">8,000</text></g>
<g data-at="c4+0.6" data-fx="fade"><picture name="bike-shop" x="1412" y="140" width="104" height="104" /><bar x="1244" y="160" width="336" class="gray" /><text x="1412" y="296" text-anchor="middle" font-weight="500">6</text><text class="ax" x="1412" y="342" text-anchor="middle">17,000</text></g>
text @mil The dollars each shop owes, and so on __@mil+0.3 to the millionth dollar__
--- @whole
# You pick a dollar, and test __@ti3 the balance__
[left 40]
image invoice 1:1 w=470
[right]
list plain
- @od Dollar number 7,000 // __@od2 belongs to a bike shop__
- @wb So we test // __@wb2* that shop's whole balance__
--- @names
# __@ti4 Three names__ for the same thing
table You may see | Because
- @nm1 Monetary unit sampling (MUS) | It picks __@nw1 units of money__
- @nm2 Dollar unit sampling | The units are __@nw2 dollars__
- @nm3 Probability-proportional-to-size // (PPS) sampling | The __@nw3 bigger the balance__, // the better its chance
text @var A __@var2* variables sampling__ method for __@var3 tests of details__
```

If you draw dollars, [s1] a shop that owes $300 gets [x1] 300 chances. [s2] And the one that owes $30,000 gets [x2] 30,000 chances, [ti1] one for every dollar. [hun] It has [hun2] a hundred times the money, so it gets a hundred times the chances. [line] To draw a dollar, put all of them [ti2] in one long line, and number them. [c1] The first shop owes $4,000, so it has dollars 1 through 4,000. [c2] The second shop owes $9,000, so it has the next 9,000. [c3] The third one is big. It owes $32,000. [c4] And you keep going like that, [mil] all the way to the millionth dollar. [whole] Now, when you pick a dollar, you don't test one dollar. [od] That dollar [od2] belongs to a bike shop, [wb] so you test [wb2] that shop's [ti3] whole balance. [names] You may see [ti4] three names for this. [nm1] Monetary unit sampling, because it picks [nw1] units of money. [nm2] Dollar unit sampling, because the units are [nw2] dollars. [nm3] And probability-proportional-to-size sampling, PPS for short, because [nw3] the bigger the balance, the better its chance. [var] All three are a form of [var2] variables sampling, used for [var3] tests of details of dollar balances.

## How far apart? (interval)

```screen
# How much could be wrong __@ti1 before it matters__?
[left 40]
image scale 1:1 w=480
[right]
big @tm __@tm2* Tolerable misstatement__
list plain
- @bef The most that could be wrong // in receivables, and __@bef2 we could // still accept them__
- @sixty For Grizzly Industries: __@sx $60,000__
--- @sure
# And __@ti2 how sure__ do you want to be?
columns h=430
- @f95 95% sure | ((@k3 3.00))
- @f90 90% | ((@k4=black 2.31))
- @f85 85% | 1.90
- @f85 80% | 1.61
text @lowr The __@lowr2 reliability factor__, when you expect no misstatements
--- @div
# Divide, and you have __@ti3 the interval__
[left 38]
image calculator-tape 1:1 w=460
[right]
eq @d1 $60,000 | @d2 ÷ 3.00 | @d3 = [g:**$20,000**]
text @iv __@iv+0.5* The sampling interval__: // one dollar out of every 20,000
eq @rec $1,000,000 | @by ÷ $20,000 | @n50 = [g:**50 picks**]
--- @half
# Tolerate half as much, and __@ti4 test twice as many__
table Tolerable misstatement | Interval | Picks
- $60,000 | $20,000 | 50
- @half $30,000 | ((@h3 $10,000)) | ((@h4 100))
```

So [ti1] how far apart should the dollars be? That depends on two things. [tm] The first is [tm2] tolerable misstatement. [bef] That's the most that could be wrong in this account, and [bef2] we could still accept it. [sixty] For Grizzly's receivables, it's [sx] $60,000. [sure] The second is [ti2] how sure you want to be. [f95] If you want to be 95% sure, and you don't expect any mistakes, a table gives you a factor of [k3] 3.00. [f90] If 90% is enough, it's [k4] 2.31, [f85] and it keeps going down from there. [lowr] It's called [lowr2] the reliability factor. [div] Now we divide. [d1] $60,000, [d2] divided by 3, [d3] is $20,000. [iv] That's [ti3] the sampling interval. We'll pick one dollar out of every 20,000. [rec] And with $1,000,000 in the line, [by] divided by 20,000, [n50] that makes 50 picks. [half] What if we could only tolerate half as much, $30,000? Then the interval is [h3] half as wide, and we need [ti4] twice as many picks, [h4] 100.

## Pick them (picking)

```screen
# Start at __@ti1 a random dollar__
[left 40]
image lottery-balls 1:1 w=480
[right]
list numbers
- @rs Draw a random number // in __@rs2 the first $20,000__
- @evr Then __@evr2 go up by $20,000__ // each time
text @sev Say that it is __@sev2* dollar 7,000__
--- @pick
# Then every __@evy2 20,000th dollar__
svg h=330
<g><bar x="0" y="120" width="59" class="gray" /><text x="0" y="262" text-anchor="start" font-weight="500">1</text><text class="ax" x="0" y="308" text-anchor="start">4,000</text></g>
<g><bar x="79" y="120" width="158" class="gray" /><text x="166" y="262" text-anchor="middle" font-weight="500">2</text><text class="ax" x="166" y="308" text-anchor="middle">9,000</text></g>
<rect data-at="h1+0.3" data-fx="fade" x="74" y="116" width="168" height="84" fill="#ffffff" /><g data-at="h1+0.3" data-fx="fade"><bar x="79" y="120" width="158" class="green" /></g>
<g><bar x="257" y="120" width="612" class="gray" /><text x="563" y="262" text-anchor="middle" font-weight="500">3</text><text class="ax" x="563" y="308" text-anchor="middle">32,000</text></g>
<rect data-at="h2+0.3" data-fx="fade" x="252" y="116" width="622" height="84" fill="#ffffff" /><g data-at="h2+0.3" data-fx="fade"><bar x="257" y="120" width="612" class="green" /></g>
<g><bar x="889" y="120" width="178" class="gray" /><text x="978" y="262" text-anchor="middle" font-weight="500">4</text><text class="ax" x="978" y="308" text-anchor="middle">10,000</text></g>
<rect data-at="h3+0.3" data-fx="fade" x="884" y="116" width="188" height="84" fill="#ffffff" /><g data-at="h3+0.3" data-fx="fade"><bar x="889" y="120" width="178" class="green" /></g>
<g><bar x="1086" y="120" width="138" class="gray" /><text x="1155" y="262" text-anchor="middle" font-weight="500">5</text><text class="ax" x="1155" y="308" text-anchor="middle">8,000</text></g>
<g><bar x="1244" y="120" width="336" class="gray" /><text x="1412" y="262" text-anchor="middle" font-weight="500">6</text><text class="ax" x="1412" y="308" text-anchor="middle">17,000</text></g>
<rect data-at="h4+0.3" data-fx="fade" x="1239" y="116" width="341" height="84" fill="#ffffff" /><g data-at="h4+0.3" data-fx="fade"><bar x="1244" y="120" width="336" class="green" /></g>
<g data-at="h1" data-fx="fade"><path d="M138 56V204" stroke="var(--text)" stroke-width="6" /><text x="138" y="36" text-anchor="middle" font-weight="500">7,000</text></g>
<g data-at="h2" data-fx="fade"><path d="M533 56V204" stroke="var(--text)" stroke-width="6" /><text x="533" y="36" text-anchor="middle" font-weight="500">27,000</text></g>
<g data-at="h3" data-fx="fade"><path d="M928 56V204" stroke="var(--text)" stroke-width="6" /><text x="928" y="36" text-anchor="middle" font-weight="500">47,000</text></g>
<g data-at="h4" data-fx="fade"><path d="M1323 56V204" stroke="var(--text)" stroke-width="6" /><text x="1323" y="36" text-anchor="middle" font-weight="500">67,000</text></g>
<g data-at="evy" data-fx="fade"><path d="M152 82H264M408 82H519" stroke="var(--quiet)" stroke-width="3" /><text class="ax" x="336" y="94" text-anchor="middle">20,000</text><path d="M547 82H658M802 82H914" stroke="var(--quiet)" stroke-width="3" /><text class="ax" x="730" y="94" text-anchor="middle">20,000</text><path d="M942 82H1054M1198 82H1309" stroke="var(--quiet)" stroke-width="3" /><text class="ax" x="1126" y="94" text-anchor="middle">20,000</text></g>
text @skip __@skip2=yellow Shops 1 and 5__ are not picked: no chosen dollar is theirs
--- @stone
# You __@ti3 cannot step over__ a big one
[left 40]
image big-stone 1:1 w=480
[right]
list plain
- @big Shop 3 owes $32,000, and // __@mt one step is $20,000__
- @alw A balance as big as the interval, // or bigger, is __@alw2* always picked__
- @few A very large balance can be hit __@few2 twice__, // leaving __@few3 fewer unique shops__ than picks
- @sml The smaller ones __@sml2 need some luck__
```

Now we pick. You need [ti1] a random place to start, [rs] somewhere in [rs2] the first $20,000. [evr] After that, you just [evr2] go up by 20,000 each time. [sev] Say that we draw [sev2] dollar number 7,000. [pick] In the line, [h1] it belongs to shop 2, so we'll test shop 2. [evy] Then we go up by [evy2] 20,000. [h2] Dollar 27,000 lands on shop 3. [h3] 47,000 is shop 4. [h4] And 67,000 is shop 6. [skip] We skip [skip2] shops 1 and 5, because none of our dollars landed on them. [stone] Now look at shop 3 again. [big] It owes $32,000, and [mt] one of our steps is only 20,000. So we [ti3] can't step over it. [alw] A balance that's as big as the interval, or bigger, [alw2] always gets picked, wherever you start. [few] And a very large balance can be hit [few2] more than once, which leaves [few3] fewer unique shops to test than your calculated dollar picks. [sml] The smaller ones [sml2] need some luck.

## Three mistakes (project)

```screen
# We ask 50 shops __@ti1 what they owe__
[left 40]
image envelope 1:1 w=450
[right]
list
- (v@ok47) @ok47 47 balances __@ok2 are right__
- (x@tp) @tp 3 balances are __@th=yellow too high__
--- @f0
# Three balances are __@f02 too high__
table Bike shop | On the books | Really owed | Too high by
- @f1 3 | $32,000 | ((@a1=black $31,000)) | ((@g1 $1,000))
- @f2 4 | 10,000 | ((@a2=black 9,000)) | ((@g2 1,000))
- @f3 38 | 800 | ((@a3=black 400)) | ((@g3 400))
- (total) @sum | | | __@sm2* $2,400__
text @smil That is out of __@smil+0.4 $1,000,000__
--- @oth
# But what about __@oth2=yellow the other 550__?
svg h=330
<many name="store" count="60" across="15" x="0" y="10" size="52" step="80" green="5" data-at="oth" />
small Each one is 10 bike shops. We tested 50, the green ones.
text @prj So we __@prj2* project__ each mistake to the rest
--- @own
# A big one __@ti3 only stands for itself__
svg h=130
<g data-at="own"><bar x="0" y="10" width="1580" height="100" class="gray" /></g>
text @own Shop 3 owes $32,000: __@own2 bigger than the interval__
table tight Shop 3 |
- @af We found | $1,000
- (total) @af2 We count | __@af3* $1,000__
text @why It is counted __@why2* as found__
--- @st
# A smaller one stands for __@ti4 a whole stretch__
svg h=130
<g data-at="st"><bar x="0" y="10" width="494" height="100" class="gray" /></g>
<g data-at="strc" data-fx="sweep"><bar x="514" y="10" width="474" height="100" class="hatch" /></g>
<text x="1030" y="74" data-at="strc" hl="str2">Stands for $20,000</text>
text @st Shop 4 owes $10,000: __@st2 smaller than the interval__
text @spk Shop 4 __@spk2* speaks for all of it__
--- @ten
# So project __@ti5 the percentage__
[left 38]
image notes-check 1:1 w=460
[right]
table tight Shop 4 |
- @ten Wrong by | $1,000 of $10,000
- @tn1 __@tnt2* The tainting__ | 10%
- @ap The stretch | $20,000
- (total) @two We count | __@two2* $2,000__
text @twm The same $1,000 mistake // counts __@twc twice as much__
```

So we write to our 50 shops, and ask [ti1] what they owe. [ok47] 47 of the balances [ok2] are right. [tp] The other three are [th] too high. [f0] Here [f02] they are. [f1] Shop 3 really owes [a1] $31,000, so the books are too high by [g1] $1,000. [f2] Shop 4 owes [a2] $9,000, and that's [g2] another $1,000. [f3] And farther down the list, shop 38 is on the books for $800, and it only owes [a3] $400. [g3] So that's $400 more. [sum] Altogether, it's [sm2] $2,400, [smil] out of $1,000,000. It sounds like nothing. [oth] But we only tested 50 shops, the green ones here. We haven't looked at [oth2] the other 550. [prj] So we [prj2] project each mistake, which means that we work out what it says about the rest. [own] Start with shop 3, which is [own2] bigger than the interval. We test every balance that size, so it [ti3] only stands for itself. [af] We found a mistake of $1,000, [af2] and we count [af3] $1,000. [why] We say that it's counted [why2] as found. [st] Shop 4 is [st2] smaller than the interval. [strc] So when we picked it, it [str2] stood for [ti4] a whole stretch of 20,000 dollars. [spk] We only picked one dollar there, so shop 4 [spk2] speaks for all of it. [ten] It was wrong by $1,000 out of $10,000. [tn1] That's 10%, and that percentage is called [tnt2] the tainting. [ap] So we [ti5] say that 10% of the whole stretch is wrong, [two] and that's [two2] $2,000. [twm] It's a $1,000 mistake, too, and it counts [twc] twice as much.

## The tiny one counts the most (small)

```screen
# Now try __@ti1 the tiny one__
[left 40]
image bike-shop 1:1 w=470
[right]
big Shop 38
table tight
- @bk On the books | $800
- @ac Really owed | ((@ac2=black $400))
- (total) @hf Wrong | ((@hf2 50%))
--- @strt
# Half of the balance, so __@ti2 half of the stretch__
stack max=20000 Shop 38 stands for $20,000
- @strt green 10000 __@tk $10,000__ ;; Wrong
- 10000 $10,000 ;; Right
text @fr All of it is __@fr2=yellow from a $400 mistake__
text @how What counts is __@how2* how wrong the balance is__
--- @tb
# Add up the __@ti3 projected misstatement__
bridge h=430 $
- @p1 (start) Shop 3 | 1,000
- @p2 Shop 4 | +2,000
- @p3 Shop 38 | +10,000
- (total) @tot Projected | ((@tot2 13,000))
```

Now try [ti1] the tiny one, shop 38. [bk] The books say $800, [ac] and it should be [ac2] $400. So how much do we project? [hf] Well, [hf2] half of the balance is wrong. [strt] This shop stands for a stretch of $20,000, too. So we take [ti2] half of the stretch, and that's [tk] $10,000. [fr] All of that comes [fr2] from a $400 mistake. [how] The size of the mistake isn't what counts. It's [how2] how wrong the balance was. [tb] Now let's add them up. [p1] $1,000 for shop 3, [p2] $2,000 for shop 4, [p3] and $10,000 for shop 38. [tot] That makes [tot2] $13,000. It's called [ti3] the projected misstatement, and it's our best guess of what's wrong in all of the receivables.

## Add room for bad luck (limit)

```screen
# A sample can be __@ti1 unlucky__
[left 40]
image bad-apple 1:1 w=480
[right]
list plain
- @apl One __@apl2=yellow bad apple__ // from a good crate
- @gd Or __@gd2 a good apple__ // from a bad crate
text @alw So we add __@alw2* an allowance // for sampling risk__
--- @bp
# First, __@ti2 basic precision__
eq @e1 Reliability factor of 3.00 | @e2 × $20,000 | @e3 = [g:**$60,000**]
stack max=60000
- @e2 green 20000 $20,000
- @e2+0.4 green 20000 $20,000
- @e2+0.8 green 20000 $20,000
text @ev We add it __@ev2* even with no mistakes at all__
--- @inc
# Each mistake __@ti3 raises the factor__
table Mistakes | Reliability factor | Goes up by | Less 1
- @w0 None | 3.00 | |
- @w1 One | ((@w1b=black 4.75)) | 1.75 | ((@w1c 0.75))
- @w2 Two | 6.30 | 1.55 | ((@w2c 0.55))
text @cn The 1 is __@cn2* counted already__, in the projected misstatement
--- @lv
# So add a little __@ti5 for each mistake__
table Biggest first | Projected | Times | Allowance
- @m1 Shop 38 | $10,000 | 0.75 | ((@m1b $7,500))
- @m2 Shop 4 | 2,000 | 0.55 | ((@m2b 1,100))
- (total) @m3 Incremental allowance | | | __@m3b* $8,600__
text @lv __@lv2=yellow Leave out shop 3__: we tested all of it
--- @all
# Stack them up to __@ti4 the upper limit__
bridge h=440 $
- @u1 (start) Projected | 13,000
- @u2 Basic precision | +60,000
- @u3 Incremental | +8,600
- (total) @u4 Upper misstatement // limit | ((@u5 81,600))
text @sr We are 95% sure that __@sr2* no more than this__ is wrong
```

But a best guess comes from a sample, and a sample can be [ti1] unlucky. [apl] You could pull [apl2] one bad apple out of a good crate, [gd] or [gd2] a good one out of a bad crate. [alw] So we add some room for that. It's called [alw2] the allowance for sampling risk. [bp] The first part is [ti2] basic precision. [e1] Take the reliability factor, 3, [e2] times the interval, $20,000, [e3] and that's $60,000. [ev] You add it [ev2] even if you don't find a single mistake. [inc] The second part is for the mistakes that you did find, because each one makes you less sure, and [ti3] the factor goes up. [w0] With none, it's 3. [w1] With one mistake, it's [w1b] 4.75. That's 1.75 more, [cn] but 1 of that is [cn2] counted already, in the projected amount. So [w1c] 0.75 is left. [w2] And the second mistake adds [w2c] 0.55. [lv] Now use those. Leave out [lv2] shop 3, because we tested all of it, and [ti5] take the others, the biggest one first. [m1] $10,000, times 0.75, [m1b] is $7,500. [m2] $2,000, times 0.55, is [m2b] $1,100. [m3] Together, it's [m3b] $8,600. [all] Now stack them up. [u1] $13,000 projected, [u2] $60,000 of basic precision, [u3] and $8,600 more. [u4] The total is [u5] $81,600, and it's called [ti4] the upper misstatement limit. [sr] We're 95% sure that the receivables are too high by [sr2] no more than that.

## Decide (decide)

```screen
# Compare __@ti1 the limit__ with what you can tolerate
stack max=100000 Grizzly Industries: a limit of $81,600
- @lim green 13000 $13,000 ;; Projected
- 60000 $60,000 ;; Basic precision
- (hatch) 8600 $8,600 ;; Incremental
- (mark) @tol 60000 Tolerable: $60,000
table What we have | Amount | Over $60,000?
- @fd Mistakes we found | $2,400 | No
- @fd2 Projected misstatement | 13,000 | No
- @cm Upper misstatement limit | __@cm2* 81,600__ | __@cm3=yellow* Yes__
--- @non
# With no mistakes, it __@ti2 just fits__
stack max=100000 No mistakes: a limit of $60,000
- @non green 60000 __@ex $60,000__ ;; Basic precision
- (mark) @non+0.4 60000 Tolerable: $60,000
text @acc We __@acc2 accept the balance__
text @zero We planned this sample for __@zero2=yellow* no mistakes at all__
--- @what
# We found three, so __@ti3 what now__?
cards h=210
- @fix ![search] __@fix2 Investigate__ ;; The company corrects its books
- @more ![checklist] __@more2 Test more__ ;; We look at more balances
- @adj ![strike-line] __@adj2 Adjust__ ;; We propose an entry
--- @plan
# Or plan for __@ti4 a few mistakes__
columns h=420
- @pl0 You expect none | ((@pl0b=black 50))
- @pl1 You expect $10,000 | ((@pl2 69))
text Balances to test, with $60,000 of tolerable misstatement
small $1,000,000 × 3.00 ÷ ($60,000 - __@asd $10,000 × 1.6__) = 68.2, rounded up. The 1.6 is the expansion factor at 95%.
```

So, can we accept the receivables? [lim] Our limit is $81,600, [tol] and we can tolerate $60,000. Here's the trap. [fd] We only found $2,400, [fd2] and we only projected $13,000. Both of those look fine. [cm] But it's [ti1] the limit that you compare, and [cm2] $81,600 is [cm3] too much. So we can't accept this balance as it is. [non] What if we hadn't found any mistakes? Then the limit is just the basic precision, [ex] exactly $60,000, so [ti2] it just fits, [acc] and [acc2] we accept the balance. [zero] We planned this sample for [zero2] no mistakes at all, so there wasn't room for even one. [what] And we found three. [ti3] So what now? [fix] We can ask Grizzly to [fix2] look into the mistakes, and correct its books. [more] We can [more2] test more balances, to see if the limit comes down. [adj] Or we can [adj2] propose an adjustment to the books. [plan] You can also plan for [ti4] a few mistakes from the start. [pl0] If you don't expect any, you test [pl0b] 50 balances. [pl1] If you expect about $10,000, you set [asd] some of the $60,000 aside for it. The interval is smaller, so you test [pl2] 69, and that gives you some room.

## What it cannot see (blind)

```screen
# What it __@ti1 is good at__
[left 40]
image cash 1:1 w=450
[right]
list
- (v@g1) @g1 A balance that is __@g1b too high__
- (v@g2) @g2 A customer that __@g2b is not real__
- (v@g3) @g3 A few __@g3b very large balances__
- (v@g4) @g4 Few mistakes expected: // __@g4b a small sample__
- (v@g5) @g5 No __@g5b standard deviation__ to guess
--- @low
# But a missing bill has __@ti2=yellow no dollars to pick__
[left 40]
image lost-bill 1:1 w=490
[right]
list
- (x@lw) @lw A balance that is __@lw2=yellow too low__
- (x@ms) @ms A bill that __@ms2=yellow nobody recorded__
text @ap For the completeness of // accounts payable, it is // __@ap2=yellow* the wrong tool__
--- @zer
# Two kinds need __@ti3 a test of their own__
buckets h=190
- @z1 ![empty-page] __@z1b A balance of zero__
  - It has no dollars
- @z2 ![check] __@z2b A credit balance__
  - Grizzly Industries owes the shop
text @und Zero, credit, and understated balances __@und2* need separate testing__
```

We gave a number to every dollar that's on the books. So here's what this [ti1] is good at. [g1] It can find a balance that's [g1b] too high, [g2] or a customer that [g2b] isn't real. [g3] It always picks [g3b] the very large balances. [g4] And when you don't expect many mistakes, [g4b] the sample stays small. [g5] You also don't need [g5b] the standard deviation, which says how spread out the balances are. [low] But what if the books show too little? [lw] A balance that's [lw2] too low has fewer dollars than it should, so it's less likely to be picked. [ms] And a bill that [ms2] nobody recorded has [ti2] no dollars at all. [ap] So if you're worried about the completeness of accounts payable, this is [ap2] the wrong tool. [zer] And two kinds of balances need [ti3] a test of their own. [z1] A [z1b] zero balance, because it has no dollars, [z2] and a [z2b] credit balance, where Grizzly owes the shop. [und] Whenever understatement is a key risk, zero, credit, and understated balances [und2] need separate testing.

## The whole thing on one screen (recap)

```screen
# From __@ti1 one long line__ to a decision
recap
- @r1 :ruler: The interval | Tolerable misstatement __@z1* ÷ the reliability factor__
- @r2 :dices: The picks | A __@z2* random start__, then every interval
- @r3 :file-text: The test | __@z3* The whole balance__, not one dollar
- @r4 :percent: Each mistake | __@z4* As found__, or __@z5* tainting × the interval__
- @r5 :chart-no-axes-column-increasing: The limit | Projected, __@z6* plus the allowance__
- @r6 :scale: The decision | Compare __@z7* the limit__ with what you can tolerate
```

So, that's how you get from [ti1] one long line of dollars to a decision. [r1] For the interval, divide tolerable misstatement by [z1] the reliability factor. [r2] To pick, take [z2] a random start, and go up by the interval. [r3] Test [z3] the whole balance behind each dollar. [r4] Then project each mistake. If the balance is at least as big as the interval, count it [z4] as found. If it's smaller, take [z5] the tainting times the interval. [r5] Add [z6] the allowance for sampling risk, and that's your upper limit. [r6] And then compare [z7] the limit with what you can tolerate.

## Where to go next (outro)

[links] So a $400 mistake can say a lot about $1,000,000, if you know how the dollars were picked. [next] In the next video, we'll estimate a whole account from one sample, in three different ways. [date] Thanks for studying with us.
