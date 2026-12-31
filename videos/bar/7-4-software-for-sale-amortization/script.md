---
number: 7.4
title: Software to sell: // amortize, then test
subtitle: Work it out two ways every year, and take the bigger one
bear: rocket
question: MCQ-BAR-00497
---

## A tenth of the money, a quarter of the cost (hook)

```screen
# Year 1 brought in 10%, and cost 25%
stack max=2000 Sales over four years: $2,000,000
- @a1 green 200 10% ;; Year 1
- @a2 gray 1800 90% ;; Years 2 to 4
stack @b max=360 Cost of the app: $360,000
- @b1 green 90 25% ;; Expense in Year 1
- @b2 gray 270 75% ;; Later
```

Kodiak Corp. sells a trail map app to hikers. It expects to sell $2 million of it over four years. [a1] The first year was slow, and it only brought in $200,000. [a2] That's a tenth of the money. [b] The app cost $360,000 to finish. So how much of that should be an expense in Year 1? A tenth of it sounds fair. [b1] But the answer is a quarter, $90,000. [b2] And in Year 2, the reason for the number changes completely. [title] In this video, we'll follow one app from its first line of code, until the year that a rival gives one away for free.

## The asset starts late (start)

```screen
# A harder question than last time
[left 50]
image signpost 1:1 w=340
[right]
note @own Software for your own use ;; Has management committed the money?
note @sell Software to sell ;; Can it even be built?
--- @t0
# The asset starts when the app is proven
timeline 0..12 pad=70 w=340
- @t0 0 January 1 ;; Work begins
- @t1 6 July 1 ;; A working model passes
- @t2 12 December 31 ;; Ready for customers
- @s1 span gray 0..6 Research and development
- @s2 span green 6..12 Software
[left 50]
note @f1 Technological feasibility ;; @f2 A detailed program design, or a tested working model
[right]
note @f3 General release ;; @f4 Stop adding cost, and start to amortize
```

[own] In the last video, a company built software for itself, and the asset started when management committed the money. [sell] This is different. Kodiak is going to sell this app, so there's a harder question. Can it even be built? [t0] Kodiak starts to work on January 1. [s1] And until it can show that the app will do what it's supposed to do, every dollar is research and development, and that's an expense. [t1] On July 1, it has a working model, and it's tested. It does what the design says. [f1] That moment is called technological feasibility. [f2] A finished, detailed program design is enough. If a company doesn't make one, like Kodiak, it needs a working model that passed its tests. [s2] From there, the costs are an asset. [t2] And that ends on December 31, [f3] when customers can get it. That's general release. [f4] After that, you stop adding cost, and you start to amortize.

## It can be very late (vista)

```screen
# At Microsoft, it came just before the release
[left 55]
doc Microsoft's annual report ;; Fiscal year 2007
- @v1 Windows Vista and Office 2007 | 
- @v2 Feasibility | Second quarter
- (hl@v4) @v3 Capitalized | About $120 million
[right]
note @w1 When is that? ;; @w2 "Generally shortly before the products are released to manufacturing"
image dashboard-inspector 1:1 w=310
```

How late can that be? Look at a real one. [v1] In its report for 2007, Microsoft wrote about Windows Vista and a new version of Office. [v2] It said that they reached technological feasibility in the second quarter of that year, [v3] and it capitalized about $120 million. [w1] When does that point come? Microsoft says that it's after all of the big risks have been solved, by coding and testing. [w2] And that's generally shortly before the products go to manufacturing. [v4] So the $120 million is only what it spent in that last stretch. Everything before it had already gone to expense. That's why many software companies have so little software on their balance sheets.

## Sort the costs (sort)

```screen
# Only the middle column gets amortized
buckets h=180
- @b1 ![funded-research-lab] Before July 1 ;; R&D expense
  - @c1 Planning and design ;; $150,000
  - @c2 Coding a first version ;; $250,000
- @b2 ![gov-sbitas-cloud-bridge] July to December ;; Software, $360,000
  - @c3 Coding and testing ;; $310,000
  - @c4 The user guide ;; $50,000
- @b3 ![patent-seal-vault] After the release ;; Something else
  - @c5 Boxed copies ;; $20,000 of inventory
  - @c6 Helping customers ;; $45,000 of expense
```

So here's what Kodiak spent. [b1] Before July 1, [c1] $150,000 for planning, [c2] and $250,000 to write a first version. It's real code, but nobody knew yet that it would work. So that's all research and development. [b2] From July to December, [c3] $310,000 to finish the code and test it, [c4] and $50,000 for the user guide. The guide is part of the product, so it goes in, too. That's our $360,000. [b3] Then the release. [c5] Some shops sell the app in a box, on a memory card. Making those copies is like making any other product. It's inventory. [c6] And helping customers is an expense.

## Two ways, and take the bigger one (year1)

