---
number: 4.1
title: A star with a sale in the middle: // warehouses and schemas
subtitle: Where the data goes when somebody asks a big question
bear: shooting-star
question: MCQ-ISC-00122
links: Data Management: the chapter, its practice questions, and a simulation
---

## Two o'clock on a Monday (hook)

```screen
# At 2 o'clock, every register slows down
[left 60]
chart h=560 x=9..17 y=0..600:200 xt="9 9 a.m., 11 11, 14 2 p.m., 17 5"
- @day line dark 9,310 10,420 11,470 12,520 13,500 14,140 15,450 16,480 17,430 at=9.3,570 ;; Sales rung up each hour
- @two dot green 14,140 at=14.4,60 ;; 140
[right]
image register 1:1 w=430
text @asked One question, about five years
```

It's the first Monday of the month, and Koala Inc. is selling bikes in 40 stores. [day] All morning, the registers are quick. [two] Then it's 2 o'clock, and they all slow to a crawl. There are people standing in line, holding helmets. An hour later, everything's fine. It did the same thing last month, and the month before that. Nothing's broken. At 2 o'clock, somebody at the head office asked a question. [asked] How much have we sold, in every region, in every quarter, for the last five years? [title] In this video, you'll see why a question like that needs a database of its own, and why the data in it is laid out like a star.

## Two databases, two jobs (two)

```screen
# One row at a time, or all of them at once
svg h=650
<g data-at="shop" data-fx="fade"><icon name="shopping-cart" x="30" y="0" size="60" /><icon name="shopping-cart" x="200" y="0" size="60" /><icon name="shopping-cart" x="370" y="0" size="60" /><icon name="shopping-cart" x="540" y="0" size="60" /><icon name="shopping-cart" x="710" y="0" size="60" /></g>
<rect x="0" y="100" width="740" height="22" rx="3" fill="var(--building)" /><rect x="0" y="136" width="740" height="22" rx="3" fill="var(--building)" /><rect x="0" y="172" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="row" data-fx="fade" data-hide="1"><rect x="0" y="172" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="0" y="208" width="740" height="22" rx="3" fill="var(--building)" /><rect x="0" y="244" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="row+1" data-fx="fade" data-hide="1"><rect x="0" y="244" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="0" y="280" width="740" height="22" rx="3" fill="var(--building)" /><rect x="0" y="316" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="row+0.5" data-fx="fade" data-hide="1"><rect x="0" y="316" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="0" y="352" width="740" height="22" rx="3" fill="var(--building)" /><rect x="0" y="388" width="740" height="22" rx="3" fill="var(--building)" />
<g data-at="head" data-fx="fade"><icon name="monitor" x="970" y="0" size="60" /></g>
<rect x="940" y="100" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.00" data-fx="fade" data-hide="1"><rect x="940" y="100" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="136" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.12" data-fx="fade" data-hide="1"><rect x="940" y="136" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="172" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.24" data-fx="fade" data-hide="1"><rect x="940" y="172" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="208" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.36" data-fx="fade" data-hide="1"><rect x="940" y="208" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="244" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.48" data-fx="fade" data-hide="1"><rect x="940" y="244" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="280" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.60" data-fx="fade" data-hide="1"><rect x="940" y="280" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="316" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.72" data-fx="fade" data-hide="1"><rect x="940" y="316" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="352" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.84" data-fx="fade" data-hide="1"><rect x="940" y="352" width="740" height="22" rx="3" fill="var(--marker)" /></g><rect x="940" y="388" width="740" height="22" rx="3" fill="var(--building)" /><g data-at="all+0.96" data-fx="fade" data-hide="1"><rect x="940" y="388" width="740" height="22" rx="3" fill="var(--marker)" /></g>
<g data-at="shop" data-fx="fade"><text x="0" y="500" font-weight="500">Runs the business</text><text x="0" y="552">Lots of people, one row at a time</text></g><g data-at="tp" data-fx="fade"><text x="0" y="616" class="ax">OLTP: online transaction processing</text></g>
<g data-at="head" data-fx="fade"><text x="940" y="500" font-weight="500">Answers questions</text><text x="940" y="552">A few people, millions of rows</text></g><g data-at="ap" data-fx="fade"><text x="940" y="616" class="ax">OLAP: online analytical processing</text></g>
<road y="255" from="768" to="912" class="green" data-at="dw" />
```

