---
number: 4.1
title: A star with a sale in the middle: // warehouses and schemas
subtitle: Where the data goes when somebody asks a big question
bear: shooting-star
spoken: shine
links: Data Management: the chapter, its practice questions, and a simulation
---

## Two o'clock on a Monday (hook)

```screen
# A __@ti1* data warehouse__ is a second copy of the data
cards h=260
- @a ![register] The first copy ;; Runs the stores
- @b ![warehouse] The second copy ;; __@b2* Answers big questions__
--- @day
# At Koala Inc., it's __@ti2=yellow slow at 2 o'clock__
[left 62]
chart h=470 x=9..17 y=0..600:200 xt="9 9 a.m., 11 11, 14 2 p.m., 17 5"
- @day (hl@forty) line dark 9,310 10,420 11,470 12,520 13,500 14,140 15,450 16,480 17,430 at=9.3,575 ;; Sales each hour, in 40 stores
- @slow (ring@slow) dot green 14,140 at=14.4,60 ;; 140
- @hr (hl@hr) dot dark 15,450 at=15.6,570 ;; Fine again
[right]
image waiting-line 4:3 w=480
--- @asked
# Somebody asked __@ti3 one big question__
[left 40]
image head-office-not-included 1:1 w=440
[right]
big @big How much have we sold?
list plain
- @reg In every __@reg2 region__
- @qua In every __@qua2 quarter__
- @yrs For the last __@yrs2 five years__
```

[ti1] A data warehouse is a second copy of a company's data. [a] The first copy runs the business. [b] The second one is there to [b2] answer big questions. Why would anybody need two? [day] Take Koala Inc. It sells bikes in [forty] 40 stores, and on the first Monday of the month, the registers are quick all morning. [slow] Then it's 2 o'clock, and [ti2] they all slow to a crawl. There are people standing in line, holding helmets. [hr] An hour later, everything's fine. Nothing's broken. [asked] At 2 o'clock, somebody at the head office [ti3] asked a question. [big] How much have we sold, [reg] in every [reg2] region, [qua] in every [qua2] quarter, [yrs] for the last [yrs2] five years? [title] In this video, we'll see [two] why a question like that needs a database of its own, [load] how the data gets into it, [pull] and how you check data that somebody took out. Then [lake] come lakes and marts. After that, we'll look inside, [sale] at one sale, [ask] one question, [snow] and a star that turns into a snowflake. Last, [grain] what does one row stand for?

## Two databases, two jobs (two)

```screen
# The registers work on __@ti1 one row at a time__
[left 38]
image register 1:1 w=430
[right]
list plain
- @shop Every sale is __@shop2 a small job__
- @row __@row2 Add a row__, or __@row3 change a row__
- @hun __@hun2 Hundreds of people__ at once
- @tp __@tp2* OLTP__ ;; Online transaction processing
--- @head
# The head office wants __@ti2 everything at once__
[left 38]
image boss 1:1 w=440
[right]
list plain
- @one __@one2 One person__, with one question ;; Five years of sales
- @all The database reads __@all2 millions of rows__
- @wai And __@wai2=yellow people are waiting__ at the registers
- @ap __@ap2* OLAP__ ;; Online analytical processing
--- @dw
# So keep __@ti3 two databases__
[left 44]
image orders-and-archive-halls 3:2 w=600
[right]
list plain
- @cop __@cop2 Copy the data__ into the second one
- @dwn The second one is __@dwn2* a data warehouse__
- @his __@his2 Years of history__, from every system
- @typ __@typ2=yellow Nobody types__ into it
--- @cmp
# The two, __@ti4 side by side__
table  | <Registers (OLTP) | <Warehouse (OLAP)
- @c0 What it's for | <@c1 __@c1b Record__ what happens | <@c2 __@c2b Answer__ questions
- @c3 The work | <@c3 Many __@c3b small changes__ | <@c4 A few __@c4b big questions__
- @c5 The data | <@c5 __@c5b Current__, from one system | <@c6 __@c6b History__, from many systems
- @c7 When it changes | <@c7 __@c7b All day__ | <@c8 __@c8b In batches__, often overnight
```

