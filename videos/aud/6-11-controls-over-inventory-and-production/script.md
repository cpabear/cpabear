---
number: 6.11
title: Controls over inventory and production
subtitle: Every move leaves a record
bear: globe
voice: Wren
spoken: shine
links: Controls in Business Processes: the chapter and practice questions
---

## Goods move, and so does the paper (hook)

```screen
# Goods move. At every move, __@ti1 ask two things__
cards h=230
- @g1 ![boards] Materials
- @g2 ![factory-machine] Production
- @g3 ![warehouse] Finished goods
- @g4 ![truck] Shipping
list numbers
- @q1 Who said that it __@q1+0.6* could move__?
- @q2 Who __@q2+0.3* wrote it down__?
--- @que
# In July 2012, a routine check __@ti2 found water__
[left 38]
image syrup-barrels 1:1 w=490
[right]
list plain
- @s0 Quebec's producers __@s0+1.2 keep syrup__ in a warehouse
- @s1 It did a __@s1+0.4 routine__ inventory check
- @s2 The barrels should have held __@s2+1.0 maple syrup__
text @s3 It found "...__@s3+0.5=line barrels containing water__ // __@s3+1.4=line instead of maple syrup__"
small Supreme Court of Canada, Case in Brief, // 2022 SCC 10, March 31, 2022
--- @worth
# The stolen syrup was worth __@w1 over $18 million__
[left 38]
image syrup-barrels 1:1 w=490
[right]
list
- @w2 In __@w2+0.3 Canadian dollars__
- @w3 The police arrested __@w3+0.6 16 people__
text @w4 A barrel of water // __@w4+0.9=yellow* still counts as one barrel__
```

Inventory moves, and at every move, the controls over it [ti1] ask two things. Here are [g1] the materials, [g2] and production, [g3] and the finished goods, [g4] and the truck that takes them away. So, [q1] who said that it could move? [q2] And who wrote it down? If nobody did, the books and the shelf stop agreeing. [que] Here's how far that can go. [s0] Quebec's maple syrup producers have a federation, and it keeps syrup in a warehouse. In July 2012, it did [s1] a routine inventory check. [s2] The barrels should have held maple syrup. [ti2] Some of them [s3] held water. [worth] The syrup had been stolen, and it was worth [w1] over $18 million, [w2] in Canadian dollars. [w3] The police arrested 16 people. [w4] And look at the problem for a count. A barrel of water still counts as one barrel. [title] In this video, we'll follow [paper] a few boards through a plant, from [issue] the storeroom [make] to production, and look for [gap] papers that are missing. We'll see [count] who should count, and what [cost] one wrong cost can do, [stale] when nobody updates it. Then we'll [match] match each mistake with its control.

## Five stops, and four papers (paper)

```screen
# Sun Bear Shelving Co. makes __@ti1 bookcases__
[left 38]
image bookcase 1:1 w=490
[right]
list
- @b1 2 sides
- @b2 3 shelves
big @b3 __@b3+0.4* 5 boards__ in each one
--- @all
# Between two stops, there's __@ti2 a paper__
svg h=430
<trail y="246" stops="p1 110, p2 450, p3 790, p4 1130, p5 1470" />
<g><picture name="sawmill" x="110" y="150" width="210" height="150" /><text x="110" y="208" text-anchor="middle">Vendor</text></g>
<g><picture name="boards" x="450" y="150" width="200" height="150" /><text x="450" y="208" text-anchor="middle">Storeroom</text></g>
<g><picture name="factory-machine" x="790" y="150" width="200" height="150" /><text x="790" y="208" text-anchor="middle">Production</text></g>
<g><picture name="warehouse" x="1130" y="150" width="210" height="150" /><text x="1130" y="208" text-anchor="middle">Warehouse</text></g>
<g><picture name="shop" x="1470" y="150" width="200" height="150" /><text x="1470" y="208" text-anchor="middle">Customer</text></g>
<text x="280" y="316" text-anchor="middle" hl="r1">Receiving</text><text x="280" y="362" text-anchor="middle" hl="r1">report</text>
<text x="620" y="316" text-anchor="middle" hl="r2">Materials</text><text x="620" y="362" text-anchor="middle" hl="r2">requisition</text>
<text x="960" y="316" text-anchor="middle" hl="r3">Move</text><text x="960" y="362" text-anchor="middle" hl="r3">ticket</text>
<text x="1300" y="316" text-anchor="middle" hl="r4">Shipping</text><text x="1300" y="362" text-anchor="middle" hl="r4">document</text>
--- @beg
# We start with __@ti3 600 boards__
[left 38]
image boards 1:1 w=480
[right]
list
- @buy __@buy+0.4 Buying__ has a video of its own ;; The three-way match
- @cnt6 The storeroom counted __@cnt6+0.6 600 boards__ in
text @cnt7 From here on, __@cnt7+0.8* somebody has to answer for them__
```

