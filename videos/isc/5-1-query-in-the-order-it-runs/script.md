---
number: 5.1
title: Read a query // in the order it runs
subtitle: Eight invoices go in, and one customer comes out
bear: books
question: MCQ-ISC-00228
---

## The customer who isn't there (hook)

```screen
# Grizzly is on the list, and Polar is not
[left 50]
code
- @q SELECT CustomerID,
- @q > SUM(Amount) AS Total
- @q FROM Invoices
- @q WHERE Status = 'Open'
- @q GROUP BY CustomerID
- @q (hl@lim) HAVING SUM(Amount) > 20000
- @q ORDER BY Total DESC
[right]
table tight CustomerID | Total
- @res 102 | $75,000
table tight Polar's invoices | Amount
- @pol 5001 | $12,000
- @pol 5003 | 18,000
- (total) @sum Total | $30,000
```

Somebody at Bear Co. asked its database a question, [q] and this is how you ask one. The language is called SQL. On the exam, nobody asks you to write it. They show you a query, and you say what comes back. [res] This one returned customer {102|one oh two}, which is Grizzly, with $75,000. [pol] Now look at customer {101|one oh one}, Polar. It has two invoices, [sum] and they add up to $30,000. [lim] The query says more than $20,000. So why isn't Polar on the list? [title] In this video, you'll read a query in the order it runs, and see exactly where Polar drops out.

## Two orders (order)

```screen
# The first line you read is nearly the last to run
[left 50]
image kitchen 4:3 ;; A waiter reads an order at a kitchen window, while the cook inside is still taking vegetables out of a refrigerator
[right]
note @ask On the order ;; What's on the plate comes first
note @cook In the kitchen ;; The plate comes last
--- @nums
# Number the lines in the order they run
svg h=600
<text x="80.0" y="48" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SELECT CustomerID,</text>
<text x="123.2" y="128" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SUM(Amount) AS Total</text>
<text x="80.0" y="208" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">FROM Invoices</text>
<text x="80.0" y="288" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE Status = 'Open'</text>
<text x="80.0" y="368" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">GROUP BY CustomerID</text>
<text x="80.0" y="448" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">HAVING SUM(Amount) &gt; 20000</text>
<text x="80.0" y="528" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">ORDER BY Total DESC</text>
<circle cx="22" cy="196" r="23" fill="var(--track)" />
<g data-at="n1" data-fx="fade" data-hide="1"><circle cx="22" cy="196" r="23" fill="var(--text)" /><text x="22" y="206.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">1</text></g>
<text data-at="n1" data-fx="fade" x="860" y="208">Go to this table</text>
<circle cx="22" cy="276" r="23" fill="var(--track)" />
<g data-at="n2" data-fx="fade" data-hide="1"><circle cx="22" cy="276" r="23" fill="var(--text)" /><text x="22" y="286.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">2</text></g>
<text data-at="n2" data-fx="fade" x="860" y="288">Keep the rows that pass</text>
<circle cx="22" cy="356" r="23" fill="var(--track)" />
<g data-at="n3" data-fx="fade" data-hide="1"><circle cx="22" cy="356" r="23" fill="var(--text)" /><text x="22" y="366.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">3</text></g>
<text data-at="n3" data-fx="fade" x="860" y="368">Gather them into groups</text>
<circle cx="22" cy="436" r="23" fill="var(--track)" />
<g data-at="n4" data-fx="fade" data-hide="1"><circle cx="22" cy="436" r="23" fill="var(--text)" /><text x="22" y="446.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">4</text></g>
<text data-at="n4" data-fx="fade" x="860" y="448">Keep the groups that pass</text>
<circle cx="22" cy="36" r="23" fill="var(--track)" />
<g data-at="n5" data-fx="fade" data-hide="1"><circle cx="22" cy="36" r="23" fill="var(--text)" /><text x="22" y="46.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">5</text></g>
<text data-at="n5" data-fx="fade" x="860" y="48">Work out these columns</text>
<circle cx="22" cy="516" r="23" fill="var(--track)" />
<g data-at="n6" data-fx="fade" data-hide="1"><circle cx="22" cy="516" r="23" fill="var(--text)" /><text x="22" y="526.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">6</text></g>
<text data-at="n6" data-fx="fade" x="860" y="528">Sort, with the biggest first</text>
```

