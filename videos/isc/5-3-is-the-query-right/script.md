---
number: 5.3
title: The query ran. // Is the answer right?
subtitle: Three quick answers, and all three are wrong
bear: camera
spoken: shine
links: SQL Joins and Query Review: the chapter, with queries you can run, and practice questions
---

## Three quick answers (hook)

```screen
# Three questions __@ti1 for the database__
buckets h=210
- @q1 ![ledger] An auditor
  - @q1 Every entry to // __@q1b a liability account__
  - @a1! 1 line, for __@a1b $3,000__
- @q2 ![customer-cards] Credit manager
  - @q2 Customers __@q2b not // approved for $25,000__
  - @a2! __@a2b 1 name__
- @q3 ![mailbox] Internal audit
  - @q3 A vendor at // __@q3b an employee's address__
  - @a3! __@a3b None__
text @err! No error messages, and __@wrong=yellow* all three are wrong__
```

Three people at Bear Co. each [ti1] asked the database a question. [q1] An auditor wanted every entry to [q1b] the liability accounts, and got [a1] one line, for [a1b] $3,000. [q2] The credit manager wanted every customer who [q2b] isn't approved for $25,000 of credit, and got [a2] [a2b] one name. [q3] And internal audit asked whether any vendor has [q3b] the same address as an employee. [a3] [a3b] None, it said, which sounds like good news. [err] There were no error messages. And [wrong] all three answers are wrong. [title] In this video, we'll find what each query [blank] lost, and how you'd [caught] catch it.

## Above and below zero (signs)

```screen
# A debit is __@ti1 positive__, and a credit is __@ti2 negative__
svg h=560
<g data-at="e1" data-fx="fade"><column x="20" y="226.7" width="130" height="57.3" class="gray" /><text x="85" y="324.0" text-anchor="middle">Inventory</text></g>
<text data-at="e1" data-fx="fade" x="85" y="210.66666666666666" text-anchor="middle" hl="e1a">$12,000</text>
<g data-at="e1b!" data-fx="fade"><g transform="translate(0 568.0) scale(1 -1)"><column x="190" y="226.7" width="130" height="57.3" class="green" /></g><text x="255" y="268.0" text-anchor="middle">Payable</text></g>
<text data-at="e1b!" data-fx="fade" x="255" y="385.3333333333333" text-anchor="middle">-$12,000</text>
<g data-at="e2" data-fx="fade"><column x="420" y="69.0" width="130" height="215.0" class="gray" /><text x="485" y="324.0" text-anchor="middle">Cash</text></g>
<text data-at="e2" data-fx="fade" x="485" y="53.0" text-anchor="middle" hl="e2a">$45,000</text>
<g data-at="e2b!" data-fx="fade"><g transform="translate(0 568.0) scale(1 -1)"><column x="590" y="69.0" width="130" height="215.0" class="green" /></g><text x="655" y="268.0" text-anchor="middle">Loan</text></g>
<text data-at="e2b!" data-fx="fade" x="655" y="543.0" text-anchor="middle">-$45,000</text>
<g data-at="e3" data-fx="fade"><column x="820" y="269.7" width="130" height="14.3" class="gray" /><text x="885" y="324.0" text-anchor="middle">Payable</text></g>
<text data-at="e3" data-fx="fade" x="885" y="253.66666666666669" text-anchor="middle" hl="e3a">$3,000</text>
<g data-at="e3b!" data-fx="fade"><g transform="translate(0 568.0) scale(1 -1)"><column x="990" y="269.7" width="130" height="14.3" class="green" /></g><text x="1055" y="268.0" text-anchor="middle">Cash</text></g>
<text data-at="e3b!" data-fx="fade" x="1055" y="342.3333333333333" text-anchor="middle">-$3,000</text>
<path d="M0 284.0H1160" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="1215" y="184.0">Above the line:</text>
<text data-at="deb" data-fx="fade" x="1215" y="236.0" hl="deb*">debits</text>
<text class="ax" x="1215" y="364.0">Below the line:</text>
<text data-at="cre" data-fx="fade" x="1215" y="416.0" hl="cre*">credits</text>
--- @c1
# It keeps only what is __@ti3=yellow above zero__
[left 44]
code
- @c1 SELECT *
- @c1 FROM JournalEntries
- @c1 (hl@c1b) WHERE AccountCode LIKE '2%'
- @c2 (hl@c2b) > AND Amount > 0
[right]
svg h=310
<text x="0" y="40" font-weight="500">Entry</text>
<text x="210" y="40" font-weight="500">Account</text>
<text x="720" y="40" text-anchor="end" font-weight="500">Amount</text>
<path d="M0 64H720" stroke="var(--text)" stroke-width="3" />
<text data-at="three" data-fx="fade" x="0" y="124">801</text>
<text data-at="three" data-fx="fade" x="210" y="124">2100</text>
<text data-at="three" data-fx="fade" x="720" y="124" text-anchor="end">-$12,000</text>
<path data-at="gone+0.0" data-fx="fade" data-hide="1" d="M0 111H720" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M0 152H720" />
<text data-at="three+0.2" data-fx="fade" x="0" y="204">802</text>
<text data-at="three+0.2" data-fx="fade" x="210" y="204">2500</text>
<text data-at="three+0.2" data-fx="fade" x="720" y="204" text-anchor="end">-45,000</text>
<path data-at="gone+0.3" data-fx="fade" data-hide="1" d="M0 191H720" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M0 232H720" />
<text data-at="three+0.4" data-fx="fade" x="0" y="284">803</text>
<text data-at="three+0.4" data-fx="fade" x="210" y="284">2100</text>
<text data-at="three+0.4" data-fx="fade" x="720" y="284" text-anchor="end" hl="only">3,000</text>
text @asked! The auditor wanted // what Bear Co. owes, // and got __@asked2=yellow* a payment__
--- @fix
# Take out __@ti4 the line about the sign__
[left 44]
code
- @fix SELECT *
- @fix FROM JournalEntries
- @fix WHERE AccountCode LIKE '2%'
- @fix > ~~@cut AND Amount > 0~~
[right]
table tight Entry | <Account | Amount
- @back 801 | <2100 | -$12,000
- @back+0.2 802 | <2500 | -45,000
- @back+0.4 803 | <2100 | 3,000
- (total) @tot! Net credit | | ((@tot2 -$54,000))
text @gl! Compare it with __@gl2* the general ledger__
```

