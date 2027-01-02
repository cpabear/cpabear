---
number: 4.3
title: One spreadsheet becomes // three tables: normalization
subtitle: And then a fourth, so every fact is written down once
bear: pie
spoken: shine
---

## How much can Polar owe? (hook)

```screen
# __@ti1* Normalization__: write each fact down once
cards h=270
- @a ![spreadsheet] One big sheet ;; The same facts, __@a2=yellow again and again__
- @b ![each-thing-one-drawer] Several tables ;; __@b2 Each fact__ has one home
--- @sheet
# Bear Co. kept __@ti2 everything on one sheet__
table Invoice | <Customer | Limit | <What they bought
- @row 5001 | <@row Polar Inc. | @row $40,000 | <@row Tents, stoves
- @row 5002 | <@row Grizzly Inc. | @row 60,000 | <@row Tents, bags
- @row 5003 | <@row Polar Inc. | @row 50,000 | <@row Tents, bags
- @row 5006 | <@row Kodiak Partners | @row 20,000 | <@row Bags, stoves
--- @ord
# Can Polar Inc. buy __@ti3 more tents__?
[left 36]
image shrug 1:1 w=430
[right]
table Polar Inc. | Amount | <Is it too much?
- @owe It would owe | @owe ((@owe2=black $45,000)) | <
- @lim1 The limit on 5001 | @lim1 __@lm1=yellow $40,000__ | <@lim1b __@lim1c=yellow Yes__
- @lim2 The limit on __@raz=yellow 5003__ | @lim2 __@lm2=yellow $50,000__ | <@lim2b __@lim2c No__
text @which Which one is right? __@wh2=yellow The sheet can't tell you__
```

[ti1] Normalization means that you write each fact down once. [a] You start with one big sheet, which says [a2] the same things over and over. [b] And you end with several tables, where [b2] each fact has one home. Why bother? [sheet] This is the spreadsheet that Bear Co. used before it had a database. [row] There's a row for each invoice, and [ti2] everything's on it. [ord] Now Polar wants [ti3] more tents. [owe] With this order, it would owe [owe2] $45,000. Is that too much? [lim1] This row says the limit's [lm1] $40,000, [lim1b] [lim1c] so it is. [lim2] And this row says [lm2] $50,000, [lim2b] [lim2c] so it isn't. [which] Which one's right? [wh2] The sheet can't tell you. Nobody did anything strange here. [raz] Somebody raised the limit, typed it into the newest row, and went home. [title] In this video, we'll see [wrong] three things that go wrong with a sheet like this. Then we'll take it apart, with [first] the first normal form, [second] the second, [third] and the third. After that, [pick] we'll see if the trouble is gone, [back] and if anything got lost. Last, [try] we'll do it all again, with a bike shop.

## Three ways it goes wrong (wrong)

```screen
# Change one row, and __@ti1=yellow miss the other__
table Invoice | <Customer | Limit
- @s1 5001 | <@s1 Polar Inc. | @s1 __@up2=yellow $40,000__
- @s1 5003 | <@s1 Polar Inc. | @s1 __@up1 50,000__
text @upn __@upn2* Update anomaly__
--- @de
# Delete an invoice, and __@ti2=yellow lose the limit__
table Invoice | <Customer | Limit
- @de 5006, __@de1=yellow deleted__ | <@de Kodiak Partners | @de __@de2=yellow 20,000__
text @den __@den2* Delete anomaly__
--- @in
# No invoice yet, so __@ti3=yellow there's no row__
table Invoice | <Customer | Limit
- @in __@in2=yellow None__ | <@in Sun Bear Sporting | @in __@in3=yellow Where does it go?__
text @inn __@inn2* Insert anomaly__
--- @all
# The limit is a fact about __@ti4 the customer__
[left 46]
image copies-everywhere 1:1 w=500
[right]
list plain
- @al1 But it's written __@al2=yellow on the invoice__
- @one So it's in __@one2=yellow several places__
--- @nf
# The cure: give __@ti5 each fact one home__
[left 40]
image each-thing-one-drawer 1:1 w=450
[right]
list plain
- @nf1 __@nf2* Normalization__ ;; Take the table apart
- @fm __@fm2* Normal forms__ ;; The first, the second, and the third
```

