---
number: 10.1
title: Lapping and kiting: // money that is in two places
subtitle: Two ways to hide what really happened to the cash
bear: piggy
voice: Gillian
spoken: shine
links: Auditing Cash and Investments: the chapter, practice questions, and simulations
---

## Two ways to hide it (hook)

```screen
# What really happened __@ti1 to the cash__?
cards h=290
- @lap ![next-hole] __@lap2 Lapping__ ;; The next payment ;; hides one that is missing
- @kit ![check-kite] __@kit2 Kiting__ ;; One check ;; counts at two banks
--- @key
# This kite went through __@ti2 three banks__
logo keybank
svg h=500
<picture name="bank" x="230" y="300" width="260" height="230" data-at="key" />
<picture name="bank" x="790" y="300" width="260" height="230" data-at="key" />
<picture name="bank" x="1350" y="300" width="260" height="230" data-at="key" />
<text x="230" y="350" text-anchor="middle" data-at="key">One bank</text>
<text x="790" y="350" text-anchor="middle" font-weight="500" data-at="key" hl="b4=yellow">KeyBank</text>
<text x="1350" y="350" text-anchor="middle" data-at="key">A third bank</text>
<pointer from="390 190" to="640 190" class="dark" data-at="b1" bend="-0.18" />
<text x="515" y="132" text-anchor="middle" data-at="b1" data-fx="fade" hl="b1+0.4">Checks</text>
<pointer from="940 190" to="1200 190" class="dark" data-at="b2" bend="-0.18" />
<text x="1070" y="132" text-anchor="middle" data-at="b2" data-fx="fade" hl="b2+0.4">Wires</text>
<pointer from="1340 384" to="240 384" class="dark" data-at="b3" bend="-0.05" />
<text x="790" y="494" text-anchor="middle" data-at="b3" data-fx="fade" hl="b3+0.4">More checks</text>
--- @jul
# And one day, __@ti3 the checks came back__
logo keybank
[left 38]
image banker 1:1 w=480
[right]
table The kite |
- @j1 It began in | 2014
- @j2 The checks came back unpaid in | July 2019
- @j3 KeyBank said that it was out about | __@j3b=yellow $122 million__
- @j4 The payroll company's owner got | __@j4b 8 years__
big @q "...essentially gave himself // __@q1=line a $150 million loan__"
small @key WVPE, November 3, 2023; KeyCorp, Form 8-K, July 16, 2019
```

This is about [ti1] what really happened to a company's cash, and two ways that people hide it. [lap] One is [lap2] lapping, where the next customer's payment hides one that's missing. [kit] The other is [kit2] kiting, where one check counts at two banks. [key] And kiting can get very big. A payroll company in Indiana had accounts at several banks, so watch [ti2] three of them. [b1] It wrote checks on one bank, and put them in KeyBank. [b2] It sent wires from KeyBank to a third bank. [b3] And checks from the third bank covered the first one. So each new check hid the last one. [b4] KeyBank did nothing wrong. It lost the money. [jul] [j1] It began in 2014. [j2] And in July 2019, [ti3] the checks came back unpaid. [j3] KeyBank said that it was out [j3b] about $122 million, [j4] and the company's owner got [j4b] eight years in prison. [q] The U.S. attorney said that the owner "essentially gave himself [q1] a $150 million loan". [title] In this video, we'll follow [hole] a missing payment from one customer to the next. We'll see [find] how an auditor finds it, and [stop] how a company can stop it. Then we'll draw [float] one check, day by day, [kite] and see how it counts twice, and [sched] which dates give it away. And at the end, we'll open a drawer, with [held] checks that never left.

## The hole that keeps moving (hole)