Start with the liabilities. Bear's system stores [deb] a debit as [ti1] a positive number, and [cre] a credit as [ti2] a negative one. [e1] So here's Bear buying [e1a] $12,000 of goods on credit. The inventory goes above the line, and [e1b] the payable goes below it. [e2] Here's a loan, for [e2a] [e2b] $45,000. [e3] And here's Bear paying a supplier [e3a] $3,000, so this time the payable is the one that's debited. [e3b] [c1] The query asks for the liability accounts, [c1b] the ones that start with a 2. [three] That gives you three lines, and so far it's fine. [c2] Then it asks for amounts [c2b] above zero. And look at what goes. [gone] Both of the new debts are credits, so [ti3] they're below the line. [only] The only thing left is the payment. [asked] The auditor asked for what Bear owes, and got [asked2] the one entry that takes some of it away. [fix] The fix is easy. [cut] Take [ti4] that line out, [back] and all three come back. [tot] Now you have a net credit of [tot2] $54,000, and that's a number you can compare with [gl] [gl2] the general ledger.

## What the pattern means (pattern)

```screen
# Where you put __@ti1 the percent sign__ matters
[left 66]
table Pattern | <Reads as | <Finds
- @p1 '2%' | <__@p1b Starts with 2__ | <__@p1c 2100 and 2500__
- @p2 '%2' | <__@p2b Ends with 2__ | <__@p2c=yellow 1202__
- @p3 '2_' | <2, then __@p3b one character__ | <__@p3c=yellow 21__
[right]
list plain
- @like LIKE __@like2 looks for a pattern__
- @pc % is __@pc2 any number // of characters__
- @un _ is __@un2 exactly one__
--- @chart
# The right pattern can still __@ti2=yellow miss something__
[left 38]
image dictionary-of-fields 1:1 w=460
[right]
list
- @ch1 Does every liability account __@ch1b start with a 2__?
- @ch2 Does __@ch2b anything else__ start with a 2?
text @ch3! Look at __@ch3b* the chart of accounts__
```