Read it from the top, and the first word is {SELECT|select}. That's the part that says what you want to see. But think about a restaurant. [ask] You say what you want on your plate, and that's the first thing on the order. [cook] In the kitchen, the plate comes last. A query works the same way. [nums] So let's number the lines in the order they run. [n1] One, {FROM|from}. Go to the invoice table. [n2] Two, {WHERE|where}. Look at one row at a time, and keep the open ones. [n3] Three, {GROUP BY|group by}. Put the rows that are left into groups, one for each customer. [n4] Four, {HAVING|having}. Look at one group at a time, and keep the ones over $20,000. [n5] Only now, at five, does it come back to the top, and work out the two columns that you asked for. [n6] And six, {ORDER BY|order by}. Sort what's left, with the biggest first. So on the exam, don't start at the top. Start at {FROM|from}.

## Row by row (where)

```screen
# Steps 1 and 2: read the table, and drop some rows
svg h=600
<rect data-at="w" data-fx="sweep" data-hide="1" x="75.0" y="245.4" width="463.6" height="14.8" fill="var(--marker)" />
<text class="ax" x="80.0" y="48" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SELECT CustomerID,</text>
<text class="ax" x="123.2" y="118" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SUM(Amount) AS Total</text>
<text x="80.0" y="188" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">FROM Invoices</text>
<text x="80.0" y="258" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE Status = 'Open'</text>
<text class="ax" x="80.0" y="328" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">GROUP BY CustomerID</text>
<text class="ax" x="80.0" y="398" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">HAVING SUM(Amount) &gt; 20000</text>
<text class="ax" x="80.0" y="468" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">ORDER BY Total DESC</text>
<g><circle cx="22" cy="176" r="23" fill="var(--text)" /><text x="22" y="186.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">1</text></g>
<g><circle cx="22" cy="246" r="23" fill="var(--text)" /><text x="22" y="256.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">2</text></g>
<text data-at="six" data-fx="fade" x="80" y="556" font-weight="500">Six rows left: $110,000</text>
<rect data-at="t" data-fx="fade" x="800" y="0" width="880" height="592" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="who" data-fx="sweep" data-hide="1" x="1057.0" y="173.4" width="66.0" height="14.8" fill="var(--marker)" />
<g data-at="t" data-fx="fade" style="font-family:'Source Serif 4',serif">
<text x="840" y="58" font-weight="500">Invoices</text>
<text x="840" y="118" class="ax">InvoiceID</text>
<text x="1062" y="118" class="ax">CustomerID</text>
<text x="1300" y="118" class="ax">Status</text>
<text x="1640" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M840 138H1640" />
<text x="840" y="186">5001</text><text x="1062" y="186">101</text><text x="1300" y="186">Paid</text><text x="1640" y="186" text-anchor="end">$12,000</text>
<text x="840" y="240">5002</text><text x="1062" y="240">102</text><text x="1300" y="240">Open</text><text x="1640" y="240" text-anchor="end">45,000</text>
<text x="840" y="294">5003</text><text x="1062" y="294">101</text><text x="1300" y="294">Open</text><text x="1640" y="294" text-anchor="end">18,000</text>
<text x="840" y="348">5004</text><text x="1062" y="348">103</text><text x="1300" y="348">Disputed</text><text x="1640" y="348" text-anchor="end">9,500</text>
<text x="840" y="402">5005</text><text x="1062" y="402">102</text><text x="1300" y="402">Open</text><text x="1640" y="402" text-anchor="end">30,000</text>
<text x="840" y="456">5006</text><text x="1062" y="456">104</text><text x="1300" y="456">Open</text><text x="1640" y="456" text-anchor="end">7,000</text>
<text x="840" y="510">5007</text><text x="1062" y="510">199</text><text x="1300" y="510">Open</text><text x="1640" y="510" text-anchor="end">4,000</text>
<text x="840" y="564">5008</text><text x="1062" y="564">103</text><text x="1300" y="564">Open</text><text x="1640" y="564" text-anchor="end">6,000</text>
</g>
<g data-at="paid" data-fx="fade" data-hide="1"><rect x="830" y="152" width="820" height="46" fill="rgb(255 255 255 / 45%)" /><path d="M840 175H1640" stroke="var(--quiet)" stroke-width="3" /></g>
<g data-at="disp" data-fx="fade" data-hide="1"><rect x="830" y="314" width="820" height="46" fill="rgb(255 255 255 / 45%)" /><path d="M840 337H1640" stroke="var(--quiet)" stroke-width="3" /></g>
```

