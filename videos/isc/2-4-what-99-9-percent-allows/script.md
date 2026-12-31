---
number: 2.4
title: What 99.9 percent allows
subtitle: How long a system can be down before a promise is broken
bear: pie
question: MCQ-ISC-00070
links: Availability: the chapter, its practice questions, and a simulation
---

## Almost perfect (hook)

```screen
# The contract says 99.9%: how long can it be down?
[left 50]
image alarm-watch 1:1 w=430
[right]
cap @ask Your guess, in a month
list plain
- @g1 A second
- @g2 A minute
- @g3 An hour
- @g4 A day
```

Bear Co. runs its order system at a cloud provider. Their contract is called a service level agreement, or {SLA|S L A}, and it says that the system will be available 99.9% of the time. That sounds almost perfect. So how much time does it leave the provider [ask] in a month? What's your guess? [g1] A second? [g2] A minute? [g3] An hour? [g4] A whole day? It's worth working out once, because Bear's paying for that number, and somebody has to check it. [title] In this video, we'll turn a percentage into minutes, test a month against the promise, and see which fix does the most for a bad number.

## Down to the last hour (zoom)

```screen
# 99.9% of a month leaves 43 minutes
svg h=600
<path data-at="day" data-fx="fade" d="M1624.0 118H1680V296H0Q1510 288 1624.0 118Z" fill="var(--quiet)" fill-opacity="0.09" />
<path data-at="hour" data-fx="fade" d="M1610.0 368H1680V516H0Q1497 508 1610.0 368Z" fill="var(--quiet)" fill-opacity="0.09" />
<g data-at="month" data-fx="fade"><text x="0" y="28" font-weight="500">30 days</text><rect x="0" y="46" width="1680" height="72" fill="var(--building)" /><path d="M56.0 46V118M112.0 46V118M168.0 46V118M224.0 46V118M280.0 46V118M336.0 46V118M392.0 46V118M448.0 46V118M504.0 46V118M560.0 46V118M616.0 46V118M672.0 46V118M728.0 46V118M784.0 46V118M840.0 46V118M896.0 46V118M952.0 46V118M1008.0 46V118M1064.0 46V118M1120.0 46V118M1176.0 46V118M1232.0 46V118M1288.0 46V118M1344.0 46V118M1400.0 46V118M1456.0 46V118M1512.0 46V118M1568.0 46V118M1624.0 46V118" stroke="var(--ahead)" stroke-width="2" /></g>
<g data-at="tot" data-fx="fade"><text x="170" y="28" class="ax">720 hours</text></g><g data-at="frac" data-fx="fade"><text x="1680" y="28" text-anchor="end">0.1%: 0.72 hours</text></g>
<rect data-at="day" data-fx="fade" x="1624.0" y="46" width="56.0" height="72" fill="var(--quiet)" />
<g data-at="day" data-fx="fade"><text x="0" y="278" font-weight="500">The last day: 24 hours</text><rect x="0" y="296" width="1680" height="72" fill="var(--building)" /><path d="M70.0 296V368M140.0 296V368M210.0 296V368M280.0 296V368M350.0 296V368M420.0 296V368M490.0 296V368M560.0 296V368M630.0 296V368M700.0 296V368M770.0 296V368M840.0 296V368M910.0 296V368M980.0 296V368M1050.0 296V368M1120.0 296V368M1190.0 296V368M1260.0 296V368M1330.0 296V368M1400.0 296V368M1470.0 296V368M1540.0 296V368M1610.0 296V368" stroke="var(--ahead)" stroke-width="2" /></g>
<rect data-at="hour" data-fx="fade" x="1610.0" y="296" width="70.0" height="72" fill="var(--quiet)" />
<g data-at="hour" data-fx="fade"><text x="0" y="498" font-weight="500">The last hour: 60 minutes</text><rect x="0" y="516" width="1680" height="84" fill="var(--building)" /><path d="M28.0 516V588M56.0 516V588M84.0 516V588M112.0 516V588M140.0 516V588M168.0 516V588M196.0 516V588M224.0 516V588M252.0 516V588M280.0 516V588M308.0 516V588M336.0 516V588M364.0 516V588M392.0 516V588M420.0 516V588M448.0 516V588M476.0 516V588M504.0 516V588M532.0 516V588M560.0 516V588M588.0 516V588M616.0 516V588M644.0 516V588M672.0 516V588M700.0 516V588M728.0 516V588M756.0 516V588M784.0 516V588M812.0 516V588M840.0 516V588M868.0 516V588M896.0 516V588M924.0 516V588M952.0 516V588M980.0 516V588M1008.0 516V588M1036.0 516V588M1064.0 516V588M1092.0 516V588M1120.0 516V588M1148.0 516V588M1176.0 516V588M1204.0 516V588M1232.0 516V588M1260.0 516V588M1288.0 516V588M1316.0 516V588M1344.0 516V588M1372.0 516V588M1400.0 516V588M1428.0 516V588M1456.0 516V588M1484.0 516V588M1512.0 516V588M1540.0 516V588M1568.0 516V588M1596.0 516V588M1624.0 516V588M1652.0 516V588" stroke="var(--ahead)" stroke-width="2" /></g>
<rect data-at="min" data-hide="1" data-fx="sweep" x="470" y="516" width="1210" height="84" fill="var(--marker)" />
<g data-at="min" data-fx="fade"><text x="494" y="570" font-weight="500">43 minutes allowed</text></g>
```