Before we leave that query, look at how it finds the liability accounts. [like] It uses the word [like2] {LIKE|like}, and a pattern. [ti1] [pc] The percent sign stands for [pc2] any number of characters. [p1] So a 2 and then a percent sign means that [p1b] it starts with 2, and after that, [p1c] anything goes. [p2] Turn it around, and it means that [p2b] it ends with 2. That finds [p2c] the inventory here, and no liability at all. [un] An underscore is different. It stands for [un2] exactly one character, [p3] so this one [p3b] finds [p3c] 21, and it misses a code with four digits. [chart] And even the right pattern depends on [ti2] something that you can't see in the query. [ch1] Does every liability account at Bear [ch1b] start with a 2, [ch2] and [ch2b] does anything else? [ch3] For that, you'd look at [ch3b] the chart of accounts.

## The customer with no number (blank)

```screen
# Who has a limit __@lim0 under $25,000__?
code
- @code WHERE CreditLimit __@code2 < 25000__
svg h=330
<path class="gr" d="M60 220H1500" />
<text class="ax" x="60" y="278" text-anchor="middle">$0</text>
<g data-at="d1" data-fx="fade"><circle cx="512" cy="220" r="14" fill="var(--green)" /></g>
<text data-at="d1" data-fx="fade" x="532" y="170" text-anchor="end" hl="d1b">Kodiak Partners</text>
<text class="ax" data-at="d1" data-fx="fade" x="512" y="278" text-anchor="middle">$20,000</text>
<g data-at="d2" data-fx="fade"><circle cx="737" cy="220" r="14" fill="var(--building)" /></g>
<text data-at="d2" data-fx="fade" x="717" y="170" text-anchor="start">Panda Industries</text>
<text class="ax" data-at="d2" data-fx="fade" x="737" y="278" text-anchor="middle">$30,000</text>
<g data-at="d3" data-fx="fade"><circle cx="1189" cy="220" r="14" fill="var(--building)" /></g>
<text data-at="d3" data-fx="fade" x="1189" y="170" text-anchor="middle">Polar Inc.</text>
<text class="ax" data-at="d3" data-fx="fade" x="1189" y="278" text-anchor="middle">$50,000</text>
<g data-at="d4" data-fx="fade"><circle cx="1415" cy="220" r="14" fill="var(--building)" /></g>
<text data-at="d4" data-fx="fade" x="1415" y="170" text-anchor="middle">Grizzly Inc.</text>
<text class="ax" data-at="d4" data-fx="fade" x="1415" y="278" text-anchor="middle">$60,000</text>
<path d="M625 96V320" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 9" fill="none" />
<text x="625" y="70" text-anchor="middle" hl="lim">$25,000</text>
--- @five
# The fifth customer has __@ti2=yellow no limit at all__
[left 38]
image blank-box-on-form 1:1 w=460
[right]
table Customer | CreditLimit
- @five Kodiak Partners | $20,000
- @five Panda Industries | 30,000
- @five Polar Inc. | 50,000
- @five Grizzly Inc. | 60,000
- @sun! Sun Bear Sporting | __@nul=yellow NULL__
text @unk! Is NULL under $25,000? __@unk2=yellow* Unknown__
--- @null
# WHERE keeps a row __@ti3 only when the test is true__
table The test | <For Sun Bear Sporting | <What comes back
- @t1 CreditLimit < 25000 | <Unknown | <@t1b __@t1b=yellow Not Sun Bear Sporting__
- @t2 CreditLimit = NULL | <Unknown | <@t2b __@t2b=yellow* Nobody at all__
--- @f
# Ask for __@ti4 both__
[left 56]
code
- @f SELECT CustomerName
- @f FROM Customers
- @f WHERE CreditLimit < 25000
- @f (hl@t3b) > OR CreditLimit IS NULL
[right]
table CustomerName
- @f1 __@f1b Kodiak Partners__
- @f1 __@f1b+0.5* Sun Bear Sporting__
```