We'll use one company. [ti1] Sun Bear Shelving makes wooden bookcases. Each one has [b1] two sides [b2] and three shelves, [b3] so it takes 5 boards. [all] The boards make four moves, and each move has [ti2] a paper. [p1] A vendor sends them [p2] to the storeroom, and whoever takes them in writes [r1] a receiving report. From there, they go [p3] to production, on [r2] a materials requisition. The finished bookcases go to [p4] the warehouse, on [r3] a move ticket. And they leave for [p5] a customer with [r4] a shipping document. [beg] [buy] The first move is buying, and that has a video of its own, on the three-way match. So we'll start in the storeroom, [ti3] with 600 boards. [cnt6] Somebody counted them when they came in, and signed for them. [cnt7] So from here on, somebody has to answer for them.

## Out of the storeroom (issue)

```screen
# Cal keeps the storeroom, and __@ti1 it's locked__
[left 38]
image storekeeper 1:1 w=500 | @cal Cal
[right]
list
- @c1 Only storeroom staff __@c1+0.6 may go in__
- @c2 Nothing leaves without __@c2+0.7* a requisition__
--- @req
# What makes __@ti2 a good requisition__?
doc Materials requisition 518 ;; Sun Bear Shelving Co.
- @d1 For production order | __@d1+0.7 77: 100 bookcases__
- @d2 Boards, 100 × 5 | ((@d2+1.2 500))
- @d3 Approved by | __@d3+0.4 The supervisor__
text @d4 Its number was printed on it __@d4+0.7 ahead of time__
text @d5 And the boards __@d5+0.5* are charged to order 77__
--- @phone
# What if somebody __@ti3 just calls__?
[left 38]
image phonecall 1:1 w=460
[right]
list
- (x@f1) @f1 The boards __@f1+0.4 are gone__
- (x@f2) @f2 The books __@f2+0.2=yellow still show them__
text @f3 Raw materials fail __@f3+0.7* existence__
```

Cal is [cal] the storekeeper, and the storeroom is [ti1] locked. [c1] Only storeroom staff may go in, [c2] and nothing leaves without a requisition. [req] What makes [ti2] a good one? [d1] It names a production order. This one is order 77, for 100 bookcases. [d2] It says how many boards: 100 times 5 is 500. [d3] And a supervisor approved it, so Cal doesn't decide alone. [d4] It also has a number that was printed ahead of time, so a missing one shows. [d5] And now that Cal has given out the 500 boards, they're charged to order 77. [phone] What if production [ti3] just calls, and Cal hands over some boards? [f1] The boards are gone, [f2] and the books still show them in the storeroom. [f3] So raw materials fail existence: they're in the books, and not on the shelf.

## 500 boards in, 94 bookcases out (make)

