---
number: 10.2
title: A bank reconciliation, // line by line
subtitle: One company's cash, from the bank's number to the right one
bear: calculator
voice: Boyd
spoken: shine
links: Auditing Cash and Investments: the chapter, its practice questions, and a simulation
---

## It can add up and be wrong (hook)

```screen
# A bank reconciliation __@ti1 explains a gap__
[left 38]
image calculator-tape 1:1 w=490
[right]
big @a1 The books and the bank // rarely show __@a1b the same cash__
list plain
- @a2 A deposit is __@a2b on its way__
- @a3 A check __@a3b has not been paid yet__
text @a4 It can add up, __@a4b=yellow* and still be wrong__
--- @pv
# The books and the bank __@ti2=yellow were far apart__
logo patisserie-valerie
[left 38]
image layer-cake 1:1 w=470
[right]
big @pv Patisserie Valerie, Britain: // one bank account in 2016
stack max=10600000 At the bank
- @p1 green 543261 __@p1b About half a million pounds__
stack max=10600000 Items to explain the gap
- @p2 gray 10600000 __@p2b 10.6 million pounds__
--- @dt
# And 310 deposits were __@ti3=yellow dated too late__
logo patisserie-valerie
table One of its accounts, in 2016 |
- @d1 The year ended on | __@d1b September 30__
- @d2 310 of its deposits were dated | __@d2b=yellow October 3__
- @d3 The audit firm's fine, in 2021 | __@d3b 2.34 million pounds__
big @q "no reconciliation can be audited properly // without __@q1=line checking the transaction date__..."
small @dt UK Financial Reporting Council, decision on Grant Thornton UK LLP, September 2021
```

[a1] A company's books and its bank rarely show [a1b] the same amount of cash. [a2] A deposit may still be [a2b] on its way, [a3] or a check [a3b] hasn't been paid yet. A bank reconciliation lists those items, and it [ti1] explains the gap. [a4] But it can add up to the dollar, [a4b] and still be wrong. [pv] Patisserie Valerie was a chain of cake shops in Britain. In 2016, one of its accounts had [p1] [p1b] about half a million pounds in it. [p2] And the items that explained the gap came to [p2b] 10.6 million pounds. That's how [ti2] far apart they were. [dt] On one account, [d1] the year ended on [d1b] September 30, [d2] and 310 of the deposits were [ti3] dated [d2b] October 3. Britain's regulator found that the auditor didn't follow them up, [d3] and it [d3b] fined the firm. [q] It said that you can't audit a reconciliation properly without [q1] checking the date. [title] In this video, we'll test one company's reconciliation, line by line. We'll look at [paper] the paper itself, then [deposits] two deposits, [checks] the checks, [missing] the one that nobody listed, and [other] one that the bank sent back. Then come [transfers] four transfers, and [entries] the entries. We'll work out [balance] how much cash was really there, and end with [proof] what a reconciliation can't show.

## The paper, and who made it (paper)

```screen
# The client is __@ti1 Grizzly Kayaks Inc.__
[left 38]
image kayak-worth-more 1:1 w=490
[right]
big @k1 It makes kayaks, and has a store
list plain
- @k2 Its year ended on __@k2b December 31, Year 2__
- @k3 It has __@k3b three bank accounts__: // operating, payroll, and savings
- @k4 We test __@k4b* the operating account__
--- @rec
# This is its bank reconciliation
[left 58]
doc Operating account ;; December 31, Year 2
- @r1 Balance at the bank | __@r1b $160,000__
- @r2 Two deposits in transit | __@r2b 32,000__
- @r3 Three outstanding checks | __@r3b (17,000)__
- @r4 Customer's check, sent back | __@r4b 3,000__
- (total) @r5 Balance in the books | __@r5b $178,000__
[right]
list
- (v@v1) @v1 Agree it to __@v1b the bank's // confirmation__
- (v@v2) @v2 Agree it to __@v2b the ledger__
- (v@v3) @v3 __@v3b Add it up again__
--- @conf
# Write to __@ti3 every bank__ it used this year
[left 38]
image letter 1:1 w=460
[right]
list plain
- @f0 Even if an account __@f0b* was closed__
- @f1 Public company (PCAOB standards): // __@f1b* confirm cash__, or see the bank's records
- @f2 Grizzly Kayaks Inc. (AICPA standards): // __@f2b* the auditor decides__
--- @trust
# Get a paper that the client __@ti4 never touched__
table | <The reconciliation | <The cutoff bank statement
- @w1 Who made it? | <__@w1a The bookkeeper__ | <@w1b __@w1c The bank__
- @w2 Who sent it to us? | <__@w2a The client__ | <@w2b __@w2c The bank__
- @w3 Could the client change it? | <__@w3b=yellow Yes__ | <@w3c __@w3d* No__
text @w4 It covers a short time after year-end, // often __@w4b 7 to 10 days__
```