Next, the credit manager. [code] The query asks for a limit [lim0] [code2] under [lim] $25,000. [d1] Kodiak's is [d1b] $20,000, so it comes back. [d2] Panda, [d3] Polar, [d4] and Grizzly are all higher, so they don't. So far, so good. [five] But Bear has five customers, and that's only four. [sun] The fifth is Sun Bear Sporting. Nobody ever set a limit for it, [ti2] so the database has nothing there. It has [nul] a {NULL|null}. [unk] Is nothing less than $25,000? The database won't say yes, and it won't say no. The answer is [unk2] unknown. [null] And a {WHERE|where} line keeps a row [ti3] only when the test is true. [t1] So Sun Bear is [t1b] dropped, and it's the customer that the manager most needs to hear about. Here's a worse one. [t2] You might think of asking for a limit that equals null. That's unknown, too, for every customer. So [t2b] nothing comes back, and it looks as if every customer has a limit. [f] The test that works is [t3b] {IS NULL|is null}. Ask for [ti4] both, [f1] and you get [f1b] both.

## Two ways to type an address (address)

```screen
# You would say that these are __@ti1 the same place__
buckets h=290
- @a1 ![builder] Den Builders
  - @a1 A vendor
  - @a1b! __@a1b 12 Oak St__
- @a2 ![tracker] Morgan Lee
  - @a2 An employee of Bear Co.
  - @a2b! __@a2b 12 OAK ST__
text @jn The query looks for addresses // that are __@jn2 exactly equal__
--- @chars
# The database compares __@ti2 one character at a time__
svg h=330
<text class="ax" data-at="v" data-fx="fade" x="0" y="70">The vendor</text>
<path data-at="v" data-fx="fade" d="M302 94H358" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="330" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">1</text>
<path data-at="v" data-fx="fade" d="M386 94H442" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="414" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">2</text>
<path data-at="v" data-fx="fade" d="M470 94H526" stroke="var(--line)" stroke-width="3" />
<path data-at="v" data-fx="fade" d="M554 94H610" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="582" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">O</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="636" y="26" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="v" data-fx="fade" d="M638 94H694" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="666" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">a</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="720" y="26" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="v" data-fx="fade" d="M722 94H778" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="750" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">k</text>
<path data-at="v" data-fx="fade" d="M806 94H862" stroke="var(--line)" stroke-width="3" />
<path data-at="v" data-fx="fade" d="M890 94H946" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="918" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">S</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="972" y="26" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="v" data-fx="fade" d="M974 94H1030" stroke="var(--line)" stroke-width="3" />
<text data-at="v" data-fx="fade" x="1002" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">t</text>
<rect data-at="space" data-fx="fade" data-hide="1" x="1056" y="26" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="v" data-fx="fade" d="M1058 94H1114" stroke="var(--line)" stroke-width="3" />
<text class="ax" data-at="e" data-fx="fade" x="0" y="200">The employee</text>
<path data-at="e" data-fx="fade" d="M302 224H358" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="330" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">1</text>
<path data-at="e" data-fx="fade" d="M386 224H442" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="414" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">2</text>
<path data-at="e" data-fx="fade" d="M470 224H526" stroke="var(--line)" stroke-width="3" />
<path data-at="e" data-fx="fade" d="M554 224H610" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="582" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">O</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="636" y="156" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="e" data-fx="fade" d="M638 224H694" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="666" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">A</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="720" y="156" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="e" data-fx="fade" d="M722 224H778" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="750" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">K</text>
<path data-at="e" data-fx="fade" d="M806 224H862" stroke="var(--line)" stroke-width="3" />
<path data-at="e" data-fx="fade" d="M890 224H946" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="918" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">S</text>
<rect data-at="diff" data-fx="fade" data-hide="1" x="972" y="156" width="60" height="62" rx="5" class="ink yellow" style="stroke:none" />
<path data-at="e" data-fx="fade" d="M974 224H1030" stroke="var(--line)" stroke-width="3" />
<text data-at="e" data-fx="fade" x="1002" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">T</text>
<text data-at="neq" data-fx="fade" x="0" y="310">So the two are</text>
<text data-at="neq" data-fx="fade" x="300" y="310" hl="neq2=yellow*">not equal</text>
text @one! To the database, a space is __@one2=yellow one more character__
--- @clean
# Clean __@ti3 both sides__, and compare again
[left 74]
svg h=330
<text class="ax" data-at="clean" data-fx="fade" x="0" y="70">The vendor</text>
<path data-at="clean" data-fx="fade" d="M302 94H358" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="330" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">1</text>
<path data-at="clean" data-fx="fade" d="M386 94H442" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="414" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">2</text>
<path data-at="clean" data-fx="fade" d="M470 94H526" stroke="var(--line)" stroke-width="3" />
<path data-at="clean" data-fx="fade" d="M554 94H610" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="582" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">O</text>
<path data-at="clean" data-fx="fade" d="M638 94H694" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="666" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">A</text>
<path data-at="clean" data-fx="fade" d="M722 94H778" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="750" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">K</text>
<path data-at="clean" data-fx="fade" d="M806 94H862" stroke="var(--line)" stroke-width="3" />
<path data-at="clean" data-fx="fade" d="M890 94H946" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="918" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">S</text>
<path data-at="clean" data-fx="fade" d="M974 94H1030" stroke="var(--line)" stroke-width="3" />
<text data-at="clean" data-fx="fade" x="1002" y="70" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">T</text>
<text class="ax" data-at="clean+0.5" data-fx="fade" x="0" y="200">The employee</text>
<path data-at="clean+0.5" data-fx="fade" d="M302 224H358" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="330" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">1</text>
<path data-at="clean+0.5" data-fx="fade" d="M386 224H442" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="414" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">2</text>
<path data-at="clean+0.5" data-fx="fade" d="M470 224H526" stroke="var(--line)" stroke-width="3" />
<path data-at="clean+0.5" data-fx="fade" d="M554 224H610" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="582" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">O</text>
<path data-at="clean+0.5" data-fx="fade" d="M638 224H694" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="666" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">A</text>
<path data-at="clean+0.5" data-fx="fade" d="M722 224H778" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="750" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">K</text>
<path data-at="clean+0.5" data-fx="fade" d="M806 224H862" stroke="var(--line)" stroke-width="3" />
<path data-at="clean+0.5" data-fx="fade" d="M890 224H946" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="918" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">S</text>
<path data-at="clean+0.5" data-fx="fade" d="M974 224H1030" stroke="var(--line)" stroke-width="3" />
<text data-at="clean+0.5" data-fx="fade" x="1002" y="200" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0" text-anchor="middle">T</text>
<text data-at="same" data-fx="fade" x="0" y="310">Now they</text>
<text data-at="same" data-fx="fade" x="200" y="310" hl="same2*">match</text>
[right]
image messy-to-clean-text 1:1 w=330
--- @run
# Two pairs __@ti4 turn up__
[left 56]
code
- @run SELECT v.VendorName, e.EmployeeName
- @run FROM Vendors AS v
- @run INNER JOIN Employees AS e
- @run > ON __@up UPPER__(__@tr TRIM__(v.Address))
- @run >  = UPPER(TRIM(e.Address))
[right]
table tight Vendor | <Employee
- @m Den Builders | <__@m2 Morgan Lee__
- @m+0.4 Cub Consulting | <__@m2+0.4 Riley Diaz__
--- @tell
# A match is __@ti5 a reason to look__
[left 38]
image fake-receipt 1:1 w=460
[right]
list
- (x@not) @not It isn't proof __@not2 of anything wrong__
- (v@bill) @bill An employee could send bills // from __@bill2=yellow* a company that isn't real__
- (x@still) @still You would still miss __@still2=yellow* 12 Oak Street__
```

