---
number: 5.3
title: The query ran. // Is the answer right?
subtitle: Three quick answers, and all three are wrong
bear: camera
question: MCQ-ISC-00267
---

## Three quick answers (hook)

```screen
# Nothing failed, and nothing is right
svg h=520
<g data-at="q1" data-fx="fade"><icon name="file-text" x="28" y="22" size="50" /><text x="86" y="60">Show every entry to a liability account</text></g>
<text data-at="q1+1.6" data-fx="fade" x="1160.0" y="60" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">1 row, for $3,000</text>
<path class="gr" d="M0 112H1560" />
<g data-at="q2" data-fx="fade"><icon name="credit-card" x="28" y="152" size="50" /><text x="86" y="190">Show every customer not approved for $25,000</text></g>
<text data-at="q2+1.6" data-fx="fade" x="1160.0" y="190" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">1 row</text>
<path class="gr" d="M0 242H1560" />
<g data-at="q3" data-fx="fade"><icon name="map-pin" x="28" y="282" size="50" /><text x="86" y="320">Show any vendor at an employee's address</text></g>
<text data-at="q3+1.6" data-fx="fade" x="1160.0" y="320" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">0 rows</text>
<text data-at="wrong" data-fx="fade" data-hide="1" x="0" y="480" font-weight="500">No errors, and three wrong answers</text>
```

Three people at Bear Co. each asked the database a question. [q1] An auditor wanted every entry to the liability accounts, and got one line, for $3,000. [q2] The credit manager wanted every customer who isn't approved for $25,000 of credit, and got one name. [q3] And internal audit asked whether any vendor has the same address as an employee. None, it said, which sounds like good news. There were no error messages. [wrong] And all three answers are wrong. [title] In this video, we'll find what each query lost, and how you'd catch it.

## Above and below zero (signs)

```screen
# The query looks above the line, and new debts are below it
svg h=600
<g data-at="e1" data-fx="fade"><column x="40" y="237.3" width="120" height="62.7" class="gray" /><text x="100.0" y="340" class="sm" text-anchor="middle">1202</text><text x="100.0" y="221.3" class="sm ax" text-anchor="middle">$12,000</text></g>
<g data-at="e1" data-fx="fade"><g transform="translate(0 600) scale(1 -1)"><column x="180" y="237.3" width="120" height="62.7" class="gray" /></g><text x="240.0" y="284" class="sm" text-anchor="middle">2100</text><text x="240.0" y="402.7" class="sm ax" text-anchor="middle">-$12,000</text></g>
<g data-at="c1" data-fx="fade" data-hide="1"><g transform="translate(0 600) scale(1 -1)"><column x="180" y="237.3" width="120" height="62.7" class="green" /></g></g>
<g data-at="e2" data-fx="fade"><column x="400" y="65.0" width="120" height="235.0" class="gray" /><text x="460.0" y="340" class="sm" text-anchor="middle">1010</text><text x="460.0" y="49.0" class="sm ax" text-anchor="middle">$45,000</text></g>
<g data-at="e2" data-fx="fade"><g transform="translate(0 600) scale(1 -1)"><column x="540" y="65.0" width="120" height="235.0" class="gray" /></g><text x="600.0" y="284" class="sm" text-anchor="middle">2500</text><text x="600.0" y="575.0" class="sm ax" text-anchor="middle">-$45,000</text></g>
<g data-at="c1" data-fx="fade" data-hide="1"><g transform="translate(0 600) scale(1 -1)"><column x="540" y="65.0" width="120" height="235.0" class="green" /></g></g>
<g data-at="e3" data-fx="fade"><column x="760" y="284.3" width="120" height="15.7" class="gray" /><text x="820.0" y="340" class="sm" text-anchor="middle">2100</text><text x="820.0" y="268.3" class="sm ax" text-anchor="middle">$3,000</text></g>
<g data-at="c1" data-fx="fade" data-hide="1"><column x="760" y="284.3" width="120" height="15.7" class="green" /></g>
<g data-at="e3" data-fx="fade"><g transform="translate(0 600) scale(1 -1)"><column x="900" y="284.3" width="120" height="15.7" class="gray" /></g><text x="960.0" y="284" class="sm" text-anchor="middle">1010</text><text x="960.0" y="355.7" class="sm ax" text-anchor="middle">-$3,000</text></g>
<path d="M0 300H1060" stroke="var(--text)" stroke-width="3" />
<rect data-at="gone" data-fx="fade" data-hide="1" x="162" y="250" width="156" height="48" fill="rgb(255 255 255 / 72%)" /><rect data-at="gone" data-fx="fade" data-hide="1" x="162" y="302" width="156" height="298" fill="rgb(255 255 255 / 72%)" />
<rect data-at="gone" data-fx="fade" data-hide="1" x="522" y="250" width="156" height="48" fill="rgb(255 255 255 / 72%)" /><rect data-at="gone" data-fx="fade" data-hide="1" x="522" y="302" width="156" height="298" fill="rgb(255 255 255 / 72%)" />
<rect data-at="c1" data-fx="fade" data-hide="1" x="882" y="250" width="156" height="48" fill="rgb(255 255 255 / 72%)" /><rect data-at="c1" data-fx="fade" data-hide="1" x="882" y="302" width="156" height="298" fill="rgb(255 255 255 / 72%)" />
<rect data-at="c1" data-fx="fade" data-hide="1" x="22" y="186" width="156" height="112" fill="rgb(255 255 255 / 72%)" /><rect data-at="c1" data-fx="fade" data-hide="1" x="22" y="302" width="156" height="50" fill="rgb(255 255 255 / 72%)" /><rect data-at="c1" data-fx="fade" data-hide="1" x="382" y="12" width="156" height="286" fill="rgb(255 255 255 / 72%)" /><rect data-at="c1" data-fx="fade" data-hide="1" x="382" y="302" width="156" height="50" fill="rgb(255 255 255 / 72%)" />
<text x="1080" y="60" class="ax">Above: debits</text>
<text x="1080" y="560" class="ax">Below: credits</text>
<text data-at="c1" data-fx="fade" x="1080.0" y="240" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE AccountCode LIKE '2%'</text>
<text data-at="c2" data-fx="fade" x="1123.2" y="300" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">AND Amount &gt; 0</text>
<text data-at="gone" data-fx="fade" x="1080" y="372">One line left: the payment</text>
--- @fix
# Take out the line about the sign
[left 50]
code
- FROM JournalEntries
- WHERE AccountCode LIKE '2%'
- ~~@cut AND Amount > 0~~
[right]
table tight Entry | <Account | Amount
- @back 801 | <2100 | -$12,000
- @back 802 | <2500 | -45,000
- @back 803 | <2100 | 3,000
- (total) @tot Liabilities | | -$54,000
```

