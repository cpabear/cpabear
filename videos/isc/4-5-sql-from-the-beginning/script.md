---
number: 4.5
title: SQL from the beginning: // your first queries
subtitle: Ask a database a question, one line at a time
bear: guest
voice: Rob
spoken: shine
links: SQL Queries: the chapter, with queries you can run, and practice questions
---

## What SQL is for (hook)

```screen
# SQL is __@ti1 how you ask a database__ a question
[left 38]
image search 1:1 w=460
[right]
big @q0 A query is a question in writing
list plain
- @q1 Which invoices are __@q1b still unpaid__?
- @q2 How much does __@q2b each customer__ owe?
- @q3 Did we pay anybody __@q3b twice__?
small SQL stands for Structured Query Language
--- @sheet
# You have probably __@ti2 done this with a mouse__
table In a spreadsheet | In SQL
- @s1 Open the right sheet | __@s1b* FROM__
- @s2 Hide the columns you don't need | __@s2b* SELECT__
- @s3 Filter the rows | __@s3b* WHERE__
- @s4 Sort them | __@s4b* ORDER BY__
- @s5 Build a pivot table | __@s5b* GROUP BY__
--- @why
# A query __@ti3 leaves a record__, and clicks don't
buckets h=200
- @m1 ![spreadsheet] Filtered by hand
  - No record of // __@m1b=yellow how it was done__
- @m2 ![form] Pulled by a query
  - Every test is // __@m2b* there to read__
  - It can be __@m2c run again__
```

[q0] SQL is [ti1] how you ask a database a question, and a query is that question, in writing. [q1] Which invoices are [q1b] still unpaid? [q2] How much does [q2b] each customer owe? [q3] Did we pay anybody [q3b] twice? If you've never seen a line of SQL, this is the place to start. [sheet] You've probably [ti2] done all of this in a spreadsheet, with a mouse. [s1] You open the right sheet. In SQL, that's [s1b] {FROM|from}. [s2] You hide the columns you don't need. That's [s2b] {SELECT|select}. [s3] You filter the rows, with [s3b] {WHERE|where}. [s4] You sort them, with [s4b] {ORDER BY|order by}. [s5] And you build a pivot table, with [s5b] {GROUP BY|group by}. [why] But a query [ti3] leaves a record, and that's why auditors like it. [m1] When somebody filters a sheet by hand, there's no record of [m1b] how it was done. [m2] In a query, every test is [m2b] there to read, and you can [m2c] run it again next month. [title] In this video, we'll look at [tables] what's in a database, write [first] a first query, [where] keep some of the rows, [both] use two tests at once, [totals] sort and add up, [groups] get a total for each group, and see [wrong] how a query goes wrong.

## What is in a database (tables)

```screen
# A database keeps its data __@ti1 in tables__
[left 38]
image customer-cards 1:1 w=460
[right]
big @t0 Bear Co.'s Customers table
list plain
- @t1 __@t1b* A row__ is one customer
- @t2 __@t2b* A column__ is one fact // about every customer
- @t3 __@t3b* A key__ is a number that // no other customer has
--- @cust
# __@ti2 Five customers__, so five rows
table tight __@pkh CustomerID__ | <CustomerName | <State
- @u1 101 | <Polar Inc. | <IL
- @u2 102 | <Grizzly Inc. | <NY
- @u3 103 | <Panda Industries | <CA
- 104 | <Kodiak Partners | <IL
- 105 | <Sun Bear Sporting | <TX
text @pk CustomerID is the __@pkb* primary key__
--- @inv
# An invoice has __@ti3 the number, not the name__
svg h=440
<text x="0" y="40" font-weight="500">Invoices</text>
<text x="880" y="40" font-weight="500">Customers</text>
<text class="ax" x="0" y="112">InvoiceID</text>
<text class="ax" x="560" y="112" text-anchor="end">CustomerID</text>
<text class="ax" x="880" y="112">CustomerID</text>
<text class="ax" x="1180" y="112">CustomerName</text>
<path class="gr" d="M0 134H560" />
<path class="gr" d="M880 134H1560" />
<path data-at="i4!" data-fx="fade" d="M586 283C720 283 720 191 854 191" fill="none" stroke="var(--line)" stroke-width="5" />
<path data-at="i4!" data-fx="fade" d="M586 375C720 375 720 375 854 375" fill="none" stroke="var(--line)" stroke-width="5" />
<path data-at="i3!" data-fx="fade" d="M586 191C720 191 720 283 854 283" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="204" hl="i1">5002</text>
<text x="560" y="204" text-anchor="end" ring="i2">102</text>
<text class="ax" x="0" y="296">5003</text>
<text class="ax" x="560" y="296" text-anchor="end">101</text>
<text class="ax" x="0" y="388">5004</text>
<text class="ax" x="560" y="388" text-anchor="end">103</text>
<text class="ax" x="880" y="204">101</text>
<text class="ax" x="1180" y="204">Polar Inc.</text>
<text class="ax" x="880" y="296">102</text>
<text class="ax" x="1180" y="296" hl="i3b*"><tspan data-at="i3b" data-fx="ink" data-hide="1">Grizzly Inc.</tspan></text>
<text class="ax" x="880" y="388">103</text>
<text class="ax" x="1180" y="388">Panda Industries</text>
text @fk In Invoices, CustomerID is __@fkb* a foreign key__
```

