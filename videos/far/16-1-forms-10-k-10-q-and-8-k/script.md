---
number: 16.1
title: Forms 10-K, 10-Q, // and 8-K
subtitle: What a public company files, and when
bear: checklist
voice: Reece
spoken: shine
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## Three forms for investors (hook)

```screen
# A public company __@ti1 keeps investors informed__
[left 38]
image three-folders 1:1 w=480
[right]
list plain
- @k __@k1 Form 10-K__ // Once a year
- @q __@q1 Form 10-Q__ // After a quarter
- @e __@e1* Form 8-K__ // When something big happens
--- @bh
# Some news __@ti2* cannot wait__ for a report
logo berkshire-hathaway
timeline 0..4 pad=170
- @b0 0 Sunday ;; __@b0b The board votes__
- @b1 1 Monday ;; 1
- @b2 2 Tuesday ;; 2
- @b3 3 Wednesday ;; 3
- @b4 4 Thursday ;; __@b4b* 4: 8-K filed__
text @bh1 A new chief executive, from January 1, 2026
small Berkshire Hathaway, Form 8-K filed May 8, 2025, Item 5.02
```

A public company has to [ti1] keep its investors informed, and it does that with three forms. [k] There's [k1] the 10-K, once a year. [q] There's [q1] the 10-Q, after a quarter. [e] And there's [e1] the 8-K, for when something big happens. [bh] Some news [ti2] can't wait. In May 2025, Berkshire Hathaway chose [bh1] a new chief executive, to take over from Warren Buffett. [b0] The board [b0b] voted on a Sunday. [b1] Monday, [b2] Tuesday, [b3] Wednesday. [b4] And on Thursday, the fourth business day, it [b4b] filed an 8-K. [title] In this video, we'll look at [forms] who makes the rules, and at [size deadlines] how a company's size decides its deadlines. Then we'll open [annual] the 10-K, [quarterly] the 10-Q, [interim beans] and a quarter's numbers. And at the end, we'll count [current] those four days.

## Who makes the rules (forms)

```screen
# Grizzly Inc. is __@ti1 a public company__
[left 44]
image roastery 3:2 w=620
[right]
list plain
- @g1 It __@g1b roasts coffee__
- @g2 Anybody can // __@g2b buy its shares__
- @g3 Under the __@g3a Securities Exchange // Act of 1934__, it must // __@g3b* file with the SEC__
--- @two
# __@ti2 Two groups__ write the rules
buckets h=190
- @fa ![law-books] FASB: how to // __@fa1* do the accounting__
  - @fa2 Financial Accounting // Standards Board
- @se ![government] SEC: what to report, // __@se1* and when__
  - @sx __@sx1 Regulation S-X__: the statements
  - @sk __@sk1 Regulation S-K__: everything else
--- @yr
# One year __@ti3 of filings__
timeline 0..12 pad=150
- @y0 0 January 1
- @y1 2.5 10-K ;; Last year
- @y2 4.35 10-Q ;; Quarter 1
- @y3 7.3 10-Q ;; Quarter 2
- @y4 10.3 10-Q ;; Quarter 3
- @y6 8.6 ^ 8-K ;; Big news
- @y0 12 December 31
text @y5 The 10-K covers the fourth quarter, so it has __@y5b=yellow* no 10-Q__
```

Let's follow Grizzly Inc. It [g1] [g1b] roasts coffee, and it's [ti1] a public company. [g2] Anybody can [g2b] buy its shares, [g3] so under the [g3a] Securities Exchange Act of 1934, it has to [g3b] file periodic reports with the SEC. [two] Who writes the rules? [ti2] Two groups. [fa] The FASB decides how to [fa1] do the accounting. [fa2] The SEC has legal authority to set those rules, too, but relies on the FASB. [se] What the SEC sets is what companies report, [se1] and when. [sx] [sx1] Regulation S-X covers the financial statements, [sk] and [sk1] Regulation S-K covers everything else, like the business and its risks. [yr] Look at [ti3] one year. [y0] Grizzly's year ends December 31. [y1] In March, it files a 10-K for last year, [y2] then 10-Qs after the first quarter, [y3] the second, [y4] and the third. [y5] The fourth quarter has [y5b] no 10-Q, because the next 10-K covers it. [y6] And an 8-K comes whenever big news hits.