Let's cut that month down. [month] Thirty days, around the clock, [tot] is 720 hours. The provider can miss a tenth of 1%, [frac] and a tenth of 1% of 720 is 0.72 hours. So it all fits in the last day, [day] and in the last hour of the last day. [hour] And 0.72 of an hour [min] is about 43 minutes. That's everything the provider gets, for the whole month. You could use it up with one bad software update.

## One more nine (nines)

```screen
# Each nine takes away most of the time that's left
svg h=520
<g data-at="n2" data-fx="fade"><text x="0" y="62" font-weight="500">99%</text></g><g data-at="n2"><bar x="260" y="16" width="1140" height="72" class="gray" /></g><g data-at="n2" data-fx="fade"><text x="1430" y="66">7.2 hours</text></g>
<g data-at="n3" data-fx="fade"><text x="0" y="212" font-weight="500">99.9%</text></g><g data-at="n3"><bar x="260" y="166" width="114" height="72" lines="8" class="green" /></g><g data-at="n3" data-fx="fade"><text x="404" y="216">43 minutes</text></g>
<g data-at="n4" data-fx="fade"><text x="0" y="362" font-weight="500">99.99%</text><rect x="260" y="316" width="11" height="72" fill="var(--quiet)" /><text x="404" y="366">About 4 minutes</text></g>
<g data-at="n2" data-fx="fade"><text x="0" y="488" class="ax">Time a system can be down in a 30-day month</text></g>
text @cost Each extra nine usually costs more
```

It helps to know the neighbors, too. [n2] At 99%, a system can be down for 7.2 hours a month. [n3] At 99.9, it's 43 minutes. [n4] And at 99.99, it's about four. So 99 and 99.99 look nearly the same on paper, and one is most of a working day, while the other is a coffee break. Each extra nine takes away nine tenths of the time that's left. [cost] That's why each one usually costs more, and why you ask what a system needs before you pay for it.

## The month that went wrong (test)

```screen
# One bad morning broke the promise
[left 68]
table Bear's order system | Hours
- @a1 Agreed service time | 720
- @a2 Down at month end | (2)
- @a3 (total) Available | 718
eq @b1 718 | ÷ 720 | @b2 = **99.72%**
note @b3 The promise was 99.9%, so the provider missed it ;; @b4 "More than 99%" is true, and it hides that
[right]
image cloud-shared-layers 1:1 w=370
```

Now let's test a real month. On the last day, while Bear was closing its books, the order system went down [a2] for two hours. Did the provider keep its promise? Start with the agreed service time, [a1] which is 720 hours. Take away the two hours. [a3] That leaves 718. [b1] Then divide by the agreed time, [b2] and it's 99.72%. [b3] So the provider missed it. One bad morning did that, and the other 29 days were perfect. Now, the provider's report might say [b4] that the system was up more than 99% of the time. That's true, and it doesn't tell you that they missed. So take the hours, and do the division yourself.

## Only the agreed hours count (hours)

