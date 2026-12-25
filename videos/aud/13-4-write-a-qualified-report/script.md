---
number: 13.4
title: Simulation: // write a qualified report
subtitle: Work out the effects, and then fix the draft
bear: laptop
strip: Balance sheet | Income | The opinion | The basis
links: This simulation, more like it, and the chapter
---

## Three stories on one page (hook)

```screen
# This draft can't make up its mind
[left 44]
svg h=500
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="480" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="h1" data-fx="sweep" x="35.5" y="172.8" width="263.5" height="13.1" fill="var(--marker)" />
<rect data-at="h2" data-fx="sweep" x="267.6" y="216.8" width="346.1" height="13.1" fill="var(--marker)" />
<rect data-at="h2" data-fx="sweep" x="35.5" y="260.8" width="337.0" height="13.1" fill="var(--marker)" />
<rect data-at="h3" data-fx="sweep" x="35.5" y="330.8" width="416.3" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Calloway Reyes LLP</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500" style="font-size:32px">Adverse Opinion</text>
<text x="40" y="228" style="font-size:32px">In our opinion, except for the possible</text>
<text x="40" y="272" style="font-size:32px">effects of the matter...</text>
<text x="40" y="342" font-weight="500" style="font-size:32px">Basis for Qualified Opinion</text>
<rect x="40" y="370" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="388" width="520" height="7" rx="3.5" fill="var(--line)" />
</g>
[right]
note @h1 The heading ;; Says adverse
note @h2 The opinion ;; Worded as if evidence were missing
note @h3 The next heading ;; Says qualified
```

Somebody on our staff has drafted an auditor's report on Thornbury Medical Devices. Read it from the top. [h1] The heading says that the opinion is adverse. [h2] But the sentence under it says "except for the possible effects," and that's how you'd word it if you couldn't get the evidence. [h3] And then the next heading says that the opinion is qualified. That's three different stories on one page. [title] In this simulation, we'll work out the numbers first, and then we'll fix that report, one line at a time.

## What is on the screen (view)