## How big is the company? (size)

```screen
# Size means __@ti1* public float__
buckets h=190
- @f1 ![shareholders] Grizzly Inc.'s stock // held by outsiders
  - @fn The SEC's word: __@fn1 nonaffiliates__
  - @f1b __@f1c* $500 million__
- @f2 ![board] Held by its officers // and directors
  - @f2b __@f2c=yellow $100 million__, not counted
text @f3 Measured on the last business day of __@f3b the second quarter__
--- @th
# That float gives you __@ti2 the category__
timeline 0..10 pad=0
- @c1 span gray 0..3 Non-accelerated
- @c2 span green 3..7 Accelerated
- @c3 span dark 7..10 Large accelerated
- @c1b 3 __@c1c $75 million__
- @c3b 7 __@c3c $700 million__
- @c4 5.8 ^ __@c4b* Grizzly Inc.__ ;; $500 million
--- @ex
# But look at __@ti3=yellow the revenue__, too
fork
- @x1 Is its revenue __@x1b under $100 million__? | @x1n No > Go by the float
- @x2 Is its float __@x2b under $700 million__? | @x2n No > Go by the float
- @x3 (end) Non-accelerated, __@x3b* even above $75 million__
--- @sm
# Two ways to be __@ti4 a smaller reporting company__
buckets
- @m1 One way
  - @m1 Revenue under __@m1b $100 million__
  - @m1c and a float under __@m1d $700 million__
- @m2 The other way
  - @m2 A float under __@m2b $250 million__
text @m3 It is allowed to __@m3b* report less__
```

A lot depends on size. For the SEC, size means [ti1] public float: the market value of common stock that [f1] outsiders hold. [fn] The SEC calls them [fn1] nonaffiliates. For Grizzly, that's [f1b] [f1c] $500 million. [f2] Officers and directors hold another [f2b] [f2c] $100 million, which doesn't count. [f3] You measure float once a year, at the end of [f3b] the second quarter. [th] That float gives you [ti2] the category. [c1] [c1b] Below [c1c] $75 million, a company is a non-accelerated filer. [c2] From there, it's accelerated. [c3] [c3b] And at [c3c] $700 million, it's a large accelerated filer. [c4] So [c4b] Grizzly, at $500 million, is an accelerated filer. [ex] Watch [ti3] the revenue, too. [x1] Is it [x1b] under $100 million? [x1n] If not, go by the float. [x2] And is the float [x2b] under $700 million? [x2n] [x3] If both hold, the company is a non-accelerated filer, [x3b] even above $75 million. [sm] That same test makes it [ti4] a smaller reporting company. [m1] One way: revenue under [m1b] $100 million, [m1c] and a float under [m1d] $700 million. [m2] The other way is a float under [m2b] $250 million, with any revenue. [m3] Either way, it's allowed to [m3b] report less.

## How long they have (deadlines)

```screen
# __@ti1 The biggest companies__ get the least time
columns h=430 max=90
- (legend) gray Days to file the 10-K, after the year ends
- @d1 Large accelerated | ((@d1b 60))
- @d2 Accelerated | ((@d2b=black 75))
- @d3 Non-accelerated | ((@d3b=black 90))
--- @tb
# The 10-Q has __@ti2 its own days__
table Filer | 10-K | 10-Q
- @t1 Large accelerated | 60 days | ((@t1b=black 40 days))
- @t2 __@t4=arrow Accelerated__ | ((@t4b* 75 days)) | ((@t2b* 40 days))
- @t3 Non-accelerated | 90 days | ((@t3b=black 45 days))
--- @ap
# Apple used __@ti3 38 of its 60 days__
logo apple
stack max=60 After its fiscal year ended on __@a0 September 26, 2026__
- @a1 green 38 __@a1b* 38 days__ ;; Filed on November 3
- @a2 gray 22 __@a2b 22 days__ ;; Not used
text @a3 Its public float: about __@a3b $3.6 trillion__
small Apple, Form 10-K for the fiscal year ended September 26, 2026
```

