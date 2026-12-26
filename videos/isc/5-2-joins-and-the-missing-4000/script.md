---
number: 5.2
title: Joins and the missing $4,000
subtitle: What a query leaves out, and how you find it
bear: fishing
question: MCQ-ISC-00248
---

## A list that looks right (hook)

```screen
# The list looks right, and an invoice is missing
[left 64]
table tight Invoice | <Customer | Amount
- @res 5002 | <Grizzly Inc. | $45,000
- @res 5003 | <Polar Inc. | 18,000
- @res 5005 | <Grizzly Inc. | 30,000
- @res 5006 | <Kodiak Partners | 7,000
- @res 5008 | <Panda Industries | 6,000
- (total) @tot The list | | $106,000
- (quiet) @gap Open in Invoices | | 110,000
[right]
image missing-invoice 4:3 ;; A clerk at a desk hands a finished list to an auditor, and neither one sees the single invoice that has slipped to the floor
```

Bear Co. wants a list of its open invoices, with each customer's name. An analyst writes a query and runs it, [res] and this comes back. There's no error. Every name is right, and so is every amount. [tot] The list adds up to $106,000. [gap] But go to the invoice table, add up what's open, and you get $110,000. So $4,000 has dropped out, and nothing on the list tells you that. [title] In this video, you'll see where it went, how to get it back, and the check that catches this every time.

## Two tables, one number (tables)

```screen
# The amount is in one table, and the name in another
svg h=600
<rect data-at="inv" data-fx="fade" x="0" y="0" width="700" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="cus" data-fx="fade" x="980" y="0" width="700" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="key" data-fx="sweep" data-hide="1" x="257" y="125.4" width="212.4" height="14.8" fill="var(--marker)" />
<rect data-at="key" data-fx="sweep" data-hide="1" x="1015" y="125.4" width="212.4" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="inv" data-fx="fade"><text x="40" y="68" font-weight="500">Invoices, open</text><text x="40" y="138" class="ax">InvoiceID</text><text x="262" y="138" class="ax"><tspan data-at="key" data-fx="ink" data-hide="1">CustomerID</tspan></text><text x="660" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M40 160H660" />
<text x="40" y="214">5003</text><text x="262" y="214">101</text><text x="660" y="214" text-anchor="end">$18,000</text>
<text x="40" y="282">5002</text><text x="262" y="282">102</text><text x="660" y="282" text-anchor="end">45,000</text>
<text x="40" y="350">5005</text><text x="262" y="350">102</text><text x="660" y="350" text-anchor="end">30,000</text>
<text x="40" y="418">5008</text><text x="262" y="418">103</text><text x="660" y="418" text-anchor="end">6,000</text>
<text x="40" y="486">5006</text><text x="262" y="486">104</text><text x="660" y="486" text-anchor="end">7,000</text>
<text x="40" y="554">5007</text><text x="262" y="554">199</text><text x="660" y="554" text-anchor="end">4,000</text>
</g>
<g data-at="cus" data-fx="fade"><text x="1020" y="68" font-weight="500">Customers</text><text x="1020" y="138" class="ax"><tspan data-at="key" data-fx="ink" data-hide="1">CustomerID</tspan></text><text x="1280" y="138" class="ax">CustomerName</text><path class="gr" d="M1020 160H1640" />
<text x="1020" y="214">101</text><text x="1280" y="214">Polar Inc.</text>
<text x="1020" y="282">102</text><text x="1280" y="282">Grizzly Inc.</text>
<text x="1020" y="350">103</text><text x="1280" y="350">Panda Industries</text>
<text x="1020" y="418">104</text><text x="1280" y="418">Kodiak Partners</text>
<text x="1020" y="486">105</text><text x="1280" y="486">Sun Bear Sporting</text>
</g>
</g>
--- @query
# The query matches the two on that number
[left 63]
code
- @q1 SELECT i.InvoiceID, c.CustomerName, i.Amount
- @q2 FROM Invoices AS i
- @q3 INNER JOIN Customers AS c
- @q4 > ON i.CustomerID = c.CustomerID
- @q5 WHERE i.Status = 'Open'
[right]
list plain
- @q2 i is Invoices
- @q3 c is Customers
- @inn ==@inn+0.5 Inner==: no match, no row
```