Start with the liabilities. Bear's system stores a debit as a positive number, and a credit as a negative one. [e1] So here's Bear buying $12,000 of goods on credit. The inventory goes above the line, and the payable goes below it. [e2] Here's a loan, for $45,000. [e3] And here's Bear paying a supplier $3,000, so this time the payable is the one that's debited. [c1] The query asks for the liability accounts, the ones that start with a 2. That gives you three lines, and so far it's fine. [c2] Then it asks for amounts above zero. And look at what goes. [gone] Both of the new debts are credits, so they're below the line. The only thing left is the payment. The auditor asked for what Bear owes, and got the one entry that takes some of it away. [fix] The fix is easy. [cut] Take that line out, [back] and all three come back. [tot] Now you have a net credit of $54,000, and that's a number you can compare with the general ledger.

## What the pattern means (pattern)

```screen
# Where you put the percent sign matters
table Pattern | <Reads as | <Finds
- @p1 '2%' | <Starts with 2 | <2100 and 2500
- @p2 '%2' | <Ends with 2 | <1202
- @p3 '2_' | <2, then one more character | <21
note @chart Then look at the chart of accounts ;; Does every liability account start with 2, and does anything else?
```

Before we leave that query, look at how it finds the liability accounts. It uses the word {LIKE|like}, and a pattern. [p1] The percent sign stands for any number of characters. So a 2 and then a percent sign means that it starts with 2, and after that, anything goes. [p2] Turn it around, and it means that it ends with 2. That finds the inventory here, and no liability at all. [p3] An underscore is different. It stands for exactly one character, so this one finds 21, and it misses a code with four digits. And even the right pattern depends on something that you can't see in the query. [chart] Does every liability account at Bear start with a 2, and does anything else? For that, you'd look at the chart of accounts.

## The customer with no number (blank)