Koala's registers all write to [ti1] one database. [shop] Every sale is [shop2] a small job. [row] [row2] Add a row here. [row3] Change a row there. [hun] [hun2] Hundreds of people are doing that at once, and each of them needs it to be quick. [tp] That's called online transaction processing, or [tp2] {OLTP|O L T P}. It keeps the business running. [head] Now [ti2] somebody at the head office asks about five years of sales. [one] That's [one2] one person, with one question. [all] But to answer it, the database has to read [all2] millions of rows, [wai] while [wai2] people are waiting at the registers. [ap] That kind of work is online analytical processing, or [ap2] {OLAP|oh-lap}. [dw] So you don't want [ti3] both jobs in one place. [cop] You [cop2] copy the data into a second database, built for questions, and ask it there. [dwn] That one's called [dwn2] a data warehouse. [his] It keeps [his2] years of history, from all of the company's systems, [typ] and [typ2] nobody types into it. [pause 0.8] [cmp] Let's put the two [ti4] side by side. [c0] What are they for? [c1] The registers' database [c1b] records what happens. [c2] The warehouse [c2b] answers questions about it. [c3] One gets [c3b] many small changes. [c4] The other gets [c4b] a few big questions. [c5] One has [c5b] what's current, from one system. [c6] The other has [c6b] years of history, from many. [c7] And one changes [c7b] all day, [c8] while the other is loaded [c8b] in batches, often overnight.

## How the data gets there (load)

```screen
# The data gets there __@ti1 in three steps__
cards h=230
- @ex ![database] __@ex2* Extract__ ;; Take the rows out
- @tr ![messy-to-clean-text] __@tra* Transform__ ;; Clean them
- @tr2 ![warehouse] Load ;; Put them in the warehouse
--- @tr2
# Transform: __@ti2 three spellings become one__
table Sale | <How it came | <After it's cleaned
- 40218 | <Colorado | <@co1 __@co1b* CO__
- 40219 | <Colo. | <@co1 __@co1b* CO__
- @dup 40219 | <@dup Colo. | <@dup __@dup2=yellow* A copy, so it goes__
- 40220 | <CO | <@co1 __@co1b* CO__
--- @lo
# Load it, and __@ti3 count what went in__
[left 40]
image watched-count 1:1 w=440
[right]
text __@etl* ETL__: extract, transform, load
table Koala Inc.'s four sales | Rows
- @cnt Came out | @cnt ((@q1 4))
- @q2 A copy | @q2 ((@q2b -1))
- @q3 (total) Went in | @q3 ((@q3b 3))
--- @some
# Each night, it takes __@ti4 only what changed__
table Sale | <Changed today? | <Date on the row | <Picked up?
- @n1 38110 | <@n1 __@n1a No__ | <@n1 March 2 | <@n1 __@n1b No__
- @n2 38111 | <@n2 Yes | <@n2 __@n2a March 14__ | <@n2 __@n2b Yes__
- @n3 38112 | <@n3 __@n3a Yes__ | <@n3 __@n3b=yellow March 2__ | <@n4 __@n4b=yellow* Missed__
--- @cdc
# A __@ti5 safer way__, and a check
[left 36]
image log-lumber-reader 1:1 w=420
[right]
list plain
- @cd1 __@cd2* Change data capture__ ;; Reads the database's own list of changes
- @chk Compare __@chk1* the count__ and __@chk2* the total__ // with the source
--- @inc
# Take __@ti6 all of it, or what changed__
buckets
- @full __@full2* Full extraction__ ;; Every row, every time
  - @f1 Simple and __@f1b complete__
  - @f2 But it is __@f2b=yellow slow__
- @part __@part2* Incremental extraction__ ;; Only what changed
  - @i1 It is __@i1b fast__
  - @i2 But it can __@i2b=yellow miss a row__
text @both Many companies run the __@both2 quick one every night__, and the __@both3 full one now and then__
```