Let's run it. [t] Here's the table, with eight invoices, one to a row. [w] The {WHERE|where} line keeps a row only if its status is Open. [paid] So {5001|fifty oh one} goes, because it's been paid. [disp] And {5004|fifty oh four} goes, too. The customer is disputing that one. [six] That leaves six rows, and $110,000. Notice that this line only ever looks at one row. It can't know what a customer owes in all, because nothing's been added up yet. [who] And did you see whose invoice was the first to go? [pause 1.5]

## Group by group (groups)

```screen
# Steps 3 and 4: gather the rows, and drop some groups
svg h=600
<column x="20" y="374.0" width="140" height="96.0" class="gray" data-at="g1" data-fx="fade" />
<g data-at="g1" data-fx="fade"><text x="90.0" y="516" class="sm" text-anchor="middle">101, Polar</text><text x="90.0" y="560" class="sm ax" text-anchor="middle">$18,000</text></g>
<column x="216" y="230.0" width="140" height="240.0" class="gray" data-at="g2" data-fx="fade" />
<column x="216" y="230.0" width="140" height="240.0" class="green" data-at="keep" data-fx="fade" data-hide="1" />
<column x="216" y="70.0" width="140" height="160.0" class="gray" data-at="g2" data-fx="fade" />
<column x="216" y="70.0" width="140" height="160.0" class="green" data-at="keep" data-fx="fade" data-hide="1" />
<g data-at="g2" data-fx="fade"><text x="286.0" y="516" class="sm" text-anchor="middle">102, Grizzly</text><text x="286.0" y="560" class="sm ax" text-anchor="middle">$75,000</text></g>
<column x="412" y="438.0" width="140" height="32.0" class="gray" data-at="g3" data-fx="fade" />
<g data-at="g3" data-fx="fade"><text x="482.0" y="516" class="sm" text-anchor="middle">103, Panda</text><text x="482.0" y="560" class="sm ax" text-anchor="middle">$6,000</text></g>
<column x="608" y="432.7" width="140" height="37.3" class="gray" data-at="g3+0.6" data-fx="fade" />
<g data-at="g3+0.6" data-fx="fade"><text x="678.0" y="516" class="sm" text-anchor="middle">104, Kodiak</text><text x="678.0" y="560" class="sm ax" text-anchor="middle">$7,000</text></g>
<column x="804" y="448.7" width="140" height="21.3" class="gray" data-at="g3+1.2" data-fx="fade" />
<g data-at="g3+1.2" data-fx="fade"><text x="874.0" y="516" class="sm" text-anchor="middle">199</text><text x="874.0" y="560" class="sm ax" text-anchor="middle">$4,000</text></g>
<path d="M0 470H944" stroke="var(--text)" stroke-width="3" />
<g data-at="ghost" data-fx="fade" data-hide="1"><path d="M28.0 350.0h.1M43.5 350.0h.1M59.0 350.0h.1M74.5 350.0h.1M90.0 350.0h.1M105.5 350.0h.1M121.0 350.0h.1M136.5 350.0h.1M152.0 350.0h.1M28.0 336.0h.1M43.5 336.0h.1M59.0 336.0h.1M74.5 336.0h.1M90.0 336.0h.1M105.5 336.0h.1M121.0 336.0h.1M136.5 336.0h.1M152.0 336.0h.1M28.0 322.0h.1M43.5 322.0h.1M59.0 322.0h.1M74.5 322.0h.1M90.0 322.0h.1M105.5 322.0h.1M121.0 322.0h.1M136.5 322.0h.1M152.0 322.0h.1" stroke="var(--road)" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M20 310.0H160" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="10 8" fill="none" /><text x="90" y="248.0" class="sm" text-anchor="middle">5001, paid</text><text x="90" y="290.0" class="sm ax" text-anchor="middle">$12,000</text></g>
<g data-at="line" data-fx="fade" data-hide="1"><path d="M0 363.3H944" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" /><text x="944" y="347.3" class="sm" text-anchor="end">$20,000</text></g>
<g data-at="g" data-fx="fade"><circle cx="1090" cy="88" r="23" fill="var(--text)" /><text x="1090" y="98.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">3</text></g><g data-at="g" data-fx="fade"><text x="1130.0" y="100" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">GROUP BY CustomerID</text><text x="1130" y="150" class="ax">Six rows, five groups</text></g>
<g data-at="line" data-fx="fade"><circle cx="1090" cy="228" r="23" fill="var(--text)" /><text x="1090" y="238.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">4</text></g><g data-at="line" data-fx="fade"><text x="1130.0" y="240" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">HAVING</text><text x="1130.0" y="290" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">SUM(Amount) &gt; 20000</text></g><text data-at="keep" data-fx="fade" x="1130" y="340" class="ax">One group left</text>
<text data-at="short" data-fx="fade" x="1130" y="480">Polar is $2,000 short</text>
<text data-at="ghost" data-fx="fade" x="1130" y="530" class="ax">Its paid $12,000 left at step 2</text>
```

