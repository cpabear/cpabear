---
number: 6.10
title: Controls over cash coming in
subtitle: Follow one check from the mail room to the bank
bear: piggy
voice: Boyd
spoken: shine
links: Controls in Business Processes: the chapter and practice questions
---

## Two places to arrive (hook)

```screen
# Every payment has to reach __@ti1 two places__
cards h=250
- @h1 ![bank] The bank
- @h2 ![ledger] The customer's account
text @job A control makes sure that __@job2* somebody notices__ // when it doesn't
--- @irs
# In 2001, the IRS used __@ti2 a bank's mail room__
[left 38]
image mail-crates 1:1 w=480
[right]
big @m0 Mellon Bank, in Pittsburgh
list plain
- @m1 It opened the taxpayers' mail
- @m2 It __@m2+0.4 deposited the checks__
--- @due
# The mail had to be done by __@d1 April 29__
[left 38]
image calendar 1:1 w=460
[right]
list
- (!) @d2 The bank __@d2+0.9 didn't have enough people__
- @d3 It told the IRS: __@d3+2.2=line completed__
- (x@d4) @d4 __@d4+0.2=yellow* It wasn't__
small Settlement agreement with Mellon Bank, // August 14, 2006
--- @lost
# Employees hid checks, and then __@ti3 destroyed them__
big @n1 About ((@n1+0.3 77,000)) tax returns and checks
small U.S. Department of Justice, June 28, 2007
cards h=210
- @les ![envelope] What came in
- @les2 ![bank] What was deposited
text @les3 Who __@les3* compares the two__?
```

Every payment from a customer has to reach [ti1] two places: [h1] the bank, [h2] and that customer's account. [job] Controls over cash coming in get it to both, and make sure that [job2] somebody notices when it doesn't. [irs] Here's how much that matters. In 2001, the IRS had [ti2] a bank open some of its mail. [m0] It was Mellon Bank, in Pittsburgh. [m1] Taxpayers mailed their returns there, [m2] and the bank deposited their checks. [due] That April, the mail had to be done by [d1] midnight on the 29th. [d2] But the bank didn't have enough people. [d3] That afternoon, somebody there told the IRS that the work was completed. [d4] It wasn't. [lost] Employees hid returns and checks, and then [ti3] destroyed them. [n1] About 77,000 of them. Nobody had cashed those checks. So who would know? [les] Somebody has to look at what came in, [les2] and at what was deposited, [les3] and compare the two. [title] In this video, we'll open [mail] the mail, see where [split] the check and the paper go, and take the check [bank] to the bank. Then we'll [days] compare three totals, find [same] what they can't show, and match [stops] mistakes with controls. After that, [lockbox] a lockbox, [counter] and cash over a counter.

## Somebody opens the mail (mail)

```screen
# Polar Soap Co. gets paid __@ti1 by check__
[left 38]
image soap-bars 1:1 w=460
[right]
text @c0 It sells soap to hotels and shops
text @c1 Lakeside Inn sends a check:
big ((@c2 $1,200))
--- @nell
# Nell opens the mail, and does __@ti2 two things__
[left 38]
image soap-mail 1:1 w=500 | @ne Nell
[right]
list numbers
- @a1 __@a1+0.5* Lists__ every check ;; On the remittance list
- @a2 __@a2+0.4* Stamps__ the back ;; "For deposit only"
--- @why
# Why __@ti3 write it down first__?
doc Remittance list ;; Polar Soap Co., Tuesday
- @lst Lakeside Inn | $1,200
- Hillside Hotel | 4,000
- Harbor Gift Shop | 2,300
- (total) @tot Total | ((@tot+0.5 $7,500))
text @bfr Before the list, __@bfr+1.2=yellow* nobody knows that it came__
text @lst2 Now a missing check __@lst2+1.0* leaves a gap__
--- @stp
# The stamp makes it __@stp1 hard to cash__
[left 38]
image stamp 1:1 w=420
[right]
big @rst It's called // __@rst+0.6* a restrictive endorsement__
text @stp2 The bank that takes it has to __@stp2+1.3* use the money // as the stamp says__
--- @who
# Who should __@ti4 open the mail__?
[left 38]
image mailbox 1:1 w=420
[right]
list
- (v@no1) @no1 Somebody who __@no2* can't get into the books__
- (v@two) @two Better still, __@two+0.7* two people together__
```

