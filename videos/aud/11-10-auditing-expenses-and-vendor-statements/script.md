---
number: 11.10
title: Auditing expenses // and vendor statements
subtitle: Reconcile what vendors say, and test what was charged to expense
bear: trophy
voice: Gillian
spoken: shine
links: Auditing Payables and Expenses: the chapter, practice questions, and simulations
---

## Every bill touches two places (hook)

```screen
# A bill is __@a0 a cost, and a debt__
[left 38]
image bills 1:1 w=460
[right]
list plain
- @a1 __@a1b* Expense__: what the company // used up this year
- @a2 __@a2b* Account payable__: what it // hasn't paid for yet
--- @b0
# An auditor worries about __@b0b two things__
cards h=250
- @b1 ![mailbox] Is a bill missing? ;; It owes more // __@b1b=yellow* than its books say__
- @b2 ![forklift] Is a cost in the wrong place? ;; One account is // __@b2b=yellow* too high__
```

Every bill that a company gets is [a0] a cost, and, until it's paid, a debt. [a1] The cost is an [a1b] expense: something that the company used up this year. [a2] The debt is an [a2b] account payable: something that it hasn't paid for yet. So auditors test the two together, and they worry about [b0] [b0b] two things. [b1] Is a bill missing? Then the company owes more [b1b] than its books say. [b2] And is a cost in the wrong place, like a new forklift that somebody called a repair? Then one account is [b2b] too high, and another is too low. [title] In this video, we'll first [statements] ask a supplier what it thinks the company owes, [reconcile] and find out which side is right. Then we'll test the expenses. We'll [predict] work some of them out ourselves, [spike] look at a month that stands out, [bills] and read a few bills that say more than their amount. Then [scan] a computer looks for bills that were paid twice, or paid to nobody. And at the end, we'll match [map] each test with its worry.

## What does the supplier say? (statements)

```screen
# Polar Supply Inc. __@c0 sells hardware__
[left 38]
image hardware-shop 1:1 w=480
[right]
list plain
- @c1 It buys from __@c1b 40 suppliers__
- @c2 The exam calls them __@c2b* vendors__
- @c3 We are __@c3b its auditors__
--- @d0
# A list won't show __@d0b=yellow what it left out__
[left 38]
image missing-invoice 1:1 w=480
[right]
list plain
- @d1 Every bill on the list may be __@d1b real__
- @d2 One that isn't there is __@d2b=yellow* still missing__
- @d3 So start __@d3b* outside the company__
--- @e0
# Summit Steel Co. says __@e0b $54,000 more__
[left 50]
doc @e1 Vendor statement ;; Summit Steel Co., year-end
- @e2 Bills not paid yet | __@e2b $152,000__
- @e3 Goods sent back | __@e3b (4,000)__
- (total) @e4 Polar Supply Inc. owes | __@e4b $148,000__
[right]
table |
- @e5 Summit Steel Co. says | $148,000
- @e6 Polar Supply Inc. says | __@e6b 94,000__
- (total) @e7 The difference | ((@e7b $54,000))
--- @f0
# It is good evidence, with __@f0b=yellow one weak spot__
svg h=300
<picture name="warehouse" x="170" y="220" width="220" height="220" data-at="f1" /><text data-at="f1" x="170" y="276" text-anchor="middle">Summit Steel Co.</text>
<arrow x="320" y="100" width="330" class="gray" data-at="f1+0.3" />
<picture name="hardware-shop" x="800" y="220" width="220" height="220" data-at="f2" /><text data-at="f2" x="800" y="276" text-anchor="middle" hl="f3=yellow">Polar Supply Inc.</text>
<arrow x="950" y="100" width="330" class="gray" data-at="f2+0.3" />
<picture name="audit" x="1430" y="220" width="220" height="220" data-at="f2+0.6" /><text data-at="f2+0.6" x="1430" y="276" text-anchor="middle">Us</text>
text @f4 A confirmation comes __@f4b* straight to us__, so it is stronger
```

