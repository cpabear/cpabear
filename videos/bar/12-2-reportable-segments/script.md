---
number: 12.2
title: Which segments must be reported?
subtitle: Five businesses, three tests, and one check at the end
bear: pie
voice: Tegan
spoken: shine
---

## Five businesses, one statement (hook)

```screen
# Segment reporting: __@s0* one company, split up__
cards h=190
- @t1 ![tagged-tents] Tents
- @t2 ![canvas-rolls] Canvas
- @t3 ![bike-shop] Bikes
- @t4 ![boat] Boats
- @t5 ![camp-gear] Rentals
text @sg Five businesses, or __@sg2* segments__, inside Grizzly Inc.
--- @nu
# One number can __@c0 hide a bad business__
[left 40]
image bike-shop 1:1 w=460
[right]
table Grizzly Inc. | In millions
- @a Revenue | ((@a1=black $800))
- @b Profit of the five segments | ((@b1=black $90))
- @c Bikes alone | ((@c1 $(60)))
text @ow Its owners __@ow+0.4* want to know that__
```

Segment reporting means that a public company [s0] splits up its numbers, business by business. Take Grizzly Inc. [t1] It sells tents, [t2] canvas, [t3] bikes, [t4] and boats, [t5] and it rents out camping gear. [sg] Those are five businesses, and the rules call them [sg2] segments. [nu] Why split them up? [a] Put it all together, and Grizzly has [a1] $800 million of revenue. [b] Its five segments made [b1] $90 million of profit. That looks healthy, but the number is [c0] hiding something. [c] There's a bike business in there, and it [c1] lost $60 million. [ow] If you owned stock in Grizzly, you'd want to know that. And Grizzly might prefer not to say. [title] In this video, we'll see [what] what counts as a segment, and run the three tests, on [revenue] revenue, [profit] profit, [assets] and assets. Then comes [check] a check at the end. We'll also see [group] when two segments can be one, [years] what happens next year, and [note] what the note shows.

## What is a segment? (what)

```screen
# You use __@w0* the pieces that the boss uses__
[left 38]
image boss 1:1 w=480
[right]
big @cd __@cd1* Chief operating decision maker__
text @cd2 Or CODM: whoever decides // __@cd3 where the money goes__
small @cd4 Often the CEO, or a group of leaders
--- @se
# A segment has __@se0 three things__
list numbers
- @w1 It __@w1b* does business__ ;; @w1c Even if only inside the company
- @w2 Its __@w2b* results are reviewed__ ;; @w2c By the decision maker, regularly
- @w3 It has __@w3b* its own numbers__ ;; @w3c Discrete financial information
--- @hq
# Headquarters is __@hq1=yellow* not a segment__
[left 38]
image head-office-not-included 1:1 w=480
[right]
list plain
- @hq2 It runs the company
- @hq3 It earns nothing, // or __@hq4 a little on the side__
--- @te
# Which of the five must be reported?
[left 38]
image height-bar 1:1 w=460
[right]
list plain
- @te1 Three tests: revenue, profit, and assets
- @te2 The line is always __@te2b* 10%__
- @te3 Passing __@te3b* any one__ is enough
```

Grizzly doesn't get to invent the pieces for the report. It has to use [w0] the ones that the boss already uses to run the company. The rules have a name for that person. [cd] It's [cd1] the chief operating decision maker, [cd2] or {CODM|C O D M}. That's whoever decides [cd3] where the money goes. [cd4] Often it's the CEO, but it can be a group, too. [se] So a segment has [se0] three things. [w1] It [w1b] does business. It can earn revenue, [w1c] even if it only sells to other parts of Grizzly. [w2] Its [w2b] results are reviewed [w2c] by the decision maker, regularly. [w3] And it has [w3b] its own numbers. The exam calls that [w3c] discrete financial information. [hq] Headquarters [hq1] isn't a segment. [hq2] It runs the company, [hq3] but it earns nothing, or [hq4] a little on the side, like rent from a spare floor. So Grizzly has five segments. [te] Now, which ones have to be reported by themselves? [te1] There are three tests: revenue, profit, and assets. [te2] The line is always [te2b] 10%, [te3] and passing [te3b] any one of them is enough.