```screen
# Sun Bear is not anywhere on this scale
svg h=600
<text data-at="code" data-fx="fade" x="0.0" y="46" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE CreditLimit &lt; 25000</text>
<rect data-at="d1" data-fx="sweep" data-hide="1" x="488.6" y="243.4" width="122.9" height="14.8" fill="var(--marker)" />
<path class="gr" d="M60 300H1600" />
<text x="60" y="358" class="ax" text-anchor="middle">$0</text>
<g data-at="d1" data-fx="fade"><circle cx="550" cy="300" r="13" fill="var(--green)" /><text x="550" y="256" text-anchor="middle">Kodiak</text><text x="550" y="358" class="ax" text-anchor="middle">$20,000</text></g>
<g data-at="d2" data-fx="fade"><circle cx="795" cy="300" r="13" fill="var(--building)" /><text x="795" y="256" text-anchor="middle">Panda</text><text x="795" y="358" class="ax" text-anchor="middle">$30,000</text></g>
<g data-at="d2+0.5" data-fx="fade"><circle cx="1285" cy="300" r="13" fill="var(--building)" /><text x="1285" y="256" text-anchor="middle">Polar</text><text x="1285" y="358" class="ax" text-anchor="middle">$50,000</text></g>
<g data-at="d2+1" data-fx="fade"><circle cx="1530" cy="300" r="13" fill="var(--building)" /><text x="1530" y="256" text-anchor="middle">Grizzly</text><text x="1530" y="358" class="ax" text-anchor="middle">$60,000</text></g>
<g data-at="code" data-fx="fade"><path d="M672 160V390" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" /><text x="672" y="140" text-anchor="middle">$25,000</text></g>
<g data-at="sun" data-fx="fade" data-hide="1"><circle cx="60" cy="507" r="12" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="100" y="520">Sun Bear: NULL</text></g>
<text data-at="unk" data-fx="fade" data-hide="1" x="672.5" y="520" class="ax">Under $25,000? Unknown</text>
--- @null
# Only IS NULL finds a blank
[left 62]
table The test | <For Sun Bear
- @t1 CreditLimit < 25000 | <Unknown
- @t2 CreditLimit = NULL | <Unknown
- (hl@t3+1) @t3 CreditLimit IS NULL | <True
[right]
code @f Ask for both
- @f WHERE CreditLimit < 25000
- @f > OR CreditLimit IS NULL
list plain
- @f1 Kodiak Partners
- @f1 Sun Bear Sporting
```

Next, the credit manager. [code] The query asks for a limit under $25,000. [d1] Kodiak's is $20,000, so it comes back. [d2] Panda, Polar, and Grizzly are all higher, so they don't. So far, so good. But Bear has five customers, and that's only four. [sun] The fifth is Sun Bear Sporting. Nobody ever set a limit for it, so the database has nothing there. It has a {NULL|null}. Is nothing less than $25,000? [unk] The database won't say yes, and it won't say no. The answer is unknown. [null] And a {WHERE|where} line keeps a row only when the test is true. [t1] So Sun Bear is dropped, and it's the customer that the manager most needs to hear about. [t2] Here's a worse one. You might think of asking for a limit that equals null. That's unknown, too, for every customer. So nothing comes back, and it looks as if every customer has a limit. [t3] The test that works is {IS NULL|is null}. [f] Ask for both, [f1] and you get both.

## Two ways to type an address (address)

