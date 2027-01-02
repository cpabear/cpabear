---
number: 5.1
title: Read a query // in the order it runs
subtitle: Eight invoices go in, and one customer comes out
bear: books
spoken: shine
links: SQL Queries: the chapter, with queries you can run, and practice questions
---

## The customer who isn't there (hook)

```screen
# A question for the database, __@ti1 written in SQL__
[left 54]
code The query
- @q SELECT CustomerID,
- @q+0.4 > SUM(Amount) AS Total
- @q+0.8 FROM Invoices
- @q+1.2 WHERE Status = 'Open'
- @q+1.6 GROUP BY CustomerID
- @q+2 HAVING SUM(Amount) > 20000
- @q+2.4 ORDER BY Total DESC
[right]
big On the exam
list
- (x@nw) @nw You __@nw2=yellow* don't write__ a query
- (v@sh) @sh You read one, and say // __@sh2* what comes back__
--- @res
# So why __@ti2=yellow isn't Polar Inc.__ on the list?
[left 46]
table tight CustomerID | Total
- 102 | ((@gt $75,000))
text @gz Customer 102 is __@gz2 Grizzly Inc.__
[right]
table tight Polar Inc., 101 | Amount
- @pol Invoice 5001 | $12,000
- @pol+0.4 Invoice 5003 | 18,000
- (total) @sum! Both invoices | ((@sum+0.3 $30,000))
[full]
code
- @lim (hl@lim2) HAVING SUM(Amount) > 20000
```

Somebody at Bear Co. asked its database a question, [q] and this is how you ask one. The language is called [ti1] SQL. [nw] On the exam, nobody asks you [nw2] to write it. [sh] They show you a query, and you say [sh2] what comes back. [res] This one returned customer {102|one oh two}, [gz] which is [gz2] Grizzly, with [gt] $75,000. [pol] Now look at customer {101|one oh one}, Polar. It has two invoices, and they add up to [sum] $30,000. [lim] The query says [lim2] more than $20,000. So [ti2] why isn't Polar on the list? [title] In this video, you'll read a query [order] in the order it runs, and see exactly [groups] where Polar drops out.

## Two orders (order)

```screen
# The first line you read is __@ti1 nearly the last to run__
buckets h=300
- @sel ![waiter] You order
  - SELECT says __@sel2 what you want to see__
  - @ask The plate comes __@ask2 first__
- @cook ![cook] The kitchen cooks
  - @cook The plate comes __@cook2* last__
--- @nums
# Number the lines __@ti2 in the order they run__
svg h=560
<circle cx="22" cy="36" r="23" fill="var(--track)" />
<g data-at="n5" data-fx="fade" data-hide="1"><circle cx="22" cy="36" r="23" fill="var(--text)" /><text x="22" y="46" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">5</text></g>
<text x="80.0" y="48" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SELECT CustomerID,</text>
<text data-at="n5!" data-fx="fade" x="860" y="48" hl="n5+0.5">Work out these columns</text>
<text x="123.2" y="128" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SUM(Amount) AS Total</text>
<circle cx="22" cy="196" r="23" fill="var(--track)" />
<g data-at="n1" data-fx="fade" data-hide="1"><circle cx="22" cy="196" r="23" fill="var(--text)" /><text x="22" y="206" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">1</text></g>
<text x="80.0" y="208" hl="from*" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">FROM Invoices</text>
<text data-at="n1!" data-fx="fade" x="860" y="208" hl="n1+0.5">Go to this table</text>
<circle cx="22" cy="276" r="23" fill="var(--track)" />
<g data-at="n2" data-fx="fade" data-hide="1"><circle cx="22" cy="276" r="23" fill="var(--text)" /><text x="22" y="286" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">2</text></g>
<text x="80.0" y="288" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE Status = 'Open'</text>
<text data-at="n2!" data-fx="fade" x="860" y="288" hl="n2+0.5">Keep the rows that pass</text>
<circle cx="22" cy="356" r="23" fill="var(--track)" />
<g data-at="n3" data-fx="fade" data-hide="1"><circle cx="22" cy="356" r="23" fill="var(--text)" /><text x="22" y="366" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">3</text></g>
<text x="80.0" y="368" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">GROUP BY CustomerID</text>
<text data-at="n3!" data-fx="fade" x="860" y="368" hl="n3+0.5">Gather them into groups</text>
<circle cx="22" cy="436" r="23" fill="var(--track)" />
<g data-at="n4" data-fx="fade" data-hide="1"><circle cx="22" cy="436" r="23" fill="var(--text)" /><text x="22" y="446" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">4</text></g>
<text x="80.0" y="448" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">HAVING SUM(Amount) &gt; 20000</text>
<text data-at="n4!" data-fx="fade" x="860" y="448" hl="n4+0.5">Keep the groups over $20,000</text>
<circle cx="22" cy="516" r="23" fill="var(--track)" />
<g data-at="n6" data-fx="fade" data-hide="1"><circle cx="22" cy="516" r="23" fill="var(--text)" /><text x="22" y="526" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">6</text></g>
<text x="80.0" y="528" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">ORDER BY Total DESC</text>
<text data-at="n6!" data-fx="fade" x="860" y="528" hl="n6+0.5">Sort, with the largest first</text>
```

