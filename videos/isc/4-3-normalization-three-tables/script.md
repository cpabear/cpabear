---
number: 4.3
title: One spreadsheet becomes // three tables: normalization
subtitle: And then a fourth, so every fact is written down once
bear: pie
question: MCQ-ISC-00204
---

## How much can Polar owe? (hook)

```screen
# The same sheet gives you two limits for Polar
svg h=620
<g data-at="sheet" data-fx="fade"><rect x="0" y="0" width="1680" height="514" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="lim1" data-fx="sweep" data-hide="1" x="671" y="201.4" width="132.1" height="14.8" fill="var(--marker)" /><rect data-at="lim2" data-fx="sweep" data-hide="1" x="671" y="369.4" width="113.9" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="56" y="68" font-weight="500">Bear Co., invoices</text><text x="56" y="138" class="ax">Invoice</text><text x="286" y="138" class="ax">Customer</text><text x="676" y="138" class="ax">Credit limit</text><text x="986" y="138" class="ax">What they bought</text><path class="gr" d="M56 160H1624" />
<text x="56" y="214">5001</text><text x="286" y="214">Polar Inc.</text><text x="676" y="214">$40,000</text><text x="986" y="214">Trail Tent, 20; Camp Stove, 50</text>
<text x="56" y="298">5002</text><text x="286" y="298">Grizzly Inc.</text><text x="676" y="298">60,000</text><text x="986" y="298">Trail Tent, 60; Sleeping Bag, 140</text>
<text x="56" y="382">5003</text><text x="286" y="382">Polar Inc.</text><text x="676" y="382">50,000</text><text x="986" y="382">Trail Tent, 30; Sleeping Bag, 40</text>
<text x="56" y="466">5006</text><text x="286" y="466">Kodiak Partners</text><text x="676" y="466">20,000</text><text x="986" y="466">Sleeping Bag, 20; Camp Stove, 50</text></g>
</g><g data-at="which" data-fx="fade"><text x="0" y="602" font-weight="500">One customer, and two answers</text></g>
```

[sheet] This is the spreadsheet that Bear Co. used before it had a database. There's a row for each invoice, and everything's on it. Now Polar wants more tents, and with this order, it would owe $45,000. Is that too much? [lim1] This row says the limit's $40,000, so it is. [lim2] And this row says $50,000, so it isn't. [which] Which one's right? The sheet can't tell you. Nobody did anything strange here. Somebody raised the limit, typed it into the newest row, and went home. [title] In this video, you'll take this one sheet apart, a step at a time. It turns into three tables, and then a fourth, until every fact is written down just once.

## Three ways it goes wrong (wrong)

```screen
# A customer's limit is stuck to an invoice
svg h=670
<rect x="0" y="0" width="860" height="654" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="up" data-fx="sweep" data-hide="1" x="711.1" y="333.4" width="113.9" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Bear Co., invoices</text><text x="40" y="138" class="ax">Invoice</text><text x="250" y="138" class="ax">Customer</text><text x="820" y="138" text-anchor="end" class="ax">Credit limit</text><path class="gr" d="M40 160H820" />
<text x="40" y="214">5001</text><text x="250" y="214">Polar Inc.</text><text x="820" y="214" text-anchor="end">$40,000</text>
<text x="40" y="346">5003</text><text x="250" y="346">Polar Inc.</text><text x="820" y="346" text-anchor="end">50,000</text>
<text x="40" y="478">5006</text><text x="250" y="478">Kodiak Partners</text><text x="820" y="478" text-anchor="end">20,000</text></g>
<g data-at="de" data-fx="fade"><path d="M40 466H820" stroke="var(--quiet)" stroke-width="4" /></g><g data-at="in" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="250" y="606" class="ax">Sun Bear Sporting</text></g></g>
<path data-at="up" data-fx="draw" data-d="0.6" d="M884 334H944" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="up" data-fx="fade"><text x="976" y="346" font-weight="500">Change one row, and miss the other</text></g><g data-at="upn" data-fx="fade"><text x="976" y="396" class="ax">Update anomaly</text></g>
<path data-at="de" data-fx="draw" data-d="0.6" d="M884 466H944" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="de" data-fx="fade"><text x="976" y="478" font-weight="500">Delete the invoice, and lose the limit</text></g><g data-at="den" data-fx="fade"><text x="976" y="528" class="ax">Delete anomaly</text></g>
<path data-at="in" data-fx="draw" data-d="0.6" d="M884 594H944" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="in" data-fx="fade"><text x="976" y="606" font-weight="500">No invoice yet, so there's no row</text></g><g data-at="inn" data-fx="fade"><text x="976" y="656" class="ax">Insert anomaly</text></g>
--- @one
# Write it down once, and there's one place to change it
[left 50]
image address-books 4:3 ;; Three address books lie open to the same person, and only one of them has the old phone number crossed out
[right]
list plain
- @nf Normalization ;; Take a table apart, so each fact is there once
- @fm Normal forms ;; First, second, and third
```