```screen
# 500 boards should make __@ti1 100 bookcases__
svg h=500
<many name="rows-3" count="94" across="16" x="0" y="0" size="46" step="58" green="94" data-at="m1" />
<many name="rows-3" count="4" across="4" x="1120" y="0" size="46" step="58" green="0" data-at="m2" />
<many name="rows-3" count="2" across="2" x="1120" y="232" size="46" step="58" green="0" data-at="m3" />
<text x="0" y="424" hl="m1+0.6">94 are finished</text>
<text x="1120" y="112" hl="m2+0.6">4 are scrapped: 98 in all</text>
<text x="1120" y="344" hl="m3+0.7">2 have no record</text>
--- @brd
# Follow the boards, and __@ti2 10 are missing__
table What the papers say | Bookcases | Boards
- @n1 Given out | 100 | ((@n1+0.6=black 500))
- @n2 On move tickets | 94 | 470
- @n3 On scrap tickets | 4 | 20
- (total) @n4 No record | 2 | ((@n4+0.8 10))
--- @where
# So __@ti3 where are they__?
cards h=230
- @h1 ![scrap-boards] Scrapped, // and __@h1+0.6 not reported__
- @h2 ![bamboo-chairs] On a workbench, // __@h2+0.3 half built__
- @h3 ![moving] __@h3+0.2 Taken home__
text @h4 The papers don't say which
text @h5 But they say when, so somebody can __@h5+1.0* ask this week__
--- @wip
# If nobody asks, the cost __@ti4 stays in the books__
tacct Work in process: boards, at $6
- @i5 left 500 given out | 3,000
- @i6 right 470 finished | 2,820
- @i7 right 20 scrapped | 120
- @i8 left (total) Balance | ((@i8+0.6 60))
text @i1 That's $60, for bookcases __@i1+0.9=yellow* that may never exist__
--- @wip2
# So production __@ti5 writes down its scrap__
[left 38]
image scrap-boards 1:1 w=480
[right]
list
- (v@i2) @i2 A __@i2+0.2* scrap ticket__ for every board that's ruined
- (v@i3) @i3 Units started, compared with __@i3+1.2* finished and scrapped__
```

So 500 boards go in, and they should make [ti1] 100 bookcases. [m1] 94 come out. [m2] Four were scrapped: boards crack, and somebody wrote scrap tickets for them. That's 98. [m3] So what about the other two? [brd] Look at [ti2] the boards. [n1] Cal gave out 500, for 100 bookcases. [n2] The 94 that are finished used 470. [n3] The scrap tickets have 4 bookcases, so that's 20 boards. [n4] And 2 bookcases, or 10 boards, have no record at all. [where] So [ti3] where are they? [h1] Maybe they were scrapped, and nobody reported it. [h2] Maybe they're on a workbench, in a bookcase that's half built. [h3] Or somebody took them home. [h4] The papers can't tell you which. [h5] But each move was written down when it happened, so somebody can ask this week, and not a year from now. [wip] And if nobody asks, [ti4] the cost stays in the books. Work in process is the cost of what's started, and not finished. At $6 a board, [i5] $3,000 went in. [i6] The finished bookcases took out $2,820, [i7] and the scrap, $120. [i8] $60 is still there, [i1] for bookcases that may never exist. That's existence again. [wip2] So production [ti5] writes down its scrap: [i2] a ticket for every board that's ruined. [i3] And somebody compares what was started with what was finished and scrapped.

## A number that isn't there (gap)