```screen
# At Bear Co., a payment __@ti1=yellow goes missing__
[left 38]
image lamp-shop 1:1 w=490
[right]
big @l1 Bear Co. makes __@l1b desk lamps__
list plain
- @l2 One clerk __@l2b opens the mail__
- @l3 The same clerk __@l3b keeps // the customers' accounts__
- @l4 Maple Cafe pays $1,000, // and the clerk __@l4b=yellow* keeps it__
--- @moved
# Taking it was easy, but __@ti2 now it shows__
[left 38]
image pocket 1:1 w=490
[right]
table Maple Cafe's account at Bear Co. |
- @m1 It bought lamps for | $1,000
- @m2 It paid | __@m2b nothing__
- (total) @m3 It still owes | __@m3b=yellow $1,000__
text @m4 So it gets another bill, // and __@m4b* it calls to complain__
--- @days
# So the next payment __@ti3 covers the last one__
svg h=570
<text x="420" y="24" class="ax">December</text>
<text x="420" y="76" text-anchor="middle" class="ax">1</text><path d="M420 94V560" stroke="var(--line)" stroke-width="3" />
<text x="602" y="76" text-anchor="middle" class="ax" hl="d2">8</text><path d="M602 94V560" stroke="var(--line)" stroke-width="3" />
<text x="784" y="76" text-anchor="middle" class="ax" hl="d4">15</text><path d="M784 94V560" stroke="var(--line)" stroke-width="3" />
<text x="1200" y="76" text-anchor="middle" class="ax">31</text><path d="M1200 94V560" stroke="var(--line)" stroke-width="3" />
<text x="0" y="148" font-weight="500" data-at="d1">Maple Cafe</text><text x="0" y="196" class="ax" data-at="d1">Paid $1,000</text><bar x="420" y="116" width="182" class="hatch" data-at="d1+0.3" />
<text x="1228" y="168" data-at="d2b+0.2" data-fx="fade">Otter Books covers it</text>
<text x="0" y="304" font-weight="500" data-at="d3">Otter Books</text><text x="0" y="352" class="ax" data-at="d3">Paid $1,200</text><bar x="602" y="272" width="182" class="hatch" data-at="d3+0.3" />
<text x="1228" y="324" data-at="d4b+0.2" data-fx="fade">Birch Hotel covers it</text>
<text x="0" y="460" font-weight="500" data-at="d5">Birch Hotel</text><text x="0" y="508" class="ax" data-at="d5">Paid $1,500</text><bar x="784" y="428" width="416" class="hatch" data-at="d5+0.3" />
<text x="1228" y="480" data-at="d5+0.9" data-fx="fade" hl="d5b=yellow">Still open</text>
--- @lapd
# This is __@ti4 lapping__
[left 38]
image next-hole 1:1 w=490
[right]
big @d6 The hole never gets smaller. // __@d6b* Only the name changes__
text @d7 And it needs __@d7b=yellow a new payment // every time__
```

[l1] Bear Co. makes [l1b] desk lamps, and sells them to cafes, shops, and hotels. [l2] One clerk there [l2b] opens the mail. [l3] And the same clerk [l3b] keeps the customers' accounts. [l4] On December 1, Maple Cafe pays $1,000, [ti1] and the clerk [l4b] keeps it. [moved] Taking it was easy. But look at the cafe's account. [m1] It bought lamps for $1,000, [m2] and it paid [m2b] nothing, as far as the books know. [m3] So [ti2] it still owes [m3b] $1,000. [m4] It'll get another bill, and [m4b] it'll call to complain. So the clerk has to hide it. [days] This is December. [d1] From the 1st, there's a hole of $1,000 in Maple Cafe's account. On [d2] the 8th, Otter Books pays $1,200. The clerk takes that check to the bank, but in the books, [d2b] $1,000 of it [ti3] goes to Maple Cafe. [d3] So that hole's closed, and there's a new one in Otter's account. On [d4] the 15th, Birch Hotel pays $1,500, and [d4b] $1,000 of that goes to Otter Books. [d5] So now the hole's in Birch's account, [d5b] and it's still there at year-end. [lapd] And that's [ti4] lapping. It's like filling one hole with the earth from the next one. [d6] The hole never gets smaller. [d6b] Only the name on it changes. [d7] And it needs [d7b] a new payment every time.

## How the auditor finds it (find)