That's one of three things that go wrong with a sheet like this. [s1] You change [up1] one row and [up2] [ti1] miss the other. [upn] That's [upn2] an update anomaly. [de] Now say that invoice 5006 was a mistake, so you [de1] delete the row. Kodiak doesn't have another one. So you've [ti2] lost [de2] Kodiak's credit limit, too. [den] That's [den2] a delete anomaly. [in] And Sun Bear Sporting was just approved, but it [in2] hasn't bought anything. [in3] Where do you put it? There's no invoice, so [ti3] there's no row. [inn] That's [inn2] an insert anomaly. [all] All three come from the same mistake. The limit's a fact about [ti4] the customer, [al1] and we've been writing it [al2] on the invoice. [one] It's like having your friend's number in [one2] three address books. [nf] [nf1] The cure is called [nf2] normalization. You take the table apart, until each fact has [ti5] one home. [fm] And you do it in three steps, called the first, second, and third [fm2] normal forms.

## First, one thing in each box (first)

```screen
# First normal form: __@ti1 one value__ in each box
[left 58]
table Invoice | <What they bought
- @cell 5001 | <@cell __@cel2=yellow Tents, 20; stoves, 50__
- @cell 5002 | <@cell Tents, 60; sleeping bags, 140
text @sor You __@sor2=yellow can't add up__ the tents
[right]
image one-cell-one-item 1:1 w=460
--- @rows
# Give each product __@ti2 a row of its own__
table Invoice | <Customer | Limit | <Product | Quantity
- @rw 5001 | <@rw __@cp Polar Inc.__ | @rw __@cp $40,000__ | <@rw __@rw2 Tents__ | @rw 20
- @rw 5001 | <@rw __@cp Polar Inc.__ | @rw __@cp 40,000__ | <@rw __@rw2 Stoves__ | @rw 50
--- @cols
# Don't add __@ti3=yellow more columns__
table Invoice | <Product 1 | <Product 2 | <Product 3
- @co1 5001 | <@co1 Tents | <@co1 Stoves | <@co1
- @co1 5002 | <@co1 Tents | <@co1 Sleeping bags | <@co1
text @co2 The same trouble, sideways: somebody __@co3=yellow buys four__
--- @key
# And every row needs __@ti4 a key__
table Invoice | <Product | Quantity
- @ky __@ky1=yellow 5001__ | <@ky __@ky2 Tents__ | @ky 20
- @ky __@ky1=yellow 5001__ | <@ky __@ky2 Stoves__ | @ky 50
text @ky3 The key is __@ky4* the invoice and the product__, together
--- @wd
# __@ti5 Two words__ for the exam
buckets
- @at __@at2* Atomic__ ;; One value in each box
  - @at3 "Tents"
- @rg __@rg2=yellow* Repeating group__ ;; The same kind of column, again and again
  - @rg3 Product 1, product 2, product 3
```

Start with what they bought. [cell] This one box says [cel2] tents, 20, and stoves, 50. That's too much for one box. You can't sort it, [sor] and you [sor2] can't add up the tents. So first normal form says, [ti1] one value in each box. [rows] [rw] You give each product [ti2] [rw2] a row of its own, and you copy [cp] the customer and the limit onto every one. [cols] [co1] What you don't do is add [ti3] columns called product 1, product 2, and product 3. [co2] That's the same trouble turned sideways, and sooner or later somebody [co3] buys four. [key] And every row needs [ti4] a key. [ky] The invoice number won't do anymore, because [ky1] 5001 is on two rows now. [ky3] So it takes the invoice [ky2] and the product [ky4] together. [pause 0.8] [wd] The exam has [ti5] two words for this. [at] When a box holds [at3] just one value, that value is [at2] atomic. [rg] And when you see [rg3] product 1, product 2, product 3, that's called [rg2] a repeating group. First normal form doesn't allow one.

## Second, the whole key (second)

