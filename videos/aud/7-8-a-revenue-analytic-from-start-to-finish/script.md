---
number: 7.8
title: A revenue analytic // from start to finish
subtitle: Plan it, get the data, run it, and follow up what stands out
bear: idea
voice: Boyd
spoken: shine
links: Audit Data Analytics: the chapter, practice questions, and simulations
---

## Every sale, not a sample (hook)

```screen
# How do you check __@h0 32,000 sales__?
cards h=250
- @h1 ![sample-selection-jar] A sample ;; A small part of the sales
- @h2 ![dashboard-inspector] __@h2b* An audit data analytic (ADA)__ ;; @h3 Software goes through // __@h3b every sale__
--- @gz
# The company is __@gz0 Grizzly Inc.__
[left 38]
image exercise-bike 1:1 w=480
[right]
big @g0 It sells __@g0b exercise bikes__ to gyms and hotels
list plain
- @g1 Revenue in Year 2: __@g1b $48 million__
- @g2 Tolerable misstatement: __@g2b* $500,000__ ;; @g3 The largest error the auditor can accept in revenue
--- @fi
# An ADA has __@fi1 five steps__
list numbers
- @s1 __@s1b Plan__ the analytic
- @s2 __@s2b Access and prepare__ the data
- @s3 Consider the data's __@s3b relevance and reliability__
- @s4 __@s4b Perform__ the analytic
- @s5 __@s5b Evaluate__ the results and conclude
```

A company made [h0] 32,000 sales this year. How does an auditor check them? [h1] One way is to pick a small sample. [h2] Another is [h2b] an audit data analytic, or {ADA|A D A}. [h3] Software goes through [h3b] every single sale, and points out the odd ones. [gz] Our company is [gz0] Grizzly Inc. [g0] It makes [g0b] exercise bikes, and sells them to gyms and hotels. [g1] In Year 2, its revenue was [g1b] $48 million. [g2] The auditor's tolerable misstatement is [g2b] $500,000. [g3] That's the largest error the auditor can accept in revenue. [fi] An {ADA|A D A} has [fi1] five steps. [s1] You [s1b] plan it. [s2] You [s2b] access and prepare the data. [s3] You ask if the data are [s3b] relevant and reliable. [s4] You [s4b] perform the analytic. [s5] And you [s5b] evaluate the results, and conclude. [title] In this video, we'll do all five. First, we'll [look] look for what could be wrong with Grizzly's sales. Then we'll [plan] plan a test, [prep] get the data, [rel] check them, and [run] run it. After that, we'll [judge] decide what the results mean, and [after] what else they lead to.

## Where could the sales be wrong? (look)

```screen
# Something happened __@lo0=yellow in December__
columns h=400 $
- @m1 gray Jan | 3.8
- @m2 gray Feb | 3.7
- @m3 gray Mar | 3.9
- @m4 gray Apr | 3.8
- @m5 gray May | 4.0
- @m6 gray Jun | 3.9
- @m7 gray Jul | 3.8
- @m8 gray Aug | 3.9
- @m9 gray Sep | 4.0
- @m10 gray Oct | 3.9
- @m11 gray Nov | 3.9
- @m12 green Dec | ((@m12b 5.4))
small Revenue by month, in millions
text @ty __@ty1* Descriptive analytics__: what happened?
--- @wh
# So __@wh0 what is behind__ December?
eq @w1 $5.4 million | @w2 - $4.0 million | @w3 = ((@w3+0.3 $1.4 million)) | @w4  (35% more)
stack max=1400000 Above an average month
- @w5 green 840000 __@w5b $840,000__ ;; 60%: five large orders, in the last week
- @w6 gray 560000 __@w6b $560,000__ ;; Everything else
text @w7 __@w7b* Diagnostic analytics__: why did it happen?
--- @ri
# The last week brings __@ri0 two risks__
buckets h=220
- @r1 ![fake-receipt] __@r1b Occurrence__
  - @r1c Did the sale __@r1d really happen__?
- @r2 ![calendar] __@r2b* Cutoff__
  - @r2c Is it recorded __@r2d in the right year__?
--- @cu
# One customer __@cu0 stands out__, too
[left 38]
image gym-weights 1:1 w=480
[right]
big @c1 A chain of gyms is __@c1b 22% of revenue__
list plain
- @c2 If it cannot pay, // there is __@c2b a large loss__
- @c3 That is a __@c3b* valuation__ risk, // in accounts receivable
```