```screen
# December 8: __@ti1=yellow the names don't agree__
[left 46]
doc Detailed deposit slip ;; December 8
- @s1 Otter Books | __@s1b $1,200__
- (total) @s2 Total | $1,200
[right]
doc Posted to customers' accounts ;; December 8
- @s3 Maple Cafe | __@s3b=yellow $1,000__
- @s3c Otter Books | __@s3d=yellow 200__
- (total) @s4 Total | 1,200
[full]
text @s5 The totals agree, so __@s5b* look at each line__
--- @dates
# And the dates are __@ti2=yellow a week apart__
[left 34]
image calendar 1:1 w=430
[right]
table tight Payment from | <In the bank | <All posted
- @t1 Otter Books | <__@t1b December 8__ | <@t2 __@t2b=yellow December 15__
- @t4 Birch Hotel | <December 15 | <@t4 __@t4b=yellow Not yet__
text @t3 With lapping, a payment // is __@t3b* always posted late__
--- @conf
# You can also __@ti3 ask the customers__
[left 38]
image letter-desk 1:1 w=490
[right]
table What Birch Hotel owes at December 31 |
- @c1 Bear Co.'s books say | __@c1b $1,000__
- @c2 Birch Hotel writes back | __@c2b $0__
small @c2b "We paid this on December 15."
--- @pat
# One reply, or __@ti4 several__?
[left 38]
image four-envelopes 1:1 w=480
[right]
list
- @c3 One reply that is too low // __@c3b could be a mistake__
- @c4 Several of them __@c4b* are a pattern__
text @c5 So __@c5b follow up__ each one
```

So how do you find this? If you only check totals, you won't. [s1] On December 8, the detailed deposit slip lists one check, [s1b] $1,200 from Otter Books. [s3] But what went into the accounts that day was [s3b] $1,000 from Maple Cafe, [s3c] and only [s3d] $200 from Otter Books. [s2] [s4] Both add up to $1,200. [ti1] It's the names that don't agree. [s5] So [s5b] compare them line by line: the name, the date, and the amount. [dates] Then look at [ti2] the dates. [t1] Otter's check was in the bank on [t1b] December 8. [t2] But the last of it isn't posted to Otter's account until [t2b] the 15th. [t4] Birch's was in the bank on the 15th, and it [t4b] still isn't all there. [t3] With lapping, there's always [t3b] a payment that's posted late. [conf] And you can [ti3] ask the customers. [c1] The books say that Birch Hotel owes [c1b] $1,000. [c2] You send it a confirmation, and it writes back [c2b] zero, because it paid on December 15. [pat] [c3] One reply like that [c3b] could be a mistake. [c4] But if [ti4] several customers say that they owe less than the books say, [c4b] that's a pattern. [c5] So you [c5b] follow up each one.

## Take away the chance (stop)

```screen
# Lapping takes __@ti1 two jobs in one pair of hands__
cards h=290
- @j1 ![mailbox] __@j1b Opens the mail__ ;; Can take a payment
- @j2 ![ledger] __@j2b Keeps the accounts__ ;; Can hide it
text @j3 So give them to __@j3b* two different people__
--- @wo
# There is __@ti2 another way to hide it__
[left 38]
image rubs-out 1:1 w=490
[right]
big @w1 The clerk writes off Maple Cafe's $1,000: // __@w1b=yellow "It will never pay."__
text @w2 So a write-off needs a yes // from __@w2b* somebody away from the cash // and the accounts__
small @w3 Often the treasurer's office
--- @vac
# A vacation __@ti3 can find it__
[left 38]
image hammock 1:1 w=490
[right]
big @v1 Lapping needs a new payment // __@v1b every week or so__
list
- (v@v2) @v2 Somebody else does the job, // and __@v2b the hole shows__
- (x@v3) @v3 It doesn't prevent lapping: // it only __@v3b=yellow* helps to find it__
```

