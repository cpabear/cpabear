---
number: 0.1
title: How the TCP exam works // and how to use this series
subtitle: The rules from REG, used before the client signs
bear: tcp
links: The free TCP textbook, practice questions, simulations, and flashcards
---

## A client on the phone (hook)

```screen
# What did you miss?
[left 46]
image phonecall 1:1 w=430
[right]
table Robin's Polar stock | Amount
- @paid Paid, 11 months ago | $10,000
- @worth Worth today | $30,000
- (total) @tax Tax if she sells today | $6,400
[full]
text @right The number is right. ==@bad The advice is bad.==
```

The phone rings. It's Robin, one of your clients. She's about to sell some stock, and she wants to know the tax. [paid] She paid $10,000 for it, 11 months ago. [worth] Today, it's worth $30,000. [tax] So you work it out, and you tell her: $6,400. She says thanks, and she sells. [right] Your number was right. [bad] And it was bad advice. Do you see why? [title] In this video, you'll see what's on the TCP exam and how to get ready for it. And you'll find out what you should have said to Robin.

## The same rule, before the sale (before)

```screen
# The same rule, used before the sale
table Robin's $20,000 gain | Sell today | Wait five weeks
- @kind It is | @k1 Short-term | @k2 Long-term
- @rate Her rate | @r1 32% | @r2 15%
- (total) @tax Tax | @t1 $6,400 | @t2 $3,000
[left 40]
note @reg REG asks ;; What is the tax?
[right]
note @tcp TCP asks ;; ==@choice What should she do?==
```

REG taught you the rule: [kind] when you've had a stock for a year or less, [k1] the gain is short-term, and it's taxed at the same rates as your paycheck. [k2] Hold it longer, and the rate is usually lower. [rate] Say that Robin's rates are [r1] 32% [r2] and 15%. We'll leave out the 3.8% tax on investment income, since she'd owe that either way. [tax] If she sells today, [t1] she owes $6,400. [t2] If she waits five weeks, and the price holds, she owes $3,000. [reg] In REG, you find the tax. [tcp] In TCP, you ask what she should do. It stands for Tax Compliance and Planning, and it's one of three Disciplines that you choose from. You know a lot of the rules. But the facts are less ordinary, there are more steps, [choice] and there's often a second choice to compare.

## Four areas (areas)

```screen
# Two of the four areas are most of the exam
stack max=100 The middle of each range in the blueprint
- @a1 green 35 30-40% ;; Individuals
- @a2 green 35 30-40% ;; Entities
- @a3 gray 15 10-20% ;; Planning
- @a4 gray 15 10-20% ;; Property
list numbers
- @b1 Individuals ;; A traditional IRA, or a Roth?
- @b2 Entity returns ;; What is the partner's basis now?
- @b3 Entity planning ;; Sell the stock, or the assets?
- @b4 Property ;; How much of the gain is ordinary?
```

The AICPA writes the exam, and its blueprint for 2027 has four areas. [a1] The first is individuals. [b1] That's the unusual parts of a person's return, like stock options, and the advice that goes with them. [a2] The second is entities: corporations, S corporations, partnerships, and trusts. [b2] A lot of it is property that moves between a business and its owners. Together, those two are most of your exam. [a3] The third is planning for a business. [b3] Somebody wants to start one, or sell one, and you compare the ways. [a4] And the last is property that's sold or traded. [b4] How big is the gain, and what kind is it?

## Four hours (hours)

```screen
# There are 68 questions and 7 simulations
stack max=240 Four hours, at our practice pace
- @t1 gray 51 Testlet 1 ;; 34 questions
- @t1 gray 51 Testlet 2 ;; 34 questions
- @t2 gray 36 Testlet 3 ;; 2 simulations
- @t2 gray 54 Testlet 4 ;; 3 simulations
- @t2 gray 36 Testlet 5 ;; 2 simulations
- @left (hatch) 12 12 ;; Spare
stack max=100 Your score
- @mcq gray 50 50% ;; Testlets 1 and 2
- @tbs green 50 50% ;; Testlets 3 to 5
```

You get four hours, and the questions come in five groups, called testlets. [t1] The first two are multiple choice, with 34 questions in each. [t2] The last three are simulations: two, three, and two. Our practice clock gives you 90 seconds for a question, and 18 minutes for a simulation. [left] That leaves 12 minutes to spare. [mcq] The 68 questions are half of your score, [tbs] and the seven simulations are the other half.

## What a simulation is (sims)