[sel] Read it from the top, and the first word is {SELECT|select}. That's the part that says [sel2] what you want to see. But think about a restaurant. [ask] You say what you want on your plate, and that's [ask2] the first thing on the order. [cook] In the kitchen, the plate comes [cook2] last. A query [ti1] works the same way. [nums] So let's number the lines [ti2] in the order they run. [n1] One, {FROM|from}. Go to the invoice table. [n2] Two, {WHERE|where}. Look at one row at a time, and keep the open ones. [n3] Three, {GROUP BY|group by}. Put the rows that are left into groups, one for each customer. [n4] Four, {HAVING|having}. Look at one group at a time, and keep the ones over $20,000. [n5] Only now, at five, does it come back to the top, and work out the two columns that you asked for. [n6] And six, {ORDER BY|order by}. Sort what's left, with the biggest first. So on the exam, don't start at the top. [from] Start at {FROM|from}.

## Row by row (where)

```screen
# Steps 1 and 2: __@ti1 eight rows__ become six
[left 38]
code
- @t (hl@t+0.3) FROM Invoices
- @w (hl@w2) WHERE Status = 'Open'
table tight Rows left | Amount
- @six! ((@six1 6)) | ((@six2 $110,000))
[right]
svg h=560
<text x="0" y="38" font-weight="500">Invoice</text>
<text x="230" y="38" font-weight="500">Customer</text>
<text x="480" y="38" font-weight="500">Status</text>
<text x="900" y="38" text-anchor="end" font-weight="500">Amount</text>
<path d="M0 60H900" stroke="var(--text)" stroke-width="3" />
<text data-at="t" data-fx="fade" x="0" y="110">5001</text>
<text data-at="t" data-fx="fade" x="230" y="110">101</text>
<text data-at="t" data-fx="fade" x="480" y="110" hl="paid">Paid</text>
<text data-at="t" data-fx="fade" x="900" y="110" text-anchor="end">$12,000</text>
<rect data-at="paid2" data-fx="fade" data-hide="1" x="0" y="70" width="460" height="50" fill="rgb(255 255 255 / 55%)" /><rect data-at="paid2" data-fx="fade" data-hide="1" x="660" y="70" width="240" height="50" fill="rgb(255 255 255 / 55%)" />
<path data-at="paid2" data-fx="fade" data-hide="1" d="M0 98H900" stroke="var(--quiet)" stroke-width="3" />
<path class="gr" d="M0 130H900" />
<text data-at="t+0.12" data-fx="fade" x="0" y="172">5002</text>
<text data-at="t+0.12" data-fx="fade" x="230" y="172">102</text>
<text data-at="t+0.12" data-fx="fade" x="480" y="172">Open</text>
<text data-at="t+0.12" data-fx="fade" x="900" y="172" text-anchor="end">45,000</text>
<path class="gr" d="M0 192H900" />
<text data-at="t+0.24" data-fx="fade" x="0" y="234">5003</text>
<text data-at="t+0.24" data-fx="fade" x="230" y="234">101</text>
<text data-at="t+0.24" data-fx="fade" x="480" y="234">Open</text>
<text data-at="t+0.24" data-fx="fade" x="900" y="234" text-anchor="end">18,000</text>
<path class="gr" d="M0 254H900" />
<text data-at="t+0.36" data-fx="fade" x="0" y="296">5004</text>
<text data-at="t+0.36" data-fx="fade" x="230" y="296">103</text>
<text data-at="t+0.36" data-fx="fade" x="480" y="296" hl="disp">Disputed</text>
<text data-at="t+0.36" data-fx="fade" x="900" y="296" text-anchor="end">9,500</text>
<rect data-at="disp2" data-fx="fade" data-hide="1" x="0" y="256" width="460" height="50" fill="rgb(255 255 255 / 55%)" /><rect data-at="disp2" data-fx="fade" data-hide="1" x="660" y="256" width="240" height="50" fill="rgb(255 255 255 / 55%)" />
<path data-at="disp2" data-fx="fade" data-hide="1" d="M0 284H900" stroke="var(--quiet)" stroke-width="3" />
<path class="gr" d="M0 316H900" />
<text data-at="t+0.48" data-fx="fade" x="0" y="358">5005</text>
<text data-at="t+0.48" data-fx="fade" x="230" y="358">102</text>
<text data-at="t+0.48" data-fx="fade" x="480" y="358">Open</text>
<text data-at="t+0.48" data-fx="fade" x="900" y="358" text-anchor="end">30,000</text>
<path class="gr" d="M0 378H900" />
<text data-at="t+0.60" data-fx="fade" x="0" y="420">5006</text>
<text data-at="t+0.60" data-fx="fade" x="230" y="420">104</text>
<text data-at="t+0.60" data-fx="fade" x="480" y="420">Open</text>
<text data-at="t+0.60" data-fx="fade" x="900" y="420" text-anchor="end">7,000</text>
<path class="gr" d="M0 440H900" />
<text data-at="t+0.72" data-fx="fade" x="0" y="482">5007</text>
<text data-at="t+0.72" data-fx="fade" x="230" y="482">199</text>
<text data-at="t+0.72" data-fx="fade" x="480" y="482">Open</text>
<text data-at="t+0.72" data-fx="fade" x="900" y="482" text-anchor="end">4,000</text>
<path class="gr" d="M0 502H900" />
<text data-at="t+0.84" data-fx="fade" x="0" y="544">5008</text>
<text data-at="t+0.84" data-fx="fade" x="230" y="544">103</text>
<text data-at="t+0.84" data-fx="fade" x="480" y="544">Open</text>
<text data-at="t+0.84" data-fx="fade" x="900" y="544" text-anchor="end">6,000</text>
--- @one
# WHERE looks at __@ti2 one row at a time__
[left 38]
image guest-list-rope 1:1 w=480
[right]
list
- (x@know) @know It can't know __@know2=yellow* a customer's total__
- (x@yet) @yet Nothing has been __@yet2=yellow added up__ yet
big @who! Whose invoice was __@who2* the first to go__?
```