[g] Step three gathers those six rows into groups, one for each customer. [g1] Polar has one row left. [g2] Grizzly has two, so they stack up. [g3] Panda, Kodiak, and customer {199|one ninety-nine} have one each. Six rows became five groups, and now each group has a total. [line] So step four can use it. {HAVING|Having} keeps a group only when its total is more than $20,000. [keep] And that's one group: Grizzly. [short] Polar has $18,000, so it just misses. But remember that first invoice, the one that was already paid? [ghost] It was Polar's, for $12,000. With that one, Polar would have been over the line. But it was gone before anybody added anything up. So Polar fails at step four, because of what happened at step two.

## Where the rows go (count)

```screen
# Watch it shrink, and see where
svg h=610
<trail y="330" stops="f 140, w 420, g 700, h 980, s 1260, o 1540" />
<g data-at="f" data-fx="fade"><rect x="65.0" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="224" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="194" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="164" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="134" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="104" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="74" width="150" height="16" rx="3" fill="var(--road)" /><rect x="65.0" y="44" width="150" height="16" rx="3" fill="var(--road)" /></g>
<g data-at="w" data-fx="fade"><rect x="345.0" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="345.0" y="224" width="150" height="16" rx="3" fill="var(--road)" /><rect x="345.0" y="194" width="150" height="16" rx="3" fill="var(--road)" /><rect x="345.0" y="164" width="150" height="16" rx="3" fill="var(--road)" /><rect x="345.0" y="134" width="150" height="16" rx="3" fill="var(--road)" /><rect x="345.0" y="104" width="150" height="16" rx="3" fill="var(--road)" /></g>
<g data-at="g" data-fx="fade"><rect x="625.0" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="625.0" y="216" width="150" height="16" rx="3" fill="var(--road)" /><rect x="625.0" y="178" width="150" height="16" rx="3" fill="var(--road)" /><rect x="625.0" y="140" width="150" height="16" rx="3" fill="var(--road)" /><rect x="625.0" y="120" width="150" height="16" rx="3" fill="var(--road)" /><rect x="625.0" y="82" width="150" height="16" rx="3" fill="var(--road)" /></g>
<g data-at="h" data-fx="fade"><rect x="905.0" y="254" width="150" height="16" rx="3" fill="var(--road)" /><rect x="905.0" y="234" width="150" height="16" rx="3" fill="var(--road)" /></g>
<g data-at="s" data-fx="fade"><rect x="1185" y="254" width="58" height="16" rx="3" fill="var(--green)" /><rect x="1251" y="254" width="84" height="16" rx="3" fill="var(--green)" /></g>
<g data-at="o" data-fx="fade"><rect x="1465" y="254" width="58" height="16" rx="3" fill="var(--green)" /><rect x="1531" y="254" width="84" height="16" rx="3" fill="var(--green)" /></g>
<g data-at="f" data-fx="fade"><text x="140" y="394" class="sm" text-anchor="middle">FROM</text><text x="140" y="438" class="sm ax" text-anchor="middle">8 invoices</text></g>
<g data-at="w" data-fx="fade"><text x="420" y="394" class="sm" text-anchor="middle">WHERE</text><text x="420" y="438" class="sm ax" text-anchor="middle">6 invoices</text></g>
<g data-at="g" data-fx="fade"><text x="700" y="394" class="sm" text-anchor="middle">GROUP BY</text><text x="700" y="438" class="sm ax" text-anchor="middle">5 groups</text></g>
<g data-at="h" data-fx="fade"><text x="980" y="394" class="sm" text-anchor="middle">HAVING</text><text x="980" y="438" class="sm ax" text-anchor="middle">1 group</text></g>
<g data-at="s" data-fx="fade"><text x="1260" y="394" class="sm" text-anchor="middle">SELECT</text><text x="1260" y="438" class="sm ax" text-anchor="middle">1 row</text></g>
<g data-at="o" data-fx="fade"><text x="1540" y="394" class="sm" text-anchor="middle">ORDER BY</text><text x="1540" y="438" class="sm ax" text-anchor="middle">Nothing to sort</text></g>
<g data-at="loss" data-fx="fade" data-hide="1"><path d="M60 474V492H1060V474" fill="none" stroke="var(--text)" stroke-width="3" /></g><text data-at="loss" data-fx="fade" data-hide="1" x="560" y="548" text-anchor="middle">Rows are lost here</text><text data-at="read" data-fx="fade" data-hide="1" x="560" y="598" class="ax" text-anchor="middle">Read these lines twice</text>
```

