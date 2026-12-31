---
number: 2.5
title: Process costing 2: FIFO, // and why the two answers differ
subtitle: March's work stays in March
bear: hourglass
question: MCQ-BAR-00096
---

## Thirteen or fourteen? (hook)

```screen
# Same tanks, same bills, two answers
[left 56]
columns h=470 $
- @w gray Weighted average | 13
- @f green FIFO | 14
[right]
note @n1 1,000 gallons of paint ;; 800 finished, 200 half done
note @n2 $12,200 to account for ;; March's cost and April's
image tagged-bikes 1:1 w=290
```

Here's Kodiak's Mixing Department again, at the end of April. [n1] It worked on 1,000 gallons, [n2] and it has $12,200 to explain. In the last video, we used the weighted average, [w] and a gallon came to $13. Now somebody else takes the same tanks and the same bills, and uses FIFO. [f] They get $14. Nobody made a mistake. So which one is it? [title] In this video, we'll do April again, the FIFO way, and then we'll find the reason for that extra dollar.

## Two months in one tank (months)

```screen
# The first 400 gallons are a problem
stack @s0 max=12.2 To account for, $12,200
- @a dark 3.8 $3,800 ;; March, in the old 400 gallons
- @c green 8.4 $8,400 ;; April, in all 1,000
[left 50]
note @wa Weighted average ;; Blends the months
[right]
note @fi FIFO ;; Keeps them apart
image eoq-order-cycle 1:1 w=310
```

[s0] It all comes down to 400 gallons. They were started in March, they came into April 75% done, [a] and they brought $3,800 of March's cost with them. [c] Then April spent another $8,400. Some of it went into finishing those 400, and the rest went into the 600 new ones. So when you ask what a gallon costs, whose costs do you mean? [wa] The weighted average doesn't ask. It blends the two months, and acts as if all of the work was done in April. [fi] FIFO does ask. It stands for first in, first out, and it says that March's work belongs to March. Leave it there, with March's $3,800, and look at April by itself.

## Only April's work (work)