```screen
# Payroll promises 99%, workdays from 8 to 6
svg h=430
<g data-at="hrs" data-fx="fade"><text x="280" y="36" text-anchor="middle">Mon</text><text x="492" y="36" text-anchor="middle">Tue</text><text x="704" y="36" text-anchor="middle">Wed</text><text x="916" y="36" text-anchor="middle">Thu</text><text x="1128" y="36" text-anchor="middle">Fri</text><text x="1340" y="36" text-anchor="middle">Sat</text><text x="1552" y="36" text-anchor="middle">Sun</text></g>
<g data-at="hrs" data-fx="fade"><rect x="190" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="402" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="614" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="826" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="1038" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="1250" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /><rect x="1462" y="60" width="180" height="324" fill="var(--building)" fill-opacity="0.45" /></g>
<g data-at="hrs" data-fx="fade"><rect x="190" y="168.0" width="180" height="135.0" fill="var(--ahead)" /><rect x="402" y="168.0" width="180" height="135.0" fill="var(--ahead)" /><rect x="614" y="168.0" width="180" height="135.0" fill="var(--ahead)" /><rect x="826" y="168.0" width="180" height="135.0" fill="var(--ahead)" /><rect x="1038" y="168.0" width="180" height="135.0" fill="var(--ahead)" /><text x="0" y="182.0" class="ax">8 a.m.</text><text x="0" y="315.0" class="ax">6 p.m.</text></g>
<g data-at="tue" data-fx="fade"><rect x="402" y="195.0" width="180" height="40.5" fill="var(--text)" /><text x="492" y="343.0" text-anchor="middle">3 hours</text></g>
<g data-at="sun" data-fx="fade"><rect x="1462" y="141.0" width="180" height="81.0" fill="var(--text)" /><text x="1552" y="343.0" text-anchor="middle">6 hours</text></g>
countdown Did the provider keep its promise?
--- @done
# Sunday is outside the agreement
[left 66]
stack max=200 Agreed hours in the month
- gray 197 197 hours available
- dark 3 3 down
eq @d1 197 ÷ 200 | @d2 = **98.5%**
note @d3 The promise was 99%, so the provider missed it ;; @d4 Divide by 720 hours, and it looks like 99.6%
[right]
image cloud-desk 1:1 w=370
```

Bear's payroll software comes from another company, and that contract's different. [hrs] It promises 99%, but only from 8 to 6, Monday to Friday. That's ten hours a day for 20 workdays, so 200 hours in the month. It went down twice. [tue] Once on a Tuesday, for three hours, [sun] and once on a Sunday, for six hours of maintenance. Did it keep the promise? [stop] Stop the video here, and work it out. [pause 8] [done] Nobody promised you Sunday, so those six hours don't count. The three on Tuesday do. [d1] So it was there for 197 of the 200 hours, [d2] and that's 98.5%. [d3] It promised 99, so it missed. [d4] Now, if you divided by the whole month, 720 hours, you got 99.6%, and you just let a broken promise go by. So before you divide anything, read which hours were agreed.

## How often, and how long (runs)

```screen
# One bad number has two parts
svg h=430
<g data-at="own" data-fx="fade"><rect x="0" y="60" width="1680" height="84" fill="var(--building)" /></g>
<g data-at="fails" data-fx="fade"><rect x="159.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="327.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="495.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="663.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="831.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="999.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="1167.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="1335.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="1503.6" y="60" width="8.4" height="84" fill="var(--text)" /><rect x="1671.6" y="60" width="8.4" height="84" fill="var(--text)" /></g>
<g data-at="own" data-fx="fade"><text x="0" y="36">2,000 hours of service</text></g><g data-at="fails" data-fx="fade"><text x="1680" y="36" text-anchor="end">10 failures, 100 hours down</text></g>
<path data-at="avg" data-fx="fade" d="M0 144H168L1680 284H0Z" fill="var(--quiet)" fill-opacity="0.09" />
<g data-at="avg" data-fx="fade"><rect x="0" y="284" width="1596" height="84" fill="var(--building)" /></g>
<g data-at="up" data-fx="fade"><text x="24" y="338" font-weight="500">190 hours running</text><text x="0" y="424" class="ax">MTBF: mean time between failures</text></g>
<g data-at="fix" data-fx="fade"><rect x="1596" y="284" width="84" height="84" fill="var(--text)" /><text x="1572" y="338" text-anchor="end" font-weight="500">10 hours to repair</text><text x="1680" y="424" text-anchor="end" class="ax">MTTR: mean time to repair</text></g>
eq @div 190 ÷ (190 + 10) | @div2 = **95%**
```