That's one of three things that go wrong with a sheet like this. [up] You change one row and miss the other. [upn] That's an update anomaly. [de] Now say that invoice 5006 was a mistake, so you delete the row. Kodiak doesn't have another one. So you've lost Kodiak's credit limit, too. [den] That's a delete anomaly. [in] And Sun Bear Sporting was just approved, but it hasn't bought anything. Where do you put it? There's no invoice, so there's no row. [inn] That's an insert anomaly. All three come from the same mistake. The limit's a fact about the customer, and we've been writing it on the invoice. [one] It's like having your friend's number in three address books. [nf] The cure is called normalization. You take the table apart, until each fact has one home. [fm] And you do it in three steps, called the first, second, and third normal forms.

## First, one thing in each box (first)

```screen
# First normal form: one value in each box
svg h=690
<g data-at="cell" data-fx="fade"><text x="0" y="56" font-weight="500">Two products in one box</text></g><g data-at="rows" data-fx="fade"><text x="760" y="56" font-weight="500">A row for each one</text></g>
<rect x="0" y="100" width="540" height="362" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="cell" data-fx="sweep" data-hide="1" x="195" y="231.4" width="241.7" height="14.8" fill="var(--marker)" /><rect data-at="cell+0.4" data-fx="sweep" data-hide="1" x="195" y="291.4" width="264.3" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="168" class="ax">Invoice</text><text x="200" y="168" class="ax">What they bought</text><path class="gr" d="M40 190H500" />
<text x="40" y="244">5001</text><text x="200" y="244">Trail Tent, 20;</text>
<text x="200" y="304">Camp Stove, 50</text>
<text x="40" y="364">5002</text><text x="200" y="364">Trail Tent, 60;</text>
<text x="200" y="424">Sleeping Bag, 140</text></g>
<g data-at="rows" data-fx="fade"><rect x="760" y="100" width="920" height="362" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="key" data-fx="sweep" data-hide="1" x="795" y="231.4" width="84.7" height="14.8" fill="var(--marker)" /><rect data-at="key+0.3" data-fx="sweep" data-hide="1" x="1000" y="231.4" width="66" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="800" y="168" class="ax">InvoiceID</text><text x="1005" y="168" class="ax">ProductID</text><text x="1219" y="168" class="ax">ProductName</text><text x="1640" y="168" text-anchor="end" class="ax">Quantity</text><path class="gr" d="M800 190H1640" />
<text x="800" y="244">5001</text><text x="1005" y="244">201</text><text x="1219" y="244">Trail Tent</text><text x="1640" y="244" text-anchor="end">20</text>
<text x="800" y="304">5001</text><text x="1005" y="304">203</text><text x="1219" y="304">Camp Stove</text><text x="1640" y="304" text-anchor="end">50</text>
<text x="800" y="364">5002</text><text x="1005" y="364">201</text><text x="1219" y="364">Trail Tent</text><text x="1640" y="364" text-anchor="end">60</text>
<text x="800" y="424">5002</text><text x="1005" y="424">202</text><text x="1219" y="424">Sleeping Bag</text><text x="1640" y="424" text-anchor="end">140</text></g>
</g><road y="304" from="566" to="736" class="green" data-at="rows" />
<g data-at="cols" data-fx="fade"><text x="0" y="610" class="ax">Product1, Product2, Product3</text><text x="0" y="662">Still two products in one row</text></g><g data-at="key" data-fx="fade"><text x="760" y="610" font-weight="500">Key: the invoice and the product</text></g>
```