Our client is [ti1] Grizzly Kayaks. [k1] It makes kayaks, and it has a store. [k2] Its year ended on [k2b] December 31. [k3] It has [k3b] three bank accounts, and [k4] we'll test the biggest one, [k4b] the operating account. [rec] Here's the client's reconciliation. [r1] It starts at the bank, with [r1b] $160,000. [r2] It adds [r2b] $32,000 of deposits in transit, which are still on their way to the bank. [r3] It takes off [r3b] $17,000 of outstanding checks, the ones that the bank hasn't paid yet. [r4] It adds [r4b] $3,000 for a customer's check that the bank sent back. [r5] And it ends at the books, with [r5b] $178,000. Start with three easy steps. [v1] The bank confirms its balance to you, so check that [v1b] the top number agrees. [v2] Check that the bottom number agrees with [v2b] the general ledger. [v3] And [v3b] add it up again. [conf] When you ask for that confirmation, write to [ti3] every bank that the company used this year, [f0] even if the account [f0b] was closed. There may be a loan there that nobody recorded. [f1] For a public company, the PCAOB requires you to [f1b] confirm cash, or to look at the bank's own records. [f2] Grizzly Kayaks isn't public, so the AICPA's standards leave it to [f2b] the auditor. Most auditors do it anyway. [trust] So far, it all adds up. But who made this paper? [w1] [w1a] The bookkeeper did, [w2] and [w2a] the client gave it to us. [w3] So [w3b] they could've changed it. You need [ti4] something that the client never touched, and that's the cutoff bank statement. [w4] It shows what the bank paid and received in the first [w4b] 7 to 10 days after year-end. [w1b] [w1c] The bank makes it, [w2b] and [w2c] sends it straight to you, [w3c] so the client [w3d] can't change it.

## Were the deposits really December's? (deposits)

```screen
# Deposit 1 gets there __@ti1 in two days__
[left 38]
image mailbox 1:1 w=470
[right]
table Deposit 1, $12,000 |
- @a1 In the books | __@a1b December 31__
- @a2 On the mailroom's list | __@a2b December 31__
- @a3 At the bank | __@a3b January 2__
text @a4 It is real, and __@a4b* there is nothing to correct__
--- @late
# Deposit 2 takes __@ti2=yellow nine days__
timeline 0..10 pad=140
- @b1 0 ^ December 31 ;; In the books w=300
- @b3 span gray 3..8 __@b3b=yellow* The sales: January 3 to 8__
- @b2 9 ^ January 9 ;; __@b2b At the bank__ w=300
text @b4 Deposit 2, $20,000: cash from __@b4b the company's store__
--- @eff
# January's sales are __@ti3=yellow in December's books__
[left 38]
image daily-sales-till 1:1 w=470
[right]
table At December 31 |
- @e1 Cash | __@e1b=yellow $20,000 too high__
- @e2 Sales | __@e2b=yellow $20,000 too high__
text @e3 A deposit in transit has to be // __@e3b* received by December 31__
```