```screen
# What did April really do?
svg h=590
<g data-at="sum" data-fx="fade"><text x="1680" y="30" text-anchor="end" class="ax">April only</text></g>
<g data-at="c0" data-fx="fade"><text x="0" y="136" font-weight="500">Conversion</text><text x="0" y="184" class="ax">Added evenly</text><rect x="340" y="66" width="104" height="150" fill="var(--track)" /><rect x="459" y="66" width="104" height="150" fill="var(--track)" /><rect x="578" y="66" width="104" height="150" fill="var(--track)" /><rect x="697" y="66" width="104" height="150" fill="var(--track)" /><rect x="816" y="66" width="104" height="150" fill="var(--track)" /><rect x="935" y="66" width="104" height="150" fill="var(--track)" /><rect x="1054" y="66" width="104" height="150" fill="var(--track)" /><rect x="1173" y="66" width="104" height="150" fill="var(--track)" /><rect x="1292" y="66" width="104" height="150" fill="var(--track)" /><rect x="1411" y="66" width="104" height="150" fill="var(--track)" /></g>
<g data-at="c1" data-fx="fade"><rect x="340" y="104" width="104" height="112" fill="var(--ahead)" /><rect x="340" y="104" width="104" height="5" fill="var(--text)" /></g><g data-at="c1" data-fx="fade"><rect x="459" y="104" width="104" height="112" fill="var(--ahead)" /><rect x="459" y="104" width="104" height="5" fill="var(--text)" /></g><g data-at="c1" data-fx="fade"><rect x="578" y="104" width="104" height="112" fill="var(--ahead)" /><rect x="578" y="104" width="104" height="5" fill="var(--text)" /></g><g data-at="c1" data-fx="fade"><rect x="697" y="104" width="104" height="112" fill="var(--ahead)" /><rect x="697" y="104" width="104" height="5" fill="var(--text)" /></g>
<g data-at="c2" data-fx="fade"><rect x="340" y="66" width="104" height="38" fill="var(--tint)" /><rect x="340" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c2" data-fx="fade"><rect x="459" y="66" width="104" height="38" fill="var(--tint)" /><rect x="459" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c2" data-fx="fade"><rect x="578" y="66" width="104" height="38" fill="var(--tint)" /><rect x="578" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c2" data-fx="fade"><rect x="697" y="66" width="104" height="38" fill="var(--tint)" /><rect x="697" y="66" width="104" height="5" fill="var(--green)" /></g>
<g data-at="c3" data-fx="fade"><rect x="816" y="66" width="104" height="150" fill="var(--tint)" /><rect x="816" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c3" data-fx="fade"><rect x="935" y="66" width="104" height="150" fill="var(--tint)" /><rect x="935" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c3" data-fx="fade"><rect x="1054" y="66" width="104" height="150" fill="var(--tint)" /><rect x="1054" y="66" width="104" height="5" fill="var(--green)" /></g><g data-at="c3" data-fx="fade"><rect x="1173" y="66" width="104" height="150" fill="var(--tint)" /><rect x="1173" y="66" width="104" height="5" fill="var(--green)" /></g>
<g data-at="c4" data-fx="fade"><rect x="1292" y="141" width="104" height="75" fill="var(--tint)" /><rect x="1292" y="141" width="104" height="5" fill="var(--green)" /></g><g data-at="c4" data-fx="fade"><rect x="1411" y="141" width="104" height="75" fill="var(--tint)" /><rect x="1411" y="141" width="104" height="5" fill="var(--green)" /></g>
<g data-at="c2" data-fx="fade"><text x="340" y="268">400 × 25% = 100</text></g><g data-at="c3" data-fx="fade"><text x="816" y="268">400</text></g><g data-at="c4" data-fx="fade"><text x="1292" y="268">100</text></g>
<g data-at="sum" data-fx="fade"><text x="1680" y="156" text-anchor="end" font-weight="500">600</text></g>
<g data-at="m0" data-fx="fade"><text x="0" y="416" font-weight="500">Materials</text><text x="0" y="464" class="ax">In at the start</text><rect x="340" y="346" width="104" height="150" fill="var(--track)" /><rect x="459" y="346" width="104" height="150" fill="var(--track)" /><rect x="578" y="346" width="104" height="150" fill="var(--track)" /><rect x="697" y="346" width="104" height="150" fill="var(--track)" /><rect x="816" y="346" width="104" height="150" fill="var(--track)" /><rect x="935" y="346" width="104" height="150" fill="var(--track)" /><rect x="1054" y="346" width="104" height="150" fill="var(--track)" /><rect x="1173" y="346" width="104" height="150" fill="var(--track)" /><rect x="1292" y="346" width="104" height="150" fill="var(--track)" /><rect x="1411" y="346" width="104" height="150" fill="var(--track)" /></g>
<g data-at="m1" data-fx="fade"><rect x="340" y="346" width="104" height="150" fill="var(--ahead)" /><rect x="340" y="346" width="104" height="5" fill="var(--text)" /></g><g data-at="m1" data-fx="fade"><rect x="459" y="346" width="104" height="150" fill="var(--ahead)" /><rect x="459" y="346" width="104" height="5" fill="var(--text)" /></g><g data-at="m1" data-fx="fade"><rect x="578" y="346" width="104" height="150" fill="var(--ahead)" /><rect x="578" y="346" width="104" height="5" fill="var(--text)" /></g><g data-at="m1" data-fx="fade"><rect x="697" y="346" width="104" height="150" fill="var(--ahead)" /><rect x="697" y="346" width="104" height="5" fill="var(--text)" /></g>
<g data-at="m2" data-fx="fade"><rect x="816" y="346" width="104" height="150" fill="var(--tint)" /><rect x="816" y="346" width="104" height="5" fill="var(--green)" /></g><g data-at="m2" data-fx="fade"><rect x="935" y="346" width="104" height="150" fill="var(--tint)" /><rect x="935" y="346" width="104" height="5" fill="var(--green)" /></g><g data-at="m2" data-fx="fade"><rect x="1054" y="346" width="104" height="150" fill="var(--tint)" /><rect x="1054" y="346" width="104" height="5" fill="var(--green)" /></g><g data-at="m2" data-fx="fade"><rect x="1173" y="346" width="104" height="150" fill="var(--tint)" /><rect x="1173" y="346" width="104" height="5" fill="var(--green)" /></g><g data-at="m2" data-fx="fade"><rect x="1292" y="346" width="104" height="150" fill="var(--tint)" /><rect x="1292" y="346" width="104" height="5" fill="var(--green)" /></g><g data-at="m2" data-fx="fade"><rect x="1411" y="346" width="104" height="150" fill="var(--tint)" /><rect x="1411" y="346" width="104" height="5" fill="var(--green)" /></g>
<g data-at="m1" data-fx="fade"><text x="340" y="548">0, all of it was March</text></g><g data-at="m2" data-fx="fade"><text x="816" y="548">400</text><text x="1292" y="548">200</text></g>
<g data-at="m2" data-fx="fade"><text x="1680" y="436" text-anchor="end" font-weight="500">600</text></g>
```