Let's run it. [t] Here's the table, with [ti1] eight invoices, one to a row. [w] The {WHERE|where} line keeps a row only if [w2] its status is Open. [paid] So {5001|fifty oh one} [paid2] goes, because it's been paid. [disp] And {5004|fifty oh four} [disp2] goes, too. The customer is disputing that one. [six] That leaves [six1] six rows, and [six2] $110,000. [one] Notice that this line only ever looks at [ti2] one row. [know] It can't know [know2] what a customer owes in all, [yet] because [yet2] nothing's been added up yet. [who] And did you see whose invoice was [who2] the first to go? [pause 1.5]

## Group by group (groups)

```screen
# Step 3: __@ti1 a group for each customer__
svg h=460
<column x="40" y="270.8" width="150" height="79.2" class="gray" data-at="g1" data-fx="fade" />
<g data-at="g1" data-fx="fade"><text class="sm" x="115.0" y="396" text-anchor="middle">Polar Inc.</text></g>
<text data-at="g1" data-fx="fade" x="115.0" y="448" text-anchor="middle">$18,000</text>
<column x="356" y="152.0" width="150" height="198.0" class="gray" data-at="g2" data-fx="fade" />
<column x="356" y="20.0" width="150" height="132.0" class="gray" data-at="g2" data-fx="fade" />
<g data-at="g2" data-fx="fade"><text class="sm" x="431.0" y="396" text-anchor="middle">Grizzly Inc.</text></g>
<text data-at="g2" data-fx="fade" x="431.0" y="448" text-anchor="middle">$75,000</text>
<column x="672" y="323.6" width="150" height="26.4" class="gray" data-at="g3" data-fx="fade" />
<g data-at="g3" data-fx="fade"><text class="sm" x="747.0" y="396" text-anchor="middle">Panda Industries</text></g>
<text data-at="g3" data-fx="fade" x="747.0" y="448" text-anchor="middle">$6,000</text>
<column x="988" y="319.2" width="150" height="30.8" class="gray" data-at="g4" data-fx="fade" />
<g data-at="g4" data-fx="fade"><text class="sm" x="1063.0" y="396" text-anchor="middle">Kodiak Partners</text></g>
<text data-at="g4" data-fx="fade" x="1063.0" y="448" text-anchor="middle">$7,000</text>
<column x="1304" y="332.4" width="150" height="17.6" class="gray" data-at="g5" data-fx="fade" />
<g data-at="g5" data-fx="fade"><text class="sm" x="1379.0" y="396" text-anchor="middle">Customer 199</text></g>
<text data-at="g5" data-fx="fade" x="1379.0" y="448" text-anchor="middle">$4,000</text>
<path d="M0 350H1560" stroke="var(--text)" stroke-width="3" />
text @tot! Six rows, __@fiv* five groups__, and each one __@tot2* has a total__
--- @line
# Step 4: HAVING __@ti2 tests each total__
svg h=460
<column x="40" y="270.8" width="150" height="79.2" class="gray" />
<g><text class="sm" x="115.0" y="396" text-anchor="middle">Polar Inc.</text></g>
<text x="115.0" y="448" text-anchor="middle" ring="shrt=black">$18,000</text>
<column x="356" y="152.0" width="150" height="198.0" class="gray" />
<column x="356" y="152.0" width="150" height="198.0" class="green" data-at="keep" data-fx="fade" data-hide="1" />
<column x="356" y="20.0" width="150" height="132.0" class="gray" />
<column x="356" y="20.0" width="150" height="132.0" class="green" data-at="keep" data-fx="fade" data-hide="1" />
<g><text class="sm" x="431.0" y="396" text-anchor="middle">Grizzly Inc.</text></g>
<text x="431.0" y="448" text-anchor="middle" ring="keep2">$75,000</text>
<column x="672" y="323.6" width="150" height="26.4" class="gray" />
<g><text class="sm" x="747.0" y="396" text-anchor="middle">Panda Industries</text></g>
<text x="747.0" y="448" text-anchor="middle">$6,000</text>
<column x="988" y="319.2" width="150" height="30.8" class="gray" />
<g><text class="sm" x="1063.0" y="396" text-anchor="middle">Kodiak Partners</text></g>
<text x="1063.0" y="448" text-anchor="middle">$7,000</text>
<column x="1304" y="332.4" width="150" height="17.6" class="gray" />
<g><text class="sm" x="1379.0" y="396" text-anchor="middle">Customer 199</text></g>
<text x="1379.0" y="448" text-anchor="middle">$4,000</text>
<path d="M0 350H1560" stroke="var(--text)" stroke-width="3" />
<g data-at="line" data-fx="fade" data-hide="1"><path d="M0 262.0H1560" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" /></g>
<text class="sm" data-at="line!" data-fx="fade" x="1560" y="248.0" text-anchor="end">More than $20,000</text>
code
- @line (hl@hav) HAVING SUM(Amount) > 20000
--- @rem
# What happened to __@ti3 Polar Inc.'s other invoice__?
stack max=30000 Polar Inc., before any test
- @rem green 18000 $18,000 ;; Invoice 5003, open
- @ghost (hatch) 12000 ((@ghost2 $12,000)) ;; Invoice 5001, paid
- (mark) @with 20000 $20,000
list
- (v@with) @with With both, it would be __@with2 over the line__
- (x@gone) @gone One was gone __@gone2=yellow before anything was added__
- (x@fail) @fail So it fails at step 4, // __@fail2* because of step 2__
```