Knowing that a system missed its number doesn't tell you what to fix. So let's take one that Bear runs itself. [own] Its shipping system was supposed to run for 2,000 hours this year. [fails] It failed ten times, and it was down for 100 of those hours. Now look at one average failure. [avg] It ran 1,900 hours between ten failures, [up] so it runs for 190 hours, and then it breaks. That's the mean time between failures, or MTBF, and you want it to be long. [fix] Then somebody spends 10 hours getting it back. That's the mean time to repair, or {MTTR|M T T R}, and you want it to be short. [div] Put them together, 190 out of 200, [div2] and the system's available 95% of the time.

## Where to spend the money (ways)

```screen
# Halve the repair, or double the time between failures
table What Bear could do | Runs for | Repair | Available
- @w0 Today | 190 | 10 | 95.0%
- @w1 Fail half as often | 380 | 10 | @w1b 97.4%
- @w2 Repair in half the time | 190 | 5 | @w2b 97.4%
- @w3 (hl@w3b) Repair in 2 hours | 190 | 2 | @w3b 99.0%
small Hours, except the last column
--- @how
# Faster repairs are often the cheaper fix
buckets h=180
- @f ![disaster-hot-site] To fail less often
  - @f1 Better hardware
  - @f2 Redundant parts
  - @f3 Careful changes
- @q ![servers] To repair faster
  - @q1 An alert, right away
  - @q2 Spare parts and written steps
  - @q3 A second server that takes over
```

[w0] So Bear wants something better than 95. What should it pay for? [w1] It could make the system fail half as often. Then it runs for 380 hours, and the repair still takes 10. [w1b] That comes to 97.4%. [w2] Or it could leave the failures alone, and repair them in half the time. [w2b] That's 97.4%, too. It's exactly the same. So cutting the repair in half is worth as much as doubling the time between failures. [w3] And if Bear could get the repair down to two hours, [w3b] it'd be at 99%, with a system that breaks just as often as it does today. [how] So which one's cheaper? [f] To fail less often, you buy [f1] better hardware, [f2] and redundant parts, which are extra ones that are already running, [f3] and you're careful with every change. [q] To repair faster, you need [q1] someone to hear about it right away, [q2] a spare part, with the steps written down, [q3] or a second server that takes over by itself. Often, that's the one that costs less.

## Before you trust a percentage (recap)

```screen
# Check the hours, and then split the number
[left 66]
recap
- @r1 What the promise allows | Agreed hours × (100% - promise)
- @r2 What really happened | Hours available ÷ hours agreed
- @r3 What to fix | MTBF ÷ (MTBF + MTTR)
[right]
image data-center 1:1 w=360
```

Whenever somebody gives you a percentage, turn it back into time. [r1] Find what the promise allows, from the hours that were agreed. [r2] Test the month with the same hours, and count only the downtime that falls inside them. [r3] And if it's not good enough, split it into how often the system fails and how long the repair takes, and see which one's cheaper to change.

## One from the book (question)

Here's one from the chapter. Kodiak's warehouse system is available 98% of the time, and you've got four ways to improve it. There's a fast way through this one, if you remember what halving the repair is worth. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Halving the repair is worth doubling the MTBF
[left 45]
table MTBF | MTTR | Available
- @c0 490 | 10 | 98.0%
- @c1 990 | 10 | 99.0%
- @c2 490 | 4 | **99.2%**
- @c3 740 | 10 | 98.7%
- @c4 490 | 7 | 98.6%
[right]
answers
- @x1 Raise the MTBF from 490 to 990 hours
- @ok Cut the MTTR from 10 to 4 hours
- @x2 Raise the MTBF from 490 to 740 hours
- @x3 Cut the MTTR from 10 to 7 hours
```

[c0] Today, it runs for 490 hours, and it takes 10 to repair. Cutting the repair to five would be the same as doubling the 490, to 980. [c1] So the biggest number on the page, 990, is about as good as a repair of five hours. It gets you to 99.0%. [c2] And one of these gets the repair down to four. That's 490 divided by 494, or 99.2%. [ok] So that's the one. [x1] If you picked 990, you went for the biggest change in hours, and it comes in second. [c3] [x2] Going to 740 is only half again as long, so it gets you to 98.7. [c4] [x3] And a repair of seven hours is about the same, at 98.6.

## Where to go next (outro)

A string of nines sounds good, so ask two things about it. Nines of which hours? And how many minutes does that leave? [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on uptime. [next] In the next video, we'll put this whole unit to work on a simulation. There's an online grocer, with three backup schedules, and you have to say which recovery objectives each one meets. [date] See you there.
