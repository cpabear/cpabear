---
number: 11.1
title: The search for // unrecorded liabilities
subtitle: A list of bills cannot show you what is missing from it
bear: lantern
links: Auditing Payables and Expenses: the chapter, practice questions, and simulations
---

## The list agrees (hook)

```screen
# Every bill on this list is real
[left 50]
image missing 16:9 ;; An auditor in an accounting office holds one sheet of paper up to the window, looking for something that is not on it
note @real! What Koala really owes: $230,000 ;; So where is the rest?
[right]
doc Unpaid bills at December 31 ;; Koala Inc.
- @l1 Cub Lumber | $58,000
- @l2 Kermode Hardware | 45,000
- @l3 Black Bear Paint | 17,000
- @tot (total) (hl@agree) Total | $120,000
```

This is a list of the bills that Koala Inc. hasn't paid. [l1] There's a lumber company, [l2] some hardware, [l3] and some paint. [tot] It adds up to $120,000, [agree] and that agrees with the general ledger, to the dollar. We check the bills, and they're all real. So we're done, right? [pause 1] [real] Koala really owes $230,000. Almost half of it isn't here, and nothing on this page will tell you that. [title] In this video, we're Koala's auditors, and we'll go and find the bills that somebody left off the list.

## Nobody has to make anything up (why)

```screen
# Leave out a bill, and profit goes up
stack max=240 Profit with every bill recorded
- @true 200 $200,000
stack max=240 Profit with $40,000 of bills in a drawer
- @rep 200 $200,000
- @more green 40 $40,000
--- @ar
# The worry changes with the account
buckets
- @ar Receivables ;; Is it really there?
  - @ex Existence
- @ap Payables ;; Is it all here?
  - @co ==Completeness==
```

Why would a bill be missing? Sometimes it's just late. But look at what a company gets by leaving one out. [true] Say that the profit should be $200,000. [rep] Now put $40,000 of bills in a drawer. [more] The profit is $40,000 higher, and nobody had to make anything up. There's no fake paper for you to find. There's just less paper. [ar] So the worry changes with the account. With receivables, you worry that something on the books isn't real. [ex] That's existence. [ap] With payables, you worry about what isn't on the books at all. [co] That's completeness. And if we pick bills from Koala's list, all we'll ever see are the bills on the list. We have to start somewhere else.

## Look at January (january)

```screen
# January pays for what December left out
svg h=580
<rect x="0" y="0" width="680" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1000" y="0" width="680" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Paid in January</text><path class="gr" d="M40 104H640" />
<g data-at="p1"><text x="40" y="178">Cub Lumber</text><text x="640" y="178" text-anchor="end">$58,000</text></g>
<g data-at="p2"><text x="40" y="262">Sloth Security</text><text x="640" y="262" text-anchor="end">36,000</text></g>
<g data-at="p3"><text x="40" y="346">Moon Bear Fabrics</text><text x="640" y="346" text-anchor="end">41,000</text></g>
<g data-at="p4"><text x="40" y="430">Kodiak Freight</text><text x="640" y="430" text-anchor="end">22,000</text></g>
<g data-at="p5"><text x="40" y="514">Panda Machines</text><text x="640" y="514" text-anchor="end">30,000</text></g>
<text x="1040" y="70" font-weight="500">Unpaid at December 31</text><path class="gr" d="M1040 104H1640" />
<text x="1040" y="178">Cub Lumber</text><text x="1640" y="178" text-anchor="end">$58,000</text>
<text x="1040" y="262">Kermode Hardware</text><text x="1640" y="262" text-anchor="end">45,000</text>
<text x="1040" y="346">Black Bear Paint</text><text x="1640" y="346" text-anchor="end">17,000</text>
</g>
<path data-at="m1" data-hide="1" data-fx="fade" d="M704 165H976M956 151L976 165L956 179" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="p2+0.5" data-hide="1" data-fx="fade"><path d="M704 249H916" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="952" cy="249" r="24" fill="var(--quiet)" /><path d="M943 240L961 258M961 240L943 258" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="p3+0.5" data-hide="1" data-fx="fade"><path d="M704 333H916" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="952" cy="333" r="24" fill="var(--quiet)" /><path d="M943 324L961 342M961 324L943 342" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="p4+0.5" data-hide="1" data-fx="fade"><path d="M704 417H916" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="952" cy="417" r="24" fill="var(--quiet)" /><path d="M943 408L961 426M961 408L943 426" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="p5+0.5" data-hide="1" data-fx="fade"><path d="M704 501H916" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="952" cy="501" r="24" fill="var(--quiet)" /><path d="M943 492L961 510M961 492L943 510" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
```

