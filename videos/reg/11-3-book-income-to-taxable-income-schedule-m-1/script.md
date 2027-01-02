---
number: 11.3
title: From book income to // taxable income: Schedule M-1
subtitle: A form that explains, a line at a time, why the two are different
bear: checklist
voice: Brendon
spoken: shine
---

## One page between two incomes (hook)

```screen
# What is __@ti1 Schedule M-1__?
[left 38]
image tax-return 1:1 w=480
[right]
big @sm A short part of Form 1120, // __@sm2 a corporation's tax return__
list plain
- @st Starts with __@st+0.4 net income on the books__
- @en Ends with __@en+0.4 taxable income__
- @wy Says __@wy2* why they are different__
--- @am
# How big can __@ti2 the difference__ be?
logo amazon
[left 38]
image packages 1:1 w=480
[right]
table United States, 2025 | Billions
- @am1 Income before income taxes | ((@am2=black $89.5))
- @am5 At 21%, the tax would be | ((@am6=black $18.8))
- @am3 Current federal income tax expense | ((@am4 $1.2))
small Rounded, from Amazon's annual report for 2025. The $18.8 is our arithmetic.
--- @ex
# Amazon __@ti3 explains the gap__
logo amazon
big @q1 "Our U.S. taxable income is __@q1b=line reduced by accelerated depreciation deductions__"
list plain
- @cr Then __@cr+0.2* tax credits__ took some of the tax away
- @df Another __@df+0.2 $11.1 billion__ of federal tax was deferred
- @m3 A company this size files __@m3b Schedule M-3__, a longer form
small Amazon's annual report for 2025
```

Schedule M-1 [sm] is a short part of Form 1120, [sm2] a corporation's tax return. [st] It starts with the net income on the company's books. [en] It ends with taxable income. [wy] And every line between them [wy2] says why the two are different. So [ti1] it's a bridge, from one number to the other. [am] How big can [ti2] the difference be? [am1] In 2025, Amazon made [am2] $89.5 billion in the United States, before income taxes. [am5] At 21%, the tax would be about [am6] $18.8 billion. [am3] But the current part of its federal income tax expense was [am4] $1.2 billion. [ex] That's not a mistake, and [ti3] Amazon explains it. [q1] It says that its taxable income is [q1b] "reduced by accelerated depreciation deductions." [cr] Then tax credits took away some of the tax, [df] and another $11.1 billion was deferred. [m3] A company this big files [m3b] a longer form, Schedule M-3. The short one works the same way, so let's learn that. [title] In this video, we'll learn [rule] one rule that works on every line. Then we'll fill in the form for a small company: [tax] its own income tax, [gaps] a loss and an early payment, [five] some expenses, and [less] what comes off. That gets us to [last] taxable income. We'll finish with [good] an item that needs two lines, and [who] who files the form.

## One rule for every line (rule)

```screen
# The company __@ti1 makes drums__
[left 38]
image drum-shop 1:1 w=500
[right]
big @pa Panda Industries, 2026
list plain
- @pa1 Net income on its books: __@pa2* $306,000__
- @pa3 After its expenses, and __@pa4 its own income tax__
- @pa5 On __@pa5b line 1__, the first line of the form
--- @gr
# __@ti2 Who counted it__?
table | On the books only | On the return only
- @g1 Income | @g1b __@g1b+0.2=yellow* Take it away__ | @g2 __@g2b* Add it__
- @g3 An expense | @g3b __@g3b+0.2* Add it back__ | @g4 __@g4b=yellow* Take it away__
text @g5 You are changing the books' number __@g5b into the return's number__
--- @fm
# The form has __@ti3 two halves__
buckets h=190
- @ad ![ledger] __@ad+0.2 Lines 2 to 5: add__
  - @ad1 Expenses on the books only
  - @ad2 Income on the return only
- @su ![tax-return] __@su+0.2 Lines 7 and 8: take away__
  - @su1 Income on the books only
  - @su2 Deductions on the return only
```

Here's our company. [pa] Panda Industries [ti1] makes drums. [pa1] In 2026, the net income on its books is [pa2] $306,000. [pa3] That's after all of its expenses, and also after [pa4] its own income tax. [pa5] And it goes on [pa5b] line one. [gr] From here, we have to change the books' number into the return's number, and for each item you only ask [ti2] who counted it. [g1] Take income first. If only the books counted it, [g1b] take it away. [g2] If only the return counts it, [g2b] add it. [g3] Now an expense. If only the books took it, it already made our number smaller, [g3b] so add it back. [g4] And if only the return takes it, [g4b] take it away. [g5] Each time, you're [g5b] moving toward the return. [fm] The form follows [ti3] the same idea, in two halves. [ad] You add on lines two to five: [ad1] expenses that only the books took, [ad2] and income that only the return counts. [su] You take away on lines seven and eight: [su1] income that only the books counted, [su2] and deductions that only the return takes.

