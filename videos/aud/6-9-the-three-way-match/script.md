---
number: 6.9
title: Buying and paying: // the three-way match
subtitle: An honest-looking bill that's $1,000 too high
bear: high-five
voice: Gillian
spoken: shine
links: Auditing Payables and Expenses: the chapter, practice questions, and simulations
---

## Before a company pays (hook)

```screen
# The __@ti1* three-way match__
cards h=250
- @ord ![contract] The order ;; __@ord+0.4 What we agreed to__
- @rec ![packages] The receiving report ;; __@rec+0.6 What came__
- @inv ![invoice] The bill ;; __@inv+0.3 What they want__
big @agr All three have to __@agr+0.5* agree__
text @onl Then it pays only for __@onl+0.9 what it ordered and got__
--- @am
# Prosecutors said that __@ti2=yellow something else__ came
logo amazon
[left 38]
image toothbrushes 1:1 w=480
[right]
big @am0 In 2020, prosecutors in New York // charged __@am0+2.4 four people__
table @amx One example, they said
- @am1 Promised | __@am1+0.2 Disinfectant spray__
- @am2 Sent | __@am2+0.2=yellow 7,000 toothbrushes__
- @am3 Billed | __@am3+0.5 $94.03__ each
- @am4 Amazon paid | __@am5 $658,210__
small @am0 The Register, August 20, 2020, on the indictment
```

The [ti1] three-way match is what a company does before it pays a bill. [ord] It takes the order, [rec] the receiving report, [inv] and the bill, [agr] and all three have to agree. [onl] Then it pays only for what it ordered and got, at the price it agreed to. [am] Here's what that's meant to catch. [am0] In 2020, prosecutors in New York charged four people who sold goods to Amazon. [amx] In one example, they said, the sellers had promised [am1] disinfectant spray, [ti2] and sent something else: [am2] 7,000 toothbrushes. [am3] The bill, they said, was for $94.03 each, [am4] and Amazon paid [am5] $658,210. [title] In this video, we'll see [people] who does what when a bakery buys flour. We'll put [three] the three papers side by side, [pay] work out what to pay, [try] and decide on three more bills. Then we'll look at what the match can't see: [twice] a bill that was already paid, [vendor] and a wrong bank account. [auto] And we'll see what an auditor asks about the match, [which] and what it leaves out.

## Five jobs for one bag of flour (people)

```screen
# We buy __@ti1 a lot of flour__
[left 38]
image baking 1:1 w=500
[right]
big @moon Moon Bear Bakery
list plain
- @fl Our supplier is // __@fl+0.6 Prairie Mills__
- @fv Between the flour and the money, // there are __@fv+0.6* five jobs__
--- @five
# Who __@ti2 writes which paper__?
svg h=400
<trail y="190" stops="p1 130, p2 460, p3 790, p4 1120, p5 1450" />
<g data-at="p1"><picture name="baking" x="130" y="160" width="220" height="190" /><text x="130" y="256" text-anchor="middle">The kitchen</text><text x="130" y="306" text-anchor="middle" class="ax" hl="p1b">Requisition</text></g>
<g data-at="p2"><picture name="contract" x="460" y="160" width="200" height="170" /><text x="460" y="256" text-anchor="middle">Purchasing</text><text x="460" y="306" text-anchor="middle" class="ax" hl="p2b">Purchase order</text></g>
<g data-at="p3"><picture name="flour-count" x="790" y="160" width="220" height="190" /><text x="790" y="256" text-anchor="middle">Receiving</text><text x="790" y="306" text-anchor="middle" class="ax" hl="p3b">Receiving report</text></g>
<g data-at="p4"><picture name="invoice" x="1120" y="160" width="200" height="170" /><text x="1120" y="256" text-anchor="middle">Payables</text><text x="1120" y="306" text-anchor="middle" class="ax" hl="p4b">Voucher</text></g>
<g data-at="p5"><picture name="check" x="1450" y="160" width="200" height="170" /><text x="1450" y="256" text-anchor="middle">The treasurer</text><text x="1450" y="306" text-anchor="middle" class="ax" hl="p5b">Payment</text></g>
--- @why
# What can __@ti3* one person not do__ alone?
[left 38]
image flour-count 1:1 w=500
[right]
list
- (x@n1) @n1 __@n1+0.4=yellow Order__ the flour, and say that it came
- (x@n2) @n2 __@n2+0.4=yellow Count__ it, and pay for it
- (x@n3) @n3 __@n3+0.4=yellow Approve__ the bill, and sign the payment
text @num And the orders are __@num+0.5* numbered__, so a missing one shows
```