[ti1] [c0] Polar Soap sells soap to hotels and shops, and they pay by check. On Tuesday, [c1] Lakeside Inn sends [c2] $1,200. [nell] [ne] Nell opens the mail, and does [ti2] two things with each check, right away. [a1] First, Nell writes it on a list. That's the remittance list. [a2] Then Nell stamps the back: for deposit only. [why] Why the [ti3] list first? [lst] Until it's written down, Lakeside's check is only paper in an envelope. [bfr] If it disappears, nobody at Polar Soap knows that it came. [tot] With it, Tuesday's list comes to $7,500, [lst2] and a check that goes missing leaves a gap. [stp] And the stamp makes a check [stp1] hard to cash. It's called [rst] a restrictive endorsement. [stp2] The bank that takes it has to use the money the way the stamp says. [who] So who should [ti4] do this job? [no1] Somebody who [no2] can't get into the books. [two] And two people together are better than one.

## The check and the paper part ways (split)

```screen
# Three things leave Nell's desk, for __@ti1 three people__
cards h=250
- @o ![soap-cashier] __@o+0.3 The check__ ;; Otto, the cashier
- @p ![old-cards] __@p+0.3 The advice__ ;; Pearl, who posts it
- @h ![notes-check] __@h+0.3 The list__ ;; Hugo, an accountant
--- @adv
# What is a __@adv1 remittance advice__?
doc Return this part with your check ;; Polar Soap Co.
- @v1 Customer | __@v1+0.2 Lakeside Inn__
- @v2 Invoice | __@v2+0.4 2208__
- @v3 Amount paid | ((@v3+0.4 $1,200))
text @v4 Pearl can post it, and __@v4* never touch the check__
--- @tbl
# Nobody has __@ti3 both the money and the records__
table Who | Holds the money | Keeps the accounts
- @w1 Otto | __@w1+0.4* Yes__ | @w1b No
- @w2 Pearl | @w2b No | __@w2+0.5* Yes__
- @w3 Hugo | No | No
text @w4 Hugo is free to __@w4+0.8* compare__
```

Now [ti1] three things leave Nell's desk. [o] The check goes to Otto, the cashier, who takes it to the bank. [p] The remittance advice, which came in the envelope, goes to Pearl, who posts payments to the customers' accounts. [h] And the list goes to Hugo, an accountant. So what's a [adv] [adv1] remittance advice? It's the part of the invoice that comes back with the check. It says [v1] who paid, [v2] for which invoice, [v3] and how much. [v4] So Pearl can post the payment, and never touch the check. [tbl] Why [ti3] split it up like this? [w1] Otto holds the money, [w1b] and can't change a customer's account. [w2] Pearl keeps the accounts, [w2b] and has no money to take. If Otto keeps a check, the records will show it. [w3] And Hugo does neither, [w4] so Hugo can compare what the others did.

## Everything goes to the bank (bank)

```screen
# Otto deposits __@ti1 everything, every day__
[left 38]
image soap-cashier 1:1 w=500 | @ot Otto
[right]
list
- (v@b1) @b1 __@b1+0.6 All of it__ ;; The word for that is __@b3* intact__
- (v@b2) @b2 __@b2+0.2 Every day__ ;; Or the check __@b4=yellow gets lost, or late__
--- @slip
# The bank stamps __@ti2 the deposit slip__
doc Deposit slip, Polar Soap Co. ;; Stamped by the bank, Monday
- Checks | 9,000
- Cash | 400
- (total) @sl0 Total deposited | ((@sl0+0.4 $9,400))
text @sl1 A __@sl1+0.4* validated deposit slip__: // what the bank got, and __@sl2=yellow not what Otto says__
--- @cash
# What if Otto __@ti3 pays a bill__ from it?
text Monday's receipts
stack max=9400
- @c3 gray 9250 $9,250 ;; Deposited
- @c1 (hatch) 150 $150 ;; Stamps
table | Amount
- @c4 On the list | ((@c4+0.5=black $9,400))
- @c3 At the bank | ((@c3+0.6 $9,250))
--- @same2
# A purchase, or __@c5 a theft__?
[left 38]
image receipts 1:1 w=440
[right]
text @c6 The totals look __@c6+0.4=yellow* just the same__
text @c7 So __@c7+0.4* nothing is paid__ // out of the day's receipts
text @c8 Stamps get __@c8+0.8 a record of their own__
```