Step three gathers those six rows into [ti1] groups, one for each customer. [g1] Polar has one row left. [g2] Grizzly has two, so they stack up. [g3] Panda, [g4] Kodiak, [g5] and customer {199|one ninety-nine} have one each. [tot] Six rows became [fiv] five groups, and now [tot2] each group has a total. [line] So step four can use it. [hav] {HAVING|Having} keeps a group only when [ti2] its total is more than $20,000. [keep] And that's one group: [keep2] Grizzly. [shrt] Polar has $18,000, so it just misses. [rem] But remember [ti3] that first invoice, the one that was already paid? [ghost] It was Polar's, for [ghost2] $12,000. [with] With that one, Polar would have been [with2] over the line. [gone] But it was gone [gone2] before anybody added anything up. [fail] So Polar fails at step four, [fail2] because of what happened at step two.

## Where the rows go (count)

```screen
# Watch it __@ti1 shrink__, and see where
svg h=470
<trail y="330" stops="f 130, w 394, g 658, h 922, s 1186, o 1450" />
<g data-at="f" data-fx="fade"><rect x="55" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="224" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="194" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="164" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="134" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="104" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="74" width="150" height="16" rx="3" fill="var(--road)" /><rect x="55" y="44" width="150" height="16" rx="3" fill="var(--road)" /></g>
<text data-at="f" data-fx="fade" x="130" y="396" text-anchor="middle">FROM</text>
<text class="ax" data-at="f" data-fx="fade" x="130" y="446" text-anchor="middle" hl="f+0.6">8 invoices</text>
<g data-at="w" data-fx="fade"><rect x="319" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="319" y="224" width="150" height="16" rx="3" fill="var(--road)" /><rect x="319" y="194" width="150" height="16" rx="3" fill="var(--road)" /><rect x="319" y="164" width="150" height="16" rx="3" fill="var(--road)" /><rect x="319" y="134" width="150" height="16" rx="3" fill="var(--road)" /><rect x="319" y="104" width="150" height="16" rx="3" fill="var(--road)" /></g>
<text data-at="w" data-fx="fade" x="394" y="396" text-anchor="middle">WHERE</text>
<text class="ax" data-at="w" data-fx="fade" x="394" y="446" text-anchor="middle" hl="w+0.6">6 invoices</text>
<g data-at="g" data-fx="fade"><rect x="583" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="583" y="216" width="150" height="16" rx="3" fill="var(--road)" /><rect x="583" y="178" width="150" height="16" rx="3" fill="var(--road)" /><rect x="583" y="140" width="150" height="16" rx="3" fill="var(--road)" /><rect x="583" y="120" width="150" height="16" rx="3" fill="var(--road)" /><rect x="583" y="82" width="150" height="16" rx="3" fill="var(--road)" /></g>
<text data-at="g" data-fx="fade" x="658" y="396" text-anchor="middle">GROUP BY</text>
<text class="ax" data-at="g" data-fx="fade" x="658" y="446" text-anchor="middle" hl="g+0.6">5 groups</text>
<g data-at="h" data-fx="fade"><rect x="847" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="847" y="234" width="150" height="16" rx="3" fill="var(--road)" /></g>
<text data-at="h" data-fx="fade" x="922" y="396" text-anchor="middle">HAVING</text>
<text class="ax" data-at="h" data-fx="fade" x="922" y="446" text-anchor="middle" hl="h+0.6">1 group</text>
<g data-at="s" data-fx="fade"><rect x="1111" y="254" width="58" height="16" rx="3" fill="var(--green)" /><rect x="1177" y="254" width="84" height="16" rx="3" fill="var(--green)" /></g>
<text data-at="s" data-fx="fade" x="1186" y="396" text-anchor="middle">SELECT</text>
<text class="ax" data-at="s" data-fx="fade" x="1186" y="446" text-anchor="middle" hl="s+0.6">1 row</text>
<g data-at="o" data-fx="fade"><rect x="1375" y="254" width="58" height="16" rx="3" fill="var(--green)" /><rect x="1441" y="254" width="84" height="16" rx="3" fill="var(--green)" /></g>
<text data-at="o" data-fx="fade" x="1450" y="396" text-anchor="middle">ORDER BY</text>
<text class="ax" data-at="o" data-fx="fade" x="1450" y="446" text-anchor="middle" hl="o+0.6">Nothing to sort</text>
--- @loss
# Is a list complete? __@ti2 Read these four lines twice__
[left 38]
image analysis-review-list 1:1 w=480
[right]
text @bef Every row was lost __@bef2 before SELECT__
big @sel SELECT
text @sel What __@sel2 you see__ about each row
big @four FROM, WHERE, GROUP BY, and HAVING
text @four __@four2* Which rows are there__ at all
```

