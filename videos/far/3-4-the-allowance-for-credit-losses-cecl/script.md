---
number: 3.4
title: The allowance for // credit losses (CECL)
subtitle: From the aging schedule to the entry
bear: watering-can
voice: Wren
spoken: shine
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## Money that will never come in (hook)

```screen
# Some customers __@h1 will never pay__
[left 38]
image invoice 1:1 w=480
[right]
big @h2 The allowance for credit losses
list plain
- @h3 What the company __@h3b does not expect to get__
- @h4 Subtracted from its receivables
- @h5 So you see __@h5b* what should come in__
--- @jp
# JPMorgan Chase added __@j5b $8.3 billion__
logo jpmorgan-chase
bridge h=310 $
- @j1 (start) January 1, // 2020 | 14.3
- @j2 CECL, the // new rule | ((@j2b +4.3))
- @j3 Written // off, net | -1.5
- @j5 Provision, // an expense | +8.3
- @j6 (total) March 31, // 2020 | 25.4
text @j2a CECL means __@j2a+0.2 current expected credit losses__. // Starting it changed __@j2c retained earnings__, not expense.
small In billions, rounded, from JPMorgan Chase's Form 10-Q for the first quarter of 2020
--- @j7
# The expense looked __@j7b ahead__
logo jpmorgan-chase
[left 46]
image telescope 3:2 w=640
[right]
list plain
- @j8 Most of it was for losses // the bank __@j8b* expected__
- @j9 It had written off __@j9b only $1.5 billion__
```

When a company sells on credit, some of its customers [h1] will never pay. [h2] The allowance for credit losses is the company's estimate of [h3] the money that it [h3b] doesn't expect to get. [h4] It's subtracted from the receivables, [h5] so the balance sheet shows only [h5b] what should really come in. [jp] Look at JPMorgan Chase, in the first three months of 2020. The allowance for its loans started at [j1] $14.3 billion. [j2] A new rule added $4.3 billion on the first day. That's CECL, for [j2a] current expected credit losses, the rule in this video. That [j2b] $4.3 billion wasn't an expense. Starting the rule changed [j2c] retained earnings instead. [j3] The bank wrote off only $1.5 billion of loans. [j5] But it recorded [j5b] $8.3 billion of expense, [j6] and the allowance ended at $25.4 billion. [j7] Why so much? It was looking [j7b] ahead. The pandemic had just started, and the bank's forecast had the economy shrinking fast. [j8] So most of that expense was for losses that it [j8b] expected. [j9] It had only written off [j9b] $1.5 billion so far. [title] In this video, we'll see [early] why the loss comes first, [aging apart] how to estimate it, and [off] what happens when a customer fails. Then we'll find [exp debit back] the expense, and look at customers who [disc] pay early, or [other] pay too much.

## Why the loss comes first (early)

```screen
# Bear Co. sells skis __@a1 on credit__
[left 38]
image ski-shop 1:1 w=500
[right]
big @a2 One shop buys __@a2b $3,000 of skis__
list plain
- @a3 It will __@a3b pay later__
- @a4 Bear Co. __@a4b records the sale now__
--- @s1
# The shop fails __@s1b the next year__
timeline 0..24
- @s2 6 w=360 June ;; Bear Co. records // the $3,000 sale
- @s3 22 w=360 November ;; The shop closes, // and never paid
- @s2 year gray 0..12 Year 1
- @s2 year gray 12..24 Year 2
text @s4 When should Bear Co. __@s5* record the loss__?
--- @dw
# Waiting puts the loss __@dw1=yellow in the wrong year__
table | Year 1 | Year 2
- @dw2 Direct write-off | The sale | @dw3 __@dw3+0.2=yellow The loss__
- @al Allowance | The sale, and __@al2 the expected loss__ | @al3 Nothing new
text @dw4 If the amounts are material, direct write-off __@dw5=yellow* is not allowed__
--- @ce
# CECL starts __@ce1 on the first day__
cards h=230
- @ce2 ![dusty-files] __@ce2+0.4 Past losses__ ;; Where the estimate starts
- @ce3 ![calendar] __@ce3+0.4 Today's conditions__ ;; Better, or worse?
- @ce4 ![signpost] __@ce4+0.4 A forecast__ ;; If you can support it
text @ce5 CECL counts the losses expected __@ce6* over the whole life__
```

