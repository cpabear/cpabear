---
number: 7.5
title: Ask for the data, // then clean it
subtitle: Four red flags in a payroll file, and only one is real
bear: watering-can
question: MCQ-AUD-00487
---

## Four flags (hook)

```screen
# The computer flagged four of Koala's paychecks
[left 40]
image envelopes 4:3 ;; An auditor counts pay envelopes at a payroll desk and holds up one that has no name on it
[right]
table Check | What the computer said
- @f1 703 | Paid before they were hired
- @f2 704 | Paid twice
- @f3 706 | Paid to nobody
- @f4 707 | Paid to a stranger
```

You're looking for fake employees at Koala Inc. So you get the payroll file, and you run two simple tests. Was everybody who got a paycheck on the staff that day? And did anybody get more than one? It takes about a second, and the computer flags four checks. [f1] Somebody was paid before they were hired. [f2] Somebody was paid twice. [f3] One check went to nobody at all. [f4] And one went to a person who isn't on the staff list. In a payroll of seven checks! Do you go straight to the controller? Please don't. Three of these four are the file's fault, and you'd look pretty silly. [title] In this video, we'll ask for the data the right way, clean it up, and find the one that's real.

## Ask for exactly what you need (ask)

```screen
# "Send me the payroll" is not a data request
[left 62]
doc Data request ;; Koala Inc.
- @d1 Tables | Paychecks, Employees
- @d2 Fields | Check, employee, date, amount
- @d3 Period | December, Year 2
- @d4 Format | Text file
- (hl@mark) @d5 Totals | Number of checks, and dollars
[right]
note @dict And a data dictionary ;; What each field means
```

Let's start at the beginning. If you tell a client to send you the payroll, you'll get something, but it might not be what you need. So be exact. [d1] Which system, and which tables? [d2] Which fields, and is each one a number, a date, or text? [d3] What period? [d4] What kind of file? [d5] And ask for one more thing, the totals. [mark] How many checks are there, and how many dollars, according to Koala's own system? You need that because the file can't tell you what's missing from it. [dict] And ask for a data dictionary, which tells you what each field means. You'll be glad you did.

## Two tables (keys)

```screen
# The employee number ties the two tables together
svg h=560
<rect x="0" y="0" width="700" height="432" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<rect data-at="key" data-fx="sweep" data-hide="1" x="599.0" y="283.4" width="66.0" height="14.8" fill="var(--marker)" />
<g data-at="pay">
<text x="40" y="70" font-weight="500">Paychecks</text>
<path class="gr" d="M40 104H660" />
<text x="40" y="160" class="ax">Check</text>
<text x="270" y="160" class="ax">Amount</text>
<text x="660" y="160" text-anchor="end" class="ax">Employee</text>
<text x="40" y="228">702</text>
<text x="270" y="228">$3,100</text>
<text x="660" y="228" text-anchor="end">212</text>
<text x="40" y="296">703</text>
<text x="270" y="296">$2,800</text>
<text x="660" y="296" text-anchor="end">213</text>
<text x="40" y="364">705</text>
<text x="270" y="364">$3,300</text>
<text x="660" y="364" text-anchor="end">215</text>
</g></g>
<rect x="980" y="0" width="700" height="432" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<rect data-at="key+0.8" data-fx="sweep" data-hide="1" x="1015.0" y="283.4" width="66.0" height="14.8" fill="var(--marker)" />
<g data-at="emp">
<text x="1020" y="70" font-weight="500">Employees</text>
<path class="gr" d="M1020 104H1640" />
<text x="1020" y="160" class="ax">Employee</text>
<text x="1270" y="160" class="ax">Name</text>
<text x="1640" y="160" text-anchor="end" class="ax">Hired</text>
<text x="1020" y="228">212</text>
<text x="1270" y="228">Ada</text>
<text x="1640" y="228" text-anchor="end">March 1</text>
<text x="1020" y="296">213</text>
<text x="1270" y="296">Kit</text>
<text x="1640" y="296" text-anchor="end">October 1</text>
<text x="1020" y="364">215</text>
<text x="1270" y="364">Sam</text>
<text x="1640" y="364" text-anchor="end">June 15</text>
</g></g>
<path data-at="key+0.4" data-fx="draw" data-d="0.6" d="M684 284H996" stroke="var(--green)" stroke-width="5" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<text data-at="fk" data-fx="fade" x="660" y="500" text-anchor="end" font-weight="500">Foreign key</text>
<text data-at="fk" data-fx="fade" x="660" y="546" text-anchor="end" class="ax">Points to another table</text>
<text data-at="pk" data-fx="fade" x="1020" y="500" font-weight="500">Primary key</text>
<text data-at="pk" data-fx="fade" x="1020" y="546" class="ax">One for each person</text>
```

