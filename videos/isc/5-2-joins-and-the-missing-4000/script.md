---
number: 5.2
title: Joins and the missing $4,000
subtitle: What a query leaves out, and how you find it
bear: fishing
spoken: shine
links: SQL Joins and Query Review: the chapter, with queries you can run, and practice questions
---

## A list that looks right (hook)

```screen
# The list __@ti1 looks right__
[left 54]
table tight Invoice | <Customer | Amount
- @res 5002 | <Grizzly Inc. | $45,000
- @res+0.2 5003 | <Polar Inc. | 18,000
- @res+0.4 5005 | <Grizzly Inc. | 30,000
- @res+0.6 5006 | <Kodiak Partners | 7,000
- @res+0.8 5008 | <Panda Industries | 6,000
- (total) @tot! The list | | ((@tot2 $106,000))
[right]
text @ask! __@ask Open invoices__, // __@ask2 with names__
list
- (v@noerr) @noerr There is no error
- (v@name) @name Every __@name2 name is right__
- (v@amt) @amt Every __@amt2 amount is right__
--- @gap
# But one invoice __@ti2=yellow has dropped out__
[left 38]
image lost-records 1:1 w=480
[right]
table Open invoices | Total
- @gap In the invoice table | ((@gap2 $110,000))
- On the list | (106,000)
- (total) @four! Dropped out | ((@four2 $4,000))
text @noth! And __@noth2=yellow* nothing on the list__ tells you
```

Bear Co. wants a list of its [ask] open invoices, with [ask2] each customer's name. Those are in two tables, so an analyst joins them in a query, [res] and this comes back. [noerr] There's no error. [name] Every [name2] name is right, [amt] and so is [amt2] every amount. [tot] The list [ti1] adds up to [tot2] $106,000. [gap] But go to the invoice table, add up what's open, and you get [gap2] $110,000. [four] So [four2] $4,000 [ti2] has dropped out, [noth] and [noth2] nothing on the list tells you that. [title] In this video, you'll see [match] where it went, [left] how to get it back, and [check] the check that catches this every time.

## Two tables, one number (tables)

