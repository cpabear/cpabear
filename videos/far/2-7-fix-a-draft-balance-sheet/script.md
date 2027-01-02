---
number: 2.7
title: Find what is wrong // with a draft balance sheet
subtitle: Seven papers, and six lines to correct
bear: aud
voice: Boyd
spoken: shine
strip: Cash | Customers | Supplier | The lot | Own shares | Loan
links: Balance Sheet: the chapter, practice questions, and a simulation
---

## A draft that looks fine (hook)

```screen
# Cub Co. __@ti1 makes lamps__
[left 40]
image lamp-shop 1:1 w=480
[right]
big @owe It owes its bank __@owe2 $150,000__
list plain
- @con The bank's condition, every December 31:
- @two Current assets of at least // __@two2* twice__ its current liabilities
--- @bk
# The new bookkeeper's __@ti2 draft__
[left 40]
image bookkeeper 1:1 w=480
[right]
eq @ca $450,000 | @cl ÷ $170,000 | @rat = ((@r1 2.65))
small Current assets ÷ current liabilities = the current ratio
list plain
- (v@safe) @safe __@safe+0.4 More than 2.0__
- (v@bal) @bal Total assets equal __@bal2 total liabilities and equity__
- (x@six) @six __@six+0.4=yellow Six lines are wrong__
```

Cub Company [ti1] makes lamps, and a lot depends on its balance sheet this year. [owe] It owes its bank [owe2] $150,000. [con] The bank has one condition. Every December 31, Cub's current assets have to be [two] at least [two2] twice its current liabilities. [bk] Now it's December 31, and Cub's [ti2] new bookkeeper has made a draft of the balance sheet. [ca] Current assets are $450,000, [cl] and current liabilities are $170,000. [rat] That's a current ratio of about [r1] 2.65, [safe] so Cub looks safe. [bal] And the draft balances, [bal2] to the dollar. [six] But six of its lines are wrong. [title] In this video, we'll go through [papers] the papers behind the draft, and correct it one line at a time. There's [cash] the cash, [customers supplier] two amounts that were netted, [lot] an empty lot, [own] the company's own shares, and [loan] the loan. And at the end, [finish] we'll see if Cub still passes.

## The draft, and the papers behind it (papers)

```screen
# The draft, __@ti1 December 31__
[left 50]
statement Cub Co. ;; Assets |
- @as Cash | $120,000
- @as Accounts receivable, net | 150,000
- @as Inventories | 180,000
- @as (total) __@as2 Total current assets__ | 450,000
- @as3 Property and equipment, net | 400,000
- @as3 Investment in own shares | 40,000
- (double) @a1 Total assets | ((@a1 $890,000))
[right]
statement Cub Co. ;; Liabilities and equity |
- @li Accounts payable | $130,000
- @li Accrued liabilities | 40,000
- @li (total) __@li3 Total current liabilities__ | 170,000
- @li2 Bank loan | 150,000
- @li2 Stockholders' equity | 570,000
- (double) @a2 Total | ((@a2 $890,000))
[full]
text @pr It balances, but __@pr2=yellow that proves very little__: an amount can still be __@pr3 in the wrong place__
--- @out
# Compare each line with __@ti2 the paper behind it__
cards h=165
- @p1 ![letter] __@p1+0.2 The bank's // letter__
- @p2 ![aging-piles] __@p2+0.2 The aging__
- @p3 ![invoice] __@p3+0.2 A supplier's // statement__
- @p4 ![empty-lot] __@p4+0.2 The file // on a lot__
- @p5 ![shares] __@p5+0.2 A broker's // statement__
- @p6 ![loan] __@p6+0.2 The loan // agreement__
--- @cnt
# The count sheet __@ti3 agrees__
[left 40]
image lamp-crates 4:3 w=560
[right]
doc Count sheet ;; December 31
- @c1 Finished lamps | $130,000
- @c2 Parts | 50,000
- (total) @c3 Total | ((@c3+0.3 $180,000))
text @inv Inventories in the draft: ((@inv+0.4=black $180,000))
list plain
- (v@okk) @okk __@okk+0.3 Leave this line alone__
```