Say that we work at [moon] Moon Bear Bakery. We buy [ti1] a lot of flour, [fl] from a company called Prairie Mills. [fv] Between the flour and the money, there are five jobs. [five] So who [ti2] writes which paper? [p1] The kitchen needs flour, so it writes [p1b] a requisition, and a manager approves it. [p2] Purchasing picks the supplier, and sends [p2b] a purchase order. [p3] Receiving counts the bags, and writes [p3b] a receiving report. [p4] The supplier's bill goes to accounts payable, and that's where the match happens. If it all agrees, they write [p4b] a voucher, which asks for the payment. [p5] And the treasurer signs [p5b] the payment. [why] It looks like a lot of people for some flour. But think about what [ti3] one person can't do alone. [n1] The buyer can't say that the flour came. [n2] The person who counts it can't pay for it. [n3] And whoever approves the bill doesn't sign the payment. [num] The orders are numbered, too, so if one is missing, somebody can see the gap.

## Three papers on one desk (three)

```screen
# Would you __@ti1 pay this bill__?
[left 54]
doc Invoice 9031 ;; Prairie Mills, to Moon Bear Bakery
- @b1 Flour | __@b1+0.6 300 bags__
- @b2 Price | __@b2+0.3 $22 a bag__
- (total) @b3 Please pay | ((@b3+0.5=black $6,600))
[right]
list ticks
- @ok1 A __@ok1+0.3 real supplier__
- @ok2 The __@ok2+0.3 math__ is right
--- @papers
# Put __@ti2 the three papers__ side by side
svg h=560 w=1680
<g data-at="d1" data-fx="fade"><rect x="0" y="0" width="500" height="520" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="78" font-weight="500" style="font-size:1.2em">Purchase order</text><text x="40" y="134" style="fill:var(--quiet)">What we agreed to</text><path class="gr" d="M40 172H460" /></g>
<g data-at="m1"><text x="40" y="258" style="font-size:1.25em">Flour</text></g>
<g data-at="m2"><text x="40" y="354" style="font-size:1.25em">300 bags</text></g>
<g data-at="m3"><text x="40" y="450" style="font-size:1.25em">$20 a bag</text></g>
<g data-at="d2" data-fx="fade"><rect x="590" y="0" width="500" height="520" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="630" y="78" font-weight="500" style="font-size:1.2em">Receiving report</text><text x="630" y="134" style="fill:var(--quiet)">What came</text><path class="gr" d="M630 172H1050" /></g>
<g data-at="m1"><text x="630" y="258" style="font-size:1.25em">Flour</text></g>
<g data-at="m2"><text x="630" y="354" hl="bags=yellow*" style="font-size:1.25em">280 bags</text></g>
<g data-at="m3"><text x="630" y="450" style="font-size:1.25em;fill:var(--quiet)">No price here</text></g>
<g data-at="d3" data-fx="fade"><rect x="1180" y="0" width="500" height="520" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1220" y="78" font-weight="500" style="font-size:1.2em">Invoice</text><text x="1220" y="134" style="fill:var(--quiet)">What they want</text><path class="gr" d="M1220 172H1640" /></g>
<g data-at="m1"><text x="1220" y="258" style="font-size:1.25em">Flour</text></g>
<g data-at="m2"><text x="1220" y="354" style="font-size:1.25em">300 bags</text></g>
<g data-at="m3"><text x="1220" y="450" hl="price=yellow*" style="font-size:1.25em">$22 a bag</text></g>
--- @both
# It takes __@ti3* all three__
cards h=260
- @nr ![packages] No receiving report? ;; You miss __@nr+1.4=yellow the 20 bags__
- @no ![contract] No order? ;; You miss __@no+1.1=yellow the $2__
```