[ti1] The biggest companies get the least time, because they have the most people to do the work. After the year ends, [d1] a large accelerated filer has [d1b] 60 days for its 10-K. [d2] An accelerated filer has [d2b] 75, [d3] and a non-accelerated filer has [d3b] 90. [tb] The 10-Q has [ti2] its own days, counted from the end of the quarter. [t1] It's [t1b] 40 for a large accelerated filer, [t2] [t2b] 40 for an accelerated filer, too, [t3] and [t3b] 45 for the rest. [t4] So Grizzly has [t4b] 75 days, and then 40. [ap] Take Apple. Its float was [a3] about [a3b] $3.6 trillion, far above the line, so it gets only 60 days. Its fiscal year ended on [a0] September 26, 2026. [a1] It filed its 10-K [a1b] 38 days later. [a2] [a2b] It could have waited until [ti3] day 60.

## The 10-K: the whole year (annual)

```screen
# The 10-K gives __@ti1 the whole picture__
[left 38]
image report 1:1 w=460
[right]
list plain
- @n1 The business, and __@n1b its risks__
- @n2 How it handles // __@n2b cybersecurity risk__
- @n3 Its __@n3b internal control__
--- @it
# In __@ti2* Part II of the 10-K__, know three items
[left 32]
image form-10k-items 1:1 w=420
[right]
list plain
- @i7 __@i7b Item 7__ ;; Management's __@i7m Discussion and Analysis__ // of Financial Condition and // Results of Operations (MD&A)
- @i7a __@i7c Item 7A__ ;; Quantitative and Qualitative // Disclosures About __@i7d Market Risk__
- @i8 __@i8b Item 8__ ;; __@i8c Financial Statements__ // and Supplementary Data
--- @md
# Item 7: managers __@td1 explain the numbers__
[left 38]
image explains-books 1:1 w=470
[right]
list plain
- @d1 The __@d1b results__: why sales rose or fell
- @d2 The __@d2b cash__: where it comes from, // and where it goes
- @d3 The __@d3b trends__ they already know about
- @d4 The __@d4b* estimates__ that matter most
--- @mk
# Item 7A: prices that __@td2 could hurt the company__
cards h=230
- @k1 ![beans] __@k1b Goods__ ;; The price of coffee beans
- @k2 ![bank] __@k2b Interest rates__ ;; On its loans
- @k3 ![three-currency-studio] __@k3b Currencies__ ;; For sales abroad
--- @yr
# How many __@ti4 years__ does it show?
table | Most companies | Smaller reporting // companies
- @r1 Balance sheets | __@r1b 2 years__ | 2 years
- @r2 The other statements | __@r2b* 3 years__ | @r3 __@r3b* 2 years__
- @r4 Item 7A, market risk | Yes | __@r4b=yellow May leave it out__
--- @ic
# Two reports on __@ti5 internal control__
cards h=290
- @c1 ![signs-report] Management's report ;; __@c1b Every company__, // after its first 10-K
- @c2 ![audit] The auditor's attestation ;; Only __@c2b* accelerated and // large accelerated filers__
small @c3 Emerging growth companies are exempt from the attestation
```