So let's count only what April did. [c0] Take the conversion first. [c1] The dark part is March's work, so don't count it. The old gallons were 75% done. [c2] April did the last 25%. That's 400 gallons, times 25%, which is 100 equivalent units. [c3] The 400 that were started and completed are all April's. [c4] And the last 200 are half done, so that's 100 more. [sum] Together, it's 600. [m0] Now the materials. [m1] The old gallons got all of theirs in March, so April added nothing. Zero. [m2] The other 600 gallons got everything in April. And that's 600, too. It's only by chance that the two are the same this time.

## The shortcut (short)

```screen
# If you have one, you can get the other
[left 66]
stack @s1 max=1000 Materials: 1,000 for the weighted average
- @s2 dark 400 400 ;; Done in March
- @s3 green 600 600 ;; FIFO
stack @s1 max=1000 Conversion: 900 for the weighted average
- @s4 dark 300 300 ;; 400 × 75%
- @s3 green 600 600 ;; FIFO
[right]
image warehouse 1:1 w=380
```

And there's a quick way to check it. [s1] The weighted average counted all of the work that's in the tanks. That was 1,000 for materials, and 900 for conversion. Take away what was already done when the month began. [s2] That's all of the materials, for 400 gallons, [s4] and 75% of the conversion, which is 300. [s3] What's left is FIFO. 600, and 600. So if a question gives you one of the two answers, you can get to the other in one step.

## Divide April by April (rate)

```screen
# April's cost goes over April's work
table  | Materials | Conversion | Total
- @r1 Spent in April | $3,000 | $5,400 | $8,400
- @r2 Work done in April | ÷ 600 | ÷ 600 |
- (total) (hl@r4) @r3 Cost per equivalent unit | $5 | $9 | @r4 $14
note @keep March's $3,800 is not in here ;; It stays with the 400 gallons that brought it in
```

Now the cost has to match. If the bottom has only April's work, the top has only April's cost. [r1] That's $3,000 of materials, and $5,400 of conversion. [r2] Divide each one by 600. [r3] $5, and $9. [r4] And there's the $14. [keep] So where's the $3,800 from March? We haven't lost it. It's waiting with the gallons that brought it in. This is where people slip. They count the work the FIFO way, and then they divide the whole $12,200 by it. If you leave March out of one side, leave it out of the other.

## Three groups of gallons (assign)

```screen
# FIFO sends the old gallons out first
stack max=12.2 FIFO
- @o1 dark 4.7 $4,700 ;; 400 old: $3,800 + 100 × $9
- @o2 gray 5.6 $5,600 ;; 400 start to finish, at $14
- @o4 green 1.9 $1,900 ;; 200 half done
stack max=12.2 Weighted average
- @v1 gray 10.4 $10,400 ;; 800 finished, at $13
- @v2 green 1.8 $1,800 ;; 200 half done
text @o5 Both add up to **$12,200**
```

When we assign the cost, there are three groups. [o1] The old gallons go first. They bring their $3,800, and April adds 100 equivalent units of conversion, at $9. That's $4,700, for 400 gallons. So they cost $11.75 each. [o2] The next 400 did the whole trip in April, so they cost the full $14. Together, $10,300 moves on to Canning. [o4] And the 200 that are still in the tanks have their materials, at $5, and half of their conversion, at $9. That's $1,900. [v1] The weighted average sent out $10,400, [v2] and kept $1,800. [o5] Either way, it all adds up to $12,200. FIFO just leaves $100 more in the tanks.