[t0] A database keeps its data [ti1] in tables, and a table looks a lot like a sheet in a spreadsheet. [t1] [t1b] A row is one thing. In this table, it's one customer. [t2] [t2b] A column is one fact about all of them, such as the state they're in. [t3] And [t3b] a key is a number that belongs to one customer, and to nobody else. [cust] Here's Bear Co.'s table, with three of its columns. There are [ti2] five customers, so there are five rows. [u1] Polar's in Illinois, [u2] Grizzly's in New York, [u3] and so on down the list. [pk] The [pkh] first column tells them apart, so it's called [pkb] the primary key. [inv] Why use a number when there's a name? Because two customers could have the same name. [i1] Take invoice {5002|fifty oh two}. It has [ti3] the number, and not the name. [i2] It says customer {102|one oh two}. [i3] Follow that number to the other table, and it's [i3b] Grizzly. [i4] The next two invoices work the same way. [fk] A column that points to another table is called [fkb] a foreign key.

## Your first query (first)

```screen
# __@ti1 Show me everything__ from Customers
[left 38]
image keyboard 1:1 w=440
[right]
code
- @a1 SELECT *
- @a2 FROM Customers
list plain
- @b1 __@b1b* SELECT__ says which columns
- @b2 __@b2b* The star__ means all of them
- @b3 __@b3b* FROM__ says which table
--- @cols
# Name __@ti2 only the columns you need__
[left 50]
code The query
- @d1 SELECT CustomerName, State
- @d2 FROM Customers
[right]
table tight CustomerName | <State
- @e1 Polar Inc. | <IL
- Grizzly Inc. | <NY
- Panda Industries | <CA
- Kodiak Partners | <IL
- Sun Bear Sporting | <TX
text @e2 __@e2b Still five rows__
--- @safe
# A SELECT query __@ti3 only reads__
[left 38]
image copy-shop 1:1 w=460
[right]
list
- (v@f1) @f1 The result is __@f1b* a copy__ // for you to look at
- (v@f2) @f2 The table stays __@f2b as it was__
- (x@f3) @f3 Other commands, such as DELETE, // __@f3b=yellow do change the table__
- (v@f4) @f4 Auditors usually get __@f4b* only SELECT__
```

Here's the shortest useful query. [ti1] Show me everything from Customers. [a1] [b1] [b1b] {SELECT|Select} says which columns you want. [b2] [b2b] The star means all of them. [a2] [b3] And [b3b] {FROM|from} says which table. Run it, and you get the whole table back. [cols] Most of the time, you don't want all of it. So [ti2] name only the columns you need, [d1] with a comma between them. [d2] The table's the same. [e1] Now you get two columns, the name and the state. [e2] But look at the rows. There are [e2b] still five. Choosing columns never takes a customer off the list. [safe] And nothing happened to the table. A {SELECT|select} query [ti3] only reads. [f1] What you get is [f1b] a copy to look at, [f2] and the table stays [f2b] just as it was. [f3] Other commands, such as delete, [f3b] do change the table. [f4] So an auditor is usually given [f4b] the right to select, and nothing more.

## Keep some of the rows (where)

