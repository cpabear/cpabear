---
number: 4.2
title: Keys, and the invoice // with no customer
subtitle: What ties one table to another
bear: crystal-ball
question: MCQ-ISC-00164
---

## Who gets the bill? (hook)

```screen
# Invoice 5007 has a customer who isn't on the list
svg h=600
<rect x="0" y="0" width="700" height="404" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="c199" data-fx="sweep" data-hide="1" x="593" y="215.4" width="66" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><g data-at="inv" data-fx="fade"><text x="46" y="72" font-weight="500">Invoice 5007</text><text x="46" y="122" class="ax">Bear Co.</text><path class="gr" d="M46 160H654" /></g><g data-at="c199" data-fx="fade"><text x="46" y="228">Customer</text><text x="654" y="228" text-anchor="end">199</text></g><g data-at="inv+2" data-fx="fade"><text x="46" y="296">Amount</text><text x="654" y="296" text-anchor="end">$4,000</text></g><g data-at="inv+4" data-fx="fade"><text x="46" y="364">Status</text><text x="654" y="364" text-anchor="end">Open</text></g></g>
<g data-at="lst" data-fx="fade"><rect x="980" y="0" width="700" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1020" y="68" font-weight="500">Customers</text><text x="1020" y="138" class="ax">CustomerID</text><text x="1260" y="138" class="ax">CustomerName</text><path class="gr" d="M1020 160H1640" />
<g data-at="n1" data-fx="fade"><text x="1020" y="214">101</text><text x="1260" y="214">Polar Inc.</text></g>
<g data-at="n1+0.7" data-fx="fade"><text x="1020" y="282">102</text><text x="1260" y="282">Grizzly Inc.</text></g>
<g data-at="n1+1.4" data-fx="fade"><text x="1020" y="350">103</text><text x="1260" y="350">Panda Industries</text></g>
<g data-at="n1+2.1" data-fx="fade"><text x="1020" y="418">104</text><text x="1260" y="418">Kodiak Partners</text></g>
<g data-at="n5" data-fx="fade"><text x="1020" y="486">105</text><text x="1260" y="486">Sun Bear Sporting</text></g></g>
</g><g data-at="none!" data-fx="fade"><text x="0" y="500" font-weight="500">There's no 199</text></g>
```

Bear Co. sells camping gear to stores, and one of its invoices is a little strange. [inv] It's number 5007, it's for $4,000, and nobody's paid it yet. So you want to send a bill. Who gets it? [c199] The invoice says customer {199|one ninety-nine}. [lst] So you open the list of customers. [n1] {101|One oh one}, {102|one oh two}, {103|one oh three}, [n5] and it ends at {105|one oh five}. [none] There's no {199|one ninety-nine}. And yet the database took that invoice, and it's been counting the $4,000 ever since. [title] In this video, you'll see what ties one table to another, and why nothing stopped this one.

## A number for every row (pk)

