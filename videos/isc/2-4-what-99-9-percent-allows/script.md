---
number: 2.4
title: What 99.9 percent allows
subtitle: How long a system can be down before a promise is broken
bear: pie
spoken: shine
links: Availability: the chapter, its practice questions, and a simulation
---

## Almost perfect (hook)

```screen
# The contract promises __@pct* 99.9%__
[left 38]
image @cloud cloud-hosts-duties 1:1 w=480
[right]
big @sla Service level agreement (__@sla2 SLA__)
text @pct The system will be available 99.9% of the time
text @per Almost __@per2 perfect__?
--- @ask
# How much can it be down __@ask2 in a month__?
[left 38]
image clock 1:1 w=420
[right]
list plain
- @g1 __@g1 A second__?
- @g2 __@g2 A minute__?
- @g3 __@g3 An hour__?
- @g4 __@g4 A whole day__?
text @pay Bear Co. pays for that number, // and __@chk* somebody has to check it__
```

Bear Co. runs its order system [cloud] at a cloud provider. Their contract is called [sla] a service level agreement, or [sla2] {SLA|S L A}, and it says that the system will be available [pct] 99.9% of the time. [per] That sounds [per2] almost perfect. [ask] So how much time does it leave the provider [ask2] in a month? What's your guess? [g1] A second? [g2] A minute? [g3] An hour? [g4] A whole day? [pay] It's worth working out once, because Bear's paying for that number, and [chk] somebody has to check it. [title] In this video, we'll turn a percentage into minutes, test a month against the promise, and see which fix does the most for a bad number.

## Down to the last hour (zoom)

```screen
# Thirty days is __@tot 720 hours__
[left 38]
image calendar 1:1 w=420
[right]
list plain
- @tot __@tot2 720 hours__ in the month
- @pt × __@pt2 0.1%__ that the provider may miss
- @frac = ((@frac+0.3 0.72 hours))
--- @day
# 99.9% of a month leaves __@ti2* 43 minutes__
svg h=600
<path data-at="day" data-fx="fade" d="M1508 118H1560V296H0Q1404 288 1508 118Z" fill="var(--quiet)" fill-opacity="0.09" />
<path data-at="hour" data-fx="fade" d="M1495 368H1560V516H0Q1388.4 508 1495 368Z" fill="var(--quiet)" fill-opacity="0.09" />
<text x="0" y="28" font-weight="500">30 days</text><rect x="0" y="46" width="1560" height="72" fill="var(--building)" /><path d="M52 46v72M104 46v72M156 46v72M208 46v72M260 46v72M312 46v72M364 46v72M416 46v72M468 46v72M520 46v72M572 46v72M624 46v72M676 46v72M728 46v72M780 46v72M832 46v72M884 46v72M936 46v72M988 46v72M1040 46v72M1092 46v72M1144 46v72M1196 46v72M1248 46v72M1300 46v72M1352 46v72M1404 46v72M1456 46v72M1508 46v72" stroke="var(--ahead)" stroke-width="2" />
<rect data-at="day" data-fx="fade" x="1508" y="46" width="52" height="72" fill="var(--quiet)" />
<g data-at="day" data-fx="fade"><text x="0" y="278" font-weight="500" hl="day+0.3">The last day: 24 hours</text><rect x="0" y="296" width="1560" height="72" fill="var(--building)" /><path d="M65 296v72M130 296v72M195 296v72M260 296v72M325 296v72M390 296v72M455 296v72M520 296v72M585 296v72M650 296v72M715 296v72M780 296v72M845 296v72M910 296v72M975 296v72M1040 296v72M1105 296v72M1170 296v72M1235 296v72M1300 296v72M1365 296v72M1430 296v72M1495 296v72" stroke="var(--ahead)" stroke-width="2" /></g>
<rect data-at="hour" data-fx="fade" x="1495" y="296" width="65" height="72" fill="var(--quiet)" />
<g data-at="hour" data-fx="fade"><text x="0" y="498" font-weight="500" hl="hour+0.3">The last hour: 60 minutes</text><rect x="0" y="516" width="1560" height="84" fill="var(--building)" /><path d="M26 516v84M52 516v84M78 516v84M104 516v84M130 516v84M156 516v84M182 516v84M208 516v84M234 516v84M260 516v84M286 516v84M312 516v84M338 516v84M364 516v84M390 516v84M416 516v84M442 516v84M468 516v84M494 516v84M520 516v84M546 516v84M572 516v84M598 516v84M624 516v84M650 516v84M676 516v84M702 516v84M728 516v84M754 516v84M780 516v84M806 516v84M832 516v84M858 516v84M884 516v84M910 516v84M936 516v84M962 516v84M988 516v84M1014 516v84M1040 516v84M1066 516v84M1092 516v84M1118 516v84M1144 516v84M1170 516v84M1196 516v84M1222 516v84M1248 516v84M1274 516v84M1300 516v84M1326 516v84M1352 516v84M1378 516v84M1404 516v84M1430 516v84M1456 516v84M1482 516v84M1508 516v84M1534 516v84" stroke="var(--ahead)" stroke-width="2" /></g>
<rect data-at="min" data-hide="1" data-fx="sweep" x="442" y="516" width="1118" height="84" fill="var(--marker)" />
<g data-at="min" data-fx="fade"><text x="466" y="570" font-weight="500">43 minutes allowed</text></g>
```