## Test 1: revenue (revenue)

```screen
# Canvas sells __@in0* to Tents__, too
[left 38]
image sewing-tent 1:1 w=460
[right]
table Canvas | In millions
- @in1 Sales to customers | ((@in1+0.4=black $20))
- @in2 Sales to Tents | ((@in2+0.4=black 100))
- (total) @in3 For this test | ((@in3+0.3 $120))
--- @ba
# Revenue: 10% of __@to* all segment revenue__
svg h=590
<text data-at="a" x="0" y="98">Tents</text>
<bar data-at="a" x="260" y="60" width="1100" height="52" class="gray" /><text data-at="a" x="1388" y="98" hl="ta">$540</text>
<text data-at="b" x="0" y="202">Canvas</text>
<bar data-at="b" x="260" y="164" width="245" height="52" class="gray" /><text data-at="b" x="532" y="202" hl="tb">$120</text>
<text data-at="c" x="0" y="306">Bikes</text>
<bar data-at="c" x="260" y="268" width="143" height="52" class="gray" /><text data-at="c" x="471" y="306">$70</text>
<text data-at="d" x="0" y="410">Boats</text>
<bar data-at="d" x="260" y="372" width="173" height="52" class="gray" /><text data-at="d" x="471" y="410">$85</text>
<text data-at="e" x="0" y="514">Rentals</text>
<bar data-at="e" x="260" y="476" width="173" height="52" class="gray" /><text data-at="e" x="471" y="514">$85</text>
<path data-at="line" d="M443 40V560" stroke="var(--text)" stroke-width="3" stroke-dasharray="7 7" /><text data-at="line" x="443" y="24" text-anchor="middle" ring="line+0.3">$90</text>
<text data-at="tot" x="880" y="410" class="ax">All five, in millions</text><text data-at="tot" x="1230" y="410" ring="tot+0.4">$900</text>
--- @wr
# Use __@wr1=yellow the wrong total__, and two slip in
table In millions | 10% of it | Boats and Rentals, $85 each
- @x1 All segment revenue, $900 | ((@x1b=black $90)) | @x1c They fail
- @x2 The income statement, $800 | ((@x2b=black $80)) | @x2c __@x2d=yellow* They pass, by mistake__
```

The first test is revenue. But which sales count? Look at Canvas. [in1] It sold only $20 million of cloth to customers. [in2] But it also sold $100 million [in0] to Tents, inside the company. For this test, both of them count. [in3] So Canvas has $120 million. [ba] Now line up all five. [a] Tents has $540 million. [b] Canvas has its 120. [c] Bikes has 70, [d] Boats has 85, [e] and Rentals has 85, too. [tot] Add them up, and you get $900 million. [to] That's all the segment revenue, with the inside sales in it. [line] So the line is 10% of that, $90 million, and landing right on it is enough. [ta] Tents is over the line, [tb] and so is Canvas. The other three aren't, but they get two more chances. [wr] Now watch what happens if you use [wr1] the wrong total. [x1] With $900 million, [x1b] the line is 90, [x1c] and Boats and Rentals fail. [x2] The income statement says $800 million, because the inside sales are gone from it. [x2b] 10% of that is 80, [x2c] and suddenly, [x2d] both of them pass, by mistake.

## Test 2: profit or loss (profit)

```screen
# Keep profits and losses __@p0* apart__
stack max=150 Profits: $150
- @p gray 116 $116 ;; Tents
- @p2 gray 34 $34 ;; Canvas, Boats, and Rentals
stack max=150 Losses: $60
- @l green 60 $60 ;; Bikes
--- @tt
# The line is 10% of __@t0* the larger side__
[left 38]
image height-bar 1:1 w=440
[right]
eq @t $150 | @t2 × 10% | @t3 = ((@t3+0.3 $15))
small Grizzly Inc., in millions of dollars
text @t4 Landing __@t4b right on it__ is enough
--- @go
# Now compare each one, __@go1* and ignore the sign__
[left 60]
table In millions | Profit or loss | At least $15?
- @r1 Tents | $116 | @r1+0.6 Yes
- @r2 Canvas | 8 | @r2+0.6 No
- @r3 Bikes | ((@r3b (60))) | @r3b __@r3c* Yes__
- @r4 Boats | 14 | @r4+0.6 No
- @r5 Rentals | 12 | @r5+0.6 No
[right]
image tagged-bikes 1:1 w=420
--- @ne
# __@ne1=yellow The net profit__ gives you the wrong line
eq @n1 $150 | @n2 - $60 | @n3 = ((@n3+0.3=black $90))
text @n4 10% of $90 is ((@n4b=black $9)), not $15
text @n5 Boats at $14 and Rentals at $12 would __@n5b=yellow pass by mistake__
```

