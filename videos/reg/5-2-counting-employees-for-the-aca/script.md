---
number: 5.2
title: Counting employees for // the Affordable Care Act
subtitle: When 42 employees count as 52
bear: coffee
---

## 42, or 52? (hook)

```screen
[left 46]
image cafe-counter 4:3 ;; Three bears in aprons behind a busy café counter, one making coffee, one at the till, and one handing a cup to a customer
[right]
# Is Koala under the limit?
table
- @ft Full-time employees | 42
- @pt Part-time employees | 24
- @ru The rule starts at | 50
- (total) @co! Koala's count | 52
```

Koala Inc. runs a few cafés. [ft] In 2025, it had 42 full-time employees, [pt] and 24 people who worked part-time. Now, the Affordable Care Act has a rule about health coverage, and it's for employers with at least [ru] 50 full-time employees. Koala has 42. So it can forget about this rule, right? It can't. [co] For this law, Koala's count is 52. [title] In this video, you'll count employees the way the law does, and then see what it can cost to miss it.

## Which year to count (year)

```screen
# Count last year to know about this year
timeline 0..2 pad=20
- @a span gray 0..1 2025: count every month
- @b span green 1..2 2026: large employer, or not
- @c 1 January 2, 2026 ;; Koala lets 10 people go
text @d The count was over by then, so ==@e 2026 does not change==
```

Start with the year. You don't count the employees that a company has today. [a] You look back at the prior calendar year, and you count every month of it. [b] That decides the whole of this year. If the count is 50 or more, the company is called an applicable large employer, and the rule applies. [c] So say that Koala lets 10 people go on January 2, 2026. Does that get it out? [d] No. The count for 2026 was over on December 31. [e] Koala's cuts won't matter until somebody counts for 2027.

## The full-time people (full)