Start with what they bought. [cell] This one box says tents, 20, and stoves, 50. That's too much for one box. You can't sort it, and you can't add up the tents. So first normal form says, one value in each box. [rows] You give each product a row of its own, and you copy the customer and the limit onto every one. [cols] What you don't do is add columns called product 1, product 2, and product 3. That's the same trouble turned sideways, and sooner or later somebody buys four. [key] And every row needs a key. The invoice number won't do anymore, because 5001 is on two rows now. So it takes the invoice and the product together.

## Second, the whole key (second)

```screen
# Second normal form: does it need the whole key?
svg h=580
<text x="500" y="40" text-anchor="middle" font-weight="500">InvoiceID</text><text x="1180" y="40" text-anchor="middle" font-weight="500">ProductID</text><g data-at="wh" data-fx="fade"><path d="M604 28H1072" stroke="var(--green)" stroke-width="5" /><text x="840" y="8" text-anchor="middle"></text></g>
<path data-at="wh+0.5" data-fx="draw" data-d="0.6" d="M840 32V290" fill="none" stroke="var(--green)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="qty" data-fx="fade"><text x="840" y="350" text-anchor="middle">Quantity</text><text x="840" y="400" text-anchor="middle">UnitPrice</text></g>
<path data-at="pn" data-fx="draw" data-d="0.6" d="M1200 62L1420 290" fill="none" stroke="var(--road)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="pn" data-fx="fade"><text x="1440" y="350" text-anchor="middle">ProductName</text></g>
<path data-at="cu" data-fx="draw" data-d="0.6" d="M480 62L260 290" fill="none" stroke="var(--road)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="cu" data-fx="fade"><text x="240" y="350" text-anchor="middle">CustomerID</text><text x="240" y="400" text-anchor="middle">CustomerName</text><text x="240" y="450" text-anchor="middle">CreditLimit</text></g>
<g data-at="wh2" data-fx="fade"><text x="840" y="550" text-anchor="middle" font-weight="500">The whole key</text></g><g data-at="pn" data-fx="fade"><text x="1440" y="550" text-anchor="middle" font-weight="500">Only part of it</text></g><g data-at="cu" data-fx="fade"><text x="240" y="550" text-anchor="middle" font-weight="500">Only part of it</text></g>
--- @cut
# One sheet is now three tables
svg h=560
<g data-at="c1" data-fx="fade"><rect x="0" y="0" width="440" height="360" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="c1+1" data-fx="sweep" data-hide="1" x="35" y="133.4" width="174.9" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="66" font-weight="500">Invoices</text><path class="gr" d="M40 92H400" /><text x="40" y="146">InvoiceID</text><text x="40" y="204">CustomerID</text><text x="40" y="262">CustomerName</text><text x="40" y="320">CreditLimit</text></g><text x="0" y="416" class="ax">4 rows</text></g><g data-at="c2" data-fx="fade"><rect x="620" y="0" width="440" height="360" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="c2+1" data-fx="sweep" data-hide="1" x="655" y="133.4" width="174.9" height="14.8" fill="var(--marker)" /><rect data-at="c2+1" data-fx="sweep" data-hide="1" x="655" y="191.4" width="182.8" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="660" y="66" font-weight="500">InvoiceLines</text><path class="gr" d="M660 92H1020" /><text x="660" y="146">InvoiceID</text><text x="660" y="204">ProductID</text><text x="660" y="262">Quantity</text><text x="660" y="320">UnitPrice</text></g><text x="620" y="416" class="ax">8 rows</text></g><g data-at="c3" data-fx="fade"><rect x="1240" y="0" width="440" height="260" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="c3+1" data-fx="sweep" data-hide="1" x="1275" y="133.4" width="182.8" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="1280" y="66" font-weight="500">Products</text><path class="gr" d="M1280 92H1640" /><text x="1280" y="146">ProductID</text><text x="1280" y="204">ProductName</text></g><text x="1240" y="316" class="ax">3 rows</text></g>
<path data-at="ln" data-fx="draw" data-d="0.6" d="M456 133H604" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="ln" data-fx="draw" data-d="0.6" d="M1076 191L1224 137" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="pr" data-fx="fade"><text x="620" y="500" font-weight="500">UnitPrice</text><text x="812" y="500">What Bear charged that day</text></g>
```