So how does it get there? [ti1] In three steps, usually overnight. [ex] First, you [ex2] extract it. You take the rows out of the registers, the website, and anything else you've got. [tr] Then you [tra] transform it, [tr2] which means that you clean it. [ti2] Three systems wrote Colorado three ways, [co1] so now [co1b] it's one. [dup] And this sale came over twice, [dup2] so one of them goes. [lo] Then you [ti3] load it into the warehouse. Extract, transform, load, or [etl] ETL. And as an auditor, you'd want to see [cnt] that somebody counted. [q1] Four rows came out, [q2] [q2b] one was a copy, [q3] and [q3b] three went in. [some] Now, Koala doesn't copy five years of sales every night. It takes [ti4] only the rows that changed. How does it know? It looks at the date on each row. [n1] This one [n1a] hasn't changed, [n1b] so leave it. [n2] This one has [n2a] a new date, [n2b] so take it. [n3] But somebody [n3a] fixed this one with a program that [n3b] didn't update the date. [n4] So it gets [n4b] left behind. [cdc] A [ti5] safer way is [cd1] [cd2] change data capture, which reads the database's own list of changes. [chk] And either way, compare [chk1] the count and [chk2] the total with the source. [pause 0.8] [inc] There's a name for [ti6] each way. [full] Taking every row, every time, is [full2] a full extraction. [f1] It's simple, and it's [f1b] complete, [f2] but it's [f2b] slow. [part] Taking only what changed is [part2] an incremental extraction. [i1] It's [i1b] fast, [i2] but as you just saw, it can [i2b] miss a row. [both] So many companies run [both2] the quick one every night, and [both3] the full one now and then, as a check.

## Can you trust the file? (pull)

```screen
# There are four ways to __@ti1 get data out__
list numbers
- @m1 __@m1b* Manual export__ ;; Save a report as a spreadsheet
- @m2 __@m2b* A query__ ;; Ask the database for certain rows
- @m3 __@m3b* An API__ ;; One program asks another program
- @m4 __@m4b* ETL__ ;; The three steps that we just saw
small An API is an application programming interface.
--- @ck
# Check the file __@ti2 before you use it__
table To compare | The file | The registers
- @k1 How many sales | @k1b ((@k1c 3)) | @k1d ((@k1e 3))
- @k2 The amounts | @k2b ((@k2c $1,890)) | @k2b $1,890
- @k3 The sale numbers, added up | @k3b ((@k3c 120,657)) | @k3b 120,657
text @k3d A __@k3e* hash total__ means nothing by itself: it only has to match
--- @ask4
# And see __@ti3 what was asked for__
[left 38]
image analysis-review-list 1:1 w=440
[right]
list plain
- @p1 Which __@p1b months__?
- @p2 Which __@p2b stores__?
- @p3 Any __@p3b=yellow filters__? ;; They leave rows out
```

An auditor often needs the data too, and there are [ti1] four ways to get it out. [m1] Somebody saves a report as a spreadsheet. That's [m1b] a manual export. [m2] Somebody writes [m2b] a query, which asks the database for certain rows. [m3] One program asks another program for it, through something called [m3b] an {API|A P I}. [m4] Or it comes by [m4b] {ETL|E T L}, as we just saw. [ck] But however it came, check the file [ti2] before you use it. Here are our three sales from Colorado. [k1] Count the rows. [k1b] [k1c] Three in the file, [k1d] [k1e] and three in the registers. [k2] Add up the amounts. [k2b] [k2c] $1,890, both times. [k3] And you can even add up [k3b] [k3c] the sale numbers. [k3d] That's called [k3e] a hash total. It means nothing by itself. But if the two don't match, a row is missing. [ask4] Then look at [ti3] what somebody asked the system for. [p1] Which [p1b] months? [p2] Which [p2b] stores? [p3] Were there any [p3b] filters? A file can look complete, and still have a whole store missing.

## The lake, the warehouse, and the mart (lake)

```screen
# A __@ti1* data lake__ takes everything as it is
[left 42]
image raw-data-lake 1:1 w=520
[right]
list plain
- @lk1 __@lk1b Web logs, photos, phone calls__
- @lk2 __@lk2b=yellow Nobody cleans it__
- @lk3 You decide what it's for __@lk3b later__
--- @wh
# A __@ti2* data mart__ is one department's part
cards h=250
- @wha ![warehouse] __@wh2* Data warehouse__ ;; @wh3 Cleaned first, so // reports can count on it
- @mt ![market-stall] __@mt2* Data mart__ ;; @mt3 One part of it, // for one department
text @fin Finance gets only __@fin2 the sales and the budget__, so its reports __@fin3 run faster__
--- @order
# In a lake, the steps __@ti3 change places__
table  | <First | <Second | <Third
- @et ETL | <@et Extract | <@et Transform | <@et Load
- @el __@el2* ELT__ | <@el Extract | <@el1 __@el1b* Load__ | <@el3 __@el3b* Transform__
text @raw The __@raw2 raw data is still there__, to try something new
--- @mis
# So are __@ti4=yellow its mistakes__
[left 36]
image locked-files 1:1 w=420
[right]
list numbers
- @e1 Keep the raw tables __@e1b apart__
- @e2 Limit __@e2b who can open them__
- @e3 Reports use __@e3b only what's been checked__
```