```screen
# The database needs one way to point at a row
svg h=600
<g data-at="tbl" data-fx="fade"><rect x="0" y="0" width="880" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="pk" data-fx="sweep" data-hide="1" x="35" y="201.4" width="66" height="14.8" fill="var(--marker)" /><rect data-at="pk" data-fx="sweep" data-hide="1" x="35" y="269.4" width="66" height="14.8" fill="var(--marker)" /><rect data-at="pk" data-fx="sweep" data-hide="1" x="35" y="337.4" width="66" height="14.8" fill="var(--marker)" /><rect data-at="pk" data-fx="sweep" data-hide="1" x="35" y="405.4" width="66" height="14.8" fill="var(--marker)" /><rect data-at="pk" data-fx="sweep" data-hide="1" x="35" y="473.4" width="66" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Customers</text><text x="40" y="138" class="ax">CustomerID</text><text x="280" y="138" class="ax">CustomerName</text><text x="840" y="138" text-anchor="end" class="ax">State</text><path class="gr" d="M40 160H840" />
<text x="40" y="214">101</text><text x="280" y="214">Polar Inc.</text><text x="840" y="214" text-anchor="end">IL</text>
<text x="40" y="282">102</text><text x="280" y="282">Grizzly Inc.</text><text x="840" y="282" text-anchor="end">NY</text>
<text x="40" y="350">103</text><text x="280" y="350">Panda Industries</text><text x="840" y="350" text-anchor="end">CA</text>
<text x="40" y="418">104</text><text x="280" y="418">Kodiak Partners</text><text x="840" y="418" text-anchor="end">IL</text>
<text x="40" y="486">105</text><text x="280" y="486">Sun Bear Sporting</text><text x="840" y="486" text-anchor="end">TX</text></g>
</g><g data-at="rec" data-fx="fade"><rect x="1000" y="60" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="60" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="60" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="60" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="86" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1040" y="86" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1080" y="86" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1120" y="86" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1000" y="112" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="112" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="112" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="112" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="138" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="138" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="138" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="138" width="34" height="20" rx="3" fill="var(--building)" /><text x="1210" y="104" font-weight="500">Record</text><text x="1210" y="154" class="ax">One row</text></g><g data-at="fld" data-fx="fade"><rect x="1000" y="230" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="230" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1080" y="230" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="230" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="256" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="256" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1080" y="256" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="256" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="282" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="282" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1080" y="282" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="282" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="308" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1040" y="308" width="34" height="20" rx="3" fill="var(--quiet)" /><rect x="1080" y="308" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="308" width="34" height="20" rx="3" fill="var(--building)" /><text x="1210" y="274" font-weight="500">Field</text><text x="1210" y="324" class="ax">One column</text></g><g data-at="pk" data-fx="fade"><rect x="1000" y="400" width="34" height="20" rx="3" fill="var(--green)" /><rect x="1040" y="400" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="400" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="400" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="426" width="34" height="20" rx="3" fill="var(--green)" /><rect x="1040" y="426" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="426" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="426" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="452" width="34" height="20" rx="3" fill="var(--green)" /><rect x="1040" y="452" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="452" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="452" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1000" y="478" width="34" height="20" rx="3" fill="var(--green)" /><rect x="1040" y="478" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1080" y="478" width="34" height="20" rx="3" fill="var(--building)" /><rect x="1120" y="478" width="34" height="20" rx="3" fill="var(--building)" /><text x="1210" y="444" font-weight="500">Primary key</text><text x="1210" y="494" class="ax">Never blank, never repeated</text></g>
--- @two
# A number that's used twice can't point to one row
svg h=560
<g data-at="pay" data-fx="fade"><rect x="0" y="150" width="560" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="pay+1" data-fx="sweep" data-hide="1" x="35" y="205.4" width="300.4" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="218" font-weight="500">Payment for 5003</text><text x="40" y="318">Received</text><text x="520" y="318" text-anchor="end">$2,000</text></g></g>
<g data-at="two" data-fx="fade"><rect x="1060" y="0" width="620" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1100" y="68" font-weight="500">Invoice 5003</text><text x="1100" y="168">Polar Inc.</text><text x="1640" y="168" text-anchor="end">$18,000</text></g></g><g data-at="two" data-fx="fade"><rect x="1060" y="300" width="620" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1100" y="368" font-weight="500">Invoice 5003</text><text x="1100" y="468">Grizzly Inc.</text><text x="1640" y="468" text-anchor="end">$5,000</text></g></g>
<path data-at="which" data-fx="draw" data-d="0.8" d="M584 235C800 235 800 115 1036 115" fill="none" stroke="var(--ahead)" stroke-width="10" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="which" data-fx="draw" data-d="0.8" d="M584 295C800 295 800 415 1036 415" fill="none" stroke="var(--ahead)" stroke-width="10" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="which+0.6" data-fx="fade"><circle cx="810" cy="265" r="40" fill="var(--green)" /><text x="810" y="281" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:44px">?</text></g>
```

Let's start with how it's supposed to work. [tbl] A table holds one kind of thing, and this one is customers. [rec] Each row is one customer, and that's called a record. [fld] Each column is one fact about them, and that's a field. Now, the database needs a way to point at one row and nobody else's. You can't use the name. Two stores could have the same name, and a store can change its name. [pk] So every customer gets a number. It's never blank, and it's never used twice. That's the primary key. [two] What if one was used twice? Say there are two invoices numbered 5003. [pay] A payment for $2,000 comes in, and all it says is 5003. [which] Which one do you take it off? You can't tell, and neither can the database.

## A number from another table (fk)

