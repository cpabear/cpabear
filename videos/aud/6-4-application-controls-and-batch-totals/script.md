---
number: 6.4
title: Application controls: // catch the bad batch
subtitle: Five invoices, three totals, and one typing mistake
bear: knitting
strip: A lost invoice | A wrong amount | A wrong customer
question: MCQ-AUD-00472
links: Information Technology Controls: the chapter, the one on data, and practice questions
---

## The bill for somebody else's records (hook)

```screen
# One of these five went to the wrong customer
[left 50]
svg h=530
<rect x="0" y="0" width="760" height="526" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">Typed on Friday</text>
<text x="40" y="118" class="ax">Invoice</text>
<text x="400" y="118" class="ax" text-anchor="end">Customer</text>
<text x="720" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M40 138H720" />
<text x="40" y="190">4101</text><text x="400" y="190" text-anchor="end">218</text><text x="720" y="190" text-anchor="end">$640</text>
<text x="40" y="262">4102</text><text x="400" y="262" text-anchor="end">305</text><text x="720" y="262" text-anchor="end">1,250</text>
<text x="40" y="334">4103</text><text x="400" y="334" text-anchor="end">142</text><text x="720" y="334" text-anchor="end">480</text>
<text x="40" y="406">4104</text><text x="400" y="406" text-anchor="end">391</text><text x="720" y="406" text-anchor="end">910</text>
<text x="40" y="478">4105</text><text x="400" y="478" text-anchor="end">246</text><text x="720" y="478" text-anchor="end">720</text>
</g>
[right]
table tight The total |
- @n Invoices | Right
- @d Dollars | Right
- @w Customers | @w2 One is wrong
```

On Friday afternoon, somebody at Panda Records types in five invoices. [n] The number of invoices is right. [d] The dollars are right, to the penny. And on Monday, a customer calls. [w] They got a bill for $720, for records that they never bought. [w2] Somewhere in here, one customer turned into another. The totals that most people check both said that everything was fine. So what would've caught it? [title] In this video, we'll make three different mistakes with the same five invoices, and see which total catches each one.

## Add it up before you type (slip)

```screen
# Before anybody types, add up all three columns
[left 50]
svg h=600
<rect x="0" y="0" width="760" height="598" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">The five paper invoices</text>
<text x="40" y="118" class="ax">Invoice</text>
<text x="400" y="118" class="ax" text-anchor="end">Customer</text>
<text x="720" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M40 138H720" />
<text x="40" y="190">4101</text><text x="400" y="190" text-anchor="end">218</text><text x="720" y="190" text-anchor="end">$640</text>
<text x="40" y="262">4102</text><text x="400" y="262" text-anchor="end">305</text><text x="720" y="262" text-anchor="end">1,250</text>
<text x="40" y="334">4103</text><text x="400" y="334" text-anchor="end">142</text><text x="720" y="334" text-anchor="end">480</text>
<text x="40" y="406">4104</text><text x="400" y="406" text-anchor="end">391</text><text x="720" y="406" text-anchor="end">910</text>
<text x="40" y="478">4105</text><text x="400" y="478" text-anchor="end">264</text><text x="720" y="478" text-anchor="end">720</text>
<path class="gr" d="M40 504H720" />
<g data-at="t1" data-fx="fade"><text x="40" y="550" font-weight="500">5</text></g>
<g data-at="t3" data-fx="fade"><text x="400" y="550" text-anchor="end" font-weight="500">1,320</text></g>
<g data-at="t2" data-fx="fade"><text x="720" y="550" text-anchor="end" font-weight="500">$4,000</text></g>
</g>
[right]
table tight Batch total |
- @t1 Record count | How many
- @t2 Dollar total | How much
- @t3 Hash total | @m Means nothing
```

Here's the pile on paper. Before anybody types a thing, we add it up, in three ways. [t1] First, count the invoices. There are 5. That's the record count. [t2] Then add the amounts. They come to $4,000. [t3] And now, the strange one. Add up the customer numbers. 218, and 305, and all the rest, come to 1,320. [m] What does 1,320 tell you about Panda Records? Nothing at all. Nobody has ever wanted to know what their customer numbers add up to. That's why it's called a hash total. It's a sum with no meaning, and we'll see in a minute what it's good for. Together, these are called batch totals. You write them down, type the invoices in, and let the computer add up what it got.