[as] Here's the draft for [ti1] December 31. The assets are on the left. [as2] $450,000 of them are current, [as3] and the rest are long-term. [li] On the right are the liabilities, [li3] with $170,000 current, [li2] and then the loan and the equity. Assets come to [a1] $890,000, [a2] and so does the other side. [pr] So it balances, but [pr2] that doesn't prove much. An amount can sit [pr3] in the wrong place, and the totals will never tell you. [out] That's why you compare each line with [ti2] the paper behind it. We have [p1] a letter from the bank, [p2] an aging, which lists what each customer owes, [p3] a supplier's statement, [p4] the file on an empty lot, [p5] a broker's statement, [p6] and the loan agreement. [cnt] There's a seventh paper, the count sheet. [c1] Somebody counted $130,000 of finished lamps, [c2] and $50,000 of parts. [c3] That's $180,000. [inv] The draft has $180,000, too, so [ti3] they agree. [okk] Leave that line alone. Not everything in a draft is wrong.

## What the bank's letter says (cash)

```screen
strip 1
# Two accounts, and __@ti1 one of them is locked__
[left 38]
image locked-fund 1:1 w=460
[right]
doc Letter from the bank ;; December 31
- @k1 Checking | $70,000
- @k2 (hl@k3) Released only to pay for a paint machine | 50,000
- @k0 (total) Total | ((@k0b=black $120,000))
text @kd Cash in the draft: __@kd2 $120,000__
--- @why
# What can this cash __@ti2 be spent on__?
buckets h=230
- @w1 ![lamp-shop] __@w1+0.3 Anything Cub Co. needs__
  - @w1b $70,000: __@w1c* current__
- @w2 ![paint-machine] __@w2+0.3 A machine, and nothing else__
  - @w2b $50,000: __@w2c* noncurrent__, like the machine
text @mar Paid in March? __@mar2=yellow That changes nothing__
--- @ent
strip done 1 @rat 2.35
# Give it __@ti3 a line of its own__
journal December 31, Year 2
- @e1 Dr __@e1+0.3 Restricted cash__ | 50,000
- @e2 Cr __@e2+0.3 Cash__ | 50,000
eq @f1 __@f1+0.5 $400,000__ | @f2 ÷ $170,000 | @rat = ((@rat+0.6 2.35))
```

[kd] The draft has [kd2] $120,000 of cash. [k0] The bank's letter agrees with [k0b] that total, but it lists two accounts. [k1] There's $70,000 in checking. [k2] The other one holds $50,000, and [ti1] it's locked. [k3] The bank only releases it to pay for a new paint machine. [why] So ask what each dollar [ti2] can be spent on. [w1] The money in checking can pay for anything, [w1b] so it's [w1c] a current asset. [w2] The rest can only buy a machine. That's a noncurrent asset, [w2b] and the cash that's waiting to buy it is [w2c] noncurrent, too. [mar] Cub will pay for the machine in March, just a few months from now, but [mar2] that changes nothing. What counts is what the cash is for. [ent] So it gets [ti3] a line of its own, further down. [e1] Debit restricted cash for $50,000, [e2] and credit cash. [f1] Current assets drop to $400,000. [f2] Current liabilities are still $170,000, [rat] and the ratio is already down to 2.35.

## Two customers who paid twice (customers)

```screen
strip 2
# The total agrees, but __@ti1 look inside it__
[left 38]
image aging-piles 4:3 w=520
[right]
doc The aging ;; December 31
- @t1 Customers who still owe | $168,000
- @t2 (hl@t2b) Two customers who paid twice | (10,000)
- @t3 Allowance for credit losses | (8,000)
- (total) @t4 Accounts receivable, net | ((@t4+0.4=black $150,000))
--- @flip
# To them, Cub Co. is __@ti2 the one who owes__
[left 40]
image paid-twice 1:1 w=480
[right]
big @fl1 They paid $10,000 too much
list plain
- @fl2 Cub Co. owes it back: __@fl3* a liability__
- @fl4 It does not make the others' debts // __@fl5=yellow any smaller__
--- @ent
strip done 2 @rat 2.28
# Show __@ti3 both sides__
journal December 31, Year 2
- @e1 Dr __@e1+0.3 Accounts receivable__ | 10,000
- @e2 Cr __@e2+0.3 Customer credit balances__ | 10,000
eq @f1 $410,000 | @f2 ÷ $180,000 | @rat = ((@rat+0.5 2.28))
```