```screen
# Four of these find their customer, and one doesn't
svg h=640
<g data-at="inv" data-fx="fade"><rect x="0" y="0" width="700" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Invoices</text><text x="40" y="138" class="ax">InvoiceID</text><text x="660" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M40 160H660" />
<text x="40" y="214">5001</text><text x="660" y="214" text-anchor="end">$12,000</text>
<text x="40" y="282">5002</text><text x="660" y="282" text-anchor="end">45,000</text>
<text x="40" y="350">5003</text><text x="660" y="350" text-anchor="end">18,000</text>
<text x="40" y="418">5006</text><text x="660" y="418" text-anchor="end">7,000</text>
<text x="40" y="486">5007</text><text x="660" y="486" text-anchor="end">4,000</text></g>
</g>
<rect data-at="l5" data-fx="sweep" data-hide="1" x="257" y="473.4" width="66" height="14.8" fill="var(--marker)" /><g data-at="cid" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="262" y="138" class="ax">CustomerID</text><text x="262" y="214">101</text><text x="262" y="282">102</text><text x="262" y="350">101</text><text x="262" y="418">104</text><text x="262" y="486">199</text></g></g>
<rect x="980" y="0" width="700" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1020" y="68" font-weight="500">Customers</text><text x="1020" y="138" class="ax">CustomerID</text><text x="1280" y="138" class="ax">CustomerName</text><path class="gr" d="M1020 160H1640" />
<text x="1020" y="214">101</text><text x="1280" y="214">Polar Inc.</text>
<text x="1020" y="282">102</text><text x="1280" y="282">Grizzly Inc.</text>
<text x="1020" y="350">103</text><text x="1280" y="350">Panda Industries</text>
<text x="1020" y="418">104</text><text x="1280" y="418">Kodiak Partners</text>
<text x="1020" y="486">105</text><text x="1280" y="486">Sun Bear Sporting</text></g>
<path data-at="l1" data-fx="draw" data-d="0.6" d="M722 201L958 201" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="l2" data-fx="draw" data-d="0.6" d="M722 269L958 269" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="l3" data-fx="draw" data-d="0.6" d="M722 337L958 201" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="l4" data-fx="draw" data-d="0.6" d="M722 405L958 405" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="l5" data-fx="draw" data-d="0.6" d="M722 473H838" fill="none" stroke="var(--green)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="l5+0.5" data-fx="fade"><circle cx="858" cy="473" r="18" fill="none" stroke="var(--green)" stroke-width="5" /></g>
<g data-at="orp" data-fx="fade"><text x="0" y="624" font-weight="500">Orphan</text><text x="160" y="624">It points to a customer who isn't there</text></g>
--- @cost
# With no customer, there's a lot that you can't do
svg h=470
<g data-at="o1" data-fx="fade"><icon name="gauge" x="280" y="40" size="140" /><text x="280" y="290" text-anchor="middle" font-weight="500">Nothing to check it against</text><text x="280" y="342" text-anchor="middle" class="ax">No credit limit</text></g>
<g data-at="o2" data-fx="fade"><icon name="mail" x="840" y="40" size="140" /><text x="840" y="290" text-anchor="middle" font-weight="500">Nowhere to send the bill</text><text x="840" y="342" text-anchor="middle" class="ax">No address</text></g>
<g data-at="o3" data-fx="fade"><icon name="file-search" x="1400" y="40" size="140" /><text x="1400" y="290" text-anchor="middle" font-weight="500">Missing from the report</text><text x="1400" y="342" text-anchor="middle" class="ax">No name to match</text></g>
```

Now look at the invoices. [inv] Here are five of Bear's eight. Each one has its own number, and that's its primary key. [cid] But it has a customer's number, too. It doesn't have the customer's name or address. It just says, go look in the other table. That's called a foreign key. It's the primary key of one table, sitting in another. [l1] So invoice 5001 goes to Polar. [l2] 5002 goes to Grizzly. [l3] And 5003 goes back to Polar. So Polar's number is in here twice, and that's fine. A primary key can't repeat, but a foreign key can. One customer has many invoices, so that's called one-to-many. [l4] This one goes to Kodiak. [l5] And 5007 goes to {199|one ninety-nine}, and there's nobody there. [orp] That's called an orphan. [cost] And look at what it costs you. [o1] There's no credit limit to check the sale against. [o2] There's no address for the bill. [o3] And if a report puts the customer's name next to each invoice, this one can drop right off it.

## When it takes two numbers (pair)