Let's cut that month down. Thirty days, around the clock, [tot] is [tot2] 720 hours. The provider can miss [pt] [pt2] a tenth of 1%, and a tenth of 1% of 720 [frac] is 0.72 hours. [day] So it all fits in the last day, and [hour] in the last hour of the last day. And 0.72 of an hour [min] is about 43 minutes. That's everything the provider gets, [ti2] for the whole month. You could use it up with one bad software update.

## One more nine (nines)

```screen
# The more nines, __@n4* the less time down__
svg h=540
<text x="0" y="62" font-weight="500" data-at="n2" hl="n2">99%</text><bar x="260" y="16" width="1000" height="72" class="gray" data-at="n2" /><text x="1290" y="66" data-at="n2b" ring="n2b+0.2">7.2 hours</text>
<text x="0" y="212" font-weight="500" data-at="n3" hl="n3">99.9%</text><bar x="260" y="166" width="100" height="72" lines="7" class="green" data-at="n3" /><text x="404" y="216" data-at="n3b" ring="n3b+0.2">43 minutes</text>
<text x="0" y="362" font-weight="500" data-at="n4" hl="n4">99.99%</text><rect x="260" y="316" width="10" height="72" fill="var(--quiet)" data-at="n4" data-fx="fade" /><text x="404" y="366" data-at="n4b" ring="n4b+0.2">About 4 minutes</text>
<text x="0" y="500" class="ax">Time a system can be down in a 30-day month</text>
--- @same
# On paper, __@same2 they look the same__
buckets h=230
- @same ![office] 99% ;; Down for __@day1 most of a working day__
- @same ![hot-coffee] 99.99% ;; Down for __@tea1 a coffee break__
--- @nine
# Each extra nine __@cost* usually costs more__
[left 38]
image scale 1:1 w=460
[right]
text @nine One more nine takes away // __@nine2 nine tenths of the time that is left__
text @need Ask __@need2 what the system needs__, // before you pay for it
--- @yr
# What the percentage __@ti2=yellow doesn't say__
stack max=9 99.9% of a year allows
- @y1 green 8.76 __@y1b 8.76 hours__
stack max=9 It could be one outage
- @y2 dark 8 __@y2b=yellow 8 hours__
stack max=9 Bear Co. can wait
- @y3 gray 4 __@y3b 4 hours__
--- @y4
# So the contract needs __@y4b two numbers__
table In the contract | What it controls
- @y5 __@y5b The percentage__ | @y5 All the downtime, added up
- @y6 __@y6b* The longest outage__ | @y6 The worst single one
```

It helps to know the neighbors, too. [n2] At 99%, a system can be down for [n2b] 7.2 hours a month. [n3] At 99.9, it's [n3b] 43 minutes. [n4] And at 99.99, it's [n4b] about four. [same] So 99 and 99.99 look [same2] nearly the same on paper, and one is [day1] most of a working day, while the other is [tea1] a coffee break. [nine] Each extra nine takes away [nine2] nine tenths of the time that's left. That's why each one usually [cost] costs more, and why you ask [need] what [need2] a system needs before you pay for it. [pause 0.8] [yr] There's also something that the percentage [ti2] doesn't say. Over a whole year, 99.9% allows [y1] [y1b] 8.76 hours. That could be a few minutes at a time, or [y2] it could be [y2b] one outage of 8 hours. The promise would still be kept. But say that Bear can only wait for [y3] [y3b] 4 hours. Then that one outage is a disaster. [y4] So the contract needs [y4b] two numbers: [y5] [y5b] the percentage, and [y6] [y6b] the longest that any one outage may last. Ask for both of them.

## The month that went wrong (test)