Take the two deposits. [a1] Deposit 1 is in the books on [a1b] December 31. [a2] The mailroom keeps a list of the checks that come in, and it says [a2b] December 31, too. [a3] The bank got the money on [a3b] January 2, [ti1] two days later. [a4] That's how a deposit in transit should look, so [a4b] there's nothing to correct. [late] Deposit 2 is different. [b1] It's in the books on December 31, too. [b2] But the bank didn't get it until [b2b] January 9, and [ti2] nine days is slow. So ask for the papers behind it. [b4] It's cash from [b4b] the company's store. [b3] And the store's own sales reports say that it took in that cash from [b3b] January 3 to 8. So on December 31, there was no money to deposit. [eff] Somebody put [ti3] January's sales into December's books. [e1] That makes cash [e1b] $20,000 too high, [e2] and [e2b] it does the same to sales. [e3] So for every deposit in transit, ask if the company really had the money [e3b] by December 31.

## Match the checks, both ways (checks)

```screen
# First, __@ti1 from the list to the bank__
svg h=480
<rect x="0" y="0" width="590" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="990" y="0" width="590" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="36" y="66" font-weight="500" hl="c0">The client's list</text><path d="M36 96H554" stroke="var(--line)" stroke-width="3" />
<text x="1026" y="66" font-weight="500" hl="c00">December checks, now paid</text><path d="M1026 96H1544" stroke="var(--line)" stroke-width="3" />
<text x="36" y="160" hl="c3=yellow*">150</text><text x="554" y="160" text-anchor="end">$2,000</text>
<text x="36" y="230" hl="c1">201</text><text x="554" y="230" text-anchor="end">6,000</text>
<text x="36" y="370" hl="c2">204</text><text x="554" y="370" text-anchor="end">9,000</text>
<text x="1026" y="230">201</text><text x="1544" y="230" text-anchor="end">$6,000</text>
<text x="1026" y="300">203</text><text x="1544" y="300" text-anchor="end">8,000</text>
<text x="1026" y="370">204</text><text x="1544" y="370" text-anchor="end">9,000</text>
<text x="1026" y="440">210</text><text x="1544" y="440" text-anchor="end">10,000</text>
</g>
<pointer from="612 217" to="972 217" class="green" data-at="c1+0.6" bend="0" />
<pointer from="612 357" to="972 357" class="green" data-at="c2+0.6" bend="0" />
<text x="790" y="160" text-anchor="middle" data-at="c3+0.7" data-fx="fade">Not paid yet</text>
--- @back
# Then __@ti2 from the bank to the list__
svg h=480
<rect x="0" y="0" width="590" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="990" y="0" width="590" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="36" y="66" font-weight="500">The client's list</text><path d="M36 96H554" stroke="var(--line)" stroke-width="3" />
<text x="1026" y="66" font-weight="500">December checks, now paid</text><path d="M1026 96H1544" stroke="var(--line)" stroke-width="3" />
<text x="36" y="160">150</text><text x="554" y="160" text-anchor="end">$2,000</text>
<text x="36" y="230">201</text><text x="554" y="230" text-anchor="end">6,000</text>
<text x="36" y="370">204</text><text x="554" y="370" text-anchor="end">9,000</text>
<text x="1026" y="230">201</text><text x="1544" y="230" text-anchor="end">$6,000</text>
<text x="1026" y="300" hl="g2=yellow*">203</text><text x="1544" y="300" text-anchor="end">8,000</text>
<text x="1026" y="370">204</text><text x="1544" y="370" text-anchor="end">9,000</text>
<text x="1026" y="440" hl="g3=yellow*">210</text><text x="1544" y="440" text-anchor="end">10,000</text>
</g>
<pointer from="972 217" to="612 217" class="green" data-at="g1" bend="0" />
<pointer from="972 357" to="612 357" class="green" data-at="g1+0.5" bend="0" />
<text x="790" y="300" text-anchor="middle" data-at="g2+0.7" data-fx="fade">Not on the list</text>
<text x="790" y="440" text-anchor="middle" data-at="g3+0.7" data-fx="fade">Not on the list</text>
--- @why
# Each direction finds __@ti3 something else__
[left 38]
image both-ways 1:1 w=490
[right]
list numbers
- @y1 From the list to the bank: // is each check __@y1b* real__?
- @y2 From the bank to the list: // did somebody __@y2b* leave one out__?
--- @safe
# Was each check __@ti5 really mailed__?
[left 38]
image checks-in-safe 1:1 w=490
[right]
big @sf1 Watch for a check that the bank // __@sf1b=yellow pays weeks later__
list plain
- @sf2 It may have been // __@sf2b held at the company__ on December 31
- @sf3 Then nobody has paid, so put back // __@sf3b* the cash and the payable__
--- @old
# One check has waited __@ti4=yellow since March__
[left 38]
image unread 1:1 w=490
[right]
big @j1 Check 150: $2,000 to a repair shop
list
- (?) @j2 Did the shop __@j2b lose it__?
- (?) @j3 Or was it __@j3b never owed__?
text @j4 Old checks need __@j4b* a question, not a guess__
```