```screen
# __@ti1 WHERE is a test__ for each row
[left 50]
code The query
- @g1 SELECT CustomerName, State
- @g2 FROM Customers
- @g3 (hl@g3b) WHERE State = 'IL'
[right]
big @h0 Read it as a sentence
list plain
- @h1 Show the name and the state
- @h2 from Customers
- @h3 where __@h3b* the state is IL__
--- @run
# It takes the rows __@ti2 one at a time__
svg h=520
<text class="ax" x="0" y="40">CustomerID</text>
<text class="ax" x="300" y="40">CustomerName</text>
<text class="ax" x="760" y="40">State</text>
<text class="ax" data-at="ask" data-fx="fade" x="1010" y="40">Is it IL?</text>
<path class="gr" d="M0 62H900" />
<text class="ax" x="0" y="130">101</text>
<text class="ax" x="300" y="130"><tspan data-at="c1" data-fx="ink" data-hide="1">Polar Inc.</tspan></text>
<text class="ax" x="760" y="130"><tspan data-at="c1" data-fx="ink" data-hide="1">IL</tspan></text>
<text data-at="c1!" data-fx="fade" x="1010" y="130" hl="c1+0.4*">Yes, keep it</text>
<text class="ax" x="0" y="214">102</text>
<text class="ax" x="300" y="214">Grizzly Inc.</text>
<text class="ax" x="760" y="214">NY</text>
<text class="ax" data-at="c2!" data-fx="fade" x="1010" y="214">No</text>
<text class="ax" x="0" y="298">103</text>
<text class="ax" x="300" y="298">Panda Industries</text>
<text class="ax" x="760" y="298">CA</text>
<text class="ax" data-at="c3!" data-fx="fade" x="1010" y="298">No</text>
<text class="ax" x="0" y="382">104</text>
<text class="ax" x="300" y="382"><tspan data-at="c4" data-fx="ink" data-hide="1">Kodiak Partners</tspan></text>
<text class="ax" x="760" y="382"><tspan data-at="c4" data-fx="ink" data-hide="1">IL</tspan></text>
<text data-at="c4!" data-fx="fade" x="1010" y="382" hl="c4+0.4*">Yes, keep it</text>
<text class="ax" x="0" y="466">105</text>
<text class="ax" x="300" y="466">Sun Bear Sporting</text>
<text class="ax" x="760" y="466">TX</text>
<text class="ax" data-at="c5!" data-fx="fade" x="1010" y="466">No</text>
--- @quo
# What goes __@ti3 in single quotes__
table What it is | <In the query | <Quotes?
- @k1 Text | <State = 'IL' | <__@k1b* Yes__
- @k2 A date | <InvoiceDate >= '2026-12-01' | <__@k2b* Yes__
- @k3 A number | <Amount > 10000 | <__@k3b=yellow* No__
- @k4 A column's name | <State | <__@k4b=yellow* No__
```

Now let's keep only the customers in Illinois. [g1] [g2] The first two lines are the same. [g3] The new one is [g3b] {WHERE|where}, and [ti1] it's a test for each row. [h0] Read the whole query as a sentence. [h1] Show the name and the state, [h2] from Customers, [h3] where [h3b] the state is {IL|I L}. [run] The database goes down the table, [ti2] one row at a time, [ask] and asks the same thing. Is it {IL|I L}? [c1] Polar, yes, so keep it. [c2] Grizzly, no. [c3] Panda, no. [c4] Kodiak, yes. [c5] Sun Bear, no. Two rows pass, so two rows come back. [quo] Did you see the little marks around {IL|I L}? [k1] Text goes [ti3] in single quotes. [k1b] [k2] So does [k2b] a date, with the year first, then the month, then the day. [k3] A number [k3b] doesn't, and it has no comma and no dollar sign. [k4] And the name of a column [k4b] doesn't, either. That's how the database tells a column from a piece of text.

## Two tests at once (both)

```screen
# With AND, a row has to __@ti1 pass both tests__
[left 50]
code The query
- @l1 SELECT InvoiceID, Amount
- @l2 FROM Invoices
- @l3 WHERE Status = 'Open'
- @l4 > AND Amount > 10000
[right]
table tight Invoice | <Status | Amount
- @n1 5001 | <__@n1b=yellow Paid__ | 12,000
- (hl@n2) @n2 5002 | <Open | 45,000
- (hl@n3) @n3 5003 | <Open | 18,000
- @n4 5004 | <__@n4b=yellow Disputed__ | 9,500
- (hl@n5) @n5 5005 | <Open | 30,000
- @n6 5006 | <Open | __@n6b=yellow* 7,000__
- @n7 5007 | <Open | __@n6b+0.3=yellow* 4,000__
- @n7 5008 | <Open | __@n6b+0.6=yellow* 6,000__
--- @hid
# The list doesn't show __@ti2 how it was made__
[left 46]
table tight The result | Amount
- @o1 5002 | 45,000
- @o1 5003 | 18,000
- @o1 5005 | 30,000
[right]
list plain
- @o2 Status was tested, // and __@o2b=yellow it isn't shown__
- @o3 Ask for __@o3b* the query__, // not only for the list
--- @edge
# An invoice for __@ti3 exactly $10,000__
[left 38]
image scale 1:1 w=460
[right]
table The test | <It means | <$10,000?
- @v1 Amount > 10000 | <More than | <__@v1b=yellow* Left out__
- @v2 Amount >= 10000 | <At least | <__@v2b* Kept__
```