## The tax itself comes first (tax)

```screen
# Net income is what is left __@ti1 after the tax__
stack @bt max=390000 Panda Industries, before federal income tax: __@bt2 $390,000__
- @ni gray 306000 __@nif $306,000__ ;; Net income, on line 1
- @ta green 84000 __@taf* $84,000__ ;; Federal income tax
text @nd The tax return __@nd+0.4=yellow does not deduct__ federal income tax, so __@nd2* add it back__
--- @cu
# Line 2 takes __@ti2 both parts__ of the tax
table Federal income tax on the books | 2026
- @cu1 Current, for this year's return | __@cu1b $73,500__
- @cu2 Deferred, to be paid later | __@cu2b 10,500__
- (total) @cu3 Line 2, added back | ((@cu3b $84,000))
--- @tr
# Read __@ti3=yellow where the question starts__
buckets h=200
- @t1 ![ledger] __@t1+0.4 Net income__
  - @t2 The tax is __@t2+0.4 already taken off__
  - @t3 __@t3+0.2* Add it back__
- @t4 ![report] __@t4+0.3 Income before tax__
  - @t5 The tax was __@t5+0.3 never taken off__
  - @t6 __@t6+0.3=yellow* Nothing to add__
```

Line two is the company's own federal income tax. [bt] Before that tax, Panda made [bt2] $390,000. [ta] The tax on its books was [taf] $84,000. So [ti1] after the tax, [ni] its net income was [nif] $306,000. [nd] But a corporation can't deduct its federal income tax on its tax return. Only the books took it, so [nd2] add it back. [cu] And add back [ti2] both parts. [cu1] The current part is for this year's return, and it's [cu1b] $73,500. [cu2] The deferred part is the tax that will be paid later, and it's [cu2b] $10,500. [cu3] Together, that's [cu3b] $84,000. [tr] This is also where the exam likes to set a trap, so read [ti3] where the question starts. [t1] If it gives you net income, [t2] the tax has already been taken off, [t3] so you add it back. [t4] If it gives you income before tax, [t5] the tax was never taken off, [t6] so there's nothing to add.

## A loss, and an early payment (gaps)

```screen
# Line 3: a loss that __@ti1 has to wait__
[left 38]
image share-drop 1:1 w=480
[right]
big @lo Lost __@lo2 $10,000__ on shares // in a guitar maker
list plain
- @lo3 The books __@lo3+0.4 take it now__
- @lo4 The return needs __@lo4b* a capital gain__ to use it against
- @lo5 It can go back __@lo5+0.4 3 years__, and then forward __@lo6 5__
--- @ba
# Line 4: money that __@ti2 came early__
[left 38]
image marching-band 1:1 w=500
[right]
big @ba1 A school band paid __@ba2 $15,000__ // in December
list plain
- @ba3 The drums are delivered __@ba3b in March__
- @ba4 The books __@ba4+0.4 wait until then__
- @ba5 The return counts it __@ba5b* when it is paid__
- @ba6 Panda Industries __@ba6b=yellow has not chosen__ to wait a year
--- @nx
# Next year, it __@ti4 goes the other way__
table The band's money | 2026 | 2027
- @nx1 On the books | 0 | $15,000
- @nx2 On the return | $15,000 | 0
- (total) @nx3 On Schedule M-1 | @nx3 __@nx3b Add $15,000__ ;; line 4 | @nx4 __@nx4b=yellow* Take away $15,000__ ;; line 7
--- @fo
# The form __@ti3 so far__
doc Schedule M-1 ;; Panda Industries, 2026
- 1. Net income on the books | __@fo1 $306,000__
- 2. Federal income tax | __@fo2 84,000__
- @fo3 3. Capital losses over capital gains | __@fo3+0.5 10,000__
- @fo4 4. Income not on the books yet | __@fo4+0.5 15,000__
```