Otto's rule is to deposit [ti1] [ot] [b1] all of it, [b2] every day. All of it is called [b3] intact. And why every day? A check in a drawer [b4] can get lost, and near the end of a month, it can land in the wrong month. [slip] And the bank [ti2] stamps the deposit slip. [sl0] On Monday, it says $9,400. [sl1] That's a validated deposit slip, and it's good evidence, because it shows what the bank got, [sl2] and not what Otto says. [cash] Now, some of Monday's money was cash. Say that [ti3] Otto [c1] spent $150 of it on stamps. [c3] The bank shows $9,250, [c4] and the list says $9,400. [same2] So was it stamps, [c5] or a theft? [c6] From the totals, you can't tell. [c7] So nothing is paid out of the day's receipts. [c8] Stamps get paid for some other way, with a record of their own.

## Three totals, three days (days)

```screen
# Hugo compares __@ti1 three totals__
table Day | __@l List__ | __@d Deposit__ | __@p Postings__
- @m Monday | $9,400 | $9,400 | $9,400
- @t Tuesday | ((@t1=black 7,500)) | ((@t2 6,300)) | 7,500
text @m1 Monday: everything on the list __@m1+0.6 got to both places__
--- @tue
# Tuesday: __@tu1 the deposit__ is short
columns h=330 $
- gray List | 7500
- @tu2 green Deposit | 6300
- gray Postings | 7500
text @tu3 __@tu3+0.5* Lakeside Inn's $1,200__ was listed and posted, // and __@tu4=yellow never reached the bank__
--- @ask
# Where does Hugo look? __@ask1 After the list__
svg h=520
<picture name="soap-mail" x="230" y="250" width="300" height="250" />
<picture name="soap-cashier" x="790" y="250" width="300" height="250" />
<picture name="bank" x="1350" y="250" width="300" height="240" />
<trail y="310" stops="k1 230, k2 790, k3 1350" />
<text x="230" y="384" text-anchor="middle">On Nell's list</text>
<text x="790" y="384" text-anchor="middle">With Otto</text>
<text x="1350" y="384" text-anchor="middle">At the bank</text>
<text x="230" y="440" text-anchor="middle" class="ax">It was here</text>
<text x="790" y="440" text-anchor="middle" hl="k4">Ask here first</text>
<text x="1350" y="440" text-anchor="middle" class="ax">It isn't here</text>
--- @wed
# Wednesday: __@we1 the postings__ are short
columns h=330 $
- gray List | 8100
- gray Deposit | 8100
- @we2 green Postings | 7350
text @we3 The money is in the bank, and a customer who paid // __@we5=yellow* still shows as owing $750__
--- @rule
# The total that's short __@ti4 tells you where to look__
table Day | List | Deposit | Postings | Who to ask
- Monday | $9,400 | $9,400 | $9,400 | Nobody
- @z1 Tuesday | 7,500 | __@z1+0.4* 6,300__ | 7,500 | Otto
- @z2 Wednesday | 8,100 | 8,100 | __@z2+0.4* 7,350__ | Pearl
```