Bear Company makes skis, and it sells them to shops [a1] on credit. [a2] In Year 1, one shop buys [a2b] $3,000 of skis. [a3] It'll [a3b] pay later, [a4] but Bear [a4b] records the sale now. [s1] Then, [s1b] the next year, there's a problem. [s2] The sale was in June of Year 1. [s3] In November of Year 2, the shop goes out of business, and it never paid. [s4] So when should Bear [s5] record the loss? [dw] It could wait for the shop to fail. That's called [dw2] the direct write-off method. But then the sale is in one year, and [dw3] the loss is in the next. That's [dw1] the wrong year. And until the shop fails, the balance sheet says Bear will get all of the money. [dw4] So if the amounts are material, [dw5] you can't use it. [al] The allowance puts [al2] the expected loss in the same year as the sale, [al3] and the failure adds nothing new. [ce] That's what CECL asks for, and it starts [ce1] on the first day. Nothing has to go wrong first. [ce2] Bear starts with what it lost in the past. [ce3] It adjusts that for conditions today, [ce4] and for what it can reasonably forecast. [ce5] And it counts the losses that it expects [ce6] over the whole life of the receivable.

## The aging schedule (aging)

```screen
# The later a payment is, __@g1 the less likely it is__
[left 38]
image aging-piles 1:1 w=520
[right]
big @g2 Bear Co. does not know // __@g3 which shop__ will fail
list plain
- @g4 It does know __@g5 how late each one is__
- @g6 So it sorts what it is owed: // __@g7* an aging schedule__
--- @t0
# Bear Co. expects to lose __@t5b $8,000__
table tight December 31, Year 2 | Owed | Loss rate | Expected loss
- @t1 Not due yet | $150,000 | 1% | @t1b $1,500
- @t2 1 to 30 days late | 30,000 | ((@t2+0.9 5%)) | 1,500
- @t3 31 to 90 days late | 15,000 | ((@t3+0.4 20%)) | 3,000
- @t4 Over 90 days late | 5,000 | ((@t4+0.7 40%)) | 2,000
- @t5 (total) Total | $200,000 | | $8,000
--- @nb
# The $8,000 is a balance, __@nb2=yellow not the expense__
[left 38]
image jar-pour 1:1 w=480
[right]
big @nb0 Expected losses: $8,000
list plain
- @nb1 It is what the allowance // __@nb1b* has to be at year-end__
- @nb3 The expense __@nb4 comes later__
--- @pct
# One rate __@pct0 works the same way__
[left 38]
image receipts 1:1 w=480
[right]
big @pct2 $200,000 × 4% = __@pct3 $8,000__
text @pct4 That is __@pct5* a balance, too__
```

Now, how do you estimate the loss? [g2] Bear can't tell [g3] which shop will fail. [g4] But it knows [g5] how late each one is, and the later a payment is, [g1] the less likely it is to come. [g6] So it sorts the money that it's owed by how late it is. That's called [g7] an aging schedule. [t0] Here's the one for the end of Year 2. [t1] Shops owe Bear $150,000 that isn't due yet. It expects to lose 1% of that, [t1b] or $1,500. [t2] Once a payment's late, the rate goes up to 5%, [t3] then 20%, [t4] and over 90 days, it's 40%. [t5] In all, the shops owe $200,000, and Bear expects to lose [t5b] $8,000 of it. [nb] Now, here's the part that people miss. [nb0] That $8,000 is [nb1] what the allowance [nb1b] has to be at year-end. It's a balance, and it's [nb2] not the expense. [nb3] We'll get to the expense [nb4] in a minute. [pct] Some questions skip the schedule, and give you a single rate. It [pct0] works the same way. [pct2] 4% of $200,000 is [pct3] $8,000, [pct4] and that's [pct5] a balance too.

## One shop apart, and one shortcut (apart)