```screen
# You would say that these are the same place
[left 50]
image envelopes 4:3 ;; Two envelopes lie side by side on a desk with the same street address, one typed neatly and one in hurried capitals
[right]
note @a1 Den Builders, a vendor ;; 12 Oak St
note @a2 Morgan Lee, an employee ;; 12 OAK ST
--- @chars
# The database compares one character at a time
svg h=560
<rect data-at="diff" data-fx="fade" data-hide="1" x="737" y="24" width="54" height="50" rx="4" fill="var(--marker)" />
<rect data-at="diff" data-fx="fade" data-hide="1" x="823" y="24" width="54" height="50" rx="4" fill="var(--marker)" />
<rect data-at="diff" data-fx="fade" data-hide="1" x="1081" y="24" width="54" height="50" rx="4" fill="var(--marker)" />
<rect data-at="space" data-fx="fade" data-hide="1" x="1167" y="24" width="54" height="50" rx="4" fill="var(--marker)" />
<g data-at="v" data-fx="fade"><text x="0" y="60" class="ax">The vendor</text>
<path d="M393 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="420" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">1</text>
<path d="M479 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="506" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">2</text>
<path d="M565 82h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M651 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="678" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">O</text>
<path d="M737 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="764" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">a</text>
<path d="M823 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="850" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">k</text>
<path d="M909 82h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M995 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1022" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">S</text>
<path d="M1081 82h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1108" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">t</text>
<path d="M1167 82h54" stroke="var(--text)" stroke-width="3" />
</g>
<rect data-at="diff" data-fx="fade" data-hide="1" x="737" y="124" width="54" height="50" rx="4" fill="var(--marker)" />
<rect data-at="diff" data-fx="fade" data-hide="1" x="823" y="124" width="54" height="50" rx="4" fill="var(--marker)" />
<rect data-at="diff" data-fx="fade" data-hide="1" x="1081" y="124" width="54" height="50" rx="4" fill="var(--marker)" />
<g data-at="e" data-fx="fade"><text x="0" y="160" class="ax">The employee</text>
<path d="M393 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="420" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">1</text>
<path d="M479 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="506" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">2</text>
<path d="M565 182h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M651 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="678" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">O</text>
<path d="M737 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="764" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">A</text>
<path d="M823 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="850" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">K</text>
<path d="M909 182h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M995 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1022" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">S</text>
<path d="M1081 182h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1108" y="160" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">T</text>
</g>
<text data-at="space+3" data-fx="fade" data-hide="1" x="1360" y="110">Not equal</text>
<path class="gr" d="M0 246H1600" />
<g data-at="clean" data-fx="fade"><text x="0" y="350" class="ax">The vendor</text>
<path d="M393 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="420" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">1</text>
<path d="M479 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="506" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">2</text>
<path d="M565 372h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M651 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="678" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">O</text>
<path d="M737 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="764" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">A</text>
<path d="M823 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="850" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">K</text>
<path d="M909 372h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M995 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1022" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">S</text>
<path d="M1081 372h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1108" y="350" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">T</text>
</g>
<g data-at="clean" data-fx="fade"><text x="0" y="450" class="ax">The employee</text>
<path d="M393 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="420" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">1</text>
<path d="M479 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="506" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">2</text>
<path d="M565 472h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M651 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="678" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">O</text>
<path d="M737 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="764" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">A</text>
<path d="M823 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="850" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">K</text>
<path d="M909 472h54" stroke="var(--ahead)" stroke-width="3" />
<path d="M995 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1022" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">S</text>
<path d="M1081 472h54" stroke="var(--ahead)" stroke-width="3" />
<text x="1108" y="450" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;letter-spacing:0">T</text>
</g>
<text data-at="same" data-fx="fade" data-hide="1" x="1360" y="400">Equal</text>
--- @run
# Clean both sides, and two pairs turn up
[left 54]
code
- FROM Vendors AS v
- INNER JOIN Employees AS e
- > ON UPPER(TRIM(v.Address))
- >  = UPPER(TRIM(e.Address))
[right]
table tight Vendor | <Employee
- @m Den Builders | <Morgan Lee
- @m Cub Consulting | <Riley Diaz
note @still It still misses ;; 12 Oak Street
```

And then the addresses. Internal audit joined the vendors to the employees, wherever the two addresses were equal. [a1] Den Builders is at 12 Oak Street. [a2] And so is Morgan Lee, who works at Bear. You can see that. Why couldn't the query? [chars] Because it compares one character at a time. [v] Here's the vendor's address, the way somebody typed it, [e] and here's the employee's. [diff] The letters are small in one, and capitals in the other. [space] And somebody hit the space bar at the end. You'd never see that on a screen, but to the database, it's one more character. So these two aren't equal. [clean] Now take the extra space off, and make everything capitals, on both sides. [same] And they match. [run] In the query, {TRIM|trim} takes off the space, and {UPPER|upper} makes the capitals. [m] Run it again, and two pairs turn up. What does that tell you? Not that anybody did anything wrong. But an employee could be sending bills from a company that doesn't really exist, so you'd look into both. [still] And if somebody had typed out the word street, you'd still miss it.

## How you would have known (caught)