Before you test anything, look at the whole year. [m1] Here's [m2] Grizzly's [m3] revenue, [m4] month [m5] by [m6] month. [m7] Most [m8] months bring in [m9] just [m10] under [m11] $4 million. [m12] Then comes [lo0] December, [m12b] with $5.4 million. [ty] This is called [ty1] descriptive analytics. It tells you what happened. [wh] Next, you ask [wh0] what's behind it. [w1] December had $5.4 million. [w2] An average month has $4 million. [w3] So December is $1.4 million higher, [w4] or 35%. [w5] And $840,000 of that, [w5b] or 60%, is five large orders in the last week of the year. [w6] The other [w6b] $560,000 is everything else. [w7] This is [w7b] diagnostic analytics. It asks why. [ri] A rush of sales in the last week brings [ri0] two risks. [r1] The first is [r1b] occurrence. [r1c] Did the sale [r1d] really happen? [r2] The second is [r2b] cutoff. [r2c] Did Grizzly record it [r2d] in the right year? [cu] One customer [cu0] stands out as well. [c1] A chain of gyms buys [c1b] 22% of everything Grizzly sells. [c2] If that chain couldn't pay its bills, Grizzly would have [c2b] a large loss. [c3] That's a [c3b] valuation risk, and we'll come back to it.

## Step 1: plan the test (plan)

```screen
# Step 1: start with __@pl0 a question__
[left 38]
image plan-on-the-table 1:1 w=500
[right]
big @p1 Do Year 2's sales __@p1b* belong in Year 2__?
list plain
- @p2 This is __@p2b the objective__
- @p3 With no question, you get // __@p3b=yellow a list of oddities__, not evidence
--- @sh
# When does a sale __@sh0 belong in Year 2__?
[left 38]
image shipping-log 1:1 w=500
[right]
big @q1 When the bikes __@q1b* leave the dock__
list plain
- @q2 From then on, they are __@q2b the customer's__
- @q3 So the auditor needs __@q3b the ship date__
--- @do
# Write the plan down __@do0 before you run it__
doc Plan for the analytic ;; Grizzly Inc., Year 2 revenue
- @d1 Population | __@d1b All 32,000 sales__ in Year 2
- @d2 Technique | Match each sale __@d2b to its shipment__
- @d3 Notable items | __@d3b* No shipment__, or __@d3c* shipped in Year 3__
```

Step 1 is the plan, and it starts with [pl0] a question. [p1] Do the sales recorded in Year 2 really [p1b] belong in Year 2? [p2] That's [p2b] the objective of our test. [p3] If you skip this, the software still finds something. But you get [p3b] a list of oddities, not audit evidence. [sh] So when does a sale [sh0] belong in Year 2? [q1] Grizzly can record one when the bikes [q1b] leave its dock. [q2] From then on, they're [q2b] the customer's. [q3] So for every sale, the auditor needs [q3b] the ship date. [do] Now write the rest of the plan, [do0] before you run anything. [d1] The population is [d1b] all 32,000 sales. [d2] The technique is to match each sale [d2b] to its shipment. [d3] And a notable item is a sale that you'll have to look into. Here, that's one with [d3b] no shipment, or one that [d3c] shipped in Year 3.

## Step 2: get the data ready (prep)

