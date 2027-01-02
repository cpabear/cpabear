---
number: 11.4
title: Accounting estimates 2: // outside the range, // and always the same way
subtitle: Measure the ones that miss, then look at which way they lean
bear: piggy
voice: Boyd
spoken: shine
links: Auditing Accounting Estimates: the chapter, practice questions, and simulations
---

## Guesses in the statements (hook)

```screen
# An accounting estimate is __@what a guess__
cards h=240
- @e1 ![ski-shop] __@e1+0.4 Who won't pay?__
- @e2 ![broken-ski] __@e2+0.4 What will break?__
- @e3 ![unsold-skis] __@e3+0.4 What won't sell?__
text @ask An auditor asks two things about them
list numbers
- @a1 Is __@a1+0.3* each one reasonable__?
- @a2 Do they all __@a2+0.7* lean the same way__?
--- @dia
# Diamond Foods had to __@ti1 guess a price__
[left 38]
image walnuts 1:1 w=480
[right]
list plain
- @d1 __@d1+0.1 Walnuts__ were a big part of what it sold
- @d2 It bought its walnuts __@d2+0.8 in the fall__
- @d2b It set the price __@d2b+0.5 the next summer__
text @d3 So __@d3+0.2* every quarter__, it guessed the cost
--- @gs
# In February 2010, __@c2 the guess changed__
[left 46]
columns h=430
- (legend) green Cents a pound
- @gs Before | ((@c1 82))
- @c2 After | ((@c2b+0.2 72))
- @oth gray What others paid | ((@oth2=black 87))
[right]
big @eps A lower cost is __@eps+0.8 a higher profit__
table Earnings a share |
- @exp Analysts expected | ((@exp+0.9=black 47 cents))
- @rep It reported | ((@rep+0.6 48 cents))
--- @sec
# The SEC __@sec+0.4=yellow called it fraud__
[left 38]
image walnuts 1:1 w=480
[right]
list plain
- @set In 2014, the company settled for __@set+1.3 $5 million__
- @adm It did not __@adm+0.5 admit or deny it__
small @sec SEC, complaint against Diamond Foods, Inc., // January 9, 2014
```

An accounting estimate is [what] a guess about something that hasn't happened yet. [e1] Which stores won't pay? [e2] Which skis will break? [e3] And which ones won't sell? [ask] An auditor asks two things about those guesses. [a1] Is each one reasonable? [a2] And do they all lean the same way? [dia] Take Diamond Foods, a snack company. It had to [ti1] guess a price, too. [d1] Walnuts were a big part of what it sold. [d2] It bought its walnuts in the fall, [d2b] and it didn't set the price until the next summer. [d3] So every quarter, it had to guess what they cost. [gs] Its books said [c1] 82 cents a pound. [c2] In February 2010, while it was closing the quarter, it changed that to [c2b] 72. [oth] Other buyers were paying about [oth2] 87. [eps] A lower cost means a higher profit. [exp] Analysts expected 47 cents a share, [rep] and it reported 48. [sec] The SEC called it fraud. [set] The company settled for $5 million, [adm] without admitting or denying it. [title] In this video, we'll see [range over] what to do when an estimate misses, [four bias] and what to do when four of them pass, but all lean one way. [signs] Then we'll look for more signs, [clash] deal with evidence that disagrees, [unsure] and ask how wrong a number could be.

## When a number misses the range (range)