Koala's registers all write to one database. [shop] Every sale is a small job. [row] Add a row here. Change a row there. Hundreds of people are doing that at once, and each of them needs it to be quick. [tp] That's called online transaction processing, or {OLTP|O L T P}. It keeps the business running. [head] Now somebody at the head office asks about five years of sales. That's one person, with one question. [all] But to answer it, the database has to read millions of rows, while people are waiting at the registers. [ap] That kind of work is online analytical processing, or {OLAP|oh-lap}. So you don't want both jobs in one place. [dw] You copy the data into a second database, built for questions, and ask it there. That one's called a data warehouse. It keeps years of history, from all of the company's systems, and nobody types into it.

## How the data gets there (load)

```screen
# The data gets cleaned on the way in
svg h=690
<trail y="126" stops="ex 230, tr 840, lo 1450" />
<g data-at="ex" data-fx="fade"><icon name="shopping-cart" x="230" y="12" size="72" /><text x="230" y="194" text-anchor="middle" font-weight="500">Extract</text><text x="230" y="244" text-anchor="middle" class="ax">Take it out</text></g>
<g data-at="tr" data-fx="fade"><icon name="brush-cleaning" x="840" y="12" size="72" /><text x="840" y="194" text-anchor="middle" font-weight="500">Transform</text><text x="840" y="244" text-anchor="middle" class="ax">Clean it up</text></g>
<g data-at="lo" data-fx="fade"><icon name="warehouse" x="1450" y="12" size="72" /><text x="1450" y="194" text-anchor="middle" font-weight="500">Load</text><text x="1450" y="244" text-anchor="middle" class="ax">Put it in</text></g>
<g data-at="ex" data-fx="fade"><rect x="0" y="306" width="460" height="342" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="dup" data-fx="sweep" data-hide="1" x="35" y="493.4" width="103.4" height="14.8" fill="var(--marker)" /><rect data-at="dup" data-fx="sweep" data-hide="1" x="35" y="549.4" width="103.4" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="374" class="ax">Sale</text><text x="230" y="374" class="ax">State</text><path class="gr" d="M40 396H420" />
<text x="40" y="450">40218</text><text x="230" y="450">Colorado</text>
<text x="40" y="506">40219</text><text x="230" y="506">Colo.</text>
<text x="40" y="562">40219</text><text x="230" y="562">Colo.</text>
<text x="40" y="618">40220</text><text x="230" y="618">CO</text></g>
</g><g data-at="tr2" data-fx="fade"><rect x="610" y="306" width="460" height="286" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="650" y="374" class="ax">Sale</text><text x="840" y="374" class="ax">State</text><path class="gr" d="M650 396H1030" />
<text x="650" y="450">40218</text><text x="840" y="450">CO</text>
<text x="650" y="506">40219</text><text x="840" y="506">CO</text>
<text x="650" y="562">40220</text><text x="840" y="562">CO</text></g>
</g><g data-at="cnt" data-fx="fade"><text x="1450" y="420" text-anchor="middle">4 rows came out</text><text x="1450" y="472" text-anchor="middle">1 was a copy</text><text x="1450" y="524" text-anchor="middle" font-weight="500">3 went in</text></g>
--- @some
# Each night, it takes only what changed
[left 62]
table Sale | <Changed today? | <Date on the row | <Picked up?
- 38110 | <@n1 No | <@n1 March 2 | <@n1 No
- 38111 | <@n2 Yes | <@n2 March 14 | <@n2 Yes
- (hl@n4) 38112 | <@n3 Yes | <@n3 March 2 | <@n4 Missed
[right]
note @chk Compare with the registers ;; The number of rows, and the total
image sql-table-join 1:1 w=280
```