Why two tables? Because a database tries to keep each fact in one place. [pay] The paychecks table has one row for each check. [emp] The employees table has one row for each person. A row is called a record, and a column is called a field. Now look at check 703. It doesn't say whose it is. It only says 213. [key] So you go to the other table, and find 213, and that's Kit, who was hired on October 1. [pk] In the employees table, that number is the primary key. Every person has one, and no two are the same. [fk] In the paychecks table, the same number is a foreign key, because it points to a different table. When you match them up like that, it's called a join. And our first test is just one join. Take every paycheck, and look for the person.

## Count before you run (count)

```screen
# Compare the file with the system first
svg h=680
<rect x="0" y="0" width="980" height="666" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<rect data-at="twice" data-fx="sweep" data-hide="1" x="35.0" y="373.4" width="66.0" height="14.8" fill="var(--marker)" />
<rect data-at="twice+0.3" data-fx="sweep" data-hide="1" x="35.0" y="431.4" width="66.0" height="14.8" fill="var(--marker)" />
<rect data-at="twice+0.6" data-fx="sweep" data-hide="1" x="831.5" y="373.4" width="113.5" height="14.8" fill="var(--marker)" />
<rect data-at="twice+0.9" data-fx="sweep" data-hide="1" x="831.5" y="431.4" width="113.5" height="14.8" fill="var(--marker)" />
<text x="40" y="70" font-weight="500">The file from Koala</text>
<path class="gr" d="M40 104H940" />
<text x="40" y="152" class="ax">Check</text>
<text x="250" y="152" class="ax">Employee</text>
<text x="520" y="152" class="ax">Date</text>
<text x="940" y="152" text-anchor="end" class="ax">Amount</text>
<text x="40" y="212">701</text>
<text x="250" y="212">211</text>
<text x="520" y="212">12/05</text>
<text x="940" y="212" text-anchor="end">$2,400</text>
<text x="40" y="270">702</text>
<text x="250" y="270">212</text>
<text x="520" y="270">12/05</text>
<text x="940" y="270" text-anchor="end">$3,100</text>
<text x="40" y="328">703</text>
<text x="250" y="328">213</text>
<text x="520" y="328">05/12</text>
<text x="940" y="328" text-anchor="end">$2,800</text>
<text x="40" y="386">704</text>
<text x="250" y="386">214</text>
<text x="520" y="386">12/05</text>
<text x="940" y="386" text-anchor="end">$2,600</text>
<text x="40" y="444">704</text>
<text x="250" y="444">214</text>
<text x="520" y="444">12/05</text>
<text x="940" y="444" text-anchor="end">$2,600</text>
<text x="40" y="502">705</text>
<text x="250" y="502">215</text>
<text x="520" y="502">12/05</text>
<text x="940" y="502" text-anchor="end">$3,300</text>
<text x="40" y="560">706</text>
<text x="520" y="560">12/05</text>
<text x="940" y="560" text-anchor="end">$2,700</text>
<text x="40" y="618">707</text>
<text x="250" y="618">219</text>
<text x="520" y="618">12/05</text>
<text x="940" y="618" text-anchor="end">$3,500</text>
</g>
<g data-at="f"><text x="1060" y="152" font-weight="500">8 rows</text><text x="1060" y="198" class="ax">$23,000 in the file</text></g>
<g data-at="s"><text x="1060" y="300" font-weight="500">7 checks</text><text x="1060" y="346" class="ax">$20,400 in Koala's system</text></g>
<g data-at="d"><text x="1060" y="448" font-weight="500">1 row too many</text><text x="1060" y="494" class="ax">$2,600 too much</text></g>
```

But not yet. Before you run anything, count. [f] The file that you got has 8 rows, and they add up to $23,000. [s] Koala's system says that there were 7 checks, for $20,400. [d] So you've got one row too many, and $2,600 too much. Is there a row for $2,600? [twice] There are two of them, and they're both check 704. The system only knows about one. So nobody was paid twice. Somebody copied a row when they made the file. That's one flag gone, and all you did was count.

## Clean it, and write it down (clean)