The second test is profit or loss, and this is where most people slip. [p] Tents made $116 million. [p2] Canvas, Boats, and Rentals made 34 more, so that's $150 million of profits. [l] Bikes lost $60 million. Don't subtract one from the other. [p0] Keep the two sides apart. [tt] Then take [t0] the larger side. [t] That's the profits, $150 million, [t2] times 10%, [t3] so the line is $15 million. [t4] Again, landing [t4b] right on it is enough. [go] Now compare each segment, [go1] and ignore the sign. [r1] Tents made 116, so it passes again. [r2] Canvas made 8. No. [r3] Bikes [r3b] lost 60, and that's a lot more than 15, so [r3c] it passes. And that's the point of the test. A big loss is just what investors want to see. [r4] Boats made 14. So close, but no. [r5] And Rentals made 12. [ne] What if you'd used [ne1] the net profit? [n1] $150 million, [n2] minus the loss of 60, [n3] is 90. [n4] Then your line would be [n4b] $9 million, not 15, [n5] and Boats and Rentals would [n5b] pass by mistake. So never start from the net.

## Test 3: assets (assets)

```screen
# Assets: 10% of __@as0* the total for all five__
[left 60]
table In millions | Assets | At least $150?
- @a1 Tents | $900 | @y1 __@y1* Yes__
- @a2 Canvas | 100 | @y2 No
- @a3 Bikes | 110 | @y3 No
- @a4 Boats | 270 | @y4 __@y4* Yes__
- @a5 Rentals | 120 | @y5 No
- (total) @a6 All five | ((@a6+0.3 $1,500))
[right]
image boat 1:1 w=420
--- @done
# Four are in, and __@b5c* one is out__
table | Revenue | Profit or loss | Assets | Report it?
- @b1 Tents | Yes | Yes | Yes | @b1+0.6 __Yes__
- @b2 Canvas | Yes | No | No | @b2+0.6 __Yes__
- @b3 Bikes | No | Yes | No | @b3+0.6 __Yes__
- @b4 Boats | No | No | Yes | @b4+0.6 __Yes__
- @b5 Rentals | No | No | No | @b5b __@b5b+0.3=yellow No__
--- @ot
# Rentals goes in a group called __@ot1* all other__
[left 38]
image camp-gear 1:1 w=460
[right]
list plain
- @ot2 The note says __@ot2b what is in it__
- @ot3 Grizzly Inc. may still __@ot3b* show it by itself__ // if that helps readers
```

The third test is assets, and it works like the first one: 10% of [as0] the total for all five. [a1] Tents has 900, [a2] Canvas 100, [a3] Bikes 110, [a4] Boats 270, [a5] and Rentals 120. [a6] Together, that's $1,500 million, so the line is 150. [y1] Tents passes. [y2] Canvas doesn't, [y3] and neither does Bikes. [y4] But Boats has $270 million. It missed the first two tests, and now it's in. [y5] And Rentals has only 120. That's a no. [done] So who gets reported? [b1] Tents passed all three. [b2] Canvas is in because of its revenue. [b3] Bikes is in because of its loss. [b4] Boats is in because of its assets. [b5] And Rentals missed every time, [b5b] so it doesn't have to be reported [b5c] by itself. [ot] It goes in a group called [ot1] all other, [ot2] and the note says [ot2b] what's in that group. But that's only the minimum. [ot3] Grizzly can still [ot3b] show Rentals by itself, if that would help its readers.

## One check at the end (check)

