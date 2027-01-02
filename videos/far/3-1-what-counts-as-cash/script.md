---
number: 3.1
title: What counts as cash
subtitle: One list, and what has to come off it
bear: piggy
voice: Brendon
spoken: shine
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## The first line people read (hook)

```screen
# Cash is money that you __@h1 could spend today__
[left 38]
image cash 1:1 w=480
[right]
list plain
- @h2 __@h2+0.3 Bills and coins__ in the drawer
- @h3 __@h3+0.2 Money in the bank__
--- @h4
# It is usually the balance sheet's __@h4+0.4 first line__
[left 38]
image bills 1:1 w=480
[right]
big @h5 Lenders look there first
text @h6 __@h6+0.2 Can the company pay // its next bills?__
--- @brk
# Berkshire Hathaway kept __@b4 two lines__
logo berkshire-hathaway
stack max=321.4 h=90 Cash and cash equivalents
- @b1 green 51.9 __@b1+0.5 $52 billion__
stack max=321.4 h=90 Treasury bills, a line of their own
- @b2 gray 321.4 __@b2+0.4 $321 billion__
text @b3 A Treasury bill is __@b5 a short loan__ to the U.S. government
small Rounded, from Berkshire Hathaway's Form 10-K for 2025
```

Cash is the money that a company [h1] could spend today. [h2] It's the bills and coins in the drawer, and [h3] the money in the bank. It's the [h4] first line of most balance sheets, and [h5] lenders look there to see whether [h6] the next bills can be paid. So a company can't put just anything on that line. [brk] Look at Berkshire Hathaway. At the end of 2025, it had about [b1] $52 billion of cash and cash equivalents. And it had [b2] $321 billion of Treasury bills, [b3] which are [b5] short loans to the U.S. government. Those are very safe, and easy to sell. And still, they went on [b4] a line of their own. By the end, you'll know why. [title] In this video, we'll see [cash] what counts as cash, [months clock] a test of three months, [petty] the petty cash box, and [locked] money that's locked away. Then we'll [total] correct one company's balance sheet.

## One list, $100,000 (list)

```screen
# Bear Co. lists __@ti1 everything that looks like cash__
[left 38]
image bookkeeper 1:1 w=500
[right]
big @ski Bear Co. __@ski2 makes skis__
list plain
- @dec It is __@dec1 December 31__, Year 1
- @new The bookkeeper is new
--- @l1
# Eight lines, and __@wr2=yellow* four of them are wrong__
[left 62]
statement Bear Co. ;; Draft list of cash, December 31, Year 1
- @l1 Checking, First Bank | $52,500
- @l2 Petty cash box | 500
- @l3 Money market fund | 10,000
- @l4 Treasury bill, bought in December | 10,000
- @l5 Treasury bill, bought in August | 14,000
- @l6 Savings, tied to a 3-year loan | 15,000
- @l7 Customer's check, for January 15 | 3,000
- @l8 Checking, Second Bank | (5,000)
- @l9 (total) Total | ((@l10 $100,000))
[right]
image new-chest 1:1 w=420
```

[ski] Bear Company makes [ski2] skis. [dec] It's [dec1] December 31, and [new] its new bookkeeper writes down [ti1] everything that looks like cash. [l1] There's the checking account at First Bank, with $52,500. [l2] There's $500 in the petty cash box. [l3] There's a money market fund, and two Treasury bills, [l4] one that Bear bought in December and [l5] one from August. [l6] There's a savings account that's tied to a three-year bank loan. [l7] There's a customer's check that's dated January 15. [l8] And the account at Second Bank is $5,000 below zero. [l9] It all adds up to [l10] $100,000. That's a nice round number, but it's wrong. [wr2] Four of these eight lines don't belong. Let's go through them.

## What cash is (cash)