What would've stopped it? Lapping takes [ti1] two jobs in one pair of hands. [j1] Somebody who [j1b] opens the mail can take a payment. [j2] And somebody who [j2b] keeps the accounts can hide it. [j3] So give those jobs to [j3b] two different people. [wo] But there's [ti2] another way to hide it. [w1] The clerk could write off Maple Cafe's $1,000, and say that [w1b] it'll never pay. Then there's no bill, and nobody calls. [w2] So a write-off should need a yes from [w2b] somebody who doesn't touch the cash or the accounts. [w3] That's often the treasurer's office. [vac] And make people take [ti3] their vacations. [v1] Lapping needs a new payment [v1b] every week or so. [v2] So if somebody else does the job for two weeks, nobody covers [v2b] the hole, and it shows. [v3] That doesn't prevent lapping, but it [v3b] helps you find it.

## One check, day by day (float)

```screen
# Now a check goes __@ti1 between two banks__
[left 38]
image moves-cash 1:1 w=490
[right]
big @a1 On December 31, Bear Co. writes // a check on Bank A: __@a1b $50,000__
text @a2 The same day, it puts the check __@a2b in Bank B__
table Bear Co.'s cash, really |
- @a3 Before the check | $80,000
- @a4 After the check | __@a4b* $80,000__
--- @see
# For 5 days, __@ti2 both banks have the $50,000__
svg h=470
<text x="492.5" y="76" text-anchor="middle" class="ax">29</text>
<text x="617.5" y="76" text-anchor="middle" class="ax">30</text>
<text x="742.5" y="76" text-anchor="middle" class="ax">31</text>
<text x="867.5" y="76" text-anchor="middle" class="ax">1</text>
<text x="992.5" y="76" text-anchor="middle" class="ax">2</text>
<text x="1117.5" y="76" text-anchor="middle" class="ax">3</text>
<text x="1242.5" y="76" text-anchor="middle" class="ax">4</text>
<text x="1367.5" y="76" text-anchor="middle" class="ax">5</text>
<text x="1492.5" y="76" text-anchor="middle" class="ax">6</text>
<text x="430" y="24" class="ax">December</text><text x="829" y="24" class="ax">January</text>
<path d="M805 0V388" stroke="var(--text)" stroke-width="3" />
<text x="0" y="152" font-weight="500">Bank A</text><text x="0" y="200" class="ax">Paid on January 5</text>
<bar x="430" y="120" width="937.5" class="gray" data-at="b2" />
<text x="0" y="322" font-weight="500">Bank B</text><text x="0" y="370" class="ax">Added on December 31</text>
<bar x="742.5" y="290" width="812.5" class="gray" data-at="b1" />
<rect data-at="b3" data-fx="fade" x="739.5" y="116" width="631" height="86" fill="#ffffff" /><g data-at="b3" data-fx="fade"><bar x="742.5" y="120" width="625" class="dark" /></g>
<rect data-at="b3" data-fx="fade" x="739.5" y="286" width="631" height="86" fill="#ffffff" /><g data-at="b3" data-fx="fade"><bar x="742.5" y="290" width="625" class="dark" /></g>
<text x="742.5" y="444" data-at="b3+0.3" data-fx="fade" hl="b3+0.6*">5 days in both</text>
--- @norm
# That gap is __@ti3 the float__
[left 38]
image hourglass 1:1 w=450
[right]
big @b4 The float: the days between // the deposit and __@b4b the check clearing__
text @b5 There is __@b5b nothing wrong with it__
journal Both sides on one day, December 31
- @b6 Dr Cash, Bank B | 50,000
- @b7 Cr Cash, Bank A | 50,000
```

The other trick isn't about customers. It needs [ti1] two banks. [a1] On December 31, Bear Co. writes a check on its account at Bank A, for [a1b] $50,000. [a2] And the same day, it puts that check [a2b] in its own account at Bank B. [a3] It had $80,000 before, [a4] and it still has [a4b] $80,000, because it only moved its own money. [see] But look at what the two banks see. [b1] Bank B adds the $50,000 on December 31. [b2] Bank A still has it, too, because the check hasn't got there yet. It pays on January 5. [b3] So for five days, [ti2] both banks have the same $50,000. [norm] That gap is [ti3] the float. [b4] It's the days between depositing a check and [b4b] the check clearing at the bank that it's written on. [b5] And there's [b5b] nothing wrong with it, as long as the books are honest. [b6] They put the money into Bank B, [b7] and take it out of Bank A, on the same day.

