---
number: 5.5
title: Simulation: pick the query // that answers the question
subtitle: Wrenfield Hotels, eight questions and eleven queries
bear: idea
strip: One, or a total | No match | Blank or zero
links: This simulation, more like it, and the chapter
---

## Spot the difference (hook)

```screen
# One of these always comes back empty
[left 50]
code Query A
- FROM Vendors AS v
- LEFT JOIN Payments AS p
- > ON v.VendorID = p.VendorID
- (hl@y1) WHERE p.FiscalYear = 2
- > AND p.PaymentID IS NULL
[right]
code @h Query H
- @h FROM Vendors AS v
- @h LEFT JOIN Payments AS p
- @h > ON v.VendorID = p.VendorID
- @h (hl@y2) > AND p.FiscalYear = 2
- @h WHERE p.PaymentID IS NULL
```

You work in internal audit at Wrenfield Hotels, and your department keeps a list of queries. This is query A, [h] and this is query H. Read them both. They have the same tables, the same join, and the same conditions. The only difference is where the year goes. [y1] In one, it's in the {WHERE|where} line. [y2] In the other, it's part of the join. That's all. But one of them gives you a list of vendors, and the other gives you nothing, no matter what's in the database. Which one would you hand to your manager? [title] Let's work the whole simulation, and by the end, you'll be able to tell them apart in a few seconds.

## What is on the screen (view)

```screen
# Two exhibits, and one column to fill in
[left 68]
shot exam-view.png
- @exh (until@open) box 40,400,1912,150 ;; 1
- @open (until@colb) box 2010,230,936,1400 ;; 1
- @colb (until@ins) box 1234,1080,594,680 ;; 2
- @ins box 172,852,1610,146 ;; 3
[right]
list numbers
- @exh Exhibits ;; The tables, and the queries
- @colb Column B ;; Pick one query for each question
- @ins Instructions ;; Exactly those rows, or none of the queries
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is in our practice exam view, and the link is below the video. [exh] There are two exhibits. The database schema tells you what's in the tables. The query library has eleven queries, from A to K. [open] You click one, and it opens beside the task. [colb] In column B, you pick a query for each question. [ins] Now look at what the instructions say. You want the query that returns exactly the rows the question asks for, no more and no fewer. And if none of them does, you say so. That's a real choice, and not a trick.

## Sort the library first (plan)

```screen
# Sort the queries before you read the questions
[left 58]
table Pair | <What is different
- @p1 A and H | <Where the year goes
- @p2 C and F | <An inner join, or a left join
- @p3 D and G | <A total, or one payment
- @p4 J and K | <What it counts
- @p5 B, E, and I | <On their own
[right]
note @one Then ask of each question ;; What is one row of the answer: a vendor, a payment, or an invoice?
image sql-table-join 1:1 w=280
```

Eleven queries is a lot of reading. So don't match anything yet. Read the library once, and look for twins. [p1] A and H, you've seen. [p2] C and F are the same, except that one's an inner join, and the other's a left join. [p3] D and G both look for more than $250,000, but one adds up a vendor's payments, and the other looks at one payment at a time. [p4] And J and K count two different things. [p5] That leaves B, E, and I on their own. So for most of these questions, you aren't choosing from eleven. You're choosing from two. [one] Then, for each question, ask what one row of the answer would be. A vendor? A payment? Or an invoice?

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Answer all eight before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image two-forms 1:1 w=280
```

Now try it yourself. [go] Open the simulation from the link below. [time] Take about 18 minutes, [no] and answer all eight before you look. [stop] Stop the video here, and come back when you're done. [pause 8]

## One payment, or a total (totals)

```screen
strip 1
# One of these tests a payment, and one tests a vendor
svg h=330
<g data-at="harbor" data-fx="fade"><text x="0" y="66">Harbor Linens: three payments of $100,000</text></g>
<bar x="0" y="86" width="392" height="66" class="gray" data-at="harbor+0.3" data-fx="grow" />
<bar x="400" y="86" width="392" height="66" class="gray" data-at="harbor+0.8" data-fx="grow" />
<bar x="800" y="86" width="400" height="66" class="gray" data-at="harbor+1.3" data-fx="grow" />
<text data-at="fd" data-fx="fade" data-hide="1" x="1260" y="132" font-weight="500">D</text>
<g data-at="crest" data-fx="fade"><text x="0" y="210">Crest Foods: one payment of $280,000</text></g>
<bar x="0" y="230" width="1120" height="66" class="gray" data-at="crest+0.3" data-fx="grow" />
<text data-at="fd" data-fx="fade" data-hide="1" x="1260" y="276" font-weight="500">D</text>
<text data-at="fg" data-fx="fade" data-hide="1" x="1293" y="276" font-weight="500">and G</text>
<text data-at="fd" data-fx="fade" data-hide="1" x="1260" y="28" class="ax">Found by</text>
<path d="M1000 46V310" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" fill="none" />
<text x="1000" y="28" text-anchor="middle">$250,000</text>
[left 50]
code Query D
- @d WHERE FiscalYear = 2
- @d GROUP BY VendorID
- @d HAVING SUM(Amount) > 250000
[right]
code Query G
- @g WHERE FiscalYear = 2
- @g > AND Amount > 250000
```