```screen
# Cash is money that nothing __@ti1 holds back__
cards h=250
- @c1 ![register] __@c1+0.2 Bills and coins__ ;; @ok2 The $500 box: __@ok3 yes__
- @c2 ![bank] __@c2+0.2 Money in the bank__ ;; @ok The $52,500 account: __@ok1 yes__
text @c3 And you can take it out __@c4* any time__, for __@c5* anything__
--- @chk
# A check __@ti2 for January__ is not cash in December
[left 38]
image later-check 1:1 w=500
[right]
big @chk1 A customer pays Bear Co. by check
list plain
- @tod __@tod+0.2 Dated today__: cash
- @jan Dated January 15: __@rec* a receivable__
--- @bnc
# If a check bounces, the customer __@bnc1 still owes you__
[left 38]
image odd-checks 1:1 w=480
[right]
big @nsf An NSF check
list plain
- @nsf2 That means __@nsf3 not sufficient funds__
- @nsf4 Back to __@rec2* receivables__
--- @hc
# A check in your own drawer __@hc4 has not paid anybody__
[left 38]
image drawer-check 1:1 w=480
[right]
big @hc1 Bear Co. writes a check to a supplier
list plain
- @hc0 December 31: __@hc0+0.9 still in the drawer__
- @hc2 Its name: __@hc3 a held check__
- @hc5 __@hc5+0.2* Put the money back__ in cash
- @hc6 The supplier __@hc7* is still owed__
--- @st
# Some things in the cash box __@st1=yellow are not cash__
[left 38]
image stamps 1:1 w=480
[right]
big @st2 You can't pay a supplier with them
list plain
- @st3 Stamps: __@st4* a prepaid expense__
- @iou An employee's IOU: __@iou1* a receivable__
```

So what is cash? [c1] It's bills and coins, and [c2] it's money in the bank. And it's money that nothing [ti1] holds back. [c3] You can take it out [c4] any time, and spend it on [c5] anything you like. [ok] So the $52,500 at First Bank [ok1] is cash, [ok2] and so is the $500 [ok3] in the box. [chk] What about a check from a customer? [chk1] If it's [tod] dated today, Bear can take it to the bank today. That's cash. [jan] But this one is dated January 15, and Bear agreed to wait until then. So [ti2] on December 31, it's still [rec] a receivable. [bnc] What if a check bounces? That's called [nsf] an {NSF|N S F} check, [nsf2] for [nsf3] not sufficient funds. The customer [bnc1] still owes the money, so [nsf4] it goes back to [rec2] receivables. [hc] Now turn it around. [hc1] Bear writes a check to a supplier and takes the money off its books. But [hc0] on December 31, the check is still in Bear's own drawer. That's called [hc2] [hc3] a held check, and it [hc4] hasn't paid anybody yet. So [hc5] the money goes back into cash, and [hc6] the supplier [hc7] is still owed. [st] And some things in the cash box [st1] aren't cash at all. [st2] You can't pay a supplier with postage stamps. [st3] Those are something you've paid for and haven't used yet, [st4] a prepaid expense. And if an employee borrowed from the box and left [iou] an {IOU|I O U}, that's [iou1] a receivable.

## Three months or less (months)

```screen
# A __@m0 cash equivalent__ is almost cash
[left 38]
image calendar 1:1 w=480
[right]
big @m1 It will soon be __@m2 a known amount of cash__
list plain
- @m3 __@m3+0.2* Three months or less__ to go
- @m6 The rules say __@m6+0.3* "original maturity"__
- @m4 Counted from __@m5* the day you buy it__
--- @mm
# A money market fund __@mm1 usually passes__
[left 38]
image coin-jar 1:1 w=480
[right]
list plain
- @mm2 It holds __@mm3 very short loans__
- @mm4 You can take money out __@mm5 at any time__
- @mm6 Bear Co.'s $10,000 __@mm6+0.5* stays on the list__
--- @tb
# Two bills that __@ti1 pay on the same day__
timeline pad=0 0..7.5
- @b1 1 August 1 ;; Buys the // $14,000 bill
- @a1 5 December 1 ;; Buys the // $10,000 bill
- @tb1 7 January 31 ;; Both pay
- @tb year gray 0..6 Year 1
- @tb year gray 6..7.5 Year 2
- @b2 span gray 1..7 row=2 __@b2+0.3 Six months__
- @a2 span green 5..7 __@a2+0.3 Two months__
text @a3 The $10,000 bill is __@a4* a cash equivalent__
text @b3 The $14,000 bill is __@b4* a short-term investment__
--- @why
# What is left today __@ti2=yellow does not matter__
[left 38]
image same-bills 1:1 w=500
[right]
big @why1 On December 31, both have // __@why2 one month left__
list plain
- @why3 One counts as cash, // and one does not
- @why4 Only __@why5* the day Bear Co. bought it__ counts
```

