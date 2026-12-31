---
number: 5.4
title: Two sales systems, // one customer list
subtitle: Put two systems together, and prove that nothing fell out
bear: knitting
question: MCQ-ISC-00133
---

## The customer cut in half (hook)

```screen
# Neither system knows how big this customer is
svg h=520
<g data-at="erp" data-fx="fade"><text x="0" y="190">Cedar Cafe, in the wholesale system</text><text x="780" y="263" class="ax">$90,000</text></g><bar x="0" y="214" width="756" height="72" class="gray" data-at="erp" data-fx="grow" />
<g data-at="store" data-fx="fade"><text x="736" y="413" text-anchor="end">And in the online store</text><text x="1284" y="413" class="ax">$60,000</text></g><bar x="756" y="364" width="504" height="72" class="gray" data-at="store" data-fx="grow" />
<g data-at="ten" data-fx="fade"><path d="M1008 70V470" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" /><text x="1008" y="42" text-anchor="middle">Number ten: $120,000</text></g>
<g data-at="both" data-fx="fade" data-hide="1"><path d="M1.5 478V496H1258.5V478" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /></g><text data-at="both" data-fx="fade" data-hide="1" x="1290" y="498" font-weight="500">$150,000</text>
```

Panda Industries wants to know who its ten best customers are. [ten] Right now, number ten on the list buys $120,000 a year. [erp] And here's Cedar Cafe. Panda's wholesale system says that it buys $90,000, so it doesn't make the list. [store] But Cedar Cafe also orders from Panda's online store, and that's another $60,000. [both] Together, it's $150,000. So one of Panda's best customers is missing, because in Panda's computers, it's two smaller ones. [title] In this video, we'll put the two systems together, and check that nothing falls out on the way.

## Forty in the middle (circles)

```screen
# Add up the two lists, and you count 40 customers twice
svg h=600
<circle data-at="s" data-fx="fade" cx="240" cy="352" r="220" fill="var(--building)" />
<circle data-at="e" data-fx="fade" cx="520" cy="352" r="220" fill="var(--building)" />
<path data-at="b" data-fx="fade" data-hide="1" d="M380.0 182.3A220 220 0 0 1 380.0 521.7A220 220 0 0 1 380.0 182.3Z" fill="var(--green)" />
<path data-at="e" data-fx="fade" d="M380.0 182.3A220 220 0 0 1 380.0 521.7A220 220 0 0 1 380.0 182.3Z" fill="none" stroke="#ffffff" stroke-width="5" />
<g data-at="s" data-fx="fade"><text x="180" y="40" text-anchor="middle">Online store</text><text x="180" y="90" class="ax" text-anchor="middle">640 in all</text><icon name="shopping-cart" x="160" y="316" size="72" /></g>
<g data-at="e" data-fx="fade"><text x="580" y="40" text-anchor="middle">ERP system</text><text x="580" y="90" class="ax" text-anchor="middle">360 in all</text><icon name="package" x="600" y="316" size="72" /></g>
<g data-at="b" data-fx="fade" data-hide="1" style="--ink:#fff"><text x="380.0" y="340" text-anchor="middle" font-weight="500" style="fill:#ffffff">40</text><text x="380.0" y="390" text-anchor="middle" style="fill:#ffffff">in both</text></g>
<g data-at="e+1.5" data-fx="fade"><text x="1000" y="250">640 + 360</text><text x="1560" y="250" text-anchor="end">1,000</text></g>
<g data-at="b+1" data-fx="fade"><text x="1000" y="330">Counted twice</text><text x="1560" y="330" text-anchor="end">-40</text></g>
<g data-at="ask" data-fx="fade" data-hide="1"><path d="M1000 362H1560" stroke="var(--text)" stroke-width="3" /><text x="1000" y="420" font-weight="500">Customers</text></g><text data-at="n" data-fx="fade" data-hide="1" x="1560" y="420" text-anchor="end" font-weight="500">960</text>
```