So how does it get there? In three steps, usually overnight. [ex] First, you extract it. You take the rows out of the registers, the website, and anything else you've got. [tr] Then you transform it, which means that you clean it. [tr2] Three systems wrote Colorado three ways, so now it's one. [dup] And this sale came over twice, so one of them goes. [lo] Then you load it into the warehouse. Extract, transform, load, or ETL. And as an auditor, you'd want to see [cnt] that somebody counted. Four rows came out, one was a copy, and three went in. [some] Now, Koala doesn't copy five years of sales every night. It takes only the rows that changed. How does it know? It looks at the date on each row. [n1] This one hasn't changed, so leave it. [n2] This one has a new date, so take it. [n3] But somebody fixed this one with a program that didn't update the date. [n4] So it gets left behind. A safer way is change data capture, which reads the database's own list of changes. And either way, [chk] compare the count and the total with the source.

## The lake, the warehouse, and the mart (lake)

```screen
# Raw, clean, or just your part
svg h=640
<g data-at="lk" data-fx="fade"><path d="M10 330C10 200 160 170 270 190C400 150 560 210 560 320C560 440 420 470 300 450C150 480 10 450 10 330Z" fill="var(--building)" /><icon name="file-text" x="150" y="270" size="72" /><icon name="image" x="285" y="230" size="72" /><icon name="table-2" x="410" y="290" size="72" /><icon name="mic" x="280" y="350" size="72" /></g>
<g data-at="wh" data-fx="fade"><building x="700" y="60" width="440" height="396" /><rect x="748" y="176" width="74" height="74" rx="4" fill="var(--road)" /><rect x="838" y="176" width="74" height="74" rx="4" fill="var(--road)" /><rect x="928" y="176" width="74" height="74" rx="4" fill="var(--road)" /><rect x="1018" y="176" width="74" height="74" rx="4" fill="var(--road)" /><rect x="748" y="266" width="74" height="74" rx="4" fill="var(--road)" /><rect x="838" y="266" width="74" height="74" rx="4" fill="var(--road)" /><rect x="928" y="266" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="1018" y="266" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="748" y="356" width="74" height="74" rx="4" fill="var(--road)" /><rect x="838" y="356" width="74" height="74" rx="4" fill="var(--road)" /><rect x="928" y="356" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="1018" y="356" width="74" height="74" rx="4" fill="var(--ahead)" /></g>
<g data-at="mt" data-fx="fade"><building x="1330" y="214" width="260" height="242" /><rect x="1378" y="266" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="1468" y="266" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="1378" y="356" width="74" height="74" rx="4" fill="var(--ahead)" /><rect x="1468" y="356" width="74" height="74" rx="4" fill="var(--ahead)" /></g>
<g data-at="lk" data-fx="fade"><text x="285" y="534" text-anchor="middle" font-weight="500">Data lake</text><text x="285" y="586" text-anchor="middle" class="ax">Raw, just as it came</text></g>
<g data-at="wh" data-fx="fade"><text x="920" y="534" text-anchor="middle" font-weight="500">Data warehouse</text><text x="920" y="586" text-anchor="middle" class="ax">Cleaned, then stored</text></g>
<g data-at="mt" data-fx="fade"><text x="1460" y="534" text-anchor="middle" font-weight="500">Data mart</text><text x="1460" y="586" text-anchor="middle" class="ax">One department's part</text></g>
--- @order
# Load first, and you have to watch what's raw
[left 68]
table  | <ETL | <ELT
- Cleaned | <@e1 Before it goes in | <@e2 After it's in
- What's inside | <@e3 Clean data | <@e4 Clean data, and raw data
- Reports use | <@e5 All of it | <@e6 Only ==@e6+1 what's been checked==
[right]
image data-center 1:1 w=340
```

A warehouse isn't the only place to put it. [lk] A data lake takes everything just as it is. Web logs, photos, recordings of phone calls. You don't clean it, and you don't decide what it's for until somebody uses it. [wh] In a warehouse, you do that work first, so the reports can count on it. [mt] And a data mart is one part of the warehouse, for one department. If finance only needs the sales and the budget, it gets those, and its reports run faster. [order] In a lake, the steps come in a different order. You load first, and transform later. So it's {ELT|E L T}. [e1] [e2] That's handy when you want to try something new, because the raw data's still there. [e3] [e4] But so are its mistakes. [e5] [e6] So you keep the raw tables apart, you limit who can open them, and you let the reports use only what's been checked.