## The same check, counted twice (kite)

```screen
# In a kite, the books __@ti1=yellow use two dates__
svg h=470
<text x="492.5" y="76" text-anchor="middle" class="ax">29</text>
<text x="617.5" y="76" text-anchor="middle" class="ax">30</text>
<text x="742.5" y="76" text-anchor="middle" class="ax">31</text>
<text x="867.5" y="76" text-anchor="middle" class="ax">1</text>
<text x="992.5" y="76" text-anchor="middle" class="ax">2</text>
<text x="1117.5" y="76" text-anchor="middle" class="ax">3</text>
<text x="1242.5" y="76" text-anchor="middle" class="ax">4</text>
<text x="1367.5" y="76" text-anchor="middle" class="ax">5</text>
<text x="1492.5" y="76" text-anchor="middle" class="ax">6</text>
<text x="430" y="24" class="ax">December</text><text x="829" y="24" class="ax">January</text>
<path d="M805 0V388" stroke="var(--text)" stroke-width="3" />
<text x="0" y="152" font-weight="500">Bank A</text><text x="0" y="200" class="ax">Out on January 2</text>
<bar x="430" y="120" width="562.5" class="gray" data-at="k2" />
<text x="0" y="322" font-weight="500">Bank B</text><text x="0" y="370" class="ax">In on December 31</text>
<bar x="742.5" y="290" width="812.5" class="gray" data-at="k1" />
<rect data-at="k3" data-fx="fade" x="739.5" y="116" width="256" height="86" fill="#ffffff" /><g data-at="k3" data-fx="fade"><bar x="742.5" y="120" width="250" class="dark" /></g>
<rect data-at="k3" data-fx="fade" x="739.5" y="286" width="256" height="86" fill="#ffffff" /><g data-at="k3" data-fx="fade"><bar x="742.5" y="290" width="250" class="dark" /></g>
<text x="742.5" y="444" data-at="k3+0.3" data-fx="fade" hl="k3+0.6*">In both</text>
--- @cost
# The balance sheet has __@ti2=yellow $50,000 too much__
table Cash at December 31 | Really | In the books
- @r1 Bank A | $20,000 | __@r1b=yellow $70,000__
- @r2 Bank B | 60,000 | __@r2b 60,000__
- (total) @r3 Total | __@r3a $80,000__ | ((@r3b=black $130,000))
text @r4 The same $50,000 is __@r4b=yellow* in there twice__
--- @why
# Why would anybody __@ti3 fly a kite__?
[left 38]
image check-kite 1:1 w=490
[right]
list numbers
- @y1 To __@y1b look richer__ at year-end
- @y2 To hide that some of the cash // in one account __@y2b=yellow is gone__
- @y3 Or to borrow from the banks, // __@y3b=yellow without asking__
```

Now somebody wants that balance sheet to look better. So [ti1] they use two dates. [k1] They record the money going into Bank B on December 31. [k2] But they don't record it leaving Bank A until January 2. [k3] So at midnight on December 31, it's in both accounts. [cost] [r1] Bank A really has $20,000 left, but the books say [r1b] $70,000. [r2] Bank B has [r2b] $60,000, and that's right. [r3] So Bear Co. has [r3a] $80,000, and its balance sheet says [r3b] $130,000. [r4] [ti2] The same $50,000 is [r4b] in there twice. [why] Why would anybody [ti3] do that? [y1] They may want the company to [y1b] look richer at year-end. [y2] Or somebody has taken cash out of one account, and the extra money covers [y2b] what's gone. [y3] Or, like that payroll company, they do it for years, to borrow from the banks [y3b] without asking.

## Four dates for every transfer (sched)