Here's what Panda has. [s] The online store has 640 customers, [e] and the wholesale business, in the ERP system, has 360. That's 1,000 records. [ask] So how many customers does Panda have? [pause 1.5] [b] Not 1,000, because 40 of them buy from both. Each list has those 40 in it, [n] so there are really 960 customers. And nothing in either system tells you which 40 they are. You have to work that out before you add anything up.

## Make them match (match)

```screen
# Each system has its own idea of a customer
[left 50]
image two-books 1:1 w=430
[right]
note @i1 Online store: S-2204 ;; Dates as MM/DD/YYYY
note @i2 ERP system: 10873 ;; Dates as YYYY-MM-DD
--- @map
# A mapping table says who is who
[left 36]
table tight In the store | <In the ERP
- (hl@row) @rows S-2204 | <10873
- @rows S-2205 | <10431
- @rows S-2206 | <11002
[right]
table A sale | <Before | <After
- @d Date | <MM/DD/YYYY | <YYYY-MM-DD
- @c Customer | <S-2204 | <10873
- @a Amount | <$1,200 | <$1,200
```

Why is that hard? Look at how each system writes down the same cafe. [i1] The store calls it S {2204|twenty-two oh four}, and it puts the month first in a date. [i2] The ERP system calls it {10873|one oh eight seven three}, and it puts the year first. So an analyst picks one way of doing things, and changes the other to fit. [map] Here, the store's data changes. [d] Every date gets turned around. [c] And every customer needs the ERP system's number. [rows] For that, the analyst builds a mapping table. Each row has a store customer on one side, and that same customer's ERP number on the other. A customer that only buys online needs a row, too. [row] There's Cedar Cafe. Now its two halves have one number, and all 40 of those customers will show up once. [a] The one thing that shouldn't change is the amount.

## Three steps and a check (steps)

```screen
# Extract, transform, load, and then prove it
svg h=430
<rect data-at="x4+1.2" data-fx="sweep" data-hide="1" x="1293.1" y="303.4" width="333.8" height="14.8" fill="var(--marker)" />
<trail y="190" stops="x1 200, x2 620, x3 1040, x4 1460" />
<g data-at="x1" data-fx="fade"><icon name="database" x="200" y="84" size="60" /><text x="200" y="264" text-anchor="middle" font-weight="500">Extract</text><text x="200" y="316" class="ax" text-anchor="middle">Copy it out of both</text></g>
<g data-at="x2" data-fx="fade"><icon name="wrench" x="620" y="84" size="60" /><text x="620" y="264" text-anchor="middle" font-weight="500">Transform</text><text x="620" y="316" class="ax" text-anchor="middle">Same dates and numbers</text></g>
<g data-at="x3" data-fx="fade"><icon name="warehouse" x="1040" y="84" size="60" /><text x="1040" y="264" text-anchor="middle" font-weight="500">Load</text><text x="1040" y="316" class="ax" text-anchor="middle">Put it in one place</text></g>
<g data-at="x4" data-fx="fade"><icon name="scale" x="1460" y="84" size="60" /><text x="1460" y="264" text-anchor="middle" font-weight="500">Check</text><text x="1460" y="316" class="ax" text-anchor="middle"><tspan data-at="x4+1.2" data-fx="ink" data-hide="1">Does it still add up?</tspan></text></g>
--- @ways
# There are other ways, and by hand is the riskiest
[left 68]
table  | <What happens to the data
- @v1 Data virtualization | <It stays where it is, and you see it together
- @v2 An API | <The systems swap it as things happen
- @v3 By hand, in a spreadsheet | <People copy it, with the highest risk of error
[right]
image tracker 1:1 w=350
```

This work has a name that you'll see on the exam. [x1] You extract the data, which means that you copy it out of both systems. [x2] You transform it, and that's the dates and the customer numbers. [x3] And you load it into one place. Extract, transform, load, or ETL. [x4] Then there's one more step that people skip. You go back and check it against where it came from. [ways] ETL is the most common way, but it isn't the only one. [v1] With data virtualization, the data stays where it is, and you just see it all together. [v2] With an {API|A P I}, the systems pass data to each other as things happen. [v3] And you can always copy it by hand into a spreadsheet, which has the most risk of a mistake. Whichever one you use, that last check is the same.