```screen
# Both tables have __@ti1 the customer's number__
svg h=530
<text data-at="inv" data-fx="fade" x="0" y="36" font-weight="500">Invoices, open</text>
<text class="ax" data-at="inv" data-fx="fade" x="0" y="98">InvoiceID</text>
<text class="ax" data-at="inv" data-fx="fade" x="230" y="98" hl="key*">CustomerID</text>
<text class="ax" data-at="inv" data-fx="fade" x="600" y="98" text-anchor="end">Amount</text>
<path class="gr" d="M0 120H600" />
<text data-at="inv+0.0" data-fx="fade" x="0" y="176">5003</text>
<text data-at="inv+0.0" data-fx="fade" x="230" y="176">101</text>
<text data-at="inv+0.0" data-fx="fade" x="600" y="176" text-anchor="end">$18,000</text>
<text data-at="inv+0.1" data-fx="fade" x="0" y="242">5002</text>
<text data-at="inv+0.1" data-fx="fade" x="230" y="242">102</text>
<text data-at="inv+0.1" data-fx="fade" x="600" y="242" text-anchor="end">45,000</text>
<text data-at="inv+0.2" data-fx="fade" x="0" y="308">5005</text>
<text data-at="inv+0.2" data-fx="fade" x="230" y="308">102</text>
<text data-at="inv+0.2" data-fx="fade" x="600" y="308" text-anchor="end">30,000</text>
<text data-at="inv+0.3" data-fx="fade" x="0" y="374">5008</text>
<text data-at="inv+0.3" data-fx="fade" x="230" y="374">103</text>
<text data-at="inv+0.3" data-fx="fade" x="600" y="374" text-anchor="end">6,000</text>
<text data-at="inv+0.4" data-fx="fade" x="0" y="440">5006</text>
<text data-at="inv+0.4" data-fx="fade" x="230" y="440">104</text>
<text data-at="inv+0.4" data-fx="fade" x="600" y="440" text-anchor="end">7,000</text>
<text data-at="inv+0.5" data-fx="fade" x="0" y="506">5007</text>
<text data-at="inv+0.5" data-fx="fade" x="230" y="506">199</text>
<text data-at="inv+0.5" data-fx="fade" x="600" y="506" text-anchor="end">4,000</text>
<text data-at="cus" data-fx="fade" x="960" y="36" font-weight="500">Customers</text>
<text class="ax" data-at="cus" data-fx="fade" x="960" y="98" hl="key*">CustomerID</text>
<text class="ax" data-at="cus" data-fx="fade" x="1210" y="98">CustomerName</text>
<path class="gr" d="M960 120H1560" />
<text data-at="cus+0.0" data-fx="fade" x="960" y="176">101</text>
<text data-at="cus+0.0" data-fx="fade" x="1210" y="176">Polar Inc.</text>
<text data-at="cus+0.1" data-fx="fade" x="960" y="242">102</text>
<text data-at="cus+0.1" data-fx="fade" x="1210" y="242">Grizzly Inc.</text>
<text data-at="cus+0.2" data-fx="fade" x="960" y="308">103</text>
<text data-at="cus+0.2" data-fx="fade" x="1210" y="308">Panda Industries</text>
<text data-at="cus+0.3" data-fx="fade" x="960" y="374">104</text>
<text data-at="cus+0.3" data-fx="fade" x="1210" y="374">Kodiak Partners</text>
<text data-at="cus+0.4" data-fx="fade" x="960" y="440">105</text>
<text data-at="cus+0.4" data-fx="fade" x="1210" y="440">Sun Bear Sporting</text>
--- @query
# The query __@ti2 matches the two__ on that number
[left 56]
code The query
- @q1 SELECT i.InvoiceID, c.CustomerName,
- @q1 > i.Amount
- @q2 FROM Invoices AS i
- @q3 INNER JOIN Customers AS c
- @q4 > ON i.CustomerID = c.CustomerID
- @q5 WHERE i.Status = 'Open'
[right]
list plain
- @q2 For short, __@q2b Invoices is i__
- @q3 And __@q3b Customers is c__
- @q4 ON says __@q4b what has to match__
- @q5 Only __@q5b the open ones__
- @q1 Three __@q1b columns to show__
--- @inn
# __@ti3 Inner__ means a match in both tables
[left 38]
image puzzle-fit 1:1 w=460
[right]
code
- @inn INNER JOIN Customers AS c
list
- (v@yes) @yes It finds a match: __@yes2* you get a row__
- (x@no) @no It finds no match: __@no2=yellow* no row__, // and __@no3=yellow* no warning__
```

Why does the query need two tables? [inv] The invoice table knows how much, and it knows who, but only as a number. [cus] The customer table knows which name goes with that number. So [ti1] the customer's number [key] is in both, and that's what ties them together. [query] Here's the query. [q2] It starts with the invoices, and calls that table [q2b] i for short. [q3] It joins the customers, and calls that one [q3b] c. [q4] The next line says [q4b] when two rows belong together. That's when the customer's number [ti2] is the same in both. [q5] It keeps [q5b] the open invoices, [q1] and it shows [q1b] the number, the name, and the amount. [inn] Now look at the word [ti3] inner. [yes] An inner join gives you a row only [yes2] when it finds a match in both tables. [no] And when it [no2] doesn't find one, it [no3] doesn't say so.

## Row by row (match)