A warehouse isn't the only place to put it. A [ti1] data lake takes everything just as it is. [lk1] [lk1b] Web logs, photos, recordings of phone calls. [lk2] You [lk2b] don't clean it, [lk3] and you don't decide what it's for until [lk3b] somebody uses it. [wh] [wha] In [wh2] a warehouse, [wh3] you do that work first, so the reports can count on it. [mt] And [mt2] [ti2] a data mart is [mt3] one part of the warehouse, for one department. [fin] If finance only needs [fin2] the sales and the budget, it gets those, and its reports [fin3] run faster. [order] In a lake, the steps come in [ti3] a different order. [et] [el] You [el1] [el1b] load first, [el3] and [el3b] transform later. So it's [el2] {ELT|E L T}. [raw] That's handy when you want to try something new, because [raw2] the raw data's still there. [mis] But so are [ti4] its mistakes. [e1] So you keep the raw tables [e1b] apart, [e2] you limit [e2b] who can open them, [e3] and you let the reports use [e3b] only what's been checked.

## One sale (sale)

```screen
# Here's __@ti1 one sale__, line by line
[left 54]
doc One sale ;; Koala Inc.
- @s1 Day | @s1a __@s1b March 14__
- @s2 Customer | @s2a __@s2b Juniper__
- @s3 Product | @s3a __@s3b Trail bike__
- @s4 Store | @s4a __@s4b Denver__
- (hl@add) @s5 Quantity | @s5a ((@s5b 2))
- (hl@add) @s6 Amount | @s6a ((@s6b $1,200))
[right]
list plain
- @add __@add2* Add these up__ ;; How many, and how much
- @des __@des2* These describe the sale__ ;; When, who, what, and where
--- @fact
# The numbers go __@ti2 in the middle__
svg h=570
<g data-at="d1"><path d="M430 100L560 190" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="0" y="0" width="430" height="196" fill="var(--track)" /><text x="36" y="54" font-weight="500">Date</text><text x="36" y="112">March 14</text><text x="36" y="164">Quarter 1</text></g>
<g data-at="d2"><path d="M1150 100L1020 190" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="1150" y="0" width="430" height="196" fill="var(--track)" /><text x="1186" y="54" font-weight="500">Customer</text><text x="1186" y="112">Juniper</text><text x="1186" y="164">West</text></g>
<g data-at="d3"><path d="M430 466L560 376" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="0" y="366" width="430" height="196" fill="var(--track)" /><text x="36" y="420" font-weight="500">Product</text><text x="36" y="478">Trail bike</text><text x="36" y="530">Bikes</text></g>
<g data-at="d4"><path d="M1150 466L1020 376" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="1150" y="366" width="430" height="196" fill="var(--track)" /><text x="1186" y="420" font-weight="500">Store</text><text x="1186" y="478">Main Street</text><text x="1186" y="530">Denver</text></g>
<g data-at="fact"><rect x="560" y="120" width="460" height="326" fill="var(--tint)" /><text x="600" y="186" font-weight="500">Sales</text><text x="600" y="276">Quantity</text><text x="980" y="276" text-anchor="end">2</text><text x="600" y="346">Amount</text><text x="980" y="346" text-anchor="end">$1,200</text></g>
<text data-at="ft" x="790" y="510" text-anchor="middle" font-weight="500" hl="ft2*">Fact table</text>
<text data-at="dt" x="790" y="60" text-anchor="middle" font-weight="500" hl="dt2*">Dimension tables</text>
--- @kn
# The sale keeps __@ti3 a number__ for each point
[left 46]
doc Sales
- Date | 314
- @ku Customer | @ku ((@ku2 88))
- Product | 12
- Store | 3
- Amount | $1,200
[right]
doc Customer
- @kf Number | @kf ((@kf2 88))
- @ju Name | @ju __@ju2 Juniper__
- @we Region | @we __@we2 West__
--- @sh
# Look at __@ti4 the shape__ of it
[left 42]
image star-schema-model 1:1 w=520
[right]
list plain
- @sh1 This is __@sh2* a star schema__ ;; The sale in the middle, a table on each point
- @sh3 __@sh4* A schema__ ;; The plan of a database
```

