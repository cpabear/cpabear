---
number: 2.1
title: The classified balance sheet: current or noncurrent?
subtitle: Where the line falls, and what moves across it
bear: scale
voice: Wren
spoken: shine
links: Balance Sheet: the chapter, practice questions, and a simulation
---

## Three years in a barrel (hook)

```screen
# A classified balance sheet __@ti1 sorts by time__
cards h=270
- @cu ![calendar] __@cu+0.3* Current__ ;; The year ahead
- @no ![hourglass] __@no+0.3 Noncurrent__ ;; Later than that
text @len A lender asks: can it __@lenb* pay next year's bills__?
--- @bf
# Not sold for years, and __@ti2 still current__
logo brown-forman
[left 38]
image whiskey-barrels 1:1 w=490
[right]
big @bf1 It ages most of its whiskey // __@bf1+1* three years or more__
list plain
- @bf2 In barrels: __@bf2+0.6 $1.6 billion__
text @bf3 "...we classify all barreled whiskey // as a __@bf4=line* current asset__."
small Brown-Forman's Form 10-K for fiscal 2026
```

A classified balance sheet takes what a company has, and what it owes, and [ti1] sorts it by time. [cu] Current means the year ahead, more or less, [no] and noncurrent is everything after that. [len] So a lender can see right away if the company will be able to pay [lenb] next year's bills. It sounds easy. [bf] But look at Brown-Forman, the company that makes Jack Daniel's. [bf1] It leaves most of its whiskey in barrels for three years or more. [bf2] On its 2026 balance sheet, there was about $1.6 billion of it. Is that current? [bf3] The company says yes, [bf4] all of it, [ti2] even what it won't sell for years. [title] In this video, you'll learn why. We'll find [line] where the line falls, then sort [assets liabs] assets and liabilities. After that come [refi covenant] two rules that move a debt across the line, [demand] loans that the bank can call, and [offset] when two debts can be netted. Then [matters] we'll see what one wrong answer does.

## Where the line falls (line)

```screen
# Two groups, __@ti1 on both sides__
table | Current | Noncurrent
- @a1 Assets | @cc! Cash, receivables, // inventory | @nn! Land, buildings, // patents
- @l1 Liabilities | @l2! Bills, wages, // __@l3 next year's installment__ | @l4! Bonds, // long-term notes
--- @un
# Banks often __@ti4 leave out the split__
[left 38]
image bank 1:1 w=470
[right]
big @un+0.6 An __@un1* unclassified__ balance sheet
list plain
- @un2 In __@un2+0.3 order of liquidity__: // what is closest to cash comes first
- @un3 The exam mostly tests __@un3+0.4* the classified one__
--- @cyc
# The operating cycle: __@ti2 cash back to cash__
cards h=200
- @c1 ![cash] Cash ;; Buys the wood
- @c2 ![bamboo-chairs] Inventory ;; Chairs, made // and sold
- @c3 ![invoice] Receivables ;; Customers // still owe it
- @c4 ![coins] Cash again ;; __@c4+0.5* One cycle__
--- @wh
# One year, or one cycle, __@ti3 if that is longer__
stack max=5 Panda Industries: its cycle is a few months
- @p1 green 1 __@p1+0.6* Current__ ;; One year
- @p1 gray 4 Noncurrent
stack max=5 A distiller: say its cycle is four years
- @d1 green 4 __@d1+0.6* Current__ ;; One cycle
- @d1 gray 1 Noncurrent
text @d2 So whiskey that needs three more years __@d2+0.5* is a current asset__
```