## One sale (sale)

```screen
# Two of these lines are numbers that you'd add up
svg h=590
<rect x="0" y="0" width="860" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="add" data-fx="sweep" data-hide="1" x="51" y="449.4" width="157.6" height="14.8" fill="var(--marker)" /><rect data-at="add" data-fx="sweep" data-hide="1" x="780.3" y="449.4" width="28.7" height="14.8" fill="var(--marker)" /><rect data-at="add" data-fx="sweep" data-hide="1" x="51" y="517.4" width="147.3" height="14.8" fill="var(--marker)" /><rect data-at="add" data-fx="sweep" data-hide="1" x="695.5" y="517.4" width="113.5" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="56" y="76" font-weight="500">One sale at Koala Inc.</text><path class="gr" d="M56 108H804" /><g data-at="s1+0.0" data-fx="fade"><text x="56" y="180">Day</text><text x="804" y="180" text-anchor="end">March 14</text></g><g data-at="s1+0.5" data-fx="fade"><text x="56" y="248">Customer</text><text x="804" y="248" text-anchor="end">Juniper</text></g><g data-at="s1+1.0" data-fx="fade"><text x="56" y="316">Product</text><text x="804" y="316" text-anchor="end">Trail bike</text></g><g data-at="s1+1.5" data-fx="fade"><text x="56" y="384">Store</text><text x="804" y="384" text-anchor="end">Main Street, Denver</text></g><g data-at="s2+0.0" data-fx="fade"><text x="56" y="462">Quantity</text><text x="804" y="462" text-anchor="end">2</text></g><g data-at="s2+0.8" data-fx="fade"><text x="56" y="530">Amount</text><text x="804" y="530" text-anchor="end">$1,200</text></g></g>
<g data-at="des!" data-fx="fade"><path d="M940 146V396" stroke="var(--road)" stroke-width="4" /><text x="984" y="260" font-weight="500">These describe the sale</text><text x="984" y="312" class="ax">Who, what, when, and where</text></g><g data-at="add!" data-fx="fade"><path d="M940 428V542" stroke="var(--green)" stroke-width="4" /><text x="984" y="474" font-weight="500">You'd add these up</text><text x="984" y="526" class="ax">How many, and how much</text></g>
--- @fact
# The numbers go in the middle, and the rest goes around it
svg h=690
<g data-at="d1" data-fx="fade"><rect x="0" y="0" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="58" font-weight="500">Date</text><text x="40" y="114" class="ax">314</text><text x="150" y="114">March 14</text><text x="150" y="162">Quarter 1</text></g></g>
<path data-at="d1" data-fx="draw" data-d="0.6" d="M446 150L574 214" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="d2" data-fx="fade"><rect x="1250" y="0" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="key+0.8" data-fx="sweep" data-hide="1" x="1285" y="101.4" width="47.3" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="1290" y="58" font-weight="500">Customer</text><text x="1290" y="114" class="ax"><tspan data-at="key+0.8" data-fx="ink" data-hide="1">88</tspan></text><text x="1400" y="114">Juniper</text><text x="1400" y="162">West</text></g></g>
<path data-at="d2" data-fx="draw" data-d="0.6" d="M1234 150L1106 214" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="d3" data-fx="fade"><rect x="0" y="490" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="548" font-weight="500">Product</text><text x="40" y="604" class="ax">12</text><text x="150" y="604">Trail bike</text><text x="150" y="652">Bikes</text></g></g>
<path data-at="d3" data-fx="draw" data-d="0.6" d="M446 540L574 476" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="d4" data-fx="fade"><rect x="1250" y="490" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1290" y="548" font-weight="500">Store</text><text x="1290" y="604" class="ax">3</text><text x="1400" y="604">Main Street</text><text x="1400" y="652">Denver</text></g></g>
<path data-at="d4" data-fx="draw" data-d="0.6" d="M1234 540L1106 476" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="fact" data-fx="fade"><rect x="590" y="90" width="500" height="510" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="key" data-fx="sweep" data-hide="1" x="1007.7" y="285.4" width="47.3" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="152" font-weight="500">Sales</text><path class="gr" d="M630 180H1050" /><text x="630" y="235" class="ax">Date</text><text x="1050" y="235" text-anchor="end" class="ax">314</text><text x="630" y="298" class="ax">Customer</text><text x="1050" y="298" text-anchor="end" class="ax"><tspan data-at="key" data-fx="ink" data-hide="1">88</tspan></text><text x="630" y="361" class="ax">Product</text><text x="1050" y="361" text-anchor="end" class="ax">12</text><text x="630" y="424" class="ax">Store</text><text x="1050" y="424" text-anchor="end" class="ax">3</text><text x="630" y="487">Quantity</text><text x="1050" y="487" text-anchor="end">2</text><text x="630" y="550">Amount</text><text x="1050" y="550" text-anchor="end">$1,200</text></g></g>
<g data-at="ft" data-fx="fade"><text x="840" y="56" text-anchor="middle" font-weight="500">Fact table</text></g><g data-at="dt" data-fx="fade"><text x="215" y="354" text-anchor="middle" font-weight="500">Dimension table</text><text x="1465" y="354" text-anchor="middle" font-weight="500">Dimension table</text></g>
```