Polar Supply [c0] sells hardware to builders. [c1] It buys from [c1b] 40 suppliers. [c2] The exam calls them [c2b] vendors, so that's what we'll say, too. [c3] We're [c3b] Polar's auditors. [d0] Polar gives us a list of what it owes. [d1] Now, we could check every bill on that list, and find that all of them are [d1b] real. [d2] But if a bill was left out, [d2b] it's still missing. [d0b] A list can't show you what isn't on it. [d3] So we start [d3b] outside the company. [e0] Many vendors send [e1] a statement every month. Here's the one from Summit Steel. [e2] It has [e2b] $152,000 of bills that aren't paid yet, [e3] less [e3b] $4,000 for goods that Polar sent back. [e4] So it says that Polar owes [e4b] $148,000. [e5] [e6] Polar's own books say [e6b] $94,000. [e7] That's a difference of [e0b] [e7b] $54,000. [f0] This is good evidence, because it comes from somebody else. But it has [f0b] one weak spot. [f1] Summit sends the statement to Polar, [f2] and Polar gives it to us. [f3] So Polar could change it, or not show it to us at all. [f4] If that worries us, we write to the vendor ourselves. That's a confirmation, and the answer comes [f4b] straight to us.

## Which side is right? (reconcile)

```screen
# For each line, ask __@g0* who was right on December 31__
[left 38]
image mailbox 1:1 w=440
[right]
big @g1 A check for $24,000
list plain
- @g2 December 30: Polar Supply Inc. __@g2b mails it__
- @g3 January 3: Summit Steel Co. __@g3b gets it__
- @g4 The debt was paid, // so the books are __@g4b* right__
--- @h0
# Two deliveries were __@h0b on the road__
buckets h=200
- @h1 ![truck] $18,000 of steel brackets
  - @h2 Left on December 29
  - @h3 __@h3b* FOB shipping point__: the buyer // owns them when they leave
  - @h4 Polar Supply Inc. __@h4b=yellow should have // recorded them__
- @i1 ![delivery-truck] $16,000 of bolts
  - @i2 Came on January 4
  - @i3 __@i3b* FOB destination__: the buyer // owns them when they come
  - @i4 The books are __@i4b right__
--- @j0
# And some goods __@j0b went back__
[left 38]
image packages 1:1 w=440
[right]
big @j1 Damaged goods for $4,000
list plain
- @j2 Summit Steel Co. sent __@j2b* a credit memo__: // "you owe us less"
- @j3 Polar Supply Inc. __@j3b=yellow never recorded it__
--- @k0
# Two lines are only timing, and __@k0b=yellow two are mistakes__
table The line | Amount | The books were
- @k1 The check in the mail | $24,000 | __@k1b Right__
- @k2 The bolts | 16,000 | __@k2b Right__
- @k3 The brackets | 18,000 | __@k3b=yellow* Wrong__
- @k4 The goods sent back | (4,000) | __@k4b=yellow* Wrong__
- (total) @k5 The difference | __@k5b $54,000__ |
--- @l0
# Fix __@l0b the company's books__
bridge h=420 $
- @l1 (start) Its books | 94000
- @l2 The brackets | +18000
- @l3 Goods sent back | -4000
- @l4 (total) green What it owes | ((@l4b 108000))
--- @m0
# Now fix __@m0b the vendor's side__
bridge h=420 $
- @m1 (start) The statement | 148000
- @m2 The check | -24000
- @m3 The bolts | -16000
- @m4 (total) green What it owes | ((@m4b 108000))
--- @n0
# Only the mistakes __@n0b need an entry__
journal December 31, Year 1
- @n1 Dr __@n1b Inventory__ | 14,000
- @n2 Cr __@n2b Accounts payable__ | 14,000
text @n3 The brackets, $18,000, // less the goods sent back, $4,000
```