The split is [ti1] on both sides of the balance sheet. [a1] For assets, [cc] current means that you'll turn it into cash, sell it, or use it up soon. [nn] Land and buildings are noncurrent. [l1] For liabilities, [l2] it's what you have to settle soon, including [l3] next year's part of a long-term debt. [l4] The rest is noncurrent. [un] Banks often [ti4] leave out the split. [un1] That's called unclassified, [un2] and it lists things in order of liquidity, with what's closest to cash first. [un3] The exam mostly tests the classified one. [cyc] Now, how soon is soon? That depends on [ti2] the operating cycle. Take Panda Industries, which makes furniture. [c1] It pays cash for wood, [c2] and makes chairs. [c3] It sells them, and customers owe it money. [c4] Then they pay, and it's cash again. That whole trip is one cycle. [wh] So here's the line. It's one year from the balance sheet date, or one operating cycle, [ti3] if that's longer. [p1] Panda's cycle takes a few months, so it uses one year. [d1] A distiller's takes years. If it's four, everything inside those four years is current. [d2] That's why the barrels are.

## Assets that fool people (assets)

```screen
# This cash is __@ti1=yellow not current__
[left 38]
image locked-fund 1:1 w=490
[right]
big @s1 A sinking fund: __@s1+1 $50,000__
list plain
- @s2 Set aside for bonds __@s2+0.8 due in Year 9__
- @s3 It __@s3+0.4=yellow cannot pay__ next year's bills
- @s4 A __@s4+0.3* noncurrent investment__
--- @r0
# Look at __@ti2 what kind of receivable__ it is
cards h=230
- @r1 ![bamboo-chairs] Customers owe $80,000, // paid over 24 months ;; @r2 __@r2+0.3* All current__: its normal terms
- @o1 ![boss] An officer owes $40,000, // due in Year 5 ;; @o2 __@o2+0.3=yellow* Noncurrent__: a loan, not a sale
--- @t1
# Some things need __@ti5 no date at all__
[left 38]
image tax-return 1:1 w=470
[right]
big @t1+0.6 A deferred tax asset // __@t1b is a tax saving still to come__
list plain
- @t2 __@t2+0.3=yellow* Always noncurrent__
- @t3 So is a deferred tax __@t3+0.6 liability__
--- @ins
# One insurance policy, __@ti3 two answers__
cap @ins __@y0 Paid December 31: $36,000__, for __@y0b the next three years__
blocks 36 pace=0.05 ;; January, Year 3 | December, Year 5
- @y1 green 12
eq @y1 **$12,000** current | @y2 [q:**$24,000** noncurrent]
note @y3 It __@y3+0.4=yellow never turns into cash__ ;; It is current because next year's cost __@y4* is already paid__
--- @j
# One payment, and __@ti4 two debits__
journal December 31, Year 2
- @j1 Dr __@j1+0.2* Prepaid insurance__ | 12,000
- @j2 Dr __@j2+0.2 Long-term prepaid insurance__ | 24,000
- @j3 Cr __@j3+0.2 Cash__ | 36,000
text @j4 A year later, __@j4+0.4* another $12,000__ moves up to current
```

Start with assets, and the ones that fool people. [s1] Panda has $50,000 of cash in a sinking fund. [s2] It's set aside to pay off bonds in Year 9. [s3] So Panda can't use it for next year's bills, [ti1] and that means it isn't current, even though it's cash. [s4] It's a noncurrent investment. [r0] Receivables depend on [ti2] where they came from. [r1] Customers owe Panda $80,000, and they have 24 months to pay. [r2] It's all current anyway, because those are Panda's normal terms. [o1] A loan to an officer isn't normal business. There, only what's due within a year would count, [o2] and this one is due in Year 5. [t1] Then there's a deferred tax asset, which is [t1b] a tax saving that's still to come. For this one, you [ti5] don't even look for a date. [t2] It's always noncurrent, [t3] and so is a deferred tax liability. [ins] Now one that has [ti3] two answers. On December 31, [y0] Panda pays $36,000 for insurance that covers [y0b] the next three years. [y1] The first year is current, $12,000. [y2] The other two aren't. [y3] Insurance never turns into cash, but Panda [y4] won't have to pay for that year again. [j] So the entry has [ti4] two debits. [j1] Prepaid insurance, for the current part, [j2] and long-term prepaid insurance, for the rest. [j3] Then credit cash. [j4] Next December, another $12,000 moves up.

## What it has to settle (liabs)