The 10-K covers the year and gives [ti1] the whole picture. [n1] It describes the business and [n1b] its risks, [n2] how the company handles [n2b] cybersecurity risk, [n3] and its [n3b] internal control. [it] Know three items in [ti2] {Part II|Part two} of the 10-K. [i7] [i7b] Item 7 has a long name, but most people just say [i7m] MD&A, for Management's Discussion and Analysis. [i7a] [i7c] Item {7A|7 A} is about [i7d] market risk. [i8] And [i8b] Item 8 has the audited [i8c] financial statements, with the notes and the auditor's report. [md] In Item 7, managers [td1] explain the numbers in their own words. [d1] They cover the [d1b] results of operations: why sales rose or fell. [d2] They cover [d2b] liquidity, so where the cash comes from, and where it goes. [d3] They have to name the [d3b] trends they already know about, [d4] and the [d4b] accounting estimates that matter most. [mk] Item {7A|7 A} looks at prices that [td2] could hurt the company. [k1] For Grizzly, that's [k1b] the price of coffee beans, [k2] but it could also be [k2b] interest rates on its loans, [k3] or [k3b] foreign currencies, if it sells abroad. [yr] How many [ti4] years does a 10-K show? [r1] For most companies, there are [r1b] two balance sheets. [r2] The other statements, such as the income statement, cover [r2b] three years. [r3] A smaller reporting company needs only [r3b] two years of those. [r4] And it may [r4b] leave out Item {7A|7 A}. [ic] Two reports cover [ti5] internal control. [c1] Management writes one in [c1b] every 10-K after the company's first. [c2] The auditor's attestation is generally required only for [c2b] accelerated and large accelerated filers, [c3] and emerging growth companies are exempt.

## The 10-Q: one quarter (quarterly)

```screen
# The 10-Q is __@tq1 a shorter report__
[left 38]
image thick-thin 1:1 w=460
[right]
list plain
- @q1 One for each of the __@q1b first three quarters__
- @q2 The statements are __@q2b* condensed__: // fewer lines, and fewer notes
--- @qi
# In __@ti1* Part I of the 10-Q__, the same three items
table Title | 10-K, // Part II | 10-Q, // Part I
- @r1 Financial Statements | Item 8 | @t1 __@t1b* Item 1__
- @r2 Management's Discussion and Analysis (MD&A) | Item 7 | @t2 __@t2b* Item 2__
- @r3 Quantitative and Qualitative // Disclosures About Market Risk | Item 7A | @t3 __@t3b* Item 3__
--- @rv
# It is __@ti2* reviewed__, not audited
[left 38]
image review-talk 1:1 w=480
[right]
list plain
- @v1 The auditor __@v1b asks questions__, // and compares numbers
- @v2 That is __@v2b less work__ than an audit
- @v3 So its statements are __@v3b=yellow* unaudited__
--- @pr
# The third quarter: __@ti3 which periods__?
timeline 0..21 pad=150
- @p0 12 December 31, // Year 1
- @p0 21 September 30, // Year 2
- @p1 span row=1 green 18..21 Quarter
- @p2 span row=2 gray 12..21 Year to date
- @p3 span row=1 green 6..9 Quarter
- @p3+0.4 span row=2 gray 0..9 Year to date
text @p6 Always beside __@p6b* the same months of last year__
--- @ps
# Cash flows cover __@tps* only the year to date__
table Statement | The quarter | The year to date
- @p4 Income statement | @p4a Yes | @p4b Yes
- @p4c Changes in stockholders' equity | @p4d Yes | @p4e Yes
- @p5 Statement of cash flows | @p5a __@p5c=yellow* No__ | @p5b Yes
--- @bs
# The balance sheet goes back __@ti4* to December 31__
timeline 0..21 pad=150
- @b1 21 September 30, // Year 2 ;; __@b1b This quarter__
- @b3 12 December 31, // Year 1 ;; __@b3b* Last audited__
- @b2 9 ^ September 30, // Year 1 ;; __@b2b=yellow Only if seasonal__
```