When two sides don't agree, either one can be wrong. So take the difference apart, and for each line, ask [g0] who was right on December 31. [g1] First, a check for $24,000. [g2] Polar [g2b] mailed it on December 30, and took it off its books. [g3] Summit [g3b] got it on January 3. [g4] Polar had paid, so its books are [g4b] right. [h0] Next, two deliveries that were [h0b] on the road at year-end. [h1] [h2] $18,000 of steel brackets left Summit on December 29. [h3] The terms were [h3b] FOB shipping point, so Polar owned them as soon as they left. [h4] Polar [h4b] should have recorded them, and didn't. [i1] And $16,000 of bolts [i2] came on January 4. [i3] Those were [i3b] FOB destination, so they weren't Polar's until they came. [i4] Here, the books are [i4b] right. [j0] Last, some goods [j0b] went back. [j1] In December, Polar returned $4,000 of damaged goods. [j2] Summit sent [j2b] a credit memo, which is a note that says: you owe us less. [j3] But Polar [j3b] never recorded it. [k0] So here's the whole difference, in four lines. [k1] The check [k1b] is only timing. Polar had it right. [k2] So are [k2b] the bolts. [k3] But the brackets [k3b] are [k0b] a mistake, [k4] and so are [k4b] the goods that went back. Those, Polar has to fix. [k5] Together, the four lines explain all of [k5b] the $54,000. [l0] Now [l0b] fix Polar's books. [l1] Start with $94,000, [l2] add the brackets, [l3] and take off the goods sent back. [l4] Polar owes [l4b] $108,000. [m0] Then fix [m0b] the vendor's side, to check. [m1] Start with $148,000, [m2] take off the check, [m3] and the bolts. [m4] That's [m4b] $108,000, too, so nothing else is hiding. [n0] And only the mistakes [n0b] need an entry. [n3] It's $18,000, less $4,000. [n1] Debit [n1b] inventory for $14,000, [n2] and credit [n2b] accounts payable.

## Expenses you can work out yourself (predict)

```screen
# How do you test an expense? __@o0 It depends__
buckets h=200
- @o1 ![calendar] You can __@o1b* work it out__
  - @o2 Rent, insurance, depreciation
- @p1 ![magnifier] You can only __@p1b* compare it__
  - @p2 With other months, last year, // and the budget
--- @q0
# Rent takes __@q0b one line__
[left 38]
image office 1:1 w=460
[right]
eq @q1 $20,000 a month | @q2 × 12 | @q3 = ((@q3+0.3 $240,000))
text @q4 The books say $240,000, // so __@q4b* there is little left to test__
--- @r0
# Insurance for a year, __@r0b paid on October 1__
timeline 0..12 pad=0
- @r1 0 w=280 October 1 ;; Pays $36,000
- @r2 year gray 0..3 Year 1
- @r2 year gray 3..12 Year 2
- @r3 span green 0..3 __@r3b 3 months__
- @r4 span gray 3..12 __@r4b 9 months__
eq @r5 $36,000 | @r6 × 3/12 | @r7 = ((@r7+0.3 $9,000)) expense
--- @s0
# One computation tests __@s0b two accounts__
stack max=36000 The $36,000 of insurance
- @s1 green 9000 $9,000 ;; __@s1b* Expense__
- @s2 gray 27000 $27,000 ;; An asset: __@s2b* prepaid insurance__
text @s3 The books had all $36,000 in expense, // so it was __@s3b=yellow* $27,000 too high__
--- @sa
# It works for __@sa1 what isn't billed yet__, too
[left 38]
image power-plant 1:1 w=460
[right]
big Electricity for December
list plain
- @sb It was __@sb1b used in December__
- @sc The bill comes __@sc1 in January__
- @sd So accrue it: __@sd1* an expense, // and a liability__
text @se Test __@se1* both at once__
```

That's the debt. Now for the expenses. How do you test one? [o0] It depends. [o1] Some you can [o1b] work out yourself, [o2] like rent, insurance, and depreciation. [p1] Others you can only [p1b] compare, [p2] with other months, with last year, or with the budget. [q0] Rent takes [q0b] one line. [q1] The lease says $20,000 a month, [q2] times 12 months, [q3] is $240,000. [q4] Polar's books say the same, so [q4b] there's little left to test. [r0] Insurance is a bit harder. [r1] On [r0b] October 1, Polar paid $36,000 for a whole year. [r2] How much of that is an expense of Year 1? [r3] Only [r3b] three months were used up. [r4] The other [r4b] nine belong to Year 2. [r5] So take $36,000, [r6] times three twelfths, [r7] and the expense is $9,000. [s0] And see what you get for free. [s1] You've tested [s1b] the expense, [s2] and with the same computation [s0b] an asset, the $27,000 of [s2b] prepaid insurance. [s3] Polar had put all $36,000 in expense. So its expense was [s3b] $27,000 too high. [sa] The same idea works for [sa1] what hasn't been billed yet. Take December's electricity. [sb] Polar used it [sb1b] in December, [sc] but the bill only comes [sc1] in January. [sd] So at year-end, Polar should accrue it, which means that it records [sd1] the expense, and a liability for the bill that's coming. [se] And again, we test [se1] both at once.