```screen
# What does Panda Industries have to __@ti1 settle__?
cards h=250
- @ap ![bills] Accounts payable ;; __@ap+0.6 $45,000__
- @dep ![living-room] Customer deposits ;; __@dep+0.8 $15,000__, for // chairs still to come
- @div ![coins] A cash dividend ;; __@div+0.8 $5,000__, owed since // it was declared
--- @term
# Only the __@ti2 next installment__ is current
stack max=90 A $90,000 loan, paid back over three years
- @f1 green 30 __@f1+0.8 $30,000__ ;; June 30, Year 3
- @f2 gray 30 $30,000 ;; June 30, Year 4
- @f2 gray 30 $30,000 ;; June 30, Year 5
table Balance sheet, December 31, Year 2 |
- @f3 __@f3+0.3* Current portion__ of long-term debt | $30,000
- @f4 Long-term debt, __@f4+0.3 net of current portion__ | $60,000
--- @sf
# Due next year, and __@ti3 still noncurrent__
stack max=60 Bonds of __@sf0b $60,000__, at the __@sf0 end of Year 8__
- @sf1 green 50 __@sf1+0.8 $50,000__ ;; The sinking fund will pay it
- @sf2 gray 10 $10,000 ;; Cash will pay it
table | __@sf6* Paid with__ | So it is
- @sf3 $50,000 | A noncurrent asset | @sf4! __@sf4+0.2* Noncurrent__
- @sf5 $10,000 | __@sf5+0.3 Current assets__ | @sf5! Current
```

For liabilities, ask what Panda has to [ti1] settle within the year. [ap] Its bills, of course. [dep] Customer deposits, too, for chairs that it hasn't delivered yet. [div] And a cash dividend, from the day that it's declared. [term] Then there's a $90,000 loan, paid back over three years. [f1] The first $30,000 is due in June of Year 3, so it's current. [f2] The other two installments aren't. [f3] On the balance sheet, that's the current portion of long-term debt, [f4] and under noncurrent, what's left, $60,000. On the exam, [ti2] the usual wrong answers are all of it, and none of it. [sf] Now go back to those bonds. At [sf0] the end of Year 8, they'll be due within a year. Say that Panda owes [sf0b] $60,000, and the fund has only $50,000. [sf1] The fund will pay $50,000, [sf2] and ordinary cash will pay the other $10,000. [sf3] The fund isn't a current asset, so paying with it doesn't use up any. [sf4] That part [ti3] stays noncurrent. [sf5] Only the $10,000 is current. So don't just ask when a debt is due. Ask [sf6] what will pay it.

## Refinanced in time (refi)

```screen
# A new loan can __@ti1 pay the old one__
[left 38]
image note-swap 1:1 w=490 | @n0+0.8 Panda Industries
[right]
big @n0 A $100,000 note is due // __@n0+1.6 February 15__
list plain
- @nx It sounds __@nx+0.3=yellow current__
- @n1 It is not, with // __@n2* intent__ and __@n3* ability__
- @n4 A __@n4+0.4 long-term__ loan, shown __@n5+0.4* before // the statements are issued__
--- @tl
# Between year-end and __@ti2 the day of issue__
timeline pad=0 0..75
- @tl+0.4 0 December 31 ;; Year-end
- @t2 32 ^ __@t2+0.4 February 1__ ;; New five-year notes, $75,000
- @t3 46 February 15 ;; The old note is paid
- @t4 69 ^ __@t4+0.4* March 10__ ;; Statements are issued
stack max=100 The $100,000 note at December 31
- @t5 green 75 __@t5+0.6* $75,000__ ;; Noncurrent
- @t6 gray 25 $25,000 ;; Current
--- @or
# The order __@ti3 decides it__
table What it does | Noncurrent | Current
- @or1 Borrows $75,000, then pays the note | $75,000 | $25,000
- @or2 Pays with cash, then borrows $75,000 | ((@or3=black $0)) | ((@or4 $100,000))
text @or5 The cash was used up. The new loan only __@or5+1.2=yellow* fills it back up__.
--- @ma
# Due soon, and __@ti4 reported as long-term__
logo marriott
[left 38]
image mountain-hotel 1:1 w=470
[right]
big @ma1 Commercial paper: __@ma1+0.8 $1.2 billion__ // of __@mw short-term borrowing__
list plain
- @mx Usually due in __@mx+0.2=yellow 45 days or less__
- @ma2 Ability: __@ma2+0.6 a $4.5 billion bank facility__, // to December 2027
text @ma3 "...as long-term based on our // __@ma4=line* ability and intent__ to refinance..."
small Marriott International's Form 10-K for 2025
```