Now watch the whole thing [ti1] shrink. [f] Eight invoices come in. [w] {WHERE|Where} leaves six. [g] {GROUP BY|Group by} turns them into five groups, [h] and {HAVING|having} leaves one. [s] Then {SELECT|select} works out the two columns, the customer and the total, for that one group. [o] And with a single row, there's nothing left to sort. [loss] [bef] So everything that went missing went missing [bef2] before {SELECT|select}. That matters when somebody hands you a list, and asks whether it's complete. [sel] The top line decides [sel2] what you see about each row. [four] It's the four steps before it that decide [four2] which rows are there at all. [ti2] Those are the lines to read twice.

## A total in the wrong line (total)

```screen
# A test on a total __@ti1 goes in HAVING__
[left 34]
image sock-on-shoe 1:1 w=440
[right]
big @want You want the customers with __@want2 big totals__
code
- @bad (hl@bad2) WHERE SUM(Amount) > 20000
text @err An __@err2=yellow* error__: at step 2, __@err3 there is no total yet__
code
- @good (hl@good2) HAVING SUM(Amount) > 20000
text @ok At step 4, it tests __@ok2* each group's total__
--- @third
# This one runs, and it's __@ti2=yellow the wrong test__
[left 38]
image receipts 1:1 w=480
[right]
code
- @amt WHERE Amount > 20000
list
- @one It tests __@one2* one invoice at a time__
- @ten Ten invoices of ((@ten2 $15,000)) each
- (x@nev) @nev That customer __@nev2=yellow* never shows up__
- (x@not) @not And __@not2 nothing tells you__
--- @rule
# One row for each group, so __@ti3 one value in each column__
[left 50]
code
- @g1 SELECT CustomerID, __@g2=yellow* InvoiceID__,
- @g1 > SUM(Amount) AS Total
- @g1 FROM Invoices
- @g1 (hl@g4) GROUP BY CustomerID
text @g5 In most databases, this is __@g6=yellow* an error__
[right]
big A column in the top line has to be
list
- (v@g7) @g7 in __@g8* the GROUP BY line__, or
- (v@g9) @g9 inside __@g10* a sum or a count__
```