```screen
# Some of these stores __@ti1 won't pay__
[left 38]
image ski-factory 1:1 w=480
[right]
big @pol Polar Inc. __@pol+0.4 makes skis__
list plain
- @priv It is __@priv+0.3 not a public company__
- @alw Its allowance for stores // that won't pay is __@m* $180,000__
small @priv So we use AICPA auditing standards (GAAS)
--- @rg
# How far off is it? Measure to __@near2* the nearest end__
svg h=540
<path d="M60 150H1500" stroke="var(--text)" stroke-width="3" />
<g data-at="rg"><path d="M540 122H1260" stroke="var(--tint)" stroke-width="54" /><path d="M540 95V150M1260 95V150" stroke="var(--green)" stroke-width="3" /><text x="900" y="60" text-anchor="middle" font-weight="500" hl="fine">Our range</text></g>
<text data-at="lo" x="540" y="206" text-anchor="middle">$200,000</text><text data-at="hi" x="1260" y="206" text-anchor="middle">$260,000</text>
<g data-at="out"><path d="M300 95V150" stroke="var(--text)" stroke-width="3" /><circle cx="300" cy="150" r="11" fill="var(--text)" /><text x="300" y="60" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="300" y="206" text-anchor="middle">$180,000</text></g>
<g data-at="far"><path d="M300 306H1260M300 288V324M1260 288V324" stroke="var(--quiet)" stroke-width="4" /><text x="1296" y="321" hl="far2=yellow">$80,000</text></g>
<g data-at="mid"><path d="M300 396H900M300 378V414M900 378V414" stroke="var(--quiet)" stroke-width="4" /><text x="936" y="411" hl="mid2=yellow">$50,000</text></g>
<g data-at="near"><path d="M300 486H540M300 468V504M540 468V504" stroke="var(--green)" stroke-width="6" /><text x="576" y="501" ring="near3*">$20,000</text></g>
<text data-at="atl" x="792" y="501" hl="atl+0.3">at least</text>
--- @pt
# What if we have __@pt1 one number__, not a range?
table What our evidence gives us | Measure | The misstatement
- @pt4r A range: $200,000 to $260,000 | To __@pt4s* the nearest end__ | At least $20,000
- @pt1 One number: ((@pt1b $230,000)) | __@pt3* All the way__ to it | ((@pt3b $50,000))
text @jud Both go on our list as __@jud+0.8 a judgmental misstatement__
```

[pol] Polar makes skis, [priv] and it isn't a public company, so we use the AICPA's rules. [alw] It sells to a lot of small stores, and [ti1] some of them won't pay. Its allowance, which is its guess of what it won't collect, is [m] $180,000. [rg] We made our own range, from [lo] $200,000 [hi] to $260,000. [out] So Polar's number is outside it. How big is the misstatement? [far] Is it the distance to the far end, [far2] $80,000? No. [mid] To the middle, [mid2] $50,000? No. [near] We measure to [near2] the nearest end, and that's [near3] $20,000. Any amount inside [fine] our range would be reasonable, so Polar is wrong by [atl] at least that much. [pt] Now change one thing. Say that our evidence gives us [pt1] one number, [pt1b] $230,000, and not a range. Then we measure [pt3] all the way to it, and that's [pt3b] $50,000. [pt4r] So on the exam, check what the auditor has first. A range means [pt4s] the nearest end. [jud] Both of them go on our list of misstatements, as a judgmental one.

## Too high is wrong, too (over)

```screen
# This one is __@o30t too high__
[left 38]
image snowmobile 1:1 w=480
[right]
big @ker Kermode Corp. makes snowmobiles
table Its reserve for repairs |
- @res On the books | ((@res+0.8=black $500,000))
- @rg The top of our range | $470,000
- (total) @o30 Too high, by at least | ((@o30+0.9 $30,000))
--- @care
# Why does an auditor mind __@ti1 a careful guess__?
cards h=230
- @exp ![jar-over] __@exp+0.3 Too much // in the reserve__
- @exp2 ![receipts] __@exp2+0.4 Too much expense // this year__
- @low ![coins-down] __@low+0.4=yellow* Too little profit // this year__
--- @ms
# The SEC found __@ti2=yellow nothing to back it up__
logo microsoft
[left 38]
image computer-box 1:1 w=460
[right]
list plain
- @yrs At the end of each year, __@yrs+0.4 1995 to 1998__
- @m1 Reserves of __@m1+0.6* $200 million to $900 million__
text @q "...not determined from factually based // __@q1=line formulas, analysis or statistics__"
text @set It settled __@set+0.3 without admitting or denying__ it, // and the SEC __@nsm=yellow did not say__ that it used them // to lift a bad year
small @ms SEC, order against Microsoft Corporation, June 3, 2002
--- @our
# What could Kermode Corp. do with __@ti3 an extra reserve__?
columns h=390 $
- (legend) gray What it earned
- (legend) green What it reported
- @y1 Year 1 // __@y1d Adds $40,000__ | ((@y1b=black 150,000)) | ((@y1c 110,000))
- @y2 Year 2 // __@y2d Takes $10,000__ | ((@y2b=black 100,000)) | ((@y2c 110,000))
- @y3 Year 3 // __@y3d Takes $30,000__ | ((@y3b=black 80,000)) | ((@y3c 110,000))
text @flat Three different years, and __@flat+0.6 one flat line__: that is __@nm* smoothing__
```