And then the addresses. Internal audit joined the vendors to the employees, [jn] wherever the two addresses [jn2] were equal. [a1] Den Builders is at [a1b] 12 Oak Street. [a2] And so is [a2b] Morgan Lee, who works at Bear. [ti1] You can see that. Why couldn't the query? [chars] Because it compares [ti2] one character at a time. [v] Here's the vendor's address, the way somebody typed it, [e] and here's the employee's. [diff] The letters are small in one, and capitals in the other. [space] And somebody hit the space bar at the end. You'd never see that on a screen, but [one] to the database, it's [one2] one more character. [neq] So these two [neq2] aren't equal. [clean] Now take the extra space off, and make everything capitals, on [ti3] both sides. [same] And they [same2] match. [run] In the query, [tr] {TRIM|trim} takes off the space, and [up] {UPPER|upper} makes the capitals. [m] Run it again, and [ti4] two pairs [m2] turn up. What does that tell you? [tell] [not] Not that [not2] anybody did anything wrong. [bill] But an employee could be sending bills from [bill2] a company that doesn't really exist, so [ti5] you'd look into both. [still] And if somebody had typed out [still2] the word street, you'd still miss it.

## The last day of the month (dates)

```screen
# Every invoice __@ti1 from December__
[left 66]
code
- @dq SELECT *
- @dq FROM Invoices
- @btw WHERE InvoiceDate __@btw2 BETWEEN__
- @btw > __@from '2026-12-01'__ AND __@to '2026-12-31'__
text @both! It keeps __@both2* both ends__ of the range
[right]
image calendar 1:1 w=420
--- @time
# A date can have __@ti2 a time__ on it
svg h=345
<text class="ax" x="20" y="50">December 30</text>
<text class="ax" x="620" y="50">December 31</text>
<text class="ax" x="1220" y="50">January 1</text>
<path d="M20 76V330" stroke="var(--line)" stroke-width="3" />
<path d="M620 76V330" stroke="var(--line)" stroke-width="3" />
<path d="M1220 76V330" stroke="var(--line)" stroke-width="3" />
<rect data-at="run" data-fx="fade" x="0" y="110" width="620" height="54" fill="var(--green)" />
<text data-at="mid" data-fx="fade" x="640" y="150" hl="mid2=yellow">Ends at midnight</text>
<g data-at="pm" data-fx="fade"><circle cx="950" cy="230" r="15" fill="var(--text)" /></g>
<text data-at="pm" data-fx="fade" x="980" y="243" hl="pm2">3:30 p.m.</text>
<rect data-at="fixed!" data-fx="fade" x="0" y="276" width="1220" height="54" fill="var(--green)" />
<text data-at="fixed!" data-fx="fade" x="1240" y="316" hl="fixed2*">Before January 1</text>
text @lost! December 31 is __@lost2=yellow* the day you most want to check__
```

