---
number: 5.4
title: Two sales systems, // one customer list
subtitle: Put two systems together, and prove that nothing fell out
bear: knitting
spoken: shine
links: Data Management: the chapter, and its practice questions
---

## The customer cut in half (hook)

```screen
# One good customer, __@ti1=yellow cut in two__
svg h=470
<text data-at="erp" data-fx="fade" x="0" y="110">In the wholesale system</text>
<bar x="0" y="134" width="750" height="70" class="gray" data-at="erp" data-fx="grow" />
<text data-at="erp+0.4" data-fx="fade" x="774.0" y="182" ring="erp2">$90,000</text>
<text data-at="store" data-fx="fade" x="726.0" y="352" text-anchor="end">In the online store</text>
<bar x="750" y="304" width="500" height="70" class="gray" data-at="store" data-fx="grow" />
<text data-at="store+0.4" data-fx="fade" x="1274.0" y="352" ring="store2">$60,000</text>
<path data-at="ten" data-fx="fade" d="M1000 56V440" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 9" />
<text data-at="ten" data-fx="fade" x="1000.0" y="36" text-anchor="middle" hl="ten2">Number ten buys $120,000</text>
<path data-at="both!" data-fx="fade" d="M2 396V416H1250V396" fill="none" stroke="var(--green)" stroke-width="6" />
<text data-at="both!" data-fx="fade" x="0" y="464" hl="both2*">Cedar Cafe, in all: $150,000</text>
```

Panda Industries wants to know who its ten best customers are. [ten] Right now, number ten on the list buys [ten2] $120,000 a year. [erp] And here's Cedar Cafe. Panda's wholesale system says that it buys [erp2] $90,000, so it doesn't make the list. [store] But Cedar Cafe also orders from Panda's online store, and that's another [store2] $60,000. [both] Together, it's [both2] $150,000. So one of Panda's best customers is missing, because in Panda's computers, it's [ti1] two smaller ones. [title] In this video, we'll put the two systems [steps] together, and check that nothing [short] falls out on the way.

## Forty in the middle (circles)

```screen
# Two lists, and __@ti1=yellow 40 customers on both__
svg h=470
<circle data-at="s" data-fx="fade" cx="210" cy="280" r="185" fill="var(--building)" />
<circle data-at="e" data-fx="fade" cx="450" cy="280" r="185" fill="var(--building)" />
<path data-at="b" data-fx="fade" data-hide="1" d="M330 139.2A185 185 0 0 1 330 420.8A185 185 0 0 1 330 139.2Z" fill="var(--green)" />
<path data-at="e" data-fx="fade" d="M330 139.2A185 185 0 0 1 330 420.8A185 185 0 0 1 330 139.2Z" fill="none" stroke="#ffffff" stroke-width="5" />
<text data-at="s" data-fx="fade" x="150" y="50" text-anchor="middle">Online store</text>
<text data-at="e" data-fx="fade" x="510" y="50" text-anchor="middle">ERP system</text>
<g data-at="b!" data-fx="fade"><text x="330" y="278" text-anchor="middle" font-weight="500" style="fill:#ffffff">40</text><text x="330" y="330" text-anchor="middle" style="fill:#ffffff">both</text></g>
<text data-at="s" data-fx="fade" x="780" y="150">In the online store</text>
<text data-at="s" data-fx="fade" x="1400" y="150" text-anchor="end" ring="s2">640</text>
<text data-at="e" data-fx="fade" x="780" y="222">In the ERP system</text>
<text data-at="e" data-fx="fade" x="1400" y="222" text-anchor="end" ring="e2">360</text>
<text data-at="rec" data-fx="fade" x="780" y="294">Records</text>
<text data-at="rec" data-fx="fade" x="1400" y="294" text-anchor="end" ring="rec2=black">1,000</text>
<text data-at="b!" data-fx="fade" x="780" y="366">Counted twice</text>
<text data-at="b!" data-fx="fade" x="1400" y="366" text-anchor="end" ring="b2">-40</text>
<path data-at="n!" data-fx="fade" d="M780 394H1400" stroke="var(--text)" stroke-width="3" />
<text data-at="n!" data-fx="fade" x="780" y="448" font-weight="500">Customers</text>
<text data-at="n!" data-fx="fade" x="1400" y="448" text-anchor="end" font-weight="500" ring="n2">960</text>
text @which! Neither system tells you __@which2=yellow* which 40__
```