The 10-Q is [tq1] a shorter report. [q1] A company files one for each of the [q1b] first three quarters. [q2] Its statements are [q2b] condensed, so they have fewer lines and fewer notes. [qi] You'll find [ti1] the same three items here, but with new numbers, and they're in {Part I|Part one}. [r1] The financial statements were Item 8. [t1] Here they're [t1b] Item 1. [r2] MD&A was Item 7. [t2] Here it's [t2b] Item 2, and it covers what changed since the last annual report. [r3] And market risk was Item {7A|7 A}. [t3] Here it's [t3b] Item 3. [rv] The auditor's work is different, too. A 10-Q is [ti2] reviewed. [v1] The auditor [v1b] asks questions and compares numbers. [v2] That's [v2b] less work than an audit, [v3] so the statements remain [v3b] unaudited. [pr] Now, [ti3] which periods does it show? Take the third quarter, ending [p0] September 30. [p1] There's the quarter itself, [p2] and the nine months to date. [p3] [p6] And each one stands beside [p6b] the same months of last year. [ps] [p4] The income statement shows both: [p4a] the quarter, [p4b] and the year to date. [p4c] So does the statement of changes in stockholders' equity. [p4d] [p4e] [p5] But the statement of cash flows [p5a] [p5c] leaves out the quarter. [p5b] It covers [tps] only the year to date. [bs] Watch the balance sheet. [b1] It shows [b1b] September 30 of this year. [b2] Last September appears [b2b] only for a seasonal business. [b3] Normally it goes back [ti4] to December 31, [b3b] the last one that was audited.

## A quarter is part of a year (interim)

```screen
# A quarter is __@ti1* one part of the year__
stack max=12 Property tax for the year: __@q0 $12,000__
- @q1 green 3 __@q1b* $3,000__ ;; Quarter 1
- @q2 gray 3 $3,000 ;; Quarter 2
- @q2+0.3 gray 3 $3,000 ;; Quarter 3
- @q2+0.6 gray 3 $3,000 ;; Quarter 4
text @q3 One bill, but it __@q3b helps all four quarters__
--- @tx
# Income tax uses __@ti2 the rate for the whole year__
table | Quarter 1 | Quarter 2
- @t1 Income before tax, to date | $200,000 | @t5 $500,000
- @t2 Best estimate of the year's rate | ((@t2b=black 30%)) | @t6 ((@t6b=black 28%))
- @t3 Tax to date | $60,000 | @t7 $140,000
- @t8 Already recorded | - | (60,000)
- @t4 (double) Tax for the quarter | ((@t4b $60,000)) | @t9 ((@t9b* $80,000))
```

A quarter isn't treated as a little year of its own. It's [ti1] one part of the year. Say that Grizzly gets one property tax bill for the year, [q0] $12,000. [q3] The bill [q3b] helps all four quarters, [q1] so the first one may take only [q1b] $3,000 of it, [q2] and the others take the rest. [tx] Income tax works like that, too. Use [ti2] the best estimate of the rate for the whole year. [t1] In the first quarter, Grizzly earns $200,000 before tax. [t2] It expects a rate of [t2b] 30% for the year, [t3] [t4] so the tax is [t4b] $60,000. [t5] By the end of the second quarter, income to date is $500,000, [t6] and the estimate is now [t6b] 28%. [t7] That makes $140,000 of tax to date. [t8] Take off what's already recorded, [t9] and the second quarter gets [t9b] $80,000.

## Inventory in the middle of a year (beans)