## Mistake one (lost)

```screen
strip 1
# Mistake one: an invoice falls behind the desk
[left 50]
svg h=460
<rect x="0" y="0" width="760" height="454" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">What the computer got</text>
<text x="40" y="118" class="ax">Invoice</text>
<text x="400" y="118" class="ax" text-anchor="end">Customer</text>
<text x="720" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M40 138H720" />
<text x="40" y="190">4101</text><text x="400" y="190" text-anchor="end">218</text><text x="720" y="190" text-anchor="end">$640</text>
<text x="40" y="262">4102</text><text x="400" y="262" text-anchor="end">305</text><text x="720" y="262" text-anchor="end">1,250</text>
<text x="40" y="334">4104</text><text x="400" y="334" text-anchor="end">391</text><text x="720" y="334" text-anchor="end">910</text>
<text x="40" y="406">4105</text><text x="400" y="406" text-anchor="end">264</text><text x="720" y="406" text-anchor="end">720</text>
</g>
[right]
table tight | On paper | Typed
- @a1 Count | 5 | ==@a1+0.5 4==
- @a2 Dollars | $4,000 | ==@a2+0.5 $3,520==
- @a3 Hash | 1,320 | ==@a3+0.5 1,178==
strip done 1 @all Three catch it
```

First mistake. Invoice 4103 slips behind the desk, and never gets typed in. Which totals notice? [a1] The count does. We had 5, and the computer has 4. [a2] The dollars do. We're short by $480. [a3] And so does the hash total, because customer 142 is missing from it. [all] So all three catch a lost invoice. If this were the only mistake that people ever made, you'd just count, and go home.

## Mistake two (amount)

```screen
strip 2
# Mistake two: $910 becomes $190
[left 50]
svg h=530
<rect x="0" y="0" width="760" height="526" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">What the computer got</text>
<text x="40" y="118" class="ax">Invoice</text>
<text x="400" y="118" class="ax" text-anchor="end">Customer</text>
<text x="720" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M40 138H720" />
<text x="40" y="190">4101</text><text x="400" y="190" text-anchor="end">218</text><text x="720" y="190" text-anchor="end">$640</text>
<text x="40" y="262">4102</text><text x="400" y="262" text-anchor="end">305</text><text x="720" y="262" text-anchor="end">1,250</text>
<text x="40" y="334">4103</text><text x="400" y="334" text-anchor="end">142</text><text x="720" y="334" text-anchor="end">480</text>
<rect data-at="bad" data-fx="sweep" x="654" y="393.4" width="72" height="14.8" fill="var(--marker)" />
<text x="40" y="406">4104</text><text x="400" y="406" text-anchor="end">391</text><text x="720" y="406" text-anchor="end">190</text>
<text x="40" y="478">4105</text><text x="400" y="478" text-anchor="end">264</text><text x="720" y="478" text-anchor="end">720</text>
</g>
[right]
table tight | On paper | Typed
- @b1 Count | 5 | 5
- @b2 Dollars | $4,000 | ==@b2+0.5 $3,280==
- @b3 Hash | 1,320 | 1,320
strip done 2 @two Dollars catch it
```

Second mistake. This time, all five get typed in. But on 4104, [bad] $910 becomes $190. [b1] The count says 5, so it's happy. [b2] The dollars come to $3,280, and that's $720 short. [b3] And the hash total? It adds up customer numbers, and nobody touched those. So it's happy, too. [two] Only the dollar total catches this one. Now look at that $720. It happens to be the same as invoice 4105. You might go looking for a lost invoice. But the count already told you that nothing's lost. That's why you read them together.

## Mistake three (cust)

