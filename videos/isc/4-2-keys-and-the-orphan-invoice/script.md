---
number: 4.2
title: Keys, and the invoice // with no customer
subtitle: What ties one table to another
bear: crystal-ball
spoken: shine
---

## Who gets the bill? (hook)

```screen
# A __@ti1* key__ is a number that names one row
cards h=270
- @a ![customer-cards] Customers ;; Each one has __@a2 its own number__
- @b ![invoice] Invoices ;; Each one __@b2 uses that number__
--- @odd
# At Bear Co., __@ti2=yellow one invoice is strange__
[left 46]
doc Invoice 5007 ;; Bear Co.
- @inv Amount | @inv ((@inv2 $4,000))
- @sta Status | @sta __@sta2 Open__
- @c199 Customer | @c199 ((@c1 199))
[right]
table Number | <Customer
- @n1 101 | <@n1 Polar Inc.
- @n2 102 | <@n2 Grizzly Inc.
- @n3 103 | <@n3 Panda Industries
- @n4 104 | <@n4 Kodiak Partners
- @n5 105 | <@n5 Sun Bear Sporting
text @none There's __@none2=yellow no 199__, but it's __@cnt still counted__
```

In a database, [ti1] a key is a number that names one row. [a] Every customer has [a2] a number of its own, [b] and every invoice [b2] uses that number to say whose it is. So what happens when the number belongs to nobody? [odd] Take Bear Co., which sells camping gear to stores. [ti2] One of its invoices is a little strange. [inv] It's number 5007, and it's for [inv2] $4,000. [sta] It's [sta2] still open, so nobody's paid it yet, and you want to send a bill. Who gets it? [c199] The invoice says customer [c1] {199|one ninety-nine}. But the list of customers has [n1] {101|one oh one}, [n2] {102|one oh two}, [n3] {103|one oh three}, [n4] {104|one oh four}, [n5] and it ends at {105|one oh five}. [none] There's [none2] no {199|one ninety-nine}. And yet the database has been [cnt] counting that $4,000 ever since. [title] In this video, we'll see [pk] how one table names a row, [fk] how another table points to it, [pair] and what you do when one number isn't enough. Then come [rules] the rules that should've stopped this invoice, [way] how it got in anyway, [del] and what happens when somebody deletes a customer. Last, [dup] there's a store that's on the list twice.

## A number for every row (pk)

```screen
# A table holds __@ti1 one kind of thing__
table Customers | <Name | <State
- @tbl 101 | <@tbl Polar Inc. | <@tbl __@fl2 IL__
- @tbl __@re2 102__ | <@tbl __@re2 Grizzly Inc.__ | <@tbl __@re2+0.1 NY__
- @tbl 103 | <@tbl Panda Industries | <@tbl __@fl2 CA__
- @tbl 104 | <@tbl Kodiak Partners | <@tbl __@fl2 IL__
- @tbl 105 | <@tbl Sun Bear Sporting | <@tbl __@fl2 TX__
text @rec __@re2* Record__: one row, so one customer
text @fld __@fl2* Field__: one column, so one fact about them
--- @pt
# How do you __@ti2 point at one row__?
[left 38]
image customer-cards 1:1 w=440
[right]
list plain
- (x@nm) @nm __@nm2=yellow Not the name__ ;; Two stores can share one, and a name can change
- (v@num) @num Give each one __@num2 a number__ ;; @nb Never blank, and never used twice
- @pk2 That is __@pk3* the primary key__
--- @two
# What if a number __@ti3=yellow was used twice__?
[left 42]
image twin-claim-tickets 1:1 w=480
[right]
list plain
- @tw1 Two invoices, both __@tw2=yellow number 5003__
- @pay A payment for __@pay2 $2,000__ says "5003"
- @which Which one is it for? ;; @wh2 __@wh3=yellow Nobody can tell__
```

Let's start with how it's supposed to work. [tbl] A table holds [ti1] one kind of thing, and this one is customers. [rec] Each row is one customer, and that's called [re2] a record. [fld] Each column is one fact about them, and that's [fl2] a field. [pt] Now, the database needs a way to [ti2] point at one row and nobody else's. [nm] You [nm2] can't use the name. Two stores could have the same name, and a store can change its name. [num] So every customer gets [num2] a number. [nb] It's never blank, and it's never used twice. [pk2] That's [pk3] the primary key. [two] What if [ti3] one was used twice? [tw1] Say there are two invoices [tw2] numbered 5003. [pay] A payment for [pay2] $2,000 comes in, and all it says is 5003. [which] Which one do you take it off? [wh2] [wh3] You can't tell, and neither can the database.