## The bar that comes up short (short)

```screen
# The ledger says $10,000,000, and this says $9,800,000
svg h=560
<g data-at="gl" data-fx="fade"><text x="0" y="40">General ledger</text><text x="1480" y="40" class="ax" text-anchor="end">$10,000,000</text></g>
<bar x="0" y="66" width="1480" height="90" class="gray" data-at="gl" data-fx="grow" />
<bar x="0" y="266" width="1036" height="90" class="gray" data-at="w" data-fx="grow" />
<g data-at="w" data-fx="fade"><text x="0" y="410">ERP system</text><text x="0" y="458" class="ax">$7,000,000</text></g>
<bar x="1036" y="266" width="414" height="90" class="green" data-at="got" data-fx="grow" />
<g data-at="got" data-fx="fade"><text x="1036" y="410">Online store</text><text x="1036" y="458" class="ax">$2,800,000</text></g>
<path data-at="o" data-fx="fade" d="M1480 172V366" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" />
<text data-at="gap" data-fx="fade" data-hide="1" x="1506" y="306" font-weight="500">$200,000</text>
<text data-at="pct" data-fx="fade" data-hide="1" x="1506" y="354" class="ax">short, 2%</text>
--- @hunt
# Somewhere on the way, $200,000 fell off
svg h=560
<column x="55" y="90" width="230" height="330" class="gray" data-at="hunt+0.6" data-fx="fade" />
<g data-at="hunt+0.6" data-fx="fade"><text x="170" y="62" class="ax" text-anchor="middle">$3,000,000</text><text x="170" y="474" text-anchor="middle">The store's records</text></g>
<road y="250" from="350" to="1320" around="640 1030" data-at="hunt+0.6" />
<g data-at="dates" data-fx="fade"><icon name="calendar" x="640" y="214" size="72" /><text x="640" y="350" text-anchor="middle">Dates changed</text></g>
<g data-at="match" data-fx="fade"><icon name="users" x="1030" y="214" size="72" /><text x="1030" y="350" text-anchor="middle">Customers matched</text></g>
<column x="1385" y="112" width="230" height="308" class="green" data-at="out" data-fx="fade" />
<g data-at="out" data-fx="fade"><text x="1500" y="84" class="ax" text-anchor="middle">$2,800,000</text><text x="1500" y="474" text-anchor="middle">What came through</text></g>
<path d="M0 420H340M1330 420H1670" stroke="var(--text)" stroke-width="3" />
```

So let's do the check. [gl] The general ledger says that Panda sold $10,000,000 last year. [w] The ERP system has $7,000,000 of that, [o] and the online store has the other three. So when you put them together, it should come to the same ten. [got] And it comes to $9,800,000. [gap] Look how small that is on the screen. [pct] It's 2 percent, and nobody would ever notice it in a report. But those sales belong to somebody, and for each of those customers, the number is wrong. So don't use any of it yet. [hunt] First find out what's missing. The store's own records still have all $3,000,000. [dates] We turned the dates around, [match] we matched up the customers, [out] and only $2,800,000 came out. So where would you look? [pause 2]

## Finding the $200,000 (find)

```screen
# Four store customers have no row in the mapping table
[left 56]
code
- @st SELECT s.StoreID, SUM(s.Amount)
- @st FROM StoreSales AS s
- (hl@lj) LEFT JOIN CustomerMap AS m
- > ON s.StoreID = m.StoreID
- (hl@nn) WHERE m.StoreID IS NULL
- GROUP BY s.StoreID
note @again Add those four, and run it again ;; $10,000,000, the same as the ledger
[right]
table tight Not mapped | Sales
- @four S-2637 | $72,000
- @four S-2638 | 55,000
- @four S-2639 | 41,000
- @four S-2640 | 32,000
- (total) @sum Total | $200,000
```