```screen
# The price of beans falls, __@ti3 then comes back__
table Grizzly Inc.'s beans | March 31 | June 30
- @n1 What they cost | $500,000 | $500,000
- @n2 What they are worth | ((@n2b=black $450,000)) | @n3 ((@n3b=black $520,000))
- @n4 (double) In net income | ((@n4b ($50,000))) | @n5 ((@n5b* $50,000))
text @n6 The gain stops __@n6b=yellow* at the earlier loss__, not at $70,000
--- @tm
# Will it come back __@ti4 before year-end__?
[left 38]
image beans 1:1 w=480
[right]
list plain
- @m1 A drop that is expected // to __@m1b reverse this year__
- @m2 does __@m2b=yellow* not have to be recorded__
--- @lq
# LIFO leaves __@tl1 old, cheap costs__ on the books
stack max=1000 Grizzly Inc.'s beans, if it uses LIFO
- @la green 700 __@la1 The newest beans__ ;; Charged first
- @lb gray 300 __@lb1 The oldest beans__ ;; Left for years
text @lc A busy quarter can reach __@lc1=yellow* the old costs__
--- @lf
# It sells old beans, and __@ti5 will replace them__
[left 38]
image old-sacks 1:1 w=470
[right]
table 1,000 sacks | Each | In all
- @l1 Old cost | $100 | $100,000
- @l2 To replace | $160 | ((@l2b* $160,000))
- @l3 Difference | $60 | ((@l3b=black $60,000))
--- @je
# The difference is __@ti6* a liability for now__
journal Old beans sold, to be replaced this year
- @j1 Dr __@j1b Cost of goods sold__ | 160,000
- @j2 Cr __@j2b Inventory__ | 100,000
- @j3 Cr __@j3b* Liability to replace the beans__ | 60,000
```

Now look at Grizzly's coffee beans. [n1] They cost $500,000. [n2] By March 31, the price drops to [n2b] $450,000. Grizzly doesn't expect a recovery this year, [n4] so the first quarter has [n4b] a $50,000 loss. [n3] By June 30, they're worth [n3b] $520,000, so the price [ti3] came back. [n5] The second quarter records a gain, but only [n5b] $50,000. [n6] It stops [n6b] at the earlier loss, because inventory never goes above cost. [tm] What if Grizzly had expected recovery [ti4] before year-end? [m1] That drop is [m1b] temporary, [m2] and [m2b] doesn't have to be recorded. [lq] The last rule is for a company that uses LIFO. [la] LIFO charges [la1] the newest costs first, [lb] so [lb1] the oldest costs stay on the books for years. [tl1] They're often much lower. [lc] But in a busy quarter, sales can reach [lc1] those old costs. [lf] Say Grizzly sells 1,000 sacks of its old beans, [l1] which cost $100 each. [l2] It [ti5] will replace them by December, for $160 each, or [l2b] $160,000. [l3] That's a difference of [l3b] $60,000. [je] [j1] So debit [j1b] cost of goods sold for the replacement price. That way, this quarter doesn't show a profit that the year won't have. [j2] Credit [j2b] inventory for the old cost, $100,000. [j3] And [ti6] the difference is [j3b] a liability until the new beans arrive.

## The 8-K: four business days (current)

```screen
# Events that __@ti1 need an 8-K__
cards h=250
- @e1 ![fires-auditor] __@e1b A new auditor__
- @e2 ![handshake] __@e2b A big acquisition__
- @e3 ![failed-store] __@e3b A bankruptcy__
--- @e4
# Three more __@ti6 that need one__
cards h=250
- @e4 ![leaving] __@e4b A director or // top officer changes__
- @e5 ![torn-report] __@e5b Old statements // are wrong__
- @e6 ![locked-files] __@e6b A serious // cyberattack__
text @e7 Also: __@e7b a big contract__ signed or ended, and __@e7c a new owner__ in control
--- @no
# And events that __@ti2=yellow do not__
[left 38]
image share-drop 1:1 w=440
[right]
list plain
- @n1 __@n1b The stock price__ falls
- @n2 A __@n2b regional manager__ is hired
- @n3 The auditor finishes // __@n3b a routine review__
--- @ck
# Grizzly Inc. fires its auditor __@ti3 on a Thursday__
timeline 0..6 pad=150
- @k0 0 Thursday ;; __@k0b Fires its auditor__
- @k1 1 Friday ;; 1
- @kw span gray 1.6..3.4 Weekend
- @k2 4 Monday ;; 2
- @k3 5 Tuesday ;; 3
- @k4 6 Wednesday ;; __@k4b* 4: the 8-K is due__
--- @cy
# After a cyberattack, __@ti4 a different start__
cards h=230
- @y1 ![servers] Finds the attack ;; __@y1b=yellow The clock is // not running__
- @y2 ![board] Decides that // it is material ;; __@y2b* Now it starts__
- @y3 ![typing] Files the 8-K ;; __@y3b 4 business days__ // later
text @y4 It has to decide __@y4b without unreasonable delay__
--- @st
# An 8-K usually has __@ti5 no financial statements__
[left 44]
image handshake 3:2 w=600
[right]
big @a1 Except after a big acquisition
list plain
- @a2 The statements of // __@a2b the business it bought__
- @a3 __@a3b* Pro forma__ numbers: // the two as if they were one
small @a4 Both can come later, in an amended 8-K
```