## A number from another table (fk)

```screen
# An invoice keeps __@ti1 its customer's number__
table Invoice | <Customer | Amount
- @inv 5001 | <@cid __@ci2 101__ | @inv $12,000
- @inv 5002 | <@cid __@ci2 102__ | @inv 45,000
- @inv 5003 | <@cid __@ci2 101__ | @inv 18,000
- @inv 5006 | <@cid __@ci2 104__ | @inv 7,000
- @inv 5007 | <@cid __@ci2 199__ | @inv 4,000
text @fkn __@fk2* Foreign key__: __@fk3 the primary key of one table__, sitting in another
--- @go
# Now __@ti2 follow each number__
svg h=540
<rect x="0" y="0" width="520" height="510" fill="var(--track)" /><rect x="900" y="0" width="620" height="510" fill="var(--track)" />
<text x="40" y="64" font-weight="500">Invoice</text><text x="300" y="64" font-weight="500">Customer</text><text x="940" y="64" font-weight="500">Number</text><text x="1130" y="64" font-weight="500">Customer</text>
<text x="40" y="132">5001</text><text x="300" y="132" hl="l1">101</text>
<path data-at="l1" data-fx="draw" data-d="0.6" d="M410 118L890 118" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="40" y="214">5002</text><text x="300" y="214" hl="l2">102</text>
<path data-at="l2" data-fx="draw" data-d="0.6" d="M410 200L890 200" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="40" y="296">5003</text><text x="300" y="296" hl="l3">101</text>
<path data-at="l3" data-fx="draw" data-d="0.6" d="M410 282L890 118" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="40" y="378">5006</text><text x="300" y="378" hl="l4">104</text>
<path data-at="l4" data-fx="draw" data-d="0.6" d="M410 364L890 364" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="40" y="460">5007</text><text x="300" y="460" hl="l5=yellow">199</text>
<path data-at="l5" data-fx="draw" data-d="0.6" d="M410 446L640 446" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-dasharray="16 12" /><circle data-at="l5+0.5" cx="668" cy="446" r="24" fill="none" stroke="var(--quiet)" stroke-width="5" /><text data-at="orp" x="710" y="460" font-weight="500" hl="orp2*">Orphan</text>
<text x="940" y="132">101</text><text x="1130" y="132">Polar Inc.</text>
<text x="940" y="214">102</text><text x="1130" y="214">Grizzly Inc.</text>
<text x="940" y="296">103</text><text x="1130" y="296">Panda Industries</text>
<text x="940" y="378">104</text><text x="1130" y="378">Kodiak Partners</text>
<text x="940" y="460">105</text><text x="1130" y="460">Sun Bear Sporting</text>
text @o4 A primary key can't repeat. __@o5b A foreign key can__: that's __@o6b* one-to-many__.
--- @cost
# What __@ti4=yellow an orphan__ costs Bear Co.
[left 42]
image missing-names-in-list 1:1 w=480
[right]
list numbers
- @o1 __@o1b No credit limit__ to check the sale against
- @o2 __@o2b No address__ for the bill
- @o3 It can __@o3b=yellow drop off a report__ that shows names
```

Now look at the invoices. [inv] Here are five of Bear's eight. Each one has its own number, and that's its primary key. [cid] But it has [ti1] [ci2] a customer's number, too. It doesn't have the customer's name or address. It just says, go look in the other table. [fkn] That's called [fk2] a foreign key. It's [fk3] the primary key of one table, sitting in another. [go] [l1] So [ti2] invoice 5001 goes to Polar. [l2] 5002 goes to Grizzly. [l3] And 5003 goes back to Polar. So Polar's number is in here twice, and that's fine. [o4] A primary key can't repeat, [o5b] but a foreign key can. One customer has many invoices, [o6b] so that's called one-to-many. [l4] This one goes to Kodiak. [l5] And 5007 goes to {199|one ninety-nine}, and there's nobody there. [orp] That's called [orp2] an orphan. [cost] And look at [ti4] what it costs you. [o1] There's [o1b] no credit limit to check the sale against. [o2] There's [o2b] no address for the bill. [o3] And if a report puts the customer's name next to each invoice, this one can [o3b] drop right off it.

## When it takes two numbers (pair)