```screen
# Koala starts out 8 short of 50
svg h=346
<rect x="0" y="0" width="98" height="58" fill="var(--track)" />
<rect x="112" y="0" width="98" height="58" fill="var(--track)" />
<rect x="224" y="0" width="98" height="58" fill="var(--track)" />
<rect x="336" y="0" width="98" height="58" fill="var(--track)" />
<rect x="448" y="0" width="98" height="58" fill="var(--track)" />
<rect x="560" y="0" width="98" height="58" fill="var(--track)" />
<rect x="672" y="0" width="98" height="58" fill="var(--track)" />
<rect x="784" y="0" width="98" height="58" fill="var(--track)" />
<rect x="896" y="0" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="0" width="98" height="58" fill="var(--track)" />
<rect x="0" y="72" width="98" height="58" fill="var(--track)" />
<rect x="112" y="72" width="98" height="58" fill="var(--track)" />
<rect x="224" y="72" width="98" height="58" fill="var(--track)" />
<rect x="336" y="72" width="98" height="58" fill="var(--track)" />
<rect x="448" y="72" width="98" height="58" fill="var(--track)" />
<rect x="560" y="72" width="98" height="58" fill="var(--track)" />
<rect x="672" y="72" width="98" height="58" fill="var(--track)" />
<rect x="784" y="72" width="98" height="58" fill="var(--track)" />
<rect x="896" y="72" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="72" width="98" height="58" fill="var(--track)" />
<rect x="0" y="144" width="98" height="58" fill="var(--track)" />
<rect x="112" y="144" width="98" height="58" fill="var(--track)" />
<rect x="224" y="144" width="98" height="58" fill="var(--track)" />
<rect x="336" y="144" width="98" height="58" fill="var(--track)" />
<rect x="448" y="144" width="98" height="58" fill="var(--track)" />
<rect x="560" y="144" width="98" height="58" fill="var(--track)" />
<rect x="672" y="144" width="98" height="58" fill="var(--track)" />
<rect x="784" y="144" width="98" height="58" fill="var(--track)" />
<rect x="896" y="144" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="144" width="98" height="58" fill="var(--track)" />
<rect x="0" y="216" width="98" height="58" fill="var(--track)" />
<rect x="112" y="216" width="98" height="58" fill="var(--track)" />
<rect x="224" y="216" width="98" height="58" fill="var(--track)" />
<rect x="336" y="216" width="98" height="58" fill="var(--track)" />
<rect x="448" y="216" width="98" height="58" fill="var(--track)" />
<rect x="560" y="216" width="98" height="58" fill="var(--track)" />
<rect x="672" y="216" width="98" height="58" fill="var(--track)" />
<rect x="784" y="216" width="98" height="58" fill="var(--track)" />
<rect x="896" y="216" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="216" width="98" height="58" fill="var(--track)" />
<rect x="0" y="288" width="98" height="58" fill="var(--track)" />
<rect x="112" y="288" width="98" height="58" fill="var(--track)" />
<rect x="224" y="288" width="98" height="58" fill="var(--track)" />
<rect x="336" y="288" width="98" height="58" fill="var(--track)" />
<rect x="448" y="288" width="98" height="58" fill="var(--track)" />
<rect x="560" y="288" width="98" height="58" fill="var(--track)" />
<rect x="672" y="288" width="98" height="58" fill="var(--track)" />
<rect x="784" y="288" width="98" height="58" fill="var(--track)" />
<rect x="896" y="288" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="288" width="98" height="58" fill="var(--track)" />
<column x="0" y="0" width="98" height="58" class="gray" data-at="full+0.00" data-fx="fade" data-d="0.3" />
<column x="112" y="0" width="98" height="58" class="gray" data-at="full+0.03" data-fx="fade" data-d="0.3" />
<column x="224" y="0" width="98" height="58" class="gray" data-at="full+0.06" data-fx="fade" data-d="0.3" />
<column x="336" y="0" width="98" height="58" class="gray" data-at="full+0.09" data-fx="fade" data-d="0.3" />
<column x="448" y="0" width="98" height="58" class="gray" data-at="full+0.12" data-fx="fade" data-d="0.3" />
<column x="560" y="0" width="98" height="58" class="gray" data-at="full+0.15" data-fx="fade" data-d="0.3" />
<column x="672" y="0" width="98" height="58" class="gray" data-at="full+0.18" data-fx="fade" data-d="0.3" />
<column x="784" y="0" width="98" height="58" class="gray" data-at="full+0.21" data-fx="fade" data-d="0.3" />
<column x="896" y="0" width="98" height="58" class="gray" data-at="full+0.24" data-fx="fade" data-d="0.3" />
<column x="1008" y="0" width="98" height="58" class="gray" data-at="full+0.27" data-fx="fade" data-d="0.3" />
<column x="0" y="72" width="98" height="58" class="gray" data-at="full+0.30" data-fx="fade" data-d="0.3" />
<column x="112" y="72" width="98" height="58" class="gray" data-at="full+0.33" data-fx="fade" data-d="0.3" />
<column x="224" y="72" width="98" height="58" class="gray" data-at="full+0.36" data-fx="fade" data-d="0.3" />
<column x="336" y="72" width="98" height="58" class="gray" data-at="full+0.39" data-fx="fade" data-d="0.3" />
<column x="448" y="72" width="98" height="58" class="gray" data-at="full+0.42" data-fx="fade" data-d="0.3" />
<column x="560" y="72" width="98" height="58" class="gray" data-at="full+0.45" data-fx="fade" data-d="0.3" />
<column x="672" y="72" width="98" height="58" class="gray" data-at="full+0.48" data-fx="fade" data-d="0.3" />
<column x="784" y="72" width="98" height="58" class="gray" data-at="full+0.51" data-fx="fade" data-d="0.3" />
<column x="896" y="72" width="98" height="58" class="gray" data-at="full+0.54" data-fx="fade" data-d="0.3" />
<column x="1008" y="72" width="98" height="58" class="gray" data-at="full+0.57" data-fx="fade" data-d="0.3" />
<column x="0" y="144" width="98" height="58" class="gray" data-at="full+0.60" data-fx="fade" data-d="0.3" />
<column x="112" y="144" width="98" height="58" class="gray" data-at="full+0.63" data-fx="fade" data-d="0.3" />
<column x="224" y="144" width="98" height="58" class="gray" data-at="full+0.66" data-fx="fade" data-d="0.3" />
<column x="336" y="144" width="98" height="58" class="gray" data-at="full+0.69" data-fx="fade" data-d="0.3" />
<column x="448" y="144" width="98" height="58" class="gray" data-at="full+0.72" data-fx="fade" data-d="0.3" />
<column x="560" y="144" width="98" height="58" class="gray" data-at="full+0.75" data-fx="fade" data-d="0.3" />
<column x="672" y="144" width="98" height="58" class="gray" data-at="full+0.78" data-fx="fade" data-d="0.3" />
<column x="784" y="144" width="98" height="58" class="gray" data-at="full+0.81" data-fx="fade" data-d="0.3" />
<column x="896" y="144" width="98" height="58" class="gray" data-at="full+0.84" data-fx="fade" data-d="0.3" />
<column x="1008" y="144" width="98" height="58" class="gray" data-at="full+0.87" data-fx="fade" data-d="0.3" />
<column x="0" y="216" width="98" height="58" class="gray" data-at="full+0.90" data-fx="fade" data-d="0.3" />
<column x="112" y="216" width="98" height="58" class="gray" data-at="full+0.93" data-fx="fade" data-d="0.3" />
<column x="224" y="216" width="98" height="58" class="gray" data-at="full+0.96" data-fx="fade" data-d="0.3" />
<column x="336" y="216" width="98" height="58" class="gray" data-at="full+0.99" data-fx="fade" data-d="0.3" />
<column x="448" y="216" width="98" height="58" class="gray" data-at="full+1.02" data-fx="fade" data-d="0.3" />
<column x="560" y="216" width="98" height="58" class="gray" data-at="full+1.05" data-fx="fade" data-d="0.3" />
<column x="672" y="216" width="98" height="58" class="gray" data-at="full+1.08" data-fx="fade" data-d="0.3" />
<column x="784" y="216" width="98" height="58" class="gray" data-at="full+1.11" data-fx="fade" data-d="0.3" />
<column x="896" y="216" width="98" height="58" class="gray" data-at="full+1.14" data-fx="fade" data-d="0.3" />
<column x="1008" y="216" width="98" height="58" class="gray" data-at="full+1.17" data-fx="fade" data-d="0.3" />
<column x="0" y="288" width="98" height="58" class="gray" data-at="full+1.20" data-fx="fade" data-d="0.3" />
<column x="112" y="288" width="98" height="58" class="gray" data-at="full+1.23" data-fx="fade" data-d="0.3" />
<g data-at="full"><text x="1190" y="36" font-weight="500">42 full-time employees</text><text class="ax" x="1190" y="80">In every month of 2025</text></g>
<g data-at="gap"><text x="1190" y="282" font-weight="500">8 empty places</text><text class="ax" x="1190" y="326">Before the count gets to 50</text></g>
text @hrs Full-time means at least **130 hours in the month**, or about 30 a week
```