```screen
# Neither number is enough, but the two together are
svg h=650
<g data-at="iv" data-fx="fade"><rect x="0" y="0" width="290" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Invoices</text><text x="40" y="138" class="ax">InvoiceID</text><path class="gr" d="M40 160H250" />
<text x="40" y="214">5001</text>
<text x="40" y="282">5002</text></g>
</g><g data-at="pr" data-fx="fade"><rect x="1250" y="0" width="430" height="388" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1290" y="68" font-weight="500">Products</text><text x="1290" y="138" class="ax">ProductID</text><text x="1490" y="138" class="ax">Name</text><path class="gr" d="M1290 160H1640" />
<text x="1290" y="214">201</text><text x="1490" y="214">Tent</text>
<text x="1290" y="282">202</text><text x="1490" y="282">Bag</text>
<text x="1290" y="350">203</text><text x="1490" y="350">Stove</text></g>
</g><g data-at="mid" data-fx="fade"><rect x="430" y="0" width="680" height="456" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="pair" data-fx="sweep" data-hide="1" x="465" y="201.4" width="84.7" height="14.8" fill="var(--marker)" /><rect data-at="pair+0.3" data-fx="sweep" data-hide="1" x="675" y="201.4" width="66" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="470" y="68" font-weight="500">InvoiceLines</text><text x="470" y="138" class="ax">InvoiceID</text><text x="680" y="138" class="ax">ProductID</text><text x="1070" y="138" text-anchor="end" class="ax">Quantity</text><path class="gr" d="M470 160H1070" />
<text x="470" y="214">5001</text><text x="680" y="214">201</text><text x="1070" y="214" text-anchor="end">20</text>
<text x="470" y="282">5001</text><text x="680" y="282">203</text><text x="1070" y="282" text-anchor="end">50</text>
<text x="470" y="350">5002</text><text x="680" y="350">201</text><text x="1070" y="350" text-anchor="end">60</text>
<text x="470" y="418">5002</text><text x="680" y="418">202</text><text x="1070" y="418" text-anchor="end">140</text></g>
</g><path data-at="li" data-fx="draw" data-d="0.6" d="M308 201L412 201" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="lp" data-fx="draw" data-d="0.6" d="M1128 201L1232 201" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="li" data-fx="draw" data-d="0.6" d="M308 201L412 269" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="lp" data-fx="draw" data-d="0.6" d="M1128 269L1232 337" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="li+0.3" data-fx="draw" data-d="0.6" d="M308 269L412 337" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="lp" data-fx="draw" data-d="0.6" d="M1128 337L1232 201" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="li" data-fx="draw" data-d="0.6" d="M308 269L412 405" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="lp" data-fx="draw" data-d="0.6" d="M1128 405L1232 269" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="comp" data-fx="fade"><text x="0" y="584" font-weight="500">Composite key</text><text x="290" y="584">Two or more fields that name the row together</text></g><g data-at="jun" data-fx="fade"><text x="0" y="642" font-weight="500">Junction table</text><text x="290" y="642">Sits between two tables, with a key from each</text></g>
```

Sometimes one number isn't enough. [iv] An invoice can have several products on it. [pr] And a product can be on many invoices. That's many-to-many. So where do you write down that Polar bought 20 tents? [mid] You add a table in between, with a row for each product on each invoice. [li] Look at the first number. 5001 is there twice, because that invoice has tents and stoves. [lp] And tents are there twice, because two invoices have them. So neither one can be the key. [pair] But there's only one row for tents on invoice 5001. [comp] When it takes two or more fields to name a row, that's a composite key. [jun] And a table that sits between two others is a junction table.

## Three ways to say no (rules)