```screen
# A bankrupt shop __@p1 stands alone__
[left 38]
image one-apart 1:1 w=500
[right]
big @p2 It owes $10,000, and it is bankrupt
list plain
- @p0 The other shops: __@p0b* a pool__, one estimate
- @p3 __@p4 Take it out__ of the pool
- @p5 Estimate its loss __@p6* by itself__
- @p7 Leave it in, and you // __@p8=yellow count it twice__
--- @x1
# A company may __@x2 skip the forecast__
[left 38]
image weigh-dates 1:1 w=500
[right]
big @x1b A practical expedient
list plain
- @x3 Current receivables and contract // assets from __@x3b sales to customers__
- @x8 __@x8+0.2=yellow Not for loans__
- @x4 Today's conditions are // __@x5* assumed to last__
- @x6 __@x7=yellow Still adjust__ past losses for them
--- @v0
# A company that is not public __@v1 can do one thing more__
[left 38]
image mailbox 1:1 w=460
[right]
big @v2 Which shops paid __@v3 after year-end__?
list plain
- @v4 Those balances __@v5* need no allowance__
- @v6 The looking stops when // __@v7 the statements are ready__
```

Two things can change the estimate. First, say that one of those shops owes Bear [p2] $10,000, and it's filed for bankruptcy. [p0] The other shops are all alike, so Bear can estimate them together, as a group called [p0b] a pool. But this one isn't like the others anymore, so it [p1] stands alone. [p3] [p4] Take it out of the pool, [p5] and estimate its loss [p6] by itself. [p7] If you do that, and also leave it in, [p8] you've counted it twice. [x1] Second, there's a shortcut, called [x1b] a practical expedient. A company may [x2] skip the forecast. [x3] It's only for current accounts receivable and contract assets that come from [x3b] sales to customers, [x8] and not for loans. [x4] The company just assumes that the conditions on December 31 [x5] will last. [x6] But it [x7] still has to adjust its past losses to match those conditions. [v0] And a company that uses the shortcut, and isn't public, [v1] can do one thing more. [v2] It can look at which customers paid [v3] after year-end. [v4] If the money's already in, those balances [v5] need no allowance. [v6] It can keep looking until [v7] the statements are ready to go out.

## When a shop fails (off)

```screen
# In November, the shop __@o1 closes for good__
[left 38]
image ski-shop-closed 1:1 w=500
[right]
big @o2 It still owes __@o2b $3,000__
text @o3 So Bear Co. __@o4 writes it off__
--- @w0
# A write-off has __@w3=yellow* no expense__ in it
journal November 12, Year 2
- @w1 Dr __@w1+0.2 Allowance for credit losses__ | 3,000
- @w2 Cr __@w2+0.2 Accounts receivable__ | 3,000
text @w4 Bear Co. already recorded one, when it __@w5 built the allowance__
--- @n0
# Net receivables __@n5* do not move__
table | Before | After
- @n1 Accounts receivable | $180,000 | @n3 ((@n3+0.5 $177,000))
- @n2 Allowance | (6,000) | @n4 ((@n4+0.4 (3,000)))
- @n2b (total) Net | $174,000 | @n6 $174,000
--- @rc
# Sometimes a customer __@rc1 pays after all__
[left 38]
image pays-after-all 1:1 w=500
[right]
big @rc2 __@rc2b $500__ comes back
list plain
- @rc3 First, __@rc4 undo the write-off__
- @rc5 Then, __@rc6 record the cash__
--- @q1
# A recovery is __@q5=yellow* not a gain__
journal The $500 that came back
- @q1 Dr __@q1+0.2 Accounts receivable__ | 500
- @q2 Cr __@q2+0.2 Allowance for credit losses__ | 500
- @q3 Dr __@q3+0.2 Cash__ | 500
- @q4 Cr __@q4+0.2 Accounts receivable__ | 500
```