Now let's look inside the warehouse. Here's one sale. [s1] On March 14, Juniper bought trail bikes at the Denver store. [s2] There were two of them, for $1,200. Which of those would you ever add up? [pause 1.5] [add] The quantity and the amount. That's all. You'd never add up a customer. [des] Everything else tells you about the sale. When was it? Who, what, and where? So that's how you split it. [fact] The sale goes in the middle, with its numbers. [ft] That's the fact table, and it gets one row for each product on each sale. [d1] Then there's a table for the dates, [d2] one for the customers, [d3] one for the products, [d4] and one for the stores. [dt] Those are the dimension tables. How does the sale know which customer it was? It keeps a number. [key] It says 88, you find 88 in the customer table, and that's Juniper, in the West. Now look at the shape of it. That's a star schema. A schema is just the plan of a database.

## Ask it a question (ask)

```screen
# The points pick the rows, and the middle adds up
svg h=690
<rect x="0" y="0" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="q" data-fx="sweep" data-hide="1" x="145" y="149.4" width="167.8" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="58" font-weight="500">Date</text><text x="40" y="114" class="ax">314</text><text x="150" y="114">March 14</text><text x="150" y="162">Quarter 1</text></g>
<path d="M446 150L574 214" fill="none" stroke="var(--text)" stroke-width="4" />
<rect x="1250" y="0" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="w" data-fx="sweep" data-hide="1" x="1395" y="149.4" width="93.5" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="1290" y="58" font-weight="500">Customer</text><text x="1290" y="114" class="ax">88</text><text x="1400" y="114">Juniper</text><text x="1400" y="162">West</text></g>
<path d="M1234 150L1106 214" fill="none" stroke="var(--text)" stroke-width="4" />
<rect x="0" y="490" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="548" font-weight="500">Product</text><text x="40" y="604" class="ax">12</text><text x="150" y="604">Trail bike</text><text x="150" y="652">Bikes</text></g>
<path d="M446 540L574 476" fill="none" stroke="var(--text)" stroke-width="4" />
<rect x="1250" y="490" width="430" height="196" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1290" y="548" font-weight="500">Store</text><text x="1290" y="604" class="ax">3</text><text x="1400" y="604">Main Street</text><text x="1400" y="652">Denver</text></g>
<path d="M1234 540L1106 476" fill="none" stroke="var(--text)" stroke-width="4" />
<rect x="590" y="90" width="500" height="510" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="sum" data-fx="sweep" data-hide="1" x="941.5" y="537.4" width="113.5" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="152" font-weight="500">Sales</text><path class="gr" d="M630 180H1050" /><text x="630" y="235" class="ax">Date</text><text x="1050" y="235" text-anchor="end" class="ax">314</text><text x="630" y="298" class="ax">Customer</text><text x="1050" y="298" text-anchor="end" class="ax">88</text><text x="630" y="361" class="ax">Product</text><text x="1050" y="361" text-anchor="end" class="ax">12</text><text x="630" y="424" class="ax">Store</text><text x="1050" y="424" text-anchor="end" class="ax">3</text><text x="630" y="487">Quantity</text><text x="1050" y="487" text-anchor="end">2</text><text x="630" y="550">Amount</text><text x="1050" y="550" text-anchor="end">$1,200</text></g>
```