Now go to the invoices. We want the big ones that are still open. [l1] [l2] So we read the Invoices table, [l3] and test the status, [l4] and then the amount, for more than $10,000. With {AND|and}, a row has to [ti1] pass both tests. [n1] {5001|Fifty oh one} is large enough, but it's [n1b] paid. [n2] {5002|Fifty oh two} passes. [n3] So does the next. [n4] This one's [n4b] disputed. [n5] {5005|Fifty oh five} passes. [n6] And the last three are open, [n7] but [n6b] too small. [hid] So three invoices come back. [o1] Here they are. [o2] The status helped to pick these three, [o2b] and it isn't shown. So from the list alone, you can't see [ti2] how it was made. [o3] That's why a reviewer asks for [o3b] the query, and not only for the list. [edge] One more thing to watch. What about an invoice for [ti3] exactly $10,000? [v1] This sign means more than, so that invoice [v1b] is left out. [v2] Add an equals sign, and it means at least. Now [v2b] it's kept. One small sign can change what's on the list.

## Sort, count, and add up (totals)

```screen
# ORDER BY __@ti1 sorts the result__
[left 50]
code The query
- @w1 SELECT InvoiceID, Amount
- @w2 FROM Invoices
- @w3 WHERE Status = 'Open'
- @w4 (hl@w4b) ORDER BY Amount DESC
[right]
table tight Invoice | Amount
- @x1 5002 | ((@x1b 45,000))
- @x2 5005 | 30,000
- 5003 | 18,000
- 5006 | 7,000
- 5008 | 6,000
- @x3 5007 | ((@x3b=black 4,000))
--- @sum
# A query can turn __@ti2 many rows into one__
[left 38]
image tent-count 1:1 w=440
[right]
code
- @y1 SELECT COUNT(*) AS InvoiceCount,
- @y2 > SUM(Amount) AS Total
- @y3 FROM Invoices
- @y4 (hl@y4b) WHERE Status = 'Open'
list plain
- @z1 __@z1b* COUNT(*)__ counts the rows
- @z2 __@z2b* SUM__ adds up a column
- @z3 __@z3b* AS__ names a column
--- @take
# Take out one line, and __@ti3 the answer changes__
[left 38]
image receipts 1:1 w=460
[right]
table The query | Invoices | Total
- @j1 With WHERE | 6 | ((@j1b $110,000))
- @j2 Without it | 8 | ((@j2b=black $131,500))
text @j3 Two questions, and __@j3b* two right answers__
```

A table has no order of its own. If you want one, ask for it. [w1] [w2] [w3] Here are the open invoices, [w4] and the last line is [w4b] {ORDER BY|order by}. It [ti1] sorts the result. {DESC|desk} is short for descending, [x1] so the largest comes first, at [x1b] $45,000, [x2] and it goes down from there [x3] to [x3b] $4,000. Leave that word out, and the smallest comes first. [sum] A query can also turn [ti2] many rows into one. [y1] [z1] [z1b] Count, with a star, counts the rows. [y2] [z2] [z2b] Sum adds up a column. [z3] And [z3b] {AS|as} gives a column of the result a name. [y3] [y4] {WHERE|Where} still does its work first. So we count and add up [y4b] the open invoices, and nothing else. [take] [j1] There are six of them, for [j1b] $110,000. Now [ti3] take out the line with {WHERE|where}. [j2] The same query covers the whole table: eight invoices, for [j2b] $131,500. [j3] Those are two different questions, [j3b] and both answers are right.

## A total for each group (groups)