Now it's November of Year 2, and that shop [o1] closes for good. [o2] It still owes Bear [o2b] $3,000. [o3] So Bear [o4] writes it off. [w0] [w1] Debit the allowance for $3,000. That's what it was for. [w2] And credit accounts receivable, because that money isn't coming. There's [w3] no expense here. [w4] Bear already recorded one, back when it [w5] built the allowance. [n0] And look at the balance sheet. [n1] Before the write-off, the shops owed $180,000. [n2] The allowance was $6,000, [n2b] so the net was $174,000. [n3] The write-off takes $3,000 off the receivables, [n4] and $3,000 off the allowance. [n6] So the net [n5] doesn't move at all. [rc] And sometimes, a customer [rc1] pays after all. [rc2] Say that [rc2b] $500 comes in from a shop that Bear wrote off long ago. [rc3] First, you [rc4] undo the write-off. [rc5] Then you [rc6] record the cash. [q1] So put the $500 back in receivables, [q2] and back in the allowance. [q3] Then debit cash, [q4] and take the receivable off again. It's [q5] not a gain. All it does is raise the allowance.

## The expense is what is missing (exp)

```screen
# The allowance needs __@e5b $7,000 more__
[left 58]
tacct Allowance for credit losses
- @e1 right At the start | 6,000
- @e2 left Written off | 5,500
- @e3 right Came back | 500
- @e5 right Expense | ((@e5+0.6 7,000))
- @e4 right (total) At the end | 8,000
[right]
list plain
- @e3b So far: __@e3c $1,000__
- @e4b Needed: __@e4c $8,000__
--- @en
# The entry __@en3 fills the gap__
journal December 31, Year 2
- @en1 Dr __@en1+0.2 Credit loss expense__ | 7,000
- @en2 Cr __@en2+0.2 Allowance for credit losses__ | 7,000
text @en4 The allowance ends the year at __@en4+0.6 $8,000__
--- @bs
# The balance sheet shows __@bs1 what should come in__
statement Bear Co. ;; From its statements, Year 2
- (label) Balance sheet, December 31
- @b1 > __@b1+0.2 Accounts receivable__ | $200,000
- @b2 > __@b2+0.2 Less: allowance for credit losses__ | (8,000)
- @b3 (total) > Accounts receivable, net | ((@b3+0.4 $192,000))
- (label) Income statement
- @b4 > __@b4+0.2 Credit loss expense__ | $7,000
text @b5 Not __@b6 the $8,000 needed__, and not __@b7 the $5,500 written off__
```

So where does the expense come from? Follow the allowance through Year 2. [e1] It starts at $6,000. [e2] Write-offs take out $5,500, [e3] and the money that came back adds $500. [e3b] That leaves [e3c] $1,000. [e4] But the aging schedule says that [e4b] it has to end at [e4c] $8,000. [e5] So Bear needs [e5b] $7,000 more, and that's the expense for the year. [en] So on December 31, Bear records it. [en1] Debit credit loss expense for $7,000, [en2] and credit the allowance. That [en3] fills the gap, [en4] and the allowance ends the year at $8,000. [bs] Now look at the statements. [b1] The shops owe $200,000. [b2] The allowance takes off $8,000. [b3] The net is $192,000, and that's [bs1] what should really come in. [b4] And the income statement has $7,000 of expense. [b5] That isn't [b6] the $8,000 from the schedule, and it isn't [b7] the $5,500 that Bear wrote off.

## When the balance is on the wrong side (debit)