```screen
# It got __@ti1=yellow worse__, and that's fine
[left 38]
image spreadsheet 1:1 w=430
[right]
table  | Before | After
- @be Rows in the sheet | @be ((@be1=black 4)) | @be2 ((@be3 8))
- @li Rows with Polar Inc.'s limit | @li 2 | @li ((@li2 4))
--- @ask
# What do you need to know, __@ti2 to fill it in__?
table The column | <What you need | <So it needs
- @wh Quantity | <@qty __@qt2 The invoice and the product__ | <@wh2 __@wh3* The whole key__
- @pn Product name | <@pn1 Only __@pn2 the product__ | <@pn3 __@pn4=yellow* Part of it__
- @cu Customer, and limit | <@cu1 Only __@cu2 the invoice__ | <@cu3 __@cu4=yellow* Part of it__
text @pd __@pd2=yellow* Partial dependency__: second normal form doesn't allow any
--- @cut
# Now it's __@ti3 three tables__
svg h=470
<g data-at="ct1"><rect x="0" y="0" width="450" height="356" fill="var(--track)" /><text x="32" y="62" font-weight="500">Invoices</text><text x="32" y="130" hl="ln*">Invoice</text><text x="32" y="196">Customer number</text><text x="32" y="262">Customer name</text><text x="32" y="328">Credit limit</text></g>
<text data-at="ct1" x="32" y="418" font-weight="500">4 rows</text>
<g data-at="ct2"><rect x="565" y="0" width="450" height="356" fill="var(--track)" /><text x="597" y="62" font-weight="500">Invoice lines</text><text x="597" y="130" hl="ln*">Invoice</text><text x="597" y="196" hl="ln+0.4*">Product number</text><text x="597" y="262">Quantity</text><text x="597" y="328">Unit price</text></g>
<text data-at="ct2" x="597" y="418" font-weight="500">8 rows</text>
<g data-at="ct3"><rect x="1130" y="0" width="450" height="356" fill="var(--track)" /><text x="1162" y="62" font-weight="500">Products</text><text x="1162" y="130" hl="ln+0.4*">Product number</text><text x="1162" y="196">Product name</text></g>
<text data-at="ct3" x="1162" y="418" font-weight="500">3 rows</text>
<path data-at="ln" data-fx="draw" data-d="0.5" d="M450 118L565 118" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="ln+0.4" data-fx="draw" data-d="0.5" d="M1015 184L1130 118" fill="none" stroke="var(--green)" stroke-width="6" />
--- @pr
# Why does __@ti4 the price__ stay in the middle?
[left 38]
image price-tag 1:1 w=430
[right]
list plain
- @pr1 It's __@pr2 what Bear Co. charged__ that day
- @pr3 A tent may cost __@pr4 more next month__
- @pr5 The old invoices __@pr6=yellow shouldn't change__
--- @sc
# Here's __@ti5 a shortcut__
[left 40]
image keys 1:1 w=440
[right]
list plain
- @sc1 The key is __@sc2 just one field__?
- @sc3 Then nothing can need __@sc4 part of it__
- @sc5 In first normal form, so __@sc6* in second, too__
```

But look at what we just did. [be] There used to be [be1] four rows, [be2] and now there are [be3] eight. [li] Polar's limit is on [li2] four of them. [ti1] So it got worse, and that's fine, because we aren't done. [ask] For each column, ask what you'd need to know [ti2] to fill it in. [wh] How many tents did they buy? [qty] You'd need [qt2] the invoice and the product. [wh2] That's [wh3] the whole key. [pn] What's the product called? [pn1] You only need [pn2] the product number. [cu] And who's the customer? [cu1] You only need [cu2] the invoice. [pn3] [cu3] Those two depend on [pn4] [cu4] part of the key, [pd] so that's called [pd2] a partial dependency. Second normal form says you can't have any. [cut] So [ti3] they move out. [ct1] What depends on the invoice goes in one table. [ct2] What needs both stays here. [ct3] And what depends on the product gets a table of its own. [ln] The keys tie them back together, so you haven't lost anything. [pr] Why does [ti4] the price stay in the middle? [pr1] Because it's [pr2] what Bear charged that day. [pr3] If the price of a tent goes up [pr4] next month, [pr5] the old invoices [pr6] shouldn't change. [pause 0.8] [sc] And here's [ti5] a shortcut for the exam. [sc1] If a table's key is [sc2] just one field, [sc3] then nothing in it can depend on [sc4] part of the key. [sc5] So once it's in first normal form, [sc6] it's in second, too.