```screen
# Take the invoices __@ti1 one at a time__
svg h=530
<text x="0" y="36" font-weight="500">Invoices, open</text>
<text class="ax" x="0" y="98">InvoiceID</text>
<text class="ax" x="230" y="98">CustomerID</text>
<text class="ax" x="600" y="98" text-anchor="end">Amount</text>
<path class="gr" d="M0 120H600" />
<text x="0" y="176">5003</text>
<text x="230" y="176">101</text>
<text x="600" y="176" text-anchor="end">$18,000</text>
<text x="0" y="242">5002</text>
<text x="230" y="242">102</text>
<text x="600" y="242" text-anchor="end">45,000</text>
<text x="0" y="308">5005</text>
<text x="230" y="308">102</text>
<text x="600" y="308" text-anchor="end">30,000</text>
<text x="0" y="374">5008</text>
<text x="230" y="374">103</text>
<text x="600" y="374" text-anchor="end">6,000</text>
<text x="0" y="440">5006</text>
<text x="230" y="440">104</text>
<text x="600" y="440" text-anchor="end">7,000</text>
<text x="0" y="506">5007</text>
<text x="230" y="506">199</text>
<text x="600" y="506" text-anchor="end">4,000</text>
<text x="960" y="36" font-weight="500">Customers</text>
<text class="ax" x="960" y="98">CustomerID</text>
<text class="ax" x="1210" y="98">CustomerName</text>
<path class="gr" d="M960 120H1560" />
<text x="960" y="176">101</text>
<text x="1210" y="176" hl="n1">Polar Inc.</text>
<text x="960" y="242">102</text>
<text x="1210" y="242" hl="n2">Grizzly Inc.</text>
<text x="960" y="308">103</text>
<text x="1210" y="308" hl="n4">Panda Industries</text>
<text x="960" y="374">104</text>
<text x="1210" y="374" hl="n5">Kodiak Partners</text>
<text x="960" y="440">105</text>
<text x="1210" y="440">Sun Bear Sporting</text>
<path data-at="m1!" data-fx="fade" d="M624 164C780 164 780 164 936 164" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="m2!" data-fx="fade" d="M624 230C780 230 780 230 936 230" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="m3!" data-fx="fade" d="M624 296C780 296 780 230 936 230" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="m4!" data-fx="fade" d="M624 362C780 362 780 296 936 296" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="m5!" data-fx="fade" d="M624 428C780 428 780 362 936 362" fill="none" stroke="var(--green)" stroke-width="6" />
--- @last
# The last one has __@ti2=yellow no match__
[left 38]
image missing-names-in-list 1:1 w=480
[right]
text @last Invoice 5007 is for __@last2 $4,000__, // and it says __@last3 customer 199__
table tight CustomerID | <CustomerName
- @can 101 | <Polar Inc.
- @can+0.2 102 | <Grizzly Inc.
- @can+0.4 103 | <Panda Industries
- @can+0.6 104 | <Kodiak Partners
- @can+0.8 105 | <Sun Bear Sporting
text @none! No customer 199, so __@none2=yellow* no row on the list__
--- @sun
# Sun Bear Sporting is left out, __@ti3 too__
[left 50]
table tight Customer | Open invoices
- @sun Polar Inc. | 1
- @sun Grizzly Inc. | 2
- @sun Panda Industries | 1
- @sun Kodiak Partners | 1
- @sun (hl@zero) Sun Bear Sporting | 0
[right]
list
- (v@fine) @fine We asked for __@fine2 invoices__
- (x@any) @any It __@any2 doesn't have any__
```

Let's do what the database does. [ti1] Here are the six open invoices, in order of customer. [m1] The first one belongs to customer {101|one oh one}, and that's [n1] Polar. It's a match, so it goes on the list. [m2] The next one is customer {102|one oh two}, [n2] Grizzly. [m3] And so is the one after that. Two invoices can share a customer. [m4] This one goes to [n4] Panda, [m5] and this one to [n5] Kodiak. [last] Now look at the last invoice. It's for [last2] $4,000, and it belongs to [last3] customer {199|one ninety-nine}. [can] Can you find that customer? [pause 1.5] There isn't one. So it has [ti2] no match, [none] and an inner join [none2] leaves it out. [sun] Sun Bear Sporting gets left out [ti3] as well, because it has [zero] no open invoice. That one's fine. [fine] We asked for [fine2] invoices, [any] and Sun Bear [any2] doesn't have any.

## The check (check)