Now the other side. [ker] Kermode Corp. makes snowmobiles, with a warranty. [res] Its reserve for repairs, which is what it thinks they'll cost, is $500,000. [rg] Our range stops at $470,000. [o30] So it's [o30t] too high, by at least $30,000. [care] You might say that they're just being careful. Why would an auditor mind [ti1] a careful guess? [exp] Because if there's too much in the reserve, [exp2] there's too much expense this year, [low] and too little profit. [ms] The SEC found that Microsoft kept reserves with [ti2] nothing to back them up. [yrs] From 1995 to 1998, [m1] they came to between $200 million and $900 million. [q] They were, quote, "not determined from factually based [q1] formulas, analysis or statistics." [set] It settled, without admitting or denying it. The SEC [nsm] didn't say that it ever used them to lift a bad year. [our] But here's how any company could, with [ti3] an extra reserve. [y1] In Year 1, Kermode earns [y1b] $150,000. It puts [y1d] $40,000 too much in the reserve, and reports [y1c] $110,000. [y2] In Year 2, it earns [y2b] $100,000, takes [y2d] $10,000 out, and reports [y2c] $110,000 again. [y3] In Year 3, it earns only [y3b] $80,000. It takes out [y3d] the last $30,000, and reports [y3c] $110,000. [flat] Three different years, and one flat line. [nm] That's called smoothing, and it hid a decline.

## Four estimates that all pass (four)