So we go to January. Sooner or later, a company has to pay its bills, and here are the ones that Koala paid. Was each one on the December list? [p1] Cub Lumber, $58,000. [m1] There it is, so that one's fine. [p2] Sloth Security. Not there. [p3] Moon Bear Fabrics isn't there, either. [p4] Neither is Kodiak Freight, [p5] and neither is Panda Machines. So are all four of them missing? [pause 1.5] We can't tell yet. There's nothing wrong with paying a bill in January. It depends on what the bill was for.

## Four payments (sort)

```screen
# Which of these did Koala owe at December 31?
[left 72]
table tight | Paid | It was for
- @s1 Sloth | $36,000 | <Guards in December
- @s2 Moon Bear | 41,000 | <Fabric sent December 29, // FOB shipping point
- @s3 Kodiak | 22,000 | <A delivery on January 8
- @s4 Panda | 30,000 | <A deposit on a machine // that comes in March
[right]
countdown
--- @done
# Ask when Koala got what it paid for
table | Paid | When Koala got it | Owed at year-end
- @a1 Sloth | $36,000 | December | @b1 $36,000
- @a2 Moon Bear | 41,000 | December 29 | @b2 41,000
- @a3 Kodiak | 22,000 | January 8 | @b3 0
- @a4 Panda | 30,000 | Not yet | @b4 0
- (total) @sum Left off the list | | | [g:$77,000]
```

So we pull the invoice and the receiving report for each one. [s1] Sloth had guards at Koala's warehouse in December. [s2] Moon Bear shipped some fabric on December 29, FOB shipping point. It didn't arrive until January. [s3] Kodiak made a delivery for Koala on January 8. [s4] And Panda wanted a deposit on a machine that's coming in March. Which of these did Koala owe at December 31? [stop] Stop the video here, and work it out. [pause 8] [done] For each one, ask when Koala got what it was paying for. [a1] The guards worked in December, [b1] so Koala owed for them in December. [a2] The fabric was still on a truck. But with FOB shipping point, it was Koala's from the moment it shipped, [b2] so Koala owed for that, too. [a3] The delivery was in January, [b3] so that's January's bill. [a4] And the machine hasn't come, [b4] so Koala didn't owe anything for it yet. [sum] That leaves two bills that should've been on the list, for $77,000.

## The date on the invoice (date)

```screen
# What counts is when the guards worked
timeline 0..10
- @work span green 0..5 Guards at work
- @ye 5 December 31
- @inv 7 January 5 ;; Invoice
- @paid 9 January 9 ;; Payment
journal December 31
- @dr Dr Security expense | 36,000
- @cr Cr Accounts payable | 36,000
```

Now, look at the invoice from Sloth. [inv] It's dated January 5. So somebody at Koala is going to tell you that it's a January bill. It sounds right, doesn't it? [work] But the guards worked in December. [ye] By year-end, Koala already owed them. The invoice came later, [paid] and so did the payment, and neither one changes that. The exam likes to put that date in front of you. Look past it, and find the day that the goods became Koala's, or that the work was done. [dr] So we propose an entry, as of December 31. The expense goes up, [cr] and so does what Koala owes.

## What if nobody has paid it yet? (places)