```screen
# Add up what went in, __@ti1 and what came out__
bridge h=430 $
- @b1 (start) Open in Invoices | ((@b1b 110,000))
- @b2 Invoice 5007 | ((@b2b -4,000))
- @b3 (total) On the list | ((@b3b 106,000))
text @ctl! A total you add up only to compare: __@ctl2* a control total__
--- @cnt
# You can't see __@ti2=yellow a row that isn't there__
[left 38]
image tent-count 1:1 w=460
[right]
table Compare both | In Invoices | On the list
- @cnt Number of rows | ((@six 6)) | ((@five=black 5))
- @cnt+0.3 Total | $110,000 | $106,000
list
- (v@min) @min It takes __@min2 a minute__
- (x@rd) @rd Reading the list __@rd2=yellow* won't help__
--- @want
# The one it dropped is __@ti3 the one to look at__
[left 38]
image search 1:1 w=460
[right]
list
- (v@w1) @w1 Somebody owes Bear Co. __@w1b $4,000__
- (x@w2) @w2 It has __@w2b=yellow* no record__ of who that is
list plain
- @w3 __@w3b A typing mistake__?
- @w4 __@w4b* A sale that never happened__?
```

So how would you catch this? [b1] Go back to the source, and add up the open invoices there. That's [b1b] $110,000. [b2] The join [b2b] lost this one, [b3] and [b3b] $106,000 made it [ti1] onto the list. [ctl] A total that you add up only to compare it is called [ctl2] a control total. [cnt] Do the same with the number of rows. [six] Six went in, and [five] five came out. [min] It takes [min2] a minute, and you do need it, because [rd] reading the list [rd2] won't help. You can't see [ti2] a row that isn't there. [want] And look at which invoice we lost. It's [ti3] the one that you'd most want to see. [w1] Bear says that somebody owes it [w1b] $4,000, [w2] and it has [w2b] no record of who that is. [w3] It could be [w3b] a typing mistake, [w4] or it could be [w4b] a sale that never happened. You can't tell from here. But you'd certainly ask.

## Change one word (left)

```screen
# A left join __@ti1 keeps every row__ of the first table
[left 46]
code
- @lj0 SELECT i.InvoiceID, c.CustomerName,
- @lj0 > i.Amount
- @lj0 FROM Invoices AS i
- @lj (hl@lj2) LEFT JOIN Customers AS c
- @lj0 > ON i.CustomerID = c.CustomerID
- @lj0 WHERE i.Status = 'Open'
[right]
table tight Invoice | <Customer | Amount
- @six 5002 | <Grizzly Inc. | $45,000
- @six+0.1 5003 | <Polar Inc. | 18,000
- @six+0.2 5005 | <Grizzly Inc. | 30,000
- @six+0.3 5006 | <Kodiak Partners | 7,000
- @nul (hl@nul) 5007 | <__@nul2=yellow* NULL__ | 4,000
- @six+0.4 5008 | <Panda Industries | 6,000
- (total) @all! Total | | ((@all2 $110,000))
--- @two
# Ask for __@ti2 only the rows with no match__
[left 50]
code
- @two SELECT i.InvoiceID, i.CustomerID,
- @two > i.Amount
- @two FROM Invoices AS i
- @two LEFT JOIN Customers AS c
- @two > ON i.CustomerID = c.CustomerID
- @is (hl@is2) WHERE c.CustomerID IS NULL
[right]
image odd-socks 1:1 w=330
table tight Invoice | <Customer | Amount
- @one 5007 | <199 | ((@one2 $4,000))
--- @use
# It finds what is __@ti3 in one table and not in the other__
buckets h=230
- @u1 ![hardware-shop] Payments
  - @u1 The vendor is __@u1b not on // the approved list__
- @u2 ![ghost-employee-payroll] Paychecks
  - @u2 The person is __@u2b not in // the employee file__
- @u3 ![shipping-log] Shipments
  - @u3 __@u3b Nobody ever // billed them__
```

Now let's get it back. [lj0] We change one word, [lj] and inner becomes [lj2] left. A left join [ti1] keeps every row of the first table, even when it doesn't find a match. [six] So all of the invoices come back. [nul] And where there was no customer to find, the name says [nul2] {NULL|null}. That's how a database says that nothing is there. [all] The total is [all2] $110,000, just like the source. [two] We can go one step further, [is] and ask for [ti2] only the rows where the customer [is2] is null. [one] One row comes back, and it's [one2] our invoice. You'll use this query over and over in an audit, [use] because it finds whatever is [ti3] in one table and not in the other. [u1] Payments to a vendor that [u1b] isn't on the approved list. [u2] Paychecks for somebody who [u2b] isn't in the employee file. [u3] Or shipments that [u3b] nobody ever billed.