The 8-K isn't about a period; it's about an event. So [ti1] what counts? [e1] [e1b] A new auditor, [e2] [e2b] a big acquisition, [e3] or [e3b] a bankruptcy. [e4] Here are [ti6] three more. [e4b] A director or a top officer leaves or joins. [e5] [e5b] Old statements can no longer be relied on. [e6] Or there's [e6b] a material cyberattack. [e7] The list goes on, with [e7b] a big contract signed or ended, and [e7c] a new owner in control. [no] And what [ti2] doesn't need one? Ordinary business. [n1] That's a drop in [n1b] the stock price, [n2] hiring [n2b] a regional manager, [n3] or [n3b] the auditor's routine review of a quarter. [ck] The deadline is generally four business days. Say Grizzly fires its auditor [k0] [ti3] on a Thursday, [k0b] and start counting the next business day. [k1] Friday is one. [kw] Skip the weekend. [k2] Monday, two. [k3] Tuesday, three. [k4] The 8-K is due [k4b] Wednesday. [cy] A cyberattack has [ti4] a different start. [y1] Discovering the attack [y1b] doesn't start the clock. [y2] It starts when the company [y2b] decides the attack is material, [y3] with [y3b] four business days after that. [y4] And it must decide [y4b] without unreasonable delay. [st] Does an 8-K have [ti5] financial statements? Usually not. [a1] The exception is a big acquisition: [a2] investors get the statements of [a2b] the business it bought, [a3] and [a3b] pro forma numbers showing the two as one. [a4] Both can come later, in an amended 8-K.

## Three forms, side by side (recap)

```screen
# What to remember
recap
- @r1 :book-open: Form 10-K | The year, __@r1b* audited__: 60, 75, or 90 days
- @r2 :calendar-days: Form 10-Q | A quarter, __@r2b* reviewed__: 40 or 45 days
- @r3 :zap: Form 8-K | An event: __@r3b* 4 business days__
- @r4 :users: Public float | Only __@r4b* the outsiders' shares__
- @r5 :scale: A 10-Q's balance sheet | Against __@r5b* the last year-end__
- @r6 :coffee: Inventory in a quarter | A gain only __@r6b* up to the loss__
```

[r1] The 10-K covers the year, it's [r1b] audited, and it's due in 60, 75, or 90 days. [r2] The 10-Q covers a quarter, it's [r2b] reviewed, and it's due in 40 or 45. [r3] The 8-K covers an event, and it's due in [r3b] four business days. [r4] Public float counts only [r4b] the outsiders' shares. [r5] The balance sheet in a 10-Q goes back to [r5b] the last year-end. [r6] And if inventory recovers, the gain goes only [r6b] up to the loss.

## Where to go next (outro)

[links] So when a question gives you a date, ask two things: which form is it, and how big is the company? [next] In the next video, we'll take a number that every public company has to put on its income statement: earnings per share. [date] That's plenty for one sitting.