```screen
# The warehouse counts, and __@ti1 then it signs__
doc Move ticket 341 ;; Order 77, production to warehouse
- @t1 Bookcases | 40
- @t2 Counted by the warehouse | ((@t2+0.7 40))
- @t3 Signed | __@t3+0.3 Finished goods warehouse__
text @t4 Now they're __@t4+0.4* the warehouse's to look after__
text @t5 Production can't report too many: the warehouse would __@t6* count fewer__
--- @seq
# Accounting has 341, 342, and 344. __@ti2 Where is 343?__
svg h=350
<g data-at="u1"><rect x="20" y="14" width="290" height="300" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="60" y="84" font-weight="500">341</text><path class="gr" d="M60 134H270M60 184H270M60 234H190" /></g>
<g data-at="u2"><rect x="400" y="14" width="290" height="300" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="440" y="84" font-weight="500">342</text><path class="gr" d="M440 134H650M440 184H650M440 234H570" /></g>
<g data-at="u4"><rect x="1160" y="14" width="290" height="300" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1200" y="84" font-weight="500">344</text><path class="gr" d="M1200 134H1410M1200 184H1410M1200 234H1330" /></g>
<text x="925" y="180" text-anchor="middle" hl="u3" font-weight="500">343?</text>
list plain
- @u5 Was it __@u5+0.6 voided__?
- @u6 Or are there bookcases that __@u6+1.4=yellow nobody recorded__?
--- @means
# What can __@ti3 a missing paper__ mean?
buckets h=200
- @v1 ![packages] Move ticket
  - @v2 Goods here, and __@v2+0.7 not in the books__
  - @v3 Finished goods: __@v3+0.4* completeness__
- @x1 ![delivery-truck] Shipping document
  - @x2 Goods gone, and __@x2+0.7=yellow never billed__
  - @x3 Revenue: __@x3+0.3* completeness__
```

The finished bookcases go to the warehouse on a move ticket. And the warehouse does something [ti1] before it signs. [t1] The ticket says 40 bookcases. [t2] So the warehouse counts them, and gets 40, [t3] and only then signs. [t4] From here on, they're the warehouse's to look after. [t5] And production can't report bookcases that it never finished, because the warehouse [t6] would count fewer. [seq] These tickets are numbered, too, and accounting looks at [ti2] the numbers. [u1] It has 341, [u2] 342, [u4] and 344. [u3] So where's 343? [u5] Maybe it was voided. [u6] Or maybe some bookcases came in, and nobody told accounting. [means] So what can [ti3] a missing paper mean? [v1] Without the move ticket, [v2] the goods are here, and not in the books. [v3] Finished goods are too low, and that's completeness. [x1] Without the shipping document, [x2] the goods are gone, and maybe nobody sent a bill. [x3] Then a sale is missing, so revenue fails completeness.

## Who keeps, who records, who counts (count)

```screen
# Three jobs, for __@ti1 three people__
cards h=240
- @j1 ![storekeeper] __@j1+0.3 Keeps the goods__ ;; Cal
- @j2 ![old-cards] __@j2+0.3 Keeps the records__ ;; Iris
- @j3 ![checklist] __@j3+0.3 Counts__ ;; Somebody else
--- @both
# What if Cal __@ti2 kept the records, too__?
table Boards | On the shelf | In the records
- @o1 Before | 100 | 100
- @o2 Cal takes 10 | ((@o2+0.5 90)) | @o3 ((@o3+0.4 90))
text @o4 The count agrees, and __@o4+0.6=yellow* nobody knows__
--- @diff
# The records say 34, and __@ti3 the count says 33__
[left 38]
image bookcase 1:1 w=460
[right]
list numbers
- @y1 __@y1+0.2 Count again__ ;; Somebody new counts
- @y2 __@y2+0.2 Look for a paper__ ;; A shipment that nobody entered?
- @y3 __@y3+0.4* Write it off__ ;; Approved by __@y4+0.6 neither Cal nor Iris__
--- @open
# And a count has to __@ti4 look inside__
[left 38]
image syrup-barrels 1:1 w=490
[right]
list
- @z1 A barrel can __@z1+0.4=yellow hold water__
- @z2 A box can __@z2+0.3=yellow be empty__
text @z3 So count them, and __@z3+0.5* open a few__
```

So the papers say what should be there. Somebody still has to look. That takes [ti1] three jobs. [j1] Cal keeps the goods. [j2] Iris keeps the records. [j3] And somebody else counts, and compares the two. Why not let Cal [both] [ti2] keep the records, too? [o1] Say that there are 100 boards. [o2] Cal takes 10 home, [o3] and writes down 90. [o4] The count agrees with the records, so nobody ever knows that 10 are gone. [diff] Now, in the warehouse, the records say 34 bookcases, [ti3] and the count says 33. Don't just change the records. [y1] First, somebody counts again. [y2] Then Iris looks for a paper that was never entered, like a shipment. [y3] If there isn't one, it's written off. [y4] And whoever approves that keeps neither the goods nor the records. [open] And remember the syrup: a count has to [ti4] look inside. [z1] A barrel can hold water, [z2] and a box can be empty. [z3] So count them, and open a few.