Why does the query need two tables? [inv] The invoice table knows how much, and it knows who, but only as a number. [cus] The customer table knows which name goes with that number. [key] So the customer's number is in both, and that's what ties them together. [query] Here's the query. [q2] It starts with the invoices, and calls that table i for short. [q3] It joins the customers, and calls that one c. [q4] The next line says when two rows belong together. That's when the customer's number is the same in both. [q5] It keeps the open invoices, [q1] and it shows the number, the name, and the amount. [inn] Now look at the word inner. An inner join gives you a row only when it finds a match in both tables. And when it doesn't find one, it doesn't say so.

## Row by row (match)

```screen
# Five invoices find a customer, and one does not
svg h=600
<rect x="0" y="0" width="700" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="980" y="0" width="700" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="last" data-fx="sweep" data-hide="1" x="35" y="541.4" width="84.7" height="14.8" fill="var(--marker)" />
<rect data-at="last" data-fx="sweep" data-hide="1" x="257" y="541.4" width="66.0" height="14.8" fill="var(--marker)" />
<rect data-at="last" data-fx="sweep" data-hide="1" x="569.8" y="541.4" width="95.2" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g><text x="40" y="68" font-weight="500">Invoices, open</text><text x="40" y="138" class="ax">InvoiceID</text><text x="262" y="138" class="ax">CustomerID</text><text x="660" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M40 160H660" />
<text x="40" y="214">5003</text><text x="262" y="214">101</text><text x="660" y="214" text-anchor="end">$18,000</text>
<text x="40" y="282">5002</text><text x="262" y="282">102</text><text x="660" y="282" text-anchor="end">45,000</text>
<text x="40" y="350">5005</text><text x="262" y="350">102</text><text x="660" y="350" text-anchor="end">30,000</text>
<text x="40" y="418">5008</text><text x="262" y="418">103</text><text x="660" y="418" text-anchor="end">6,000</text>
<text x="40" y="486">5006</text><text x="262" y="486">104</text><text x="660" y="486" text-anchor="end">7,000</text>
<text x="40" y="554">5007</text><text x="262" y="554">199</text><text x="660" y="554" text-anchor="end">4,000</text>
</g>
<g><text x="1020" y="68" font-weight="500">Customers</text><text x="1020" y="138" class="ax">CustomerID</text><text x="1280" y="138" class="ax">CustomerName</text><path class="gr" d="M1020 160H1640" />
<text x="1020" y="214">101</text><text x="1280" y="214">Polar Inc.</text>
<text x="1020" y="282">102</text><text x="1280" y="282">Grizzly Inc.</text>
<text x="1020" y="350">103</text><text x="1280" y="350">Panda Industries</text>
<text x="1020" y="418">104</text><text x="1280" y="418">Kodiak Partners</text>
<text x="1020" y="486">105</text><text x="1280" y="486">Sun Bear Sporting</text>
<rect data-at="sun" data-fx="fade" data-hide="1" x="1010" y="450" width="630" height="52" fill="rgb(255 255 255 / 62%)" />
</g>
</g>
<path data-at="m1" data-fx="draw" data-d="0.6" d="M724 201L956 201" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="m2" data-fx="draw" data-d="0.6" d="M724 269L956 269" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="m3" data-fx="draw" data-d="0.6" d="M724 337L956 269" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="m4" data-fx="draw" data-d="0.6" d="M724 405L956 337" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="m5" data-fx="draw" data-d="0.6" d="M724 473L956 405" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<text data-at="none" data-fx="fade" data-hide="1" x="724" y="554" class="ax">No match</text>
```

Let's do what the database does. Here are the six open invoices, in order of customer. [m1] The first one belongs to customer {101|one oh one}, and that's Polar. It's a match, so it goes on the list. [m2] The next one is customer {102|one oh two}, Grizzly. [m3] And so is the one after that. Two invoices can share a customer. [m4] This one goes to Panda, [m5] and this one to Kodiak. [last] Now look at the last invoice. It's for $4,000, and it belongs to customer {199|one ninety-nine}. Can you find that customer? [pause 1.5] [none] There isn't one. So it has no match, and an inner join leaves it out. [sun] Sun Bear Sporting gets left out as well, because it has no open invoice. That one's fine. We asked for invoices, and Sun Bear doesn't have any.

## The check (check)