Two rules can move a debt across the line. The first is refinancing. [n0] Panda owes $100,000 on a note that's due on February 15, about six weeks after year-end. [nx] That sounds current. But it doesn't have to be, if [ti1] a new loan is going to pay it. [n1] Panda has to show two things: [n2] that it means to refinance, [n3] and that it's able to. [n4] The new loan has to be long-term, [n5] and Panda has to show all this before its statements are issued. [tl] So here's what Panda does. [t2] On February 1, it issues $75,000 of new five-year notes. [t3] Two weeks later, that money and $25,000 of its own cash pay off the old note. [t4] The statements come out on March 10, so [ti2] it's in time. [t5] $75,000 is noncurrent. [t6] The $25,000 that it paid with cash is still current. [or] Be careful with [ti3] the order. [or1] What if Panda had [or2] paid the whole note with cash first, and borrowed afterward? [or3] Then nothing is noncurrent, [or4] and all $100,000 is current. [or5] It used up its cash, and the new loan only filled it back up. [ma] A signed agreement can show the ability, too, if the lender can't easily walk away. Marriott does this. [ma1] At the end of 2025, it owed about $1.2 billion of commercial paper. That's [mw] money borrowed for a short time, and it usually comes due [mx] in 45 days or less. [ma2] But it has a bank facility of $4.5 billion, for almost two more years. [ma3] So it reports that debt [ti4] as long-term, because of its [ma4] ability and intent.

## A broken promise (covenant)

```screen
# A covenant is __@ti4 a promise in the loan__
[left 38]
image contract 1:1 w=480
[right]
big @c0 $120,000, __@c0+1.4 due in Year 7__
list plain
- @c1 Panda Industries promised: // debt __@c1+1* at most two times equity__
--- @c2
# One broken covenant moves __@ti1 the whole loan__
[left 54]
doc Bank loan agreement ;; Panda Industries
- @c2 Debt to equity, at most | __@c2+0.5 2.0__
- @c2b __@c2b+0.2=yellow* At December 31__ | 2.3
- @c3 If broken | __@c3+0.4 Bank can call it__
[right]
big @c4 All __@c4+0.3* $120,000__ // is current
list plain
- @c5 Even with every payment // __@c5+0.4 made on time__
--- @two
# Two things can __@ti2 save it__
[left 38]
image call-loan 1:1 w=490
[right]
list plain
- @w1 __@w1+0.2* A waiver__: the bank gives up // its right for __@w2 more than a year__
- @w3 __@w3+0.4* A grace period__: it can __@w4 probably // fix the problem__ in time
--- @wa
# Nine months is __@ti3=yellow not long enough__
timeline pad=0 0..18
- @wa year gray 0..12 Year 3
- @wa year gray 12..18 Year 4
- @wa+0.3 0 December 31 ;; The balance sheet date
- @lim 12 __@lim+0.4* One year later__
- @sh span gray 0..9 Waived until October 1
- @lo span row=2 green 0..15 Waived until April 1
```