Here's what Panda has. [s] The online store has [s2] 640 customers, [e] and the wholesale business, in the ERP system, has [e2] 360. [rec] That's [rec2] 1,000 records. So how many customers does Panda have? [pause 1.5] [b] Not 1,000, because [b2] [ti1] 40 of them buy from both. Each list has those 40 in it, [n] so there are really [n2] 960 customers. [which] And nothing in either system tells you [which2] which 40 they are. You have to work that out before you add anything up.

## Make them match (match)

```screen
# Each system writes it down __@ti1 its own way__
[left 32]
image two-forms 1:1 w=400
[right]
table Cedar Cafe | <Online store | <ERP system
- Customer | <@i1 __@i1b S-2204__ | <@i2 __@i2b 10873__
- Date | <@i1d! MM/DD/YYYY | <@i2d! YYYY-MM-DD
text @one! Pick one way, and __@one2* change the other to fit__
--- @map
# The store's data __@ti2 changes to fit__
table A sale to Cedar Cafe | <In the store | <After the change
- @d The date | <03/13/Year 2 | <@d __@d2* Year 2-03-13__
- @c The customer | <S-2204 | <@c __@c2* 10873__
--- @rows
# A mapping table says __@ti3 who is who__
[left 46]
table In the store | <In the ERP system
- @rows (hl@row) S-2204 | <10873
- @rows+0.3 S-2205 | <10431
- @rows+0.6 S-2206 | <11002
- @only! S-2207, buys only online | <@only! __@only2 A new number__
[right]
list
- (v@once) @once Cedar Cafe has __@once2* one number__
- (v@once3) @once3 All 40 show up __@once4* once__
- (x@amt) @amt The amount __@amt2=yellow* never changes__
```

Why is that hard? Look at how each system [ti1] writes down the same cafe. [i1] The store calls it [i1b] S {2204|twenty-two oh four}, [i1d] and it puts the month first in a date. [i2] The ERP system calls it [i2b] {10873|one oh eight seven three}, [i2d] and it puts the year first. [one] So an analyst picks one way of doing things, and [one2] changes the other to fit. [map] Here, the store's data [ti2] changes. [d] Every date gets [d2] turned around. [c] And every customer needs [c2] the ERP system's number. [rows] For that, the analyst builds [ti3] a mapping table. Each row has a store customer on one side, and that same customer's ERP number on the other. [only] A customer that only buys online [only2] needs a row, too. [row] There's Cedar Cafe. [once] Now its two halves have [once2] one number, [once3] and all 40 of those customers will show up [once4] once. [amt] The one thing that [amt2] shouldn't change is the amount.

## Three steps and a check (steps)

```screen
# Extract, transform, load, or __@ti1 ETL__
buckets h=210
- @x1 ![database] __@x1b Extract__
  - @x1 Copied // out of both
- @x2 ![data-kitchen] __@x2b Transform__
  - @x2 Same dates, // same numbers
- @x3 ![warehouse] __@x3b Load__
  - @x3 Put in // one place
- @x4 ![scale] __@x4b* Check__
  - @x4 Compared // to the source
--- @ways
# Four ways to bring data together
table The way | <What happens to the data
- @v0 ETL, the most common | <__@v0b* Copied into one place__
- @v1 Data virtualization | <__@v1b* It stays where it is__, and you see it together
- @v2 API | <The systems pass it on __@v2b* as things happen__
- @v3 By hand, in a spreadsheet | <People copy it, with __@v3b=yellow* the most risk of a mistake__
text @last! Every one of them needs __@last2* the same check__
```