```screen
# Do they cover __@m0* 75%__ of sales to customers?
stack max=800 h=130 Sales to customers, in millions: __@m1 $800__
- @c green 715 $715 ;; Tents, Canvas, Bikes, and Boats
- @o gray 85 $85 ;; Rentals
- (mark) @m 600 75% is $600
--- @qq
# $715 million is __@q0 enough__
[left 38]
image scale 1:1 w=420
[right]
eq @q1 $715 | @q2 ÷ $800 | @q3 = ((@q3+0.3 89%))
text @q4 More than __@q4+0.2* 75%__, so the check is passed
--- @sh
# What if it covers __@sh1=yellow only 70%__?
stack max=100 h=130 Sales to customers
- @sh1 green 70 70% ;; Reported
- @sh3 green 8 8% ;; Next
- @sh3+0.5 gray 22 22% ;; All other
- (mark) @sh2 75 75%
text @sh4 Add another segment, even one that __@sh4b* failed all three tests__
text @ten More than about __@ten1=yellow* ten segments__ may be too much detail
```

You aren't done yet, because there's one check at the end. The segments that you report have to cover at least [m0] 75% of the company's revenue. And this time, only sales to customers count. So here, we do use [m1] the $800 million. [m] 75% of that is $600 million. [c] The four segments sold $715 million to customers, [o] and Rentals sold the other 85. [qq] Is that [q0] enough? [q1] Take 715, [q2] divide it by 800, [q3] and you get 89%. [q4] That's more than 75, so Grizzly passes the check. [sh] But what if the four had covered [sh1] only 70%? [sh2] That's short of 75. [sh3] Then Grizzly has to add another segment, [sh4] even one that [sh4b] failed all three tests, and keep going until it gets to 75. [ten] There's no top limit. But once a company has [ten1] more than about ten, it should ask itself if that's too much detail.

## When two can be one (group)

```screen
# __@g0* Before the tests__: are they really alike?
[left 38]
image two-shops 1:1 w=480
[right]
list ticks
- @g1 Similar margins over the long run
- @g2 __@g2b What__ they sell
- @g3 __@g3b How__ they make it
- @g4 __@g4b Who__ buys it
- @g5 __@g5b How it gets__ to the customer
- @g6 __@g6b Who regulates__ it
--- @h0
# __@h1* After the tests__: two small ones
[left 38]
image canoe-rack 1:1 w=480
[right]
list plain
- @h2 Both __@h2b* failed all three tests__
- @h3 Their margins are similar
- @h4 And __@h4b* most of the five__ match
--- @cn
# Canoes and kayaks: __@cn1 do most of them match__?
table Two small segments | Canoes | Kayaks | The same?
- @j1 What they sell | Small boats | Small boats | @j1+0.8 __@j1+0.8* Yes__
- @j2 How they make it | Similar plants | Similar plants | @j2+0.8 __@j2+0.8* Yes__
- @j3 Who buys it | Outfitters | Families | @j3+1.5 No
- @j4 How it gets there | Dealers | Online | @j4+1.5 No
- @j5 Who regulates it | Same rules | Same rules | @j5+0.8 __@j5+0.8* Yes__
text @j6 ((@j6+0.3 Three of five)), so they __@j7 may be reported as one__
```

Can Grizzly put two segments together, and report them as one? Sometimes, and it gets two chances. [g0] The first one is before the tests, for segments that are really alike. [g1] They need similar margins over the long run. And they have to match on all five of these: [g2] [g2b] what they sell, [g3] [g3b] how they make it, [g4] [g4b] who buys it, [g5] [g5b] how it gets to the customer, [g6] and [g6b] who regulates it. If one of them doesn't match, they stay apart. [h0] The second chance is [h1] after the tests, and it's only for small ones. [h2] Both of them [h2b] failed all three tests. [h3] Their margins still have to be similar. [h4] But now, it's enough if [h4b] most of the five match. [cn] Say Grizzly had two small ones, for canoes and kayaks. [cn1] Let's check them. [j1] They both sell small boats, [j2] and they make them in similar plants. [j3] But canoes go to outfitters, and kayaks go to families. [j4] Canoes are sold through dealers, and kayaks are sold online. [j5] And the same safety rules cover both. [j6] That's three out of five, so after the tests, [j7] Grizzly may report them as one. Before the tests, it couldn't, because two of the five don't match.

## What about next year? (years)