```screen
# The last day of the month, and __@a2z=yellow the system stops__
[left 38]
image unplugged 1:1 w=440
[right]
big Bear Co. is closing its books
text @a2z The order system is down __@a2y for two hours__
text @did Did the provider __@did2 keep its promise__?
--- @a1z
# __@b1z Divide__ by the time that was agreed
table Bear Co.'s order system | Hours
- @a1 Agreed service time | __@a1 720__
- @a2 Down at month end | __@a2=black (2)__
- @a3 (total) Available | __@a3 718__
eq @b1 718 | @b1b ÷ 720 | @b2 = ((@b2+0.3 99.72%))
--- @b3
# The promise was 99.9%, so __@b3b=yellow* the provider missed it__
buckets h=230
- @b4 ![megaphone] What the report says ;; Up more than __@b4b 99%__ of the time
- @b5 ![calculator-tape] What you work out ;; __@b6* 99.72%__, and that is a miss
--- @log
# Check __@log2 the hours__, too
[left 38]
image phonecall 1:1 w=440
[right]
big @own __@own2 Bear Co. has a list of its own__
text @own When people called for help, and when it worked again
text @mis If the report __@mis2=yellow leaves out an outage__, // the percentage is wrong from the start
```

Now let's test a real month. On the last day, while Bear was closing its books, the order system went down [a2z] for [a2y] two hours. [did] Did the provider [did2] keep its promise? [a1z] Start with the agreed service time, [a1] which is 720 hours. Take away [a2] the two hours. [a3] That leaves 718. [b1] Then [b1z] divide [b1b] by the agreed time, [b2] and it's 99.72%. [b3] So the provider [b3b] missed it. One bad morning did that, and the other 29 days were perfect. Now, the provider's report might say [b4] that the system was up [b4b] more than 99% of the time. That's true, and it doesn't tell you that they missed. So [b5] take the hours, and [b6] do the division yourself. [pause 0.8] [log] And check [log2] the hours, too. The report comes from the provider. But [own] Bear has [own2] a list of its own, because people call for help when a system stops. Compare the two. [mis] If the report [mis2] leaves out an outage, the percentage is wrong before anybody divides.

## Only the agreed hours count (hours)

```screen
# Payroll promises __@h99 99%__, on workdays from 8 to 6
svg h=400
<text x="250" y="36" text-anchor="middle">Mon</text><rect x="165" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="455" y="36" text-anchor="middle">Tue</text><rect x="370" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="660" y="36" text-anchor="middle">Wed</text><rect x="575" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="865" y="36" text-anchor="middle">Thu</text><rect x="780" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1070" y="36" text-anchor="middle">Fri</text><rect x="985" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1275" y="36" text-anchor="middle">Sat</text><rect x="1190" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1480" y="36" text-anchor="middle">Sun</text><rect x="1395" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<g data-at="hrs"><rect x="165" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="370" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="575" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="780" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="985" y="168" width="170" height="135" fill="var(--ahead)" /></g>
<text x="0" y="182" class="ax" data-at="hrs" hl="h86">8 a.m.</text><text x="0" y="315" class="ax" data-at="hrs" hl="h86">6 p.m.</text>
text @ten __@ten2 10 hours__ a day × __@ten3 20 workdays__ = __@ten4 200 hours__ a month
--- @tw
# It went down __@tw2 twice__
svg h=400
<text x="250" y="36" text-anchor="middle">Mon</text><rect x="165" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="455" y="36" text-anchor="middle">Tue</text><rect x="370" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="660" y="36" text-anchor="middle">Wed</text><rect x="575" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="865" y="36" text-anchor="middle">Thu</text><rect x="780" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1070" y="36" text-anchor="middle">Fri</text><rect x="985" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1275" y="36" text-anchor="middle">Sat</text><rect x="1190" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<text x="1480" y="36" text-anchor="middle">Sun</text><rect x="1395" y="60" width="170" height="324" fill="var(--building)" fill-opacity="0.45" />
<g><rect x="165" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="370" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="575" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="780" y="168" width="170" height="135" fill="var(--ahead)" /><rect x="985" y="168" width="170" height="135" fill="var(--ahead)" /></g>
<text x="0" y="182" class="ax">8 a.m.</text><text x="0" y="315" class="ax">6 p.m.</text>
<g data-at="tue"><rect x="370" y="195" width="170" height="40.5" fill="var(--text)" /></g><text x="455" y="349" text-anchor="middle" data-at="tue" hl="tue2">3 hours</text>
<g data-at="sun"><rect x="1395" y="141" width="170" height="81" fill="var(--text)" /></g><text x="1480" y="349" text-anchor="middle" data-at="sun" hl="sun2">6 hours</text>
text @kep Did it __@kep2 keep the promise__?
--- @done
# Nobody promised __@nos=yellow Sunday__
stack max=200 Agreed hours in the month
- @d1 green 197 __@d1b 197 hours__ available
- @d0 dark 3 3 down
eq @d1b 197 ÷ 200 | @d2 = ((@d2+0.3 98.5%))
text @d3 It promised 99%, so __@d3b=yellow* it missed__
--- @d4
# Divide by the wrong hours, and __@d4b=yellow it looks kept__
table Divide by | You get | Kept?
- @d4 All 720 hours in the month | @d4c __@d4c=yellow 99.6%__ | @d4d Yes, it seems
- @d5 The 200 agreed hours | @d5 __@d5 98.5%__ | @d5b __@d5b* No__
--- @cnt
# Then read __@cnt2 what counts as down__
list numbers
- @c1 Is a system that is __@c1b too slow to use__ down?
- @c2 Is __@c2b planned maintenance__ left out?
- @c3 Does the clock start when it breaks, // or __@c3b when you report it__?
```