## Which table is first (side)

```screen
# __@ti1 Which table__ comes first?
table  | <Invoices first | <Customers first
- @a1 Keeps every | <@a1 __@a1b* Invoice__ | <@a2 __@a2b* Customer__
- @b1 Finds | <@b1 __@b1b The invoice with no customer__ | <@b2 __@b2b The customer with no invoice__
- @c1 Loses | <@c1 __@c1b=yellow Sun Bear Sporting__ | <@c2 __@c2b=yellow* Our $4,000 invoice__
--- @all
# Eight invoices, __@ti2 eight rows__
[left 62]
table tight Customers first | <Invoice | Amount
- @rows Polar Inc. | <5001 | $12,000
- @rows+0.2 Polar Inc. | <5003 | 18,000
- @rows+0.4 Grizzly Inc. | <5002 | 45,000
- @rows+0.6 Grizzly Inc. | <5005 | 30,000
- @rows+0.8 Panda Industries | <5004 | 9,500
- @rows+1 Panda Industries | <5008 | 6,000
- @rows+1.2 Kodiak Partners | <5006 | 7,000
- @rows+1.4 Sun Bear Sporting | <NULL | NULL
- (total) @tot! Total | | ((@tot2 $127,500))
[right]
big @eight Every invoice, // __@eight2* paid or not__
text @cnt! The count __@cnt2 looks perfect__
--- @ctl
# One of the eight rows __@ti3=yellow has nothing in it__
table Compare both | In Invoices | In the result | <Do they agree?
- @ctl Number of rows | 8 | 8 | <Yes
- @ctl Total | ((@ctl2 $131,500)) | $127,500 | <__@ctl3=yellow* No__
list
- (x@what) @what Invoice 5007, for $4,000, was lost
- (v@sun) @sun __@sun2 Sun Bear Sporting__'s empty row __@hide=yellow* hides it__
text @both! Check __@both2* the count and the total__
```

But be careful about [ti1] which table comes first. Put the invoices first, [a1] and you keep [a1b] every invoice. [b1] That's how we found [b1b] the one with no customer. [c1] We lost [c1b] Sun Bear, but we weren't looking for a customer. [a2] Put the customers first, and you keep [a2b] every customer instead. [b2] Now you find [b2b] Sun Bear, who has no invoices. [c2] But [c2b] our $4,000 is gone again. And there's a trap in this one. [all] Let's take [eight] all of Bear's invoices this time, [eight2] and not only the open ones. There are eight of them. [rows] Start from the customers, and [ti2] eight rows come back. [cnt] So the count [cnt2] looks perfect. [tot] But these rows add up to [tot2] $127,500, [ctl] and the invoice table says [ctl2] $131,500. [ctl3] [what] What happened? [sun] One of the eight rows is [sun2] Sun Bear, [ti3] with nothing in it, and it [hide] hides the row that we lost. [both] So check [both2] the count and the total. One of them can agree by accident.

## Where the condition goes (undo)

```screen
# __@ti1 Every customer__, with any open invoices
[left 50]
code
- @w FROM Customers AS c
- @w (hl@w0) LEFT JOIN Invoices AS i
- @w > ON c.CustomerID = i.CustomerID
- @w1 (hl@w1b) WHERE i.Status = 'Open'
text @out The last line __@out2=yellow* throws Sun Bear out__
[right]
table tight Customer | <Status
- @w2 Polar Inc. | <Open
- @w2 Grizzly Inc. | <Open
- @w2 Grizzly Inc. | <Open
- @w2 Panda Industries | <Open
- @w2 Kodiak Partners | <Open
- @w2 ~~@gone Sun Bear Sporting~~ | <__@nl=yellow NULL__
--- @o
# Put the test __@ti2 in the matching__
[left 50]
code
- @o FROM Customers AS c
- @o LEFT JOIN Invoices AS i
- @o > ON c.CustomerID = i.CustomerID
- @o1 (hl@o1b) > AND i.Status = 'Open'
text @o2 It decides __@o2b which invoices match__
[right]
table tight Customer | <Status
- @o3 Polar Inc. | <Open
- @o3 Grizzly Inc. | <Open
- @o3 Grizzly Inc. | <Open
- @o3 Panda Industries | <Open
- @o3 Kodiak Partners | <Open
- @o3 __@o3b* Sun Bear Sporting__ | <NULL
```