This work has a name that you'll see on the exam. [x1] You [x1b] extract the data, which means that you copy it out of both systems. [x2] You [x2b] transform it, and that's the dates and the customer numbers. [x3] And you [x3b] load it into one place. Extract, transform, load, or [ti1] ETL. [x4] Then there's one more step that people skip. You go back and [x4b] check it against where it came from. [ways] [v0] ETL is [v0b] the most common way, but it isn't the only one. [v1] With data virtualization, the data [v1b] stays where it is, and you just see it all together. [v2] With an {API|A P I}, the systems pass data to each other [v2b] as things happen. [v3] And you can always copy it by hand into a spreadsheet, which has [v3b] the most risk of a mistake. [last] Whichever one you use, [last2] that last check is the same.

## One list on top of the other (stack)

```screen
# Stack the two lists with __@ti1 UNION ALL__
[left 58]
code SQL
- @u1 SELECT CustomerID, SaleDate, Amount
- @u1 FROM Wholesale
- @u2 (hl@u2b) UNION ALL
- @u3 SELECT CustomerID, SaleDate, Amount
- @u3 FROM StoreConverted
[right]
list
- (v@same) @same The same columns
- (v@ord) @ord In __@ord2 the same order__
--- @plain
# On its own, UNION __@ti2=yellow throws out a match__
[left 50]
table tight Cedar Cafe | <Date | Amount
- @sale1 Online store | <March 3 | $1,200
- @sale2 Wholesale | <March 3 | 1,200
text @real! __@real2 Two real sales__, for $2,400
[right]
image receipts 1:1 w=420
--- @one1
# UNION keeps one, and UNION ALL __@ti3 keeps both__
[left 50]
table tight Cedar Cafe | <Date | Amount
- Online store | <March 3 | $1,200
- Wholesale | <March 3 | 1,200
[right]
table The word | Rows | Total
- @one1 UNION | ((@one1b=black 1)) | __@one1c=yellow $1,200__
- @all1! UNION ALL | __@all1b* 2__ | __@all1b+0.3* $2,400__
```

Now that the two lists look alike, you can stack one on top of the other. In SQL, it goes like this. [u1] Select the wholesale sales. [u2] Then write [u2b] the words [ti1] {UNION ALL|union all}. [u3] And select the store's sales. [same] Both parts need the same columns, [ord] and in [ord2] the same order. [plain] But be careful with the word {UNION|union} on its own. It [ti2] throws out any row that's the same as another one, and that sounds tidy. [sale1] So say that Cedar Cafe buys $1,200 from the online store on March 3. [sale2] And it buys $1,200 from the wholesale business on the same day. [real] Those are [real2] two real sales, for $2,400. [one1] {UNION|Union} sees two rows that look the same, and keeps [one1b] one of them, so you're down to [one1c] $1,200. [all1] {UNION ALL|Union all} [ti3] keeps [all1b] both. When you want every sale, that's the one you need.

## The bar that comes up short (short)

```screen
# Does it come to __@ti1 the same $10,000,000__?
svg h=400
<text data-at="gl" data-fx="fade" x="0" y="36">General ledger</text>
<text data-at="gl" data-fx="fade" x="1480" y="36" text-anchor="end" ring="gl2">$10,000,000</text>
<bar x="0" y="62" width="1480" height="80" class="gray" data-at="gl" data-fx="grow" />
<bar x="0" y="236" width="1036" height="80" class="gray" data-at="w" data-fx="grow" />
<text data-at="w" data-fx="fade" x="0" y="366" hl="w2">ERP system: $7,000,000</text>
<bar x="1036" y="236" width="414" height="80" class="green" data-at="got" data-fx="grow" />
<text data-at="o" data-fx="fade" x="1036" y="366">Online store</text>
<path data-at="o" data-fx="fade" d="M1480 150V330" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 9" />
text @got! Together: __@got2=yellow* $9,800,000__, which is __@gap2=yellow* $200,000__ short, or __@pct2=yellow* 2%__
--- @so
# Two percent, and __@ti2=yellow nobody would notice__
[left 38]
image shrug 1:1 w=460
[right]
list
- (x@so1) @so1 Those sales __@so2 belong to somebody__
- (x@so3) @so3 For those customers, __@so4=yellow* the number is wrong__
- (v@so5) @so5 __@so6* Don't use any of it__ yet
--- @hunt
# Somewhere on the way, __@ti3=yellow $200,000 fell off__
buckets h=210
- @h1 ![filing-cabinet] Store's records
  - @h1 ((@h1b $3,000,000))
- @dates ![calendar] Step 1
  - @dates __@dates2 Dates__ turned // around
- @match ![customer-cards] Step 2
  - @match __@match2 Customers__ // matched up
- @out ![funnel] What came out
  - @out ((@out2=black $2,800,000))
```