Now watch the whole thing shrink. [f] Eight invoices come in. [w] {WHERE|Where} leaves six. [g] {GROUP BY|Group by} turns them into five groups, [h] and {HAVING|having} leaves one. [s] Then {SELECT|select} works out the two columns, the customer and the total, for that one group. [o] And with a single row, there's nothing left to sort. [loss] So everything that went missing went missing before {SELECT|select}. That matters when somebody hands you a list, and asks whether it's complete. The top line decides what you see about each row. It's the four steps before it that decide which rows are there at all. [read] Those are the lines to read twice.

## A total in the wrong line (total)

```screen
# A condition on a total goes in HAVING
svg h=430
<rect data-at="ok" data-fx="sweep" data-hide="1" x="75.0" y="197.4" width="571.6" height="14.8" fill="var(--marker)" />
<g data-at="bad" data-fx="fade"><circle cx="22" cy="48" r="23" fill="var(--text)" /><text x="22" y="58.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">2</text></g>
<text data-at="bad" data-fx="fade" x="80.0" y="60" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE SUM(Amount) &gt; 20000</text>
<text data-at="err" data-fx="fade" x="860" y="60">An error: there is no total yet</text>
<g data-at="good" data-fx="fade"><circle cx="22" cy="198" r="23" fill="var(--text)" /><text x="22" y="208.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">4</text></g>
<text data-at="good" data-fx="fade" x="80.0" y="210" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">HAVING SUM(Amount) &gt; 20000</text>
<text data-at="ok" data-fx="fade" x="860" y="210">Tests each customer's total</text>
<g data-at="third" data-fx="fade"><circle cx="22" cy="348" r="23" fill="var(--text)" /><text x="22" y="358.0" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:28px">2</text></g>
<text data-at="third" data-fx="fade" x="80.0" y="360" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">WHERE Amount &gt; 20000</text>
<text data-at="one" data-fx="fade" x="860" y="360">Tests one invoice at a time</text>
<path class="gr" d="M0 123H1420" />
<path class="gr" d="M0 273H1420" />
```