Now the checks. [c0] On the left is the client's list of outstanding checks. [c00] On the right are the checks that were written in December, and that the bank paid in January. First, go [ti1] from the list to the bank. [c1] Check {201|two oh one} was paid, for the same amount. [c2] So was {204|two oh four}. [c3] But check {150|one fifty} still hasn't been paid, and we'll come back to that one. [back] Now [ti2] go the other way, from the bank to the list. [g1] Checks {201|two oh one} and {204|two oh four} are both on it. [g2] But the bank also paid check {203|two oh three}, and that isn't on the list. [g3] Neither is check {210|two ten}. [why] So [ti3] each direction finds something else. [y1] The first one tells you if the checks on the list [y1b] are real. [y2] The second one tells you if somebody [y2b] left a check out. If you only start from the list, you'll never find that. [safe] Then ask if each check [ti5] was really mailed. [sf1] The bank usually pays a check within a few days. If it [sf1b] takes weeks, [sf2] maybe the check was still [sf2b] in the company's safe on December 31. [sf3] Then nobody has been paid yet, so the company puts back [sf3b] the cash, and the debt to its supplier. [old] So what about check {150|one fifty}? [j1] It went to a repair shop, and nobody has cashed it [ti4] since March. [j2] Maybe the shop [j2b] lost it, and still wants its money. [j3] Or maybe Grizzly Kayaks [j3b] never owed it. [j4] You can't tell from the paper, so [j4b] ask.

## The check that nobody listed (missing)

```screen
# Check 203 __@ti1=yellow belongs on the list__
[left 36]
image check 1:1 w=440
[right]
table Check 203, $8,000 |
- @m1 In the books | __@m1b December 24__
- @m2 Paid by the bank | __@m2b January 4__
- @m3 So at year-end, it was | __@m3b* outstanding__
--- @hole
# Put it back, and __@ti2=yellow it doesn't add up__
table | The client's | With check 203
- @n1 Balance at the bank | $160,000 | $160,000
- @n2 Deposits in transit | 32,000 | 32,000
- @n3 Outstanding checks | (17,000) | @n3a __@n3b=yellow (25,000)__
- @n3c Check sent back | 3,000 | 3,000
- (total) @n4 That comes to | $178,000 | @n4a __@n4b $170,000__
- @n5 The books say | 178,000 | 178,000
- (total) @n6 The hole | $0 | @n6a ((@n6b $8,000))
--- @hide
# Leaving it out can __@ti3 hide a theft__
[left 38]
image eraser 1:1 w=450
[right]
list numbers
- @t1 Somebody takes __@t1b $8,000__ // from the bank account
- @t2 Now the reconciliation // __@t2b=yellow is $8,000 short__
- @t3 Leave out an $8,000 check, // and __@t3b=yellow it adds up again__
--- @who
# One person did __@ti4=yellow every step__
[left 38]
image bookkeeper 1:1 w=490
[right]
list numbers
- @o1 __@o1b Opens__ the bank statements
- @o2 __@o2b Records__ receipts and payments
- @o3 __@o3b Prepares__ the reconciliation
text @o4 And __@o4b=yellow nobody reviews it__
text @o5 So it is __@o5b a possible cash shortage__: // tell __@o6* somebody above the bookkeeper__
```