The line isn't only for cash. It's for cash and [m0] cash equivalents. These are [m1] investments that will turn into [m2] a known amount of cash, so soon that a change in interest rates hardly matters. How soon is that? [m3] Three months or less. The rules call this [m6] the original maturity. And here's what people forget. [m4] You count it from [m5] the day you buy it. [mm] A money market fund [mm1] usually passes. [mm2] It holds [mm3] very short loans, and [mm4] you can take your money out [mm5] whenever you want. So [mm6] Bear's $10,000 stays. [tb] Now the two Treasury bills. Both of them [ti1] pay on the same day, [tb1] January 31. [a1] Bear bought the $10,000 bill on December 1. That's [a2] two months before it pays, so [a3] it's [a4] a cash equivalent. [b1] Bear bought the $14,000 bill back on August 1. That was [b2] six months before. [b3] So it's [b4] a short-term investment, and it comes off the list. [why] Look at them [why1] on December 31, and you can't tell them apart. They both have [why2] one month left. But [why3] one is a cash equivalent and the other isn't, because what's left today [ti2] doesn't matter. [why4] What counts is [why5] the day Bear bought it.

## The clock starts when you buy (clock)

```screen
# The clock starts when __@ti1 you buy__
table What Bear Co. buys | Whole life | Left when bought | So it is
- @cp Commercial paper | @cp1 9 months | @cp2 ((@cp2+0.4 2 months)) | @cp3 __@cp3+0.2 A cash equivalent__
- @cd A certificate of deposit | @cd1 6 months | @cd2 ((@cd2+0.4=black 6 months)) | @cd3 __@cd3+0.2=yellow An investment__
text @cd4 With one month to go, the certificate is __@cd5* still an investment__
--- @brk
# Now Berkshire Hathaway's __@ti2 two lines__ make sense
logo berkshire-hathaway
[left 38]
image safe 1:1 w=480
[right]
list plain
- @q1 In cash: bills with maturities of // "__@q2=line three months or less when purchased__"
- @q3 That was __@q4 about $18 billion__ of them
- @q5 On the other line: __@q6 $321 billion__
small Rounded, from Berkshire Hathaway's Form 10-K for 2025
--- @pol
# Each company __@pol1 writes its own policy__
buckets h=200
- @pol2 ![plan] It can be stricter
  - @pol3 Count __@pol4 fewer things__ as equivalents
  - @pol5 But never __@pol6=yellow go past three months__
- @chg ![calendar] It can change its mind
  - @chg1 That is __@chg2 a change in // accounting principle__
  - @chg3 So it __@chg4 redoes the earlier years__
```

So the clock [ti1] starts when you buy, and the age of the thing itself doesn't count. [cp] Take commercial paper, which is a company's short-term promise to pay. This one runs for [cp1] nine months. But Bear buys it from another investor, with only [cp2] two months left. For Bear, it's [cp3] a cash equivalent. [cd] Now take a certificate of deposit that runs for [cd1] six months, and Bear buys it [cd2] on the first day. That's [cd3] an investment. [cd4] And when it's down to one month, it's [cd5] still an investment. [brk] That's what happened at Berkshire Hathaway. [q1] In cash, it counts investments with maturities of [q2] three months or less when purchased. [q3] About [q4] $18 billion of its Treasury bills passed. [q5] The other [q6] $321 billion [ti2] didn't. [pol] A company also [pol1] has to choose a policy, and tell its readers. [pol2] It can be strict, [pol3] and count [pol4] fewer things as cash equivalents. [pol5] But it can never [pol6] stretch the three months. [chg] And if it changes the policy later, [chg1] that's [chg2] a change in accounting principle, [chg3] so it [chg4] redoes the earlier years that it shows.