The next one is easy to miss, and it's about dates. [dq] Say that you want [ti1] every invoice from December. [btw] The word [btw2] {BETWEEN|between} gives you a range, and it keeps [both] [both2] both ends. So this line runs [from] from December 1 [to] through December 31, and that looks right. [time] But in many systems, a date has [ti2] a time on it, too. [run] Type only the date, and the database reads it as [mid] [mid2] midnight, the very start of that day. [pm] So an invoice from [pm2] 3:30 in the afternoon on December 31 comes after the end of the range, and it's gone. [lost] And the last day is [lost2] the one that an auditor most wants to see. [fixed] The safe way is to ask for everything [fixed2] before January 1.

## How you would have known (caught)

```screen
# Every row that came back __@ti1 was true__
[left 38]
image notes-check 1:1 w=480
[right]
table Liabilities | Total
- @k1 In the general ledger | ((@k1b $54,000))
- @k1c From the query | ((@k1d=black $3,000))
text @src! Use a number that __@src2* didn't come from the query__
--- @k2
# Turn the question around, and __@ti2 count__
[left 62]
table Customers | How many
- @k2 Under $25,000 | ((@k2a 1))
- @k2 $25,000 or over | ((@k2b 3))
- (total) @k2c! Counted | ((@k2d=black 4))
- @k2e! In the Customers table | ((@k2f 5))
[right]
text @k2g! __@k2g=yellow* One customer__ // is in neither
--- @k3
# With nothing to compare, __@ti3 look at the data__
[left 38]
image address-card-master 1:1 w=460
[right]
list
- (x@k3a) @k3a No total __@k3b=yellow to compare__
- (v@k3c) @k3c A result of none: __@k3d* read the addresses__
text @k3e! People type them __@k3f* in all sorts of ways__
--- @words
# Is the data __@wr relevant__, and is it __@wc complete__?
svg h=230
<path d="M440 74V54H1148V74" fill="none" stroke="var(--text)" stroke-width="3" />
<text data-at="ask2" data-fx="fade" x="794" y="36" text-anchor="middle" hl="ask2b">What you asked for</text>
<text data-at="com" data-fx="fade" x="0" y="164">Something is missing</text>
<circle data-at="com" data-fx="fade" cx="470" cy="150" r="22" fill="var(--green)" />
<circle data-at="com" data-fx="fade" cx="542" cy="150" r="22" fill="var(--green)" />
<circle data-at="com" data-fx="fade" cx="614" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
<circle data-at="com" data-fx="fade" cx="686" cy="150" r="22" fill="var(--green)" />
<circle data-at="com" data-fx="fade" cx="758" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
<circle data-at="com" data-fx="fade" cx="830" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
<circle data-at="com" data-fx="fade" cx="902" cy="150" r="22" fill="var(--green)" />
<circle data-at="com" data-fx="fade" cx="974" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
<circle data-at="com" data-fx="fade" cx="1046" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
<circle data-at="com" data-fx="fade" cx="1118" cy="150" r="20" fill="none" stroke="var(--line)" stroke-width="4" />
list
- @com2 Complete: __@com3* you got all of it__
- (x@never) @never Ours __@never2=yellow* never was__
--- @rel
# Relevant means __@ti4 nothing else__ got in
svg h=230
<path d="M440 74V54H1148V74" fill="none" stroke="var(--text)" stroke-width="3" />
<text data-at="dec" data-fx="fade" x="794" y="36" text-anchor="middle" hl="dec2">December</text>
<text data-at="nov" data-fx="fade" x="1340" y="36" text-anchor="middle" hl="nov2=yellow*">November</text>
<text data-at="rel" data-fx="fade" x="0" y="164">Something extra got in</text>
<circle data-at="rel" data-fx="fade" cx="470" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="542" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="614" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="686" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="758" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="830" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="902" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="974" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="1046" cy="150" r="22" fill="var(--green)" />
<circle data-at="rel" data-fx="fade" cx="1118" cy="150" r="22" fill="var(--green)" />
<g data-at="nov!" data-fx="fade"><circle cx="1232" cy="150" r="22" class="ink yellow" style="stroke:none" /><circle cx="1304" cy="150" r="22" class="ink yellow" style="stroke:none" /><circle cx="1376" cy="150" r="22" class="ink yellow" style="stroke:none" /><circle cx="1448" cy="150" r="22" class="ink yellow" style="stroke:none" /></g>
list
- (v@all) @all Nothing is missing
- (x@bel) @bel Some of it __@bel2=yellow* doesn't belong there__
text @want! You want __@want2* all of it, and only it__
```