Check {203|two oh three} is the big one. [m1] It's in the books on [m1b] December 24, [m2] and the bank paid it on [m2b] January 4. [m3] So at year-end, it was [m3b] outstanding, and it [ti1] belongs on the list. [hole] Let's put it back. [n1] The bank's balance is the same, [n2] and so are the deposits. [n3] But the outstanding checks go from $17,000 [n3a] [n3b] to $25,000. [n3c] The check that was sent back stays the same, [n4] so now it all comes to [n4a] [n4b] $170,000. [n5] The books still say $178,000. [n6] So [ti2] it doesn't add up, and the hole is [n6a] [n6b] $8,000. [hide] Why would anybody leave a check out? Because it can [ti3] hide a theft. [t1] Say that somebody takes [t1b] $8,000 from the bank account. [t2] Now the reconciliation comes out [t2b] $8,000 short. [t3] But leave out a check for the same amount, and [t3b] it adds up again. [who] And look at who does what here. The bookkeeper [o1] [o1b] opens the bank statements, [o2] [o2b] records the cash, [o3] and [o3b] prepares the reconciliation. That's [ti4] every step, [o4] and [o4b] nobody reviews it. [o5] We can't say that anybody stole anything. But it's [o5b] a possible shortage. So tell [o6] somebody above the bookkeeper, and find out why the check isn't there.

## The check that came back (other)

```screen
# The bank __@ti1 sent a check back__
[left 38]
image odd-checks 1:1 w=480
[right]
big @s1 A customer paid __@s1b $3,000__ by check
list plain
- @s2 Grizzly Kayaks Inc. put it in the bank, // and recorded __@s2b the cash__
- @s3 The customer's account // __@s3b=yellow did not have enough__
- @s4 So on December 30, the bank // __@s4b took the $3,000 back__
text @s5 It is real: // it is on __@s5b* December's bank statement__
--- @two
# Ask who __@ti2 has to catch up__
buckets h=190
- @u1 ![bank] The bank is behind
  - @u2 Deposits __@u2b on their way__
  - @u3 Checks __@u3b not paid yet__
  - @u4 __@u4b* No entry__: the bank will get there
- @u5 ![ledger] The books are behind
  - @u6 A check __@u6b that came back__
  - @u7 A __@u7b bank fee__
  - @u8 __@u8b* Needs an entry__ in December
```

One more line is left, the $3,000. [s1] A customer paid [s1b] $3,000 by check. [s2] Grizzly Kayaks put it in the bank, and recorded [s2b] the cash. [s3] But the customer's account [s3b] didn't have enough money in it. [s4] So on December 30, [ti1] the bank sent the check back, and [s4b] took the $3,000 out again. [s5] You can see that on [s5b] December's bank statement, so the line is real. [two] But is it enough to list it? For every line, ask [ti2] who has to catch up. [u1] Sometimes the bank is behind. [u2] A deposit is [u2b] on its way, [u3] or a check [u3b] hasn't been paid. [u4] That needs [u4b] no entry, because the bank will get there. [u5] But sometimes the books are behind. [u6] A check [u6b] came back, [u7] or the bank took [u7b] a fee, and the books don't have it yet. [u8] That [u8b] needs an entry, or cash is wrong at year-end.

## Which year is each side in? (transfers)