Now let's count one month. We'll need 50 to fill all of these places. The full-time employees are easy, because each person counts as one. [full] Koala had 42, in every month of 2025. [gap] So it's eight short. [hrs] But who's full-time? It isn't 40 hours a week. It's anybody with at least 130 hours in the month, and that comes to about 30 hours a week.

## The hours of everyone else (pool)

```screen
# For part-time work, count hours, not people
svg h=390
<g data-at="p1"><text x="0" y="34" font-weight="500">24 people × 50 hours</text></g>
<g data-at="p2" data-fx="sweep"><bar x="0" y="62" width="1680" height="76" class="gray" /></g>
<g data-at="p2"><text x="1680" y="34" text-anchor="end">1,200 hours in a month</text></g>
<g data-at="cut"><text x="0" y="218" font-weight="500">Cut into pieces of 120 hours</text></g>
<g data-at="cut+0.00" data-fx="fade"><bar x="0" y="246" width="150" height="76" class="green" /><text x="75" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.12" data-fx="fade"><bar x="170" y="246" width="150" height="76" class="green" /><text x="245" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.24" data-fx="fade"><bar x="340" y="246" width="150" height="76" class="green" /><text x="415" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.36" data-fx="fade"><bar x="510" y="246" width="150" height="76" class="green" /><text x="585" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.48" data-fx="fade"><bar x="680" y="246" width="150" height="76" class="green" /><text x="755" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.60" data-fx="fade"><bar x="850" y="246" width="150" height="76" class="green" /><text x="925" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.72" data-fx="fade"><bar x="1020" y="246" width="150" height="76" class="green" /><text x="1095" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.84" data-fx="fade"><bar x="1190" y="246" width="150" height="76" class="green" /><text x="1265" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+0.96" data-fx="fade"><bar x="1360" y="246" width="150" height="76" class="green" /><text x="1435" y="370" text-anchor="middle">120</text></g>
<g data-at="cut+1.08" data-fx="fade"><bar x="1530" y="246" width="150" height="76" class="green" /><text x="1605" y="370" text-anchor="middle">120</text></g>
eq @d1 1,200 ÷ 120 | @d2 **= 10 full-time equivalents**
```