```screen
# A database can turn away what doesn't fit
svg h=600
<g data-at="r1" data-fx="fade"><rect x="0" y="0" width="500" height="190" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="70" class="ax">InvoiceID</text><text x="40" y="140">5003</text></g></g><g data-at="r1+1.2" data-fx="fade"><circle cx="440" cy="124" r="28" fill="var(--quiet)" /><path d="M429.4 113.4L450.6 134.6M450.6 113.4L429.4 134.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g><g data-at="r1+1.2" data-fx="fade"><text x="0" y="270" font-weight="500">There's one already</text></g><g data-at="r1n" data-fx="fade"><text x="0" y="390" font-weight="500">Entity integrity</text><text x="0" y="442" class="ax">Unique, and never blank</text></g>
<g data-at="r2" data-fx="fade"><rect x="590" y="0" width="500" height="190" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="70" class="ax">CustomerID</text><text x="630" y="140">199</text></g></g><g data-at="r2+1.2" data-fx="fade"><circle cx="1030" cy="124" r="28" fill="var(--quiet)" /><path d="M1019.4 113.4L1040.6 134.6M1040.6 113.4L1019.4 134.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g><g data-at="r2+1.2" data-fx="fade"><text x="590" y="270" font-weight="500">There's no 199</text></g><g data-at="r2n" data-fx="fade"><text x="590" y="390" font-weight="500">Referential integrity</text><text x="590" y="442" class="ax">The customer has to exist</text></g>
<g data-at="r3" data-fx="fade"><rect x="1180" y="0" width="500" height="190" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1220" y="70" class="ax">Status</text><text x="1220" y="140">Pd</text></g></g><g data-at="r3+1.2" data-fx="fade"><circle cx="1620" cy="124" r="28" fill="var(--quiet)" /><path d="M1609.4 113.4L1630.6 134.6M1630.6 113.4L1609.4 134.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g><g data-at="r3+1.2" data-fx="fade"><text x="1180" y="270" font-weight="500">That's not on the list</text></g><g data-at="r3n" data-fx="fade"><text x="1180" y="390" font-weight="500">Domain integrity</text><text x="1180" y="442" class="ax">Only the values you allow</text></g>
<g data-at="nul" data-fx="fade"><text x="0" y="580" font-weight="500">NULL</text><text x="130" y="580">Left empty, if the company allows it, so it doesn't point anywhere</text></g>
```

Give the database a few rules, and it can turn things away. [r1] Try to save a second invoice 5003, and it says no. There's one already. [r1n] That's entity integrity. [r2] Try to save an invoice for customer {199|one ninety-nine}, and it says no. There's nobody there. [r2n] That's referential integrity. It's the one that should've caught our invoice. [r3] And if somebody types {Pd|P D} instead of the word paid, it says no, because that's not on the list. [r3n] That's domain integrity. Now, what if the customer's just left empty? [nul] That's called null, and it's up to the company. Some sales don't need a customer, so you can allow it. A null doesn't point to the wrong place. It doesn't point anywhere.

## How it got in (way)

```screen
# The rule was there, but it was turned off
svg h=560
<building x="1330" y="30" width="350" height="440" /><icon name="database" x="1505" y="200" size="110" /><text x="1505" y="530" text-anchor="middle" font-weight="500">Invoices</text>
<g data-at="scr" data-fx="fade"><icon name="monitor" x="45" y="80" size="90" /></g><g data-at="scr" data-fx="fade"><text x="0" y="230">Typed on the screen</text></g><road y="126" from="130" to="640" data-at="scr" /><g data-at="scr2" data-fx="fade"><icon name="shield-check" x="734" y="72" size="108" /><text x="734" y="230" text-anchor="middle">Rule on</text></g><g data-at="scr2+0.6" data-fx="fade"><circle cx="870" cy="126" r="30" fill="var(--quiet)" /><path d="M858.6 114.6L881.4 137.4M881.4 114.6L858.6 137.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /><text x="930" y="139">Turned away</text></g>
<g data-at="imp" data-fx="fade"><icon name="file-up" x="45" y="340" size="90" /></g><g data-at="imp" data-fx="fade"><text x="0" y="490">Loaded from a file</text></g><road y="386" from="130" to="640" class="green" data-at="imp" /><g data-at="off" data-fx="fade"><icon name="toggle-left" x="734" y="332" size="108" /><text x="734" y="490" text-anchor="middle" font-weight="500">Rule off</text></g><road y="386" from="828" to="1290" class="green" data-at="off+0.5" />
--- @test
# Don't stop at the rule, look at the rows
[left 56]
image open-gate 4:3 ;; A guard checks one driver's papers at a closed gate, while a truck drives through an open gate right behind them
[right]
list numbers
- @t1 Is there a rule?
- @t2 Is it turned on?
- @t3 Does every invoice have its customer?
```

So how did 5007 get in? Bear has that rule. [scr] If you're typing an invoice on the screen, [scr2] and you put in {199|one ninety-nine}, it stops you. [imp] But say that 5007 came in from a file. [off] Somebody turned the rule off, so the file would load faster. Then they turned it back on, and nobody looked at what got in. [test] So if you're the auditor, [t1] it's not enough to see that there's a rule. [t2] You ask if it's turned on, and if it's ever been off. [t3] And then you test the rows. Is there any invoice whose customer isn't in the customer table? Bear has eight invoices. Seven of them pass, and you've already met the other one.