Now a bill comes in from Prairie Mills. [b1] It's for 300 bags of flour, [b2] at $22 a bag. [b3] That's $6,600. [ok1] They're a real supplier, [ok2] and the math is right. So would you [ti1] pay it? [papers] You can't tell yet. Put [ti2] the three papers side by side. [d1] The purchase order says what we agreed to. [d2] The receiving report says what came. [d3] And the invoice says what they want. Now go across, one line at a time. [m1] Flour, flour, and flour. [m2] The order and the invoice both say 300 bags. But receiving [bags] counted 280. [m3] Now the price. The order says $20, [price] and the invoice says $22. So two of the three lines don't agree. [both] And see how it takes [ti3] all three? [nr] Without the receiving report, you'd miss the 20 bags. [no] Without the order, you'd miss the $2.

## So what do we owe? (pay)

```screen
# We owe __@ti1* $1,000 less__ than the bill says
bridge h=440 $
- @a1 (start) Invoice | 6600
- @a2 20 bags at $22 | -440
- @a3 $2 on 280 bags | -560
- @a4 (total) green What we owe | 5600
--- @short
# There's __@ti2 a shorter way__
cards h=250 join=×
- @s1 ![flour-count] What came ;; 280 bags
- @s1b ![contract] The price on the order ;; $20 a bag
big @s2 We owe __@s3* $5,600__
--- @hold
# But __@ti3=yellow don't just fix it__ and pay
[left 38]
image phonecall 1:1 w=480
[right]
list numbers
- @h1 Payables __@h1+0.3 holds__ the bill
- @h2 Somebody __@h2+0.3 calls__ Prairie Mills
- @h3 They __@h3+0.4 settle the difference__
- @h4 Only __@h4+0.3* then__ do we pay
```

So what do we owe? [a1] The bill says $6,600. [a2] Take off the 20 bags that never came, at $22. That's $440. [a3] Then take off the extra $2 on the 280 bags that did come. That's $560. [a4] We owe $5,600, which is [ti1] $1,000 less. [short] There's [ti2] a shorter way. [s1] Pay for what came, [s1b] at the price on the order. [s2] 280 bags at $20 is [s3] $5,600. [hold] But [ti3] nobody just fixes the number and pays it. [h1] Accounts payable holds the bill. [h2] Somebody calls Prairie Mills, [h3] and they settle the difference, usually with a new bill or a credit. [h4] Only then does the money go out.

## Pay it, or hold it? (try)

```screen
# The sugar: __@ti1 pay it, or hold it__?
[left 38]
image sugar 1:1 w=460
[right]
table | Bags | Price
- @g1 Ordered | __@g1+0.4 40__ | $30
- @g2 Received | __@g2+0.3 40__ | -
- @g3 Billed | __@g3+0.4 40__ | $30
text @g4 All three agree: __@g4+0.8* pay $1,200__
--- @two
# What about __@ti2 these two__?
[left 48]
image butter 1:1 w=360
list
- (v@u1) @u1 25 cases __@u1+0.2 came, and were billed__
- (x@u3) @u3 __@u3+0.3=yellow No order__
text @u4 __@u4+0.2* Hold it__
[right]
image vanilla 1:1 w=360
list
- (v@v1) @v1 6 boxes were __@v1+0.6 ordered, and billed__
- (x@v3) @v3 __@v3+0.3=yellow Nothing came__ yet
text @v4 __@v4+0.2* Hold it__
```