What about the 24 part-timers? You can't ignore them, and you can't count all 24, either. So forget about the people, and count their hours. [p1] There are 24 of them, and each one works 50 hours a month. [p2] That's 1,200 hours, all in one pool. [cut] Now cut the pool into pieces of 120 hours. [d1] 1,200 divided by 120 [d2] is 10. Each one is called a full-time equivalent. It isn't a person. It's just enough hours to count as one.

## Put them together (over)

```screen
# The hours carry Koala past 50
svg h=490
<rect x="0" y="0" width="98" height="58" fill="var(--track)" />
<rect x="112" y="0" width="98" height="58" fill="var(--track)" />
<rect x="224" y="0" width="98" height="58" fill="var(--track)" />
<rect x="336" y="0" width="98" height="58" fill="var(--track)" />
<rect x="448" y="0" width="98" height="58" fill="var(--track)" />
<rect x="560" y="0" width="98" height="58" fill="var(--track)" />
<rect x="672" y="0" width="98" height="58" fill="var(--track)" />
<rect x="784" y="0" width="98" height="58" fill="var(--track)" />
<rect x="896" y="0" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="0" width="98" height="58" fill="var(--track)" />
<rect x="0" y="72" width="98" height="58" fill="var(--track)" />
<rect x="112" y="72" width="98" height="58" fill="var(--track)" />
<rect x="224" y="72" width="98" height="58" fill="var(--track)" />
<rect x="336" y="72" width="98" height="58" fill="var(--track)" />
<rect x="448" y="72" width="98" height="58" fill="var(--track)" />
<rect x="560" y="72" width="98" height="58" fill="var(--track)" />
<rect x="672" y="72" width="98" height="58" fill="var(--track)" />
<rect x="784" y="72" width="98" height="58" fill="var(--track)" />
<rect x="896" y="72" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="72" width="98" height="58" fill="var(--track)" />
<rect x="0" y="144" width="98" height="58" fill="var(--track)" />
<rect x="112" y="144" width="98" height="58" fill="var(--track)" />
<rect x="224" y="144" width="98" height="58" fill="var(--track)" />
<rect x="336" y="144" width="98" height="58" fill="var(--track)" />
<rect x="448" y="144" width="98" height="58" fill="var(--track)" />
<rect x="560" y="144" width="98" height="58" fill="var(--track)" />
<rect x="672" y="144" width="98" height="58" fill="var(--track)" />
<rect x="784" y="144" width="98" height="58" fill="var(--track)" />
<rect x="896" y="144" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="144" width="98" height="58" fill="var(--track)" />
<rect x="0" y="216" width="98" height="58" fill="var(--track)" />
<rect x="112" y="216" width="98" height="58" fill="var(--track)" />
<rect x="224" y="216" width="98" height="58" fill="var(--track)" />
<rect x="336" y="216" width="98" height="58" fill="var(--track)" />
<rect x="448" y="216" width="98" height="58" fill="var(--track)" />
<rect x="560" y="216" width="98" height="58" fill="var(--track)" />
<rect x="672" y="216" width="98" height="58" fill="var(--track)" />
<rect x="784" y="216" width="98" height="58" fill="var(--track)" />
<rect x="896" y="216" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="216" width="98" height="58" fill="var(--track)" />
<rect x="0" y="288" width="98" height="58" fill="var(--track)" />
<rect x="112" y="288" width="98" height="58" fill="var(--track)" />
<rect x="224" y="288" width="98" height="58" fill="var(--track)" />
<rect x="336" y="288" width="98" height="58" fill="var(--track)" />
<rect x="448" y="288" width="98" height="58" fill="var(--track)" />
<rect x="560" y="288" width="98" height="58" fill="var(--track)" />
<rect x="672" y="288" width="98" height="58" fill="var(--track)" />
<rect x="784" y="288" width="98" height="58" fill="var(--track)" />
<rect x="896" y="288" width="98" height="58" fill="var(--track)" />
<rect x="1008" y="288" width="98" height="58" fill="var(--track)" />
<column x="0" y="0" width="98" height="58" class="gray" />
<column x="112" y="0" width="98" height="58" class="gray" />
<column x="224" y="0" width="98" height="58" class="gray" />
<column x="336" y="0" width="98" height="58" class="gray" />
<column x="448" y="0" width="98" height="58" class="gray" />
<column x="560" y="0" width="98" height="58" class="gray" />
<column x="672" y="0" width="98" height="58" class="gray" />
<column x="784" y="0" width="98" height="58" class="gray" />
<column x="896" y="0" width="98" height="58" class="gray" />
<column x="1008" y="0" width="98" height="58" class="gray" />
<column x="0" y="72" width="98" height="58" class="gray" />
<column x="112" y="72" width="98" height="58" class="gray" />
<column x="224" y="72" width="98" height="58" class="gray" />
<column x="336" y="72" width="98" height="58" class="gray" />
<column x="448" y="72" width="98" height="58" class="gray" />
<column x="560" y="72" width="98" height="58" class="gray" />
<column x="672" y="72" width="98" height="58" class="gray" />
<column x="784" y="72" width="98" height="58" class="gray" />
<column x="896" y="72" width="98" height="58" class="gray" />
<column x="1008" y="72" width="98" height="58" class="gray" />
<column x="0" y="144" width="98" height="58" class="gray" />
<column x="112" y="144" width="98" height="58" class="gray" />
<column x="224" y="144" width="98" height="58" class="gray" />
<column x="336" y="144" width="98" height="58" class="gray" />
<column x="448" y="144" width="98" height="58" class="gray" />
<column x="560" y="144" width="98" height="58" class="gray" />
<column x="672" y="144" width="98" height="58" class="gray" />
<column x="784" y="144" width="98" height="58" class="gray" />
<column x="896" y="144" width="98" height="58" class="gray" />
<column x="1008" y="144" width="98" height="58" class="gray" />
<column x="0" y="216" width="98" height="58" class="gray" />
<column x="112" y="216" width="98" height="58" class="gray" />
<column x="224" y="216" width="98" height="58" class="gray" />
<column x="336" y="216" width="98" height="58" class="gray" />
<column x="448" y="216" width="98" height="58" class="gray" />
<column x="560" y="216" width="98" height="58" class="gray" />
<column x="672" y="216" width="98" height="58" class="gray" />
<column x="784" y="216" width="98" height="58" class="gray" />
<column x="896" y="216" width="98" height="58" class="gray" />
<column x="1008" y="216" width="98" height="58" class="gray" />
<column x="0" y="288" width="98" height="58" class="gray" />
<column x="112" y="288" width="98" height="58" class="gray" />
<column x="224" y="288" width="98" height="58" class="green" data-at="fill+0.00" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="336" y="288" width="98" height="58" class="green" data-at="fill+0.15" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="448" y="288" width="98" height="58" class="green" data-at="fill+0.30" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="560" y="288" width="98" height="58" class="green" data-at="fill+0.45" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="672" y="288" width="98" height="58" class="green" data-at="fill+0.60" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="784" y="288" width="98" height="58" class="green" data-at="fill+0.75" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="896" y="288" width="98" height="58" class="green" data-at="fill+0.90" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="1008" y="288" width="98" height="58" class="green" data-at="fill+1.05" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="0" y="432" width="98" height="58" class="green" data-at="two+0.00" data-fx="fade" data-d="0.3" data-hide="1" />
<column x="112" y="432" width="98" height="58" class="green" data-at="two+0.30" data-fx="fade" data-d="0.3" data-hide="1" />
<g data-at="start+0.2"><text x="1190" y="36" font-weight="500">42 full-time employees</text></g>
<g data-at="fill"><text x="1190" y="282" font-weight="500">10 full-time equivalents</text><text class="ax" x="1190" y="326">8 fill the empty places</text></g>
<path data-at="two" d="M0 389H1106" fill="none" stroke="var(--text)" stroke-width="4" />
<g data-at="two"><text x="1190" y="402">50</text></g>
<g data-at="two+0.5"><text x="1190" y="472" font-weight="500">And 2 more make 52</text></g>
text @ale So Koala is an **applicable large employer** for 2026
```