Line three is for capital losses. [lo] Panda sold some shares that it owned in a guitar maker, and lost [lo2] $10,000. [lo3] The books take the loss now. [lo4] But on its return, a corporation can use a capital loss only against [lo4b] a capital gain, and this year, it has none. So the loss [ti1] has to wait. [lo5] It can go back three years, and then forward [lo6] five. For now, add it back. [ba] Line four is income that the return counts first. [ba1] In December, a school band paid Panda [ba2] $15,000 for drums. That's [ti2] early, because [ba3] they'll be delivered [ba3b] in March, [ba4] and the books wait until then. [ba5] The return counts the money [ba5b] when it's paid. [ba6] Panda could have chosen to wait until next year, but [ba6b] it didn't. So add it. [nx] Next year, this one [ti4] goes the other way. [nx1] The drums are delivered, so the books have $15,000 of income, [nx2] but the return already counted it. [nx3] So this year, [nx3b] you add it on line four, [nx4] and next year, you [nx4b] take it away on line seven. [fo] Here's the form [ti3] so far. Line one is [fo1] the net income, and line two is [fo2] the tax. Then there's [fo3] the $10,000 loss on line three, and [fo4] the band's $15,000 on line four.

## Expenses that only the books took (five)

```screen
# Line 5: __@ti1 three expenses__ to add back
cards h=270
- @me ![drum-lunch] Business meals ;; __@me2 $10,000__, half of the cost
- @li ![insurance] Life insurance ;; __@li2 $8,000__, paid for the officers
- @lb ![statehouse] Lobbying ;; __@lb2 $4,000__, all of it
--- @hf
# For meals, add back __@ti2 only the half__
stack @hf max=20000 Lunches with music store owners: __@hf1 $20,000__
- @hf2 gray 10000 $10,000 ;; The return __@hf2+0.4 deducts it__, too
- @hf3 green 10000 $10,000 ;; __@hf3b* On line 5__
--- @sx
# Line 6 adds up __@ti3 everything so far__
doc Schedule M-1 ;; Panda Industries, 2026
- 1. Net income on the books | $306,000
- 2. Federal income tax | 84,000
- 3. Capital losses over capital gains | 10,000
- 4. Income not on the books yet | 15,000
- @sx5 5. Expenses not deducted on the return | __@sx5b 22,000__
- (total) @sx6 6. Lines 1 to 5, added up | __@sx6b $437,000__
--- @ns
# There is __@ti4=yellow no line for state income tax__
buckets h=200
- @s1 ![statehouse] __@s1 State income tax__
  - @s2 On the books: __@s2+0.2 an expense__
  - @s3 On the return: __@s3+0.3* a deduction__
- @s4 ![government] __@s4+0.2 Federal income tax__
  - @s4+0.6 On the books: an expense
  - @s5 On the return: __@s5+0.3=yellow* never deducted__
```

Line five is for expenses that the books took, and the return won't. [ti1] Panda has three. [me] Business meals, [me2] $10,000. [li] Life insurance on its officers, [li2] $8,000. If one of them dies, the company collects, so it can't deduct the premiums. [lb] And lobbying, [lb2] $4,000, for more music in schools. [hf] Look again at the meals. Panda spent [hf1] $20,000 on lunches with music store owners. The books took all of it. [hf2] The return deducts half, [hf3] so [ti2] only the other half goes [hf3b] on line five. [sx] Now put them on the form. [sx5] The meals, the insurance, and the lobbying add up to [sx5b] $22,000, on line five. [sx6] And line six adds up [ti3] everything so far, the net income included. That's [sx6b] $437,000. [ns] Did you notice what isn't here? [ti4] There's no line for [s1] state income tax. [s2] It's an expense on the books, [s3] and the return deducts it, too. The two sides agree, so leave it alone. [s4] Federal income tax is different. The return [s5] never deducts it, so that one gets added back.

## What comes off (less)

```screen
# Line 7: interest that is __@ti1 never taxed__
[left 38]
image bandstand 1:1 w=500
[right]
big @bo City bonds paid __@bo2 $12,000__
list plain
- @bo3 The town built __@bo3b a bandstand__
- @bo4 The books have __@bo4+0.4 the income__
- @bo5 The return leaves it out, so __@bo5b* take it away__
--- @mc
# Line 8: only __@ti2 the extra depreciation__
[left 38]
image drum-machine 1:1 w=480
[right]
big @mc1 A machine for __@mc2 $90,000__
table Depreciation for 2026 | Amount
- @mc3 On the return, at 100% | $90,000
- @mc4 On the books | 15,000
- (total) @mc5 Line 8 | ((@mc6 $75,000))
--- @ny
# The next year, the machine is __@ti4 on line 5__
table Depreciation for 2027 | Amount
- @ny1 On the return | 0
- @ny2 On the books | $15,000
- (total) @ny3 Line 5, __@ny3b* added back__ | ((@ny4 $15,000))
text @ny5 Look at which side is bigger __@ny5b this year__, not at the name of the item
--- @nn
# Lines 7 and 8 __@ti3 come off together__
doc Schedule M-1 ;; Panda Industries, 2026
- 6. Lines 1 to 5, added up | __@nn6 $437,000__
- @nn7 7. Income not on the return | __@nn7+0.6 12,000__
- @nn8 8. Deductions not on the books | __@nn8+0.6 75,000__
- (total) @nn9 9. Lines 7 and 8, added up | __@nn9b $87,000__
```