```screen
# Now the cash __@ti0 moves around__
[left 38]
image moves-cash 1:1 w=490
[right]
big @x0 Four transfers between // the company's __@x0b own accounts__
text @x01 So its total cash __@x01b* should not change__
text @x02 The balance sheet comes from the books, // so use __@x02b the dates in the books__
--- @t12
# Both sides in __@ti1 the same year__? That's right
svg h=400
<text x="800" y="34" text-anchor="middle" font-weight="500">December</text><text x="1130" y="34" text-anchor="middle" font-weight="500">January</text><text x="1540" y="34" text-anchor="end" font-weight="500">Total cash is</text>
<path d="M0 62H1540" stroke="var(--line)" stroke-width="3" /><path d="M965 0V386" stroke="var(--text)" stroke-width="3" />
<text x="0" y="140" font-weight="500" data-at="t1">1: Payroll to savings</text><text x="0" y="188" class="ax" data-at="t1">$5,000</text>
<circle data-at="o1" data-fx="fade" cx="700" cy="127" r="13" fill="var(--quiet)" /><text x="730" y="140" data-at="o1" data-fx="fade">Out, Dec. 30</text>
<circle data-at="i1" data-fx="fade" cx="700" cy="175" r="13" fill="var(--green)" /><text x="730" y="188" data-at="i1" data-fx="fade">In, Dec. 30</text>
<text x="1540" y="164" text-anchor="end" data-at="r1" data-fx="fade" hl="r1+0.4">right</text>
<text x="0" y="290" font-weight="500" data-at="t2">2: Operating to savings</text><text x="0" y="338" class="ax" data-at="t2">$15,000</text>
<circle data-at="o2" data-fx="fade" cx="1030" cy="277" r="13" fill="var(--quiet)" /><text x="1060" y="290" data-at="o2" data-fx="fade">Out, Jan. 2</text>
<circle data-at="i2" data-fx="fade" cx="1030" cy="325" r="13" fill="var(--green)" /><text x="1060" y="338" data-at="i2" data-fx="fade">In, Jan. 2</text>
<text x="1540" y="314" text-anchor="end" data-at="r2" data-fx="fade" hl="r2+0.4">right</text>
--- @t34
# In different years? __@ti2=yellow The total is wrong__
svg h=400
<text x="800" y="34" text-anchor="middle" font-weight="500">December</text><text x="1130" y="34" text-anchor="middle" font-weight="500">January</text><text x="1540" y="34" text-anchor="end" font-weight="500">Total cash is</text>
<path d="M0 62H1540" stroke="var(--line)" stroke-width="3" /><path d="M965 0V386" stroke="var(--text)" stroke-width="3" />
<text x="0" y="140" font-weight="500" data-at="t3">3: Savings to payroll</text><text x="0" y="188" class="ax" data-at="t3">$7,000</text>
<circle data-at="o3" data-fx="fade" cx="700" cy="151" r="13" fill="var(--quiet)" /><text x="730" y="164" data-at="o3" data-fx="fade">Out, Dec. 31</text>
<circle data-at="i3" data-fx="fade" cx="1030" cy="151" r="13" fill="var(--green)" /><text x="1060" y="164" data-at="i3" data-fx="fade">In, Jan. 2</text>
<text x="1540" y="164" text-anchor="end" data-at="r3" data-fx="fade" hl="r3+0.4=yellow">$7,000 too low</text>
<text x="0" y="290" font-weight="500" data-at="t4">4: Operating to payroll</text><text x="0" y="338" class="ax" data-at="t4">$10,000</text><text x="160" y="338" class="ax" data-at="kc" data-fx="fade" hl="kc+0.4">check 210</text>
<circle data-at="i4" data-fx="fade" cx="700" cy="301" r="13" fill="var(--green)" /><text x="730" y="314" data-at="i4" data-fx="fade">In, Dec. 31</text>
<circle data-at="o4" data-fx="fade" cx="1030" cy="301" r="13" fill="var(--quiet)" /><text x="1060" y="314" data-at="o4" data-fx="fade">Out, Jan. 3</text>
<text x="1540" y="314" text-anchor="end" data-at="r4" data-fx="fade" hl="r4+0.4=yellow">$10,000 too high</text>
text @kt In before out: that is __@kt2* the pattern of kiting__
```