```screen
# Year 1: time wins
[left 54]
eq @r $200,000 ÷ $2,000,000 | @r0 = 10%
table Year 1 | Amount
- @r1 By revenue, 10% of $360,000 | $36,000
- @s By time, $360,000 ÷ 4 | @s2 **$90,000**
[right]
svg h=540
<path d="M0 471.5H670" stroke="var(--text)" stroke-width="3" />
<g data-at="r1"><column x="60" y="367" width="230" height="103" class="gray" /><text x="175" y="345" text-anchor="middle">$36,000</text><text x="175" y="518" text-anchor="middle" class="ax">By revenue</text></g>
<g data-at="s2"><column x="380" y="213" width="230" height="257" class="green" /><text x="495" y="191" text-anchor="middle" font-weight="500">$90,000</text><text x="495" y="518" text-anchor="middle" class="ax">By time</text></g>
<text x="495" y="130" text-anchor="middle" class="ax" data-at="fl">Never less than this</text>
```

Now the $360,000 has to become an expense, and you work it out two ways. [r] The first way follows the money. Kodiak sold $200,000 this year, out of the $2 million that it expects. [r0] That's 10%, [r1] so $36,000. [s] The second way follows the clock. The app should last four years, [s2] and a quarter of the cost is $90,000. Then you take the bigger one. Why? Because software gets old, even when it isn't selling. If you only followed sales, a company could promise itself a great Year 4, and leave most of the cost sitting there. [fl] So the straight line works like a floor. You can go faster than that, but never slower.

## Year 2 starts from what is left (year2)

```screen
# Year 2: revenue wins
[left 54]
table What is left | Amount
- @l Cost | $270,000
- @m Revenue | $1,800,000
- @y Years | 3
eq @r1 $270,000 × 50% | @r2 **= $135,000**
eq @s $270,000 ÷ 3 years | @s2 = $90,000
[right]
svg h=430
<path d="M0 371.5H670" stroke="var(--text)" stroke-width="3" />
<g data-at="r2"><column x="60" y="70" width="230" height="300" class="green" /><text x="175" y="48" text-anchor="middle" font-weight="500">$135,000</text><text x="175" y="418" text-anchor="middle" class="ax">By revenue</text></g>
<g data-at="s2"><column x="380" y="170" width="230" height="200" class="gray" /><text x="495" y="148" text-anchor="middle">$90,000</text><text x="495" y="418" text-anchor="middle" class="ax">By time</text></g>
note @n The usual mistake ;; @n2 Dividing by the first $2,000,000
```

In Year 2, hikers find the app, and it sells $900,000. Now be careful, because you don't use the old numbers. [l] Start with the cost that's left, $270,000. [m] Then the revenue. Kodiak expected $2 million, and $200,000 is already gone, so $1.8 million is left. [y] And there are three years. Now $900,000 is half of that $1.8 million, [r1] and half of the $270,000 [r2] is $135,000. [s] By time, it's a third, [s2] so $90,000. This time, the money wins, and Kodiak takes $135,000. Did you see what we did? Everything started again from what's left. [n] The usual mistake on the exam [n2] is to divide by the first $2 million again.

## Then test it (test)

```screen
# At every year-end, can it still pay for itself?
[left 66]
stack max=900 Sales still to come: $900,000
- @p1 gray 400 $400,000 ;; Costs still to come
- @p2 green 500 $500,000 ;; Net realizable value
stack @q max=900 Cost still on the books
- @q dark 135 $135,000
- (hatch) @q2 365 ;; Room to spare
text @q3 If the cost is higher, write it down, and **never write it back up**
[right]
image working-capital-pipes 1:1 w=380
```

There's one more step, and it comes at every balance sheet date. Can the app still pay for what's on the books? At the end of Year 2, Kodiak expects another $900,000 of sales. [p1] But it also has costs to come. Finishing updates, selling it, and helping the customers. Say that's $400,000. [p2] What's left is $500,000, and that's the net realizable value. [q] The app is on the books at $135,000. [q2] There's plenty of room, so nothing happens. [q3] If the cost were higher, Kodiak would write it down to the net realizable value. And it could never write it back up, even if sales came back.

## Year 3, and a free app (try)

```screen
# A free app comes out in Year 3
[left 62]
table tight Kodiak, end of Year 3
- @f1 Cost left at the start of the year | $135,000
- @f2 Years left at the start | 2
- @f3 Sales in Year 3 | $240,000
- @f4 Sales still to come, new estimate | $160,000
- @f5 Costs still to come | $120,000
[right]
countdown
image workshop 1:1 w=290
--- @done
# First amortize, then test what is left
[left 54]
table Year 3 | Amount
- @g1 Cost at the start | $135,000
- @g3 Amortization, 60% | @g3 (81,000)
- (total) @g4 Cost left | $54,000
- (hl@h3+0.5) @h3 Write-down | (14,000)
- (total) @h4 On the balance sheet | $40,000
[right]
note @g2 Which one is bigger? ;; 60% is $81,000, and half is $67,500
note @h1 Net realizable value ;; @h2 $160,000 - $120,000 = $40,000
image factory-machine 1:1 w=310
```

