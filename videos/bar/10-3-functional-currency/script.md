---
number: 10.3
title: Three currencies: the books, // the business, and the report
subtitle: Which one do you measure a foreign subsidiary in?
bear: globe
question: MCQ-BAR-00656
---

## Three currencies, one company (hook)

```screen
# Kodiak makes bike frames in Budapest
svg h=520
<g data-at="books"><icon name="book-open" x="240" y="70" size="170" /><text x="240" y="320" text-anchor="middle" font-weight="500">Forint</text><text x="240" y="386" text-anchor="middle" class="ax">Keeps its books</text></g>
<g data-at="biz"><icon name="bike" x="840" y="70" size="170" /><text x="840" y="320" text-anchor="middle" font-weight="500">Euro</text><text x="840" y="386" text-anchor="middle" class="ax">Buys and sells</text></g>
<g data-at="rep"><icon name="file-text" x="1440" y="70" size="170" /><text x="1440" y="320" text-anchor="middle" font-weight="500">Dollar</text><text x="1440" y="386" text-anchor="middle" class="ax">Its parent reports</text></g>
```

Kodiak {Kft.|K F T} makes bike frames in Budapest. [books] Its accountant keeps the books in forints, because that's Hungary's currency. [biz] But it sells the frames to shops in Germany, for euros, and it pays for its steel in euros. [rep] And its parent, Grizzly Inc., is in Chicago, and it reports in dollars. This year, all three of those currencies moved. So Kodiak has gains and losses from exchange rates. But measured against what? If you pick the wrong currency, the gain lands in the wrong place, and net income's wrong. [title] In this video, you'll learn to tell the three currencies apart, find the one that matters, and see where the gain goes.

## Three names (names)

```screen
# Each currency has a name
[left 70]
table | It is the currency of | For Kodiak
- @n1 Local | Its books | Forint
- (hl@key) @n2 Functional | Its business | Euro
- @n3 Reporting | The parent's statements | Dollar
note @same Usually, local and functional are the same ;; A shop in Paris keeps its books in euros, and lives on euros
[right]
image currency-option-floor 1:1 w=360
```

In FAR, one sale or one purchase was in a foreign currency. Here, it's a whole company. So start with the names. [n1] The local currency is the one the books are kept in. Forints. [n2] The functional currency is the one the business runs on. It's the currency that the subsidiary mainly earns, and mainly spends. For Kodiak, that's the euro. [n3] And the reporting currency is the one in the parent's consolidated statements. For a U.S. parent, that's the dollar. [same] Most of the time, the first two are the same. A shop in Paris keeps its books in euros, and lives on euros. [key] But everything you do next depends on the middle one, so that's the one to look for.

## Follow the cash (signs)

```screen
# Ask where the subsidiary really lives
table tight | Cafes in London | Assembly shop in Mexico
- @s1 Cash | Stays in London | Goes to Grizzly
- @s2 Prices | Set by local rivals | Set by a world market
- @s3 Customers | Londoners | Mostly in the U.S.
- @s4 Costs | Local staff and food | Parts from Grizzly
- @s5 Loans | A London bank | Grizzly
- @s6 Deals with the parent | Few | Nearly every day
- (total) @f Functional currency | @f1! Pound | @f2! Dollar
```

How do you find it? There are six signs, and they all ask the same thing. Does the subsidiary stand on its own, or is it an arm of the parent? Take two others that Grizzly owns. One runs cafes in London. The other one puts parts together in Mexico. [s1] The cafes' cash stays in London. The shop's cash goes to Grizzly. [s2] The cafe down the street decides what a coffee costs. A world market sets the shop's prices, and they move with exchange rates. [s3] One sells to Londoners, the other mostly to the U.S. [s4] One pays for local staff and food. The other uses parts from Grizzly. [s5] A London bank lends to one, and Grizzly lends to the other. [s6] And only one of them deals with the parent every day. [f] So what's the functional currency of each? [pause 2] [f1] The cafes live on pounds. [f2] The shop keeps its books in pesos, but it lives on dollars.