```screen
# Step 2: ask for __@pr0 two files__
[left 38]
image sql-table-join 1:1 w=500
[right]
list numbers
- @f1 The __@f1b sales__ of Year 2
- @f2 The __@f2b shipments__, with their dates
text @f3 Both have __@f3b* the order number__, // so you can match them
--- @ja
# The shipments must run __@ja0 into January__
timeline 0..10 pad=0
- @y1 year gray 0..6 Year 2
- @y2 year gray 6..10 January, Year 3
- @y3 span gray 0..6 ((@y3b=black Sales file))
- @y5 8 ^ w=380 __@y5b* A late shipment__ ;; @y6 It has to be in the file, // or it looks like no shipment at all
--- @ct
# Is the sales file __@ct0 complete__?
table Sales file | Rows | Amount
- @e1 As it arrived | @e1b ((@e1b+0.2=black 32,014)) | @e1c $48,021,000
- @e2 Rows that are in it twice | @e2b __@e2b+0.2=yellow (14)__ | @e2c (21,000)
- @e3 (total) After cleaning | @e3b ((@e3b+0.2 32,000)) | @e3c $48,000,000
- @e4 __@e4b* The company's own system__ | @e4c 32,000 | @e4d $48,000,000
--- @du
# Do not just __@du0=yellow delete the 14 rows__
buckets h=210
- @u1 ![big-copier] The export made copies
  - @u2 Delete them, // and __@u2b write it down__
- @u3 ![ledger] The books have them twice
  - @u4 Then you have found // __@u4b=yellow an error in revenue__
```

Step 2 is getting the data. [pr0] The auditor asks for two files. [f1] One has [f1b] the sales of Year 2. [f2] The other has [f2b] the shipments, with their dates. [f3] Both have [f3b] the order number, so the software can match them. [ja] Look at the dates you ask for. [y1] [y3] The sales file covers [y3b] Year 2. [y2] But the shipments have to run on [ja0] into January. [y5] Otherwise a bike that [y5b] shipped late isn't in the file, [y6] and it looks as if it never shipped at all. [ct] Then check that the sales file is [ct0] complete. [e1] It arrives with [e1b] 32,014 rows, [e1c] and a total of $48,021,000. [e2] But [e2b] 14 rows are in it twice, [e2c] for $21,000. [e3] Without them, there are [e3b] 32,000 sales, [e3c] for $48 million. [e4] And that's exactly what [e4b] Grizzly's own system reports. [e4c] The count agrees, [e4d] and so does the total. [du] But [du0] don't just delete those 14 rows. Find out where they came from. [u1] Here, the export made copies, [u2] so you take them out, and [u2b] write down what you did. [u3] If Grizzly's books had them twice, [u4] you'd have found [u4b] an error in revenue.

## Step 3: can you trust the data? (rel)

```screen
# Step 3: check the data __@re0* before the test__
buckets h=210
- @v1 ![magnifier] __@v1b Relevant__
  - @v2 Ship dates show // __@v2b which year__ a sale belongs in
- @v3 ![database] __@v3b Reliable__
  - @v4 Complete, accurate, // and __@v4b not altered__ by anybody
--- @ch
# The auditor makes __@ch0 three checks__
cards h=220
- @k1 ![notes-tieout-clipboard] The ledger ;; @k1a Sales file agrees with // __@k1b the general ledger__
- @k2 ![access-list-review] Who has access ;; @k2a Billing staff // __@k2b cannot change__ ship dates
- @k3 ![delivery-truck] The carrier ;; @k3a Some ship dates agree with // __@k3b its signed receipts__
--- @ba
# What if billing __@ba0=yellow could change the dates__?
[left 38]
image pen-change 1:1 w=480
[right]
list
- (x@b1) @b1 A January shipment could be // __@b1b=yellow given a December date__
- (x@b2) @b2 The test would find // __@b2b=yellow nothing wrong__
text @b3 A clean result from bad data // __@b3b* proves nothing__
```