```screen
# Compare what went in with what came out
[left 64]
bridge h=440 $
- @b1 (start) Open in Invoices | 110,000
- @b2 Invoice 5007 | -4,000
- @b3 (total) On the list | 106,000
[right]
note @ctl Control total ;; $4,000 less than the source
note @cnt Record count ;; Six went in, and five came out
--- @want
# The one it dropped is the one to look at
[left 50]
image no-such-customer 4:3 ;; An auditor holds one invoice in front of a wall of labeled customer folders, where one slot is empty
[right]
list plain
- @w1 Bear says that it is owed $4,000
- @w2 It has no customer 199 on file
- @w3 Who owes it?
```

So how would you catch this? [b1] Go back to the source, and add up the open invoices there. That's $110,000. [b2] The join lost this one, [b3] and $106,000 made it onto the list. [ctl] A total that you add up only to compare it is called a control total. [cnt] Do the same with the number of rows. Six went in, and five came out. It takes a minute, and you do need it, because reading the list won't help. You can't see a row that isn't there. [want] And look at which invoice we lost. It's the one that you'd most want to see. [w1] Bear says that somebody owes it $4,000, [w2] and it has no record of who that is. [w3] It could be a typing mistake, or it could be a sale that never happened. You can't tell from here. But you'd certainly ask.

## Change one word (left)

```screen
# A left join keeps every row of the first table
[left 58]
code
- SELECT i.InvoiceID, c.CustomerName, i.Amount
- FROM Invoices AS i
- (hl@lj) LEFT JOIN Customers AS c
- > ON i.CustomerID = c.CustomerID
- WHERE i.Status = 'Open'
[right]
table tight | <Customer | Amount
- @six 5002 | <Grizzly Inc. | $45,000
- @six 5003 | <Polar Inc. | 18,000
- @six 5005 | <Grizzly Inc. | 30,000
- @six 5006 | <Kodiak Partners | 7,000
- @nul 5007 | <NULL | 4,000
- @six 5008 | <Panda Industries | 6,000
- (total) @all Total | | $110,000
--- @two
# Then ask for only the rows with no match
[left 58]
code
- SELECT i.InvoiceID, i.CustomerID, i.Amount
- FROM Invoices AS i
- LEFT JOIN Customers AS c
- > ON i.CustomerID = c.CustomerID
- (hl@is) WHERE c.CustomerID IS NULL
[right]
table tight | <Customer | Amount
- @one 5007 | <199 | $4,000
cap @use The same query finds
list tight
- @u1 Payments to vendors not on the list
- @u2 Paychecks for people not on staff
- @u3 Shipments with no invoice
```

Now let's get it back. [lj] We change one word, and inner becomes left. A left join keeps every row of the first table, even when it doesn't find a match. [six] So all of the invoices come back. [nul] And where there was no customer to find, the name says {NULL|null}. That's how a database says that nothing is there. [all] The total is $110,000, just like the source. [two] We can go one step further, [is] and ask for only the rows where the customer is null. [one] One row comes back, and it's our invoice. You'll use this query over and over in an audit, [use] because it finds whatever is in one table and not in the other. [u1] Payments to a vendor that isn't on the approved list. [u2] Paychecks for somebody who isn't in the employee file. [u3] Or shipments that nobody ever billed.

## Which table is first (side)

```screen
# The first table is the one it keeps whole
table  | <Invoices first | <Customers first
- Keeps every | <@a1 Invoice | <@a2 Customer
- Finds | <@b1 The invoice with no customer | <@b2 The customer with no invoice
- Loses | <@c1 The customer with no invoice | <@c2 The invoice with no customer
--- @all
# Eight invoices, eight rows, and the wrong total
[left 62]
table tight Customers first | <Invoice | Amount
- @rows Polar Inc. | <5001 | $12,000
- @rows Polar Inc. | <5003 | 18,000
- @rows Grizzly Inc. | <5002 | 45,000
- @rows Grizzly Inc. | <5005 | 30,000
- @rows Panda Industries | <5004 | 9,500
- @rows Panda Industries | <5008 | 6,000
- @rows Kodiak Partners | <5006 | 7,000
- @rows (hl@sun) Sun Bear Sporting | <NULL | NULL
- (total) @tot Total | | $127,500
[right]
note @cnt Record count ;; Eight, as in Invoices
note @ctl Control total ;; $131,500 in Invoices
```