## When the signs don't agree (mixed)

```screen
# No single sign decides it
[left 46]
image old-bike-factory 1:1 w=440
[right]
table Kodiak's signs point to
- @m1 Customers | Euro
- @m2 Steel | Euro
- @m3 Wages | Forint
- @m4 Bank loan | Forint
- (total) @m5 Management's judgment | Euro
```

Real companies are messier. Look at Kodiak. [m1] Its customers pay euros. [m2] Its steel costs euros. [m3] But its workers are paid in forints, [m4] and so is the bank. No single sign decides it. Management looks at all of them, and picks the currency that best shows how the business really does. [m5] Here, that's the euro, because most of the cash comes in and goes out in euros. A question may give you one loud fact, like a big loan in some currency. One fact is a sign. It isn't the answer. And once you've picked, you stay with it, unless the business itself changes in a big way.

## Two legs of one trip (legs)

```screen
# Books to business, then business to report
svg h=560
<icon name="book-open" x="160" y="90" size="150" /><text x="160" y="306" text-anchor="middle" font-weight="500">Books</text>
<icon name="bike" x="840" y="90" size="150" /><text x="840" y="306" text-anchor="middle" font-weight="500">Business</text>
<icon name="file-text" x="1520" y="90" size="150" /><text x="1520" y="306" text-anchor="middle" font-weight="500">Report</text>
<g data-at="leg1"><text x="500" y="120" text-anchor="middle" font-weight="500">Remeasure</text></g><road y="166" from="280" to="720" class="green" data-at="leg1" />
<g data-at="leg2"><text x="1180" y="120" text-anchor="middle" font-weight="500">Translate</text></g><road y="166" from="960" to="1400" class="green" data-at="leg2" />
<g data-at="ni"><text x="500" y="430" text-anchor="middle" font-weight="500">Net income</text><text x="500" y="490" text-anchor="middle" class="ax">The business gained or lost</text></g>
<g data-at="oci"><text x="1180" y="430" text-anchor="middle" font-weight="500">OCI</text><text x="1180" y="490" text-anchor="middle" class="ax">Only the report changed</text></g>
```

Now you can put the numbers into dollars. Think of a trip with three stops. The books, then the business, then the report. [leg1] The first leg, from the books to the business, is called remeasurement. You're asking what the books would look like if they'd been kept in the functional currency all along. Kodiak lives on euros, so to Kodiak, forints are foreign money. When the forint moves, Kodiak really gains or loses. [ni] So it goes in net income, like the foreign receivable you did in FAR. [leg2] The second leg, from the business to the report, is called translation. Kodiak's business is fine in euros. You're just showing it in dollars, so that it can go in Grizzly's statements. Nobody's going to turn the whole company into cash any time soon. [oci] So that difference waits in other comprehensive income, OCI. [pause 0.8] Remeasure, net income. Translate, OCI.

## Which legs do you need? (cases)

```screen
# Skip a leg when two stops are the same
table | Books | Business | Report | You
- @c1 London cafes | Pound | Pound | Dollar | @c1b! Translate
- @c2 Mexico shop | Peso | Dollar | Dollar | @c2b! Remeasure
- @c3 Kodiak | Forint | Euro | Dollar | @c3b! Remeasure, // then translate
```

You don't always make both legs. If two stops are the same currency, there's nothing to do between them. [c1] The London cafes. The books are in pounds, and so is the business. So which leg is left? [pause 1.5] [c1b] The second one. Translate, and it goes to OCI. This is the most common case. [c2] The shop in Mexico. The business is already in dollars, and so is the report. [pause 1.5] [c2b] So all that's left is the first leg. Remeasure, and it goes to net income. [c3] And Kodiak has three different currencies. [c3b] So it makes both legs, in order. Remeasure forints into euros first, then translate the euros into dollars. That gives you one amount in net income, and another one in OCI.

## When prices double (inflation)