Here are three more bills. The first one is for sugar. Do you [ti1] pay it, or hold it? [g1] We ordered 40 bags at $30, [g2] we got 40, [g3] and the bill is for 40 at $30. [g4] All three agree, so you pay $1,200. [two] Now look at [ti2] these two. The butter [u1] came, 25 cases of it, and the bill is for 25. [u3] But nobody can find an order. [u4] So you hold it. It's here, but did anybody agree to buy it, and at that price? [v1] Six boxes of vanilla were ordered, and we got the bill. [v3] But receiving has nothing. [v4] So you hold that one until it comes.

## The same bill, a month later (twice)

```screen
# A second copy of __@ti1 the sugar bill__
svg h=430 w=1680
<rect x="0" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="40" y="78" font-weight="500" style="font-size:1.2em">Purchase order</text><path class="gr" d="M40 114H460" /><text x="40" y="196" style="font-size:1.15em">Sugar, 40 at $30</text>
<rect x="590" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="630" y="78" font-weight="500" style="font-size:1.2em">Receiving report</text><path class="gr" d="M630 114H1050" /><text x="630" y="196" style="font-size:1.15em">Sugar, 40</text>
<rect x="1180" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1220" y="78" font-weight="500" style="font-size:1.2em">Invoice</text><path class="gr" d="M1220 114H1640" /><text x="1220" y="196" style="font-size:1.15em">Sugar, 40 at $30</text>
list
- (v@agree) @agree All three __@still still agree__
- (x@asks) @asks The match doesn't ask if it's __@paid=yellow already paid__
--- @stx
# So __@ti4* cancel the documents__ when you pay
svg h=430 w=1680
<rect x="0" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="40" y="78" font-weight="500" style="font-size:1.2em">Purchase order</text><path class="gr" d="M40 114H460" /><text x="40" y="196" style="font-size:1.15em">Sugar, 40 at $30</text>
<g data-at="stamp+0.0" data-fx="pop" data-hide="1"><text x="250" y="326" text-anchor="middle" font-weight="500" transform="rotate(-7 250 306)" style="fill:var(--green);font-size:76px">Paid</text></g>
<rect x="590" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="630" y="78" font-weight="500" style="font-size:1.2em">Receiving report</text><path class="gr" d="M630 114H1050" /><text x="630" y="196" style="font-size:1.15em">Sugar, 40</text>
<g data-at="stamp+0.3" data-fx="pop" data-hide="1"><text x="840" y="326" text-anchor="middle" font-weight="500" transform="rotate(-7 840 306)" style="fill:var(--green);font-size:76px">Paid</text></g>
<rect x="1180" y="0" width="500" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1220" y="78" font-weight="500" style="font-size:1.2em">Invoice</text><path class="gr" d="M1220 114H1640" /><text x="1220" y="196" style="font-size:1.15em">Sugar, 40 at $30</text>
<g data-at="stamp+0.6" data-fx="pop" data-hide="1"><text x="1430" y="326" text-anchor="middle" font-weight="500" transform="rotate(-7 1430 306)" style="fill:var(--green);font-size:76px">Paid</text></g>
text @cancel A second copy then has __@can2 nothing left to match__
--- @db
# And if we __@ti2=yellow paid it twice__?
[left 38]
image check 1:1 w=460
[right]
big @db1 Now the supplier owes us $1,200
list plain
- @db2 A __@db2+0.4 debit balance__ in accounts payable
- @db3 We show it as __@db3+0.4* a receivable__
- @db4 We don't __@db4+0.3=yellow net it__ against // what we owe other suppliers
text @db5 And it says that __@db5+1.0=yellow a control failed__
--- @scan
# The auditor can __@ti3 look for more__
table tight Paid | Supplier | Invoice | Amount
- __@dup+0.7=yellow* May 6__ | Sweet River Sugar | 2207 | $1,200
- May 9 | Prairie Mills | 8816 | 4,000
- __@dup2=yellow* June 10__ | Sweet River Sugar | 2207 | 1,200
- June 12 | Cold Creek Dairy | 5140 | 2,250
text @sc The same __@sc+0.4* supplier__, __@sc2* invoice number__, and __@sc3* amount__
```