```screen
# GROUP BY makes __@ti1 a pile for each status__
[left 50]
code The query
- @a1 SELECT Status,
- @a2 > COUNT(*) AS InvoiceCount,
- @a2 > SUM(Amount) AS Total
- @a3 FROM Invoices
- @a4 (hl@a4b) GROUP BY Status
[right]
image sorter 1:1 w=440
--- @pile
# Eight invoices, __@ti2 three piles__, __@ti2b three rows__
svg h=590
<text class="ax" x="0" y="38">Invoices</text>
<text class="ax" x="880" y="38">Status</text>
<text class="ax" x="1210" y="38" text-anchor="end">Count</text>
<text class="ax" x="1520" y="38" text-anchor="end">Total</text>
<path data-at="p2!" data-fx="fade" d="M330 91C590 91 590 477 850 477" fill="none" stroke="var(--line)" stroke-width="6" />
<text x="0" y="104">5001</text>
<text class="ax" x="130" y="104">Paid</text>
<path data-at="p1!" data-fx="fade" d="M330 157C590 157 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="170">5002</text>
<text class="ax" x="130" y="170">Open</text>
<path data-at="p1!" data-fx="fade" d="M330 223C590 223 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="236">5003</text>
<text class="ax" x="130" y="236">Open</text>
<path data-at="p3!" data-fx="fade" d="M330 289C590 289 590 97 850 97" fill="none" stroke="var(--line)" stroke-width="6" />
<text x="0" y="302">5004</text>
<text class="ax" x="130" y="302">Disputed</text>
<path data-at="p1!" data-fx="fade" d="M330 355C590 355 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="368">5005</text>
<text class="ax" x="130" y="368">Open</text>
<path data-at="p1!" data-fx="fade" d="M330 421C590 421 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="434">5006</text>
<text class="ax" x="130" y="434">Open</text>
<path data-at="p1!" data-fx="fade" d="M330 487C590 487 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="500">5007</text>
<text class="ax" x="130" y="500">Open</text>
<path data-at="p1!" data-fx="fade" d="M330 553C590 553 590 287 850 287" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="566">5008</text>
<text class="ax" x="130" y="566">Open</text>
<text data-at="p3!" data-fx="fade" x="880" y="110">Disputed</text>
<text data-at="p3!" data-fx="fade" x="1210" y="110" text-anchor="end">1</text>
<text data-at="p3b!" data-fx="fade" x="1520" y="110" text-anchor="end">$9,500</text>
<text data-at="p1!" data-fx="fade" x="880" y="300">Open</text>
<text data-at="p1!" data-fx="fade" x="1210" y="300" text-anchor="end">6</text>
<text data-at="p1b!" data-fx="fade" x="1520" y="300" text-anchor="end">$110,000</text>
<text data-at="p2!" data-fx="fade" x="880" y="490">Paid</text>
<text data-at="p2!" data-fx="fade" x="1210" y="490" text-anchor="end">1</text>
<text data-at="p2b!" data-fx="fade" x="1520" y="490" text-anchor="end">$12,000</text>
--- @tie
# The piles should __@ti3 add up to the whole__
bridge h=400 $
- @s1 (start) Open | ((@s1b 110,000))
- @s2 gray Paid | ((@s2b +12,000))
- @s3 gray Disputed | ((@s3b +9,500))
- @s4 (total) Whole table | ((@s4b 131,500))
text @s5 They agree, so __@s5b* no invoice was lost__
--- @none
# A group with no rows __@ti4=yellow does not show__
[left 46]
table tight The result | InvoiceCount
- @o1 Disputed | 1
- @o1 Open | 6
- @o1 Paid | 1
[right]
big @o1b Suppose Status can also be Canceled
list
- (x@o2) @o2 No invoice is canceled, // so there is __@o2b=yellow* no pile__
- (x@o3) @o3 There is no row for it, // __@o3b not even a zero__
```

What if you want that total for each status: open, paid, and disputed? You don't need three queries. [a1] Ask for the status, [a2] the count, and the sum, [a3] from the same table, [a4] and add [a4b] {GROUP BY|group by}. It makes [ti1] a pile for each status, the way you'd sort the mail. [pile] Here are our eight invoices. [p1] Six are open, so they go in one pile, [p1b] for $110,000. [p2] One's been paid, [p2b] for $12,000. [p3] And one's disputed, [p3b] for $9,500. So there are [ti2] three piles, and the result has [ti2b] three rows, one for each. The separate invoices aren't in it anymore. [tie] Now do what a reviewer does. The piles should [ti3] add up to the whole. [s1] Start with the open ones, [s1b] $110,000. [s2] Add the one that's been paid, [s2b] $12,000, [s3] and the disputed one, [s3b] $9,500. [s4] That comes to [s4b] $131,500, the same as the whole table. [s5] So [s5b] no invoice was lost on the way. [none] But watch what a group can't tell you. [o1] Here's the result again. [o1b] Say an invoice can also be canceled, [o2] and none of them are. Then there's [o2b] no pile to count. [o3] You won't see a row for it, [o3b] not even a zero. [ti4] So a list of groups never shows you what's missing.