Step 3 comes [re0] before the test, not after it. Can you trust these data? [v1] They have to be [v1b] relevant. [v2] Ours are, because a ship date shows [v2b] which year a sale belongs in. [v3] And they have to be [v3b] reliable. [v4] That means complete, accurate, and [v4b] not altered by anybody. [ch] So the auditor makes [ch0] three checks. [k1] First, [k1a] the sales file has to agree with [k1b] the general ledger. [k2] Second, who can get into the shipping records? [k2a] The people who do the billing [k2b] can't change a ship date. [k3] Third, [k3a] the auditor picks some shipments, and compares their dates with the receipts that [k3b] the trucking company signed. [ba] Why go to this trouble? Say that the billing staff [ba0] could change the dates. [b1] Somebody could take a January shipment, and [b1b] give it a December date. [b2] Then the test would find [b2b] nothing wrong. [b3] A clean result from bad data [b3b] proves nothing.

## Step 4: run the match (run)

```screen
# A match on the order number __@ru0=yellow is not enough__
table Order | Sale recorded | Shipped | Match?
- @o1 6120 | December 29 | @o1b December 29 | @o1c Yes
- @o2 6135 | December 30 | @o2b ((@o2b+0.3=black January 3)) | @o2c Yes
text @o3 Both match, but __@o3b=yellow* one sale is early__
--- @fo
# So ask __@fo0 two questions__ about each sale
fork
- @x1 Is there a shipment? | @x1b No > It may not be a real sale
- @x2 Did it ship by December 31, Year 2? | @x2b No > It was recorded too early
- @x3 (end) Nothing to look into
--- @rs
# The software goes through __@rs0 all 32,000__
table Result | Sales | Amount
- @t1 Shipped by December 31 | @t1b 31,888 | @t1c $46,700,000
- @t2 No shipment | @t2b 0 | 0
- @t3 __@t3a=yellow* Shipped January 2 to 5__ | @t3b ((@t3b+0.2 112)) | @t3c ((@t3c+0.2 1,300,000))
- @t4 (total) Recorded in Year 2 | 32,000 | $48,000,000
```

Step 4 is running it, and there's a trap here. A match on the order number [ru0] isn't enough. [o1] Take two orders. The first was recorded on December 29, [o1b] and shipped the same day. [o1c] It matches. [o2] The second was recorded on December 30, [o2b] and shipped on January 3. [o2c] It has a shipment, so it matches, too. [o3] But [o3b] that sale was recorded early. [fo] So the software asks [fo0] two questions about each sale. [x1] Is there a shipment? [x1b] If not, it may not be a real sale. [x2] Did it ship by December 31? [x2b] If not, it was recorded too early. [x3] If both answers are yes, there's nothing to look into. [rs] Then it goes through [rs0] all 32,000. [t1] By December 31, [t1b] 31,888 of them had shipped, [t1c] for $46.7 million. [t2] Sales with no shipment? [t2b] None. [t3] But some [t3a] shipped from January 2 to 5. [t3b] There are 112 of them, [t3c] and they come to $1.3 million. [t4] Grizzly had put them all in Year 2.

## Step 5: what do the results mean? (judge)

```screen
# The five large orders __@ju0 were fine__
timeline -3..9 pad=0
- @z1 year gray -3..4 December, Year 2
- @z2 year gray 4..9 January, Year 3
- @z3 1.5 ^ w=420 __@z3b* December 28 to 30__ ;; The five large orders ship
- @z4 6.5 w=420 __@z4b=yellow* January 2 to 5__ ;; The 112 others ship
--- @fl
# A flagged sale can be __@fl0 one of three things__
cards h=220
- @i1 ![fake-receipt] __@i1b=yellow A misstatement__ ;; The books are wrong
- @i2 ![order-before-year-end] __@i2b Unusual, but fine__ ;; Like the five // large orders
- @i3 ![keyboard] __@i3b A data problem__ ;; A date typed wrong, // for example
--- @ca
# The carrier's receipts __@ca0 settle it__
[left 38]
image delivery-truck 1:1 w=500
[right]
big @n1 All 112 left the dock __@n1b in January__
list plain
- @n2 So this is __@n2b=yellow* a misstatement__: $1,300,000
- @n3 It is __@n3b not projected__ ;; @n4 You project a sample. This was every sale.
--- @to
# Is it __@to0 too large to accept__?
stack max=1300000 Tolerable misstatement
- @l1 gray 500000 ((@l1b=black $500,000))
stack max=1300000 The error
- @l2 green 1300000 ((@l2b $1,300,000))
text @l3 It is over by __@l3b* $800,000__, so the books need to change
--- @je
# The sales move __@je0 to Year 3__
journal December 31, Year 2
- @j1 Dr __@j1b Sales revenue__ | 1,300,000
- @j2 Cr __@j2b Accounts receivable__ | 1,300,000
text @j3 The bikes go __@j3b back into inventory__, // and out of cost of goods sold
--- @de
# December looks like __@de0 any other month__ now
columns h=330 $
- gray Jan | 3.8
- gray Feb | 3.7
- gray Mar | 3.9
- gray Apr | 3.8
- gray May | 4.0
- gray Jun | 3.9
- gray Jul | 3.8
- gray Aug | 3.9
- gray Sep | 4.0
- gray Oct | 3.9
- gray Nov | 3.9
- @a3 green Dec | ((@a3+0.3 4.1))
text @a1 December: __@a1+0.2 $5.4 million__ less __@a2 $1.3 million__
text @a4 Revenue for Year 2 is now __@a4b* $46.7 million__
```