So let's ask a piece of our question. How much did we sell in the West, in the first quarter? [w] You find the West in the customer table. [q] You find the first quarter in the date table. Those two tell you which sales you want. [sum] Then you go to the middle, and add up the amounts. It's always like that. You pick with the points, and you add up the middle.

## The star or the snowflake (snow)

```screen
# The same word, over and over
svg h=600
<rect x="0" y="60" width="530" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="rep" data-fx="sweep" data-hide="1" x="265" y="261.4" width="100.8" height="14.8" fill="var(--marker)" /><rect data-at="rep" data-fx="sweep" data-hide="1" x="265" y="323.4" width="100.8" height="14.8" fill="var(--marker)" /><rect data-at="rep" data-fx="sweep" data-hide="1" x="265" y="385.4" width="195.1" height="14.8" fill="var(--marker)" /><rect data-at="rep" data-fx="sweep" data-hide="1" x="265" y="447.4" width="195.1" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="128" font-weight="500">Product</text><text x="40" y="198" class="ax">Product</text><text x="270" y="198" class="ax">Category</text><path class="gr" d="M40 220H490" />
<text x="40" y="274">Trail bike</text><text x="270" y="274">Bikes</text>
<text x="40" y="336">Road bike</text><text x="270" y="336">Bikes</text>
<text x="40" y="398">Helmet</text><text x="270" y="398">Safety gear</text>
<text x="40" y="460">Gloves</text><text x="270" y="460">Safety gear</text></g>
<g data-at="cut" data-fx="fade"><rect x="680" y="60" width="420" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="720" y="128" font-weight="500">Product</text><text x="720" y="198" class="ax">Product</text><text x="1060" y="198" text-anchor="end" class="ax">Category</text><path class="gr" d="M720 220H1060" />
<text x="720" y="274">Trail bike</text><text x="1060" y="274" text-anchor="end">1</text>
<text x="720" y="336">Road bike</text><text x="1060" y="336" text-anchor="end">1</text>
<text x="720" y="398">Helmet</text><text x="1060" y="398" text-anchor="end">2</text>
<text x="720" y="460">Gloves</text><text x="1060" y="460" text-anchor="end">2</text></g>
</g><g data-at="cut" data-fx="fade"><rect x="1200" y="60" width="480" height="314" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1240" y="128" font-weight="500">Category</text><text x="1240" y="198" class="ax">Category</text><text x="1430" y="198" class="ax">Name</text><path class="gr" d="M1240 220H1640" />
<text x="1240" y="274">1</text><text x="1430" y="274">Bikes</text>
<text x="1240" y="336">2</text><text x="1430" y="336">Safety gear</text></g>
</g><path data-at="cut+0.6" data-fx="draw" data-d="0.6" d="M1116 232H1184" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="cut" data-fx="fade"><text x="680" y="570" font-weight="500">Each name is there once</text></g><g data-at="rep" data-fx="fade"><text x="0" y="570" font-weight="500">Every bike says Bikes</text></g>
--- @st
# Fewer tables, or less repeating
svg h=640
<g data-at="st" data-fx="fade"><path d="M400 230L522 336.1" stroke="var(--road)" stroke-width="5" /><circle cx="522" cy="336.1" r="26" fill="var(--quiet)" /><path d="M400 230L278 336.1" stroke="var(--road)" stroke-width="5" /><circle cx="278" cy="336.1" r="26" fill="var(--quiet)" /><path d="M400 230L278 123.9" stroke="var(--road)" stroke-width="5" /><circle cx="278" cy="123.9" r="26" fill="var(--quiet)" /><path d="M400 230L522 123.9" stroke="var(--road)" stroke-width="5" /><circle cx="522" cy="123.9" r="26" fill="var(--quiet)" /><circle cx="400" cy="230" r="44" fill="var(--green)" /></g>
<g data-at="sn" data-fx="fade"><path d="M1280 230L1402 336.1" stroke="var(--road)" stroke-width="5" /><path d="M1402 336.1L1530 350.1" stroke="var(--road)" stroke-width="5" /><circle cx="1530" cy="350.1" r="17" fill="var(--road)" /><path d="M1402 336.1L1423.3 419.9" stroke="var(--road)" stroke-width="5" /><circle cx="1423.3" cy="419.9" r="17" fill="var(--road)" /><circle cx="1402" cy="336.1" r="26" fill="var(--quiet)" /><path d="M1280 230L1158 336.1" stroke="var(--road)" stroke-width="5" /><path d="M1158 336.1L1136.7 419.9" stroke="var(--road)" stroke-width="5" /><circle cx="1136.7" cy="419.9" r="17" fill="var(--road)" /><path d="M1158 336.1L1030 350.1" stroke="var(--road)" stroke-width="5" /><circle cx="1030" cy="350.1" r="17" fill="var(--road)" /><circle cx="1158" cy="336.1" r="26" fill="var(--quiet)" /><path d="M1280 230L1158 123.9" stroke="var(--road)" stroke-width="5" /><path d="M1158 123.9L1030 109.9" stroke="var(--road)" stroke-width="5" /><circle cx="1030" cy="109.9" r="17" fill="var(--road)" /><path d="M1158 123.9L1136.7 40.1" stroke="var(--road)" stroke-width="5" /><circle cx="1136.7" cy="40.1" r="17" fill="var(--road)" /><circle cx="1158" cy="123.9" r="26" fill="var(--quiet)" /><path d="M1280 230L1402 123.9" stroke="var(--road)" stroke-width="5" /><path d="M1402 123.9L1423.3 40.1" stroke="var(--road)" stroke-width="5" /><circle cx="1423.3" cy="40.1" r="17" fill="var(--road)" /><path d="M1402 123.9L1530 109.9" stroke="var(--road)" stroke-width="5" /><circle cx="1530" cy="109.9" r="17" fill="var(--road)" /><circle cx="1402" cy="123.9" r="26" fill="var(--quiet)" /><circle cx="1280" cy="230" r="44" fill="var(--green)" /></g>
<g data-at="st" data-fx="fade"><text x="400" y="540" text-anchor="middle" font-weight="500">Star</text></g><g data-at="st2" data-fx="fade"><text x="400" y="592" text-anchor="middle" class="ax">Fewer tables, so it's faster</text></g><g data-at="sn" data-fx="fade"><text x="1280" y="540" text-anchor="middle" font-weight="500">Snowflake</text></g><g data-at="sn2" data-fx="fade"><text x="1280" y="592" text-anchor="middle" class="ax">Less repeated, so it's smaller</text></g>
```