There's one more way to lose a row, and it's easy to miss. Say that you want [ti1] every customer, along with any open invoices. [w] So you use [w0] a left join, with the customers first. [w1] Then you ask for [w1b] the open ones at the end. [w2] And Sun Bear [gone] disappears. Its status is [nl] null, and null isn't open, [out] so that last line [out2] throws it out. You wrote a left join, and you got an inner one. [o] The fix is to move the condition up, [o1] into [o1b] [ti2] the part that does the matching. [o2] Now it only decides [o2b] which invoices match, [o3] and [o3b] every customer stays.

## Too many rows (more)

```screen
# A join can __@ti1 add rows__, too
[left 38]
image twin-claim-tickets 1:1 w=480
[right]
table tight Grizzly Inc. | <Contact | Amount
- @g1 5002 | <First person | 45,000
- @g2 5002 | <__@g2b=yellow Second person__ | 45,000
- @g1+0.3 5005 | <First person | 30,000
- @g2+0.3 5005 | <__@g2b+0.3=yellow Second person__ | 30,000
- (total) @g3! $75,000 | <turns into | ((@g3b $150,000))
--- @x
# Nothing says __@ti2=yellow which rows match__
[left 66]
svg h=460
<text class="ax" x="0" y="30">Eight invoices across</text>
<text x="0" y="124">Polar Inc.</text>
<g data-at="pair" data-fx="fade" data-hide="1"><rect x="330" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="414" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="498" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="582" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="666" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="750" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="834" y="90" width="64" height="48" rx="4" fill="var(--green)" /><rect x="918" y="90" width="64" height="48" rx="4" fill="var(--green)" /></g>
<text x="0" y="198">Grizzly Inc.</text>
<g data-at="pair+0.45" data-fx="fade" data-hide="1"><rect x="330" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="414" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="498" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="582" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="666" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="750" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="834" y="164" width="64" height="48" rx="4" fill="var(--green)" /><rect x="918" y="164" width="64" height="48" rx="4" fill="var(--green)" /></g>
<text x="0" y="272">Panda Industries</text>
<g data-at="pair+0.90" data-fx="fade" data-hide="1"><rect x="330" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="414" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="498" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="582" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="666" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="750" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="834" y="238" width="64" height="48" rx="4" fill="var(--green)" /><rect x="918" y="238" width="64" height="48" rx="4" fill="var(--green)" /></g>
<text x="0" y="346">Kodiak Partners</text>
<g data-at="pair+1.35" data-fx="fade" data-hide="1"><rect x="330" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="414" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="498" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="582" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="666" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="750" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="834" y="312" width="64" height="48" rx="4" fill="var(--green)" /><rect x="918" y="312" width="64" height="48" rx="4" fill="var(--green)" /></g>
<text x="0" y="420">Sun Bear Sporting</text>
<g data-at="pair+1.80" data-fx="fade" data-hide="1"><rect x="330" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="414" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="498" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="582" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="666" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="750" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="834" y="386" width="64" height="48" rx="4" fill="var(--green)" /><rect x="918" y="386" width="64" height="48" rx="4" fill="var(--green)" /></g>
[right]
list plain
- @forty ((@forty2 40 rows))
- @five The total is // __@five2=yellow* five times too high__
- @cart It is called // __@cart2* a Cartesian product__
- @how Compare it // __@how2* with the source__
--- @old
# The old way: __@ti3 no word JOIN__
[left 54]
code
- @old SELECT i.InvoiceID, c.CustomerName,
- @old > i.Amount
- @old1 (hl@old1b) FROM Invoices AS i, Customers AS c
- @old2 (hl@old2b) WHERE i.CustomerID = c.CustomerID
[right]
list
- (v@same1) @same1 It is __@same1b an inner join__
- @look Two tables? __@look2 Find the match__
- (x@gone1) @gone1 No match line: __@gone2=yellow* 40 rows again__
```