Step 5 is deciding what this means. Remember the five large orders that looked so suspicious? [ju0] They were fine. [z1] [z3] They left the dock [z3b] from December 28 to 30. [z2] [z4] It was 112 other sales, that nobody had noticed, [z4b] that shipped in January. [fl] But a flag from the software isn't an error yet. It can be [fl0] one of three things. [i1] It can be [i1b] a misstatement. [i2] It can be [i2b] unusual, but fine, like those five large orders. [i3] Or it can be [i3b] a data problem, such as a date that was typed wrong. [ca] So the auditor looks into all 112, and [ca0] the trucking company's receipts settle it. [n1] They really did leave [n1b] in January. [n2] So it's [n2b] a misstatement of $1.3 million. [n3] And you [n3b] don't project it. [n4] You project what you find in a sample. Here, you looked at every sale. [to] Is that [to0] too much? [l1] The auditor could accept [l1b] $500,000. [l2] The error is [l2b] $1.3 million. [l3] That's [l3b] $800,000 over, so the books need to change. [je] Grizzly's managers agree, and move the sales [je0] to Year 3. [j1] Debit [j1b] sales revenue for $1.3 million, [j2] and credit [j2b] accounts receivable. [j3] The bikes weren't gone yet, either, so they go [j3b] back into inventory, and their cost comes out of cost of goods sold. [de] Now look at December again. [a1] Take the $5.4 million, [a2] less the $1.3 million, [a3] and you have $4.1 million. That's [de0] about the same as any other month. [a4] And revenue for the year is [a4b] $46.7 million.

## What else does it lead to? (after)

```screen
# The auditor __@af0 is not done yet__
buckets h=210
- @b1 ![boss] Was it __@b1b=yellow on purpose__?
  - @b2 All 112 made Year 2 __@b2b look better__
  - @b2c Did somebody have __@b2d a target to reach__?
- @b3 ![open-gate] Is there __@b3b=yellow a weak control__?
  - @b4 Billing __@b4b did not wait__ for the shipment
  - @b4c The auditor judges __@b4d* how serious that is__
--- @bi
# Will the big customer __@bi0 pay what it owes__?
[left 38]
image receipts 1:1 w=470
[right]
big @b5 The match __@b5b=yellow cannot tell you__
list plain
- @b6 Did it pay __@b6b after year-end__?
- @b7 Is the allowance for credit losses __@b7b* large enough__?
--- @ot
# What about the other __@ot0 31,888 sales__?
[left 38]
image magnifier 1:1 w=480
[right]
big @o1 No flag does not mean __@o1b=yellow no error__
list plain
- @o2 The __@o2b price__ could be wrong
- @o3 The customer could have // __@o3b a right to return__ the bikes
- @o4 Could they hold __@o4b* a material misstatement__?
--- @di
# It only looked __@di0 in one direction__
svg h=430
<picture name="ledger" x="200" y="330" width="260" height="250" />
<picture name="delivery-truck" x="1380" y="330" width="290" height="250" />
<text x="200" y="392" text-anchor="middle">Sales</text>
<text x="1380" y="392" text-anchor="middle" hl="e3">Shipments</text>
<arrow x="400" y="70" width="770" class="green" data-at="e1+0.3" text="Occurrence ;; Sales with no shipment" />
<arrow x="400" y="220" width="770" class="gray" way="back" data-at="e2+0.3" text="Completeness ;; Bikes never billed" />
--- @wp
# The file has to __@wp0 tell the whole story__
doc Workpaper ;; Grizzly Inc., Year 2 revenue
- @g1 Objective | Occurrence and cutoff
- @g2 Data | Where they came from, and __@g2b how you tested them__
- @g3 Technique | Each sale matched, __@g3b by number and by date__
- @g4 Results | 112 sales, $1,300,000, corrected
- @g5 Conclusion | __@g5b* What it all means__ for revenue
```