A month later, [ti1] a second copy of the sugar bill comes in the mail. So you get out the order, and the receiving report, [agree] and all three [still] still agree. Of course they do. They agreed the first time. [asks] The match asks if a bill is right. It doesn't ask if you've [paid] already paid it. [stx] So what stops this one? When the treasurer signs a payment, [stamp] the papers get stamped as paid. That's called [ti4] canceling the documents. [cancel] A second copy then has [can2] nothing left to match. [db] And if we [ti2] did pay it twice? [db1] Then the supplier owes us $1,200. [db2] That's a debit balance in accounts payable. [db3] We show it as a receivable, [db4] and we don't net it against what we owe other suppliers. [db5] To an auditor, it also says that a control failed. [scan] So the auditor [ti3] looks for more, in every payment of the year: [sc] the same supplier, [sc2] the same invoice number, [sc3] and the same amount. [dup] Here's one, paid on May 6, and again on [dup2] June 10.

## Where does the money go? (vendor)

```screen
# The match doesn't check __@ti1=yellow the bank account__
logo google | facebook
[left 38]
image servers 1:1 w=470
[right]
big @go1 They bought from a hardware maker
list plain
- @go2 A man set up __@go2+0.8=yellow a company // with the same name__
- @go3 His side sent __@go3b=yellow fake bills__, 2013 to 2015
- @go4 They paid him __@go5 more than $100 million__
- @go6 Both said they got back __@go6+1.2 all or most of it__
small @go1 NPR, March 25, 2019
--- @real
# What was __@ti4=yellow false__?
logo google | facebook
cards h=240
- @re1 ![factory] The supplier ;; __@re1+0.4 Real__
- @re2 ![handshake] The business between them ;; __@re2+0.6 Real__
- @re3 ![bank] Where the money went ;; __@re3+0.9=yellow* Not to the supplier__
text @re4 So __@re4+1 a match can agree__, and __@re5=yellow* the money can still go wrong__
--- @vf
# So __@ti2 the vendor master file__ needs a control
doc A change to the vendor master file ;; Moon Bear Bakery
- @c0 The supplier | Prairie Mills
- @c1 New bank account | Asked for __@c1+0.5=yellow by e-mail__
- @c2 Checked | By phone, at __@c2+1.1* a number we already had__
- @c3 Approved | By somebody who __@c3+0.5* doesn't pay the bills__
--- @cmp
# And __@ti3 the auditor compares two lists__
[left 48]
table tight Vendors | Bank account
- Prairie Mills | ...4471
- Cold Creek Dairy | ...9032
- Oak Street Supply | @e2 __@e2+0.2=yellow* ...6158__
[right]
table tight Employees | Bank account
- Purchasing | ...2290
- Accounts payable | @e2 __@e2+0.5=yellow* ...6158__
- Receiving | ...7714
[full]
text @e3 The same address or account can be __@e3+0.8 a sign of a fake supplier__
```