```screen
# A missing bill leaves a trace somewhere
cards
- @pay :banknote: Payments ;; Made after year-end
- @rr :clipboard-list: Receiving reports ;; With no invoice
- @un :receipt-text: Unpaid invoices ;; And vendor statements
- @ask :users: People ;; Management and purchasing
timeline 0..10
- @from 0 December 31
- @to 10 The auditor's report
- @span span green 0..9.4 The search
```

[pay] Payments are the best place to look. But what if Koala hasn't paid yet? Then we try three more places. [rr] We look for receiving reports from before year-end that never got an invoice. Something came in, and nobody recorded it. [un] We go through the invoices and the statements that have come in since. [ask] And we ask. The people in purchasing know what they ordered. [from] The search starts at year-end, [span] and it goes on until close to the date of [to] our report. The bigger the payments are, the more of them we look at.

## The vendor's side of it (statement)

```screen
# Kermode says $75,000, and Koala says $45,000
[left 50]
doc Kermode Hardware ;; Statement, December 31
- @i1 Invoice, December 5 | $18,000
- @i2 Invoice, December 16 | 45,000
- @i3 Invoice, December 27 | 12,000
- (total) @due Koala Inc. owes | $75,000
[right]
table tight What Koala really owed |
- @j1 A check is in the mail | $0
- @j2 It is on the list | 45,000
- @j3 It was never recorded | [g:12,000]
- (total) @owe! Correct balance | $57,000
note @weak One weak spot ;; It goes to Koala, not to us
```

Here's one of those statements, from Kermode Hardware. [due] It says that Koala owes $75,000. Koala's list says $45,000. So who's right? [pause 1] Take it a line at a time. [i1] The first invoice is for $18,000. Koala mailed a check for it on December 30, and Kermode didn't record it until January. [j1] That's only timing, so there's nothing to fix. [i2] The second one [j2] is the $45,000 on Koala's list. [i3] And the third one is $12,000, for goods that shipped on December 27, FOB shipping point. [j3] Koala never recorded it. [owe] So Koala owed $57,000, and neither number was right. That's good evidence, but there's a weak spot. [weak] The statement gets mailed to Koala, not to us. Somebody could change it, or just not show it to you.

## Write to the ones with no balance (confirm)

```screen
# Koala buys from Andean Glue every month
svg h=450
<column data-at="buy" x="0" y="118" width="104" height="222" class="gray" />
<column data-at="buy+0.12" x="142" y="76" width="104" height="264" class="gray" />
<column data-at="buy+0.24" x="284" y="97" width="104" height="243" class="gray" />
<column data-at="buy+0.36" x="426" y="55" width="104" height="285" class="gray" />
<column data-at="buy+0.48" x="568" y="107" width="104" height="233" class="gray" />
<column data-at="buy+0.6" x="710" y="86" width="104" height="254" class="gray" />
<column data-at="buy+0.72" x="852" y="66" width="104" height="274" class="gray" />
<column data-at="buy+0.84" x="994" y="97" width="104" height="243" class="gray" />
<column data-at="buy+0.96" x="1136" y="76" width="104" height="264" class="gray" />
<column data-at="buy+1.08" x="1278" y="55" width="104" height="285" class="gray" />
<column data-at="buy+1.2" x="1420" y="86" width="104" height="254" class="gray" />
<g data-at="zero" data-fx="fade"><bar x="1562" y="86" width="104" height="254" class="hatch" /></g>
<path d="M0 340H1680" stroke="var(--text)" stroke-width="3" />
<g class="ax"><text class="ax" x="52" y="396" text-anchor="middle">Jan</text><text class="ax" x="194" y="396" text-anchor="middle">Feb</text><text class="ax" x="336" y="396" text-anchor="middle">Mar</text><text class="ax" x="478" y="396" text-anchor="middle">Apr</text><text class="ax" x="620" y="396" text-anchor="middle">May</text><text class="ax" x="762" y="396" text-anchor="middle">Jun</text><text class="ax" x="904" y="396" text-anchor="middle">Jul</text><text class="ax" x="1046" y="396" text-anchor="middle">Aug</text><text class="ax" x="1188" y="396" text-anchor="middle">Sep</text><text class="ax" x="1330" y="396" text-anchor="middle">Oct</text><text class="ax" x="1472" y="396" text-anchor="middle">Nov</text></g>
<text data-at="zero" x="1614" y="396" text-anchor="middle" font-weight="500">Dec</text>
note @hide Balance at December 31: $0 ;; This is where a missing invoice would hide.
--- @who
# So confirm payables the other way around
table | Receivables | Payables
- @who Write to | <Customers who owe the most | <Regular vendors, even at $0
- @from Pick from | <The recorded balances | <==@mast The vendor master file==
- @blank The amount | <Often filled in | <Left blank
```