Here's a mistake that the exam likes. [want] You want the customers with [want2] big totals, so you write it the way you'd say it. [bad] Where [bad2] the sum is more than $20,000. [err] And you get [err2] an error. {WHERE|Where} runs at step two, and there are no groups until step three, so [err3] there's no total to test. [good] Put it in [ti1] [good2] {HAVING|having}, [ok] and it tests [ok2] each group's total. [third] The last one is harder to spot, [ti2] because it runs. [amt] Where the amount is more than $20,000. [one] That tests [one2] one invoice at a time. [ten] So a customer with ten invoices of [ten2] $15,000 each [nev] would [nev2] never show up, [not] and [not2] nothing would tell you. [pause 0.8] [rule] There's one more rule about groups. Each group becomes one row, [ti3] so it has room for one value in each column. [g1] Add [g2] the invoice number here, and it doesn't fit, because [g4] a customer can have several. [g5] Most databases give you [g6] an error. So a column in the top line has to be [g7] in [g8] the {GROUP BY|group by} line, [g9] or inside [g10] a sum or a count.

## Take one line out (try)

```screen
# __@ti1 Take out one line__, and run it again
[left 38]
code
- @cut0 FROM Invoices
- @cut0 ~~@cut WHERE Status = 'Open'~~
- @cut0 GROUP BY CustomerID
- @cut0 (hl@hav) HAVING SUM(Amount) > 20000
text @back! Nothing drops out at step 2, // so __@r1* all eight rows__ go on
[right]
table tight Customer | Every invoice | Total
- @rows Grizzly Inc. | 45,000 + 30,000 | @r2! ((@r2b $75,000))
- @rows+0.2 Polar Inc. | 12,000 + 18,000 | @r3! ((@r3b 30,000))
- @rows+0.4 (quiet@r4) Panda Industries | 9,500 + 6,000 | @r4! 15,500
- @rows+0.6 (quiet@r4) Kodiak Partners | 7,000 | @r4+0.2! 7,000
- @rows+0.8 (quiet@r4) Customer 199 | 4,000 | @r4+0.4! 4,000
--- @which
# Which one is right? __@ti2 It depends on the question__
buckets h=200
- @q1 ![magnifier] With the WHERE line
  - Who has over $20,000 // in __@q1b open invoices__?
  - Grizzly Inc.
- @q2 ![invoice] Without it
  - Who __@q2b was ever billed__ // over $20,000?
  - Grizzly Inc. and Polar Inc.
text @both! Both of them run, and __@both2=yellow* neither one tells you__
```