## Third, nothing but the key (third)

```screen
# One __@ti1 more step__
table Invoices | <Does it belong here?
- @v1 Invoice | <@v1 __@v2* The key__, and it's just one number
- @v3 Customer number | <@v3 Yes: it says whose invoice it is
- @v4 Credit limit | <@v4 __@v5=yellow* It's still in here__
--- @how
# How does an invoice __@ti2 tell you the limit__?
svg h=360
<g data-at="to0"><rect x="0" y="0" width="400" height="150" fill="var(--track)" /><text x="200" y="90" text-anchor="middle" font-weight="500">Invoice</text></g>
<g data-at="to1"><rect x="590" y="0" width="400" height="150" fill="var(--track)" /><text x="790" y="90" text-anchor="middle" font-weight="500">Customer</text></g>
<g data-at="to2"><rect x="1180" y="0" width="400" height="150" fill="var(--tint)" /><text x="1380" y="90" text-anchor="middle" font-weight="500">Credit limit</text></g>
<path data-at="to1" data-fx="draw" data-d="0.5" d="M410 75H580" fill="none" stroke="var(--green)" stroke-width="6" /><path data-at="to2" data-fx="draw" data-d="0.5" d="M1000 75H1170" fill="none" stroke="var(--green)" stroke-width="6" />
<text data-at="to1" x="0" y="220" class="ax">Tells you which customer</text><text data-at="to2" x="590" y="220" class="ax">Tells you the limit</text>
<text data-at="skip2" x="0" y="330" hl="skip3*" font-weight="500">Transitive dependency</text><text data-at="skip2" x="470" y="330">It gets to the key through another field</text>
--- @split
# One more cut, and that makes __@ti3 four tables__
svg h=470
<g data-at="f1"><rect x="0" y="0" width="335" height="356" fill="var(--track)" /><text x="32" y="62" font-weight="500">Customers</text><text x="32" y="130" hl="f3*">Customer no.</text><text x="32" y="196">Name</text><text x="32" y="262" hl="f1*">Credit limit</text></g>
<text data-at="f1" x="32" y="418" font-weight="500">3 rows</text>
<g data-at="f2"><rect x="415" y="0" width="335" height="356" fill="var(--track)" /><text x="447" y="62" font-weight="500">Invoices</text><text x="447" y="130" hl="f2*">Customer no.</text><text x="447" y="196" hl="f5*">Invoice</text></g>
<text data-at="f2" x="447" y="418" font-weight="500">4 rows</text>
<g data-at="split"><rect x="830" y="0" width="335" height="356" fill="var(--track)" /><text x="862" y="62" font-weight="500">Lines</text><text x="862" y="130" hl="f5*">Invoice</text><text x="862" y="196" hl="f5*">Product no.</text><text x="862" y="262">Quantity</text><text x="862" y="328">Unit price</text></g>
<text data-at="split" x="862" y="418" font-weight="500">8 rows</text>
<g data-at="split"><rect x="1245" y="0" width="335" height="356" fill="var(--track)" /><text x="1277" y="62" font-weight="500">Products</text><text x="1277" y="130" hl="f5*">Product no.</text><text x="1277" y="196">Product name</text></g>
<text data-at="split" x="1277" y="418" font-weight="500">3 rows</text>
<path data-at="f3" data-fx="draw" data-d="0.5" d="M335 118L415 118" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="f5" data-fx="draw" data-d="0.5" d="M750 184L830 118" fill="none" stroke="var(--green)" stroke-width="6" />
<path data-at="f5" data-fx="draw" data-d="0.5" d="M1165 184L1245 118" fill="none" stroke="var(--green)" stroke-width="6" />
```