```screen
# Fix three things, and keep a record of each one
svg h=680
<rect x="0" y="0" width="980" height="666" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<rect data-at="m1" data-fx="sweep" data-hide="1" x="35.0" y="431.4" width="66.0" height="14.8" fill="var(--marker)" />
<rect data-at="m2" data-fx="sweep" data-hide="1" x="515.0" y="315.4" width="96.6" height="14.8" fill="var(--marker)" />
<rect data-at="m3" data-fx="sweep" data-hide="1" x="245" y="547.4" width="80" height="14.8" fill="var(--marker)" />
<text x="40" y="70" font-weight="500">The file from Koala</text>
<path class="gr" d="M40 104H940" />
<text x="40" y="152" class="ax">Check</text>
<text x="250" y="152" class="ax">Employee</text>
<text x="520" y="152" class="ax">Date</text>
<text x="940" y="152" text-anchor="end" class="ax">Amount</text>
<text x="40" y="212">701</text>
<text x="250" y="212">211</text>
<text x="520" y="212">12/05</text>
<text x="940" y="212" text-anchor="end">$2,400</text>
<text x="40" y="270">702</text>
<text x="250" y="270">212</text>
<text x="520" y="270">12/05</text>
<text x="940" y="270" text-anchor="end">$3,100</text>
<text x="40" y="328">703</text>
<text x="250" y="328">213</text>
<text x="520" y="328">05/12</text>
<text x="940" y="328" text-anchor="end">$2,800</text>
<text x="40" y="386">704</text>
<text x="250" y="386">214</text>
<text x="520" y="386">12/05</text>
<text x="940" y="386" text-anchor="end">$2,600</text>
<text x="40" y="444">704</text>
<text x="250" y="444">214</text>
<text x="520" y="444">12/05</text>
<text x="940" y="444" text-anchor="end">$2,600</text>
<text x="40" y="502">705</text>
<text x="250" y="502">215</text>
<text x="520" y="502">12/05</text>
<text x="940" y="502" text-anchor="end">$3,300</text>
<text x="40" y="560">706</text>
<text x="520" y="560">12/05</text>
<text x="940" y="560" text-anchor="end">$2,700</text>
<text x="40" y="618">707</text>
<text x="250" y="618">219</text>
<text x="520" y="618">12/05</text>
<text x="940" y="618" text-anchor="end">$3,500</text>
</g>
<g data-at="m2"><text x="1060" y="328" font-weight="500">This is December 5</text><text x="1060" y="374" class="ax">Sydney writes the day first</text></g>
<g data-at="m1"><text x="1060" y="444" font-weight="500">A copy</text><text x="1060" y="490" class="ax">The same check number</text></g>
<g data-at="up" data-fx="fade" data-hide="1"><text x="1060" y="560" font-weight="500">Employee 216</text><text x="1060" y="606" class="ax">Looked up in Koala's system</text></g>
--- @after
# The clean file has to agree with the system
svg h=694
<rect x="0" y="0" width="980" height="680" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">The clean file</text>
<path class="gr" d="M40 104H940" />
<text x="40" y="152" class="ax">Check</text>
<text x="250" y="152" class="ax">Employee</text>
<text x="520" y="152" class="ax">Date</text>
<text x="940" y="152" text-anchor="end" class="ax">Amount</text>
<text x="40" y="212">701</text>
<text x="250" y="212">211</text>
<text x="520" y="212">12/05</text>
<text x="940" y="212" text-anchor="end">$2,400</text>
<text x="40" y="270">702</text>
<text x="250" y="270">212</text>
<text x="520" y="270">12/05</text>
<text x="940" y="270" text-anchor="end">$3,100</text>
<text x="40" y="328">703</text>
<text x="250" y="328">213</text>
<text x="520" y="328">12/05</text>
<text x="940" y="328" text-anchor="end">$2,800</text>
<text x="40" y="386">704</text>
<text x="250" y="386">214</text>
<text x="520" y="386">12/05</text>
<text x="940" y="386" text-anchor="end">$2,600</text>
<text x="40" y="444">705</text>
<text x="250" y="444">215</text>
<text x="520" y="444">12/05</text>
<text x="940" y="444" text-anchor="end">$3,300</text>
<text x="40" y="502">706</text>
<text x="250" y="502">216</text>
<text x="520" y="502">12/05</text>
<text x="940" y="502" text-anchor="end">$2,700</text>
<text x="40" y="560">707</text>
<text x="250" y="560">219</text>
<text x="520" y="560">12/05</text>
<text x="940" y="560" text-anchor="end">$3,500</text>
<path d="M780 588H940" stroke="var(--text)" stroke-width="2" />
<text x="40" y="638" font-weight="500">7 checks</text>
<text x="940" y="638" text-anchor="end" font-weight="500">$20,400</text>
</g>
<g data-at="tie"><text x="1060" y="578" font-weight="500">It agrees</text><text x="1060" y="624" class="ax">With Koala's system</text></g>
```