Here's a mistake that the exam likes. You want the customers with big totals, so you write it the way you'd say it. [bad] Where the sum is more than $20,000. [err] And you get an error. {WHERE|Where} runs at step two, and there are no groups until step three, so there's no total to test. [good] Put it in {HAVING|having}, [ok] and it tests each group's total. [third] The last one is harder to spot, because it runs. Where the amount is more than $20,000. [one] That tests one invoice at a time. So a customer with ten invoices of $15,000 each would never show up, and nothing would tell you.

## Your turn (try)

```screen
# Take out one line, and run it again
[left 50]
table tight Customer | Every invoice
- 101, Polar | $12,000 + $18,000
- 102, Grizzly | 45,000 + 30,000
- 103, Panda | 9,500 + 6,000
- 104, Kodiak | 7,000
- 199 | 4,000
[right]
code
- FROM Invoices
- ~~@cut WHERE Status = 'Open'~~
- GROUP BY CustomerID
- HAVING SUM(Amount) > 20000
countdown Which customers come back?
--- @back
# Neither query is wrong, but they answer two questions
table  | <With the WHERE line | <Without it
- @r1 Rows that go in | <6 | <8
- @r2 Customers that come back | <Grizzly | <Grizzly, then Polar
- (hl@q2) @q1 The question | <Who has over $20,000 open? | <@q2 Who was billed over $20,000?
```

Now you try one. [cut] Take out the {WHERE|where} line, and leave the rest alone. Which customers come back? [stop] Stop the video here, and work it out. [pause 8] [back] This time, nothing drops out at step two, [r1] so all eight rows go on to the groups. [r2] Grizzly has $75,000 again. And now Polar has $30,000, so it's on the list, too, right below Grizzly. So which query is right? You can't say until you know the question. [q1] The first one asks who has more than $20,000 in open invoices. [q2] The second asks who was ever billed more than $20,000, paid or not. Both of them run, and neither one tells you which question it's answering.

## Leaving things out (leave)

```screen
# To leave out two things, use AND
code
- @wr WHERE Status <> 'Paid' ==@or OR== Status <> 'Disputed'
table An invoice that is | <Not paid? | <Not disputed? | <With OR | <With AND
- @p Paid | <No | <Yes | <@po Stays | <@pa Goes
- @d Disputed | <Yes | <No | <@do Stays | <@da Goes
- @oo Open | <Yes | <Yes | <@oo Stays | <@oa Stays
--- @not
# Without parentheses, NOT covers only one test
svg h=520
<text data-at="short" data-fx="fade" x="0.0" y="90" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">NOT Status = 'Paid' OR Status = 'Disputed'</text>
<path data-at="short+0.8" data-fx="fade" data-hide="1" d="M86.4 112V130H410.4V112" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<text data-at="seven" data-fx="fade" x="1140" y="90" font-weight="500">Seven rows</text>
<text data-at="seven" data-fx="fade" x="1140" y="142" class="ax">The disputed one is back</text>
<text data-at="long" data-fx="fade" x="0.0" y="370" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">NOT (Status = 'Paid' OR Status = 'Disputed')</text>
<path data-at="long+0.8" data-fx="fade" data-hide="1" d="M86.4 392V410H950.4V392" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<text data-at="six" data-fx="fade" x="1140" y="370" font-weight="500">Six rows</text>
<text data-at="six" data-fx="fade" x="1140" y="422" class="ax">Only the open ones</text>
```