Now let's look inside the warehouse. Here's [ti1] one sale. [s1] [s1a] On [s1b] March 14, [s2] [s2a] [s2b] Juniper bought [s3] [s3a] [s3b] trail bikes [s4] [s4a] at the [s4b] Denver store. [s5] [s5a] There were [s5b] two of them, [s6] [s6a] for [s6b] $1,200. Which of those would you ever add up? [pause 1.5] [add] [add2] The quantity and the amount. That's all. You'd never add up a customer. [des] Everything else [des2] tells you about the sale. When was it? Who, what, and where? So that's how you split it. [fact] The sale goes [ti2] in the middle, with its numbers. [ft] That's [ft2] the fact table, and it gets one row for each product on each sale. [d1] Then there's a table for the dates, [d2] one for the customers, [d3] one for the products, [d4] and one for the stores. [dt] Those are [dt2] the dimension tables. [kn] How does the sale know which customer it was? It keeps [ti3] a number. [ku] It says [ku2] 88, [kf] you find [kf2] 88 in the customer table, [ju] and that's [ju2] Juniper, [we] in the [we2] West. [sh] Now look at [ti4] the shape of it. [sh1] That's [sh2] a star schema. [sh3] A [sh4] schema is just the plan of a database.

## Ask it a question (ask)

```screen
# West, quarter 1: __@ti1 pick with the points__
svg h=570
<path d="M430 100L560 190" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="0" y="0" width="430" height="196" fill="var(--track)" /><text x="36" y="54" font-weight="500">Date</text><text x="36" y="112">March 14</text><text x="36" y="164" hl="q2*">Quarter 1</text>
<path d="M1150 100L1020 190" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="1150" y="0" width="430" height="196" fill="var(--track)" /><text x="1186" y="54" font-weight="500">Customer</text><text x="1186" y="112">Juniper</text><text x="1186" y="164" hl="w2*">West</text>
<path d="M430 466L560 376" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="0" y="366" width="430" height="196" fill="var(--track)" /><text x="36" y="420" font-weight="500">Product</text><text x="36" y="478">Trail bike</text><text x="36" y="530">Bikes</text>
<path d="M1150 466L1020 376" fill="none" stroke="var(--road)" stroke-width="5" /><rect x="1150" y="366" width="430" height="196" fill="var(--track)" /><text x="1186" y="420" font-weight="500">Store</text><text x="1186" y="478">Main Street</text><text x="1186" y="530">Denver</text>
<rect x="560" y="120" width="460" height="326" fill="var(--tint)" /><text x="600" y="186" font-weight="500">Sales</text><text x="600" y="276">Quantity</text><text x="980" y="276" text-anchor="end">2</text><text x="600" y="346">Amount</text><text x="980" y="346" text-anchor="end" hl="sum2*">$1,200</text>
--- @try
# Then __@ti2 add up the middle__
table Customer | <Region | <Quarter | Amount
- @x0 Juniper | <@x0 __@x1* West__ | <@x0 __@x2* Quarter 1__ | @x0 ((@x3 $1,200))
- @x0 Fern | <@x0 East | <@x0 Quarter 1 | @x0 90
- @x0 Reed | <@x0 __@x1* West__ | <@x0 __@x2* Quarter 1__ | @x0 ((@x4 600))
- @x0 Reed | <@x0 __@x1* West__ | <@x0 Quarter 2 | @x0 30
- @x5 (total) West, quarter 1 | < | < | @x5 ((@x6 $1,800))
```

So let's ask a piece of our question. How much did we sell [ti1] in the West, in the first quarter? You find [w2] the West in the customer table. You find [q2] the first quarter in the date table. Those two tell you which sales you want. Then you go to the middle, and add up [sum2] the amounts. It's always like that. You pick with the points, and you add up the middle. [pause 0.8] [try] Let's [ti2] do it. [x0] Here are four sales. [x1] Three of them are in the West. [x2] And of those three, two are in the first quarter. [x3] There's $1,200, [x4] and there's $600. [x5] So the answer is [x6] $1,800.

## The star or the snowflake (snow)