Now the second half, which comes off. [bo] Line seven is interest from city bonds, [bo2] $12,000. [bo3] The town used that money to build [bo3b] a bandstand. [bo4] The books have the interest as income, but it's [ti1] never taxed. [bo5] The return leaves it out, so [bo5b] take it away. [mc] Line eight is depreciation. [mc1] In 2026, Panda bought a machine that cuts drum shells, for [mc2] $90,000. [mc3] The return deducts all of it this year, [mc4] and the books take $15,000. That much is already in our number. So line eight gets [ti2] only the extra, [mc5] and that's [mc6] $75,000. [ny] In 2027, the machine moves. [ny1] The return has nothing left to deduct, [ny2] but the books still take $15,000. [ny3] Now it's an expense that only the books have, so it's [ti4] on line five, and [ny3b] you add back [ny4] $15,000. [ny5] So don't learn that depreciation always comes off. Look at which side is bigger [ny5b] this year. [nn] Back to the form. Line six left us at [nn6] $437,000. [nn7] Line seven is the $12,000 of interest, [nn8] and line eight is the $75,000 of depreciation. [ti3] [nn9] Together, on line nine, they take away [nn9b] $87,000.

## The last line (last)

```screen
# The last line is __@ti1 taxable income__
bridge h=440 $ max=470000
- @e1 (start) Line 1: net income | ((@e1b=black 306000))
- @e2 Line 2: // federal tax | ((@e2b +84000))
- @e3 Lines 3 to 5: // added | ((@e3b +47000))
- @e4 Lines 7 and 8: // taken away | ((@e4+0.4 -87000))
- @e5! (total) Line 10: // taxable income | ((@e5+0.3 350000))
--- @wr
# Three mistakes, and __@ti2=yellow the answers they give__
table If your answer is | You probably
- @w1 ((@w1+0.4=black $266,000)) | @w1b Forgot to __@w1b+0.4=yellow add back the tax__
- @w2 ((@w2+0.4=black $374,000)) | @w2b __@w2b+0.2=yellow Added the interest__, instead of taking it away
- @w3 ((@w3+0.4=black $500,000)) | @w3b __@w3b+0.2=yellow Added the depreciation__, instead of taking it away
--- @db
# The wrong direction __@ti4 counts twice__
table Added, instead of taken away | Amount | Off by
- @db1 The interest | $12,000 | ((@db1b=black $24,000))
- @db2 The depreciation | 75,000 | ((@db2b=black 150,000))
text @db3 Off by double an amount on the form? __@db3b* Check that line__
--- @af
# Two deductions __@ti3 come after line 10__
cards h=270
- @af1 ![shares] Dividends-received deduction ;; For dividends __@af1b from another corporation__
- @af2 ![calendar] Net operating loss deduction ;; For __@af2b losses from earlier years__
text @af3 __@af3b=yellow* Never put them__ on Schedule M-1
```

Let's see the whole trip. [e1] We started with [e1b] $306,000 of net income. [e2] The federal tax added [e2b] $84,000, [e3] and lines three to five added [e3b] $47,000. [e4] Then $87,000 came off. [e5] That leaves $350,000, and [ti1] that's line ten, taxable income. [wr] The exam usually offers you [ti2] some wrong answers, too. [w1] $266,000 means that you [w1b] forgot to add back the federal tax. [w2] $374,000 means that you [w2b] added the bond interest. And [w3] $500,000 means that you [w3b] added the depreciation. [db] Those last two are the same mistake. The amount is right, and the direction is wrong, and that [ti4] counts twice. [db1] Adding the interest puts you off by [db1b] $24,000, [db2] and adding the depreciation, by [db2b] $150,000. [db3] So if you're ever off by double an amount on the form, [db3b] check that line first. [af] One more thing about line ten. [ti3] Two deductions come after it. [af1] The dividends-received deduction, for a corporation that gets dividends [af1b] from another corporation. [af2] And the net operating loss deduction, for [af2b] losses from earlier years. [af3] They're real deductions, but you'll [af3b] never put them on Schedule M-1.