Every day, Hugo compares [ti1] three totals: [l] the list, [d] the deposit, [p] and what Pearl posted. [m] On Monday, all three are $9,400, [m1] so everything on the list got to both places. [t] On Tuesday, the list is [t1] $7,500, and the deposit is [t2] $6,300. [tue] The postings match the list, so it's [tu1] the deposit that's short, [tu2] by $1,200. [tu3] That's Lakeside Inn's check. It was listed, and it was posted, [tu4] and it never got to the bank. [ask] So Hugo asks what happened [ask1] after the list. [k1] Nell had the check, [k2] then Otto did, [k3] and the bank never got it. [k4] So Otto is the first person to ask. [wed] On Wednesday, the list and the deposit agree, [we1] and the postings are short, [we2] by $750. [we3] This time, the money's in the bank. But a customer who paid [we5] still shows as owing. That's a question for Pearl. [rule] So the total that's short [ti4] tells you where to look. [z1] A short deposit goes to Otto, [z2] and short postings go to Pearl.

## When all three totals agree (same)

```screen
# They can agree, and __@ti1 something is still wrong__
buckets h=200
- @a ![mailbox] A check is taken // __@a2 before the list__
  - @a3 It's missing from __@a3+0.6 all three__
- @b ![old-cards] It's posted to __@b2 Lakeside Lodge__
  - @b3 The right amount, __@b3+0.8=yellow the wrong name__
--- @st
# Who finds out? __@st1 The customer__
doc Statement ;; Lakeside Inn, June 30
- @s1 Invoice 2208 | $1,200
- (total) @s2 You owe | ((@s2+0.6 $1,200))
text @s3 Lakeside Inn __@s3+0.5* knows that it paid__
--- @call
# Then who __@ti3 picks up the phone__?
[left 38]
image phonecall 1:1 w=480
[right]
list
- (x@c1) @c1 Pearl ;; Could __@c2=yellow* explain it away__
- (v@c3) @c3 Somebody __@c3+0.5* outside receivables__ ;; Sends the statements, and takes the calls
```

Can all three agree, [ti1] and something still be wrong? Yes, in two ways. [a] Somebody takes a check [a2] before it's on the list, [a3] so it's missing from all three. [b] Or Pearl posts Lakeside Inn's payment to [b2] Lakeside Lodge. [b3] The amount is right, the name is wrong, and a total doesn't show names. [st] So who finds out? [st1] The customer does. [s1] At the end of the month, Lakeside Inn gets a statement. [s2] It says that Lakeside Inn owes $1,200, [s3] and Lakeside Inn knows that it paid. [call] So it calls, and it matters [ti3] who picks up the phone. [c1] If Pearl does, and Pearl caused the problem, [c2] Pearl can explain it away, and nobody else hears about it. [c3] So somebody outside receivables sends the statements, and takes the calls.

## Match the mistake and the control (stops)

```screen
# Start with the mistake. __@ti1 Which control finds it?__
table What went wrong | Wrong assertion | What finds it
- @r1 Listed, never deposited | @r1b Cash: __@r1b+0.4 existence__ | @r1c __@r1c+0.5* List and deposit slip__
- @r2 Deposited, never posted | @r2b Receivables: __@r2b+0.6 existence__ | @r2c __@r2c+0.4* List and postings__
- @r3 Taken before the list | @r3b Receivables: existence | @r3c __@r3c+0.3* Statements__
- @r4 Posted to the wrong customer | @r4b Receivables: __@r4b+0.3 accuracy__ | @r4c __@r4c+0.3* Names, statements__
--- @rec
# Then somebody __@rc1 reconciles the bank account__
[left 38]
image bank 1:1 w=460
[right]
list
- @rc2 They don't __@rc2+0.4 handle cash__
- @rc3 They don't __@rc3+0.2 post receivables__
text @rc4 In the books, and not in the bank? // __@rc4+1.4* It shows here__
--- @wo
# A write-off can __@ti3 hide a missing check__
tacct Lakeside Inn owes us
- left Invoice 2208 | 1,200
- @wo1 right __@wo1+0.4=yellow Write-off__ | 1,200
- @wo1b left (total) Balance | ((@wo1b+0.6 0))
text @wo2 No bill, so __@wo2+0.2 nobody calls__
text @wo3 Approval by somebody with __@wo4* no access to the cash // or to the customers' accounts__
```