Next, the aging. Its total [ti1] agrees with the draft, so it's tempting to stop there. But look inside it. [t1] Most customers still owe money, $168,000 in all. [t2] Then there's a minus, for $10,000. [t2b] Two customers paid the same bill twice. [t3] Take off the allowance, $8,000 for customers who may never pay, [t4] and you get the $150,000 in the draft. [flip] But those two customers don't owe anything. [fl1] They've paid too much, [ti2] so Cub owes them. [fl2] That's [fl3] a liability. [fl4] And it doesn't make what the other customers owe [fl5] any smaller. [ent] So [ti3] show both. [e1] Debit accounts receivable for $10,000, [e2] and credit a current liability, customer credit balances. [f1] Current assets go up to $410,000, [f2] and current liabilities go up to $180,000. [rat] The ratio slips to 2.28.

## A supplier that is a customer, too (supplier)

```screen
strip 3
# Kodiak Corp. sells lampshades, and __@ti1 buys lamps__
[left 44]
image two-debts 4:3 w=600
[right]
doc Kodiak Corp.'s statement
- @s1 Lampshades | $55,000
- (total) Cub Co. owes | ((@s2 $55,000))
text @s3 In the draft: __@s4=yellow $35,000__
--- @gap
# Where did __@ti2 $20,000__ go?
stack max=55000 What Cub Co. owes
- @gap gray 35000 $35,000 ;; In the draft
- @s6 (hatch) 20000 __@s6+0.3 $20,000__ ;; Taken off
text @s7 Kodiak Corp. owes that much __@s7+0.6 for lamps__, so the draft __@s8=yellow nets them__
--- @net
# Netting them takes __@ti3 a right of setoff__
list numbers
- @n1 Each one owes the other // __@n1+0.4 an amount that can be determined__
- @n2 Cub Co. has __@n2+0.4 the right__ to set them off
- @n3 It __@n3+0.4 means to__ do that
- @n4 The right __@n4+0.4 holds up in law__
text @no Here, no contract gives Cub Co. that right: __@no2=yellow* show both__
--- @ap
# __@ti4 Apple__ shows both sides
logo apple
stack max=82.3
- @ap1 green 39.9 __@ap1b $39.9 billion__ ;; Owed to Apple by __@ap2 manufacturers that buy parts from it__
stack max=82.3
- @ap3 gray 82.3 __@ap3b $82.3 billion__ ;; What Apple owes __@ap4 its suppliers__
text @ap5 Two amounts, on __@ap5+0.4 two sides of the balance sheet__
small September 26, 2026, from Apple Inc.'s Form 10-K for fiscal 2026
--- @ent
# Put the $20,000 back, __@ti5 on both sides__
journal December 31, Year 2
- @e1 Dr __@e1+0.3 Accounts receivable__ | 20,000
- @e2 Cr __@e2+0.3 Accounts payable__ | 20,000
text @e3 Now accounts payable has __@e3+0.4 all $55,000__ that Kodiak Corp. is owed
--- @both
strip done 3 @r3 2.15
# Both sides grow, and __@ti6 the ratio falls__
table Cub Co. | Current assets | Current liabilities | Current ratio
- @b1 With the cash corrected | $400,000 | $170,000 | 2.35
- @b2 Customers | 410,000 | 180,000 | 2.28
- @r3 (total) Kodiak Corp. | $430,000 | $200,000 | ((@r3+0.6 2.15))
```

The next one is easy to miss. Kodiak sells lampshades to Cub, and it [ti1] buys lamps from Cub, too. [s1] Its statement says that Cub owes it [s2] $55,000. [s3] But the draft has only [s4] $35,000 for Kodiak. [gap] So [ti2] where's the other $20,000? [s6] The bookkeeper took it off. [s7] Kodiak owes Cub that much for lamps, so the draft shows only the difference. [s8] That's called netting. [net] You can only net two amounts when you have [ti3] a right of setoff, and it takes four things. [n1] The two owe each other amounts that can be determined. [n2] Cub has the right to take one off the other, and pay the difference. [n3] It means to do it. [n4] And the right would hold up in law. [no] No contract gives Cub that right, so [no2] show both. [ap] You can see how that looks at [ti4] Apple. [ap1] In 2026, it had [ap1b] $39.9 billion coming from [ap2] manufacturers that buy parts from it. [ap3] And it owed [ap3b] $82.3 billion to [ap4] its suppliers. [ap5] Those are two amounts, on two sides of the balance sheet. [ent] So put Kodiak's $20,000 back [ti5] on both sides. [e1] Debit accounts receivable for $20,000, [e2] and credit accounts payable for the same amount. [e3] Now the payable has all $55,000, so it agrees with Kodiak's statement. [both] Look at what these last two corrections did. [b1] We started with 2.35. [b2] Each one added the same amount to both sides, [r3] and now it's 2.15. When a ratio is above 1, [ti6] that always brings it down.