So that's three tables, and there's [ti1] one more step. Look at the invoices. [v1] The key's just [v2] one number now, so nothing can depend on part of it. [v3] [v4] But the credit limit is [v5] still in there. [how] [to0] How does an invoice tell you [ti2] the credit limit? [to1] It tells you which customer, [to2] and the customer tells you the limit. So the limit doesn't really belong to the invoice. [skip2] When a field gets to the key by going through another field, that's [skip3] a transitive dependency. Third normal form says you can't have those, either. [split] So we make one more cut. [f1] The name and the limit go to a table of customers. [f2] The invoice keeps only the customer's number. [f3] And that's the foreign key from the last video. That's three tables after the second step, and [f5] [ti3] four after the third.

## Somebody has to pick (pick)

```screen
# Polar Inc. has one row, so __@ti1 there's room for one limit__
[left 34]
image filing-cabinet 1:1 w=400
[right]
table Customer | <Name | Limit
- @po 101 | <@po __@po2 Polar Inc.__ | @po3 __@po4=yellow $40,000 or $50,000?__
- @pk (total) The credit file says | < | @pk ((@pk2 $50,000))
text @fi Somebody has to __@fi2 go and find out__
--- @ch
# All three problems are __@ti2 gone__
list plain
- (v@ch1) @ch1 Change a limit ;; There is __@ch2 one place__ to change it
- (v@add) @add Add Sun Bear Sporting ;; It needs __@add2 no invoice__
- (v@del) @del Delete invoice 5006 ;; @del2 Kodiak Partners is __@del3 still here__
```

Now watch what that does. [po] Polar has [po2] one row, so [ti1] there's room for one limit. [po3] Is it [po4] $40,000, or $50,000? Splitting the table won't tell you that. But now you can't have both, [fi] so somebody has to [fi2] go and find out. [pk] Bear's credit file says [pk2] $50,000. [ch] [ch1] And the next time it changes, there's only [ch2] one place to change it. [add] Sun Bear Sporting can go on the list, with [add2] no invoice at all. [del] And if you delete invoice 5006, [ti2] [del2] Kodiak's [del3] still here.

## Did you lose anything? (back)

```screen
# Did you __@ti1 drop anything__?
table From the one sheet | Rows
- @p1 Customers | @p1 ((@p1b 3))
- @p2 Invoices | @p2 ((@p2b 4))
- @p3 Products | @p3 ((@p3b 3))
- @p4 Invoice lines | @p4 ((@p4b 8))
--- @join
# Put it back together, and __@ti2 count__
[left 42]
image puzzle-fit 1:1 w=480
[right]
list plain
- @jo __@jo2 The same eight rows__ come back
- @loss __@los2* Lossless__ ;; Nothing is missing, and nothing is extra
- @bad A row missing, or an extra one? ;; __@bad2=yellow You cut in the wrong place__
--- @aud
# If you're the auditor, __@ti3 turn it around__
[left 42]
image audit 1:1 w=470
[right]
list plain
- @au1 The __@au2 same fact__, on a lot of rows
- @au3 __@au4=yellow That's where you look__ ;; Sooner or later, two of them won't match
```

There's one more thing to check. You've cut up a table, so did you [ti1] drop anything? That one sheet gave you [p1] [p1b] three customers, [p2] [p2b] four invoices, [p3] [p3b] three products, [p4] [p4b] and eight lines. [join] Match them up again on their keys, [ti2] [jo] and you should get [jo2] the same eight rows, with Polar's limit fixed. [loss] If you do, the split is called [los2] lossless. [bad] If a row's missing, or there's one that was never there, [bad2] you cut it in the wrong place. [aud] And if you're the auditor, [ti3] turn it around. [au1] When you see [au2] the same fact on a lot of rows, [au3] [au4] that's where you look, because sooner or later two of them won't match.

## Do it again, with a bike shop (try)