```screen
strip 3
# Mistake three: 264 becomes 246
[left 50]
svg h=530
<rect x="0" y="0" width="760" height="526" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">What the computer got</text>
<text x="40" y="118" class="ax">Invoice</text>
<text x="400" y="118" class="ax" text-anchor="end">Customer</text>
<text x="720" y="118" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M40 138H720" />
<text x="40" y="190">4101</text><text x="400" y="190" text-anchor="end">218</text><text x="720" y="190" text-anchor="end">$640</text>
<text x="40" y="262">4102</text><text x="400" y="262" text-anchor="end">305</text><text x="720" y="262" text-anchor="end">1,250</text>
<text x="40" y="334">4103</text><text x="400" y="334" text-anchor="end">142</text><text x="720" y="334" text-anchor="end">480</text>
<text x="40" y="406">4104</text><text x="400" y="406" text-anchor="end">391</text><text x="720" y="406" text-anchor="end">910</text>
<rect data-at="bad" data-fx="sweep" x="334" y="465.4" width="72" height="14.8" fill="var(--marker)" />
<text x="40" y="478">4105</text><text x="400" y="478" text-anchor="end">246</text><text x="720" y="478" text-anchor="end">720</text>
</g>
[right]
table tight | On paper | Typed
- @c1 Count | 5 | 5
- @c2 Dollars | $4,000 | $4,000
- @c3 Hash | 1,320 | ==@c3+0.5 1,302==
strip done 3 @one Hash catches it
```

And here's Friday's mistake. On invoice 4105, [bad] customer 264 becomes customer 246. Two digits traded places. [c1] The count is right. [c2] The dollars are right. Every dollar is there. It's just in somebody else's account. [c3] But add up the customer numbers, and you get 1,302, when the paper said 1,320. [one] So the total that means nothing is the only one that noticed. That's what it's for. It watches a column that nobody would ever think to add up.

## Can it be fooled? (fool)

```screen
# All three agree. Is the batch right?
[left 50]
table tight | On paper | Typed
- @f1 Count | 5 | 5
- @f1 Dollars | $4,000 | $4,000
- @f1 Hash | 1,320 | 1,320
[right]
countdown Right, or not?
note @f2! Not always ;; @f3 218 typed as 228, and 305 typed as 295
```

Now let's see if you can fool it. [f1] It's another Friday, with the same five invoices. The count agrees, the dollars agree, and the hash total agrees. Does that prove that every customer number is right? If not, what could've happened? [stop] Stop the video here, and work it out. [pause 8] [f2] It doesn't prove it. [f3] Say that 218 was typed as 228, which is 10 too many. And 305 was typed as 295, which is 10 too few. The two mistakes cancel out, and the sum is still 1,320. That's rare, because they have to match exactly. But if a question says that a hash total proves there are no errors, it's gone too far.

## Catch it as it's typed (field)

```screen
# Some checks don't wait for the end of the batch
table Somebody types | The check | The computer asks
- @v Customer 999 | @v2 Validity | <@v3 Is it on the list?
- @l $64,000 | @l2 Limit or range | <@l3 Is that a reasonable amount?
- @k No due date | @k2 Completeness | <@k3 Is anything missing?
- @d 246, not 264 | @d2 Check digit | <@d3 Do the digits fit together?
```

A batch total tells you that something's wrong, after you've typed it all. Other checks stop you right at the keyboard. [v] You type customer 999, and there's no such customer. [v2] That's a validity check. [v3] It looks for your number on a list. [l] You type $64,000 for a box of records. [l2] A limit check [l3] says that's too much. [k] You leave out the due date, [k2] and a completeness check [k3] won't let you go on. [d] And what about 264 and 246? Would the validity check catch that? [pause 1.5] No. Customer 246 is real, and it's on the list. [d2] What you need is a check digit. [d3] It's an extra digit at the end of every customer number, and it's worked out from the others. Swap two of them, and the last one doesn't fit anymore.

## After it's in (stages)