Bear's payroll software comes from another company, and that contract's different. [hrs] It promises [h99] 99%, but only [h86] from 8 to 6, Monday to Friday. [ten] That's [ten2] ten hours a day for [ten3] 20 workdays, so [ten4] 200 hours in the month. [tw] It went down [tw2] twice. [tue] Once on a Tuesday, for [tue2] three hours, [sun] and once on a Sunday, for [sun2] six hours of maintenance. [kep] Did it [kep2] keep the promise? [pause 1.5] [done] Nobody promised you [nos] Sunday, so those six hours don't count. [d0] The three on Tuesday do. [d1] So it was there for [d1b] 197 of the 200 hours, [d2] and that's 98.5%. [d3] It promised 99, [d3b] so it missed. [d4] Now, if you divided by the whole month, 720 hours, you got [d4c] 99.6%, [d4d] and you just let [d4b] a broken promise go by. So before you divide anything, [d5] read which hours [d5b] were agreed. [pause 0.8] [cnt] And read [cnt2] what counts as down. [c1] Say that the system runs, but it's [c1b] too slow to use. Is that down? [c2] Is [c2b] planned maintenance left out, even in working hours? [c3] And does the clock start when the system breaks, or [c3b] when you report it? Contracts differ on all three.

## How often, and how long (runs)

```screen
# Bear Co.'s shipping system: __@h100y 100 hours__ down in a year
svg h=170
<rect x="0" y="60" width="1560" height="84" fill="var(--building)" data-at="own" /><text x="0" y="36" data-at="own" hl="own2">2,000 hours of service</text>
<g data-at="fails"><rect x="148.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="304.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="460.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="616.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="772.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="928.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="1084.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="1240.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="1396.2" y="60" width="7.8" height="84" fill="var(--text)" /><rect x="1552.2" y="60" width="7.8" height="84" fill="var(--text)" /></g><text x="1560" y="36" text-anchor="end" data-at="fails" hl="h100">10 failures, 100 hours down</text>
text @avg Take one average failure: __@avg2 1,900 hours__ running ÷ __@avg3 10 failures__
--- @up
# One bad number __@ti1 has two parts__
svg h=190
<rect x="0" y="0" width="1482" height="90" fill="var(--building)" data-at="up" /><text x="24" y="57" font-weight="500" data-at="up" hl="up+0.3">190 hours running</text>
<rect x="1482" y="0" width="78" height="90" fill="var(--text)" data-at="fix" /><text x="1458" y="57" text-anchor="end" font-weight="500" data-at="fix" hl="fix+0.3">10 hours to repair</text>
<text x="0" y="146" data-at="mtbf!" hl="mtbf+0.3">Mean time between failures (MTBF)</text><text x="1560" y="146" text-anchor="end" data-at="mttr!" hl="mttr+0.3">Mean time to repair (MTTR)</text>
<text x="0" y="190" class="ax" data-at="long!" hl="long+0.3">You want it long</text><text x="1560" y="190" text-anchor="end" class="ax" data-at="short!" hl="short+0.3">You want it short</text>
eq @div 190 ÷ __@div1 200__ | @div2 = ((@div2+0.3 95%))
```

Knowing that a system missed its number doesn't tell you what to fix. So let's take one that Bear runs itself. [own] Its shipping system was supposed to run for [own2] 2,000 hours this year. [fails] It failed ten times, and it was down for [h100] [h100y] 100 of those hours. [avg] Now look at one average failure. It ran [avg2] 1,900 hours between [avg3] ten failures, [up] so it runs for 190 hours, [ti1] and then it breaks. That's [mtbf] the mean time between failures, or MTBF, and you want it [long] to be long. [fix] Then somebody spends 10 hours getting it back. That's [mttr] the mean time to repair, or {MTTR|M T T R}, and you want it [short] to be short. [div] Put them together, 190 [div1] out of 200, [div2] and the system's available 95% of the time.