```screen
# Every transfer has __@ti3 four dates__
table Our $50,000 check | In the books | At the banks
- @o1 Out of Bank A | __@o1b=yellow January 2__ | __@o1c January 5__
- @o2 Into Bank B | __@o2b December 31__ | __@o2c December 31__
text @o3 A kite shows when you put __@o3b* all four side by side__
--- @list
# List every transfer __@ti1 around year-end__
table tight Transfer | Amount | <Out of the // books of A | <Into the // books of B | <Added // by Bank B | <Paid // by Bank A
- @n1 1 | $20,000 | <__@n0 Dec. 30__ | <__@n0+0.8 Dec. 30__ | <Dec. 31 | <Jan. 2
- @n1+0.3 2 | 50,000 | <__@n2=yellow* Jan. 2__ | <__@n2b=yellow* Dec. 31__ | <Dec. 31 | <Jan. 5
- @n1+0.6 3 | 9,000 | <__@n3 Dec. 31__ | <__@n3b Jan. 2__ | <Jan. 2 | <Jan. 6
text @n4 This is __@n4b* a bank transfer schedule__
--- @rule
# Compare __@ti2 the two dates in the books__
table Recorded by December 31 | <Cash is | <What it is
- @u1 Both sides, or neither | <__@u1b Right__ | <An honest transfer
- @u2 Only the money going in | <__@u2b=yellow Too high__ | <@u2c __@u2c* Kiting__
- @u3 Only the money going out | <__@u3b=yellow Too low__ | <@u3c A cutoff error, __@u3c not kiting__
--- @src
# Don't take the dates __@ti4 from the books alone__
[left 38]
image audit 1:1 w=490
[right]
big @z1 A kite is a transfer that // the books __@z1b=yellow leave out, or put in late__
list plain
- @z2 So start at __@z2b the banks' statements__
- @z3 A check that Bank A paid in January, // dated in December: __@z3b* is it in the books?__
```

So how do you catch a kite? Every transfer has [ti3] four dates. [o1] Our check went out of Bank A on [o1b] January 2 in the books, and [o1c] January 5 at the bank. [o2] And it went into Bank B on [o2b] December 31, [o2c] in both. [o3] So you put [o3b] all four side by side. [list] And you do that for [n1] every transfer [ti1] in the days around year-end. [n4] That's called [n4b] a bank transfer schedule. Transfer 1 is honest. [n0] Both sides are in the books on December 30. [n2] Transfer 2 is ours. It's out in January, [n2b] and in by December 31. [n3] Transfer 3 is the opposite. It's out in December, [n3b] but not in until January. [rule] So first, [ti2] compare the two dates in the books. [u1] If both sides were recorded by December 31, or neither was, cash is [u1b] right. [u2] If only the money going in was recorded, cash is [u2b] too high, [u2c] and that's the sign of kiting. [u3] And if only the money going out was recorded, as in transfer 3, the money isn't in either account, so cash is [u3b] too low. [u3c] The company should correct it, but it isn't kiting. [src] And don't rely on [ti4] the books alone. [z1] The trouble with a kite is that one side is [z1b] missing, or late. [z2] So start at [z2b] the banks' statements. [z3] If Bank A paid a check in January, and it's dated in December, [z3b] was it in the books by year-end?

## Checks that never left (held)