## An empty lot (lot)

```screen
strip 4
# Not all of this property is __@ti1 being used__
stack max=400000 Property and equipment in the draft: $400,000
- @u1 gray 310000 __@u1+0.4 $310,000__ ;; What Cub Co. works with
- @u2 green 90000 __@u2+0.4 $90,000__ ;; An empty lot
--- @deed
# The file says __@ti2 what the lot is for__
[left 40]
image empty-lot 1:1 w=480
[right]
doc Purchase file ;; An empty lot, $90,000
- @d1 On it now | Nothing
- @d2 (hl@d3) Plan | Sell it when the price goes up
- @d4 Looking for a buyer | Not yet
--- @where
# One piece of land could go to __@ti3 three places__
cards h=250
- @h1 ![lamp-workshop] __@h1+0.3 Cub Co. works there__ ;; Property and equipment
- @h2 ![empty-lot] __@h2+0.3 Waiting for a better price__ ;; @h2b __@h2b+0.2* Investments__
- @h3 ![land-deal] __@h3+0.3 Meets all six tests // for held for sale__ ;; A line of its own
--- @ent
strip done 4 @nor 2.15
# Move it __@ti4 to investments__
journal December 31, Year 2
- @e1 Dr __@e1+0.3 Investment in land__ | 90,000
- @e2 Cr __@e2+0.3 Land__ | 90,000
text @nor Noncurrent before, and noncurrent after: __@nor2 the ratio stays at 2.15__
```

Now for property and equipment. [u1] Cub works with $310,000 of it every day. [u2] The other $90,000 is an empty lot, and [ti1] nobody's using it. [deed] So read the file on it. [d1] There's nothing on the lot, [d2] and [ti2] the plan is right here. [d3] Cub bought it to sell one day, when the price goes up. [d4] It isn't looking for a buyer yet. [where] A piece of land can go to [ti3] three places, depending on what you're doing with it. [h1] If Cub worked there, it would be property and equipment. [h3] If it were up for sale, and met all six tests for held for sale, it would get a line of its own. [h2] But Cub is only waiting for a better price, [h2b] and that makes it an investment. [ent] So [ti4] move it. [e1] Debit an investment in land for $90,000, [e2] and credit land, which is part of property and equipment. [nor] It was noncurrent before, and it's noncurrent now, [nor2] so the ratio stays at 2.15.

## The company's own shares (own)

```screen
strip 5
# A company __@ti1 cannot own itself__
[left 40]
image buy-back 1:1 w=480
[right]
doc Broker's statement ;; December 31
- @b1 (hl@b2) Shares held | Cub Co.
- @b3 Cost | $40,000
list plain
- (x@as) @as __@as+0.3=yellow Not an asset__
- (v@ts) @ts __@ts+0.3* Treasury stock__: a minus in equity
--- @ent
# Off the assets, and __@ti2 a minus in equity__
journal December 31, Year 2
- @e1 Dr __@e1+0.3 Treasury stock__ | 40,000
- @e2 Cr __@e2+0.3 Investment in own shares__ | 40,000
text @e3 No gain or loss: __@e3+0.6=yellow never on a company's own shares__
--- @eff
strip done 5 @same 2.15
# Both totals __@ti3 fall by $40,000__
columns h=380 max=920000 $
- (legend) gray Total assets
- (legend) green Stockholders' equity
- @a1 Before | ((@a1+0.4=black 920000)) | ((@q1=black 570000))
- @a2 After | ((@a2+0.4 880000)) | ((@q2 530000))
text @same __@same+0.3 The ratio stays at 2.15__
```

The next line is an investment of $40,000, and the broker's statement shows what's in it. [b1] The shares are [b2] Cub's own. [b3] It bought them back from its shareholders. [ti1] But a company can't own a piece of itself, [as] so that's not an asset. [ts] It's treasury stock, which is a minus in equity. [ent] So take it off the assets. [e1] Debit treasury stock for $40,000, [ti2] which brings equity down, [e2] and credit the investment. [e3] There's no gain or loss, and there never is one on a company's own shares. [eff] What does that do? [ti3] Two totals go down. [a1] Total assets were $920,000 after our other corrections, [a2] and now they're $880,000. [q1] Equity goes from $570,000 [q2] to $530,000. [same] Nothing here is current, so the ratio stays where it was.

## The loan comes last (loan)

