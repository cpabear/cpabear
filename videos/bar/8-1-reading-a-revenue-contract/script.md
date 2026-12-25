---
number: 8.1
title: One contract, // read line by line
subtitle: Seven lines, and which one decides what
bear: books
links: Revenue Recognition: the chapter, its practice questions, and a simulation
---

## Seven lines (hook)

```screen
[left 58]
doc Agreement ;; Kodiak Corp. and Panda Industries
- @lic Software | Kodiak's warehouse system
- @fit Changes | Rewritten to run Panda's robots
- @course Training | A two-day course
- @sup Support | Two years
- @price Price | $720,000
- @bonus Bonus | $30,000, if it runs fast enough
- @can If canceled | Panda pays for work to date
[right]
big @ask How much of this // is Year 1 revenue?
text @now The software is **75% finished**
```

This is a contract between Kodiak and Panda Industries. [lic] Kodiak supplies the software that runs a warehouse, [fit] and rewrites it for Panda's robots. [course] It trains the staff, [sup] and it supports them for two years. [price] The price is $720,000 for everything, [bonus] plus a bonus if the system is fast. [can] And there's a line at the bottom about what happens if Panda cancels. [now] Now it's December 31, the software is 75% finished, and somebody asks you a simple question. [ask] How much revenue did Kodiak earn this year? [title] The answer depends on every line in this contract, and no line tells you what it is. In this video, we'll read them one at a time, and you'll see which one decides what.

## Four promises, how many obligations? (count)

```screen
# Two of the four promises are really one
svg h=580
<g data-at="a1"><icon name="app-window" x="640" y="0" size="68" /><text x="640" y="124" text-anchor="middle" font-weight="500">Software</text></g>
<g data-at="a2"><icon name="wrench" x="930" y="0" size="68" /><text x="930" y="124" text-anchor="middle" font-weight="500">Changes</text></g>
<g data-at="a3"><icon name="graduation-cap" x="1220" y="0" size="68" /><text x="1220" y="124" text-anchor="middle" font-weight="500">Course</text></g>
<g data-at="a4"><icon name="headset" x="1510" y="0" size="68" /><text x="1510" y="124" text-anchor="middle" font-weight="500">Support</text></g>
<g data-at="t1"><text x="0" y="234">Useful on its own?</text></g>
<g data-at="t1y"><text x="640" y="234" text-anchor="middle">Yes</text><text x="930" y="234" text-anchor="middle">Yes</text><text x="1220" y="234" text-anchor="middle">Yes</text><text x="1510" y="234" text-anchor="middle">Yes</text></g>
<path class="gr" d="M0 272H1680" />
<g data-at="t2"><text x="0" y="330">Separate in this deal?</text></g>
<g data-at="m"><text x="640" y="330" text-anchor="middle">No</text><text x="930" y="330" text-anchor="middle">No</text></g>
<text data-at="c" x="1220" y="330" text-anchor="middle">Yes</text>
<text data-at="s" x="1510" y="330" text-anchor="middle">Yes</text>
<g data-at="n"><text x="0" y="454">Obligations</text></g>
<bar x="520" y="412" width="530" class="green" data-at="m2" /><text data-at="m2" x="785" y="546" text-anchor="middle" font-weight="500">1</text>
<bar x="1110" y="412" width="220" class="gray" data-at="c" /><text data-at="c" x="1220" y="546" text-anchor="middle" font-weight="500">2</text>
<bar x="1400" y="412" width="220" class="gray" data-at="s" /><text data-at="s" x="1510" y="546" text-anchor="middle" font-weight="500">3</text>
--- @what
# One word would make it four
[left 46]
image robots 4:3 ;; A programmer at a laptop on a warehouse floor, testing new code on a small wheeled robot that is carrying a box
[right]
table If the contract says | Obligations
- @w1 "Rewritten" | 3
- @w2 "Installed" | @w3 4
```