[cut0] One line can change the answer. [cut] [ti1] Take out the {WHERE|where} line, [rows] and leave the rest alone. [hav] Who comes back now? [pause 1.5] [back] This time, nothing drops out at step two, [r1] so all eight rows go on to the groups. [r2] Grizzly has [r2b] $75,000 again. [r3] And now Polar has [r3b] $30,000, so it's on the list, too, [r4] right below Grizzly. [which] So which query is right? You can't say until [ti2] you know the question. [q1] The first one asks who has more than $20,000 [q1b] in open invoices. [q2] The second asks [q2b] who was ever billed more than $20,000, paid or not. [both] Both of them run, and [both2] neither one tells you which question it's answering.

## Leaving things out (leave)

```screen
# Everything except __@ti1 the paid and the disputed__ ones
[left 34]
image dictionary-of-fields 1:1 w=440
[right]
code What it sounds like
- @wr WHERE Status <> 'Paid'
- @wr2 > OR Status <> 'Disputed'
text @ne <> means __@ne2* not equal__
--- @tst
# To leave out two things, __@ti2 use AND__
table An invoice that is | <Not paid? | <Not disputed? | <With OR | <With AND
- @p Paid | <@p1 No | <@p2 __@p2b Yes__ | <@po! __@po2=yellow* Stays__ | <@pa! __@pa2* Goes__
- @d Disputed | <@d1 Yes | <@d1+0.4 No | <@do! __@do2=yellow* Stays__ | <@da! __@da2* Goes__
- @oo Open | <@oo Yes | <@oo+0.3 Yes | <@oo+0.6! Stays | <@oa! __@oa2* Stays__
--- @not
# By itself, NOT covers __@ti3=yellow only one test__
code
- @short NOT __@short2* Status = 'Paid'__ OR Status = 'Disputed'
text @seven! Seven rows: __@seven2=yellow* the disputed one is back__
code
- @long NOT __@long2* (Status = 'Paid' OR Status = 'Disputed')__
text @six! Six rows: __@six2* only the open ones__
```

One more thing about {WHERE|where}, because plain English can fool you here. Say that you want every invoice [ti1] except the paid and the disputed ones. [wr] You could write, status is not paid, [wr2] or status is not disputed. [ne] Those two signs side by side mean [ne2] not equal. [tst] It sounds right, so let's test it. [p] Take a paid invoice. [p1] Is it not paid? No. [p2] Is it not disputed? [p2b] Yes. With {OR|or}, one yes is enough, [po] so [po2] it stays. [d] A disputed one [d1] passes the other test, [do] so [do2] it stays, too. [oo] And so do the open ones. That's a filter that lets everything through. [ti2] With {AND|and}, it has to pass both tests, [pa] [da] so [pa2] those two [da2] go, [oa] and only the open ones [oa2] stay. [not] You'll also see the word {NOT|not}. By itself, [short] it covers [short2] only the test [ti3] right after it. [seven] So this one leaves out the paid invoice, and then [seven2] lets the disputed one back in. [long] Put parentheses around both tests, and [long2] it covers them together: neither paid nor disputed. [six] That's [six2] the six we wanted.

## Two words on one line (mixed)

```screen
# The database does __@ti1 AND before OR__
big You want __@w1 open or disputed__ invoices, __@w2 over $10,000__
code
- @m1 WHERE Status = 'Open'
- @m2 > OR __@m2b* Status = 'Disputed' AND Amount > 10000__
list
- @m3 The amount is a test for __@m3b=yellow the disputed ones only__
- (x@m4) @m4 So every open invoice comes back, // even one for __@m4b* $4,000__
--- @par
# Parentheses __@ti2 change the answer__
code
- @m5 WHERE __@m5b* (Status = 'Open' OR Status = 'Disputed')__
- @m6 > AND Amount > 10000
table tight The query | <Rows | <What comes back
- @m7 Without parentheses | <__@m7b=yellow* 6__ | <@m7c Every open invoice
- @m8 With them | <__@m8b* 3__ | <@v1 __@v1 $45,000,__ __@v2 $18,000,__ and __@v3 $30,000__
text @look AND with OR: __@look2* look for the parentheses__
```