So put the two together. Here are the 42 people. [fill] The first eight of the equivalents fill the empty places. [two] And there are two left over. That's 52, in every month of 2025, so the average is 52, too. [ale] Koala is an applicable large employer for all of 2026, and it only had 42 people working full-time.

## Two numbers that get swapped (traps)

```screen
# 130 makes somebody full-time, and 120 divides
table One person, in one month | What Koala counts
- @t1 Works 130 hours or more | 1 full-time employee
- @t2 Works 50 hours | 50 hours in the pool
- (hl@t4) @t3 Works 125 hours | @t4! 120 hours in the pool
- @t5 A contractor, for 160 hours | @t6! Nothing
```

There are two numbers in there, and wrong answers love to swap them. [t1] 130 hours is the test for one person. Is she full-time, or not? [t2] 120 is the number that you divide the pool by. Now try a hard one. [t3] Somebody works 125 hours in June. That's under 130, so he isn't full-time, and his hours go in the pool. How many of them? [pause 1.5] [t4] 120. That's the most that one person can put in. [t5] And what about a contractor, with 160 hours? [pause 1] [t6] Nothing. Only employees count, so you have to ask who controls the work before you count anybody.

## When the months are different (avg)

```screen
# If the months differ, use the average
columns h=330 stacked bare max=56
- (legend) gray Full-time employees
- (legend) green Full-time equivalents
- @m1 Jan | 42 | 0
- Feb | 42 | 0
- Mar | 42 | 0
- Apr | 42 | 0
- May | 42 | 0
- Jun | 42 | 0
- Jul | 42 | 0
- Aug | 42 | 0
- Sep | 42 | 0
- @m2 Oct | 42 | 10
- Nov | 42 | 10
- Dec | 42 | 10
table | Nine months | Three months | Average of 12
- Koala's count | @k1 42 | @k2 52 | @k3 44.5
```