```screen
# Invoices and products go __@ti1 both ways__
cards h=250
- @iv ![invoice] One invoice ;; @iv2 __@iv3 Several products__ on it
- @pr ![camp-gear] One product ;; @pr2 On __@pr3 many invoices__
text @mm That is __@mm2* many-to-many__
text @wq So where do you write down __@wq2 20 tents__?
--- @mid
# So you add __@ti2 a table in between__
table Invoice | <Product | Quantity
- @m1 __@li2=yellow 5001__ | <@m1 __@lp2=yellow Tents__ | @m1 ((@m20 20))
- @m1 __@li2=yellow 5001__ | <@m1 Stoves | @m1 50
- @m1 5002 | <@m1 __@lp2=yellow Tents__ | @m1 60
- @m1 5002 | <@m1 Sleeping bags | @m1 140
--- @pa
# It takes __@ti3 both numbers__ to name a row
[left 40]
image two-halves-one-ticket 1:1 w=460
[right]
list plain
- @pa1 Tents, on invoice 5001 ;; @pa2 __@pa3 Only one row__
- @comp __@comp2* Composite key__ ;; Two or more fields name a row
- @jun __@jun2* Junction table__ ;; It sits between two others
--- @car
# __@ti4* Cardinality__: how many go with how many?
table  | <For example | <Where the key goes
- @k1 __@k1b One-to-many__ | <@k1c A customer, its invoices | <@k1d On __@k1e the invoice__
- @k2 __@k2b Many-to-many__ | <@k2c Invoices, products | <@k2d In __@k2e a table between__
- @k3 __@k3b One-to-one__ | <@k3c A customer, its tax form | <@k3d They __@k3e share one key__
```

Sometimes one number isn't enough. [iv] An invoice can have [iv2] [iv3] several products on it. [pr] And a product can be on [pr2] [pr3] many invoices. [ti1] [mm] That's [mm2] many-to-many. [wq] So where do you write down that Polar bought [wq2] 20 tents? [mid] [m1] You add [ti2] a table in between, with [m20] a row for each product on each invoice. Look at the first number. [li2] 5001 is there twice, because that invoice has tents and stoves. And [lp2] tents are there twice, because two invoices have them. So neither one can be the key. [pa] [pa1] But there's [pa2] [pa3] only one row for tents on invoice 5001. [comp] When it takes [ti3] two or more fields to name a row, that's [comp2] a composite key. [jun] And a table that sits between two others is [jun2] a junction table. [pause 0.8] [car] There's a word for how many go with how many. It's [ti4] cardinality. [k1] You've seen [k1b] one-to-many. [k1c] One customer has many invoices, [k1d] so the customer's number goes [k1e] on the invoice. [k2] You've seen [k2b] many-to-many, [k2c] [k2d] which needs [k2e] a table between. [k3] And sometimes it's [k3b] one-to-one. [k3c] Say each customer has one tax form on file. [k3d] Then the two tables can [k3e] share the same key.

## Three ways to say no (rules)

```screen
# A database can __@ti1 turn things away__
table What you try to save | <Why it says no | <The rule
- @r1 Invoice __@r1a 5003__, again | <@r1b There's __@r1c=yellow one already__ | <@r1n __@r1o* Entity integrity__
- @r2 Customer __@r2a 199__ | <@r2b There's __@r2c=yellow nobody there__ | <@r2n __@r2o* Referential integrity__
- @r3 Status: __@r3a Pd__ | <@r3b It's __@r3c=yellow not on the list__ | <@r3n __@r3o* Domain integrity__
--- @em
# What if the customer is __@ti2 left empty__?
[left 44]
image empty-seat 1:1 w=500
[right]
list plain
- @nul __@nul2* Null__ ;; Nothing was filled in
- @sm __@sm2 The company decides__ if it is allowed ;; Some sales don't need a customer
- @np It points __@np2 nowhere__, not to the wrong place
--- @cns
# Each rule is written as __@ti3* a constraint__
table Constraint | <What it makes sure of
- @c1 PRIMARY KEY | <@c1b __@c1c Never blank, never repeated__
- @c2 FOREIGN KEY | <@c2b It has to be __@c2c in the other table__
- @c3 CHECK | <@c3b __@c3c Only the values__ that you allow
- @c4 NOT NULL | <@c4b It has to be __@c4c filled in__
text @trap CHECK __@trap2=yellow lets a blank through__, so you may need __@both both__
```