## One item, on two lines (good)

```screen
# Buying a business adds __@ti1 goodwill__
[left 38]
image cymbals 1:1 w=480
[right]
big @cy In January 2027, Panda Industries // buys a small cymbal maker's assets
list plain
- @cy2 It pays for __@cy2+0.5 $300,000 of goodwill__
- @cy3 The return deducts it __@cy3b* over 15 years__, // or $20,000 a year
- @cy4 The books __@cy4b wait for a loss in value__
--- @tw
# In 2029, goodwill is on __@ti2* two lines__
table Goodwill in 2029 | Line | Amount
- @tw1 The loss in value, on the books only | @tw2 5, added | +$120,000
- @tw3 One year of the 15, on the return only | @tw4 8, taken away | -20,000
- (total) @tw5 Together | | ((@tw5b +$100,000))
small A private company may choose to amortize goodwill on its books
```

Some items need two lines, and [ti1] goodwill is the one to know. [cy] In January 2027, Panda buys all the assets of a small cymbal maker, [cy2] and $300,000 of the price is goodwill. [cy3] The return deducts that [cy3b] over 15 years, $20,000 a year. [cy4] Panda's books don't do that. They only take an expense [cy4b] if the goodwill loses value. [tw] Now say that in 2029, it does, [tw1] and the books take a loss of $120,000. The return doesn't allow that, [tw2] so add it back, on line five. [tw3] And the return still has its $20,000, which isn't on the books, [tw4] so take that away, on line eight. [tw5] Together, that's [tw5b] $100,000 more taxable income, from one item, [ti2] on two lines.

## Which form a company files (who)

```screen
# __@ti1 The size of the company__ picks the form
fork
- @f1 Does it have $250,000 or more // in __@f1b receipts or assets__? | @f1n No > It can skip Schedule M-1
- @f2 Does it have $10 million or more // in __@f2b* total assets__? | @f2n No > Schedule M-1
- @f3 (end) Schedule M-3
text @f4 Count total assets on __@f4b* the last day of the year__
--- @m3
# Schedule M-3 also asks __@ti2 which kind it is__
table Panda Industries, 2026 | Books | Temporary | Permanent | Return
- @m31 Depreciation | ((@m31a=black $15,000)) | ((@m31b $75,000)) | 0 | ((@m31c=black $90,000))
- @m32 Business meals | 20,000 | 0 | ((@m32b -$10,000)) | 10,000
```

So who files Schedule M-1? [ti1] It depends on size. [f1] If a corporation has less than $250,000 of receipts, [f1b] and less than $250,000 of assets, [f1n] it can skip this part. [f2] After that, look only at [f2b] total assets. [f2n] Under $10 million, it's Schedule M-1. [f3] At $10 million or more, it's Schedule M-3, [f4] and you count on [f4b] the last day of the year. [m3] Schedule M-3 does the same job, but it also asks [ti2] which kind of difference it is. [m31] Panda's depreciation goes from [m31a] $15,000 to [m31c] $90,000, and the [m31b] $75,000 between them is temporary. [m32] Its meals go from $20,000 to $10,000, and [m32b] that difference is permanent.

## On one screen (recap)

```screen
# From __@ti1 net income__ to __@ti2 taxable income__
recap
- @r1 :landmark: Federal income tax on the books | Line 2, __@r1b* add all of it__
- @r2 :circle-plus: Expenses on the books only | __@r2b* Add them back__
- @r3 :wallet: Income on the return only | __@r3b* Add it__
- @r4 :circle-minus: Income on the books only | __@r4b=yellow* Take it away__
- @r5 :cog: Deductions on the return only | __@r5b=yellow* Take away the extra__
- @r6 :flag: What comes after line 10 | Dividends received, // __@r6b and old losses__
```

Here's the whole form. It goes from [ti1] net income on the books, to [ti2] taxable income. [r1] First, the federal income tax on the books. [r1b] Add back all of it, current and deferred. [r2] For expenses that only the books took, [r2b] add them back. [r3] For income that only the return counts, [r3b] add it. [r4] For income that only the books counted, [r4b] take it away. [r5] For deductions that only the return takes, [r5b] take away the extra. [r6] And two deductions wait until after line ten: the one for dividends received, [r6b] and the one for old losses.

## Where to go next (outro)

[links] You can now take a company from its books to its tax return. [next] In the next video, nobody has made the list yet. We'll read a trial balance, and find the differences ourselves. [date] Try explaining today's idea to somebody before then.
