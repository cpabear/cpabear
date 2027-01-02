---
number: 4.4
title: What the dictionary says // and what the rows say
subtitle: Six things wrong with one purchasing database
bear: textbook
spoken: shine
links: Normalization and Database Review: the chapter, its practice questions, and a simulation
---

## Negative 300 boxes (hook)

```screen
# A __@ti1* data dictionary__ is a list of rules for the data
cards h=270
- @a ![dictionary-of-fields] The dictionary ;; What __@a2 should be__ there
- @b ![schema-inspection] The rows ;; What __@b2* is__ there
--- @po
# At Polar Inc., the manager approves __@ti2 big orders__
[left 40]
image packages 1:1 w=450
[right]
table Order total | <Who approves it
- @lim __@lim2 $15,000 or more__ | <@lim The manager
- @thru Less than that | <@thru The buyer, alone
- @po2 (total) ((@po3 $14,800)) | <@thru2 __@thru3=yellow The buyer, alone__
--- @add
# Now look at __@ti3 how it adds up__
table Order 7005 | Quantity | Each | Amount
- @l1 Boxes | @l1 ((@l1b 4,000)) | @l1 $4 | @l1 ((@l1c $16,000))
- @l2 Boxes | @l2 __@l2b=yellow* -300__ | @l2 4 | @l2 -1,200
- @po9 (total) Total | @po9 | @po9 | @po9 $14,800
text @tk Somebody typed it, and __@tk2=yellow the database took it__
```

[ti1] A data dictionary is a list that says what every field in a database should hold. [a] It tells you [a2] what should be there. [b] The rows tell you [b2] what is. When you put the two side by side, you find things. [po] Take Polar Inc. It has an order for cardboard boxes, and it comes to [po2] [po3] $14,800. [lim] At Polar, the [ti2] purchasing manager has to approve anything that's [lim2] $15,000 or more. [thru] Under that, the buyer can approve it alone. [thru2] So this one [thru3] went straight through. [add] Now look at [ti3] how it adds up. [l1] There's a line for [l1b] 4,000 boxes, and that's [l1c] $16,000. [l2] And then there's a line for [l2b] negative 300. [po9] [pause 1.5] How do you order negative 300 boxes? You don't. [tk] But somebody typed it, and [tk2] the database took it. [title] In this video, we'll see [dict] what's in a dictionary, [three] and the three things you compare. Then we'll go through one database. There are [orders] three things that got past it, [gap] a total that doesn't agree, [more] three more things, [okay] and two that only look wrong. Last, [fix] how do you fix one?

## The dictionary (dict)

```screen
# It has __@ti1 a rule for every field__
table Field | <Type | <Rule
- @d1 Quantity | <@d1b __@d1c Whole number__ | <@d1d __@d1e More than zero__
- @d2 Tax ID | <@d2 Text | <@d2b __@d2c Required__, and __@d2e one vendor for each__
- @d3 Order number | <@d3 Whole number | <@d3 Primary key
- @d3 Vendor | <@d3 Whole number | <@d3 Must be an approved vendor
text @meta __@meta2* Metadata__: data about your data
--- @two
# Can you __@ti2 trust it__?
buckets
- @act __@act2* Active__ ;; Built into the database
  - @act3 It changes __@act4 when the database does__
- @pas __@pas2=yellow* Passive__ ;; A document that somebody types
  - @pas3 It's only as good as __@pas4=yellow the last update__
--- @ent
# What __@ti3 one entry__ tells you
[left 42]
image dictionary-of-fields 1:1 w=470
[right]
list plain tight
- @en1 __@en1b The name__, and what it means
- @en2 __@en2b The type and size__, and the values allowed
- @en3 Is it __@en3b a key__?
- @en4 __@en4b Where__ the data comes from
- @en5 __@en5b Who owns it__
```

Polar has a data dictionary. It says what each field means, what kind of value goes in it, and [ti1] what the rules are. [d1] A quantity is [d1b] [d1c] a whole number, and it's [d1d] [d1e] more than zero. [d2] [d2b] Every vendor [d2c] has a tax ID, and [d2e] no two vendors have the same one. [d3] And so on, for every field there is. [meta] It's data about your data, and that's called [meta2] metadata. [two] So can you [ti2] trust it? That depends on where it comes from. [act] If it's built into the database, [act3] it changes [act4] when the database does. That's [act2] an active dictionary. [pas] If it's a document that somebody types, it's called [pas2] passive, [pas3] and it's only as good as [pas4] the last person who updated it. [pause 0.8] [ent] So what should you find in [ti3] one entry? [en1] You'd see [en1b] the field's name, and what it means. [en2] You'd see [en2b] its type and its size, and which values are allowed. [en3] Is it [en3b] a key? [en4] [en4b] Where does the data come from? [en5] And [en5b] who owns it, so that you know who to ask?