The books are right now, but the auditor [af0] isn't done. The results lead to more questions. [b1] Was it [b1b] on purpose? [b2] All 112 sales made Year 2 [b2b] look better. [b2c] If somebody had [b2d] a target to reach, that's a fraud risk. [b3] And is there [b3b] a weak control? [b4] The billing staff [b4b] didn't wait for the shipment, and no one caught it. [b4c] So the auditor judges [b4d] how serious that is, and reports it. [bi] Then there's the big customer, the chain of gyms. Will it [bi0] pay what it owes? [b5] Matching shipments [b5b] can't tell you that. [b6] So look at what the chain paid [b6b] after year-end, [b7] and ask if the allowance for credit losses is [b7b] large enough. [ot] What about [ot0] the other 31,888 sales? [o1] They had no flag, but that doesn't mean [o1b] no error. [o2] The [o2b] price could be wrong. [o3] Or the customer could have [o3b] a right to send the bikes back. [o4] So the auditor asks if those sales could still hold [o4b] a material misstatement. [di] And notice that this test only looked [di0] in one direction. [e1] It went from sales to shipments. That tests occurrence, because it finds sales with no shipment. [e2] To test completeness, go the other way. Start with [e3] the shipments, and look for bikes that were never billed. [wp] Last, the auditor writes it up, and the file has to [wp0] tell the whole story. [g1] It has the objective. [g2] It has the data, and [g2b] how they were tested. [g3] It has the technique, [g3b] so somebody else could do it again. It has [g4] the results, [g5] and [g5b] the conclusion.

## The five steps, once more (recap)

```screen
# The whole analytic, __@rc0 step by step__
recap
- @n1 :target: Plan | @n1b Start with __@n1c* a question__
- @n2 :database: Prepare | @n2b Agree the count and the total // __@n2c* with the system__
- @n3 :shield-check: Relevance and reliability | @n3b Check the data __@n3c* before the test__
- @n4 :git-compare: Perform | @n4b Match the order, // then __@n4c* compare the dates__
- @n5 :search-check: Evaluate | @n5b Look into __@n5c* every notable item__
- @n6 :footprints: Follow up | @n6b Fraud, controls, and // __@n6c* what the test can't see__
```

Let's go through it [rc0] once more. [n1] Plan. [n1b] Start with [n1c] a question. [n2] Prepare the data, [n2b] and agree the count and the total [n2c] with the company's system. [n3] Consider relevance and reliability, [n3b] and do it [n3c] before the test. [n4] Perform the analytic. [n4b] Match the order, and then [n4c] compare the dates. [n5] Evaluate. [n5b] Look into [n5c] every notable item. [n6] And follow up. [n6b] Think about fraud, about controls, and about [n6c] what the test can't see.

## Where to go next (outro)

[links] So software can read every sale, but it can't tell you what the results mean. That part is still yours. [next] Next, can an auditor rely on something that AI wrote? We'll test a lease schedule that came out of a machine.