```screen
# Then follow the $4,000 through the system
svg h=560
<trail y="112" stops="s1 280, s2 840, s3 1400" />
<g data-at="s1"><icon name="laptop" x="280" y="10" size="56" /><text x="280" y="190" text-anchor="middle" font-weight="500">Input</text><text x="280" y="240" class="ax" text-anchor="middle">Is what went in</text><text x="280" y="286" class="ax" text-anchor="middle">complete and right?</text></g>
<g data-at="s1n" data-fx="fade"><text x="280" y="390" text-anchor="middle">$4,000 typed</text></g>
<g data-at="s2"><icon name="repeat" x="840" y="10" size="56" /><text x="840" y="190" text-anchor="middle" font-weight="500">Processing</text><text x="840" y="240" class="ax" text-anchor="middle">Did it all get</text><text x="840" y="286" class="ax" text-anchor="middle">through each step?</text></g>
<g data-at="s2n" data-fx="fade"><text x="840" y="390" text-anchor="middle">$4,000 posted</text></g>
<g data-at="s3"><icon name="file-text" x="1400" y="10" size="56" /><text x="1400" y="190" text-anchor="middle" font-weight="500">Output</text><text x="1400" y="240" class="ax" text-anchor="middle">Is the report right, and</text><text x="1400" y="286" class="ax" text-anchor="middle">who gets to see it?</text></g>
<g data-at="s3n" data-fx="fade"><text x="1400" y="390" text-anchor="middle">$4,000 on the report</text></g>
```

[s1] Everything so far has been an input control. [s1n] We got $4,000 into the computer. [s2] But then a program posts those invoices to the customers' accounts, and maybe another one sends them to the ledger. [s2n] Did all $4,000 get there? So the system carries the total from one run to the next, and compares them. That's called a run-to-run total. It also looks at the invoice numbers, to see if one is missing, or in there twice. Those are processing controls. [s3] And at the end, a report comes out. [s3n] Does it say $4,000? And who's allowed to read it? Those are output controls. It's the same idea every time. What came out has to match what went in.

## The auditor does it, too (aud)

```screen
# Auditors use the same three totals
[left 42]
image auditor 4:3 ;; An auditor at a desk with two screens, running a finger down a printed list
[right]
table tight Panda's sales | System | Your file
- @u1 Invoices | 8,140 | 8,140
- @u2 Dollars | $3.1 million | $3.1 million
- @u3 Hash | 2,214,806 | ==@u3+0.6 2,214,752==
```

Now put on the auditor's hat. You ask Panda for a file of all of its sales this year, and you're going to run your tests on it. Is it the same as what's in Panda's system? You don't know. [u1] So you count the invoices, in the system and in your file. [u2] You add up the dollars. [u3] And you add up the customer numbers. They don't agree. So at least one invoice in your file has a different customer than it does in the system. Before you rely on that file, you find out which one, and why. You don't have to know what the total means. You just need it to be the same on both sides.

## Before you answer (recap)

```screen
# What each total can see
table | Lost invoice | Wrong amount | Wrong customer
- @r1 Record count | <Yes | <No | <No
- @r2 Dollar total | <Yes | <Yes | <No
- @r3 Hash total | <Yes | <No | <**Yes**
```

So here's the whole thing on one screen. [r1] A record count only sees that something's missing, or that there's something extra. [r2] A dollar total sees that, and a wrong amount. [r3] And a hash total sees a change in whatever column you added up. Ask which column changed, and then look for the total that adds it.

## Your turn (question)

This one's from the book. An auditor has a file of Grizzly's invoices, and is worried about one thing, that a customer number got changed. You have to pick the total that would show it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One customer number changes. What moves?
[left 42]
table Before and after | Changes?
- @k1 Number of invoices | No
- @k2 Dollars | No
- @k3 List of customers | Not always
- @k4 Sum of customer numbers | **Yes**
[right]
answers
- @ok The sum of the invoices' customer numbers
- @x1 The number of invoice records in the extract ;; Sees a lost one, or an extra
- @x2 The sum of the invoice amounts in the extract ;; Sees a wrong amount
- @x3 The number of distinct customers in the extract ;; Both were already there
```

Change one customer number, and see what moves. [k1] There are still 12,500 invoices, [x1] so the number of records can't tell. [k2] The dollars didn't change either, [x2] so the sum of the amounts is no help. [k3] The number of different customers is a clever one. But if the invoice moved from one real customer to another, you'd probably still have the same list of customers. [x3] So that count can stay exactly the same. [k4] The sum of the customer numbers has to move, because one of the numbers did. [ok] That's the hash total, and that's the answer.

## Where to go next (outro)

So the total that means nothing found the bill that went to the wrong person. [links] The chapter on IT controls is free on cpabear.com, and so is the one on data, where that question came from. [next] In the next video, a client will tell us how it sells things, and we'll draw it, one shape at a time, until we find the hole. [date] See you there.