If we think that Koala is holding back invoices, we can write to the vendors ourselves. That's a confirmation. It isn't required for payables, but when you do it, who do you write to? [buy] Koala buys from Andean Glue every month. [zero] Then in December, there's nothing, [hide] and the balance is zero. That's exactly where a missing invoice would hide. [who] So with receivables, you write to the customers who owe the most. With payables, you write to the vendors that Koala uses all the time, even if it says that it owes them nothing. [from] And you can't pick them from the list of payables. A vendor with no balance isn't on it. [mast] So you use the vendor master file, or the payments for the year. [blank] You leave the amount blank, and the vendor fills it in. Andean Glue fills in $21,000.

## What was missing (total)

```screen
# Everything we found came from outside the list
bridge h=440 $
- @b1 (start) Koala's list | 120,000
- @b2 January's payments | +77,000
- @b3 A vendor statement | +12,000
- @b4 A confirmation | +21,000
- @b5 (total) What Koala owed | 230,000
```

So let's add it up. [b1] The list said $120,000. [b2] January's payments gave us $77,000 more. [b3] A statement gave us $12,000, [b4] and a blank form gave us $21,000. [b5] That's $230,000. We could've checked every bill on that list twice, and we'd never have found any of this.

## The search in four steps (recap)

```screen
# Start where the bill left a trace
recap
- @r1 Look at payments after year-end | Were they on the list?
- @r2 Find when it was owed | Not when it was billed or paid
- @r3 Go through vendor statements | Which side is right?
- @r4 Confirm the regular vendors | Even with a zero balance
```

[r1] Start with what the company paid after year-end. [r2] For each payment, find the day that the goods became the company's, or that the work was done. [r3] When a vendor's statement doesn't agree, go through it line by line. [r4] And when you confirm, write to the vendors that the company uses all the time, whatever the balance is.

## One from the book (question)

Here's one from the book. The auditor thinks that Bear Co. held back some invoices, and is going to confirm accounts payable. The question is which vendors to pick. For each choice, ask if a missing invoice could be hiding there. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Go where a missing bill could hide
[left 40]
table If you pick from | You can find
- @a Recorded balances | What is there
- @b Vendors used all year | ==@b+0.6 What is missing==
[right]
answers
- @ok Regular vendors, including those with small or zero balances ;; A zero balance is where it would hide
- @x1 Vendors with the largest recorded balances at year-end ;; That is for receivables
- @x3 Vendors chosen at random... ;; The listing leaves out zero balances
- @x2 Vendors whose year-end balances were paid... ;; Already recorded, and paid
```

The invoices were held back, so the problem is completeness. [a] If you start from the balances on the books, you'll only find what's already there. [b] You need the vendors that Bear used during the year. [ok] So it's the regular vendors, including the ones with small balances, or none. [x1] The largest balances are the ones you'd pick for receivables, where you're worried that an amount is too high. [x3] Picking at random from the list sounds fair, but if all of a vendor's invoices were held back, that vendor isn't on the list. [x2] And the balances that were paid in January were already recorded, so they don't tell you about the ones that weren't.

## Where to go next (outro)

So a list can't tell you what's missing from it. Look for the places where the bill left a trace. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you test a company's payables. [next] In the next video, we'll read a loan agreement, and find the one line that can change a whole balance sheet. [date] See you there.