## One cost, in every bookcase (cost)

```screen
# One bookcase __@ti1 should cost $50__
table Standard cost | Per bookcase
- @a1 5 boards × $6 | $30
- @a2 Labor | 14
- @a3 Overhead | 6
- (total) @a4 Total | ((@a4+0.3 $50))
--- @file
# Change the file once, and __@ti2 every bookcase changes__
cards h=230
- @e1 ![plan] __@e1+0.3 Bill of materials__ ;; 5 boards
- @e2 ![price-list] __@e2+0.5 Standard cost file__ ;; $6 a board
text @e3 It isn't a transaction, so __@e3+1.0=yellow nobody sees it go by__
text @e4 It's called __@e4+0.4* an indirect data flow__
--- @may
# So who may __@ti3 change it__?
[left 38]
image price-list 1:1 w=440
[right]
list
- (x@k1) @k1 Whoever __@k1+0.5=yellow buys the boards__ ;; A high standard hides a bad price
- (x@k2) @k2 Whoever __@k2+0.4=yellow runs production__ ;; A high standard hides waste
- (v@k3) @k3 __@k3+0.1* Accounting__ ;; And somebody __@k4+0.3 approves each change__
```

So far, we've counted things. Now, what do they cost? Sun Bear Shelving uses [ti1] standard costs. That's what one bookcase should cost. [a1] 5 boards at $6 is $30, [a2] plus $14 of labor, [a3] and $6 of overhead. [a4] That's $50. Those numbers [file] sit in two files. [e1] The bill of materials says how many boards, [e2] and the standard cost file says what each one costs. Change a number there once, [ti2] and every bookcase after that has a new cost. [e3] And it isn't a transaction, so nobody sees it go by. [e4] The exam calls that an indirect data flow. [may] So who may [ti3] change it? [k1] Not whoever buys the boards, because a high standard hides a bad price. [k2] And not whoever runs production, because a high standard hides waste. [k3] Give the job to accounting, [k4] have somebody approve each change, and review the standards on a schedule.

## When the standard is out of date (stale)

```screen
# Boards cost __@ti1 $8__ now, and the file still says $6
text In the books
stack max=60
- gray 30 $30 ;; Boards
- gray 14 $14 ;; Labor
- gray 6 $6 ;; Overhead
text What it costs
stack max=60
- @l1 green 40 $40 ;; Boards
- @l2 gray 14 $14 ;; Labor
- gray 6 $6 ;; Overhead
text $50 in the books, and __@l3* $60 to make__
--- @year
# At year-end, there are __@ti2 700 bookcases__
columns h=340 $
- @n1 gray In the books, at $50 | 35000
- @n2 green What they cost, at $60 | 42000
text @n3 Inventory is __@n3+0.4* $7,000 too low__
text @n4 GAAP: a standard cost has to be __@n4+0.6 close to the real cost__
--- @var
# The variance __@ti3 was there all along__
text @v1 A variance is __@v1+0.3 the difference__ from the standard
eq @v1b 600 boards × $2 | @v2 = ((@v2+0.3 $1,200)) unfavorable
list
- @v3 Once? A question about __@v3+0.6 one purchase__
- (!) @v4 Every month? __@v4+0.5* The standard is wrong__
--- @aa
# In 2011, this was __@ti4 a real weakness__
logo american-apparel
[left 38]
image tshirt-line 1:1 w=480
[right]
text @aa1 A weak spot: how it looked at variances
text @aa2 Some came from // "...__@aa2+0.3=line out-of-date standard costs__"
text @aa3 It was __@aa3+0.2 one of several__ // weaknesses in its controls
small Form 10-Q for March 31, 2011, Item 4
--- @fix
# Its fix: __@ti5 who keeps the standards__
logo american-apparel
buckets h=200
- @fx1 ![factory] Before
  - @fx2 Production planning
- @fx3 ![ledger] After
  - @fx4 __@fx4+0.2* Accounting__
text @fx5 It also began to record and study __@fx5+1.6* the variances on their own__
```