Now change one fact. [m1] Koala still has its 42 full-time people all year. [m2] But the part-timers don't start until October. So what's the count? You can't use December, and you can't use January. You add up all 12 months, and take the average. [k1] Nine months at 42, [k2] and three months at 52, come to 534. Divide by 12, [k3] and it's 44.5. That's under 50. So now, Koala isn't a large employer for 2026, even though it ended the year with a count of 52.

## What the rule costs (cost)

```screen
# A large employer offers coverage, or risks a payment
note @trig Nothing is due unless somebody gets a credit ;; A full-time employee buys coverage on an exchange, with a premium tax credit
table If Koala | It pays for | In 2026
- @n0 Offers no coverage | @n1 (42 - 30) × $3,340 | @n2 $40,080
- @o0 Offers a plan, but it is unaffordable | @o1 3 people × $5,010 | @o2 $15,030
--- @cap
# The second payment cannot be more than the first
stack @cap max=50100 10 people with a credit × $5,010 = $50,100
- @c1 green 40080 $40,080 ;; Koala pays
- @c2 (hatch) 10020 $10,020 ;; Over the limit
text @pt The part-timers aren't in either payment, and Koala **does not have to cover them**
```

Go back to a count of 52. What does Koala have to do? It has to offer health coverage to its full-time employees, or it may owe a payment. [trig] But nothing's due unless at least one of them buys coverage on an exchange, and gets a premium tax credit for it. Then it depends on what Koala did. [n0] Say it didn't offer coverage, or it left out more than 5% of its full-time people. [n1] It pays for every full-time employee, minus the first 30. For 2026, assume that it's $3,340 each. [n2] That's $40,080. [o0] Now say that it did offer a plan, but the plan was unaffordable, and three people went out and got the credit. [o1] It pays only for those three. Assume that it's $5,010 each. [o2] That's $15,030. [cap] And if 10 people got the credit? That's $50,100. [c1] But a company that offers a plan never pays more than one that offers nothing, [c2] so it stops at $40,080. [pt] And look at who isn't there. The part-timers helped put Koala over 50, but they aren't in either payment, and Koala doesn't have to offer them coverage.