```screen
# All four are __@pass inside our range__
svg h=540
<g data-at="f1"><text x="0" y="110" font-weight="500">Stores that won't pay</text><text class="ax" x="656" y="110" text-anchor="end" hl="bot">$200,000</text><text class="ax" x="1344" y="110">$260,000</text><path d="M680 98H1320" stroke="var(--line)" stroke-width="26" /><circle cx="680" cy="98" r="13" fill="var(--text)" /><text x="680" y="58" text-anchor="middle" hl="f1b">$200,000</text></g>
<g data-at="f2"><text x="0" y="242" font-weight="500">Skis that will break</text><text class="ax" x="656" y="242" text-anchor="end">$300,000</text><text class="ax" x="1344" y="242">$380,000</text><path d="M680 230H1320" stroke="var(--line)" stroke-width="26" /><circle cx="760" cy="230" r="13" fill="var(--text)" /><text x="760" y="190" text-anchor="middle" hl="f2b">$310,000</text></g>
<g data-at="f3"><text x="0" y="374" font-weight="500">Skis that won't sell</text><text class="ax" x="656" y="374" text-anchor="end">$140,000</text><text class="ax" x="1344" y="374">$200,000</text><path d="M680 362H1320" stroke="var(--line)" stroke-width="26" /><circle cx="733" cy="362" r="13" fill="var(--text)" /><text x="733" y="322" text-anchor="middle" hl="f3b">$145,000</text></g>
<g data-at="f4"><text x="0" y="506" font-weight="500">An investment</text><text class="ax" x="656" y="506" text-anchor="end">$700,000</text><text class="ax" x="1344" y="506">$800,000</text><path d="M680 494H1320" stroke="var(--line)" stroke-width="26" /><circle cx="1256" cy="494" r="13" fill="var(--text)" /><text x="1256" y="454" text-anchor="middle" hl="f4b">$790,000</text></g>
--- @lean
# Which end __@ti1 helps the profit__?
buckets h=210
- @h1 ![broken-ski] Three reserves
  - @h1b A smaller one is __@h1b+0.8 a smaller expense__
  - @h1c __@h1c+0.3* The low end__ helps
- @h2 ![stake] An investment
  - @h2b It is an asset, so higher is __@h2b+1.3 a higher profit__
  - @h2c __@h2c+0.2* The high end__ helps
--- @all
# All four sit near __@ti2=yellow* the end that helps__
svg h=540
<text x="0" y="110" font-weight="500">Stores that won't pay</text><path d="M680 98H1320" stroke="var(--line)" stroke-width="26" /><path data-at="all+0.2" data-hide="1" data-fx="fade" d="M680 74V122" stroke="var(--green)" stroke-width="9" /><circle cx="680" cy="98" r="13" fill="var(--text)" />
<text x="0" y="242" font-weight="500">Skis that will break</text><path d="M680 230H1320" stroke="var(--line)" stroke-width="26" /><path data-at="all+0.5" data-hide="1" data-fx="fade" d="M680 206V254" stroke="var(--green)" stroke-width="9" /><circle cx="760" cy="230" r="13" fill="var(--text)" />
<text x="0" y="374" font-weight="500">Skis that won't sell</text><path d="M680 362H1320" stroke="var(--line)" stroke-width="26" /><path data-at="all+0.8" data-hide="1" data-fx="fade" d="M680 338V386" stroke="var(--green)" stroke-width="9" /><circle cx="733" cy="362" r="13" fill="var(--text)" />
<text x="0" y="506" font-weight="500">An investment</text><path d="M680 494H1320" stroke="var(--line)" stroke-width="26" /><path data-at="all+1.1" data-hide="1" data-fx="fade" d="M1320 470V518" stroke="var(--green)" stroke-width="9" /><circle cx="1256" cy="494" r="13" fill="var(--text)" />
<g data-at="tot"><path d="M1000 68V524" stroke="var(--quiet)" stroke-width="3" /><text x="1000" y="46" text-anchor="middle" hl="mid">The middle</text></g>
<g data-at="tot"><text x="1360" y="110" hl="g1">$30,000</text><text x="1360" y="242" hl="g2">$30,000</text><text x="1360" y="374" hl="g3">$25,000</text><text x="1360" y="506" hl="g4">$40,000</text></g>
--- @sum
# Small choices can __@ti3* add up__
stack max=125 How far they are from the middles
- @sum green 125 ((@sum+0.6 $125,000)) ;; All four
stack max=125
- @mat gray 100 ((@mat+1.6=black $100,000)) ;; Our materiality
text @nb We __@nb+0.3=yellow* don't record it__. Each number is __@ins still inside__ its range.
```

Back to Polar. It agrees to fix [f1] the allowance, and moves it up to [f1b] $200,000. That's inside our range now, at [bot] the very bottom of it. Then we test three more. [f2] The warranty is [f2b] $310,000, near the bottom. [f3] For skis that won't sell, it's [f3b] $145,000, near the bottom again. [f4] And there's an investment, at [f4b] $790,000. That's near the top. [pass] All four are inside, so none of them is a misstatement. [lean] Now ask which end [ti1] helps Polar's profit. [h1] For the three reserves, [h1b] a smaller one means a smaller expense, [h1c] so it's the low end. [h2] The investment is an asset. [h2b] If its value goes up, so does the profit, [h2c] and it's the high end. [all] So all four of them sit near [ti2] the end that helps. [tot] How far are they from [mid] the middle? [g1] $30,000, [g2] $30,000, [g3] $25,000, [g4] and $40,000. [sum] Together, that's $125,000, [mat] and say that our materiality is $100,000. [nb] We don't record that $125,000, because each number is [ins] still inside its range. But it shows how much small choices can [ti3] add up to.