Now turn it around. Start with a mistake, and ask [ti1] which control finds it. [r1] A check is listed, and never deposited. The books show cash that isn't there, [r1b] so cash fails existence. [r1c] The list and the deposit slip find it. [r2] A check is deposited, and never posted. Now receivables are too high, [r2b] and that's existence, too. [r2c] The list and the postings find it. [r3] A check is taken before the list. [r3b] Receivables are too high again, [r3c] and only the statements will tell. [r4] And the wrong customer? The total is right, and two balances aren't, [r4b] so that's accuracy. [r4c] Check the list name by name, or wait for the statements. [rec] Behind all of these, [rc1] somebody reconciles the bank account every month. [rc2] They don't handle cash, [rc3] and they don't post receivables. [rc4] If cash is in the books, and not in the bank, it shows up here. [wo] And watch for write-offs. A write-off can [ti3] hide a check that somebody took. [wo1] If somebody writes off Lakeside Inn's $1,200, [wo1b] the balance is zero. There's no bill to send, [wo2] and nobody calls. [wo3] So it needs approval from somebody who [wo4] can't get at the cash, or at the customers' accounts.

## Let the bank open the mail (lockbox)

```screen
# With __@ti1 a lockbox__, nobody here touches a check
svg h=330
<trail y="180" stops="l1 230, l2 790, l3 1350" />
<g data-at="l1"><picture name="mailbox" x="230" y="150" width="200" height="160" /></g>
<g data-at="l2"><picture name="bank" x="790" y="150" width="200" height="160" /></g>
<g data-at="l3"><picture name="report" x="1350" y="150" width="200" height="160" /></g>
<text x="230" y="250" text-anchor="middle">Checks go to</text><text x="230" y="300" text-anchor="middle" hl="l1+0.9">a box at the bank</text>
<text x="790" y="250" text-anchor="middle">The bank opens</text><text x="790" y="300" text-anchor="middle" hl="l2+0.9">and deposits them</text>
<text x="1350" y="250" text-anchor="middle">Polar Soap Co. gets</text><text x="1350" y="300" text-anchor="middle" hl="l3+0.9">a file of who paid</text>
text @el An electronic payment has __@el2* no check at all__
--- @left
# What is __@ti2 still ours to do__?
table The job | Before | With a lockbox
- @t1 Open the mail | Nell | __@t1+0.8 The bank__
- @t2 Make the deposit | Otto | __@t2+0.4 The bank__
- @t3 Apply the payments | Pearl | __@t3+0.4* Pearl__
- @t4 Compare | Hugo | __@t4+0.3* Hugo__
--- @back
# Remember those __@ti3 77,000__ returns and checks?
[left 38]
image mail-crates 1:1 w=480
[right]
list plain
- @k1 The payments: __@k2 over $1.2 billion__
- @k3 Mellon Bank paid __@k4 over $34 million__
small U.S. General Accounting Office, January 2003 // Department of Justice, June 28, 2007
--- @word
# Somebody __@k5b still has to compare__
buckets h=200
- @k5 ![letter] The bank says that it's done
  - @k5c (x@k5c) __@k5c+0.4=yellow Not a control__
- @k6 ![notes-check] What came in, and what was deposited
  - @k7 (v@k7) __@k7* A control__
```

There's still one weak spot: whoever opens the mail holds a check that nobody has written down. [ti1] A lockbox takes that away. [l1] Customers mail their checks to a box that the bank controls. [l2] The bank opens the mail, and deposits them. [l3] Then it sends Polar Soap a file that says who paid. [el] With an electronic payment, there's [el2] no check at all. [left] So what's [ti2] still ours to do? [t1] The bank opens the mail, [t2] and makes the deposit. [t3] But Pearl still has to apply each payment to the right customer, [t4] and Hugo still compares. [back] Remember [ti3] those 77,000 returns and checks? [k1] The payments came to more than [k2] $1.2 billion, [k3] and Mellon Bank paid more than [k4] $34 million in two settlements. [word] So with a lockbox, somebody [k5b] still has to compare. [k5] The bank's word that it's done [k5c] isn't a control. [k6] Comparing what came in with what was deposited [k7] is one.

## Cash over a counter (counter)