Give the database a few rules, and it can [ti1] turn things away. [r1] Try to save [r1a] a second invoice 5003, and it says no. [r1b] There's [r1c] one already. [r1n] That's [r1o] entity integrity. [r2] Try to save an invoice for [r2a] customer {199|one ninety-nine}, and it says no. [r2b] There's [r2c] nobody there. [r2n] That's [r2o] referential integrity. It's the one that should've caught our invoice. [r3] And if somebody types [r3a] {Pd|P D} instead of the word paid, it says no, [r3b] because that's [r3c] not on the list. [r3n] That's [r3o] domain integrity. [em] Now, what if the customer's [ti2] just left empty? [nul] That's called [nul2] null, and [sm] it's [sm2] up to the company. Some sales don't need a customer, so you can allow it. [np] A null doesn't point to the wrong place. It [np2] doesn't point anywhere. [pause 0.8] [cns] Inside the database, each of these rules is written down as [ti3] a constraint. [c1] Primary key. [c1b] It's [c1c] never blank, and it never repeats. [c2] Foreign key. [c2b] The number has to be [c2c] in the other table. [c3] Check. [c3b] [c3c] Only the values that you allow. [c4] And not null. [c4b] Somebody has to [c4c] fill it in. [trap] Here's the catch. A check [trap2] lets a blank through. So if an invoice always needs a status, it takes [both] two of them: the check, and not null.

## How it got in (way)

```screen
# Invoice 5007 came in while __@ti1=yellow the rule was off__
cards h=300
- @scr ![closed-door] Typed on the screen ;; @scr2 The rule is on: // __@scr3 199 is turned away__
- @imp ![open-gate] Loaded from a file ;; @off The rule is off: // __@off2=yellow 199 gets in__
text @back They turned it back on, and __@back2=yellow nobody looked__
--- @test
# __@ti2 Don't stop__ at the rule
[left 40]
image magnifier 1:1 w=460
[right]
list numbers
- @t1 Is there __@t1b a rule__?
- @t2 Is it __@t2b on__, and has it ever been off?
- @t3 Does every invoice __@t3b have its customer__?
--- @res
# Test __@ti3 all eight invoices__
table Bear Co.'s invoices | How many
- @s7 The customer is on the list | @s7 ((@s7b 7))
- @s1 There's nobody there: invoice 5007 | @s1 ((@s1b=black 1))
- (total) @s8 All of them | @s8 8
--- @who
# Then find out __@ti4 who it was__
[left 40]
image delivery-truck 4:3 w=540
[right]
list plain
- @g1 See __@g1b the order__ and __@g1c the shipping papers__
- @g2 A wrong number? __@g2b Correct it__
- @g3 Nobody got the gear? __@g3b=yellow There was no sale__ ;; @g4 Receivables are $4,000 too high
```

So how did 5007 get in? Bear has that rule. [scr] If you're typing an invoice on the screen, [scr2] and you put in {199|one ninety-nine}, [scr3] it stops you. [imp] But say that 5007 came in from a file. [off] [ti1] Somebody turned the rule off, [off2] so the file would load faster. [back] Then they turned it back on, and [back2] nobody looked at what got in. [test] So if you're the auditor, [ti2] [t1] it's not enough to see that [t1b] there's a rule. [t2] You ask if it's [t2b] turned on, and if it's ever been off. [t3] And then you [t3b] test the rows. [res] Is there any invoice whose customer isn't in the customer table? [ti3] Bear has eight invoices. [s7] [s7b] Seven of them pass, [s1] [s1b] and you've already met the other one. [s8] [pause 0.8] [who] So what do you do about it? You find out [ti4] who it was. [g1] You look at [g1b] the order and [g1c] the shipping papers, to see who got the gear. [g2] Maybe somebody typed the wrong number, so Bear [g2b] corrects it. [g3] But if nobody got any gear, then [g3b] there was no sale, [g4] and Bear's receivables are $4,000 too high.

## If Polar goes away (del)

```screen
# Somebody could __@ti1=yellow delete the customer__, too
[left 38]
image eraser 1:1 w=440
[right]
table Polar Inc.'s invoices | <Status | Amount
- @i1 5001 | <@i1 Paid | @i1 $12,000
- @i1 5003 | <@i1 __@owe2=yellow Open__ | @i1 ((@owe=black 18,000))
- @i2 (total) Both | <@i2 | @i2 ((@i2b $30,000))
text @qq What should happen to __@qq2 these two__?
--- @what
# Decide __@ti2 ahead of time__
cards h=250
- @d1 ![dominoes] Delete them too ;; @d1b __@d1c=yellow $30,000 of sales__ // is gone
- @d2 ![empty-seat] Leave them blank ;; @d2b Who owes you // __@d2c=yellow $18,000__?
- @d3 ![closed-door] Refuse ;; @d3b __@d3c* Mark them inactive__, // and keep the history
--- @nam
# Each choice has __@ti3 a name__
table If somebody deletes the customer | <The name
- @e1 Delete the invoices, too | <@e1b __@e1c CASCADE__
- @e2 Leave the customer blank | <@e2b __@e2c SET NULL__
- @e3 Refuse, if there are any invoices | <@e3b __@e3c* RESTRICT__
```