```screen
# These checks __@ti1=yellow never left__
[left 38]
image drawer-check 1:1 w=490
[right]
big @h1 On December 30, Bear Co. writes // __@h1b $100,000__ of checks to suppliers
list
- (v@h2) @h2 The books say that __@h2b they are paid__
- (x@h3) @h3 The checks are __@h3b=yellow* still in a drawer__
--- @ratio
# Why? __@ti2 The current ratio goes up__
table At December 31 | In the books | With __@g3a $100,000__ put back
- @g1 Current assets | $900,000 | @g3 __@g3b $1,000,000__
- @g2 Current liabilities | 500,000 | @g4 __@g4b 600,000__
- (total) @g5 Current ratio | __@g5b=yellow 1.8__ | @g6 ((@g6b 1.67))
text @g10 Above 1, the same amount off both // makes the ratio __@g10b=yellow* go up__
--- @loan
# And a loan may __@ti5 ask for a minimum__
[left 38]
image bank 1:1 w=460
[right]
big @g7 Say that Bear Co.'s loan asks for // a current ratio of __@g7b 1.75 or more__
list
- (v@g8) @g8 In the books, 1.8: __@g8b it passes__
- (x@g9) @g9 Really, 1.67: __@g9b=yellow* it doesn't__
--- @late
# Held checks __@ti3 clear late__
timeline 0..30 pad=0
- @e0 year gray 0..8 December
- @e0 year gray 8..30 January
- @e1 6.5 ^ December 30 ;; Written, and recorded w=330
- @e2 13.5 ^ January 6 ;; __@e2b Mailed at once__: // most have cleared w=360
- @e3 17.5 January 10 ;; __@e3b The cutoff bank // statement__ ends w=400
- @e4 19.5 ^ January 12 ;; __@e4b=yellow Held__: // only now mailed w=330
- @e5 25.5 January 18 ;; __@e5b=yellow* Then they clear__ w=300
--- @fix
# So __@ti4 put both numbers back__
[left 32]
image phonecall 1:1 w=430
[right]
text @f1 Ask the suppliers __@f1b when the checks arrived__
journal At December 31
- @f2 Dr Cash | 100,000
- @f3 Cr Accounts payable | 100,000
text @f4 The money is __@f4b* still here__, and so is the debt
```

There's one more trick, and here nobody steals anything. [h1] On December 30, Bear Co. writes [h1b] $100,000 of checks to its suppliers. [h2] In the books, [h2b] they're paid. [h3] But really, [ti1] the checks never left. They're [h3b] in a drawer. [ratio] Why would you do that? [ti2] For the current ratio. [g1] With those checks taken out, the books have $900,000 of current assets, [g2] and $500,000 of current liabilities, [g5] so the ratio is [g5b] 1.8. Put the [g3a] $100,000 back, [g3] and it's really [g3b] $1,000,000, [g4] and [g4b] $600,000. [g6] That's about [g6b] 1.67. [g10] When a ratio's above 1, taking the same amount off both sides makes it [g10b] go up. [loan] And that can matter, because a loan may [ti5] ask for a minimum. [g7] Say that Bear Co.'s loan asks for [g7b] 1.75. [g8] In the books, [g8b] it passes. [g9] Really, [g9b] it doesn't. [late] So look at [ti3] when the checks clear. [e0] [e1] They're dated December 30. [e2] If you mail checks [e2b] at once, most of them clear within a week or so. [e3] The bank sends the auditor [e3b] a cutoff bank statement, for the first days of January, and these checks aren't on it. [e4] They weren't mailed until [e4b] January 12, [e5] so they clear [e5b] much later. A lot of December checks that haven't cleared is a reason to ask. [fix] [f1] You can even ask the suppliers [f1b] when their checks arrived. And then [ti4] put both numbers back. [f2] Debit cash, [f3] and credit accounts payable, for $100,000. [f4] The money's [f4b] still here, and Bear Co. still owes it.

## How to catch both (recap)

```screen
# Follow __@ti1 the names and the dates__
recap
- @x1 :user-minus: Lapping | The next payment __@y1* hides a missing one__
- @x2 :list-checks: Finding it | Compare the deposit slip __@y2* line by line__
- @x3 :users: Stopping it | __@y3* Two people__ for the mail and the accounts
- @x4 :landmark: Kiting | In by December 31, and __@y4* out in January__
- @x5 :calendar-days: Transfers | __@y5* Four dates__ for each one
- @x6 :archive: Held checks | They clear late, and __@y6* raise the ratio__
```

So [ti1] follow the names and the dates. [x1] In lapping, the next payment [y1] hides one that's missing. [x2] You find it by comparing the deposit slip with the accounts, [y2] line by line. [x3] And you stop it with [y3] two people, one for the mail and one for the accounts. [x4] In kiting, a transfer goes into one account by December 31, [y4] and out of the other in January, so it counts twice. [x5] To find that, list each transfer with [y5] its four dates. [x6] And checks that were held back clear late, and they [y6] raise the current ratio.

## Where to go next (outro)

[links] The same dollar can't be in two places, so somebody's date is wrong. [next] In the next video, we'll audit one company's bank reconciliation, line by line, and then its transfers.