The second rule goes the other way. [c0] Here's a bank loan of $120,000 that isn't due until Year 7. It has a covenant, [ti4] a promise that Panda has to keep. [c1] This one says that its debt can be at most two times its equity. [c2] So the limit is 2.0. [c2b] At year-end, the real number is 2.3, and the covenant is broken. [c3] That gives the bank the right to call the loan, and ask for all of it. [c4] So [ti1] all $120,000 is current, [c5] even if Panda never missed a payment. [two] Two things can [ti2] save it. [w1] One is a waiver. Before the statements are issued, the bank gives up that right [w2] for more than one year from the balance sheet date. [w3] The other is a grace period in the agreement, [w4] if it's probable that Panda will fix the problem in time. [wa] Watch the date on a waiver, [lim] because it has to run past one year. [sh] If the bank waives its right until October 1, that's only nine months, [ti3] so the loan is current. [lo] If it's until April 1 of Year 4, the loan stays noncurrent.

## What the bank can do (demand)

```screen
# A demand note is __@ti1 always current__
[left 38]
image banker 1:1 w=480 | @d0+0.6 The bank
[right]
big @d0 Payable __@d0+0.8* on demand__
list plain
- @d1 The bank has __@d1+0.3 never asked__
- @d2 The plan is to pay __@d2+0.4 over several years__
- @d3 Look at the __@d3+0.4* lender's rights__
--- @cl
# What if the bank __@ti2 gets worried__?
[left 38]
image audit 1:1 w=480
[right]
big @k4 A __@k4+0.4* subjective acceleration clause__
list plain
- @k5 The bank uses __@k5+0.4 its own judgment__
- @k6 There is __@k6+0.3 no ratio__ to test
- @k7 The clause alone __@k7+0.6* changes nothing__
--- @kt
# Will the bank __@ti3 use the clause__?
table | The loan is | In the notes
- @k1 Likely: losses, or short of cash | @k1b! __@k1b+0.2* Current__ |
- @k2 Somewhere in between | @k2b! __@k2b+0.2 Noncurrent__ | @k2c! __@k2c+0.2* Disclosed__
- @k3 Remote: the company is strong | @k3b! __@k3b+0.2 Noncurrent__ | @k3c! Nothing
```

So what matters is what the bank has the right to do, and that settles two more kinds of loan. [d0] First, a note that's payable on demand. [d1] The bank may never have asked for the money, [d2] and Panda may plan to pay it over several years. [d3] It doesn't matter. The bank could ask tomorrow, [ti1] so the whole note is current. [cl] Second, some loans let the bank call them if [ti2] it gets worried about the borrower. [k4] That's a subjective acceleration clause. [k5] It's up to the bank's own judgment, [k6] with no ratio to test. [k7] The clause alone doesn't make a loan current. [kt] What counts is how likely it is that the bank will [ti3] use it. [k1] If Panda keeps losing money, or runs short of cash, it's likely, [k1b] and the loan is current. [k3] If it's remote, [k3b] the loan stays noncurrent, [k3c] with nothing to disclose. [k2] In between, [k2b] it's noncurrent, [k2c] and the clause goes in the notes.

## Two debts, one number? (offset)

```screen
# Can it __@ti1 show only $35,000__?
[left 38]
image two-debts 1:1 w=490
[right]
list plain
- @of1 Panda Industries owes // __@of1+1 $45,000__ for wood
- @of2 Polar Co. owes // __@of2+0.8 $10,000__ for chairs
- @of3 The rule: __@of3+0.4* show both__
--- @four
# Netting takes __@ti2 all four__ of these
list numbers
- @q1 Each owes the other __@q1+0.6 a known amount__
- @q2 The company has __@q2+0.4 the right__ to net them
- @q3 It __@q3+0.4=yellow* intends__ to do that
- @q4 __@q4+0.3 The law__ would enforce it
text @q5 It will pay and collect separately, so __@q5+1* both amounts stay__
text @q6 __@q6+0.3 An overdraft__ at one bank __@q7 cannot hide__ in another
```

One more question. [of1] Panda owes Polar $45,000 for wood. That's its accounts payable. [of2] But Polar bought chairs, too, so it owes Panda $10,000. Can Panda just [ti1] show the difference? [of3] Normally, no. You show both, so readers see what it has and what it owes. [four] One number instead of two is called netting, and it takes [ti2] all four of these. [q1] Each one owes the other a known amount. [q2] Panda has the right to set one against the other. [q3] It intends to. [q4] And the law would enforce that right. [q5] Panda pays its bills and collects its money separately, so it fails the third one, and both amounts stay. [q6] An overdraft, which is a bank account below zero, works the same way. [q7] You can't hide it in your balance at another bank.