```screen
# A simulation can hand you both choices
shot exam-view.png w=1080
- @ex box 38,400,1912,208 ;; 1
- @doc box 2010,230,936,1400
- @task box 144,1030,1682,646
small @note CPA Bear's practice screen. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here's a TCP simulation, from the practice pages on cpabear.com. [ex] At the top are the exhibits, the papers that you work from. [doc] This one has two offers for the same company. [task] And down here is the job. Work out the gains and the tax, then say which offer leaves the owners with more. It's Robin's question, with bigger numbers. We'll do this one together, in video 9.4. [note] Our screen is laid out like the exam's, but we have no connection to the people who make it.

## When you can take it (when)

```screen
# You test in a window, then wait for the score
timeline 0..365 pad=70 w=330
- @win span gray 0..31 Jan
- @win span gray 90..120 Apr
- @jul span green 192..224 Jul
- @win span gray 273..304 Oct
- @s1 74 March 16 ;; Scores
- @s1 159 June 9 ;; Scores
- @s1 270 September 28 ;; Scores
- @s1 350 December 17 ;; Scores
text @jul In 2027, the third window is ==@jul2 July 12 to August 12==
```

You can't take TCP on any day you like. [win] A Discipline has windows, normally the first month of each quarter. [jul] In July 2027, the exam moves to a new screen, so nobody can take it for the first 11 days. What's on it stays the same, but the third window is [jul2] July 12 to August 12. [s1] Scores come out once after each window. These are the AICPA's target dates for 2027. They can change, so check first.

## What the question tells you (given)

```screen
# Know what the question will give you
[left 68]
table In the question | What it means
- @m1 An amount that moves with inflation | You are given the figure
- @m2 $3,000 of capital loss a year | Fixed in the law, so know it
- @m3 No dates | This year, under the newest law
- @m4 Wages | No tips or overtime, unless it says so
[right]
image study-table 1:1 w=360
```

What do you have to memorize? [m1] Not the amounts that move with inflation. When you need one, the question gives it to you. [m2] But some amounts are fixed in the law, like the $3,000 of capital loss that you can take against other income each year. Know those. [m3] If there aren't any dates, assume that it's this year, and use the newest law. That includes the One Big Beautiful Bill Act, from 2025. [m4] And wages don't include tips or overtime, unless the question says so.

## How it asks (skills)

```screen
# About 90% is using the rules
stack max=100
- @rem gray 10 5-15% ;; Recall
- @app gray 60 55-65% ;; Application
- @ana green 30 25-35% ;; Analysis
table Level | With Robin's stock
- @rem2 Remembering and understanding | Know what long-term means
- @app2 Application | Work out the $6,400
- (hl@ana3) @ana2 Analysis | Weigh the tax against the risk
--- @room
# How far can the price fall before waiting costs her?
svg h=500
<g data-at="c1"><text class="sm" x="0" y="38">Sell today</text><text class="ax sm" x="0" y="84">at $30,000</text><bar x="360" y="6" width="1038.4" class="green" /><bar x="1408.4" y="6" width="271.6" class="gray" /><text class="sm" x="360" y="130">She keeps $23,600</text><text class="ax sm" x="1408.4" y="130">Tax $6,400</text></g>
<g data-at="c2"><text class="sm" x="0" y="218">Wait</text><text class="ax sm" x="0" y="264">still $30,000</text><bar x="360" y="186" width="1188.0" class="green" /><bar x="1558.0" y="186" width="122.0" class="gray" /><text class="sm" x="360" y="310">She keeps $27,000</text><text class="ax sm" x="1680" y="310" text-anchor="end">Tax $3,000</text></g>
<g data-at="c3!"><text class="sm" x="0" y="398">Wait</text><text class="ax sm" x="0" y="444">down to $26,000</text><bar x="360" y="366" width="1038.4" class="green" /><bar x="1408.4" y="366" width="95.6" class="gray" /><text class="sm" x="360" y="490">She keeps $23,600</text><text class="ax sm" x="1408.4" y="490">Tax $2,400</text></g>
text @so! She has ==$4,000 of room==
```

The blueprint also says how hard the questions push. [rem] Only 5 to 15% is remembering and understanding. [rem2] You'd know what long-term means. [app] Most of it is application. [app2] You'd work out the $6,400. [ana] And the rest is analysis. [ana2] Here, you'd weigh the tax that Robin saves [ana3] against the chance that her stock drops. [room] So how far can it fall? [c1] If she sells today, she pays the tax and keeps $23,600. [c2] If she waits, and the price holds, she keeps $27,000. [c3] Now say that it falls to $26,000. The gain is only $16,000, so the tax is $2,400, and she keeps $23,600. That's the same as selling today, [so] so she has $4,000 of room. You can't tell her what the price will do, but you can tell her what she's betting on. That's a TCP answer.

## How the series is arranged (series)

```screen
# The series starts where REG stopped
[left 68]
stack max=100
- @u1 gray 35 Units 1 to 4 ;; Individuals
- @u2 gray 35 Units 5 to 8 ;; Entities
- @u3 gray 15 9 and 10 ;; Planning
- @u4 gray 15 11 and 12 ;; Property
table REG taught | TCP asks
- @r1 The hurdles for a loss | @q1 What frees it once it is stuck?
- @r2 A partner's basis | @q2 What if the partner sells?
- @r3 The basis of a gift | @q3 Which property should you give?
[right]
image gift-estate-vault 1:1 w=360
```

This series follows the TCP textbook on cpabear.com, with a few topics moved. [u1] Units 1 to 4 are individuals. [u2] Units 5 to 8 are entities. [u3] Units 9 and 10 are planning for a business, [u4] and 11 and 12 are property. When REG taught a topic, we start where it stopped. [r1] REG gave you the hurdles that a loss has to clear. [q1] We'll ask what frees it once it's stuck. [r2] REG kept track of a partner's basis. [q2] We'll have the partner sell. [r3] REG told you the basis of a gift. [q3] We'll ask what to give. If REG isn't fresh, watch its videos on basis first.

## How to use a lesson (use)

```screen
# One lesson, and what to do with it
svg h=290
<trail y="124" stops="w 190, r 623, p 1057, f 1490" />
<g data-at="w"><icon name="play" x="190" y="40" size="46" /><text class="sm" x="190" y="188" text-anchor="middle"><tspan font-weight="500">1. Watch</tspan><tspan class="ax" x="190" dy="42">Stop for</tspan><tspan class="ax" x="190" dy="42">the question</tspan></text></g>
<g data-at="r"><icon name="book-open" x="623" y="40" size="46" /><text class="sm" x="623" y="188" text-anchor="middle"><tspan font-weight="500">2. Read</tspan><tspan class="ax" x="623" dy="42">The same part</tspan><tspan class="ax" x="623" dy="42">of the chapter</tspan></text></g>
<g data-at="p"><icon name="pencil" x="1057" y="40" size="46" /><text class="sm" x="1057" y="188" text-anchor="middle"><tspan font-weight="500">3. Practice</tspan><tspan class="ax" x="1057" dy="42">Then change a fact,</tspan><tspan class="ax" x="1057" dy="42">and work it again</tspan></text></g>
<g data-at="f"><icon name="layers" x="1490" y="40" size="46" /><text class="sm" x="1490" y="188" text-anchor="middle"><tspan font-weight="500">4. Come back</tspan><tspan class="ax" x="1490" dy="42">Flashcards, a few</tspan><tspan class="ax" x="1490" dy="42">days later</tspan></text></g>
note @alone Probably not enough by itself ;; Use it to get started, or beside the prep materials you already have.
```

Here's how to use each one. [w] Watch it, and when a question comes up, really stop and work it out. [r] Read the same part of the chapter, for the details. [p] Then practice. When you get one right, change a fact and work it again. That's what a planning question does. [f] Then come back a few days later with the flashcards. And to be honest with you, [alone] CPA Bear is a young project, and it's probably not enough by itself. Use it to get started, or beside the prep materials you already have.

## The whole thing on one screen (recap)

```screen
# The TCP exam, and your plan
[left 66]
recap
- @r1 Time | @r1 Four hours, in one of four windows
- @r2 Questions | @r2 68 multiple choice, 7 simulations
- @r3 Most of the points | @r3 Individuals, and entities
- @r4 An amount | @r4 Know it if the law fixes it
- @r5 Every problem | @r5 Ask what else the client could do
[right]
image tax-return 1:1 w=360
```

Here it is on one screen. [r1] You get four hours, and there are four windows a year. [r2] Half of your score is multiple choice, and half is simulations. [r3] Most of the points are in individuals and entities. [r4] Know an amount if the law fixes it. [r5] And when you've found the tax, ask what else the client could do.

## Where to go next (outro)

So the next time Robin calls, ask her if she can wait five weeks. [links] The textbook, the practice questions, the simulations, and the flashcards are free on cpabear.com. [next] In the next video, Dana gets stock options at work, and we'll send the same shares down two paths to see what each one costs her. [date] See you there.