Now you do Year 3. A company gives away a map app that's just as good, and Kodiak's sales fall. [f1] It starts the year with $135,000 of cost, [f2] and two years left. [f3] It sells $240,000, [f4] and now it expects only $160,000 more. [f5] It still has $120,000 of costs to come. What's the amortization, and is there a write-down? [stop] Stop the video here, and work it out. [pause 8] [done] Amortize first. [g1] You have $135,000. Use the new estimate, so it's $240,000 out of $400,000, which is 60%. [g2] That's $81,000. By time, it's half, or $67,500. [g3] So you take $81,000, [g4] and $54,000 is left. Now test it. [h1] $160,000 of sales, less $120,000 of costs. [h2] The app can only bring in $40,000. [h3] So write off another $14,000, [h4] and it's on the balance sheet at $40,000. If you kept the old estimate, you'd have the wrong amortization. And if you forgot the costs, you'd think that $160,000 was plenty.

## Three years in one picture (years)

```screen
# Every year, the taller one
svg h=560
<path d="M0 441.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="y1"><column x="40" y="342" width="200" height="98" class="gray" /><text x="140" y="320" text-anchor="middle">$36,000</text><text x="140" y="488" text-anchor="middle" class="ax">By revenue</text></g>
<g data-at="y1"><column x="270" y="196" width="200" height="244" class="green" /><text x="370" y="174" text-anchor="middle" font-weight="500">$90,000</text><text x="370" y="488" text-anchor="middle" class="ax">By time</text></g>
<text x="255" y="546" text-anchor="middle" font-weight="500" data-at="y1">Year 1</text>
<g data-at="y2"><column x="620" y="74" width="200" height="366" class="green" /><text x="720" y="52" text-anchor="middle" font-weight="500">$135,000</text><text x="720" y="488" text-anchor="middle" class="ax">By revenue</text></g>
<g data-at="y2"><column x="850" y="196" width="200" height="244" class="gray" /><text x="950" y="174" text-anchor="middle">$90,000</text><text x="950" y="488" text-anchor="middle" class="ax">By time</text></g>
<text x="835" y="546" text-anchor="middle" font-weight="500" data-at="y2">Year 2</text>
<g data-at="y3"><column x="1200" y="220" width="200" height="220" class="green" /><text x="1300" y="198" text-anchor="middle" font-weight="500">$81,000</text><text x="1300" y="488" text-anchor="middle" class="ax">By revenue</text></g>
<g data-at="y3"><column x="1430" y="257" width="200" height="183" class="gray" /><text x="1530" y="235" text-anchor="middle">$67,500</text><text x="1530" y="488" text-anchor="middle" class="ax">By time</text></g>
<text x="1415" y="546" text-anchor="middle" font-weight="500" data-at="y3">Year 3</text>
```

Here are the three years next to each other. [y1] In Year 1, sales were slow, so the straight line was taller. [y2] In Year 2, sales took off, and revenue was taller. [y3] In Year 3, it was revenue again, because the money that was left was coming to an end. You never pick a method and stay with it. You work out both, every year.

## Your own use, or for sale? (recap)

```screen
# The same code, under two sets of rules
table | To use it yourself | To sell it
- @r1 The asset starts | Money is committed | @r1b It is proven to work
- @r2 The asset stops | Ready to use | @r2b Ready for customers
- @r3 Amortize | Straight-line | @r3b The bigger of two
- @r4 Test it | When something goes wrong | @r4b At every balance sheet date
```

Before the question, put this next to the last video. [r1] When a company builds software for itself, the asset starts when the money's committed. [r1b] To sell it, it has to be proven to work. [r2] The first one stops when it's ready to use, [r2b] and the other when customers can get it. [r3] Your own software goes in a straight line. [r3b] For sale, it's the bigger of two amounts. [r4] And you test your own software when something goes wrong, [r4b] but you test this one every time that you close the books.

## One from the book (question)

The question is about a video game. Panda is going to sell it, and there isn't a detailed program design. When does it reach technological feasibility? Every one of these four things will happen at some point, so put them on a timeline first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It has to be tested
[left 40]
list numbers
- @a1 Management commits
- @a2 Coding begins
- @a3 ==@ok The model passes==
- @a4 It is released
[right]
answers
- @x1 Management commits to funding the game's development ;; For software you use yourself
- @x2 Coding of the game's main features begins ;; Nothing is proven yet
- @ok A tested working model matches the product design
- @x3 The finished game becomes available for general release ;; That is where it stops
```

[a1] First, management commits to paying for the game. [x1] That's when the asset starts for software that Panda would use itself. But this game is for sale. [a2] Then the coding begins. [x2] But at that point, nobody knows if it'll work, so it's still research and development. [a3] Then the model gets tested, and it matches the design. [ok] That's it. With no detailed program design, this is the proof that Panda needs. [a4] And the last one is general release. [x3] That's where you stop adding cost, not where you start.

## Where to go next (outro)

So with software for sale, prove it, take the bigger number, and then test it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] We called a lot of things research and development today. In the next video, we'll put a laboratory on one side and a factory on the other, and decide what really belongs there. [date] See you soon.