So let's do the check. [gl] The general ledger says that Panda sold [gl2] $10,000,000 last year. [w] The ERP system has [w2] $7,000,000 of that, [o] and the online store has the other three. So when you put them together, it should come to [ti1] the same ten. [got] And it comes to [got2] $9,800,000. [gap2] Look how small that is on the screen. It's [pct2] 2 percent, [so] and [ti2] nobody would ever notice it in a report. [so1] But those sales [so2] belong to somebody, [so3] and for each of those customers, [so4] the number is wrong. [so5] So [so6] don't use any of it yet. [hunt] First find out [ti3] what's missing. [h1] The store's own records still have all [h1b] $3,000,000. [dates] We turned [dates2] the dates around, [match] we matched up [match2] the customers, [out] and only [out2] $2,800,000 came out. So where would you look? [pause 1.5]

## Finding the $200,000 (find)

```screen
# Look at __@ti1 the mapping table__ first
[left 38]
image sql-table-join 1:1 w=460
[right]
text @inn The sales were matched with __@inn2 an inner join__
list
- (x@drop) @drop A store customer with no row in the table // __@drop2=yellow* is dropped__
- (x@quiet) @quiet And __@quiet2=yellow* it doesn't tell you__
--- @st
# Four store customers __@ti2=yellow have no row__
[left 54]
code
- @st (hl@st2) SELECT s.StoreID, SUM(s.Amount)
- @st FROM StoreSales AS s
- @lj (hl@lj2) LEFT JOIN CustomerMap AS m
- @lj > ON s.StoreID = m.StoreID
- @nn (hl@nn2) WHERE m.StoreID IS NULL
- @nn GROUP BY s.StoreID
[right]
table tight Not mapped | Sales
- @four S-2637 | $72,000
- @four+0.2 S-2638 | 55,000
- @four+0.4 S-2639 | 41,000
- @four+0.6 S-2640 | 32,000
- (total) @sum! Total | ((@sum2 $200,000))
--- @add
# Add the four, and __@ti3 run it again__
[left 38]
image puzzle-fit 1:1 w=460
[right]
table Panda Industries' sales | Total
- @add The first time | $9,800,000
- @add2! The four customers | 200,000
- (total) @again! Now | ((@again2 $10,000,000))
text @cost! Next, bring in __@cost2* the product costs__
--- @marg
# Now the question __@ti4 has an answer__
[left 38]
image cafe 1:1 w=480
[right]
table Cedar Cafe | Amount
- @m1 Sales in both systems | ((@m1b $150,000))
- @m2 Cost of what it bought | ((@m2b=black (105,000)))
- (total) @m3! Gross margin | ((@m3b $45,000))
- @m4! As a share of sales | __@m4b* 30%__
```

[inn] Look at [ti1] the mapping table first. The store's sales were matched to it with [inn2] an inner join, and you know what that does with a row that has no match. [drop] It [drop2] drops it, [quiet] and [quiet2] it doesn't tell you. So let's ask for those rows. [st] Start with [st2] the store's sales. [lj] A [lj2] left join keeps every one of them. [nn] And then we ask for the ones where the mapping table [nn2] has nothing. [four] Four customers come back. Look at their numbers. They're the last four to sign up, and somebody built the mapping table [ti2] before they did. [sum] Their sales come to [sum2] $200,000, which is all of it. [add] So you add those four to the table, [add2] [ti3] you run it again, [again] and now the total is [again2] $10,000,000. [cost] Then you can bring in [cost2] the product costs, and see how much Panda makes on each customer. [pause 0.8] [marg] So look at Cedar Cafe again. [m1] It's one customer now, with [m1b] $150,000 of sales, and that puts it ahead of the customer who was number ten. [m2] What it bought cost Panda [m2b] $105,000. [m3] So Panda's gross margin is [m3b] $45,000, [m4] or [m4b] 30 percent of the sales. You couldn't get [ti4] that answer from either system by itself.