But look at what we just did. There used to be four rows, and now there are eight. Polar's limit is on four of them. So it got worse, and that's fine, because we aren't done. For each column, ask what you'd need to know to fill it in. [wh] How many tents did they buy? [qty] You'd need the invoice and the product. [wh2] That's the whole key. [pn] What's the product called? You only need the product number. [cu] And who's the customer? You only need the invoice. Those two depend on part of the key, so that's called a partial dependency. Second normal form says you can't have any. [cut] So they move out. [c1] What depends on the invoice goes in one table. [c2] What needs both stays here. [c3] And what depends on the product gets a table of its own. [ln] The keys tie them back together, so you haven't lost anything. [pr] Why does the price stay in the middle? Because it's what Bear charged that day. If the price of a tent goes up next month, the old invoices shouldn't change.

## Third, nothing but the key (third)

```screen
# Third normal form: does it go through something else?
svg h=560
<text x="78" y="150" text-anchor="middle" font-weight="500">InvoiceID</text><g data-at="to1" data-fx="fade"><text x="785" y="150" text-anchor="middle" font-weight="500">CustomerID</text></g><road y="138" from="195" to="645" data-at="to1" /><g data-at="to2" data-fx="fade"><text x="1548" y="122" text-anchor="middle" font-weight="500">CustomerName</text><text x="1548" y="176" text-anchor="middle" font-weight="500">CreditLimit</text></g><road y="138" from="925" to="1376" class="green" data-at="to2" />
<g data-at="skip" data-fx="fade"><text x="0" y="356">The limit belongs to the customer, not to the invoice</text></g>
<g data-at="skip2" data-fx="fade"><text x="0" y="440" font-weight="500">Transitive dependency</text><text x="425" y="440">One field depends on another that isn't the key</text></g>
--- @split
# The customer gets a table, and that makes four
svg h=560
<g data-at="f1" data-fx="fade"><rect x="0" y="0" width="360" height="302" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="f1+1" data-fx="sweep" data-hide="1" x="35" y="133.4" width="213.4" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="66" font-weight="500">Customers</text><path class="gr" d="M40 92H320" /><text x="40" y="146">CustomerID</text><text x="40" y="204">CustomerName</text><text x="40" y="262">CreditLimit</text></g><text x="0" y="358" class="ax">3 rows</text></g><g data-at="f2" data-fx="fade"><rect x="440" y="0" width="360" height="244" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="f2+1" data-fx="sweep" data-hide="1" x="475" y="133.4" width="174.9" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="480" y="66" font-weight="500">Invoices</text><path class="gr" d="M480 92H760" /><text x="480" y="146">InvoiceID</text><text x="480" y="204">CustomerID</text></g><text x="440" y="300" class="ax">4 rows</text></g><g data-at="split" data-fx="fade"><rect x="880" y="0" width="360" height="360" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="920" y="66" font-weight="500">InvoiceLines</text><path class="gr" d="M920 92H1200" /><text x="920" y="146">InvoiceID</text><text x="920" y="204">ProductID</text><text x="920" y="262">Quantity</text><text x="920" y="320">UnitPrice</text></g><text x="880" y="416" class="ax">8 rows</text></g><g data-at="split" data-fx="fade"><rect x="1320" y="0" width="360" height="244" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1360" y="66" font-weight="500">Products</text><path class="gr" d="M1360 92H1640" /><text x="1360" y="146">ProductID</text><text x="1360" y="204">ProductName</text></g><text x="1320" y="300" class="ax">3 rows</text></g>
<path data-at="f3" data-fx="draw" data-d="0.6" d="M424 191L376 137" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="f3+0.4" data-fx="draw" data-d="0.6" d="M816 133L864 133" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="f3+0.8" data-fx="draw" data-d="0.6" d="M1256 191L1304 137" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="f3" data-fx="fade"><text x="440" y="420" font-weight="500">The number stays</text><text x="440" y="472" class="ax">It points to the customer</text></g>
```