## Three things to compare (three)

```screen
# __@ti1 Three things__ to compare
cards h=230
- @n1 ![dictionary-of-fields] Dictionary ;; What it __@n1b should be__
- @n2 ![control-panel] Schema ;; What the database // __@n2b really checks__
- @n3 ![filing-cabinet] Rows ;; What's __@n3b in there__
--- @e1
# What each __@ti2 mismatch__ tells you
table What you find | <What it means
- @e1 A rule __@e1b only in the dictionary__ | <@e1c __@e1d=yellow* Nobody checks it__
- @e2 A row breaks __@e2b the dictionary__ | <@e2c __@e2d=yellow* It's already wrong__
- @e3 A row breaks __@e3b the schema__ | <@e3c __@e3d=yellow* The rule was off__
--- @ck
# __@ti3 Five things__ to check in each table
[left 38]
image checklist 1:1 w=430
[right]
list numbers
- @k1 Does it have __@k1b a key__?
- @k2 Do its links __@k2b point to something__?
- @k3 Are its __@k3b values allowed__?
- @k4 Does it __@k4b match the dictionary__?
- @k5 Is anything __@k5b written down twice__?
```

So how do you use it? You've got [ti1] three things to compare. [n1] The dictionary says what the data [n1b] should be. [n2] The schema is the design of the database, so it shows you what the database [n2b] really checks. [n3] And the rows are [n3b] what's in there. [e1] If a rule's in the dictionary and it [e1b] isn't in the schema, [ti2] [e1c] then [e1d] nobody's checking it. [e2] If a row breaks a rule [e2b] in the dictionary, [e2c] [e2d] it's already gone wrong. [e3] And if a row breaks a rule that [e3b] is in the schema, [e3c] then the rule wasn't on yet, or [e3d] somebody had turned it off. [pause 0.8] [ck] So for each table, there are [ti3] five things to check. [k1] Does it have [k1b] a key? [k2] Do its links [k2b] point to something? [k3] Are its [k3b] values allowed? [k4] Does it [k4b] match the dictionary? [k5] And is anything [k5b] written down twice? Polar's database has trouble with every one of them.

## What got past it (orders)

```screen
# Start with __@ti1 the boxes__
table Quantity | <What it says
- @q1 The dictionary | <@q1 __@q1b More than zero__
- @q2 The row | <@q2 __@q2b=yellow -300__
- @q3 The schema | <@q3 __@q3b=yellow* No rule__, so it never checked
--- @may
# __@ti2 Nobody knows yet__ why it's there
[left 38]
image shrug 1:1 w=430
[right]
list plain
- @my1 Was it __@my1b a return__, typed in the wrong place?
- @my2 Or did somebody want to __@my2b=yellow stay under $15,000__?
- @q4 The manager __@q4b=yellow never saw__ a $16,000 order
- @q5 __@q5b* Domain integrity__ ;; A bad value in a field
--- @s2
# __@ti3=yellow One order number__, two vendors
table Order | <Vendor | <The item
- @t0 7002 | <@t0 Glacier Freight | <@t0 Freight
- @t0 __@t2=yellow 7003__ | <@t0 __@t2b=yellow Tundra Supply__ | <@t0 Labels
- @t0 __@t2=yellow 7003__ | <@t0 __@t2b=yellow Glacier Freight__ | <@t0 Labels
text @t3 A bill for 7003 could go to __@t3b=yellow the wrong order__
text @t4 __@t4b* Entity integrity__: the key can't repeat
--- @s3
# Order 7004 went to __@ti4=yellow nobody on the list__
[left 36]
image consultant 1:1 w=420
[right]
table Approved vendors | <Name
- @g1 __@g1b 210__ | <@g1 Arctic Paper Co.
- @g1 __@g1b 220__ | <@g1 Glacier Freight
- @g1 __@g1b 230__ | <@g1 Tundra Supply
- @g1 __@g1b 240__ | <@g1 Tundra Supply Inc.
text @g2 Order 7004 says __@g2b vendor 260__, and __@g2c=yellow there is none__
--- @g3
# The rule was there, and __@ti5=yellow somebody turned it off__
[left 42]
image misconfigured-gate 1:1 w=480
[right]
list plain
- @g3b To __@g3c move the data over__, and it stayed off
- @g6 $12,000 to a vendor that __@g6b=yellow nobody approved__ ;; A made-up vendor looks just like this
- @g7 __@g7b=yellow Don't pay it__ until you know who it is
- @g5 __@g5b* Referential integrity__ ;; The vendor has to exist
```