Now say that [ti1] boards go up to $8, and stay there. Nobody updates the file. [l1] So the boards for one bookcase really cost $40, [l2] and the rest hasn't changed. [l3] It costs $60 to make, and the books say $50. [year] At the end of the year, there are [ti2] 700 of them in the warehouse. [n1] The books say $35,000. [n2] They cost $42,000. [n3] If the variances went to expense, inventory is $7,000 too low. GAAP does let you use standard costs, [n4] but only if they're close to the real cost. [var] And there was [ti3] a warning. [v1] A variance is the difference from the standard. [v1b] Buy 600 boards, at $2 over the standard, [v2] and that's $1,200, unfavorable. [v3] If that happens once, ask about that purchase. [v4] If it happens every month, the standard is wrong. [aa] Here's [ti4] a real one. American Apparel made its own clothes. In 2011, it told investors about weak controls. [aa1] One problem was how it looked at its variances. Some came from, quote, [aa2] "out-of-date standard costs." [aa3] It was one of several problems. [fix] And look at [ti5] the fix. [fx1] [fx2] The production planning department had kept the standards. [fx3] The company moved that job [fx4] to accounting. [fx5] And it began to record and study the variances separately.

## Match the mistake and the control (match)

```screen
# Four mistakes. __@ti1 Which control__ for each?
table What went wrong | Wrong assertion | What stops or finds it
- @r1 Boards left with no paper | @r1b __@r1b+0.2 Existence__ | @r1c __@r1c+0.2* Requisitions__
- @r2 Scrap nobody reported | @r2b __@r2b+0.2 Existence__ | @r2c __@r2c+0.2* Scrap tickets__
- @r3 Finished goods not recorded | @r3b __@r3b+0.2 Completeness__ | @r3c __@r3c+0.2* Numbered move tickets__
- @r4 A stale standard cost | @r4b __@r4b+0.2 Valuation__ | @r4c __@r4c+0.2* Reviews, and variances__
```

So let's put the mistakes together, and ask [ti1] which control stops each one, or finds it. [r1] Boards left the storeroom with no paper. [r1b] That's existence, [r1c] and the control is an approved requisition. [r2] Boards were ruined, and nobody said so. [r2b] Existence again, [r2c] and scrap tickets. [r3] Finished bookcases never got into the records. [r3b] That's completeness, [r3c] so look for gaps in the numbered move tickets. [r4] And a standard cost that's out of date is [r4b] valuation. [r4c] Review the standards, and look into the variances.

## Recap (recap)

```screen
# Recap: __@ti1 inventory and production__
recap
- @w1 :file-text: Every move | __@w1b* A paper, and an approval__
- @w2 :factory: Production | __@w2b* Units in, units out, and scrap__
- @w3 :hash: The numbers | __@w3b* A gap is a question__
- @w4 :users: The count | __@w4b* Keep, record, and count: three people__
- @w5 :package-open: The box | __@w5b* Look inside__
- @w6 :calculator: The cost | __@w6b* Keep the standards up to date__
```

Let's put [ti1] it together. [w1] Every move has [w1b] a paper, and somebody's approval. [w2] In production, compare [w2b] what goes in with what comes out, and what's scrapped. [w3] The papers have numbers, [w3b] and a gap is a question. [w4] One person keeps the goods, [w4b] another keeps the records, and a third counts. [w5] The count [w5b] looks inside. [w6] And the standard costs [w6b] stay up to date.

## Send-off (outro)

[links] So whenever something moves, look for the paper, and for the person who said that it could go. [next] Next, we'll walk one person's pay through a ski company, from the day they're hired to the money in the bank. [date] Look at your own pay stub first.