Here's something else that the match doesn't check: [ti1] the bank account that the money goes to. Google and Facebook were both victims of that. [go1] They bought from a hardware maker in Taiwan. [go2] A man in Lithuania set up a company with the same name, [go3] and from 2013 to 2015, his side sent them [go3b] fake bills. [go4] They paid [go5] more than $100 million. He pleaded guilty, and [go6] both companies said that they got back all or most of it. [real] So what was [ti4] false? [re1] The supplier was real, [re2] and so was the business between them. [re3] What was false was where the money went. [re4] So the order, the goods, and the bill can all agree, [re5] and the money can still go to the wrong place. [vf] That's why [ti2] the vendor master file, the list of who gets paid, needs its own control. [c0] Say that Prairie Mills [c1] asks us, by e-mail, to use a new bank account. [c2] We call to check, at a number that we already had. [c3] And somebody who doesn't pay the bills approves the change. [cmp] The auditor has a test for this, too: [ti3] compare two lists, the suppliers and the employees. Do any two share a bank account, or an address? [e2] Here, a supplier and somebody in accounts payable have the same one. [e3] That can be a sign of a supplier that doesn't exist.

## When a computer does the match (auto)

```screen
# How close is __@ti1 close enough__?
svg h=430 w=1680
<path d="M150 220H1600" stroke="var(--text)" stroke-width="3" />
<g data-at="ord20"><text x="126" y="236" style="font-size:1.2em" text-anchor="end">$20</text></g>
<g data-at="t10" data-fx="sweep"><bar x="150" y="118" width="1150" class="gray" lines="60" /></g>
<g data-at="t2" data-fx="sweep"><bar x="150" y="246" width="230" class="green" lines="14" /></g>
<g data-at="t10"><text x="150" y="86" style="font-size:1.2em" hl="t10b=yellow">Within 10%: up to $22</text></g>
<g data-at="t2"><text x="150" y="378" style="font-size:1.2em" hl="t2b*">Within 2%: up to $20.40</text></g>
<g data-at="bill"><circle cx="1300" cy="220" r="13" fill="var(--text)" /><text x="1300" y="292" style="font-size:1.2em" text-anchor="middle">This bill: $22</text></g>
--- @as
# An auditor asks __@ti2 three questions__
[left 38]
image typing 1:1 w=480
[right]
list numbers
- @q1 What is __@q1+0.3 the setting__?
- @q2 Who can __@q2+0.3 change it__?
- @q3 Who can __@q3+0.4 release a blocked bill__?
--- @ov
# One clerk can __@ti3=yellow get around it__
table At Moon Bear Bakery | A better way
- @o1 A clerk releases a blocked bill // by typing in __@o1+1.3=yellow a reason__ | @o3 __@o3+0.3* A supervisor__ releases it
- @o2 __@o2+0.1=yellow Nobody__ reviews the releases | @o4 __@o4+0.2* Somebody else__ reviews // a list of them
--- @once
# When is __@ti4 one test__ enough?
[left 38]
image servers 1:1 w=460
[right]
big @on1 A computer does it the same way every time
list ticks
- @on2 General IT controls __@on2+0.8* work__, so // nobody just changes the program
- @on3 Nobody can __@on3+0.5* get around it__
text @on4 Then __@on4+0.4 one test__ may be enough
```

At many companies, a computer does the match, and it blocks a bill that doesn't agree. But how close is [ti1] close enough? [ord20] The order says $20, [bill] and the bill says $22. [t10] If the setting allows 10%, [t10b] $22 goes right through. [t2] At 2%, anything over [t2b] $20.40 gets blocked. [as] So an auditor asks [ti2] three questions. [q1] What's the setting? [q2] Who can change it? [q3] And who can release a bill that was blocked? [ov] That last one matters. Say that at Moon Bear Bakery, [o1] a clerk can release a blocked bill [ti3] just by typing in a reason, [o2] and nobody reviews it. Then the control isn't designed well, however good the computer is. [o3] A supervisor should release it, [o4] and somebody else should look over the list. [once] And how many times do you test it? [on1] A computer does the match the same way every time. [on2] So if the general IT controls work, [on3] and nobody can get around the match, [on4] [ti4] one test may be enough.

## What the match leaves out (which)