```screen
# The product table __@ti1=yellow repeats itself__
[left 58]
table Product | <Category
- @rep Trail bike | <@rep __@rep2* Bikes__
- @rep Road bike | <@rep __@rep2* Bikes__
- @rp3 Helmet | <@rp3 __@rp4* Safety gear__
- @rp3 Gloves | <@rp3 __@rp4* Safety gear__
[right]
image bike-shop 1:1 w=440
--- @cut
# So __@ti2 move the categories__ out
[left 50]
table Product | Category
- @num Trail bike | @num ((@num2 1))
- Road bike | 1
- Helmet | 2
- Gloves | 2
[right]
table Number | <Category
- @own ((@own1 1)) | <@own __@own2* Bikes__
- @own 2 | <@own __@own2* Safety gear__
text @spl Do that on __@spl2 every point__
--- @st
# __@ti3 Which one__ is better?
svg h=430
<g data-at="st"><path d="M240 200L346 288" stroke="var(--road)" stroke-width="5" /><circle cx="346" cy="288" r="26" fill="var(--quiet)" /><path d="M240 200L134 288" stroke="var(--road)" stroke-width="5" /><circle cx="134" cy="288" r="26" fill="var(--quiet)" /><path d="M240 200L134 112" stroke="var(--road)" stroke-width="5" /><circle cx="134" cy="112" r="26" fill="var(--quiet)" /><path d="M240 200L346 112" stroke="var(--road)" stroke-width="5" /><circle cx="346" cy="112" r="26" fill="var(--quiet)" /><circle cx="240" cy="200" r="42" fill="var(--green)" /></g>
<g data-at="sn"><path d="M1000 200L1106 288" stroke="var(--road)" stroke-width="5" /><path d="M1106 288L1210 297" stroke="var(--road)" stroke-width="5" /><circle cx="1210" cy="297" r="15" fill="var(--road)" /><path d="M1106 288L1119 358" stroke="var(--road)" stroke-width="5" /><circle cx="1119" cy="358" r="15" fill="var(--road)" /><circle cx="1106" cy="288" r="26" fill="var(--quiet)" /><path d="M1000 200L894 288" stroke="var(--road)" stroke-width="5" /><path d="M894 288L881 358" stroke="var(--road)" stroke-width="5" /><circle cx="881" cy="358" r="15" fill="var(--road)" /><path d="M894 288L790 297" stroke="var(--road)" stroke-width="5" /><circle cx="790" cy="297" r="15" fill="var(--road)" /><circle cx="894" cy="288" r="26" fill="var(--quiet)" /><path d="M1000 200L894 112" stroke="var(--road)" stroke-width="5" /><path d="M894 112L790 103" stroke="var(--road)" stroke-width="5" /><circle cx="790" cy="103" r="15" fill="var(--road)" /><path d="M894 112L881 42" stroke="var(--road)" stroke-width="5" /><circle cx="881" cy="42" r="15" fill="var(--road)" /><circle cx="894" cy="112" r="26" fill="var(--quiet)" /><path d="M1000 200L1106 112" stroke="var(--road)" stroke-width="5" /><path d="M1106 112L1119 42" stroke="var(--road)" stroke-width="5" /><circle cx="1119" cy="42" r="15" fill="var(--road)" /><path d="M1106 112L1210 103" stroke="var(--road)" stroke-width="5" /><circle cx="1210" cy="103" r="15" fill="var(--road)" /><circle cx="1106" cy="112" r="26" fill="var(--quiet)" /><circle cx="1000" cy="200" r="42" fill="var(--green)" /></g>
<text data-at="st" x="450" y="170" font-weight="500" hl="stb*">Star</text><text data-at="st2" x="450" y="232" hl="st3*">Fewer tables:</text><text data-at="st2" x="450" y="282" hl="st3*">faster answers</text>
<text data-at="sn" x="1270" y="170" font-weight="500" hl="snb*">Snowflake</text><text data-at="sn2" x="1270" y="232" hl="sn3*">Less repeating:</text><text data-at="sn2" x="1270" y="282" hl="sn3*">takes less room</text>
--- @why
# Repeating is __@ti4=yellow a risk__ when people type
[left 40]
image two-address-books 1:1 w=440
[right]
list plain
- @ri They __@ri2=yellow change one copy__, // and forget the other
- @bu But __@bu2* nobody types__ into a warehouse
--- @nm
# The exam has __@ti5 a word for each__
buckets
- @no __@no2* Normalized__ ;; Nothing is repeated
  - @no3 __@no4 The snowflake's__ points
- @de __@de2* Denormalized__ ;; Repeated on purpose
  - @de3 __@de4 The star's__ points
```