## Where to spend the money (ways)

```screen
# Halve the repair, or double the time __@ti1 between failures__
table The change | Runs for | Repair | Available
- @w0 Today | 190 hours | 10 hours | __@w0b 95.0%__
- @w1 __@w1a Fail half as often__ | __@w1c 380 hours__ | __@w1d=black 10 hours__ | @w1b __@w1b 97.4%__
- @w2 __@w2a Repair in half the time__ | 190 hours | __@w2a=black 5 hours__ | @w2b __@w2b 97.4%__
- @w3 __@w3a Repair in 2 hours__ | 190 hours | __@w3a=black 2 hours__ | @w3b __@w3b* 99.0%__
text @eqq Half the repair time is worth as much as __@eqq2 twice the time between failures__
--- @how
# Two ways to __@ti2 get a better number__
buckets h=200
- @f ![test-the-lock] To fail less often
  - @f1 Better hardware
  - @f2 __@f2b Redundant parts__, already running
  - @f3 Careful changes
- @q ![truck-repair] To repair faster
  - @q1 An alert, right away
  - @q2 Spare parts and written steps
  - @q3 __@q3b A second server__ that takes over
--- @mon
# Every hour down costs Bear Co. __@m500 $500__
table One year | Hours down | It saves | It costs
- @p0 Today | __@p0b 100__ | |
- @p1 Better hardware, __@p1a 5 failures__ | @p1b __@p1b 50__ | @p1c __@p1c $25,000__ | @p1d __@p1d=yellow $30,000__
- @p2 A second server, __@p2a 2-hour repairs__ | @p2b __@p2b 20__ | @p2c __@p2c* $40,000__ | @p2d __@p2d* $15,000__
text @best __@best2* The second server__ is the better buy
```

[w0] So Bear wants something better than [w0b] 95. What should it pay for? [w1] It could make the system [w1a] fail half as often. Then it runs for [w1c] 380 hours, and the repair still takes [w1d] 10. That comes to [w1b] 97.4%. [w2] Or it could leave the failures alone, and repair them [w2a] in half the time. That's [w2b] 97.4%, too. It's exactly the same. [eqq] So cutting the repair in half is worth as much as [eqq2] [ti1] doubling the time between failures. [w3] And if Bear could get the repair down to [w3a] two hours, it'd be at [w3b] 99%, with a system that breaks just as often as it does today. [how] So [ti2] which one's cheaper? [f] To fail less often, you buy [f1] better hardware, and [f2] [f2b] redundant parts, which are extra ones that are already running, [f3] and you're careful with every change. [q] To repair faster, you need [q1] someone to hear about it right away, [q2] a spare part, with the steps written down, [q3] or [q3b] a second server that takes over by itself. Often, that's the one that costs less. [pause 0.8] [mon] Let's put money on it. Say that every hour down costs Bear [m500] $500. [p0] Today, it's down for [p0b] 100 hours a year. [p1] With better hardware, it would fail [p1a] five times, so it's down for [p1b] 50. That saves [p1c] $25,000, [p1d] and say that it costs 30,000. [p2] With a second server, it still fails ten times, but each one takes [p2a] 2 hours. That's [p2b] 20 hours down. It saves [p2c] $40,000, and [p2d] it costs 15,000. [best] So Bear should buy [best2] the second server.

## Before you trust a percentage (recap)

```screen
# Turn the percentage __@ti1 back into time__
recap
- @r1 :file-text: What the promise allows | @r1b __@r1c* The agreed hours__ × what it may miss
- @r2 :calendar-check: What really happened | @r2b Hours available ÷ __@r2c* the same hours__
- @r3 :wrench: What to fix | @r3b __@r3c* How often__ it fails, or __@r3d* how long__ it takes
```

Whenever somebody gives you a percentage, turn it [ti1] back into time. [r1] Find what the promise allows, [r1b] from [r1c] the hours that were agreed. [r2] Test the month [r2b] with [r2c] the same hours, and count only the downtime that falls inside them. [r3] And if it's not good enough, split it into [r3b] [r3c] how often the system fails and [r3d] how long the repair takes, and see which one's cheaper to change.

## Where to go next (outro)

[links] A string of nines sounds good, so ask two things about it. Nines of which hours? And how many minutes does that leave? [pause 0.8] [next] In the next video, we'll put this whole unit to work on one bad day. Water comes into a server room, and we'll work out what's lost, when it's back, and which promises are broken.