Next, the cash that [ti0] moves around. [x0] There are four transfers, all between the company's [x0b] own accounts, [x01] so its total cash [x01b] shouldn't change. [x02] The balance sheet comes from the books, so use [x02b] the dates in the books, even when the banks' dates are different. [t12] [t1] Transfer 1 is $5,000. [o1] It went out on December 30, [i1] and came in on December 30. [r1] So the total is right. [t2] Transfer 2 is $15,000. [o2] It went out on January 2, [i2] and came in on January 2. [r2] That's right, too, because [ti1] both sides are in the same year. [t34] [t3] Transfer 3 is $7,000. [o3] It went out on December 31, [i3] and didn't come in until January 2. So at year-end, that money isn't in any account, [r3] and cash is $7,000 [ti2] too low. [t4] Transfer 4 is $10,000. [i4] It came in on December 31, [o4] and didn't go out until January 3. So the same money is in two accounts, [r4] and cash is $10,000 too high. [kt] And in before out is [kt2] the pattern of kiting. It was made with [kc] check {210|two ten}, the other one that wasn't on the list.

## Put it right (entries)

```screen
# Two entries fix __@ti1 deposit 2 and the check__
journal Deposit 2: take out January's sales
- @e1 Dr __@e1b Sales__ | 20,000
- @e2 Cr __@e2b Cash - Operating__ | 20,000
journal The check that came back
- @e3 Dr __@e3b Accounts receivable__ | 3,000
- @e4 Cr __@e4b Cash - Operating__ | 3,000
--- @third
# The third entry __@ti2=yellow has a trap__
[left 38]
image coin-move 1:1 w=490
[right]
big @u1 When $10,000 came in from transfer 4, // the bookkeeper __@u1b=yellow credited sales__
text @u2 But moving your own money // __@u2b* is not a sale__
--- @fix4
# Take the sale out, __@ti4 and the cash__
journal Transfer 4
- @u3 Dr __@u3b* Sales__ | 10,000
- @u4 Cr Cash - __@u4b Operating__ | 10,000
text @u5 The payroll account __@u5b has the money__ already
```

Now [ti1] put the operating account right. [e1] For deposit 2, debit [e1b] sales for $20,000, because those sales belong to January. [e2] And credit [e2b] cash. [e3] For the check that came back, debit [e3b] accounts receivable for $3,000, because the customer owes it again. [e4] And credit [e4b] cash. [third] The third entry is for transfer 4, and it [ti2] has a trap. [u1] When the $10,000 came into the payroll account, the bookkeeper [u1b] credited sales. [u2] But moving your own money from one account to another [u2b] isn't a sale. [fix4] [u3] So debit [u3b] sales, to take it out. [u4] And credit [ti4] cash in [u4b] the operating account, because its check was written in December. [u5] The payroll account already [u5b] has the money, so leave that one alone.

## How much was really there? (balance)

```screen
# Which checks were __@ti3 really outstanding__?
table Written in time, and not paid by December 31 | Amount
- @v1 On the client's list: 150, 201, and 204 | __@v1b $17,000__
- @v2 Left off the list: __@v2b 203__ | __@v2c 8,000__
- @v3 Transfer 4: __@v3b 210__ | __@v3c 10,000__
- (total) @v4 Really outstanding | ((@v4b $35,000))
--- @calc
# Start with __@ti1 the bank's own number__
bridge h=470 $
- @z1 (start) At the bank | 160000
- @z2 Deposit 1 | +12000
- @z3 The checks | -35000
- @z4 (total) Really there | ((@z4b 137000))
--- @gap
# The books are __@ti2=yellow still too high__
table In the books | Amount
- @q1 Before the entries | __@q1b $178,000__
- @q2 The three entries | __@q2b (33,000)__
- (total) @q3 After them | __@q3b $145,000__
- @q4 What was really there | __@q4b 137,000__
- (total) @q5 Not explained: the amount of __@q6b=yellow* check 203__ | ((@q5b=black $8,000))
```

So how much cash was really in the operating account? First, which checks were [ti3] really outstanding? [v1] The three on the client's list come to [v1b] $17,000. [v2] Add check [v2b] {203|two oh three}, [v2c] $8,000. [v3] And add check [v3b] {210|two ten}, for the transfer, [v3c] $10,000. [v4] That's [v4b] $35,000. [calc] Now start with [ti1] the bank's own number, [z1] $160,000. [z2] Add deposit 1, because that money was really there in December. [z3] Take off the checks, [z4] and you get [z4b] $137,000. [gap] Compare that with the books. [q1] They started at [q1b] $178,000. [q2] Our three entries take off [q2b] $33,000, [q3] and that leaves [q3b] $145,000. [q4] But what was really there is [q4b] $137,000. [q5] So the books are [ti2] still too high, by [q5b] $8,000. And that's [q6b] check {203|two oh three}, to the dollar. That money is what you still have to find.