## What one wrong answer does (matters)

```screen
# Everything on the __@ti1 current side__
[left 48]
table tight Current assets |
- @m1 Cash | $48,000
- @m1b Customers | 80,000
- @m1c Inventory | 100,000
- @m1d Prepaid insurance | 12,000
- (double) @m2 Total | __@m2+0.4 $240,000__
[right]
table tight Current liabilities |
- @m3 Accounts payable | $45,000
- @m3b Deposits and dividend | 20,000
- @m3c Loan installment | 30,000
- @m3d Rest of the note | 25,000
- @m4 __@m4+0.3=yellow* The bank loan__ | 120,000
- (double) @m5 Total | __@m5+0.5 $240,000__
--- @er
# The usual error: the loan is __@ti2=yellow left in noncurrent__
table | Wrong | Right
- @e1 Current liabilities | @e1! $120,000 | @e2! $240,000
- @e3 Working capital | @e3! $120,000 | @e4! ((@e4+0.4 $0))
- @e5 Current ratio | @e5! 2.0 | @e6! ((@e6+0.4 1.0))
--- @e7
# Nothing else __@ti3 would warn you__
[left 38]
image magnifier 1:1 w=480
[right]
list plain
- @e7+0.4 Total liabilities: __@e7+0.8 the same__
- @e9 Net income: __@e9+0.4 the same__
- @e8 One debt __@e8+0.4* changed places__
```

So put [ti1] everything that's current together. [m1] There's the cash, [m1b] what customers owe, [m1c] the inventory, [m1d] and a year of insurance. [m2] That's $240,000. [m3] Then the bills, [m3b] the deposits and the dividend, [m3c] the installment, [m3d] and the rest of that note. [m4] And the bank loan, with its broken covenant. [m5] That's $240,000 as well. [er] Now make the usual mistake, and leave that loan [ti2] in noncurrent. [e1] Current liabilities come to only $120,000, [e2] and not $240,000. [e3] Working capital, which is current assets minus current liabilities, looks like $120,000. [e4] It's really zero. [e5] The current ratio, which is one divided by the other, looks like 2.0. [e6] It's really 1.0. [e7] Total liabilities don't change, [e9] and neither does net income, so nothing else [ti3] would warn you. [e8] One debt changed places, and Panda went from comfortable to tight.

## The whole thing on one screen (recap)

```screen
# Which side of the line?
recap
- @r1 :calendar-days: The line | @r1 One year, or __@r1+1.2* one cycle if longer__
- @r2 :hand-coins: Customers | @r2 Current __@r2+0.6* on normal terms__
- @r3 :piggy-bank: A sinking fund | @r3 __@r3+0.6=yellow* Noncurrent__, and so is // the debt that it pays
- @r4 :split: Long-term debt | @r4 Only __@r4+0.6* the next installment__
- @r5 :refresh-cw: Refinanced in time | @r5 Noncurrent, __@r5+0.6* up to that amount__
- @r6 :phone-call: The lender can call it | @r6 __@r6+0.8=yellow* Current__, all of it
```

Here's the whole thing. [r1] The line is one year, or one operating cycle if that's longer. [r2] What customers owe on normal terms is current. [r3] A sinking fund isn't, and neither is the debt that it's going to pay. [r4] For long-term debt, only the next installment is current. [r5] A debt that's refinanced in time is noncurrent, up to the amount of the new loan. [r6] And if the lender has the right to call it, it's current, all of it.

## Where to go next (outro)

[links] So when you see a debt, don't stop at the due date. Ask who can call it, and what will pay it. [next] In the next video, we'll move to the income statement, and build it two ways from the same numbers. [date] Try explaining today's idea to somebody before then.