Start with [ti1] the boxes. [q1] The dictionary says [q1b] more than zero. [q2] So [q2b] negative 300 breaks the rule. [q3] But the schema [q3b] doesn't have that rule, so the database never checked. [may] [my1] Maybe it was [my1b] a return, typed in the wrong place. [my2] Maybe somebody wanted to [my2b] stay under $15,000. [ti2] You don't know yet. [q4] But a $16,000 order went out, and the manager [q4b] never saw it. [q5] A bad value in a field is a problem with [q5b] domain integrity. [s2] Next, [t0] the order number. The dictionary says it's the primary key. But [t2] 7003 is [ti3] here twice, [t2b] for two vendors. [t3] So when a bill comes in for 7003, you could match it to [t3b] the wrong order. [t4] That's [t4b] entity integrity. [s3] Now the vendor. [g1] It has to be [g1b] an approved one. [g2] But order 7004 went to [g2b] vendor 260, and [g2c] [ti4] there's no vendor 260. [g3] This time, the schema did have the rule. [ti5] Somebody turned it off [g3b] to [g3c] move the data over, and it never got turned back on. [g6] And the order's for $12,000 of consulting. A vendor that [g6b] nobody approved is just what a made-up vendor looks like, [g7] so [g7b] nobody should pay this until you know who it is. [g5] That's [g5b] referential integrity.

## A total that doesn't agree (gap)

```screen
# Two totals that __@ti1=yellow should be the same__
table The same orders, added up twice | Total
- @b1 Every line on every order | @b1 ((@b1b $34,000))
- @rp The report by vendor | @rp __@rp2=yellow 22,400__
- @df (total) Missing | @df ((@df2 $11,600))
text @nl There's __@nl2=yellow nothing on the list__ for $11,600
--- @br
# It's __@ti2=yellow two mistakes__, not one
bridge h=520 $
- @br (start) Every line | 34,000
- @b2 Order 7004, // no vendor | -12,000
- @b3 Order 7003, // twice | +400
- @b4 (total) Report by // vendor | 22,400
```

Those last two do something else. [b1] Add up every line on every order, and you get [b1b] $34,000. [rp] But if you ask for a report by vendor, [ti1] it says [rp2] $22,400. [df] That's [df2] $11,600 less, [nl] and there's [nl2] nothing on the list for $11,600. [br] Where did it go? [b2] The report leaves out the $12,000, because it doesn't have a vendor to put it under. [b3] And it counts $400 of labels twice, because order 7003 has two vendors. [b4] So when a report doesn't agree with the lines, [ti2] don't look for one mistake.

## Three more (more)

```screen
# One buyer has __@ti1=yellow two names__
[left 32]
image same-buyer-two-names 1:1 w=380
[right]
table Order | <Buyer | <Buyer's name
- @u1 7001 | <@u1 __@u1b 31__ | <@u1c __@u2 Dana Cole__
- @u1 7003 | <@u1 __@u1b 31__ | <@u1c __@u2 Dana Cole__
- @u1 7004 | <@u1 __@u1b 31__ | <@u1c __@u2b=yellow D. Cole__
text @u3 Search for Dana Cole, and you'd __@u3b=yellow miss the $12,000 order__
text @u4 __@u4b* Third normal form__: the name goes with the buyer
--- @s5
# One company, __@ti2=yellow twice on the list__
table Vendor | <Name | <Tax ID | <Bank account
- @v1 230 | <@v1 Tundra Supply | <@v1 __@v2=yellow 36-5550001__ | <@v1 __@v3=yellow 3003-41__
- @v1 240 | <@v1 Tundra Supply Inc. | <@v1 __@v2=yellow 36-5550001__ | <@v1 __@v3=yellow 5005-63__
text @v4 The same bill could be __@v4b=yellow paid twice__
text @v5 The boxes came from __@v5b=yellow vendor 240__
--- @s6
# Two columns hold __@ti3=yellow the same kind of thing__
table Vendor | <Bank account 1 | <Bank account 2
- @w1 210 | <@w1 __@w3b 1001-22__ | <@w1
- @w1 220 | <@w1 __@w3b 2002-35__ | <@w1
- @w1 230 | <@w1 __@w3b 3003-41__ | <@w1 __@w3c=yellow 4004-58__
- @w1 240 | <@w1 __@w3b 5005-63__ | <@w1
text @w2 Where does __@w2b=yellow a third account__ go?
text @w4 __@w4b* First normal form__: no repeating groups
```

There are three more. [u1] Each order has [u1b] the buyer's number, and that's all it needs. [u1c] But it has the name, too. So [ti1] buyer 31 is [u2] Dana Cole on two orders, and [u2b] D. Cole on the third. [u3] And which one's the third? It's [u3b] the $12,000 one. So if you looked up everything that Dana Cole bought, you'd miss it. [u4] The name goes with the buyer, and not with the order. That's [u4b] third normal form. [s5] Now the tax ID. [v1] There should be one vendor for each. But [ti2] these two have [v2] the same one, and [v3] different bank accounts. [v4] So the same bill could get paid [v4b] twice, once to each. [v5] And look [v5b] who got the order for the boxes. [s6] And here's the last one. [w1] The vendor table has [ti3] two columns for bank accounts. [w2] So what do you do with [w2b] a third one? And if you're checking whether a vendor shares an account with an employee, it's easy to check [w3b] the first column and [w3c] forget the second. [w4] That breaks [w4b] first normal form.