One more thing about {WHERE|where}, because plain English can fool you here. Say that you want every invoice except the paid and the disputed ones. [wr] You could write, status is not paid, or status is not disputed. Those two signs side by side mean not equal. It sounds right, so let's test it. [p] Take a paid invoice. Is it not paid? No. Is it not disputed? Yes. [po] With {OR|or}, [or] one yes is enough, so it stays. [d] A disputed one passes the other test, [do] so it stays, too. [oo] And so do the open ones. That's a filter that lets everything through. [pa] With {AND|and}, it has to pass both tests, [da] so those two go, [oa] and only the open ones stay. [not] You'll also see the word {NOT|not}. By itself, [short] it covers only the test right after it. [seven] So this one leaves out the paid invoice, and then lets the disputed one back in. [long] Put parentheses around both tests, and it covers them together: neither paid nor disputed. [six] That's the six we wanted.

## The order to remember (recap)

```screen
# Rows are lost in the first four steps
recap
- @r1 FROM, and any JOIN | Reads the tables
- @r2 ==@rule WHERE== | Drops rows
- @r3 GROUP BY | Gathers rows into groups
- @r4 ==@rule2 HAVING== | Drops groups
- @r5 SELECT | Works out the columns
- @r6 DISTINCT | Takes out repeats
- @r7 ORDER BY | Sorts what is left
```

Here's the order to know for the exam. [r1] {FROM|From}, with any join, reads the tables. [r2] {WHERE|Where} drops rows. [r3] {GROUP BY|Group by} gathers what's left, [r4] and {HAVING|having} drops whole groups. [r5] Then {SELECT|select} works out the columns. [r6] {DISTINCT|Distinct}, which we didn't use, takes out repeats, [r7] and {ORDER BY|order by} sorts. If you only keep one thing, keep this. [rule] {WHERE|Where} filters rows, [rule2] and {HAVING|having} filters totals.

## One from the book (question)

This one is about a single {WHERE|where} line. An auditor wants the journal entries that came from neither of two systems, and all four choices look a lot alike. Test each one the way we just did, with one entry of each kind. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Try one entry of each kind
[left 28]
table Source | <Wanted?
- @ap AP | <No
- @ap AR | <No
- @pm Payroll | <Yes
- @pm Manual | <Yes
[right]
answers
- @x1 `WHERE Source <> 'AP' OR Source <> 'AR'` ;; Every entry passes one of the two
- @x2 `WHERE NOT (Source = 'AP' AND Source = 'AR')` ;; No entry is both, so every entry stays
- @x3 `WHERE NOT Source = 'AP' OR Source = 'AR'` ;; Lets the AR entries back in
- @ok `WHERE NOT (Source = 'AP' OR Source = 'AR')` ;; Neither one
```

[ap] An {AP|A P} entry should go, and so should an {AR|A R} entry. [pm] Payroll and manual should stay. [ok] {NOT|Not}, with parentheses around {AP or AR|A P or A R}, does exactly that. An entry stays only if it's neither one. [x1] The two not-equals joined by {OR|or} let everything through. An {AP|A P} entry isn't {AR|A R}, so it passes. [x2] {NOT|Not}, around {AP and AR|A P and A R}, sounds strict. But no entry ever comes from both, so there's nothing for it to leave out. [x3] And without the parentheses, {NOT|not} covers only {AP|A P}, and the {AR|A R} entries come right back in.

## Where to go next (outro)

So start at {FROM|from}, and follow the rows until you see where they drop out. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll put two tables together, and a list that looks perfect will come up $4,000 short. [date] See you there.