## The petty cash box (petty)

```screen
# Petty cash pays for __@ti1 small things__
[left 38]
image petty-keeper 1:1 w=500
[right]
big @five Bear Co.'s box always holds __@five1 $500__
list plain
- @cu __@cu1 One person__ looks after it
- @pay Money goes out, and __@pay1 a receipt goes in__
- @pay2 __@pay3=yellow No entry__ yet
--- @cnt
# On December 30, __@ti2 $40 is missing__
stack max=500 h=110 The $500 that should be in the box
- @n1 gray 120 __@n1+0.4 $120__ ;; Money
- @n2 green 340 __@n2+0.4 $340__ ;; Receipts
- (hatch) @n4 gray 40 __@n4+0.4 $40__ ;; Missing
eq @n3 $120 + $340 = ((@n3+0.5=black $460))
eq @f0 $500 - $120 = ((@f1+0.3 $380)) | @f1 to fill it up again
--- @ent
# The expenses go on the books __@ti3 when you fill it__
journal December 30, Year 1
- @e1 Dr __@e1+0.2 Office expenses__ | 340
- @e2 Dr __@e2+0.2 Cash over and short__ | 40
- @e3 Cr __@e3+0.2 Cash__ | 380
text @ov8 Too much in the box? Then it is __@ov9 a credit__
--- @no
# The petty cash account __@no1=yellow does not move__
[left 46]
tacct Petty cash
- @no3 left Set up | 500
- @no2 left (total) Still in the box | ((@no2+0.4 500))
[right]
list plain
- @no4 It only moves for // __@no5 a bigger or a smaller box__
- @no6 __@no7* Fill it at year-end__, // or the expenses miss the year
```

Now the petty cash. It's a small box of money for [ti1] small things, like parking and postage. [cu] One person [cu1] looks after it. [five] Bear's box is always supposed to hold [five1] $500, in money and receipts together. [pay] When somebody takes money out, [pay1] a receipt goes in. And [pay2] nobody makes [pay3] an entry yet. [cnt] On December 30, somebody counts the box. It holds [n1] $120 in money and [n2] $340 in receipts. That's [n3] only $460. [n4] So $40 [ti2] is missing. [f0] To get back to $500 in money, Bear writes a check for [f1] $380. [ent] And [ti3] that's when the expenses go on the books. [e1] Debit the expenses for $340, from the receipts. [e2] Debit cash over and short for the missing $40, which is an expense too. [e3] And credit cash for $380. [ov8] If there were too much in the box, cash over and short would be [ov9] a credit, a bit of revenue. [no] Notice that the petty cash account [no1] doesn't move. [no3] It was set up at $500, and [no2] it's still $500. [no4] It only changes if Bear wants [no5] a bigger or a smaller box. [no6] And always [no7] fill the box at year-end, or those expenses miss the year.

## Money that is locked away (locked)