In FAR, you learned the five steps. On BAR, nobody tells you which step you're on. So start by counting promises. [a1] There's the software, [a2] the changes, [a3] the course, [a4] and the support. Four promises. But a promise is a performance obligation only if it's distinct, and that takes two yeses. [t1] First, could Panda use it on its own, or with something it can easily get? [t1y] Yes, for all four. The software runs without the changes, and other firms could write them. [t2] The second test is the hard one. In this deal, is it separate from the other promises? [m] Look at the changes. They rewrite the very thing that Panda is buying. So those two are really one thing, [n] [m2] a system that runs Panda's robots. One obligation. [c] The course is a standard one that Kodiak sells separately. That's two. [s] So is the support, and that's three. [what] Now watch how much one word matters. [w1] This contract says "rewritten." [w2] Suppose it said "installed." Routine setup doesn't change the software, and any other firm could do it. [w3] Then all four would be distinct.

## The bonus (price)

```screen
# The bonus needs proof from outside the contract
[left 50]
doc Kodiak's record ;; Its last 10 systems like this one
- @h1 (hl@h1+0.4) Fast enough | 9
- @h2 Too slow | 1
[right]
table Transaction price
- @p Fixed price | $720,000
- @b Bonus | @in 30,000
- (total) @e Total | $750,000
[full]
text @test Is it ==probable that no significant reversal== will come?
```

Next, the money. [p] $720,000 is fixed. [b] The bonus isn't. Kodiak gets all $30,000, or it gets nothing. When there are only two outcomes, use the most likely one, not an average. But is Kodiak likely to get it? The contract won't tell you. You need another document, so ask how Kodiak has done before. [h1] Of its last 10 systems like this one, 9 were fast enough. [h2] One wasn't. [test] So it's probable that Kodiak won't have to take this revenue back later, and that's the test. [in] The bonus goes in, [e] and the transaction price is $750,000.

## The split (split)

```screen
# They share the discount, but not the bonus
table | Sold alone | 90% of that | Bonus | Revenue
- @s1 Custom software | $500,000 | @d1 $450,000 | @b1 $30,000 | @r1 $480,000
- @s2 Course | 60,000 | @d2 54,000 | | @r2 54,000
- @s3 Support | 240,000 | @d3 216,000 | | @r3 216,000
- (total) @s4 Total | $800,000 | @d4 $720,000 | $30,000 | @r4 $750,000
--- @ev
# Old invoices can move the discount
stack @ev max=800 Sold alone: $800,000
- @ev gray 500 $500,000 ;; Custom software
- @ev gray 300 $300,000 ;; Course and support
stack @inv max=800 If Kodiak always sells that pair for $220,000
- @inv+0.6 gray 500 $500,000 ;; @full Full price
- @inv+0.6 green 220 $220,000
- @inv+0.6 (hatch) 80 $80,000 off
```

Now split it. For that, you need the standalone selling prices. That's what Kodiak charges when it sells each one alone, and it isn't in the contract, either. [s1] The finished software would be $500,000, [s2] the course is $60,000, [s3] and the support is $240,000. [s4] That's $800,000. But Panda's fixed price is $720,000, so it's paying 90%. [d1] Without other evidence, everybody gives up the same 10%. [d2] [d3] [d4] The bonus is different. [b1] It depends only on how fast the software runs, and it has nothing to do with the course or the support. So the software gets all of it. [r1] That's $480,000 for the software, [r2] [r3] [r4] and the other two don't change. [ev] But look through the file before you move on. [inv] Say that Kodiak's old invoices show the course and the support sold together, all the time, for $220,000. That's $80,000 off, and it's the whole discount in this deal. [full] And the software always sells at full price. Then the discount belongs to that pair, and the software keeps all of its $500,000. Kodiak's file doesn't show that, so we'll stay with 90%.

## The line that people skip (when)

```screen
# The last line decides when
[left 60]
doc Agreement
- Rewritten to run Panda's robots
- (hl@can) If canceled, Panda pays for work to date
[right]
list ticks
- (v@no) @no No alternative use ;; Made for Panda's robots
- (v@pay) @pay A right to payment ;; For the work done so far
[full]
eq @y $480,000 | @y2 × 75% | @y3 **= $360,000**
```

So when does Kodiak record it? [can] Go to the line that people skip. If Panda cancels, it has to pay for the work done so far. Why does that matter? Kodiak is building this in its own office, and Panda can't use it yet. So normally, you'd wait for the day that Panda gets it. To record revenue sooner, Kodiak needs two things. [no] First, it couldn't just sell this system to somebody else. It can't, because this one runs Panda's robots. [pay] Second, it has to have an enforceable right to be paid for what it's done to date. And that's the last line. With both of those, revenue comes in as the work gets done. [y] The software's share is $480,000. [y2] It's 75% finished. [y3] So Year 1 gets $360,000.