## When it doesn't agree (differ)

```screen
# Five reasons that __@ti1 two systems don't agree__
table What is different | <For example
- @f1 __@f1b* Format__ | <The month first, or the year first
- @f2 __@f2b* Duplicates__ | <One customer under two numbers
- @f3 __@f3b* Quality__ | <Blank fields, or old records
- @f4 __@f4b* Timing__ | <One list from Friday, and the other from Monday
- @f5 __@f5b* Meaning__ | <Two systems, and two ideas of a sale
--- @why
# They both say "sale" and __@ti2=yellow mean different things__
[left 38]
image dictionary-of-fields 1:1 w=460
[right]
table What counts as a sale | <Sales tax
- @w1 In the online store | <__@w1b=yellow* Included__
- @w2 In the general ledger | <__@w2b* Left out__
text @hi! So the total comes out __@hi2=yellow* too high__, // and nobody typed anything wrong
```

When [ti1] two systems don't agree, there are five places to look. We've seen two of them. [f1] One is [f1b] the format, like the dates. [f2] Another is [f2b] duplicates, like our 40 customers. [f3] The data itself [f3b] could be poor. [f4] Or the [f4b] timing's off, because the two lists were pulled on different days. [f5] And the last one is [f5b] the sneakiest. [why] Both systems have something called a sale, but they don't mean [ti2] the same thing by it. [w1] Say that the store counts what the customer paid, [w1b] with the sales tax. [w2] The ledger [w2b] doesn't, because the tax isn't Panda's money. [hi] So now the total comes out [hi2] too high, and nobody typed anything wrong.

## Six things wrong (quality)

```screen
# One customer record, and __@ti1=yellow something wrong on every line__
svg h=420
<g data-at="rec" data-fx="fade"><rect x="4" y="4" width="640" height="400" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path class="gr" d="M40 104H608" /></g>
<text data-at="rec" data-fx="fade" x="40" y="70" font-weight="500">Juniper Diner</text>
<text class="ax" data-at="rec" data-fx="fade" x="40" y="170">Number</text>
<text data-at="rec" data-fx="fade" x="250" y="170" hl="u=yellow">10512</text>
<text data-at="u!" data-fx="fade" x="720" y="170" font-weight="500" hl="u2*">Uniqueness</text>
<text class="ax" data-at="u!" data-fx="fade" x="1060" y="170">Set up twice</text>
<text class="ax" data-at="rec" data-fx="fade" x="40" y="266">ZIP code</text>
<text data-at="rec" data-fx="fade" x="250" y="266" hl="val=yellow">ABCDE</text>
<text data-at="val!" data-fx="fade" x="720" y="266" font-weight="500" hl="val2*">Validity</text>
<text class="ax" data-at="val!" data-fx="fade" x="1060" y="266">It breaks the rule</text>
<text class="ax" data-at="rec" data-fx="fade" x="40" y="362">Tax ID</text>
<rect data-at="com" data-fx="fade" data-hide="1" x="246" y="322" width="160" height="56" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="rec" data-fx="fade" d="M250 376H400" stroke="var(--line)" stroke-width="3" />
<text data-at="com!" data-fx="fade" x="720" y="362" font-weight="500" hl="com2*">Completeness</text>
<text class="ax" data-at="com!" data-fx="fade" x="1060" y="362">Nothing is there</text>
--- @con0
# Three more lines, and __@ti2=yellow three more problems__
svg h=420
<g data-at="con0" data-fx="fade"><rect x="4" y="4" width="640" height="400" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path class="gr" d="M40 104H608" /></g>
<text data-at="con0" data-fx="fade" x="40" y="70" font-weight="500">Juniper Diner</text>
<text class="ax" data-at="con0" data-fx="fade" x="40" y="170">Status</text>
<text data-at="con0" data-fx="fade" x="250" y="170" hl="con=yellow">Active</text>
<text data-at="con!" data-fx="fade" x="720" y="170" font-weight="500" hl="con2*">Consistency</text>
<text class="ax" data-at="con!" data-fx="fade" x="1060" y="170">Closed in the other system</text>
<text class="ax" data-at="con0" data-fx="fade" x="40" y="266">Balance</text>
<text data-at="con0" data-fx="fade" x="250" y="266" hl="tim=yellow">As of last Friday</text>
<text data-at="tim!" data-fx="fade" x="720" y="266" font-weight="500" hl="tim2*">Timeliness</text>
<text class="ax" data-at="tim!" data-fx="fade" x="1060" y="266">Used every day</text>
<text class="ax" data-at="con0" data-fx="fade" x="40" y="362">Terms</text>
<text data-at="con0" data-fx="fade" x="250" y="362" hl="acc=yellow">30 days</text>
<text data-at="acc!" data-fx="fade" x="720" y="362" font-weight="500" hl="acc2*">Accuracy</text>
<text class="ax" data-at="acc!" data-fx="fade" x="1060" y="362">The contract says 60</text>
--- @pair
# A date can be valid __@ti3=yellow and still be wrong__
[left 56]
table Shipped on | <Valid? | <Accurate?
- @p1 February 30 | <__@p1b=yellow* No__ | <No
- @p2 February 3 | <__@p2b* Yes__ | <@p4 __@p4b=yellow* No__
- @p3 February 13 | <__@p3b* Yes__ | <__@p3b+0.3* Yes__
[right]
list plain
- @va Valid: __@va2* it follows the rules__
- @ac Accurate: __@ac2* it's true__
- @truck It left __@truck2 February 13__
image delivery-truck 1:1 w=300
```