```screen
# Restricted cash is yours, but __@ti1=yellow you can't spend it__
logo lyft
stack max=1132 h=90 Cash and cash equivalents
- @ly1 gray 1132 __@ly1+0.5 $1.1 billion__
stack max=1132 h=90 Restricted cash, on a line of its own
- @ly2 green 705 __@ly2+0.5 $705 million__
text @ly3 Most of it is held as // "__@ly4=line collateral for insurance purposes__"
small Rounded, from Lyft's Form 10-K for 2025
--- @sv
# Bear Co. __@ti2 has to leave $15,000__ in the bank
[left 38]
image locked-jar 1:1 w=480
[right]
big @sv1 A compensating balance
list plain
- @sv2 It stays in the bank // __@sv3 for the loan's three years__
- @sv4 Off the cash line, and onto // __@sv5* a line of its own__
- @sv6 Only an informal promise? // __@sv7 It stays in cash__, with a note
--- @cn
# Current or noncurrent? Ask __@cn0 what it is for__
cards h=250
- @cn1 ![bills] __@cn1+0.4 Bills due next year__ ;; @cn2 Current
- @cn3 ![ski-factory] __@cn3+0.2 A new factory__ ;; @cn4 __@cn4+0.2* Noncurrent__
text @cn5 Even if it is spent __@cn6 in six months__, it turns into __@cn7 a long-term asset__
```

Some cash belongs to you, but [ti1] you aren't free to spend it. That's called restricted cash. At the end of 2025, Lyft had about [ly1] $1.1 billion of cash and cash equivalents. And it had another [ly2] $705 million on a separate line, for restricted cash. [ly3] Most of that was held as [ly4] collateral for insurance. [sv] Bear has some too. A bank gave it a three-year loan, and until that loan is paid, Bear [ti2] has to leave $15,000 in a savings account there. That's called [sv1] a compensating balance. [sv2] The money's stuck [sv3] for those three years. [sv4] So it comes off the cash line, and gets [sv5] a line of its own. But say it were [sv6] only an informal promise, and Bear was legally free to take the money out. Then [sv7] it would stay in cash, and a note would tell readers about the promise. [cn] Is that line current or noncurrent? Look at [cn0] what the money's for, and when it'll be used. [cn1] If it's for bills that are due next year, [cn2] it's current. [cn3] If it's for a new factory, [cn4] it's noncurrent. [cn5] And that's true even if Bear pays the builder [cn6] in six months, because the money is about to turn into [cn7] a long-term asset.

## An account below zero (over)

```screen
# An overdraft is __@ti1 a debt__
[left 38]
image banker 1:1 w=500
[right]
big @ov Bear Co.'s checks came to // __@ov1 $5,000 too much__
list plain
- @ov2 Second Bank __@ov3 paid them anyway__
- @ov4 So Bear Co. __@ov5* owes the bank__
--- @two
# Taking it off the cash __@ti2=yellow hides the debt__
table | Cash in the bank | Owed to a bank
- @t1 On the draft list | ((@t1+0.4=black $47,500)) | @t2 ((@t2+0.3=black 0))
- @t3 Done right | ((@t3+0.4 $52,500)) | @t4 ((@t4+0.3 $5,000))
--- @sb
# There is __@sb0 one exception__
cards h=250
- @sb1 ![bank] __@sb1+0.4 Same bank, right of setoff__ ;; Offset against an // unrestricted balance
- @sb2 ![two-wallets] __@sb2+0.3 Accounts at two banks__ ;; Stay apart
```

The last one is the account at Second Bank. [ov] Bear wrote checks for [ov1] $5,000 more than it had there, and [ov2] the bank [ov3] paid them anyway. [ov4] So now Bear [ov5] owes the bank $5,000. That's [ti1] a debt, and it goes with the current liabilities. [two] The bookkeeper just took it off the First Bank balance. [t1] So the list shows $47,500 in the bank, and it [ti2] hides the debt. [t2] It says Bear owes nothing. [t3] Done right, there's $52,500 of cash, and [t4] $5,000 that Bear owes. [sb] There's [sb0] one exception. If Bear had another account with an unrestricted balance [sb1] at the same bank, and a legal right of setoff, it could show the two as one number. [sb2] But First Bank and Second Bank are two different banks.

## The corrected balance sheet (total)