## Two that only look wrong (okay)

```screen
# __@ti1 Two things__ that only look wrong
table Order | Line | <Item | Unit cost
- @y0 __@y1 7004__ | @y0 __@y1 1__ | <@y0 Consulting | @y0 $300
- @y0 __@y1 7005__ | @y0 __@y1 1__ | <@y0 Boxes | @y0 4
- @y0 __@y1 7005__ | @y0 __@y1 2__ | <@y0 Boxes | @y0 4
text @y2 A key with two fields? __@y3 An order has many lines__, __@y2b* so that's fine__
--- @y4
# Why is there __@ti2 a cost on every line__?
[left 38]
image price-tag 1:1 w=430
[right]
list plain
- @y5 It's __@y5b what Polar Inc. agreed to pay__ ;; On that order
- @y6 The vendor may charge __@y6b more next month__
- @y7 This order __@y7b* doesn't change__, so that's fine
- @y8 Ask __@y8b what a field is about__
```

Before you write anything up, there are [ti1] two things here that only look wrong. [y0] This is the table of order lines. [y1] Its key has two fields, the order number and the line number. [y2] Is that a mistake? No. One order can have [y3] many lines, so [y2b] it takes both to name one. [y4] And there's [ti2] a unit cost on every line. Shouldn't that be written down once, in some other table? [y5] No, because [y5b] it's the price that Polar agreed to on that order. [y6] If the vendor charges [y6b] more next month, [y7] this order [y7b] doesn't change. [y8] So ask [y8b] what a field is about, before you say that it's in the wrong place.

## Fix the rows, then add the rule (fix)

```screen
# You could find __@ti1 five without one row__
buckets
- @five __@five3 Dictionary and schema__
  - @five The quantity
  - @five The order number
  - @five The buyer's name
  - @five The tax ID
  - @five The bank accounts
- @one __@one3=yellow* Only the rows__
  - @one2 Vendor 260
--- @do
# Fix __@ti2 the rows first__
[left 42]
image pen-change 1:1 w=470
[right]
list numbers
- @f1 __@f1b Fix the rows__ ;; @f1c Find the real account, and make two vendors one
- @f2 __@f2b* Then add the rule__ ;; No two vendors can share a tax ID
text @f3 The database __@f3b=yellow won't take the rule__ while two still share one
--- @f4
# Don't __@ti3=yellow change the dictionary__
[left 42]
image dictionary-of-fields 1:1 w=470
[right]
list plain
- (x@f5) @f5 Change the rule to fit the rows ;; That makes __@f5b=yellow the mistake official__
- (v@f6) @f6 __@f6b* Fix the rows__ to fit the rule
```

That's six. And you know what's strange? [five] You could've found [ti1] five of them without looking at a single row. You just read [five3] the dictionary and the schema, side by side. [one] The vendor who wasn't there is [one2] [one3] the only one that takes the rows, because on paper, that rule was fine. [do] So how do you fix one of these? [f1] First, [ti2] you [f1b] fix the rows. [f1c] Find out which bank account is real, and make those two vendors one. [f2] Then you [f2b] add the rule, so it can't happen again. [f3] It has to go in that order. If two vendors still share a tax ID, the database [f3b] won't take a rule that says they can't. [f4] And you don't fix it by [ti3] [f5] changing the dictionary. [f5b] The rule wasn't [f6] [f6b] what's wrong.

## What to write down (recap)

```screen
# __@ti1 Four things__ to say about each one
recap
- @p1 :book-open: The rule | @p1b __@p1c* One vendor__ for each tax ID
- @p2 :triangle-alert: The risk | @p2b A bill __@p2c=yellow* paid twice__
- @p3 :table: The evidence | @p3b __@p3c* Two vendors__ share one
- @p4 :wrench: The fix | @p4b Merge them, __@p4c* then add the rule__
```

So for each thing you find, say [ti1] four things. [p1] What's [p1b] [p1c] the rule? [p2] What could go wrong [p2b] [p2c] if nobody follows it? [p3] Has it [p3b] happened already? [p3c] That's what the rows are for. [p4] And how do you [p4b] fix it? [p4c] The rows first, and then the rule.

## Where to go next (outro)

[links] So the dictionary says what should be there, and the rows tell you what is. Look at both. [next] In the next video, we'll go back to Bear Co., and ask its database some questions in the language that databases use. You'll start with a query that's just two lines long.