```screen
# Rentals grows, and __@ye0* passes next year__
table Shown by itself | Year 1 | Year 2
- @ye1 Tents, Canvas, Bikes, Boats | Yes | Yes
- @ye2 Rentals, at first | No | @ye3 Yes
- @ye4 Rentals, in the Year 2 report | @ye5 __@ye5b* Yes__ | @ye4+0.5 Yes
text @ye6 So that readers can __@ye6b* compare the two years__
--- @bk
# Bikes gets better, and __@bk0 fails every test__
[left 38]
image bike-line 1:1 w=460
[right]
list plain
- @bk1 It stopped losing money
- @bk1b But it was reported __@bk1b+0.5 last year__
- @bk2 Is it __@bk2b* still important__?
- @bk3 Then __@bk3b* keep reporting it__
```

The tests start over every year, so let's look ahead. [ye1] Say the first four are reported in both years. [ye2] Rentals wasn't reported in Year 1. [ye3] But in Year 2, it grows, and it [ye0] passes a test. [ye4] So in the Year 2 report, Rentals gets its own column. [ye5] And Grizzly goes back and [ye5b] shows it for Year 1, too, [ye6] so that you can [ye6b] compare the two years. [bk] It can also go the other way. [bk1] Say Bikes stops losing money, and now it [bk0] fails every test. [bk1b] But it was reported last year. [bk2] If management thinks that it's [bk2b] still important, [bk3] Grizzly [bk3b] keeps reporting it. Otherwise, a segment could pop in and out, and you'd never see the whole story.

## What gets reported (note)

```screen
# The note shows __@s0* what the boss sees__
[left 58]
statement Grizzly Inc. ;; Tents segment, in millions | Year 1
- @s1 Revenue | $540
- @s2 Materials | (300)
- @s2b Pay | (90)
- @s3 __@s3+0.5 Other segment items__ | (34)
- (total) @s4 __@s4+0.4* Segment profit__ | $116
[right]
image tent-count 1:1 w=440
--- @n0
# Three more things about __@n00 the note__
cards h=230
- @n1 ![boss] The decision maker ;; __@n1b* The title__, not the name
- @n2 ![calendar] Every quarter ;; __@n2b* Not just__ once a year
- @n3 ![store] Only one segment? ;; __@n3b* The same rules__ apply
```

So what does Grizzly show for each one? [s1] Here's the note for Tents, with its revenue on top. [s2] Under that come the big expenses [s0] that the decision maker sees regularly, like materials, [s2b] and pay. [s3] Whatever's left goes on one line, and the note says what's in it. [s4] And then, there's the profit. [n0] There are [n00] three more things to know. [n1] The note gives [n1b] the title of the decision maker, but not the name. [n2] Most of this is in the quarterly reports, [n2b] and not just once a year. [n3] And a company with only one segment [n3b] has to do all of it, too.

## The tests, in order (recap)

```screen
# Any one of three, __@k0 then 75%__
recap
- @k1 :receipt: Revenue | @k1b 10% of the total, __@k1c* inside sales included__
- @k2 :scale: Profit or loss | @k2b 10% of __@k2c* the larger side__
- @k3 :warehouse: Assets | @k3b __@k3c* 10%__ of the total
- @k4 :check-check: Then check | @k4b __@k4c* 75%__ of sales to customers
- @k5 :layers: What is left | @k5b __@k5c* All other__
- @k6 :calendar-days: Next year | @k6b __@k6c* Test again__, and redo the old years
```

Let's put it in order. [k1] Revenue is [k1b] 10% of the total, [k1c] and the inside sales count. [k2] Profit or loss is [k2b] 10% of [k2c] the larger side, and never of the net. [k3] Assets is [k3b] [k3c] 10% of the total. Any one of those is enough. [k4] [k0] Then check that you've covered [k4b] [k4c] 75% of the sales to customers. [k5] Whatever's left [k5b] goes in [k5c] all other. [k6] And next year, [k6b] [k6c] you test again. If a new segment passes, you go back and show it for the old years, too.

## Where to go next (outro)

[links] So Grizzly has to show you its bikes. It lost too much money to hide them. [next] In the next video, two people retire on the same day, and the market falls 20%. Only one of them notices. [date] Join us for that one.