## How a query goes wrong (wrong)

```screen
# Some mistakes __@ti1 stop the query__
[left 50]
code The query
- @a1 SELECT CustomerName, State
- @a1 FROM Customers
- @a2 (hl@a2b) WHERE State = IL
[right]
big @a3 The quotes are missing
text @a4 Error: __@a4b=yellow no such column: IL__
text @a5 No result, so __@a5b* nobody can use it__
--- @quiet
# And some __@ti2=yellow give no error at all__
[left 38]
image empty-page 1:1 w=460
[right]
code
- @b1 SELECT CustomerName, State
- @b1 FROM Customers
- @b2 (hl@b2b) WHERE State = 'il'
list plain
- @b3 The table has capitals
- @b4 The result: __@b4b=yellow no rows__
- @b5 Bear Co. has __@b5b* two customers in Illinois__
--- @who
# Who checks __@ti3 what__?
buckets h=200
- @d1 ![database] The database
  - Do the names exist?
  - Are the lines __@d1b* in order__?
- @d2 ![magnifier] You, the reviewer
  - Is it the __@d2b* right question__?
  - Is anything __@d2c* left out__?
--- @three
# Unpaid invoices at year-end: __@ti4 three mistakes__
table The mistake | <Does the database notice?
- @e1 The table's name is misspelled | <__@e1b* Yes__, with an error
- @e2 The date test has the wrong year | <__@e2b=yellow* No__
- @e3 It leaves out the disputed invoices | <__@e3b=yellow* No__
```

Queries go wrong in two ways. [ti1] Some mistakes stop the query. [a1] Here's the one for Illinois again, [a2] but [a2b] [a3] the quotes are missing. [a4] So the database looks for a column called {IL|I L}, and it says there's [a4b] no such column. That's annoying, [a5] but it's safe. There's no result, so [a5b] nobody can use it. [quiet] The other kind [ti2] gives no error at all. [b1] [b2] Here are the quotes, [b2b] but the letters are small. [b3] The table has capitals, and in many databases, those aren't the same. [b4] So the query runs, and you get [b4b] no rows. Somebody in a hurry would say that we have no customers in Illinois. [b5] We have [b5b] two. [who] So who checks [ti3] what? [d1] The database checks that the names exist, and that the lines are [d1b] in the right order. [d2] It can't know if you asked [d2b] the right question, or if [d2c] something's been left out. That's your job, and that's what the exam tests. [three] Say you want the invoices that are unpaid at year-end. Here are [ti4] three mistakes. [e1] A misspelled table? [e1b] The database stops. [e2] The wrong year in the date test? [e2b] It says nothing. [e3] Disputed invoices left out, when they're unpaid, too? [e3b] Nothing again. Those two lists look just as good as the right one.

## Everything on one screen (recap)

```screen
# SQL, one line at a time
recap
- @r1 :table: Tables | @r1b Rows are things, __@z1* columns are facts__
- @r2 :columns-3: SELECT, FROM | @r2b Which columns, which table, and it __@z2* only reads__
- @r3 :funnel: WHERE | @r3b __@z3* Tests each row__, with text and dates in quotes
- @r4 :arrow-down-wide-narrow: ORDER BY | @r4b __@z4* Sorts__, and DESC puts the largest first
- @r5 :layers: GROUP BY | @r5b One row a group, and they __@z5* add up to the whole__
- @r6 :triangle-alert: No error | @r6b It ran, and it may still be __@z6=yellow* the wrong question__
```

Here it is on one screen. [r1] In a table, [r1b] rows are things, and [z1] columns are facts about them. [r2] {SELECT|Select} and {FROM|from} [r2b] pick the columns and the table, and the query [z2] only reads. [r3] {WHERE|Where} [r3b] [z3] tests each row, with text and dates in single quotes. [r4] {ORDER BY|Order by} [r4b] [z4] sorts the result. [r5] {GROUP BY|Group by} [r5b] gives you one row for each group, and the groups should [z5] add up to the whole. [r6] And when there's no error, [r6b] all you know is that it ran. It may still be [z6] the wrong question.

## Where to go next (outro)

So read every query as a question, and then ask if it's the right one. [links] The full chapter is free on cpabear.com, and you can run these queries right on the page, change them, and see what comes back. There are practice questions, too. [next] Next, we'll take a longer query and read it in the order it runs. You'll see why the first line is nearly the last one to run. [date] See you there.