## The count, in order (recap)

```screen
# How to count
recap
- @r1 Which year? | The one before
- @r2 Anyone with 130 hours | One full-time employee
- @r3 Everyone else | Their hours, divided by 120
- @r4 All 12 months | Take the average
- @r5 50 or more | An applicable large employer
```

So here's how you count. [r1] Use last year. [r2] For each month, start with everybody who has at least 130 hours. [r3] Take the hours of everybody else, no more than 120 a person, and divide the total by 120. [r4] Do that for all 12 months, and take the average. [r5] At 50 or more, it's an applicable large employer.

## Your turn (question)

Here's one from the practice set. It's Kodiak Corp., and its part-timers were there for only half of the year. So do each half by itself, and then put them together. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kodiak's average is 51
[left 50]
table | Jan-Jun | Jul-Dec
- @a1 Full-time | 38 | 38
- @a2 3,120 ÷ 120 | 0 | @a3 26
- (total) @a4 Total | 38 | 64
eq @a5 (38 + 64) ÷ 2 | @a6 **= 51**
[right]
answers
- @x1 50 ;; Divides the hours by 130
- @ok 51
- @x2 58 ;; Counts all 40 part-timers as people
- @x3 64 ;; Uses only the second half
```

[a1] Kodiak has 38 full-time employees all year. [a2] In the second half, there are 40 part-timers, with 78 hours each. That's 3,120 hours a month. Divide by 120, [a3] and it's 26. [a4] So it's 38 in each of the first six months, and 64 in each of the last six. [a5] The halves are the same length, so you can average the two. [a6] That's 51, [ok] and Kodiak is a large employer for 2026. [x1] If you got 50, you divided by 130. That's the number for one person, not for the pool. [x2] 58 counts all 40 part-timers as if they were full-time, and then takes the average. [x3] And 64 is right for December, but it forgets the first half of the year.

## Where to go next (outro)

So don't stop at the number of people. Look at the hours, and look at last year. [links] The full chapter is free on cpabear.com, along with practice questions on both of the payments. [next] In the next video, a company wants a contract with a foreign government, and somebody offers to help, for a fee. [date] See you there.