```screen
# What if Bear Co. writes off __@dd1 $2,000 more__?
[left 58]
tacct Allowance for credit losses
- @dd2 right At the start | 6,000
- @dd3 left Written off | __@dd3+0.6 7,500__
- @dd4 right Came back | 500
- @d3 left (total) So far | ((@d3+0.6=black 1,000))
[right]
image empty-bucket 1:1 w=400
text @d2 More written off // than was there
--- @cmp
# With a debit balance, __@d5 the expense grows__
svg h=440
<g><line x1="300" y1="60" x2="300" y2="270" style="stroke:var(--line);stroke-width:3" /><line x1="300" y1="336" x2="300" y2="430" style="stroke:var(--line);stroke-width:3" /><text x="300" y="36" text-anchor="middle" style="fill:var(--quiet)">Zero</text></g>
<g><line x1="1420" y1="60" x2="1420" y2="430" style="stroke:var(--line);stroke-width:3" /><text x="1420" y="36" text-anchor="middle" style="fill:var(--quiet)">Needed: $8,000</text></g>
<text x="440" y="122" data-at="d1">From a $1,000 credit</text>
<g data-at="d1"><bar x="440" y="146" width="974" class="gray" height="70" /></g>
<text x="1400" y="122" text-anchor="end" font-weight="500" data-at="d1" hl="d1b">Expense: $7,000</text>
<text x="160" y="312" data-at="d4">From a $1,000 debit</text>
<g data-at="d4"><bar x="160" y="336" width="1254" class="green" height="70" /></g>
<text x="1400" y="312" text-anchor="end" font-weight="500" data-at="d4" hl="d4b">Expense: $9,000</text>
--- @er
# A common mistake: __@er1=yellow booking the $8,000__
table | Done right | The mistake
- @er2 In the allowance already | $1,000 | $1,000
- @er3 Expense | 7,000 | ((@er3+0.5=black 8,000))
- @er4 (total) Allowance at year-end | $8,000 | ((@er4+0.5 $9,000))
text @er5 Net income and net receivables are __@er6* $1,000 too low__
```

Now, what if Bear had written off [dd1] $2,000 more? [dd2] The allowance starts at $6,000. [dd3] The write-offs are $7,500, [dd4] and $500 comes back. [d2] So Bear wrote off more than the allowance had. [d3] Now the account is $1,000 below zero. That's a debit balance. [cmp] Put the two side by side. For an allowance, a credit balance is the normal one. [d1] From a $1,000 credit, it takes [d1b] $7,000 to reach $8,000. [d4] From a $1,000 debit, it takes $1,000 to get back to zero, and then $8,000 more. [d4b] That's $9,000. With a debit balance, [d5] the expense grows, so check which side it's on. [er] Now go back to the first case, for a common mistake: [er1] booking the $8,000 itself. [er2] There was already $1,000 in the account. [er3] Add $8,000 of expense, [er4] and the allowance ends at $9,000. [er5] So net income is [er6] $1,000 too low, and so are net receivables.

## Working backward (back)

```screen
# A question can __@k1 leave out the write-offs__
[left 38]
image magnifier 1:1 w=480
[right]
table The allowance in Year 3 | Amount
- @k2 At the start | $8,000
- @k3 Expense | 6,500
- @k4 Came back | 300
- @k5 Written off | __@k5b=yellow ?__
- @k6 (total) At the end | $9,000
--- @ka
# Only write-offs __@kc bring it down__
bridge h=360 $
- @kb (start) Start of // Year 3 | 8000
- @kb3a Expense | +6500
- @kb4a Came // back | +300
- @kd! Written // off | -5800
- @kb2 (total) End of // Year 3 | 9000
eq @kb5 $8,000 + $6,500 + $300 = ((@kb5+0.3=black $14,800))
eq @kb3 $14,800 - $9,000 = ((@kd+0.6 $5,800))
```

A question can also turn this around. It gives you the expense, and [k1] leaves out the write-offs. Say that it's Year 3. [k2] The allowance starts at $8,000. [k3] The expense is $6,500, [k4] and $300 comes back from old write-offs. [k6] At the end of the year, the allowance is $9,000. [k5] So how much did Bear [k5b] write off? [ka] Start with everything that went in. [kb] $8,000, [kb3a] plus $6,500, [kb4a] plus $300, is [kb5] $14,800. [kb2] But only $9,000 is left, [kb3] and only write-offs [kc] bring it down. [kd] So Bear wrote off $5,800.

## Customers who pay early (disc)

```screen
# Bear Co. offers __@ti1 a discount for paying early__
[left 38]
image early-discount-saved 1:1 w=500
[right]
big @d1 $10,000 of skis, __@d1b 2/10, n/30__
list plain
- @d2 2% off __@d2b within 10 days__
- @d3 The full price __@d3b within 30__
- @d4 10,000 × 2% = __@d4+1* $200__
--- @gn
# The $200 can be recorded __@ti2 in two ways__
table | Gross method | Net method
- @g1 At the sale | ((@g2 $10,000)) | ((@g3 $9,800))
- @g4 Paid in time | @g5 __@g5+0.2 Sales discounts__ of $200 | @g6 Nothing more
- @g7 Paid late | @g8 Nothing more | @g9 __@g9+0.2 Extra revenue__ of $200
text @g10 Sales discounts __@g11* lower revenue__. They are not a credit loss.
```