## Is that bias? (bias)

```screen
# This is what we call __@bias* management bias__
[left 38]
image tilted-scale 1:1 w=480
[right]
list plain
- @nt The numbers are __@nt+0.4* not neutral__
- @in It can be there when __@in+0.8 every number passes__
- @ptn It shows in __@ptn+0.3* a pattern__, not in one estimate
--- @trap
# Two mistakes that are __@ti1=yellow easy to make__
buckets h=210
- @t1 ![stamp] Do nothing
  - @t1b "They are __@t1c=yellow* all inside__, so we are done"
- @t2 ![handcuffs] Call it fraud
  - @t2b "They __@t2c=yellow* all lean__, so somebody cheated"
--- @do
# What do we __@ti2 do about it__?
cards h=220
- @k1 ![checklist] __@k1+0.5 Look at our risks // again__
- @k2 ![report] __@k2+0.5* The statements // as a whole__ ;; Together, __@k2b they // may be material__
- @k3 ![covered-eyes] __@k3+0.7 On purpose?__ ;; It may be __@k3f fraud__
```

The name for this is [bias] management bias. [nt] It means that the numbers aren't neutral. [in] It can be there even when every number passes, [ptn] because it shows in a pattern, and not in one estimate. [trap] There are two mistakes that are [ti1] easy to make here. [t1] One is to do nothing, [t1b] because the numbers are [t1c] all inside. [t2] The other is to call it fraud, [t2b] because they [t2c] all lean one way. [do] So what do we [ti2] do about it? [k1] We look at our risks again, since these estimates are riskier than we thought. [k2] We look at the statements as a whole. The four together [k2b] may be a material misstatement, even if no single one is. [k3] And if it looks like somebody did it on purpose, we ask if it's [k3f] fraud.

## Four more signs (signs)

```screen
# One: a change with __@ti1=yellow no reason__
[left 38]
image factory-machine 1:1 w=480
[right]
table How long it will last |
- @s1 Last year's guess | ((@s1a=black 5 years))
- @s1 This year's guess | ((@s1b 8 years))
- @s1c What is new about it | __@s1c+0.7=yellow* Nothing__
text @s1d Less depreciation each year, // and __@s1e* more profit__
--- @s2
# Two: __@ti2 two stories__ about the same sales
svg h=440
<g data-at="s2a"><rect x="0" y="0" width="640" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="78" font-weight="500" hl="s2m">For one estimate</text><path d="M60 320H580" stroke="var(--line)" stroke-width="3" /><path d="M80 290L240 250L400 200L560 140" fill="none" stroke="var(--green)" stroke-width="7" /></g>
<g data-at="s2b"><rect x="760" y="0" width="640" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="804" y="78" font-weight="500" hl="s2n">In the budget</text><path d="M820 320H1340" stroke="var(--line)" stroke-width="3" /><path d="M840 150L1000 190L1160 240L1320 290" fill="none" stroke="var(--text)" stroke-width="7" /></g>
--- @s3
# Three: __@ti3 just enough__ to make the number
[left 38]
image just-over 1:1 w=480
[right]
list plain
- @s3a A change __@s3a+0.5 while the quarter closes__
- @s3b And the company beats the analysts // by __@s3b+1.1* a cent__
--- @s4
# Four: __@ti4 the same way__, year after year
[left 38]
image old-folder 1:1 w=480
[right]
big @rv Look back at last year's guesses
list plain
- @rv2 __@rv2+0.3 What they said__, next to __@rv2+1.6 what happened__
- @nm A __@nm+0.3* retrospective review__
--- @y1
# Polar Inc. was __@same=yellow* too low every time__
columns h=440 $
- (legend) gray What Polar Inc. guessed
- (legend) green What stores didn't pay
- @y1 Three years ago | ((@y1a=black 150,000)) | ((@y1b 190,000))
- @y2 Two years ago | ((@y2a=black 160,000)) | ((@y2b 205,000))
- @y3 Last year | ((@y3a=black 170,000)) | ((@y3b 220,000))
--- @grd
# We aren't __@grd+0.6=yellow giving last year a grade__
[left 38]
image telescope 1:1 w=480
[right]
big @tr How much can we __@tr+0.9* trust this year's__?
list plain
- @tr2 One miss is __@tr2+0.4 normal__
- @tr3 A pattern means __@tr3+0.8* more risk__ this year
```