Putting two systems together also shows you how good the data was. [rec] Here's one customer record, and I've put [ti1] something wrong on every line. [u] This customer is in the system a second time, under another number. That's [u2] uniqueness. [val] The {ZIP|zip} code is letters, so it doesn't follow the rule for a {ZIP|zip} code. That's [val2] validity. [com] The tax ID is blank. That's [com2] completeness. [con0] [con] It's active here, and closed in the other system. That's [con2] consistency. [tim] The balance is from last Friday, and people use it every day. That's [tim2] timeliness. [acc] And the terms say 30 days, but the contract says 60. That's [acc2] accuracy. [ti2] [pair] Two of those are easy to mix up. [va] Valid means that [va2] it follows the rules. [ac] Accurate means that [ac2] it's true. [p1] A shipping date of February 30 [p1b] isn't valid, because there's no such day. [p2] February 3 is [p2b] a perfectly good date, so the computer takes it. [truck] But the truck left on [truck2] the 13th. [p4] So it's valid, [ti3] and [p4b] it's wrong. [p3] Only the 13th is [p3b] both. And if both systems say the 3rd, they're consistent, and they're both wrong.

## Before anybody uses it (recap)

```screen
# Combine it, then __@ti1 check it against the source__
recap
- @r1 The formats | Change one system __@r1b* to fit the other__
- @r2 The mapping table | __@r2b* A row for every customer__
- @r3 The total | It agrees with __@r3b* the general ledger__
- @r4 Too low | Something was __@r4b* dropped__
- @r5 Too high | __@r5b* Counted twice__, or the tax was left in
- @r6 Valid | Follows the rules, and __@r6b may not be true__
```

So [ti1] before anybody uses the combined data, [r1] get [r1b] the formats to match. [r2] Make sure that [r2b] every customer has a row in the mapping table. [r3] And check that the total still agrees with [r3b] the general ledger. [r4] If it's too low, something was [r4b] dropped. [r5] If it's too high, something was [r5b] counted twice, or the two systems mean different things. [r6] And remember that valid only means that [r6b] it follows the rules.

## Where to go next (outro)

[links] So when somebody puts two systems together for you, ask one thing first. Does it still add up to what the ledger says? [next] In the next video, you'll see two queries for every question. They look almost the same, and only one of them is right.