Look at the mapping table first. The store's sales were matched to it with an inner join, and you know what that does with a row that has no match. It drops it, and it doesn't tell you. So let's ask for those rows. [st] Start with the store's sales. [lj] A left join keeps every one of them. [nn] And then we ask for the ones where the mapping table has nothing. [four] Four customers come back. Look at their numbers. They're the last four to sign up, and somebody built the mapping table before they did. [sum] Their sales come to $200,000, which is all of it. So you add those four to the table, you run it again, [again] and now the total is $10,000,000. Then you can bring in the product costs, and see how much Panda makes on each customer.

## When it doesn't agree (differ)

```screen
# The total can come out too high, too
[left 68]
table What is different | <For example
- @f1 Format | <The month first, or the year first
- @f2 Duplicates | <One customer under two numbers
- @f3 Quality | <Blank fields, or old records
- @f4 Timing | <One list is from Friday, and the other from Monday
- (hl@why) @f5 Meaning | <A total with the sales tax in it, and one without
[right]
image data-center 1:1 w=350
```

When two systems don't agree, there are five places to look. We've seen two of them. [f1] One is the format, like the dates. [f2] Another is duplicates, like our 40 customers. [f3] The data itself could be poor. [f4] Or the timing's off, because the two lists were pulled on different days. [f5] And the last one is the sneakiest. Both systems have something called a sale, but they don't mean the same thing by it. [why] Say that the store counts what the customer paid, with the sales tax. The ledger doesn't, because the tax isn't Panda's money. So now the total comes out too high, and nobody typed anything wrong.

## Six things wrong (quality)

```screen
# One customer record, and six kinds of wrong
svg h=600
<rect data-at="rec" data-fx="fade" x="0" y="0" width="760" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="u" data-fx="sweep" data-hide="1" x="285.0" y="155.4" width="103.4" height="14.8" fill="var(--marker)" />
<text data-at="u" data-fx="fade" data-hide="1" x="860" y="168" font-weight="500">Uniqueness</text><text data-at="u+0.6" data-fx="fade" data-hide="1" x="1160" y="168" class="ax">Set up twice</text>
<rect data-at="val" data-fx="sweep" data-hide="1" x="285.0" y="233.4" width="128.9" height="14.8" fill="var(--marker)" />
<text data-at="val" data-fx="fade" data-hide="1" x="860" y="246" font-weight="500">Validity</text><text data-at="val+0.6" data-fx="fade" data-hide="1" x="1160" y="246" class="ax">Not five digits</text>
<rect data-at="com" data-fx="sweep" data-hide="1" x="285" y="311.4" width="120" height="14.8" fill="var(--marker)" />
<text data-at="com" data-fx="fade" data-hide="1" x="860" y="324" font-weight="500">Completeness</text><text data-at="com+0.6" data-fx="fade" data-hide="1" x="1160" y="324" class="ax">Nothing there</text>
<rect data-at="con" data-fx="sweep" data-hide="1" x="285.0" y="389.4" width="114.9" height="14.8" fill="var(--marker)" />
<text data-at="con" data-fx="fade" data-hide="1" x="860" y="402" font-weight="500">Consistency</text><text data-at="con+0.6" data-fx="fade" data-hide="1" x="1160" y="402" class="ax">Closed in the other system</text>
<rect data-at="tim" data-fx="sweep" data-hide="1" x="285.0" y="467.4" width="277.8" height="14.8" fill="var(--marker)" />
<text data-at="tim" data-fx="fade" data-hide="1" x="860" y="480" font-weight="500">Timeliness</text><text data-at="tim+0.6" data-fx="fade" data-hide="1" x="1160" y="480" class="ax">People use it every day</text>
<rect data-at="acc" data-fx="sweep" data-hide="1" x="285.0" y="545.4" width="132.0" height="14.8" fill="var(--marker)" />
<text data-at="acc" data-fx="fade" data-hide="1" x="860" y="558" font-weight="500">Accuracy</text><text data-at="acc+0.6" data-fx="fade" data-hide="1" x="1160" y="558" class="ax">The contract says 60</text>
<g data-at="rec" data-fx="fade" style="font-family:'Source Serif 4',serif">
<text x="40" y="66" font-weight="500">Juniper Diner</text>
<path class="gr" d="M40 100H720" />
<text x="40" y="168" class="ax">Number</text><text x="290" y="168">10512</text>
<text x="40" y="246" class="ax">ZIP code</text><text x="290" y="246">ABCDE</text>
<text x="40" y="324" class="ax">Tax ID</text>
<text x="40" y="402" class="ax">Status</text><text x="290" y="402">Active</text>
<text x="40" y="480" class="ax">Balance</text><text x="290" y="480">As of last Friday</text>
<text x="40" y="558" class="ax">Terms</text><text x="290" y="558">30 days</text>
</g>
--- @pair
# A date can be valid and still be wrong
[left 70]
table Shipped on | <Valid? | <Accurate?
- @p1 February 30 | <No | <No
- (hl@p4) @p2 February 3 | <Yes | <No
- @p3 February 13 | <Yes | <Yes
note @truck What really happened ;; The truck left on February 13
[right]
image sql-table-join 1:1 w=350
```