So far, we've been losing rows. A join can [ti1] add them, too. Say that Bear keeps a table of contacts, and it has two people at Grizzly. Join the invoices to that, [g1] and every Grizzly invoice comes back twice, [g2] once for [g2b] each person. [g3] $75,000 turns into [g3b] $150,000. [x] And it gets worse if you leave out the line that says [ti2] which rows match. Then the database [pair] pairs every invoice with every customer. Eight invoices and five customers make [forty] [forty2] 40 rows, [five] and the total is [five2] five times too high. [cart] That's called [cart2] a Cartesian product. [how] How do you catch it? The same way. Compare the count and the total [how2] with the source. [pause 0.8] [old] Some queries are written the old way, [ti3] without the word join. [old1] They list [old1b] both tables after {FROM|from}, with a comma between them, [old2] and they put [old2b] the matching in the {WHERE|where} line. [same1] That's still [same1b] an inner join. It's only written differently. [look] So when you see two tables in a query, [look2] find the line that matches them. [gone1] If it isn't there, [gone2] every row meets every row, and you're back to 40.

## All four, side by side (four)

```screen
# Invoices first, then Customers: __@ti1 how many rows__?
table What there is | <Inner | <Left | <Right | <Full outer
- @s1 Seven invoices with a customer | <@i1! Kept | <@l1! Kept | <@r1! Kept | <@f1! Kept
- @s2 One invoice with no customer | <@i2! Lost | <@l2! __@l2b Kept__ | <@r2! __@r2b=yellow Lost__ | <@f2! __@f2b Kept__
- @s3 One customer with no invoice | <@i3! Lost | <@l3! Lost | <@r3! __@r3b Kept__ | <@f3! __@f3b Kept__
- (total) @i4! Rows | <@i4! ((@i4b 7)) | <@l4! ((@l4b 8)) | <@r4! ((@r4b 8)) | <@f4! ((@f4b 9))
text @same! Two of them give you eight rows, // and __@same2=yellow* they aren't the same eight__
```

Let's put all four kinds of join side by side, with every invoice first, and then the customers. [s1] Seven invoices have a customer. [s2] One invoice, ours, has no customer. [s3] And one customer, Sun Bear, has no invoice. [ti1] So how many rows does each join give you? [i1] An inner join keeps the seven that match, [i2] [i3] and loses the other two. [i4] That's [i4b] seven rows. [l1] A left join keeps [l2] [l2b] our invoice as well, [l3] [l4] so that's [l4b] eight. [r1] A right join turns it around. [r2] [r2b] Our invoice is lost, [r3] and [r3b] Sun Bear is kept. [r4] That's [r4b] eight again. [f1] And a full outer join [f2] [f2b] keeps [f3] [f3b] both, [f4] for [f4b] nine. [same] Look at the two in the middle. They both give you eight rows, and [same2] they aren't the same eight.

## What each join keeps (recap)

```screen
# Know __@ti1 what each join keeps__
recap
- @r1 Inner join | __@r1b* Only what matches__ in both
- @r2 Left join | __@r2b* All of the first table__
- @r3 Right join | __@r3b* All of the second table__
- @r4 Full outer join | __@r4b* All of both tables__
- @r5 After any join | Compare __@r5b* the count and the total__
```

So here's [ti1] what to remember for the exam. [r1] An inner join keeps [r1b] only what matches. [r2] A left join keeps [r2b] everything in the first table. [r3] A right join keeps [r3b] everything in the second, so it's the same thing with the tables swapped. [r4] And a full outer join keeps [r4b] everything in both. That's good for a reconciliation, where something could be missing on either side. [r5] And whichever one you see, compare [r5b] the count and the total with the source.

## Where to go next (outro)

[links] A query can run perfectly and still leave something out. So before you use the answer, count what went in, and count what came out. [next] In the next video, we'll look at three more queries that ran without an error, and find out what each one lost.