So that's three tables, and there's one more step. Look at the invoices. The key's just one number now, so nothing can depend on part of it. But the credit limit is still in there. How does an invoice tell you the credit limit? [to1] It tells you which customer, [to2] and the customer tells you the limit. [skip] So the limit doesn't really belong to the invoice. [skip2] When a field gets to the key by going through another field, that's a transitive dependency. Third normal form says you can't have those, either. [split] So we make one more cut. [f1] The name and the limit go to a table of customers. [f2] The invoice keeps only the customer's number. [f3] And that's the foreign key from the last video. That's three tables after the second step, and four after the third.

## Somebody has to pick (pick)

```screen
# All three problems are gone
svg h=600
<rect x="0" y="0" width="900" height="500" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="pick" data-fx="sweep" data-hide="1" x="732.9" y="201.4" width="132.1" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Customers</text><text x="40" y="138" class="ax">CustomerID</text><text x="280" y="138" class="ax">CustomerName</text><text x="860" y="138" text-anchor="end" class="ax">CreditLimit</text><path class="gr" d="M40 160H860" />
<text x="40" y="214">101</text><text x="280" y="214">Polar Inc.</text><text x="860" y="214" text-anchor="end">$50,000</text>
<text x="40" y="294">102</text><text x="280" y="294">Grizzly Inc.</text><text x="860" y="294" text-anchor="end">60,000</text>
<text x="40" y="374">104</text><text x="280" y="374">Kodiak Partners</text><text x="860" y="374" text-anchor="end">20,000</text>
<g data-at="add" data-fx="fade"><text x="40" y="454">105</text><text x="280" y="454">Sun Bear Sporting</text></g></g>

<g data-at="pick" data-fx="fade"><text x="990" y="70" font-weight="500">Change it once</text><text x="990" y="122" class="ax">The credit file says $50,000</text></g>
<g data-at="add" data-fx="fade"><text x="990" y="230" font-weight="500">Add a customer who hasn't bought</text><text x="990" y="282" class="ax">They don't need an invoice</text></g>
<g data-at="del" data-fx="fade"><text x="990" y="390" font-weight="500">Delete invoice 5006</text><text x="990" y="442" class="ax">Kodiak's still here</text></g>
```

Now watch what that does. Polar has one row, so there's room for one limit. Is it $40,000, or $50,000? Splitting the table won't tell you that. But now you can't have both, so somebody has to go and find out. [pick] Bear's credit file says $50,000. And the next time it changes, there's only one place to change it. [add] Sun Bear Sporting can go on the list, with no invoice at all. [del] And if you delete invoice 5006, Kodiak's still here.

## Did you lose anything? (back)

```screen
# Put it back together, and nothing's missing
svg h=600
<g data-at="parts" data-fx="fade"><text x="0" y="46">Customers</text><rect x="270" y="18" width="28" height="36" rx="3" fill="var(--road)" /><rect x="306" y="18" width="28" height="36" rx="3" fill="var(--road)" /><rect x="342" y="18" width="28" height="36" rx="3" fill="var(--road)" /></g>
<g data-at="parts" data-fx="fade"><text x="0" y="144">Invoices</text><rect x="270" y="116" width="28" height="36" rx="3" fill="var(--road)" /><rect x="306" y="116" width="28" height="36" rx="3" fill="var(--road)" /><rect x="342" y="116" width="28" height="36" rx="3" fill="var(--road)" /><rect x="378" y="116" width="28" height="36" rx="3" fill="var(--road)" /></g>
<g data-at="parts" data-fx="fade"><text x="0" y="242">Products</text><rect x="270" y="214" width="28" height="36" rx="3" fill="var(--road)" /><rect x="306" y="214" width="28" height="36" rx="3" fill="var(--road)" /><rect x="342" y="214" width="28" height="36" rx="3" fill="var(--road)" /></g>
<g data-at="parts" data-fx="fade"><text x="0" y="340">InvoiceLines</text><rect x="270" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="306" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="342" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="378" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="414" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="450" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="486" y="312" width="28" height="36" rx="3" fill="var(--road)" /><rect x="522" y="312" width="28" height="36" rx="3" fill="var(--road)" /></g>
<road y="180" from="620" to="980" class="green" data-at="join" /><g data-at="join" data-fx="fade"><rect x="1040" y="16" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="58" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="100" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="142" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="184" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="226" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="268" width="640" height="28" rx="3" fill="var(--road)" /><rect x="1040" y="310" width="640" height="28" rx="3" fill="var(--road)" /></g><g data-at="loss" data-fx="fade"><text x="1040" y="420" font-weight="500">Lossless</text><text x="1040" y="470">The same 8 rows come back</text></g>
<g data-at="aud" data-fx="fade"><text x="0" y="580" font-weight="500">For an auditor</text><text x="270" y="580">The same fact on a lot of rows is where you look</text></g>
```