```screen
# Koala Inc. __@ti0 fixes bikes__
[left 42]
image bike-lift 1:1 w=480
[right]
list plain
- @tb It keeps __@ti1 one table of repairs__
- @rr Each row is __@rr2 one part, on one repair__
--- @b1
# The key is __@b5 both numbers together__
table Repair | <Part | Used | <Part name | <Mechanic | Pay rate
- @b1 __@b2 71__ | <@b1 __@b2 P4__ | @b1 2 | <@b1 Brake pad | <@b1 Fern | @b1 $30
- @b1 __@b2 71__ | <@b1 __@b2 P9__ | @b1 1 | <@b1 Chain | <@b1 Fern | @b1 30
- @b1 __@b2 72__ | <@b1 __@b2 P9__ | @b1 1 | <@b1 Chain | <@b1 Reed | @b1 28
text @b3 One value in each box: __@b4* it's in first normal form__
--- @sec
# Second: does it need __@ti2 the whole key__?
table The column | <What you need | <So
- @e1 How many were used | <@e1b The repair and the part | <@e1b __@e1c* It stays__
- @e2 Part name | <@e2b Only __@e2c the part__ | <@e2b __@e2d=yellow* It moves out__
- @e3 Mechanic, and pay rate | <@e3b Only __@e3c the repair__ | <@e3b __@e3d=yellow* They move out__
--- @thi
# Third: does it go through __@ti3 something else__?
table Repairs | <What tells you? | <So
- @h1 Mechanic | <@h1b The repair | <@h1b __@h1c* It stays__
- @h2 Pay rate | <@h2b The repair says who, and __@h2c the mechanic__ says how much | <@h2d __@h2e=yellow* It moves out__
--- @ord3
# Ask it __@ti4 in order__
list numbers
- @g1 __@g1b One value__ in each box?
- @g2 Does it need __@g2b the whole key__?
- @g3 Does it go __@g3b through another field__?
```

Let's do it once more, from the start. Koala Inc. [ti0] fixes bikes, [tb] and it keeps [ti1] one table of repairs. [rr] Each row is [rr2] one part on one repair, [b1] so the key is [b2] those two numbers [b5] together. [b3] There's one value in each box, so it's already in [b4] first normal form. [sec] Now, second. Does each column need [ti2] the whole key? [e1] How many were used? [e1b] You need the repair and the part, so [e1c] that stays. [e2] The part's name? [e2b] You only need [e2c] the part, so [e2d] it moves to a table of parts. [e3] The mechanic, and what the mechanic's paid? [e3b] You only need [e3c] the repair, so [e3d] they move to a table of repairs. [thi] Then third. Look at that table of repairs. [h1] [h1b] The repair tells you who the mechanic was, so [h1c] that stays. [h2] But what about the pay rate? [h2b] The repair tells you who, and [h2c] [ti3] the mechanic tells you how much. [h2d] So [h2e] it moves again, to a table of mechanics. [ord3] It's the same questions every time, [ti4] and in the same order. [g1] Is there [g1b] one value in each box? [g2] Does it need [g2b] the whole key? [g3] And does it go [g3b] through something else to get there?

## One sentence (recap)

```screen
# __@ti1 The key, the whole key, and nothing but the key__
recap
- @n1 :square: First normal form | @n1b __@n1c* One value__ in each box, and a key
- @n2 :key-round: Second normal form | @n2b It needs __@n2c* the whole key__
- @n3 :scissors: Third normal form | @n3b It needs __@n3c* nothing but the key__
text @n4 Go in order, and __@n5* stop at the first one that fails__
```

There's an old way to remember this, and it sounds like what you'd say in court. Every fact depends on [ti1] the key, the whole key, and nothing but the key. [n1] For first normal form, [n1b] there's [n1c] one value in each box, and a key for each row. [n2] For second, [n2b] a field needs [n2c] the whole key, and not just part of it. [n3] And for third, [n3b] it needs [n3c] nothing but the key. [n4] So go in order, and [n5] stop at the first one that fails.

## Where to go next (outro)

[links] So you ask what each fact is really about, and you put it there, once. [next] In the next video, we'll open the database that Polar buys things with, hold it up against its own rules, and find six things wrong.