## Where the dollar comes from (why)

```screen
# Conversion got more expensive in April
[left 66]
columns h=470 $
- @w1 gray March | 6
- @w2 gray Blended | 8
- @w3 green April | 9
[right]
note @y1 Costs changed ;; From $6 to $9
note @y2 A lot was in process ;; 400 of 1,000 gallons
note @y3 To judge April ;; Use $9, not $8
image factory 1:1 w=290
```

So why are they different? Look at what conversion cost in each month. [w1] In March, it was $1,800 for 300 equivalent units. That's $6. [w3] In April, it was $9. [w2] And the weighted average landed in between, at $8. [y1] If April had cost $6, too, both methods would've said $6, and there'd be nothing to talk about. That's the first thing you need. Costs have to change. [y2] The second is a big beginning inventory. If only 10 gallons had come over from March, their old costs would've been a drop in the bucket. [y3] And this is what FIFO is good for. If you're Kodiak's plant manager, and you want to know how April went, $8 makes it look better than it was. April cost $9.

## Your turn (try)

```screen
# Done, or still to do?
[left 58]
table tight Canning, in August | Gallons
- @p1 At the start, 20% done | 500
- @p2 Started and completed | 1,000
- @p3 At the end, 40% done | 300
- (total) @p4! FIFO units of conversion | 1,520
[right]
countdown How many equivalent units did August add?
image delivery-truck 1:1 w=290
```

Try one yourself. It's August now, and we're in the Canning Department. [p1] It starts with 500 gallons that are 20% done. [p2] It starts and completes another 1,000. [p3] And at the end, it has 300 that are 40% done. How many equivalent units of conversion are there, the FIFO way? [stop] Stop the video here, and work it out. [pause 8] The first 500 were 20% done, so August did the other 80%. That's 400. Then 1,000, and then 40% of 300, which is 120. [p4] 1,520. If you got 1,220, you used the 20%, and that's July's work. For the gallons at the start, you want what was left to do. For the gallons at the end, you want what's been done.

## Side by side (recap)

```screen
# The only difference is the beginning inventory
table  | Weighted average | FIFO
- @r1 The work | All of it | Only this month's
- @r2 The cost | Both months | Only this month's
- @r3 Old gallons go out at | The blended cost | Old cost + the finish
- @r4 Better for | Keeping it simple | Judging the month
```

Let's put them side by side. Both methods follow the same five steps, and they treat only one thing differently, and that's the beginning inventory. [r1] The weighted average counts all of the work, and FIFO counts only this month's. [r2] It's the same for the cost. Both months, or only this one. [r3] With the weighted average, every finished gallon leaves at one blended cost. With FIFO, the old ones leave with their old cost, plus what it took to finish them. [r4] The weighted average is simpler. But if you want to judge the month, FIFO is the one to use.

## One from the book (question)

Here's one from the book. It asks when the two methods would really give you different answers. You've seen that it takes two things, and every choice here has two parts, so check both of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It takes both to pull them apart
[left 50]
table Beginning inventory | Small | Large
- @g1 Costs stable | @g1a Close | @g1b Close
- @g2 Costs rising | @g2a Close | @g2b ==@ok Apart==
[right]
answers
- @x1 Input costs change little and beginning work in process is large ;; Old costs match the new
- @x2 Input costs are stable and beginning work in process is small ;; Neither one
- @x3 Input costs are rising and beginning work in process is small ;; Too little to blend
- @ok Input costs are rising and beginning work in process is large
```

The two methods split only over the beginning inventory. So you need a lot of it, and it has to carry costs that aren't like this month's. [g1] If costs are stable, [g1a] [x2] it doesn't matter with a small inventory, [g1b] [x1] and it doesn't matter with a large one, either. The old costs look just like the new ones. [g2] If costs are rising, [g2a] [x3] but there's hardly anything in process, there isn't enough old cost to move the average. [g2b] [ok] But put rising costs together with a large beginning inventory, and the answers come apart. That was Kodiak in April.

## Where to go next (outro)

So when two answers come from the same tanks, look for the work that was done last month. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, a company makes two bikes. One of them looks like its best product, and it's been losing money on every single one. [date] See you there.