Welcome back. I've made up a few vendors, so that we can see what each query really returns. Start with the two questions about $250,000. [harbor] Harbor Linens got three payments of $100,000 each in Year 2. [crest] Crest Foods got one payment, for $280,000. Row 3 asks which vendors were paid more than $250,000 in total. One row of that answer is a vendor, so somebody has to add up the payments. [d] That's query D. It makes a group for each vendor, and tests the total. [fd] It finds them both. Row 4 asks about individual payments. One row there is a payment, so nothing gets added up. [g] That's query G, [fg] and it finds only Crest. Now imagine that you'd given G for the first one. You'd have lost Harbor Linens, and $300,000, without a word.

## Paid more than once (twice)

```screen
strip done 1 @s1 D, G, and B
# Group by the vendor and the invoice
[left 56]
table Vendor | <Invoice | Times paid
- @a Harbor Linens | <1001 | 1
- @a Mill Printing | <1001 | 1
- (hl@two) @b Pine Plumbing | <P-12 | 2
[right]
code Query B
- (hl@gb) GROUP BY VendorID,
- > InvoiceNumber
- @hv HAVING COUNT(*) > 1
```

Row 6 wants the invoices that were paid more than once. One row is an invoice, and query B is the only one that groups by invoice. But check it before you pick it. [a] Harbor and Mill Printing both have an invoice number 1001. Is that one invoice, paid twice? No, it's two vendors who happen to use the same number. [gb] That's why the query groups by the vendor, too. [b] And here's Pine Plumbing, with one invoice and two payments. [hv] The last line keeps only the groups with more than one, [two] and that's Pine. You might worry that somebody typed the number in two different ways, as we saw with those addresses. The schema answers that. The numbers come in electronically, all in capitals, with no spaces. [s1] So B is right.

## The vendors nobody paid (none)

```screen
strip 2
# Query A asks for a row that cannot exist
[left 70]
table After the join | <Year is 2? | <Payment is null?
- @k1 A Year 2 payment | <Yes | <No
- @k2 Only a Year 1 payment | <No | <No
- @k3 No payment at all | <Unknown | <Yes
note @never Query A needs yes and yes ;; No row ever has both
[right]
image tracker 1:1 w=350
--- @fix
strip 2
# Query H asks the year first, and then looks for the gaps
[left 50]
code Query H
- LEFT JOIN Payments AS p
- > ON v.VendorID = p.VendorID
- (hl@on) > AND p.FiscalYear = 2
- (hl@wh) WHERE p.PaymentID IS NULL
[right]
table tight Vendor | <Year 2 payment
- @m Harbor Linens | <Three of them
- @m Crest Foods | <One
- @m Mill Printing | <One
- (hl@out) @n Pine Plumbing | <NULL
- (hl@out) @n Lark Catering | <NULL
```

Now for the rows with no match, and that brings us back to A and H. Row 2 asks which vendors got no payment in Year 2. Take query A. After its join, there are three kinds of rows. [k1] There's a payment from Year 2, so the year is right, but the payment isn't null. [k2] There's a vendor with only a Year 1 payment, and that fails both tests. [k3] And there's a vendor with no payment at all. The payment is null, but so is the year, and is null equal to 2? The database doesn't know. [never] Query A wants both, and no row can ever have both. So it always comes back empty, and you'd tell your manager that every vendor got paid. [fix] Query H moves the year up into the join. [on] So the question becomes, does this vendor have a match in Year 2? [m] These three do. [n] Pine had only Year 1 payments, and Lark had none at all, so neither one has a match. [wh] Then the {WHERE|where} line keeps the ones with nothing there, [out] and that's your answer. Row 2 is H.

## Payments to nobody (orphan)

```screen
strip 2
# You can't drop the row and then look for it
[left 50]
code Query C
- FROM Payments AS p
- (hl@ci) INNER JOIN Vendors AS v
- > ON p.VendorID = v.VendorID
- WHERE v.VendorID IS NULL
note @c0 It returns nothing ;; Every time
[right]
code Query F
- FROM Payments AS p
- (hl@fl) LEFT JOIN Vendors AS v
- > ON p.VendorID = v.VendorID
- WHERE v.VendorID IS NULL
note @f1 It returns payment 8 ;; $4,500, to vendor 499
--- @inact
strip done 2 @s2 H, F, and I
# Here, the inner join is the right one
[left 56]
code Query I
- FROM Payments AS p
- (hl@ij) INNER JOIN Vendors AS v
- > ON p.VendorID = v.VendorID
- WHERE p.FiscalYear = 2
- > AND v.Status = 'Inactive'
[right]
note @mill It returns payment 7 ;; $6,000, to Mill Printing
note @why Vendor 499 isn't here ;; With no vendor record, there's no status to test
image three-folders 1:1 w=280
```