There's one more thing to check. You've cut up a table, so did you drop anything? [parts] That one sheet gave you three customers, four invoices, three products, and eight lines. [join] Match them up again on their keys, and you should get the same eight rows, with Polar's limit fixed. [loss] If you do, the split is called lossless. If a row's missing, or there's one that was never there, you cut it in the wrong place. [aud] And if you're the auditor, turn it around. When you see the same fact on a lot of rows, that's where you look, because sooner or later two of them won't match.

## One sentence (recap)

```screen
# The key, the whole key, and nothing but the key
recap
- @n1 First normal form | One value in each box, and a key
- @n2 Second normal form | It needs the whole key
- @n3 Third normal form | It needs nothing but the key
```

There's an old way to remember this, and it sounds like what you'd say in court. Every fact depends on the key, the whole key, and nothing but the key. [n1] For first normal form, there's one value in each box, and a key for each row. [n2] For second, a field needs the whole key, and not just part of it. [n3] And for third, it needs nothing but the key. So go in order, and stop at the first one that fails.

## One from the book (question)

Here's one from the chapter, with a table of employees at Kodiak Corp. Take the steps in order, and see where it breaks. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The department's name goes through its number
svg h=520
<g data-at="k1" data-fx="fade"><text x="0" y="50" font-weight="500">First</text><text x="180" y="50">One value in each box</text><text x="760" y="50">Yes</text></g><g data-at="k2" data-fx="fade"><text x="0" y="120" font-weight="500">Second</text><text x="180" y="120">The whole key</text><text x="760" y="120">Yes</text></g><g data-at="k3" data-fx="fade"><text x="0" y="190" font-weight="500">Third</text><text x="180" y="190">Nothing but the key</text></g><g data-at="k5+1" data-fx="fade" data-hide="1"><text x="760" y="190" font-weight="500">No</text></g>
<g data-at="k3" data-fx="fade"><text x="100" y="400" text-anchor="middle" font-weight="500">EmployeeID</text></g><g data-at="k4" data-fx="fade"><text x="791" y="400" text-anchor="middle" font-weight="500">DepartmentID</text></g><road y="388" from="240" to="634" data-at="k4" /><g data-at="k5" data-fx="fade"><text x="1531" y="400" text-anchor="middle" font-weight="500">DepartmentName</text></g><road y="388" from="948" to="1342" class="green" data-at="k5" />
--- @choices
# It breaks at the third step
answers
- @x1 None, because DepartmentName is a foreign key and may repeat ;; DepartmentID is the foreign key
- @x2 First normal form, because DepartmentName repeats on many rows ;; Each box has one value
- @x3 Second normal form, because DepartmentName depends on part of the key ;; The key has only one part
- @ok Third normal form, because DepartmentName depends on DepartmentID
```

Take them in order. [k1] Does every box have one value? Yes, it says so. That's first. [k2] Does anything depend on part of the key? It can't. The key's one field, so it doesn't have parts. That's second. [k3] Does anything go through a field that isn't the key? [k4] The employee tells you the department's number, [k5] and the number tells you its name. So yes, and that breaks the third one. [choices] [ok] Third normal form is your answer. [x1] The foreign key is the department's number, and not its name. The name just came along with it. [x2] The name is on a lot of rows, but first normal form doesn't look down the rows. It looks inside each box. [x3] And there's no part of a key to depend on, when the key is one field.

## Where to go next (outro)

So you ask what each fact is really about, and you put it there, once. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll open the database that Polar buys things with, hold it up against its own rules, and find six things wrong. [date] See you there.