```screen
# Would __@ti0 a budget__ have caught it?
stack max=25000 Flour, in May
- @bu1 gray 24000 $24,000 ;; What we planned
stack max=25000
- @bu2 gray 24000 $25,000 ;; What we spent
- @bu3 dark 1000 $1,000 ;; Over
text @bu4 Would anybody ask about __@bu4+0.9=yellow 4%__?
--- @mt
# Which one would __@ti1 the auditor test__?
[left 38]
image audit 1:1 w=480
[right]
big @mt0 The three-way match
list ticks
- @mt1 It looks at __@mt1+0.5 every bill__
- @mt2 And at __@mt2+0.3 every line__
- @mt3 It goes __@mt3+0.6 right at the risk__
text @red Two controls for one risk? // You usually test only __@key* the key control__
--- @non
# What about __@ti2=yellow a bill that never comes__?
[left 38]
image eli 1:1 w=480
[right]
list
- (v@nb1) @nb1 The flour is __@nb1+0.2 here__, // so we owe for it
- (x@nb2) @nb2 No bill, so __@nb2+0.5=yellow nothing starts the match__
text @nb4 So somebody goes through // receiving reports with __@nb4+1.4* no bill__
--- @as2
# What could __@ti3 go wrong__, and which assertion?
table What could go wrong | Assertion
- @w1 We pay for goods that never came: 20 bags | __@w1+2.6* Occurrence__
- @w2 We pay the wrong price: $2 too much | __@w2+2.0* Accuracy__
- @w3 The goods came, and nobody recorded them | __@w3+2.0* Completeness__
text @w4 In accounts payable, __@w4b completeness__ is the main risk
```

We have another control, too: [ti0] a budget. Every month, a manager compares it with what we spent. Say that we'd paid that bill in full. [bu1] We planned to spend $24,000 on flour, [bu2] and we spent $25,000. [bu3] That's $1,000 over. [bu4] Would anybody ask about 4%? Maybe we just baked more bread. [mt] So which one would [ti1] the auditor test? [mt0] The match. [mt1] It looks at every bill, [mt2] and at every line. [mt3] So it goes right at the risk. [red] And when two controls cover the same risk, the auditor usually tests only the better one, [key] the key control. [non] But what about [ti2] a bill that never comes? [nb1] The flour is here, so we owe for it. [nb2] But with no bill, nothing starts the match. [nb4] So somebody has to go through the receiving reports that have no bill yet. [as2] On the exam, ask what could [ti3] go wrong, and which assertion that is. [w1] Paying for goods that never came, like those 20 bags, is occurrence. [w2] Paying the wrong price, like that extra $2, is accuracy. [w3] And goods that came, but that nobody recorded, are completeness. [w4] In accounts payable, [w4b] that's the main risk.

## Recap (recap)

```screen
# Before you __@ti1 pay a bill__
recap
- @r1 :files: The three-way match | Order, receiving report, and bill __@r1b* agree__
- @r2 :hand: Something disagrees | __@r2b* Hold it__, and settle it first
- @r3 :stamp: The same bill twice | __@r3b* Cancel__ the papers when you pay
- @r4 :landmark: The bank account | __@r4b* Somebody else__ approves the change
- @r5 :settings: A computer's match | The setting, and who can __@r5b* get around it__
- @r6 :circle-question-mark: The main risk | What nobody recorded: __@r6b* completeness__
```

Let's put it together. Before you [ti1] pay a bill, [r1] the order, the receiving report, and the bill have to [r1b] agree. [r2] If they don't, [r2b] hold it, and settle the difference first. [r3] To stop a bill from being paid twice, [r3b] cancel the papers when you pay. [r4] When a supplier's bank account changes, [r4b] somebody who doesn't pay the bills approves it. [r5] If a computer does the match, look at the setting, and at who can [r5b] get around it. [r6] And the main risk is the bill that nobody recorded. That's [r6b] completeness.

## Send-off (outro)

[links] That bill came from a real supplier, the math was right, and it was still $1,000 too high. [next] Next time, the money comes in instead of going out, and we'll follow a customer's check from the mail to the bank.