What else shows bias? [s1] First, a change with [ti1] no reason. Polar's machines were going to last [s1a] 5 years. Now it says [s1b] 8, and [s1c] nothing about them is new. [s1d] With more years, there's less depreciation in each one, [s1e] and more profit. [s2] Second, [ti2] two stories. [s2a] For [s2m] one estimate, Polar says that its sales will grow. [s2b] In [s2n] its budget, they fall. [s3] Third, [ti3] just enough. That's what the SEC said about Diamond's walnuts. [s3a] The guess changed while the quarter was closing, [s3b] and the company beat the analysts by a cent. [s4] The fourth is [ti4] the same way, year after year. To see that one, [rv] you look back. [rv2] You put what they said next to what happened. [nm] It's called a retrospective review. [y1] Three years ago, Polar guessed that [y1a] $150,000 wouldn't be paid. It was [y1b] $190,000. [y2] Then it guessed [y2a] $160,000, and it was [y2b] $205,000. [y3] Last year, [y3a] $170,000, and [y3b] $220,000. So Polar was [same] too low every time. [grd] We aren't giving last year's guess a grade. [tr] We want to know how much to trust this year's. [tr2] One miss is normal, because it's a guess. [tr3] But a pattern means more risk this year.

## When the evidence disagrees (clash)

```screen
# Is this factory worth __@ti1 what the books say__?
[left 50]
doc Management's model ;; __@wf The west factory__
- @m1 Sales this year | ((@m1b=black $4 million))
- @m2 Sales after that | __@m2b Up 10% a year__
[right]
doc Minutes of the board ;; __@cu Its largest customer__
- @n1 What it will do | __@n1b=yellow* Leave__
- @n2 Its share of the sales | ((@n2b 30%))
[full]
text @gap That is __@gap+0.4 $1.2 million__ of sales, and the model __@gap2=yellow* doesn't know__
--- @res
# We __@ti2=yellow don't pick__ the paper that we like
[left 38]
image review-talk 1:1 w=480
[right]
list numbers
- @r1 Ask management to __@r1+0.8 change the model__
- @r2 Then __@r2+0.3 test the new one__
text @r3 We __@r3+0.2* settle it first__, and then accept the number
--- @sp
# What if __@ti3 a specialist__ made the number?
buckets h=210
- @sp1 ![engineer] Management's specialist
  - @q1 Do they __@q1+0.3 know how__?
  - @q2 Can they do __@q2+0.3 this job__?
  - @q3 Are they __@q3+0.3 objective__?
- @sp2 ![magnifier] Our own specialist
  - @q4 The conclusion is __@q4+0.6* still ours__
```

Sometimes, two pieces of evidence disagree. Polar has to decide if [wf] its west factory is still worth [ti1] what the books say. [m1] Its model starts with sales of [m1b] $4 million, [m2] and they go [m2b] up 10% a year. [n1] Then we read the minutes of the board. The factory's [cu] largest customer is going to [n1b] leave, [n2] and it buys [n2b] 30% of what the factory makes. [gap] That's $1.2 million, and [gap2] the model doesn't know. [res] We [ti2] don't pick the paper that we like. [r1] We ask management to change the model, [r2] and then we test the new one. [r3] We settle it first, and then we accept the number. [sp] And if [ti3] a specialist made the number, such as an appraiser? [sp1] When it's management's specialist, we ask three things. [q1] Do they know how? [q2] Can they do this job? [q3] And are they objective? Then we learn enough about the work to judge it. [sp2] When it's our own specialist, [q4] the conclusion is still ours.