```screen
# Each one had something to check it against
table The query | <Check it against | <What you would see
- @k1 Liabilities | <The general ledger | <$3,000 here, and $54,000 there
- @k2 Credit limits | <The number of customers | <1 under and 3 over, out of 5
- @k3 Addresses | <The addresses themselves | <Typed in different ways
--- @words
# Is it relevant, and is it complete?
svg h=520
<g data-at="ask" data-fx="fade"><text x="884.0" y="50" text-anchor="middle">What you asked for</text><path d="M534 104V84H1234V104" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="com" data-fx="fade"><text x="0" y="192" font-weight="500">Not complete</text><text x="0" y="242" class="ax">Something was left out</text></g>
<g data-at="com" data-fx="fade"><circle cx="560" cy="204" r="21" fill="var(--green)" /><circle cx="632" cy="204" r="21" fill="var(--green)" /><circle cx="704" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /><circle cx="776" cy="204" r="21" fill="var(--green)" /><circle cx="848" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /><circle cx="920" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /><circle cx="992" cy="204" r="21" fill="var(--green)" /><circle cx="1064" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /><circle cx="1136" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /><circle cx="1208" cy="204" r="19.5" fill="none" stroke="var(--ahead)" stroke-width="3" /></g>
<g data-at="rel" data-fx="fade"><text x="0" y="372" font-weight="500">Not relevant</text><text x="0" y="422" class="ax">Something extra got in</text></g>
<g data-at="rel" data-fx="fade"><circle cx="560" cy="384" r="21" fill="var(--green)" /><circle cx="632" cy="384" r="21" fill="var(--green)" /><circle cx="704" cy="384" r="21" fill="var(--green)" /><circle cx="776" cy="384" r="21" fill="var(--green)" /><circle cx="848" cy="384" r="21" fill="var(--green)" /><circle cx="920" cy="384" r="21" fill="var(--green)" /><circle cx="992" cy="384" r="21" fill="var(--green)" /><circle cx="1064" cy="384" r="21" fill="var(--green)" /><circle cx="1136" cy="384" r="21" fill="var(--green)" /><circle cx="1208" cy="384" r="21" fill="var(--green)" /></g><g data-at="nov" data-fx="fade" data-hide="1"><circle cx="1316.0" cy="384" r="21" fill="var(--road)" /><circle cx="1388.0" cy="384" r="21" fill="var(--road)" /><circle cx="1460.0" cy="384" r="21" fill="var(--road)" /><circle cx="1532.0" cy="384" r="21" fill="var(--road)" /></g>
```

So how would you have caught these? Not by reading the results, because every row that came back was true. [k1] For the liabilities, you'd go to the general ledger. It says $54,000, and you have $3,000. [k2] For the credit limits, turn the question around, and count. One customer is under $25,000. Three are at that or over. That's four, and Bear has five customers. [k3] For the addresses, there's no total to compare. But a result of none should make you look at the data itself, and you'd see that people type addresses in all sorts of ways. [words] On the exam, you'll see two words for this: relevant, and complete. [ask] Start with what you asked for. [com] The data is complete if you got all of it. Ours never was, because every one of those queries left something out. [rel] And the data is relevant if you got nothing else. Ask for December's unpaid invoices, forget the line with the dates, [nov] and November's come back with them. Nothing's missing, but some of it doesn't belong there. You want both: all of it, and only it.

## Six things to ask (recap)

```screen
# Read the query against the question
recap
- @r1 The question | What do you want, in plain words?
- @r2 The tables | Are these the right ones?
- @r3 The joins | What could they drop, or repeat?
- @r4 The WHERE line | Signs, patterns, and blanks
- @r5 The groups | Do they add up the right thing?
- @r6 The result | Do the count and total agree with the source?
```

So when somebody shows you a query, don't ask whether it runs. Go through these, in order. [r1] Say what you want, in plain words. [r2] Then look at the tables. [r3] Look at the joins, for rows they could drop or repeat. [r4] Look at the {WHERE|where} line, for a sign, a pattern, or a blank that throws out something you wanted. [r5] Check what the groups are adding up. [r6] And then take the count and the total, and compare them with something that didn't come from the query.

## One from the book (question)

Here's one from the chapter, and this time it's about revenue. The debits and credits are stored the same way. But read what this auditor wants, because it isn't everything in those accounts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two things to get right: the 4, and the sign
[left 25]
table Code | Amount
- (hl@w1) 4000 | -$8,000
- (hl@w1) 4000 | -21,000
- 4100 | 2,000
- 1104 | -5,000
[right]
answers
- @x1 `WHERE AccountCode LIKE '%4' AND Amount < 0` ;; Ends with 4, such as 1104
- @ok `WHERE AccountCode LIKE '4%' AND Amount < 0` ;; Starts with 4, and it's a credit
- @x2 `WHERE AccountCode LIKE '4%' AND Amount > 0` ;; The debits, such as returns
- @x3 `WHERE AccountCode LIKE '4_' AND Amount < 0` ;; Codes with only two characters
```

Try each one on a few lines like these. The auditor wants only the credits to revenue. [w1] So the code has to start with a 4, and the amount has to be below zero. [ok] That's a 4 and then a percent sign, with an amount less than zero. [x1] Put the percent sign first, and you get the last line instead, because {1104|eleven oh four} ends with a 4. [x2] An amount above zero gives you the debits, such as a return, and that's the opposite of what the auditor wants. [x3] And with an underscore, the code can have only two characters. Every code at Bear has four, so nothing would come back.

## Where to go next (outro)

A query that runs has only told you that it was typed correctly. Whether it's right is still your question. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll put two sales systems together. They should come to $10,000,000, and they come out $200,000 short. [date] See you there.