Now look at one of those points. [rep] In [ti1] the product table, every bike says [rep2] bikes, [rp3] and the helmet and the gloves both say [rp4] safety gear. It's the same word, over and over. [cut] You could [ti2] move the categories into a table of their own, [num] and keep [num2] a number instead. [own] [own1] [own2] Do that all the way around, [spl] and [spl2] the points of the star start to split. [st] So this is [stb] a star, [sn] and this is [snb] a snowflake. [ti3] Which one's better? [sn2] The snowflake doesn't repeat itself, so it takes [sn3] less room. [st2] The star has fewer tables to match up, so it [st3] answers faster. For a warehouse, that's often worth it. [why] Repeating something is [ti4] risky when people are typing, [ri] because they'll [ri2] change it in one place and forget the other. [bu] But [bu2] nobody types into a warehouse. [pause 0.8] [nm] The exam has [ti5] a word for each of these. [no] When a table doesn't repeat anything, it's [no2] normalized. [no3] That's [no4] the snowflake's points. [de] When it repeats things on purpose, it's [de2] denormalized. [de3] That's [de4] the star's.

## What one row means (grain)

```screen
# What does __@ti1 one row__ stand for?
table Customer | <Product | Amount
- @r1 Juniper | <@r1 Trail bikes | @r1 $1,200
- @r1 Moss | <@r1 Helmet | @r1 90
- @r1 Wren | <@r1 Trail bike | @r1 600
- @r1 Sage | <@r1 Gloves | @r1 30
text @fine Here, it's __@fine2* one product on one sale__
--- @day
# A __@ti2 row for the whole day__ has less in it
table Denver, March 14 | The sales | The day
- @up Juniper | @up $1,200 | @no2 __@no3=yellow gone__
- @up Moss | @up 90 | @no2 __@no3=yellow gone__
- @up Wren | @up 600 | @no2 __@no3=yellow gone__
- @up Sage | @up 30 | @no2 __@no3=yellow gone__
- @tot (total) __@same2 Total__ | @tot $1,920 | @tot ((@tot2 $1,920))
--- @gr
# __@ti3* Grain__: how much detail one row has
[left 40]
image coarse-and-fine-sieve 1:1 w=480
[right]
list plain
- (v@g1) @g1 You can __@g1b add up__ // to something bigger
- (x@g2) @g2 You __@g2b=yellow can't go back__ down
- @g3 So ask __@g3b what one row means__
```

One more thing, and it's the one that catches people. What does [ti1] one row stand for? [r1] [fine] In our star, it's [fine2] one product on one sale. [day] But another table might keep [ti2] one row for each store, each day. [up] Add up Denver's sales for March 14, [tot] and you get [tot2] $1,920. That's [same2] the same number, in one row instead of four. But now ask that row who bought something. [no2] It [no3] can't tell you. Somebody added it up before it was loaded, and the customers are gone. [gr] How much detail one row has is called [ti3] the grain. [g1] You can always [g1b] add up to something bigger. [g2] You [g2b] can't go back down. [g3] So before you use a table from a warehouse, ask [g3b] what one row means.

## The whole path (recap)

```screen
# Where the data goes, and __@ti1 how it's laid out__
recap
- @r1 :store: The registers | __@r1b* One row at a time__
- @r2 :warehouse: The warehouse | Big questions, and __@r2b* a count of what was loaded__
- @r3 :sigma: In the middle | __@r3b* The numbers__ that you add up
- @r4 :star: On the points | __@r4b* What describes__ them
- @r5 :rows-3: The grain | __@r5b* What one row stands for__
```

So [ti1] here's the path. [r1] The registers write [r1b] one row at a time. [r2] The big questions go to a warehouse, and [r2b] somebody counts what was loaded. [r3] In the middle are [r3b] the numbers that you'd add up. [r4] Around it is everything that [r4b] describes them. [r5] And before you use a table, know [r5b] what one row stands for, because you can't take it apart.

## Where to go next (outro)

[links] So if you'd add it up, it goes in the middle. If it describes something, it's a point of the star. [next] In the next video, we'll look at those little numbers that tie one table to another, and at an invoice for $4,000 whose number points to nobody.