Now you can clean it. [m1] The second row for 704 goes. [m2] Next, look at the date on 703. Every other check says 12/05, and this one says 05/12. It was paid out of the office in Sydney, and they write the day first. So it isn't May 12. It's December 5, and Kit was hired in October. That's the second flag gone. [m3] And check 706 has no employee number. What would you do with it? The easy thing is to delete the row. But then you'd have 6 checks and $17,700, and there'd be a real paycheck that nobody ever looked at. And don't guess, either. Look it up. [up] Koala's system says that it's employee 216. For each of these, write down what you changed, and why. [after] And when you're done, count again. [tie] 7 checks, and $20,400. It agrees with the system. If it doesn't, then your cleaning broke something.

## Now run it (run)

```screen
# One flag is left, and that one is worth your time
table Check | What the computer said | What it was
- @r1 703 | Paid before they were hired | @w1 A date with the day first
- @r2 704 | Paid twice | @w2 A copied row
- @r3 706 | Paid to nobody | @w3 A blank field
- (hl@w4) @r4 707 | Paid to a stranger | @w4 Find out
```

So now run the tests again. [r1] 703 was [w1] a date. [r2] 704 was [w2] a copied row. [r3] 706 was [w3] a blank. [r4] And 707 is still there. It's a check for $3,500, and it went to employee 219. There's no employee 219. [w4] So is it a fake employee? You don't know that yet. Maybe somebody started on Monday, and they haven't been set up. Now you go and ask, and you look at who approved it, and which bank account the money went to. But look at what you've got. One good question, and not four bad ones.

## A new file (hash)

```screen
# A new file comes in, and what is wrong with it?
[left 62]
table tight  | File | System
- @h1 Checks | 7 | 7
- @h2 Dollars | $20,400 | $20,400
- @h3 Employee numbers, added up | 1,507 | 1,500
[right]
countdown
--- @done
# Somebody's employee number has changed
table tight Check 702 | File | System
- @c1 Amount | $3,100 | $3,100
- (hl@c3) @c2 Employee | 219 | 212
note @name A sum like this is called a hash total ;; It means nothing, except that it has to match
```

One more. Say that Koala sends you a new file, and the totals come with it. [h1] The number of checks agrees. [h2] The dollars agree. [h3] And then somebody has added up all of the employee numbers, which sounds like a strange thing to do. The file says 1,507, and the system says 1,500. What happened? [stop] Stop the video here, and work it out. [pause 8] [done] One of the employee numbers has changed. You go through them one by one, and it's check 702. [c1] The amount is right. [c2] But in the system, it goes to employee 212, and in your file, it goes to 219. [c3] The count can't see that, and the dollars can't see it, either. [name] That's why people add up numbers that you'd never add up. It's a hash total, the same check that a client runs on a batch of invoices. The answer doesn't mean anything. It just has to be the same on both sides.

## Before you answer (recap)

```screen
# The test is the last thing that you do
recap
- @r1 Ask | Tables, fields, period, format, totals
- @r2 Count | Agree it to the system's totals
- @r3 Clean | Fix it, and write down each change
- @r4 Count again | It still has to agree
- @r5 Run | Now a flag means something
```

So here's the order. [r1] Ask for exactly what you need, and for the totals. [r2] Count, and compare with the system. [r3] Clean it up, and write down what you did. [r4] Count again. [r5] And only then do you run the test. You might hear people call the first part {ETL|E T L}. That's extract, transform, and load. It just means that you get the data, clean it, and put it into your software.

## One from the book (question)

Here's one from the book. You're going to match Grizzly's purchase invoices with its orders and its receiving reports, all of them, by computer. The files have come in. What do you have to do before you run the match? Notice the word before. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Check the files before you trust the match
[left 40]
table tight In order |
- @k1 First | Agree the files
- @k2 Then | Run the match
- @k3 Last | Test the results
[right]
answers
- @ok Reconciling each extract to its source system's totals and record counts
- @x1 Selecting a sample of matched invoices to vouch to supporting documents ;; That comes after the match
- @x2 Asking Grizzly's purchasing manager which invoices are likely to be exceptions ;; It does not test the files
- @x3 Obtaining management's representation that the extracts are complete ;; It is only their word
```

[k1] [ok] You agree each file to the system that it came from, both the totals and the number of records. If invoices are missing from the file, [k2] the match will never tell you. It can only match what it has. [x1] Picking a sample of matched invoices might be a good idea, [k3] but you can't do it until there's a match. [x2] The purchasing manager's opinion doesn't tell you anything about the files. [x3] And a letter from management that says the files are complete is only their word, when you could count for yourself.

## Where to go next (outro)

So before you believe a red flag, check the data that it came from. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, the data's clean, and we've got a chart with four dots that don't belong. We'll work out what each one of them means. [date] See you there.