## How wrong could it be? (unsure)

```screen
# One number, and __@ti1=yellow no questions__
[left 38]
image careless 1:1 w=480
[right]
big @one A company books what its model says
list
- (x@n1) @n1 Nobody asked __@n1+0.4=yellow how different // it could be__
- (x@n2) @n2 The notes __@n2+0.4=yellow don't say // it's a guess__
--- @stp
# Three steps, __@ti2 in this order__
list numbers
- @u1 __@u1+0.4* Ask management__ to do more ;; @u1b Study it, think again, or say more in the notes
- @u2 Make __@u2c* our own__ number or range ;; @u2 Only if their answer is __@u2+0.7=yellow not enough__
- @u3 Look at __@u3b* the control__ ;; @u3c If it failed, we __@u3c+0.3 report it__
--- @nts
# The number can be fine, and __@ti3=yellow the note wrong__
[left 52]
doc Note 4: Stores that won't pay ;; Polar Inc.
- @nt1 Our estimate | $200,000
- @nt2 What it depends on | Stores that close
- @nt3 If more of them close | __@nt3b=yellow* Not there__
[right]
image notes 1:1 w=420
--- @rep
# At the end, they __@ti4 put it in writing__
[left 38]
image letter-desk 1:1 w=480
[right]
big @rep What management says about its estimates
list ticks
- @w1 __@w1+0.2 The methods__ were right
- @w2 So were the significant __@w2+0.6 assumptions__
- @w3 And so was __@w3+0.3 the data__
```

One more problem. [one] A company runs a model, gets a number, and books it. [ti1] There are no questions. [n1] Nobody asked how different it could be, [n2] and the notes don't say that it's a guess. [stp] There are three steps, and the exam wants them [ti2] in this order. [u1] First, ask management to do more. [u1b] It can study the number, think about it again, or say more in the notes. [u2] Second, only if that's not enough, [u2c] we make our own number or range. [u3] And third, we look at [u3b] the control. [u3c] If it failed, we report that, too. [nts] And read the notes. [nt1] The number can be fine, and [ti3] the note can still be wrong. [nt2] It may have to say what the number depends on, [nt3] and how much it would move if that changed. [nt3b] If it isn't there, that's a misstatement, too. [rep] At the end, management [ti4] puts it in writing: [w1] its methods, [w2] its significant assumptions, [w3] and its data were right for the job.

## The whole thing on one screen (recap)

```screen
# From one number to all of them
recap
- @r1 :ruler: Outside our range | Measure to __@z1* the nearest end__
- @r2 :map-pin: Only one number | Measure __@z2* all the way__
- @r3 :piggy-bank: Too high | __@z3* Wrong, too__: it can lift a later year
- @r4 :scale: All lean one way | __@z4* May be bias__, even inside the range
- @r5 :history: Last year's guesses | Compare them with __@z5* what happened__
- @r6 :files: Two papers disagree | __@z6* Settle it first__
```

So here it is. [r1] When an estimate is outside our range, we measure to [z1] the nearest end. [r2] When we only have one number, we measure [z2] all the way to it. [r3] A reserve that's too high is [z3] wrong, too, because it can lift the profit of a later year. [r4] When every estimate leans one way, it [z4] may be bias, even if they're all inside. [r5] Look back, and compare last year's guesses with [z5] what happened. [r6] And when two papers disagree, [z6] settle it before you accept the number.

## Where to go next (outro)

[links] So don't only ask if a number is right. Ask which way it leans. [next] In the next video, we'll take one estimate, the money that customers will never pay, and audit it from start to finish.