```screen
strip 6
# The loan agreement __@ti1 has a condition__
[left 38]
image loan 1:1 w=460
[right]
doc Loan agreement ;; Balance: $150,000
- @g1 Due every June 30 | $30,000
- @g2 (hl@g3+0.4) Current ratio below 2.0 | The bank may call it all
- @g5 (hl@g5+0.3) Time to fix it | None
text @g4 In the draft: __@g4+0.4=yellow all noncurrent__
--- @first
# First, __@ti2 the next payment__
stack max=150000 The loan
- @i1 green 30000 __@i1+0.3 $30,000__ ;; Due June 30
- @i2 gray 120000 __@i2+0.3 $120,000__ ;; Later
eq @i3 $430,000 | @i4 ÷ $230,000 | @i5 = ((@i5+0.4 1.87))
text @i6 The bank wants 2.0. That promise is __@i6b a covenant__, and Cub Co. __@i6c=yellow broke it__
--- @call
# Now __@ti3 the bank can call__ all of it
[left 40]
image call-loan 1:1 w=480
[right]
list plain
- (x@y1) @y1 The bank __@y1+0.4 waived its right__ // for more than a year?
- (x@y2) @y2 There is __@y2+0.4 time to fix it__, // and Cub Co. probably will?
big @y3 The whole $150,000 is __@y4* current__
--- @ben
# __@ti4 Benihana__ had a waiver, but a short one
logo benihana
[left 38]
image restaurant 1:1 w=460
[right]
big @bn1 $18.5 million of bank debt // was in __@bn1+1 long-term liabilities__
list plain
- @bn2 It __@bn2+0.4=yellow broke a covenant__
- @bn3 The bank's waiver __@bn3+0.4=yellow did not // cover the next year__
- @bn4 It filed again, // with the debt __@bn4+0.4* in current__
small Benihana Inc.'s Form 10-K/A, year ended March 28, 2004
--- @fin
strip done 6 @x3 1.23
# The final ratio is __@ti5 not even close__
columns h=360 max=450000 $
- (legend) gray Current assets
- (legend) green Current liabilities
- @fin The draft | 450000 | 170000
- @x1 Corrected | ((@x1+0.5=black 430000)) | ((@x2 350000))
eq @x3 $430,000 ÷ $350,000 = ((@x3+0.5 1.23))
```

We left the loan for last on purpose, because its answer depends on all the others. [g1] The agreement says that $30,000 is due every June 30. [g2] It says [ti1] that the current ratio has to be at least 2.0. [g3] And if it isn't, the bank may call the whole loan, [g5] with no time to fix it. [g4] The draft has all of it in noncurrent. [first] So [ti2] start with the next payment. [i1] It's due within a year, so $30,000 is current, [i2] and for the moment, the other $120,000 isn't. [i3] Take the $430,000 of current assets, [i4] and divide by $230,000. [i5] That's 1.87. [i6] The bank wants 2.0. A promise like that is called [i6b] a covenant, and Cub has [i6c] broken it. The draft was hiding that. [call] Now [ti3] the bank can ask for everything. [y1] Did it waive that right for more than a year? No, it hasn't waived anything. [y2] Is there time to fix it, and will Cub probably do that? No again. [y3] So the whole loan is [y4] current. [ben] The restaurant company [ti4] Benihana got this wrong in 2004. [bn1] It had $18.5 million of bank debt in long-term liabilities. [bn2] It had broken a covenant, [bn3] and the bank's waiver didn't cover the year ahead. [bn4] So it filed its annual report again, with that debt in current. [fin] Back to Cub. [x1] Current assets are $430,000, [x2] and current liabilities are now $350,000. [x3] The ratio is really 1.23, [ti5] and the bank wanted 2.

## The finished balance sheet (finish)