Now look at one of those points. [rep] In the product table, every bike says bikes, and the helmet and the gloves both say safety gear. It's the same word, over and over. [cut] You could move the categories into a table of their own, and keep a number instead. Do that all the way around, and the points of the star start to split. [st] So this is a star, [sn] and this is a snowflake. Which one's better? [sn2] The snowflake doesn't repeat itself, so it takes less room. [st2] The star has fewer tables to match up, so it answers faster. For a warehouse, that's often worth it. Repeating something is risky when people are typing, because they'll change it in one place and forget the other. But nobody types into a warehouse.

## What one row means (grain)

```screen
# You can add rows up, but you can't take them apart
svg h=660
<g data-at="fine" data-fx="fade"><rect x="0" y="0" width="720" height="438" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">One product on one sale</text><text x="40" y="138" class="ax">Customer</text><text x="270" y="138" class="ax">Product</text><text x="680" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M40 160H680" />
<text x="40" y="214">Juniper</text><text x="270" y="214">Trail bike</text><text x="680" y="214" text-anchor="end">$1,200</text>
<text x="40" y="276">Moss</text><text x="270" y="276">Helmet</text><text x="680" y="276" text-anchor="end">90</text>
<text x="40" y="338">Wren</text><text x="270" y="338">Trail bike</text><text x="680" y="338" text-anchor="end">600</text>
<text x="40" y="400">Sage</text><text x="270" y="400">Gloves</text><text x="680" y="400" text-anchor="end">30</text></g>
</g><g data-at="day" data-fx="fade"><rect x="1000" y="0" width="680" height="376" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="tot" data-fx="sweep" data-hide="1" x="1531.5" y="201.4" width="113.5" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="1040" y="68" font-weight="500">A row for each store, each day</text><text x="1040" y="138" class="ax">Store</text><text x="1260" y="138" class="ax">Day</text><text x="1640" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M1040 160H1640" />
<text x="1040" y="214">Denver</text><text x="1260" y="214">March 14</text><text x="1640" y="214" text-anchor="end">$1,920</text>
<text x="1040" y="276">Boulder</text><text x="1260" y="276">March 14</text><text x="1640" y="276" text-anchor="end">2,310</text>
<text x="1040" y="338">Denver</text><text x="1260" y="338">March 15</text><text x="1640" y="338" text-anchor="end">1,480</text></g>
</g><road y="200" from="752" to="968" class="green" data-at="up" />
<g data-at="up" data-fx="fade"><text x="0" y="520" font-weight="500">Add the sales up, and you get the day</text></g><g data-at="no" data-fx="fade"><text x="1000" y="520" font-weight="500">The day can't tell you</text><text x="1000" y="572" class="ax">Who bought, or what they bought</text></g><g data-at="gr" data-fx="fade"><text x="0" y="644" font-weight="500">Grain</text><text x="130" y="644">How much detail there is in one row</text></g>
```