Not every dollar that doesn't come in is a credit loss. Sometimes, Bear gives [ti1] a discount for paying early. [d1] It sells $10,000 of skis, and the invoice says [d1b] {2/10, n/30|two ten, net thirty}. [d2] That means 2% off if the shop pays [d2b] within 10 days, [d3] and the full price [d3b] within 30. [d4] 2% of $10,000 is $200. [gn] You can record that in [ti2] two ways. [g1] Under the gross method, the sale goes in at [g2] the full $10,000. Under the net method, it's [g3] $9,800, without the discount. [g4] Say the shop pays in time. The gross method then [g5] records a $200 sales discount, [g6] and the net method has nothing more to do. [g7] Say it pays late. [g8] Now the gross method has nothing more, [g9] and the net method records $200 of extra revenue. [g10] Sales discounts [g11] lower revenue, and they never touch the allowance.

## Customers who paid too much (other)

```screen
# Sometimes Bear Co. __@m1 owes the customer__
[left 38]
image paid-too-much 1:1 w=500
[right]
big @m2 Some shops __@m2b paid too much__
list plain
- @m3 Shops owe Bear Co. $200,000
- @m4 Bear Co. owes others __@m4b $12,000__
- @m5 The books show one total: __@m5b=yellow $188,000__
--- @y0
# Accounts receivable is __@y0b only for customers__
table What it is | Where it goes
- @y1 $200,000 that shops owe | __@y1b Accounts receivable__
- @y2 $12,000 that Bear Co. owes shops | __@y2b* A current liability__
- @y3 A loan to an officer | @y4 __@y4+0.2 Apart from the customers__
- @y5 A tax refund on its way | @y6 __@y6+0.2 Apart from the customers__
```

Here's one last thing to look for. Sometimes Bear [m1] owes the customer. [m2] A few shops [m2b] paid too much, or paid ahead. [m3] So shops owe Bear $200,000, [m4] but Bear owes other shops [m4b] $12,000. [m5] The ledger just shows the total, [m5b] $188,000. [y0] Don't put that on the balance sheet. [y1] The $200,000 goes in [y1b] accounts receivable. [y2] The $12,000 is [y2b] a current liability. And accounts receivable is [y0b] only for customers. [y3] So a loan to an officer goes on its own line, [y4] apart from them. [y5] And a tax refund that's on its way [y6] stays apart from them, too.

## The whole thing on one screen (recap)

```screen
# From the estimate to the entry
recap
- @r1 :calendar: Expected losses | @r1b From the first day, __@z1* for the whole life__
- @r2 :list-ordered: The aging schedule | @r2b __@z2* The balance__ that you need
- @r3 :scissors: A write-off | @r3b __@z3* No expense__, and the same net
- @r4 :undo-2: A recovery | @r4b Back in the allowance, __@z4* no gain__
- @r5 :calculator: The expense | @r5b __@z5* Whatever is missing__
- @r6 :users: A customer you owe | @r6b __@z6* A liability__
```

Here's the whole thing. [r1] Record the losses you expect [r1b] from the first day, and [z1] for the whole life of the receivable. [r2] The aging schedule [r2b] gives you [z2] the balance that the allowance needs. [r3] A write-off [r3b] has [z3] no expense in it, and the net stays the same. [r4] A recovery [r4b] goes back in the allowance, and there's [z4] no gain. [r5] The expense [r5b] is [z5] whatever's missing at the end of the year. [r6] And if you owe the customer, [r6b] it's [z6] a liability.

## Where to go next (outro)

[links] So the next time you read that a company's credit losses jumped, ask what it lost, and what it only expects to lose. [next] In the next video, a customer signs a note, and the company takes it to a bank before it's due.