There's another way to make an orphan. Somebody could [ti1] delete the customer. [i1] Polar has two invoices, [i2] for [i2b] $30,000, [owe] and it [owe2] still owes $18,000 of that. [qq] So if you delete Polar, what should happen to [qq2] those two? [what] You get to decide that [ti2] ahead of time. [d1] The database could delete the invoices, too. [d1b] But then [d1c] $30,000 of sales is gone, and nobody can see that it was ever there. [d2] It could leave them, with the customer blank. [d2b] But then somebody owes you [d2c] $18,000, and you don't know who. [d3] Or it could refuse. That's the one you want. You don't delete a customer who has invoices. [d3b] You [d3c] mark them inactive, and the history stays where it is. [pause 0.8] [nam] The database has [ti3] a name for each one. [e1] Deleting the invoices along with the customer is called [e1b] [e1c] cascade. [e2] Leaving the customer blank is [e2b] [e2c] set null. [e3] And refusing is [e3b] [e3c] restrict.

## The same store, twice (dup)

```screen
# Two good numbers, and only __@ti1=yellow one Polar Inc.__
[left 40]
image two-address-books 1:1 w=440
[right]
table Number | <Customer | Credit limit
- @a 101 | <@a Polar Inc. | @a $50,000
- @b ((@b2=black 106)) | <@b Polar Inc. | @b 50,000
- @lim (total) | <@lim It can owe | @lim ((@lim2 $100,000))
--- @sur
# Only __@ti2 the tax ID__ can tell
buckets
- @su __@su2* Surrogate key__ ;; The system makes it up
  - @su3 101 and 106
  - @su4 They look like __@su5=yellow two stores__
- @na __@na2* Natural key__ ;; It comes from outside
  - @na3 Tax ID 36-2204417, twice
  - @na4 It's __@na5 the same store__
--- @uni
# So add __@ti3 one more rule__
[left 40]
image two-lookalike-tools 1:1 w=460
[right]
list plain
- @u1 __@u2* Alternate key__ ;; It could have been the key
- @u3 No two customers can have __@u4 the same tax ID__
--- @can
# Pick one key, and mark the others __@ti4* unique__
table Customers | <What it is | <The constraint
- @v0 The number | <@v1 A candidate key, and it's the __@v1b primary__ | <@v1 PRIMARY KEY
- @v0 The tax ID | <@v2 A candidate key, so an __@v2b alternate__ | <@v3 __@v3b* UNIQUE__
```

And here's something that a good key won't catch. [a] This is Polar, customer {101|one oh one}. [b] Now say that [ti1] somebody sets it up again, [b2] as {106|one oh six}. Neither number's blank, and neither one repeats, so the database is happy. [lim] But now Polar can owe you [lim2] twice as much as you meant to allow. [sur] [su] The system [su3] made those numbers up, [su4] so they [su5] can't tell you that it's the same company. That's [su2] a surrogate key. [na] [na3] The tax ID [na4] [na5] can, because [ti2] it comes from outside. That's [na2] a natural key. [uni] [u1] And since you could've used it as the key, it's [u2] an alternate key. So you add [ti3] one more rule. [u3] No two customers can have [u4] the same tax ID. [pause 0.8] [can] Here's how those words fit together. [v0] Anything that could've been the key is called a candidate key. [v1] You pick one, and that's [v1b] the primary key. [v2] Whatever's left over is [v2b] an alternate. [v3] And you mark it [ti4] [v3b] unique, so the database won't take the same one twice.

## What to look for (recap)

```screen
# Does the number __@ti1 point to somebody__?
recap
- @p1 :key-round: Primary key | Names one row, and __@p1b* never repeats__
- @p2 :link: Foreign key | __@p2b* Points to a row__ in another table
- @p3 :combine: Composite key | __@p3b* Two or more fields__ name a row
- @p4 :unlink: Orphan | __@p4b=yellow* Points to nobody__
text @p5 To find one, __@p6* test the rows__
```

So here's what to look for. [p1] A primary key names one row, so it [p1b] can't repeat. [p2] A foreign key [p2b] points to a row in another table, and it can repeat all it wants. [p3] Sometimes it takes [p3b] more than one field to name a row. [p4] And an orphan [ti1] [p4b] points to somebody who isn't there. [p5] To find one, don't read the rule. [p6] Test the rows.

## Where to go next (outro)

[links] So the primary key names the row, the foreign key points to it, and somebody has to check that it got there. [next] In the next video, we'll go back to the spreadsheet that Bear used before it had tables, where one customer has two different credit limits.