## If Polar goes away (del)

```screen
# Somebody could delete the customer, too
svg h=520
<rect x="0" y="0" width="640" height="258" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Customers</text><text x="40" y="138" class="ax">CustomerID</text><text x="280" y="138" class="ax">CustomerName</text><path class="gr" d="M40 160H600" />
<text x="40" y="214">101</text><text x="280" y="214">Polar Inc.</text></g>
<rect x="980" y="0" width="700" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1020" y="68" font-weight="500">Invoices</text><text x="1020" y="138" class="ax">InvoiceID</text><text x="1242" y="138" class="ax">CustomerID</text><text x="1640" y="138" text-anchor="end" class="ax">Amount</text><path class="gr" d="M1020 160H1640" />
<text x="1020" y="214">5001</text><text x="1242" y="214">101</text><text x="1640" y="214" text-anchor="end">$12,000</text>
<text x="1020" y="282">5003</text><text x="1242" y="282">101</text><text x="1640" y="282" text-anchor="end">18,000</text></g>
<path data-at="two2" data-fx="draw" data-d="0.6" d="M662 201L958 201" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="two2" data-fx="draw" data-d="0.6" d="M662 201L958 269" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="cut" data-fx="fade"><circle cx="590" cy="201" r="28" fill="var(--quiet)" /><path d="M579.4 190.4L600.6 211.6M600.6 190.4L579.4 211.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g><g data-at="owe" data-fx="fade"><text x="980" y="420" font-weight="500">$18,000 still isn't paid</text></g>
--- @what
# Don't delete a customer who has invoices
svg h=560
<rect data-at="d3+2.5" data-fx="sweep" data-hide="1" x="1175" y="387.4" width="128.1" height="14.8" fill="var(--marker)" /><g data-at="d1" data-fx="fade"><rect x="0" y="0" width="500" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Invoices</text><text x="40" y="138" class="ax">InvoiceID</text><text x="240" y="138" class="ax">CustomerID</text><path class="gr" d="M40 160H460" /></g></g><g data-at="d1+0.8" data-fx="fade"><text x="0" y="400" font-weight="500">Delete them too</text><text x="0" y="452">$30,000 of sales is gone</text></g><g data-at="d1+0.8" data-fx="fade"><text x="0" y="504" class="ax">CASCADE</text></g>
<g data-at="d2" data-fx="fade"><rect x="590" y="0" width="500" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="630" y="68" font-weight="500">Invoices</text><text x="630" y="138" class="ax">InvoiceID</text><text x="830" y="138" class="ax">CustomerID</text><path class="gr" d="M630 160H1050" />
<text x="630" y="214">5001</text>
<text x="630" y="282">5003</text></g>
</g><g data-at="d2+0.8" data-fx="fade"><text x="590" y="400" font-weight="500">Leave them blank</text><text x="590" y="452">Who owes you $18,000?</text></g><g data-at="d2+0.8" data-fx="fade"><text x="590" y="504" class="ax">SET NULL</text></g>
<g data-at="d3" data-fx="fade"><rect x="1180" y="0" width="500" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1220" y="68" font-weight="500">Invoices</text><text x="1220" y="138" class="ax">InvoiceID</text><text x="1420" y="138" class="ax">CustomerID</text><path class="gr" d="M1220 160H1640" />
<text x="1220" y="214">5001</text><text x="1420" y="214">101</text>
<text x="1220" y="282">5003</text><text x="1420" y="282">101</text></g>
</g><g data-at="d3+0.8" data-fx="fade"><text x="1180" y="400" font-weight="500">Refuse</text><text x="1180" y="452">Polar stays, marked inactive</text></g><g data-at="d3+0.8" data-fx="fade"><text x="1180" y="504" class="ax">RESTRICT</text></g>
```

There's another way to make an orphan. Somebody could delete the customer. [two2] Polar has two invoices, for $30,000, [owe] and it still owes $18,000 of that. [cut] So if you delete Polar, what should happen to those two? [what] You get to decide that ahead of time. [d1] The database could delete the invoices, too. But then $30,000 of sales is gone, and nobody can see that it was ever there. [d2] It could leave them, with the customer blank. But then somebody owes you $18,000, and you don't know who. [d3] Or it could refuse. That's the one you want. You don't delete a customer who has invoices. You mark them inactive, and the history stays where it is.