So how would you have caught these? Not by reading the results, because every row that came back [ti1] was true. [k1] For the liabilities, you'd go to the general ledger. It says [k1b] $54,000, [k1c] and you have [k1d] $3,000. [src] [src2] [k2] For the credit limits, turn the question around, and [ti2] count. [k2a] One customer is under $25,000. [k2b] Three are at that or over. [k2c] That's [k2d] four, [k2e] and Bear has [k2f] five customers. [k2g] [k3] For the addresses, there's [k3a] no total [k3b] to compare. [k3c] But a result of none should make you [k3d] [ti3] look at the data itself, and you'd see that people [k3e] type addresses [k3f] in all sorts of ways. [words] On the exam, you'll see two words for this: [wr] relevant, and [wc] complete. [ask2] Start with [ask2b] what you asked for. [com] [com2] The data is complete if [com3] you got all of it. [never] Ours [never2] never was, because every one of those queries left something out. [rel] And the data is relevant if [ti4] you got nothing else. [dec] Ask for [dec2] December's unpaid invoices, forget the line with the dates, [nov] and [nov2] November's come back with them. [all] Nothing's missing, [bel] but some of it [bel2] doesn't belong there. [want] You want both: [want2] all of it, and only it.

## One whole query (whole)

```screen
# Who owes more than __@ti1 its credit limit__?
[left 38]
image scale 1:1 w=460
[right]
text @wq The credit manager wants a list
table Grizzly Inc. | Amount
- @got Unpaid invoices | ((@got2 $75,000))
- @got Credit limit | ((@got3=black $60,000))
text @true! It's true, but is it __@true2=yellow* everybody__?
--- @wf
# Read it __@ti2 one line at a time__
[left 60]
code
- @wf SELECT c.CustomerName,
- @wf > c.CreditLimit, SUM(i.Amount)
- @wf (hl@wf2) FROM Customers AS c
- @wf (hl@wj) INNER JOIN Invoices AS i
- @wf > ON c.CustomerID = i.CustomerID
- @wf (hl@ww) WHERE i.Status IN ('Open', 'Disputed')
- @wf GROUP BY c.CustomerName, c.CreditLimit
- @wf (hl@wh) HAVING SUM(i.Amount) > c.CreditLimit
[right]
list
- (v@wf2) @wf2 The right tables
- (x@wj) @wj It drops $4,000, // billed to __@wj2=yellow customer 199__
- (v@ww) @ww __@ww2 Open and disputed__: // nobody has paid
- (v@wh) @wh The total is tested // in __@wh2 HAVING__
--- @wn
# The one name is right, and __@ti3=yellow the list isn't complete__
[left 38]
image missing-names-in-list 1:1 w=460
[right]
list
- (x@wn) @wn Sun Bear Sporting __@wn2=yellow has no limit__
- (x@wi) @wi It could owe __@wi2=yellow any amount__
text @ask0! Ask for two more lists:
list plain
- @ask3! Invoices with __@ask3* no customer__
- @ask4! Customers with __@ask4* no limit__
```