There's another trap when one line has both words. The database [ti1] does {AND|and} before {OR|or}, the way you multiply before you add. Say you want the invoices that are [w1] open or disputed, and [w2] over $10,000. You might write it this way. [m1] Status is open, [m2] or status is disputed and the amount is more than $10,000. But {AND|and} goes first, so it [m2b] ties those last two together. [m3] Now the amount is a test [m3b] for the disputed ones only. [m4] And every open invoice comes back, even the one for [m4b] $4,000. [par] The fix is [ti2] parentheses. [m5] Put them [m5b] around the two statuses, [m6] and the amount is a test for both. [m7] Without them, the query gives you [m7b] six rows, [m7c] all the open ones. [m8] With them, it's [m8b] three: [v1] $45,000, [v2] $18,000, and [v3] $30,000. [look] So when you see {AND|and} and {OR|or} together, [look2] look for the parentheses.

## An average that skips a blank (blank)

```screen
# One customer has __@ti1=yellow no credit limit__
[left 38]
image blank-box-on-form 1:1 w=470
[right]
table tight Customer | CreditLimit
- @c1 Polar Inc. | 50,000
- @c1+0.2 Grizzly Inc. | 60,000
- @c1+0.4 Panda Industries | 30,000
- @c1+0.6 Kodiak Partners | 20,000
- @c1+0.8 Sun Bear Sporting | __@nul=yellow* NULL__
text @nz NULL is __@nz2=yellow not zero__. It means __@nz3* nobody knows__
--- @agg
# Now ask for __@ti3 some totals__
table In the top line | Answer | <Why
- @a1 COUNT(*) | @a1b ((@a1c 5)) | <@a1d It counts rows
- @a2 COUNT(CreditLimit) | @a2b ((@a2c 4)) | <@a2d It __@a2e=yellow* skips the NULL__
- @a3 SUM(CreditLimit) | @a3b ((@a3c $160,000)) | <@a3d The four limits
- @a4 AVG(CreditLimit) | @a4b ((@a4c $40,000)) | <@a4d It divides by __@a4e* four, not five__
text @gap Five less four: __@gap2* one customer has no limit__
```

The top line can fool you, too, when it counts or adds. Here are Bear Co.'s [c1] five customers, and their credit limits. [nul] Sun Bear's is empty. A database calls that NULL. [nz] And NULL is [nz2] not the same as zero. It means that [nz3] nobody knows. Maybe [ti1] no limit was ever set. [agg] Now ask for [ti3] some totals. [a1] Count with a star counts rows, [a1b] so it's [a1c] [a1d] five. [a2] Count the credit limits, [a2b] and it's [a2c] four, [a2d] because it [a2e] skips the NULL. [a3] [a3b] The sum is [a3c] [a3d] $160,000. [a4] And the average? [a4b] It's [a4c] $40,000, [a4d] because it divides [a4e] by four, and not by five. That's fine, if you know it. [gap] And the two counts are a quick check. Five rows and four limits [gap2] means that one customer doesn't have a limit.

## The order to remember (recap)

```screen
# Rows are lost in __@ti1 the first four steps__
recap
- @r1 FROM, and any JOIN | __@r1b* Reads the tables__
- @r2 WHERE | __@r2b* Drops rows__
- @r3 GROUP BY | __@r3b* Gathers rows__ into groups
- @r4 HAVING | __@r4b* Drops groups__
- @r5 SELECT | __@r5b* Works out the columns__
- @r6 DISTINCT | __@r6b* Takes out repeats__
- @r7 ORDER BY | __@r7b* Sorts__ what is left
--- @keep
# If you keep __@ti2 only one thing__
buckets h=300
- @rule ![funnel] WHERE
  - @rule It filters __@rule1* rows__
- @rule2 ![sorter] HAVING
  - @rule2 It filters __@rule3* totals__
```

Here's [ti1] the order to know for the exam. [r1] {FROM|From}, with any join, [r1b] reads the tables. [r2] {WHERE|Where} [r2b] drops rows. [r3] {GROUP BY|Group by} [r3b] gathers what's left, [r4] and {HAVING|having} [r4b] drops whole groups. [r5] Then {SELECT|select} [r5b] works out the columns. [r6] {DISTINCT|Distinct}, which we didn't use, [r6b] takes out repeats, [r7] and {ORDER BY|order by} [r7b] sorts. [keep] If you [ti2] only keep one thing, keep this. [rule] {WHERE|Where} filters [rule1] rows, [rule2] and {HAVING|having} filters [rule3] totals.

## Where to go next (outro)

[links] So start at {FROM|from}, and follow the rows until you see where they drop out. [next] In the next video, we'll put two tables together, and a list that looks perfect will come up $4,000 short.