## One month stands out (spike)

```screen
# Put repairs expense __@t0 month by month__
columns h=430 $
- @t1 Jul | 5,000
- @t2 Aug | 6,000
- @t4 green Sep | 51,000
- @t3 Oct | 6,000
- @t5 Nov | 5,000
text @t6 September is __@t6b=yellow* almost ten times as high__
--- @u0
# Read __@u0b September's bills__
[left 38]
image forklift 1:1 w=480
[right]
doc @u1 Repairs expense ;; Polar Supply Inc., September
- @u2 Fixing the loading door | $5,000
- @u3 __@u3b=yellow* A new forklift__ | ((@u3c $46,000))
text @u4 It will last __@u4b eight years__, // so it is __@u5* an asset__
--- @v0
# The forklift is real. __@v0b=yellow The account is wrong.__
journal December 31, Year 1
- @v1 Dr __@v1b Equipment__ | 46,000
- @v2 Cr __@v2b Repairs expense__ | 46,000
text @v3 The exam calls this __@v3b* classification__: // is it in the right account?
--- @w0
# The mistake can go __@w0b either way__
table Looking for | Where you look
- @w1 An asset that was called an expense | __@w1b* Repairs expense__
- @w2 An expense that was called an asset | __@w2b* New property and equipment__
```

Repairs are different. Nobody can tell you in advance what will break. So we put the expense [t0] month by month. [t1] July is $5,000, [t2] and August is $6,000. [t4] Then comes September, with $51,000. [t3] [t5] And after that, it's back to normal. [t6] So September is [t6b] almost ten times as high as the others. Why? [u0] We read [u0b] September's bills. [u1] There are two. [u2] One is for fixing the door where the trucks load, $5,000. That's a repair. [u3] The other is for [u3b] a new forklift, [u3c] $46,000. [u4] That forklift will last [u4b] eight years. So it isn't an expense of one year. It's [u5] an asset, and it's depreciated over the years that it lasts. [v0] So what was wrong here? The forklift is real, and the amount is right. [v0b] The account is wrong. [v3] The exam calls that [v3b] classification. [v1] The entry debits [v1b] equipment for $46,000, [v2] and credits [v2b] repairs expense. [w0] And this mistake can go [w0b] either way, so know where to look. [w1] For an asset that somebody called an expense, look in [w1b] repairs expense, as we did. [w2] For an expense that somebody called an asset, which makes profit look better, look at [w2b] the new property and equipment.

## Bills worth reading anyway (bills)

```screen
# Some bills tell you more than __@x0 their amount__
cards h=250
- @x1 ![lawyer] The lawyer ;; __@x1b* A lawsuit__ that // nobody mentioned?
- @x2 ![consultant] The consultant ;; A contract? // And __@x2b* any work__?
- @x3 ![plane] An officer's trip ;; Who __@x3b* approved it__? // Was it for work?
```

Some bills are worth reading even when they're small, because they tell you more than [x0] their amount. [x1] Take the lawyers' bills. They may show [x1b] a lawsuit that nobody mentioned, and then we write to that lawyer. [x2] Take a consultant whose bill just says "services". Is there a contract, and [x2b] did anybody do any work? [x3] And take the trips of the company's officers. Who [x3b] approved them, and were they for work?

## Paid twice, or paid to nobody (scan)

```screen
# A computer can read __@y0* every payment__ of the year
buckets h=200
- @y1 ![two-books] Was a bill paid twice?
  - @y2 Look for the same vendor, amount, // and __@y2b* invoice number__
- @y3 ![same-buyer-two-names] Is a vendor made up?
  - @y4 Compare __@y4b* the vendors__ // with __@y4c* the employees__
--- @z0
# A bill for $20,000 was __@z0b=yellow paid twice__
[left 38]
image check 1:1 w=440
[right]
list plain
- @z1 The vendor now __@z1b owes it back__
- @z2 That is __@z2b* an asset__, // and not less debt to the others
- @z3 Why wasn't the bill __@z3b=yellow* marked as paid__?
--- @ab
# Pine Ridge Consulting __@ab1=yellow has a clerk's bank account__
[left 57]
doc @ac Vendor file ;; Polar Supply Inc.
- @ad Pine Ridge Consulting | $3,500 a month
- @ae Its bank account | __@ae1=yellow* A clerk's__
[right]
eq @af $3,500 | @ag × 12 | @ah = ((@ah+0.3 $42,000))
text @ai The clerk __@ai1 pays the bills__
text @aq Tell management __@aq1* above that clerk__
--- @aj
# The first search would __@aj1=yellow never find it__
table | Paid twice? | Made-up vendor?
- @ak Pine Ridge Consulting | @ak1 __@ak2=yellow Finds nothing__ | @al __@al1* Finds it__
- @am Why? | @am1 Every bill has // __@am2 a new number__ | @an One bank account, // __@an1 two names__
```