One more thing, and it's the one that catches people. What does one row stand for? [fine] In our star, it's one product on one sale. [day] But another table might keep one row for each store, each day. [up] Add up Denver's sales for March 14, [tot] and you get $1,920. That's the same number, in one row instead of four. [no] But now ask that row who bought something. It can't tell you. Somebody added it up before it was loaded, and the customers are gone. [gr] How much detail one row has is called the grain. You can always add up to something bigger. You can't go back down. So before you use a table from a warehouse, ask what one row means.

## The whole path (recap)

```screen
# Where the data goes, and how it's laid out
[left 66]
recap
- @r1 Runs the business | One row at a time
- @r2 Answers questions | A warehouse, loaded and counted
- @r3 In the middle | The numbers that you add up
- @r4 On the points | What describes them
- @r5 The grain | What one row stands for
[right]
image tracker 1:1 w=360
```

So here's the path. [r1] The registers write one row at a time. [r2] The big questions go to a warehouse, and somebody counts what was loaded. [r3] In the middle are the numbers that you'd add up. [r4] Around it is everything that describes them. [r5] And before you use a table, know what one row stands for, because you can't take it apart.

## One from the book (question)

Here's one from the chapter. Polar is drawing up a star of its own, for its sales. You get a list of what it records, and one of the choices belongs in the middle. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one would you add up?
[left 38]
table  | <It tells you about
- @k1 Quantity | <The sale
- @k2 Region | <The customer
- @k3 Category | <The product
- @k4 Quarter | <The date
[right]
answers
- @ok The quantity sold on each sales line
- @x1 The region where each customer is located ;; Goes with the customer
- @x2 The category each product is assigned to ;; Goes with the product
- @x3 The fiscal quarter of each sale's date ;; Goes with the date
```

Ask the same thing about each one. Would you ever add it up? [k1] [ok] The quantity sold, yes. It's a number, and it belongs to the sale. [k2] [x1] You'd never add up regions. A region describes a customer, so it goes in the customer table. [k3] [x2] A category describes a product. In a snowflake, it might get a table of its own, but it still wouldn't be in the middle. [k4] [x3] And a quarter describes a date. All three of those are good for picking the sales that you want. They're just not what you add up at the end.

## Where to go next (outro)

So if you'd add it up, it goes in the middle. If it describes something, it's a point of the star. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we'll look at those little numbers that tie one table to another, and at an invoice for $4,000 whose number points to nobody. [date] See you there.