Now let's read a whole query that way. [wq] The credit manager wants every customer whose unpaid invoices add up to more than [ti1] its limit. One name comes back. [got] It's Grizzly, with [got2] $75,000 unpaid, and a limit of [got3] $60,000. [true] That's true, but is it [true2] everybody? [wf] So read it [ti2] one line at a time. [wf2] It starts from the customers, and brings in the invoices, so those are the right tables. [wj] But this is an inner join. Bear has a $4,000 invoice [wj2] for customer {199|one ninety-nine}, who isn't in the customer table, so the join drops it. [ww] The {WHERE|where} line keeps [ww2] the open ones and the disputed ones, and those are the ones that nobody has paid. [wh] The test on the total is [wh2] in {HAVING|having}, where it belongs. [wn] But look at what it compares the total with. Sun Bear [wn2] has no limit. [wi] It could owe [wi2] any amount, and this query would never say so. So the one name is right, and [ti3] the list isn't complete. [ask0] You'd ask for two more: [ask3] the invoices with no customer, [ask4] and the customers with no limit.

## Six things to ask (recap)

```screen
# Read the query __@ti1 against the question__
recap
- @r1 The question | What do you want, __@r1b* in plain words__?
- @r2 The tables | Are these __@r2b* the right ones__?
- @r3 The joins | What could they __@r3b* drop, or repeat__?
- @r4 The WHERE line | __@r4b* Signs, patterns, and blanks__
- @r5 The groups | Do they __@r5b* add up the right thing__?
- @r6 The result | Do __@r6b the count and total agree__ with the source?
```

So when somebody shows you a query, don't ask whether it runs. [ti1] Go through these, in order. [r1] Say what you want, [r1b] in plain words. [r2] Then look at [r2b] the tables. [r3] Look at the joins, for rows they could [r3b] drop or repeat. [r4] Look at the {WHERE|where} line, for [r4b] a sign, a pattern, or a blank that throws out something you wanted. [r5] Check what the groups are [r5b] adding up. [r6] And then take [r6b] the count and the total, and compare them with something that didn't come from the query.

## Where to go next (outro)

[links] A query that runs has only told you that it was typed correctly. Whether it's right is still your question. [next] In the next video, we'll put two sales systems together. They should come to $10,000,000, and they come out $200,000 short. [date] See you there.