```screen
# A building that did not shrink
[left 46]
columns h=430 $
- @b1 Bought at $0.20 | 1,000,000
- @b2 At today's $0.05 | 250,000
[right]
table tight Prices, year by year
- @p1 Up 25% | 1.25
- @p2 Up 25% again | 1.56
- @p3 Up 30% | 2.03
- (total) @p4 Over three years | @p4 Up 103%
--- @do
# About 100% over three years changes the rule
[left 64]
note @do Remeasure it as if its functional currency were the dollar ;; Whatever the six signs say
note @real MercadoLibre did this on July 1, 2018 ;; Its Argentine subsidiaries went from the peso to the dollar
small @real Source: MercadoLibre, Form 10-Q, September 30, 2018
[right]
image forecast-hedge-shield 1:1 w=400
```

There's one case where the six signs don't matter. Say that a subsidiary buys a building for 5 million of its local currency, [b1] when that's worth $1 million. Then prices there go wild, and the currency drops from 20 cents to 5. [b2] Translate the building at today's rate, and it's $250,000. It's the same building. It didn't shrink. The currency did. So there's a rule for a highly inflationary economy. That's one where prices go up by about 100% or more over three years. And you compound it. [p1] Up 25%, [p2] up 25% again, [p3] then up 30%. Add those, and you get 80. [p4] But multiply them, and prices have more than doubled. [do] Then you stop using the local currency. You remeasure, as if the functional currency were the parent's reporting currency. For us, that's the dollar. So the gain or loss goes to net income. [real] MercadoLibre did this in 2018, when Argentina crossed the line. From July 1, its subsidiaries there went from the peso to the dollar.

## If the business changes (change)

```screen
# A new functional currency starts today
[left 64]
note @c1 Only if the facts really change ;; A sales office grows into a business of its own
note @c2 From that day forward ;; You do not restate earlier years
note @c3 The old adjustment stays in equity ;; It is not a gain or loss today
[right]
image option-shares 1:1 w=400
```

Can the functional currency change? [c1] Yes, but only if the facts really change. Say that a small sales office, paid for by the parent, grows into a business of its own. [c2] Then you use the new one from that day on, and you leave the earlier years alone. [c3] What if it goes the other way, and a local business turns into an arm of the parent? The translation adjustment that built up before then stays in equity. Changing the currency isn't a reason to put it in net income.

## Find the middle one first (recap)

```screen
# Find the functional currency, and the rest follows
recap
- @r1 What does the business run on? | @r1 That is the functional currency
- @r2 Books to business | @r2 Remeasure, to net income
- @r3 Business to report | @r3 Translate, to OCI
- @r4 Up 100% in three years | @r4 Remeasure into the reporting currency
```

So when a question gives you a foreign subsidiary, don't start with an exchange rate. [r1] Start by asking what the business runs on. [r2] If the books are in a different currency, remeasure them, and that goes to net income. [r3] If the report is in a different one, translate, and that goes to OCI. [r4] And if prices have doubled in three years, go straight to the reporting currency, and remeasure.

## Name the currency (question)

Here's one from the book. It's a Canadian subsidiary with a U.S. parent. You just have to say which description fits its functional currency. All four of them sound reasonable. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Each choice describes something, but only one is it
[left 64]
answers
- @ok The currency in which it mainly generates and spends cash
- @x1 The currency in which it keeps its books ;; The local currency
- @x2 The currency in which Bear Co. presents its consolidated statements ;; The reporting currency
- @x3 The currency in which most of its borrowings are denominated ;; One sign out of six
[right]
image working-capital-pipes 1:1 w=400
```

[ok] It's the one that it mainly earns and spends. That's the business. [x1] The currency of its books is the local currency. For a Canadian company, that's often the same one, but it doesn't have to be. [x2] The currency of the consolidated statements is the reporting currency. [x3] And the currency that it borrows in is just one of the signs. If you picked that, you let one fact decide for you.

## Where to go next (outro)

So the next time that you see a company with three currencies, look for the one in the middle. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll take the second leg. We'll translate a whole subsidiary, line by line, and you'll see why the debits and credits don't match when you're done. [date] See you there.