Row 5 asks for payments to a vendor that isn't in the vendor file. It's C or F, and you know this one. [ci] C is an inner join, so first it drops every payment with no match, and then it goes looking for payments with no match. [c0] They're already gone. [fl] F is a left join. It keeps them, [f1] and there's payment 8, for $4,500, to a vendor that nobody has on file. Can that even happen here? Yes. The schema says that the payments come from the bank's file, and the database doesn't make sure that the vendor exists. So row 5 is F. [inact] But don't start thinking that an inner join is always wrong. Row 8 wants the Year 2 payments to vendors who are now inactive. [ij] Query I uses an inner join, [mill] and it finds what we want. [why] It leaves out vendor 499, but that's fine. With no vendor record, you can't say that it's inactive. [s2] Finding that one was F's job.

## The Tax ID that is not there (blank)

```screen
strip 3
# Query E finds one of the two blanks
[left 50]
table Vendor | <Tax ID | <Query E
- @mb Mill Printing | <Blank | <@ef Found
- @pn Pine Plumbing | <NULL | <==@em Missed==
[right]
code Query E
- WHERE TaxID = NULL
- > OR TaxID = ''
code @need What it would need
- @need WHERE TaxID IS NULL
- @need > OR TRIM(TaxID) = ''
```

The last two are about nothing at all. Row 7 wants the vendors with no tax ID, whether it's null or blank. [mb] Mill Printing's is blank, which means that there's a piece of text there with nothing in it. [pn] Pine's is null, which means that nobody ever put anything there. Query E looks right, and it's the only one that even mentions the tax ID. [ef] It does find Mill. But it asks whether the tax ID equals null, and nothing ever equals null. [em] So it misses Pine. The instructions said no more and no fewer, and this is fewer. [need] You'd need is null, and none of the queries has that. So the answer is, none of the queries. If you picked E because it was the closest, that's how they get you. Close isn't one of the choices.

## Zero, or one (count)

```screen
strip done 3 @s3 None, and J
# A vendor with no payments still has one row
table After the join | Rows | K, COUNT(*) | J, COUNT(p.PaymentID)
- @c1 Harbor Linens | 3 | 3 | 3
- @c1 Crest Foods | 1 | 1 | 1
- @c1 Mill Printing | 1 | 1 | 1
- @c2 Pine Plumbing | 1 | @k1 1 | ==@j0 0==
- @c2 Lark Catering | 1 | @k1 1 | ==@j0 0==
```

And the last one, row 9. How many payments did each vendor get in Year 2, with a zero for the ones that got none? It's J or K. Both of them keep every vendor. [c1] For Harbor, the join gives you three rows, one for each payment. [c2] But look at Pine and Lark. They have no payment to match, and a left join still gives each of them one row, with null where the payment would be. Now, what are you counting? [k1] K counts rows, so it says that they got one payment. They didn't. [j0] J counts the payment numbers, and it skips a null, so it says zero. That's what you were asked for. [s3] Row 9 is J.

## All eight (check)

```screen
# Check yours against these
[left 50]
table tight Row | <The question | <Query
- @all 2 | <No Year 2 payment | <H
- @all 3 | <Big totals | <D
- @all 4 | <Big payments | <G
- @all 5 | <Vendor not on file | <F
[right]
table tight Row | <The question | <Query
- @rest 6 | <Repeat payments | <B
- @rest 7 | <No Tax ID | <None
- @rest 8 | <Inactive vendors | <I
- @rest 9 | <Count, with zeros | <J
--- @left
strip done 3
# The four left over run without an error
[left 68]
table Left over | <What comes back
- @ac A and C | <Nothing, every time
- @ee E | <The blank Tax IDs, but not the NULL ones
- @kk K | <A 1 where there should be a zero
[right]
image data-center 1:1 w=370
```

So here's the whole thing. [all] H, D, G, F. [rest] Then B, none, I, and J. Take a moment, and check yours. [pause 5] [left] Now look at which queries were left over. A, C, E, and K. Not one of them would've given you an error. [ac] A and C come back empty, [ee] E is missing some rows, [kk] and K has some numbers that are off by one. If you'd run any of those and handed over the result, it would've looked finished.

## How to do the next one (recap)

```screen
# Five habits for a list of queries
[left 66]
recap
- @r1 Look for twins | Most of the library is pairs
- @r2 Picture one row | A vendor, a payment, or an invoice
- @r3 Find the condition | In the join, or after it
- @r4 Look for NULL | Tested with IS, and skipped by COUNT
- @r5 Read the schema | It says what can go wrong
[right]
image card 1:1 w=360
```

Here's what to take to the next one. [r1] Look for the twins, and find the one thing that's different. [r2] Picture one row of the answer. That tells you whether to group, and by what. [r3] When there's a left join, look at where the condition is, because after the join, it can throw out the very rows that you kept. [r4] Watch for null. You test it with is, and a count of one column skips it. [r5] And read the schema, because it tells you which problems are possible. That's how we knew that a payment could have no vendor.

## Where to go next (outro)

That's one whole simulation, and it's the same thing you'd do before running any query at work. [links] It's free on cpabear.com, along with others like it, and the full chapter. [next] In the next video, we'll leave the database, and draw how one invoice moves through a company, three different ways. [date] See you there.