```screen
# Cash at a door has __@ti1 no envelope__
buckets h=200
- @a1 ![check] A check is missing
  - @a2 The customer is billed again, __@a2+0.9 and calls__
- @b1 ![cash] Cash isn't recorded
  - @b2 __@b2+0.3=yellow Nobody calls__
--- @tour
# So you need __@ti2 a second count__
[left 38]
image soap-tour 1:1 w=500
[right]
table Factory tours | Amount
- @e1 __@e2 90 visitors__ × $10 | @e3 ((@e3+0.6=black $900))
- @e4 Cash turned in | ((@e4+0.9 $870))
- (total) @e5 Short by | __@e5* 3 visitors__
text @e6 Now somebody asks, __@e6+0.6 on the same day__
--- @lot
# In 2004: __@ti3 a museum's parking lot__
[left 38]
image parking-booth 1:1 w=480
[right]
list plain
- @s1 A contractor's cashiers charged ((@s1+0.9 $12)) a car
- @s2 The count of the cars __@s2+0.8=yellow wasn't accurate__
- @s3 So nobody could __@s3+0.5=yellow compare it with the money__
text @sq A cashier could // "...__@sq+0.6=line pocket the money without detection__"
small Smithsonian Office of the Inspector General, // audit A-04-06, 2004
--- @lat
# Years later, __@lat1 a separate case__
[left 38]
image parking-lot 1:1 w=460
[right]
text @s4 After another contractor took over, // some of its employees stole parking fees
big @s5 __@s5+0.8* More than $1.3 million__, in about 3 years
small Smithsonian Office of the Inspector General, April 2013
--- @les
# Who counts __@les1 what should be there__?
[left 38]
image soap-tour 1:1 w=460
[right]
list
- (x@no) @no Not the person who __@no+0.5=yellow* holds the cash__
- (v@yes) @yes A machine, a ticket number, // or __@yes+1.6* somebody else__
```

And what if there's [ti1] no envelope? [a1] When a check goes missing, [a2] the customer gets another bill, and calls. [b1] When somebody pays cash at a door, and it's never recorded, [b2] nobody calls. [tour] So you need [ti2] a second count. [e1] Polar Soap gives factory tours, for $10 in cash. A turnstile counts [e2] 90 visitors, [e3] so there should be $900. [e4] The cashier turns in $870. [e5] That's short by 3 visitors. Maybe three children came in free. But [e6] somebody asks, on the same day. [lot] In 2004, the Smithsonian's inspector general looked at [ti3] a museum's parking lot. [s1] A contractor's cashiers charged $12 a car. [s2] The count of the cars wasn't accurate, [s3] so nobody could compare it with the money. The report said that a cashier could, quote, [sq] "pocket the money without detection." The museum agreed, and wrote new procedures. [lat] Years later, in [lat1] a separate case, [s4] some employees of another contractor stole parking fees. [s5] It was more than $1.3 million, in about three years. [les] So who should count [les1] what ought to be there? [no] Not the person who holds the cash. [yes] A machine can, or ticket numbers, or somebody else.

## Recap (recap)

```screen
# Recap: __@ti1 cash coming in__
recap
- @r1 :mail-open: The mail | __@r1b* List it, and stamp it__
- @r2 :split: The duties | __@r2b* Money one way, paper the other__
- @r3 :landmark: The bank | __@r3b* All of it, every day__
- @r4 :scale: Compare | __@r4b* List, deposit, postings__
- @r5 :phone: Statements | __@r5b* Find what the totals miss__
- @r6 :ticket: Cash at a door | __@r6b* A count by somebody else__
```

Let's put [ti1] it together. [r1] When the mail is opened, [r1b] list each check, and stamp it. [r2] Then [r2b] the money goes one way, and the paper goes the other. [r3] The bank gets [r3b] all of it, every day. [r4] Somebody with no part in it compares [r4b] the list, the deposit, and the postings. [r5] Statements to customers [r5b] find what those totals miss. [r6] And for cash at a door, [r6b] somebody else counts what should be there.

## Send-off (outro)

[links] So for any control over cash, ask two things: what could go missing here, and who would notice? [next] Next, controls over inventory and production, where what can go missing is a lot bigger than a check.