Last, we let a computer read [y0] every payment of the year. It looks for two things. [y1] Was a bill paid twice? [y2] For that, look for the same vendor, the same amount, and the same [y2b] invoice number. [y3] And is there a vendor that somebody made up? [y4] For that, compare [y4b] the vendors with [y4c] the employees, and look for the same address, or the same bank account. [z0] At Polar, the first search finds a bill for $20,000 that was [z0b] paid twice. [z1] So that vendor [z1b] owes the money back. [z2] That's [z2b] an asset. Don't just take it off what Polar owes to other vendors. [z3] And ask why the bill wasn't [z3b] marked as paid the first time. [ab] The second search finds [ac] [ad] Pine Ridge Consulting, which sends a bill for $3,500 every month. [ae] Its bank account [ab1] belongs to [ae1] a clerk, [ai] and that clerk [ai1] pays Polar's bills. [af] $3,500, [ag] times 12, [ah] is $42,000 in a year. [aq] This looks like fraud, so we tell management, [aq1] above that clerk. [aj] Why do we need both searches? [ak] Because the first one would [aj1] never find Pine Ridge. [ak1] [ak2] [am] [am1] Each of its bills has [am2] a new number, so nothing was paid twice. [al] It takes [al1] the second one, [an] which finds one bank account [an1] with two names.

## Which test for which worry? (map)

```screen
# Pick the test __@ba0 that fits the worry__
table The worry | The test | The exam's word
- @ba Is a bill missing? | __@ba1 Ask the vendor__ | __@ba2* Completeness__
- @bb Is this expense real? | __@bb1 Read its bill__ | __@bb2* Occurrence__
- @bc Is the amount right? | __@bc1 Work it out__ | __@bc2* Accuracy__
- @bd Is it in the right account? | __@bd1 Look at repairs__ | __@bd2* Classification__
```

Before we finish, put the tests in order, because the exam likes to ask which one [ba0] fits the worry. [ba] Is a bill missing? [ba1] Ask the vendor. That's [ba2] completeness. [bb] Is this expense real? [bb1] Read its bill, and see that somebody approved it. That's [bb2] occurrence. [bc] Is the amount right? [bc1] Work it out again. That's [bc2] accuracy. [bd] And is it in the right account? [bd1] Look at repairs, and read the big ones. That's [bd2] classification.

## All of it on one screen (recap)

```screen
# How to audit payables and expenses
recap
- @r1 :file-text: Vendor statements | They show __@rz1* what the books left out__
- @r2 :scale: The difference | Who was right __@rz2* on December 31__?
- @r3 :calculator: Steady costs | __@rz3* Work them out__, with the prepaid
- @r4 :chart-column: A month that stands out | Read __@rz4* the bills behind it__
- @r5 :gavel: Lawyers' bills | They may show __@rz5* a lawsuit__
- @r6 :scan-search: Every payment | Same invoice twice, __@rz6* or a clerk's bank account__
```

Here's all of it on one screen. [r1] A vendor's statement can show [rz1] what the books left out. [r2] Take the difference line by line, and ask who was right [rz2] on December 31. [r3] Costs that are always the same, [rz3] work them out yourself, together with the prepaid asset. [r4] When one month stands out, read [rz4] the bills behind it. [r5] Lawyers' bills may show [rz5] a lawsuit. [r6] And let a computer look for the same invoice twice, or [rz6] a vendor with a clerk's bank account.

## Where to go next (outro)

[links] So whenever you see a bill, ask two things: is it here, and is it in the right place? [next] In the next video, we'll audit equity: who may issue shares, who counts them, and who gets a dividend.