## The whole schedule (schedule)

```screen
# Every line of the contract, year by year
timeline 0..48 pad=60
- @g1 span green 0..15 Software
- @g3 span gray 15..39 Support
- @g2 15 April 1, Year 2 ;; Finished, and the course
- @g4 39 March 31, Year 4
table tight | Year 1 | Year 2 | Year 3 | Year 4
- @x1 Custom software | $360,000 | @x2 $120,000 | |
- @c1 Course | | 54,000 | |
- @u1 Support | | 81,000 | @u3 $108,000 | @u4 $27,000
- (total) @t Revenue | $360,000 | $255,000 | $108,000 | $27,000
```

There's our answer, but let's finish the schedule. [g1] [x1] In Year 1, there's only the software. [x2] In Year 2, Kodiak finishes the other 25%. That's $120,000. [g2] [c1] It gives the course, for $54,000. [g3] And on April 1, the support begins. It's $216,000 for 24 months, so that's $9,000 a month. [u1] Nine months in Year 2, [u3] all of Year 3, [g4] [u4] and the last three months in Year 4. [t] Now add up the four years. You get $750,000, the whole transaction price. If your schedule doesn't come back to that, something got lost.

## Change one line (change)

```screen
# The same work, with one line changed
[left 50]
cap @one Paid for the work to date
columns h=400 $ max=560000
- @one green Year 1 | 360000
- @one+0.4 gray Year 2 | 120000
[right]
cap @two Paid only on delivery
columns h=400 $ max=560000
- @none! Year 1 | 0
- @all! gray Year 2 | 480000
```

Now let's change one line. [one] Here's what we have for the software, with Panda paying for the work to date. [two] Suppose the contract said this instead: if Panda cancels, it owes nothing until the system is delivered. It's the same software, the same price, and the same 75%. How much of it is Year 1 revenue? [pause 1.5] [none] None of it. There's still no other use for the system, but Kodiak has no right to be paid for what it's done. So it has to wait [all] until Panda gets control, in Year 2. One line moved $360,000 from one year to the next.

## What each line decides (recap)

```screen
# Match each line to a decision
table What you read | What it decides
- @r1 What one promise does to another | How many obligations
- @r2 The bonus, and your record | The transaction price
- @r3 What you charge others | The split
- @r4 What happens if they cancel | Over time, or on one day
- @r5 Progress and dates | How much goes in each year
```

So here's how to read any contract. [r1] See what each promise does to the others, and you'll know how many obligations there are. [r2] A bonus, together with the seller's record, gives you the price. [r3] What the seller charges other customers gives you the split. [r4] The cancellation line tells you if revenue can come in over time. [r5] And the progress and the dates tell you how much belongs in each year.

## One from the book (question)

Here's one from the book. There are four contracts, and each one has two promises. In one of them, the two are really one thing. So for each contract, ask what the second promise does to the first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Does one promise change the other?
[left 46]
table Second promise | Changes the first?
- @a1 Routine installation | No
- (hl@a2+0.6) @a2 Heavy customizing | Yes
- @a3 Standard support | No
- @a4 Operator course | No
[right]
answers
- @x1 A machine plus routine installation ... ;; Does not modify the machine
- @ok Software plus implementation ...
- @x2 A software license plus two years ... ;; Standard, and not tied to any changes
- @x3 Equipment plus an operator course ... ;; Teaches the operators
```

[a1] Routine installation doesn't change the machine, [x1] and other vendors do it, too. So those are two obligations. [a2] The implementation is different. It heavily customizes the software, [ok] so you can't separate the two. That's the one. [a3] [x2] Standard support is there to help the customer, but it doesn't turn the license into something new. [a4] [x3] And a course teaches the operators. It does nothing to the equipment. Notice that you could buy any of these on its own, so the first test never helps you here. It's the second one that decides.

## Where to go next (outro)

So when somebody hands you a contract, don't stop at the price. The line that matters most may be the one at the bottom. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three more contracts to read. [next] In the next video, we'll look at three clauses that change how much revenue you record, or when. [date] See you there.