## The same store, twice (dup)

```screen
# Two good numbers, and only one Polar
svg h=600
<rect x="0" y="0" width="1060" height="326" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="nat" data-fx="sweep" data-hide="1" x="835.8" y="201.4" width="189.2" height="14.8" fill="var(--marker)" /><rect data-at="nat" data-fx="sweep" data-hide="1" x="835.8" y="275.4" width="189.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Customers</text><text x="40" y="138" class="ax">CustomerID</text><text x="280" y="138" class="ax">CustomerName</text><text x="580" y="138" class="ax">CreditLimit</text><text x="1020" y="138" text-anchor="end" class="ax">TaxID</text><path class="gr" d="M40 160H1020" />
<g data-at="a" data-fx="fade"><text x="40" y="214">101</text><text x="280" y="214">Polar Inc.</text><text x="580" y="214">$50,000</text><text x="1020" y="214" text-anchor="end">36-2204417</text></g>
<g data-at="b" data-fx="fade"><text x="40" y="288">106</text><text x="280" y="288">Polar Inc.</text><text x="580" y="288">50,000</text><text x="1020" y="288" text-anchor="end">36-2204417</text></g></g>
<g data-at="sur" data-fx="fade"><text x="0" y="440" font-weight="500">Surrogate key</text><text x="300" y="440">A number that the system makes up</text></g><g data-at="nat" data-fx="fade"><text x="0" y="510" font-weight="500">Natural key</text><text x="300" y="510">A number from outside, like a tax ID</text></g><g data-at="uni" data-fx="fade"><text x="0" y="580" font-weight="500">Alternate key</text><text x="300" y="580">It could've been the key, so don't let it repeat</text></g><g data-at="lim" data-fx="fade"><text x="1140" y="206" font-weight="500">Two limits, one customer</text><text x="1140" y="258" class="ax">Polar can owe $100,000</text></g>
```

And here's something that a good key won't catch. [a] This is Polar, customer {101|one oh one}. [b] Now say that somebody sets it up again, as {106|one oh six}. Neither number's blank, and neither one repeats, so the database is happy. [lim] But now Polar can owe you twice as much as you meant to allow. [sur] The system made those numbers up, so they can't tell you that it's the same company. That's a surrogate key. [nat] The tax ID can, because it comes from outside. That's a natural key. [uni] And since you could've used it as the key, it's an alternate key. So you add one more rule. No two customers can have the same tax ID.

## What to look for (recap)

```screen
# Does the number point to somebody?
recap
- @p1 Primary key | Names one row, and never repeats
- @p2 Foreign key | Points to a row in another table
- @p3 Composite key | Two or more fields name a row
- @p4 Orphan | Points to nobody
```

So here's what to look for. [p1] A primary key names one row, so it can't repeat. [p2] A foreign key points to a row in another table, and it can repeat all it wants. [p3] Sometimes it takes more than one field to name a row. [p4] And an orphan points to somebody who isn't there. To find one, don't read the rule. Test the rows.

## One from the book (question)

Now you try one, from the chapter. This time, it's Polar's own orders, and Polar has decided that some of them don't need a customer. One thing on the list breaks the rule. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Follow each number, and see who's there
answers
- @x1 A customer account with no orders in the past two years ;; A customer doesn't need an order
- @x2 An order for a walk-in cash sale with a NULL CustomerID ;; This company allows it
- @ok An order whose CustomerID matches no customer record ;; It points to somebody who isn't there
- @x3 Forty orders that all carry the same CustomerID ;; A foreign key can repeat
```

Follow each number, and see if there's somebody at the end of it. [ok] An order whose customer number matches no customer record is an orphan. That's your answer. [x1] The customer with no orders is fine. The rule only goes one way. An order needs its customer, but a customer doesn't need an order. [x2] The walk-in sale has a null there, and Polar has decided to allow that. It isn't pointing to the wrong customer. It isn't pointing at all. [x3] And 40 orders with the same customer number? That's just a good customer.

## Where to go next (outro)

So the primary key names the row, the foreign key points to it, and somebody has to check that it got there. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll go back to the spreadsheet that Bear used before it had tables, where one customer has two different credit limits. [date] See you there.