Putting two systems together also shows you how good the data was. [rec] Here's one customer record, and I've put something wrong on every line. [u] This customer is in the system a second time, under another number. That's uniqueness. [val] The {ZIP|zip} code is letters, so it doesn't follow the rule for a {ZIP|zip} code. That's validity. [com] The tax ID is blank. That's completeness. [con] It's active here, and closed in the other system. That's consistency. [tim] The balance is from last Friday, and people use it every day. That's timeliness. [acc] And the terms say 30 days, but the contract says 60. That's accuracy. [pair] Two of those are easy to mix up. Valid means that it follows the rules. Accurate means that it's true. [p1] A shipping date of February 30 isn't valid, because there's no such day. [p2] February 3 is a perfectly good date, so the computer takes it. [truck] But the truck left on the 13th. [p4] So it's valid, and it's wrong. [p3] Only the 13th is both. And if both systems say the 3rd, they're consistent, and they're both wrong.

## Before anybody uses it (recap)

```screen
# Combine it, then check it against the source
[left 68]
recap
- @r1 The formats | Change one system to fit the other
- @r2 The mapping table | A row for every customer
- @r3 The total | It agrees with the general ledger
- @r4 Too low | Something was dropped
- @r5 Too high | Counted twice, or tax left in
- @r6 Valid | Follows the rules, but may not be true
[right]
image cicd-release-gate 1:1 w=340
```

So before anybody uses the combined data, [r1] get the formats to match. [r2] Make sure that every customer has a row in the mapping table. [r3] And check that the total still agrees with the general ledger. [r4] If it's too low, something was dropped. [r5] If it's too high, something was counted twice, or the two systems mean different things. [r6] And remember that valid only means that it follows the rules.

## One from the book (question)

Here's one about a single number that somebody typed into a system. The system checked it, and let it through. Ask yourself what the check was looking at, and what it couldn't know. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It passed the check, and it's still wrong
[left 46]
table  | Limit
- @ap The manager approved | $8,000
- @ky The clerk keyed | 80,000
- @rg The most allowed | 100,000
[right]
answers
- @ok Accuracy ;; It isn't what the manager approved
- @x1 Completeness ;; Nothing is missing
- @x2 Uniqueness ;; It was recorded once
- @x3 Validity ;; It's in the allowed range
```

[ap] The credit manager approved $8,000. [ky] The clerk typed in $80,000. [ok] So the number in the system isn't the real one, and that's accuracy. [x3] Validity is the tempting one. [rg] But the system takes anything from $1,000 to $100,000, and $80,000 is in that range. It's valid. That's exactly why the check let it through. [x1] Nothing's missing, so it isn't completeness. [x2] And the limit was only recorded once, so it isn't uniqueness. To catch this one, somebody has to compare what's in the system with what the manager approved.

## Where to go next (outro)

So when somebody puts two systems together for you, ask one thing first. Does it still add up to what the ledger says? [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll work through a whole simulation together. You'll get eight questions and eleven queries, and match them up. [date] See you there.