```screen
# One exhibit, and two parts
[left 68]
shot exam-view.png
- @memo (until@cells) box 2008,228,940,1404
- @cells box 1254,1149,398,516
[right]
list numbers
- @memo The memo ;; It opens beside the task
- @cells Part 1 ;; Six amounts
- @report Part 2 ;; The draft report, farther down
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [memo] There's only one exhibit, a memo from the audit senior, and it opens beside the task. [cells] Part 1 is a schedule with six amounts to fill in. [report] Part 2 is farther down. It's the draft report, with some of the text underlined. For each piece, you can choose a revision from a list, leave it the way it is, or delete it.

## Read the memo (plan)

```screen
# Read the memo before you touch a cell
[left 62]
doc Memo ;; Thornbury Medical Devices, Year 2
- @c Development costs, Year 1 | $800,000
- @c+1 Development costs, Year 2 | 1,200,000
- @am Years to amortize each one | 4
- @tax Deferred tax on the balance | 25%
- @eq ~~@eqx Laboratory equipment~~ | ~~@eqx 300,000~~
[right]
note @con The partner decided ;; Material, but ==@con+1 not pervasive==
```

Read the memo once, all the way through, before you touch a cell. [c] Thornbury is developing a blood analyzer, and it's been putting the costs on its balance sheet. $800,000 in Year 1, and $1,200,000 in Year 2. [am] It spreads each year's costs over four years, starting with the year after. [tax] And it records deferred tax on the balance, at 25%. [eq] Then there's $300,000 of laboratory equipment. That can be used on other projects, so it does belong on the balance sheet, and Thornbury got it right. [eqx] Let it go. [con] And don't miss the last line. The partner has decided that this is material, but not pervasive. Hold on to that for part 2.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish both parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## None of it is an asset (asset)

```screen
strip 1
# None of this should be on the balance sheet
bridge h=430 $
- @b0 (start) Year 1 costs | 800,000
- @b1 Year 2 costs | +1,200,000
- @b2 Amortization | -200,000
- @b3 (total) On the balance sheet | 1,800,000
--- @split
strip 1
# If the asset goes, two other things go with it
stack max=1800 Capitalized development costs: $1,800,000
- @eq gray 1350 $1,350,000 ;; Stockholders' equity
- @dt green 450 $450,000 ;; Deferred tax liability
text @adds Three cells done, and ==@adds+0.6 they have to add up==
strip done 1 @adds $1,800,000
```

Welcome back. Start with the balance sheet at the end of Year 2. [b0] The account began with $800,000 in Year 1. [b1] Year 2 added $1,200,000. [b2] And in Year 2, Thornbury took the first amortization, a quarter of the $800,000. [b3] That leaves $1,800,000. So how much of it should be there? None. Design, prototypes, and testing are research and development, and GAAP says to expense those costs when you incur them. It doesn't matter how promising the analyzer is. So the first cell is the whole balance. [split] Now, if that asset goes away, what goes with it? [dt] The deferred tax does. That's 25% of it, or $450,000. [eq] The rest got into equity, so equity is too high by $1,350,000. [adds] That's three of the six cells, and they have to add up.

## Only Year 2 (income)

```screen
strip 2
# Year 2 already took $200,000 of expense
[left 50]
table tight Year 2 expense | Amount
- @g Under GAAP | $1,200,000
- @e On the books | 200,000
- (total) @d Not taken | $1,000,000
[right]
table tight Year 2 overstatement | Amount
- @p Income before tax | $1,000,000
- @t Income tax, 25% | 250,000
- (total) @n Net income | $750,000
strip done 2 @n $750,000
```

Now the income statement, and only for Year 2. This is where most people slip. [g] Under GAAP, Year 2 would have the full $1,200,000 of expense. So it's tempting to say that income is too high by $1,200,000. [e] But Thornbury did take some expense, the $200,000 of amortization, and GAAP wouldn't have that at all. [d] So the difference is $1 million. [p] That's how much income before income taxes is overstated. [t] The tax on it is overstated by 25%, or $250,000. [n] And net income is too high by $750,000.

## Check it (check)

```screen
strip 2
# The two years add up to equity
bridge h=430 $
- @y1 (start) Year 1 net income | 600,000
- @y2 Year 2 net income | +750,000
- @tot (total) Equity | 1,350,000
```

Before you go on, check it. The Year 1 statements aren't in this report, but Year 1 is still sitting in equity. There was no amortization in Year 1, so income was too high by the whole $800,000. [y1] After tax, that's $600,000. [y2] Add the $750,000 from Year 2, [tot] and you get $1,350,000. That's the number we already had for equity. If yours don't agree, look at the amortization again.

## Fix the opinion (opinion)

```screen
strip 3
# We know the effects, so nothing is "possible"
[left 50]
svg h=500
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="790" height="480" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="hx+0.6" data-fx="sweep" x="35.5" y="216.8" width="279.7" height="13.1" fill="var(--marker)" />
<text x="395" y="50" text-anchor="middle" class="ax">Calloway Reyes LLP</text><path class="gr" d="M40 68H750" />
<text x="395" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500" style="font-size:32px">Adverse Opinion</text>
<text data-at="hx+0.3" data-fx="fade" x="40" y="228" font-weight="500" style="font-size:32px">Qualified Opinion</text>
<text x="40" y="288" style="font-size:32px">In our opinion, except for the possible effects of</text>
<text x="40" y="332" style="font-size:32px">the matter described in the Basis for Qualified</text>
<text x="40" y="376" style="font-size:32px">Opinion section of our report, the accompanying</text>
<text x="40" y="420" style="font-size:32px">financial statements present fairly...</text>
<path data-at="hx" data-fx="sweep" d="M36.0 174.1H297.5" stroke="var(--quiet)" stroke-width="4" />
<path data-at="sx" data-fx="sweep" d="M480.3 278.1H612.3" stroke="var(--quiet)" stroke-width="4" />
</g>
[right]
table tight It says | When
- @w1 "the effects" | Misstated
- @w2 "the possible effects" | Unknown
- @w3 "because of the..." | Adverse
strip done 3 @w3 Qualified
```

Now the report. We know that it's a misstatement, and the partner said that it isn't pervasive. So you already know the opinion. The heading says adverse. [hx] It should say Qualified Opinion. Then comes the sentence itself, "except for the possible effects of the matter." [w1] When you know that something is wrong, you write "the effects." [w2] You'd write "the possible effects" if you couldn't find out. [sx] But we did find out. We just worked out six numbers. So "possible" comes out. [w3] The list has one more choice, "because of the significance of the matter." That's how an adverse opinion begins, so leave that one alone, too.

## Fix the basis (basis)

```screen
strip 4
# One of these sentences is already right
svg h=330
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="1680" height="316" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="g+0.4" data-fx="sweep" x="51.5" y="123.4" width="1199.8" height="14.7" fill="var(--marker)" />
<text x="56" y="80" style="font-size:36px">Accounting principles generally accepted in the United States of America require that</text>
<text x="56" y="136" style="font-size:36px">research and development costs be charged to expense when incurred.</text>
<text x="56" y="214" style="font-size:36px">Management has not determined the effects of this departure, and accordingly we</text>
<text x="56" y="270" style="font-size:36px">have not quantified them.</text>
<path data-at="m+0.8" data-fx="sweep" d="M52.0 202.8H1433.5" stroke="var(--quiet)" stroke-width="4" />
<path data-at="m+1.1" data-fx="sweep" d="M52.0 258.8H494.8" stroke="var(--quiet)" stroke-width="4" />
</g>
[left 50]
note @g The rule ;; Right, so keep the original text
[right]
note @m The amounts ;; We worked them out, so give them
--- @fill
strip 4
# Part 1 goes straight into the report
table tight "...would have been decreased by..." | Amount
- @f1 Capitalized development costs | $1,800,000
- @f2 Deferred tax liability | 450,000
- @f3 Income tax expense | 250,000
- @f4 Net income | 750,000
- @f5 Stockholders' equity | 1,350,000
```

Next is the basis for the qualified opinion. It has to tell the reader what's wrong, and by how much. [g] The first sentence gives the GAAP rule, that research and development gets expensed when it's incurred. That's right. So choose "original text." Being underlined doesn't make it wrong. [m] The second sentence says that management hasn't worked out the effects, so we haven't, either. That won't do. If it's practicable to put amounts on it, the report has to give them, whether or not management did. And we know that it's practicable, because we just did it. [fill] So here's where part 1 goes. The right choice lists five items, in this order. [f1] The development costs, [f2] the deferred tax liability, [f3] income tax expense, [f4] net income, [f5] and equity. It also says that they would have been decreased, and that fits, since every one of them is too high.

## Two lines near the end (ending)

```screen
strip 4
# One word goes in, and one paragraph comes out
svg h=390
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="1680" height="372" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="q+0.5" data-fx="sweep" x="435.9" y="123.4" width="161.0" height="14.7" fill="var(--marker)" />
<text data-at="q1" data-fx="fade" x="56" y="80" style="font-size:36px">We believe that the audit evidence we have obtained is sufficient and appropriate to</text>
<text data-at="q" data-fx="fade" x="56" y="136" style="font-size:36px">provide a basis for our qualified audit opinion.</text>
<text x="56" y="222" font-weight="500" style="font-size:36px">Emphasis of Matter</text>
<text x="56" y="278" style="font-size:36px">We draw attention to Note 5, which describes the Company's policy of capitalizing</text>
<text x="56" y="334" style="font-size:36px">development costs. Our opinion is not modified with respect to this matter.</text>
<path data-at="ex" data-fx="sweep" d="M52.0 210.8H389.4" stroke="var(--quiet)" stroke-width="4" />
<path data-at="ex+0.3" data-fx="sweep" d="M52.0 266.8H1432.8" stroke="var(--quiet)" stroke-width="4" />
<path data-at="ex+0.6" data-fx="sweep" d="M52.0 322.8H1318.2" stroke="var(--quiet)" stroke-width="4" />
</g>
[left 50]
note @q The evidence was fine ;; The accounting was not
[right]
note @e Emphasis ;; Only for something presented properly
strip done 4 @e Five amounts
```

Two more. [q1] The basis ends by saying that our evidence is sufficient and appropriate to provide a basis for our audit opinion. That's almost right. [q] It has to say our "qualified" audit opinion. Another choice says that we couldn't get enough evidence, and that isn't true. We had plenty. It was the accounting that was wrong. [e] And the last thing in the draft is an emphasis-of-matter paragraph about the same note. [ex] Delete it. A paragraph like that points readers to something that's presented properly. It can't make up for something that isn't, and the basis has already told them about it.

## The finished report (final)

```screen
# Now the page tells one story
[left 44]
svg h=600
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="590" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="r1" data-fx="sweep" x="35.5" y="172.8" width="279.7" height="13.1" fill="var(--marker)" />
<rect data-at="r2" data-fx="sweep" x="220.3" y="216.8" width="392.3" height="13.1" fill="var(--marker)" />
<rect data-at="r3" data-fx="sweep" x="248.3" y="326.8" width="408.9" height="13.1" fill="var(--marker)" />
<rect data-at="r3" data-fx="sweep" x="35.5" y="370.8" width="451.6" height="13.1" fill="var(--marker)" />
<rect data-at="r4" data-fx="sweep" x="324.4" y="414.8" width="206.6" height="13.1" fill="var(--marker)" />
<rect data-at="r4" data-fx="sweep" x="35.5" y="458.8" width="331.4" height="13.1" fill="var(--marker)" />
<rect data-at="r5" data-fx="sweep" x="281.4" y="502.8" width="362.4" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Calloway Reyes LLP</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500" style="font-size:32px">Qualified Opinion</text>
<text x="40" y="228" style="font-size:32px">...except for the effects of the matter...</text>
<text x="40" y="294" font-weight="500" style="font-size:32px">Basis for Qualified Opinion</text>
<text x="40" y="338" style="font-size:32px">...require that research and development</text>
<text x="40" y="382" style="font-size:32px">costs be charged to expense...</text>
<text x="40" y="426" style="font-size:32px">...would have been decreased by</text>
<text x="40" y="470" style="font-size:32px">$1,800,000, $450,000...</text>
<text x="40" y="514" style="font-size:32px">...a basis for our qualified audit opinion.</text>
</g>
[right]
list
- @r1 The opinion ;; Qualified
- @r2 The wording ;; The effects, not the possible ones
- @r3 The rule ;; What GAAP requires
- @r4 The amounts ;; From part 1
- @r5 The evidence ;; Enough for a **qualified** opinion
```

Now read it again from the top, the way a banker would. [r1] It's a qualified opinion. [r2] The statements are fairly presented, except for the effects of this matter. [r3] Here's what GAAP requires. [r4] Here's how far off the numbers are. [r5] And here's why you can believe us. It's one story, from the first line to the last.

## Take these with you (recap)

```screen
# When you have to fix a report
recap
- @k1 Find the partner's conclusion | It decides the heading
- @k2 Look for "possible" | Only when the evidence is missing
- @k3 Undo what was recorded | Not only what should have been
- @k4 Check against equity | Both years, after tax
- @k5 Keep what is right | Underlined is not the same as wrong
```

So here's what to take to the next one. [k1] Look for the conclusion in the exhibits, because it decides the heading. [k2] Look for the word "possible," and ask if the evidence is really missing. [k3] When you work out the effects, take out what the client recorded, like that amortization, as well as putting in what it left out. [k4] Check yourself against equity. [k5] And if a line is right, leave it alone.

## Where to go next (outro)

That's a whole report, with the numbers behind it. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] We just deleted an emphasis-of-matter paragraph. In the next video, you'll see where one does belong. [date] See you there.