```screen
# The list was __@ti1 $27,000 too high__
bridge h=470 $
- @z1 (start) Draft list | 100000
- @z2 Treasury bill // from August | -14000
- @z3 Restricted // savings | -15000
- @z4 Check for // January | -3000
- @z5 Overdraft | +5000
- @z6 (total) Cash and // equivalents | ((@z6+0.4 73000))
--- @bs
# Each one goes __@bs1 where it belongs__
statement Bear Co. ;; Part of the balance sheet, December 31, Year 1
- (label) Current assets
- @s1 > __@s1+0.2 Cash and cash equivalents__ | $73,000
- @s2 > __@s2+0.2 Short-term investments__ | 14,000
- @s3 > __@s3+0.2 Accounts receivable__: the January check | 3,000
- (label) Noncurrent assets
- @s4 > __@s4+0.2 Restricted cash__ | 15,000
- (label) Current liabilities
- @s5 > __@s5+0.2 Bank overdraft__ | 5,000
--- @cf
# The cash flow statement ends at __@ti3 $88,000__
[left 38]
image explains-books 1:1 w=520
[right]
big @cf1 It __@cf2* counts restricted cash too__
eq @cf3 $73,000 | @cf4 + $15,000 | @cf5 = ((@cf5+0.3 $88,000))
text @cf6 Bear Co. shows __@cf7 how the two connect__
--- @wh
# So check __@wh0 which statement__ the question means
table Bear Co.'s cash, on | December 31, Year 1
- @wh1 The balance sheet | ((@wh1+0.5 $73,000))
- @wh2 The statement of cash flows | ((@wh2+0.7 $88,000))
text @wh3 The overdraft is a loan, so a change in it is __@wh4* financing__
```

Now let's correct the list. It starts at [z1] $100,000. [z2] The August Treasury bill comes off, and so do [z3] the restricted savings and [z4] the check for January. [z5] The overdraft goes back on, because it was never negative cash. That leaves [z6] $73,000. So the list was [ti1] $27,000 too high. [bs] Here's [bs1] where everything goes. [s1] Cash and cash equivalents are $73,000. [s2] The August bill is a short-term investment. [s3] The check goes back into accounts receivable. [s4] The restricted cash is noncurrent, because Bear's loan runs for three more years. And [s5] the overdraft is down in the current liabilities. [cf] There's one more place to look. The statement of cash flows [cf1] is different, because its total [cf2] counts restricted cash too. So it ends with [cf3] $73,000 [cf4] plus $15,000, which is [cf5] [ti3] $88,000. [cf6] Bear shows its readers [cf7] how the two connect. [wh] So when a question asks for cash, check [wh0] which statement it means. [wh1] On the balance sheet, it's $73,000. [wh2] On the statement of cash flows, it's $88,000. Both are right. [wh3] And the overdraft is really a loan from the bank, so on the statement of cash flows, a change in it is [wh4] financing.

## The whole thing on one screen (recap)

```screen
# What goes on the cash line?
recap
- @r1 :coins: Cash | @r1b You can __@y1* spend it today__, on anything
- @r2 :calendar: Cash equivalents | @r2b Three months or less, // from __@y2* the day you buy__
- @r3 :mail: A check for January | @r3b __@y3* A receivable__
- @r4 :archive: Petty cash | @r4b Expenses are recorded // when you __@y4* fill the box__
- @r5 :lock: Restricted cash | @r5b __@y5* Its own line__, but in // the cash flow total
- @r6 :landmark: An overdraft | @r6b __@y6* A current liability__
```

Here's the whole thing. [r1] Cash is money that [r1b] you can [y1] spend today, on anything. [r2] A cash equivalent [r2b] has three months or less to go, counted from [y2] the day you buy it. [r3] A check that's dated for January [r3b] is [y3] a receivable in December. [r4] The petty cash expenses [r4b] go on the books when you [y4] fill the box. [r5] Restricted cash [r5b] gets [y5] its own line, but it counts in the total on the statement of cash flows. [r6] And an overdraft [r6b] is [y6] a current liability.

## Where to go next (outro)

[links] So the next time you hear how much cash a company has, ask what's in the number. [next] In the next video, we'll check the cash on a company's books against the bank's own records. [date] See you then.