## What a reconciliation can't show (proof)

```screen
# Two mistakes can __@ti1=yellow cancel out__
[left 38]
image seesaw 1:1 w=450
[right]
big @pa In November, a customer's $15,000...
list plain
- @pb Goes __@pb1 into the bank__
- @pc Comes __@pc1 out again__
- @pd And is __@pd1=yellow never in the books__
text @pe At the end of the month, __@pe1* the balances agree__
--- @pf
# So reconcile __@ti2 what came in__, too
table Receipts in November | Amount
- @g1 Deposits at the bank | $240,000
- @g2 On their way when November began | @g2b (14,000)
- @g3 On their way when it ended | @g3b 24,000
- (total) @g4 The books should say | __@g4b $250,000__
- @g5 The books say | __@g5b 235,000__
- (total) @g6 Never recorded | ((@g6b $15,000))
--- @ph
# These four columns are __@ti3* a proof of cash__
table What is not explained | Start | Receipts | Payments | End
- @h1 November | @h2 __@h2b $0__ | @h3 __@h3b=yellow $15,000__ | @h4 __@h4b=yellow $15,000__ | @h5 __@h5b $0__
text @h6 Use it when controls over cash __@h6b are weak__, // or when you __@h6c suspect fraud__
```

There's still one thing that a year-end reconciliation can't show you, because [ti1] two mistakes can cancel out. [pa] Go back to November. Say that a customer's $15,000 [pb] goes [pb1] into the bank, [pc] and somebody takes it [pc1] out again. [pd] Neither one is [pd1] in the books. [pe] So at the end of the month, [pe1] the balances agree, and you'd never know. [pf] To find it, reconcile [ti2] what came in during the month, too. [g1] The bank received $240,000. [g2] [g2b] $14,000 of that was already in October's books, so take it off. [g3] And [g3b] $24,000 was in the books, but on its way to the bank, so add it. [g4] The books should say [g4b] $250,000. [g5] They say [g5b] $235,000. [g6] So [g6b] $15,000 was never recorded. [ph] [h1] Do the same for the payments, and you have four columns. [h2] The start of the month [h2b] agrees, [h5] and so does [h5b] the end. [h3] But [h3b] receipts [h4] and [h4b] payments are each $15,000 off. That's called [ti3] a proof of cash. [h6] Use it when the controls over cash [h6b] are weak, or when you [h6c] suspect fraud.

## What to do every time (recap)

```screen
# How to test __@ti1 a bank reconciliation__
recap
- @y5 :landmark: Trust | Use a statement __@s5* straight from the bank__
- @y6 :calendar-days: Deposits | Was it received __@s6* by December 31__?
- @y7 :arrow-left-right: Checks | Match them __@s7* in both directions__
- @y8 :pen-line: Other lines | If the books are behind, __@s8* make an entry__
- @y9 :building-2: Transfers | Compare the two dates __@s9* in the books__
- @y10 :calculator: The balance | Build it __@s10* from the bank's number__
```

So here's how to test [ti1] a bank reconciliation. [y5] Use a statement that came [s5] straight from the bank. [y6] For each deposit, ask if the money was received [s6] by December 31. [y7] Match the checks [s7] in both directions, because only one of them finds a check that was left out. [y8] For any other line, ask who's behind. If it's the books, [s8] make an entry. [y9] For a transfer between accounts, compare the two dates [s9] in the books. [y10] And for the real balance, start [s10] from the bank's number, and not from the client's.

## Where to go next (outro)

[links] A reconciliation that adds up only tells you that somebody can add. [next] In the next video, we'll test an investment that nobody quotes a price for. [date] Keep that magnifying glass.