```screen
strip off
# The finished balance sheet, __@ti1 December 31__
[left 50]
statement Cub Co. ;; Assets |
- @as Cash | $70,000
- @as Accounts receivable, net | 180,000
- @as Inventories | 180,000
- @s1 (total) __@s1+0.2 Total current assets__ | 430,000
- @s2 __@s2+0.2 Restricted cash__ | 50,000
- @s3 __@s3+0.2 Investment in land__ | 90,000
- @s4 __@s4+0.2 Property and equipment, net__ | 310,000
- @s5 (double) Total assets | ((@s5+0.3 $880,000))
[right]
statement Cub Co. ;; Liabilities and equity |
- @li __@l0 Accounts payable__ | $150,000
- @l1 __@l1+0.2 Customer credit balances__ | 10,000
- @l1 Accrued liabilities | 40,000
- @l2 __@l2+0.2 Bank loan__ | 150,000
- @l3 (total) __@l3+0.2 Total current liabilities__ | 350,000
- @l4 Stock and retained earnings | 570,000
- @l5 __@l5+0.2 Treasury stock__ | (40,000)
- @l6 (double) Total | ((@l6 $880,000))
--- @way
# The current ratio, __@ti2 one correction at a time__
chart h=520 x=0..6.6 y=0..3:1 xt="0 Draft, 1 Cash, 2 Customers, 3 Supplier, 4 Lot, 5 Shares, 6 Loan"
- @way (hl@w3) hline gray 2 at=1.1,1.72 ;; What the bank wants: 2.0
- @w1 line green 0,2.65 1,2.35 2,2.28 3,2.15 4,2.15 5,2.15 6,1.23
- @w1 dot green 0,2.65
- @w4 dot green 6,1.23
- @w2! ring 3,2.15 w=40 h=40
- @w2b! note 3,2.52 ;; 2.15
- @w5! ring 4.5,2.15 w=230 h=40
- @w1b! note 0.5,2.66 ;; 2.65
- @w4b! note 6.35,1.23 ;; 1.23
--- @cmp
# Total assets __@ti3 hardly moved__
[left 36]
image banker 1:1 w=460
[right]
table Cub Co. | Draft | Finished
- @m1 Total assets | $890,000 | ((@m2=black $880,000))
- @m3 Working capital | $280,000 | ((@m4 $80,000))
- @m5 Current ratio | 2.65 | ((@m6 1.23))
text @m7 And __@m7+0.8 net income never changed__
```

[as] Here's [ti1] the finished balance sheet. [s1] Current assets are $430,000. [s2] The locked cash, $50,000, [s3] and the lot, $90,000, have lines of their own, [s4] and property and equipment is the $310,000 that Cub really uses. [li] On the other side, [l0] accounts payable has Kodiak's whole bill, [l1] the two customers are there, [l2] and so is the whole loan. [l3] Current liabilities are $350,000. [l4] And in equity, [l5] treasury stock is a minus. [s5] It balances again, [l6] at $880,000. [way] Now look at [ti2] how the ratio got there. [w1] It started at [w1b] 2.65. [w2] The cash and the two netted amounts brought it down to [w2b] 2.15, [w3] and that was still above the 2.0 that the bank wants. [w5] The lot and the shares didn't move it, because neither one is current. [w4] Then came the loan, and it dropped to [w4b] 1.23. [cmp] If you only looked at total assets, [m1] you'd think that [m2] [ti3] nothing much happened. [m3] But working capital, which is current assets minus current liabilities, went from $280,000 [m4] to $80,000. [m5] The ratio went from 2.65 [m6] to 1.23. [m7] And net income never changed at all, so the income statement wouldn't have warned you.

## The whole thing on one screen (recap)

```screen
# Checking a draft, __@ti1 line by line__
recap
- @r1 :landmark: Bank's letter | @r1b Locked cash: __@r1b+0.3* noncurrent__
- @r2 :users: The aging | @r2b Credit balances: __@r2b+0.3* a liability__
- @r3 :truck: Supplier's statement | @r3b Both amounts, __@r3b+0.3* not the net__
- @r4 :trees: File on the lot | @r4b Waiting for a better price: __@r4b+0.3* an investment__
- @r5 :chart-pie: Broker's statement | @r5b Own shares: __@r5b+0.3* a minus in equity__
- @r6 :file-text: Loan agreement | @r6b __@r6b+0.3 Last__, with __@r6c* the corrected ratio__
```

Here it is on one screen. [r1] In the bank's letter, look for cash that's locked away for something noncurrent, [r1b] and take it out of current assets. [r2] In the aging, look for credit balances. [r2b] They're liabilities. [r3] With a supplier, [r3b] show what you owe and what you're owed, not the net. [r4] Read the file on the lot. [r4b] Land that's only waiting for a better price is an investment. [r5] The company's own shares [r5b] are a minus in equity. [r6] And do the loan last, [r6b] because you need [r6c] the corrected ratio to know which side it's on. A draft that balances isn't finished. It's ready to be checked, [ti1] one line at a time.

## Where to go next (outro)

[links] That's how to check a draft balance sheet. [next] In the next video, we'll do the same with a draft income statement, where moving a line can change the profit people look at.