But be careful about which table comes first. Put the invoices first, [a1] and you keep every invoice. [b1] That's how we found the one with no customer. [c1] We lost Sun Bear, but we weren't looking for a customer. [a2] Put the customers first, and you keep every customer instead. [b2] Now you find Sun Bear, who has no invoices. [c2] But our $4,000 is gone again. And there's a trap in this one. [all] Let's take all of Bear's invoices this time, and not only the open ones. There are eight of them. [rows] Start from the customers, and eight rows come back. [cnt] So the count looks perfect. [tot] But these rows add up to $127,500, [ctl] and the invoice table says $131,500. What happened? [sun] One of the eight rows is Sun Bear, with nothing in it, and it hides the row that we lost. So check the count and the total. One of them can agree by accident.

## Where the condition goes (undo)

```screen
# Now list every customer, with any open invoices
[left 50]
code @w In WHERE, it drops a customer
- @w FROM Customers AS c
- @w LEFT JOIN Invoices AS i
- @w > ON c.CustomerID = i.CustomerID
- @w (hl@w1) WHERE i.Status = 'Open'
note @w2 Four customers ;; Sun Bear is gone
[right]
code @o In ON, it keeps all of them
- @o FROM Customers AS c
- @o LEFT JOIN Invoices AS i
- @o > ON c.CustomerID = i.CustomerID
- @o (hl@o1) > AND i.Status = 'Open'
note @o2 Five customers ;; Sun Bear is there, with no invoice
```

There's one more way to lose a row, and it's easy to miss. Say that you want every customer, along with any open invoices. [w] So you use a left join, with the customers first. [w1] Then you ask for the open ones at the end. [w2] And Sun Bear disappears. Its status is null, and null isn't open, so that last line throws it out. You wrote a left join, and you got an inner one. [o] The fix is to move the condition up, [o1] into the part that does the matching. [o2] Now it only decides which invoices match, and every customer stays.

## Too many rows (more)

```screen
# A join can add rows, too
columns h=470 $
- (legend) green In Invoices
- (legend) gray After the join
- @g Grizzly has two contacts | 75,000 | @g2 150,000
- @x No line that matches the rows | 131,500 | @x2 657,500
```

So far, we've been losing rows. A join can add them, too. [g] Say that Bear keeps a table of contacts, and it has two people at Grizzly. Join the invoices to that, and every Grizzly invoice comes back twice, once for each person. [g2] $75,000 turns into $150,000. [x] And it gets worse if you leave out the line that says which rows match. Then the database pairs every invoice with every customer. Eight invoices and five customers make 40 rows, [x2] and the total is five times too high. That's called a Cartesian product. How do you catch it? The same way. Compare the count and the total with the source.

## What each join keeps (recap)

```screen
# Know what each join keeps
recap
- @r1 Inner join | Only the rows that match in both
- @r2 Left join | All of the first table
- @r3 Right join | All of the second table
- @r4 Full outer join | All of both tables
- @r5 After any join | Compare the count and the total
```

So here's what to remember for the exam. [r1] An inner join keeps only what matches. [r2] A left join keeps everything in the first table. [r3] A right join keeps everything in the second, so it's the same thing with the tables swapped. [r4] And a full outer join keeps everything in both. That's good for a reconciliation, where something could be missing on either side. [r5] And whichever one you see, compare the count and the total with the source.

## One from the book (question)

Here's one from the chapter. It uses the same two tables, but this time the analyst wants every invoice, and not only the open ones. The query runs without an error. Which check would show you that something's missing? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Eight went in, and seven came out
[left 44]
table  | Invoices | The list
- @n Rows | 8 | 7
- @t Total | $131,500 | $127,500
[right]
answers
- @ok Reconcile its record count and amount total to Invoices
- @x1 Scan the result for invoices with a NULL customer name ;; An inner join never shows one
- @x2 Run the query a second time and compare the two results ;; It drops the same row twice
- @x3 Confirm that each customer name in the result is in Customers ;; They all came from there
```

[n] There are eight invoices, and an inner join gives back seven, since there's still no customer {199|one ninety-nine}. [t] The total drops by the same $4,000. [ok] So the answer is to compare the count and the total with the invoice table. [x1] What about looking for a name that's null? You'd need a left join for that. An inner join drops the row, so there's no blank to find. [x2] If you run it again, it drops the same row again. [x3] And every name on the list came from the customer table in the first place, so that check always passes.

## Where to go next (outro)

A query can run perfectly and still leave something out. So before you use the answer, count what went in, and count what came out. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll look at three more queries that ran without an error, and find out what each one lost. [date] See you there.
