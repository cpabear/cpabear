---
number: 1.5
title: Reading real statements: // Apple and Costco
subtitle: Two income statements, side by side
bear: guest
voice: Tegan
spoken: shine
links: Sample Financial Statements: the chapter and its practice questions
---

## Twenty-eight dollars, or three (hook)

```screen
# Statements show how a company __@ti1 makes its money__
[left 38]
image magnifier 1:1 w=470
[right]
big @lk Real ones are __@lk+0.6 free to read__
list plain
- @two We will read two: // __@ap2* Apple__ and __@cs2* Costco__
- @ex On the exam, a set of statements // can tell you __@ex1* what kind of company__ it is
--- @a
# From every $100 of sales, __@ti2 what is left__?
logo apple | @c costco
stack max=100 $100 of sales at Apple
- @a green 28 __@a28 $28__ ;; Net income
- @a gray 72 $72 ;; Costs and tax
stack max=100 $100 of revenue at Costco
- @c green 3 __@c3 $3__ ;; Net income
- @c gray 97
small Rounded, from Apple's and Costco's Forms 10-K for fiscal 2026
--- @bad
# So is Costco __@bad+0.4=yellow a bad business__?
logo costco
[left 38]
image bulk-cart 1:1 w=490
[right]
big @not Not at all
list plain
- @n9 It earned __@n9+0.5 $9 billion__ in the year
- @why Its statements show __@why+0.3* how__
```

A company's statements show you [ti1] how it makes its money, once you know where to look. [lk] Anyone can read the real ones for free, [two] so let's open two of them, [ap2] Apple's and [cs2] Costco's. [ex] It's good practice, because on the exam, a set of statements can tell you [ex1] what kind of company you're looking at. [a] Start with $100 of sales at Apple. After all of its costs and its tax, [ti2] what's left is about [a28] $28. That's its net income. [c] Now take $100 of revenue at Costco. What's left there is about [c3] $3. [bad] So is Costco a bad business? [not] Not at all. [n9] It earned about $9 billion in the year, [why] and its statements show how. You only have to know which lines to look at. [title] In this video, we'll [head] read the heading, [scale bars] put both companies on one scale, and find [apple costco] the lines that are special to each. Then we'll see [turn] how Costco lives on $3, [trap] where a comparison can go wrong, [balance] what the balance sheets add, and [kinds] how a bank and a power company look different.

## Read the top first (head)

```screen
# Real statements are __@ti1 one search away__
[left 38]
image report 1:1 w=460
[right]
big @k __@k1* Form 10-K__, the annual report
list plain
- @k2 It holds the __@k2+0.4 audited__ statements
- @k3 Every U.S. public company // __@k3+0.7 has to publish one__
- @k4 The SEC's website has them, __@k4+0.4* free__
--- @doc
# Read the heading __@ti2 before any number__
logo apple
[left 52]
doc Apple Inc. ;; Statement of operations
- @h1 __@h1+0.2* Consolidated__
- @h2 Year ended __@h2b September 26, 2026__
- @h3 __@h3+0.2* In millions__
- @h4 Net sales | $478,834
[right]
list plain
- @h1 Apple, and __@h1b every company // that it controls__
- @h2 A year of 52 or 53 weeks. // It need not __@h2c end in December__
- @h4 So this is __@h4b $479 billion__
--- @yr
# The year before is __@ti3 in the next column__
table Sales, in billions | The year before | Fiscal 2026 | Change
- @y1 Apple | @y1 $416 | @y1b $479 | ((@y1c +15%))
- @y2 Costco | @y2 $275 | @y2b $303 | ((@y2c=black +10%))
text @y3 Two columns show __@y3+0.4* what changed__
small Rounded, from Apple's and Costco's Forms 10-K for fiscal 2026
```

First, where do these come from? [k] Every year, a company like this files a report called [k1] Form {10-K|ten K}. [k2] Its audited statements are inside. [k3] Every U.S. public company has to publish one, [k4] and they're [ti1] all free to read on the SEC's website. [doc] When you open one, read the heading [ti2] before any number. [h1] Consolidated means that it covers Apple [h1b] and every company that Apple controls. [h2] Then the date. A company's year doesn't have to [h2c] end in December. Apple's ends in late [h2b] September, and Costco's near the end of August. Both run for 52 weeks, or now and then 53. [h3] And then the units, in millions. [h4] So when Apple's sales say 478,834, that's about [h4b] $479 billion. [yr] And each statement shows more than one year. The year before is [ti3] in the next column. [y1] Apple's sales were $416 billion, [y1b] and then $479 billion. [y1c] That's up 15%. [y2] Costco's went from $275 billion [y2b] to $303 billion, [y2c] and that's up 10%. [y3] So with two columns, you can see what changed.

## Put both on one scale (scale)

```screen
# Divide by sales, and __@ti1 size drops out__
table | {apple} | {costco}
- @s Sales | ((@s1 $479 billion)) | ((@s2=black $303 billion))
- @n Net income | ((@n1 $132 billion)) | ((@n2=black $9 billion))
- (total) @p __@p+0.6=arrow Net income ÷ sales__ | @p1! ((@p1+0.4 28%)) | @p2! ((@p2+0.4=black 3%))
text @csz Every line as a share of sales: __@csz+1.6* a common-size statement__
small @src Costco's sales include __@src+0.4 its membership fees__. // Rounded, from Apple's and Costco's Forms 10-K for fiscal 2026
```

Here's the top and the bottom of each statement. [s] In its 2026 fiscal year, Apple sold [s1] $479 billion. Costco took in [s2] $303 billion, [src] and that counts its membership fees. [n] At the bottom, Apple earned [n1] $132 billion, and Costco earned [n2] $9 billion. It's hard to learn anything from that, because one company is so much bigger. [p] So divide each one by its own sales. [p1] For Apple, that's 28%. [p2] For Costco, it's 3%. Now [ti1] size doesn't matter, and you can do the same to every line in between. [csz] When every line is a percentage of sales, it's called a common-size statement.

## Where each hundred goes (bars)

```screen
# Where __@ti1 $100 of sales__ goes
logo apple | @cc costco
svg h=650
<g data-at="ac"><rect x="0" y="592" width="200" height="3" style="fill:var(--text)" /><column x="0" y="66" width="200" height="261.6" class="gray" /><text x="226" y="211" ring="ac+1.4">$51</text><text x="322" y="211">Cost of sales</text></g>
<g data-at="ar"><column x="0" y="331.6" width="200" height="51.3" class="gray" /><text x="226" y="371" ring="ar+0.2">$10</text><text x="322" y="371">Research</text></g>
<g data-at="as"><column x="0" y="386.9" width="200" height="30.8" class="gray" /><text x="226" y="416">$6</text><text x="322" y="416" hl="as+0.4">Selling and admin</text></g>
<g data-at="ao"><column x="0" y="421.7" width="200" height="169.3" class="green" /><text x="226" y="520" font-weight="500">$33</text><text x="322" y="520" font-weight="500" hl="ao+0.6">Operating income</text></g>
<text x="0" y="34" font-weight="500" data-at="ac">Apple</text>
<text x="820" y="34" font-weight="500" data-at="cc">Costco</text>
<g data-at="cc"><rect x="820" y="592" width="200" height="3" style="fill:var(--text)" /><column x="820" y="66" width="200" height="446.3" class="gray" /><text x="1046" y="303" ring="cc+1.4">$87</text><text x="1142" y="303">Cost of the goods</text></g>
<g data-at="cs"><column x="820" y="516.3" width="200" height="46.2" class="gray" /><text x="1046" y="541" ring="cs+1.2">$9</text><text x="1142" y="541">Selling and admin</text></g>
<g data-at="co"><column x="820" y="566.5" width="200" height="20.5" class="green" /><text x="1046" y="593" font-weight="500">$4</text><text x="1142" y="593" font-weight="500" hl="co+0.6">Operating income</text></g>
<text x="0" y="644" class="ax" data-at="nt">After interest and tax: $28</text>
<text x="820" y="644" class="ax" data-at="nt2">After interest and tax: $3</text>
--- @say
# Two very different __@ti2 prices__
cards h=290
- @say1 ![gadgets] {apple} ;; It sells for __@say1b* about twice__ // what it costs
- @say2 ![bulk-cart] {costco} ;; It sells for __@say2b* a little more__ // than it costs
```

Let's do that. Follow [ti1] $100 of sales down the page. [ac] At Apple, $51 is the cost of what it sold. [ar] $10 goes to research and development, [as] and $6 to selling and running the company. [ao] That leaves $33 of operating income. Now Costco. [cc] The goods on its shelves take $87. [cs] Selling and running the company takes $9, [co] and that leaves $4. Interest and tax come after that. [nt] They take Apple down to $28, [nt2] and Costco down to $3. [say] So you already know a lot about their [ti2] prices. [say1] Apple sells things for [say1b] about twice what they cost. [say2] Costco sells them for only [say2b] a little more than it paid.

## Apple has two businesses (apple)

```screen
# Apple shows __@ti1 two kinds of sales__
logo apple
cards h=250
- @pr ![gadgets] __@pr+0.2 Products__ ;; iPhones, Macs, // and other devices
- @sv ![cloud-apps] __@sv+0.2 Services__ ;; The App Store, // iCloud, AppleCare
text @sec More than __@sec1* 10% of revenue__? The SEC wants a line for it.
--- @m
# Services __@ti2 keep much more__ of each sale
logo apple
columns h=400 $ stacked
- (legend) gray Cost
- (legend) green Gross margin
- @m1 $100 of products | 61 | ((@m1+1.4 39))
- @m2 $100 of services | 24 | ((@m2+1.2 76))
--- @share
# A quarter of the sales, and __@ti3 40% of the margin__
logo apple
stack max=100 Net sales
- @q1 green 26 __@q1+0.4 26%__ ;; Services
- gray 74 74% ;; Products
stack max=100 Gross margin
- @q2 green 40 __@q2+0.4 40%__ ;; Services
- gray 60 60% ;; Products
text @hid The total alone __@hid+0.4* would hide this__
```

Next, look for the line that other companies don't have. Apple shows [ti1] two kinds of sales. [pr] There are products, such as iPhones and Macs, [sv] and services, such as the App Store and iCloud. Each has its own cost. [sec] Apple can't leave that out. The SEC wants a separate line for each kind of revenue that's [sec1] more than 10% of the total. [m] And look at what it shows. [m1] From $100 of products, Apple keeps about $39 after their cost. That's its gross margin. [m2] From $100 of services, it [ti2] keeps about $76. [share] So look at what services do for the whole company. They're [q1] 26% of what Apple sells, about a quarter, [q2] but they bring in [ti3] 40% of its gross margin. [hid] If Apple showed only the total, you'd never see that.

## Costco charges you to come in (costco)

```screen
# Costco's special line is __@ti1 a yearly fee__
logo costco
[left 38]
image member-card 1:1 w=490
[right]
big @fee __@fee+0.2* Membership fees__
list plain
- @up Paid up front, __@up+0.4 for a whole year__
- @two2 Only __@two2b 2%__ of its revenue
- @half Equal to __@half2* about half__ // of its operating income
--- @oi
# Two percent of revenue, and __@ti2 a big difference__
logo costco
stack max=11.7 Operating income
- @oi gray 11.7 __@oi+0.8 $11.7 billion__
stack max=11.7 Membership fees
- @fe green 5.9 __@fe+0.5 $5.9 billion__
text @low The goods themselves __@low+0.4* earn very little__
small Rounded, from Costco's Form 10-K for fiscal 2026
--- @j
# On the day you pay, __@ti3 nothing is earned__
journal A member pays $120 for a year
- @j1 Dr __@j1+0.2 Cash__ | 120
- @j2 Cr __@j2+0.3* Deferred membership fees__ | 120
note @j3 A liability ;; The store still owes __@j3+0.6 a year of shopping__
--- @m4
# After four months, __@ti4 a third is earned__
blocks 12 ;; Month 1 | Month 12
- @m4 green 4
journal For the four months
- @e1 Dr __@e1+0.2 Deferred membership fees__ | 40
- @e2 Cr __@e2+0.2* Membership fee revenue__ | 40
text @owe Still a liability: ((@owe+0.4 $80))
--- @where
# One fee, __@ti5 on two statements__
logo costco
table Costco, fiscal 2026 |
- @w1 Income statement: __@w1+0.3 membership fees__ | ((@w1b $5.9 billion))
- @w2 Balance sheet: __@w2+0.3 deferred membership fees__ | ((@w2b $3.0 billion))
text @cur The $3.0 billion is __@cur+0.4* a current liability__
```

Costco has a special line, too. You have to [ti1] pay to shop there. [fee] That's its membership fees, [up] and members pay for a whole year up front. [two2] They're only [two2b] 2% of its revenue, [half] but they're equal to [half2] about half of its operating income. [oi] In fiscal 2026, Costco's operating income was $11.7 billion. [fe] The fees that it earned came to $5.9 billion. [low] The goods themselves earn very little, so [ti2] the fees make a big difference. [j] So how do you record a fee like that? Say that a store charges $120. On the day you join, [j1] debit cash, because the store has your money. [j2] But [ti3] it hasn't earned any of it, so credit deferred membership fees. [j3] That's a liability, since the store still owes you a year of shopping. [m4] After four months, [ti4] a third of the year has gone by, so the store has earned a third of the $120. [e1] It debits the liability for $40, because it owes you that much less. [e2] And it credits membership fee revenue for the same $40. [owe] The other $80 is still a liability. [where] In Costco's own numbers, [w1] the fees that it earned are on the income statement, [w1b] $5.9 billion. [w2] And what members paid for [ti5] but haven't used yet is on the balance sheet, [w2b] $3 billion, [cur] with the current liabilities.

## A small profit, many times over (turn)

```screen
# How do you live on __@ti1 $3 in every $100__?
logo costco
[left 38]
image fast-shelf 1:1 w=490
[right]
big @again Earn a little, __@again+0.5* again and again__
list plain
- @put Put sales next to __@put+0.4 total assets__
- @see Do the assets __@see+0.4 work hard__?
--- @t
# Costco's sales are __@ti2 over three times its assets__
logo apple | @cw costco
columns h=380 $
- (legend) gray Total assets, in billions
- (legend) green Sales, in billions
- @t+0.6 Apple | ((@t1=black 405)) | ((@t2 479))
- @cw Costco | ((@cw1=black 89)) | ((@cw2 303))
text @both Earn more on each sale, or __@both+0.5* sell more for each dollar of assets__
```

So how does Costco live on [ti1] $3 in every hundred? [again] It earns a little, again and again. [put] To see that, put its sales next to a number from the balance sheet, total assets. [see] Do those assets work hard? [t] Apple has about [t1] $405 billion of assets, and it sold [t2] $479 billion. That's a little more than a dollar of sales for each dollar of assets. [cw] Costco has only [cw1] $89 billion of assets, and it took in [cw2] $303 billion. That's [ti2] more than three dollars for each one. [both] So there are two ways to do well. You can earn more on each sale, or sell more with what you have.

## Same words, different contents (trap)

```screen
# "Operating expenses" is __@ti1 not one thing__
buckets
- @oa {apple}
  - @oa1 __@oa1+0.2 Research__ and development
  - @oa2 __@oa2+0.2 Selling__ and administrative
  - @oa3 In all, __@oa3+0.3 16% of its sales__
- @ob {costco}
  - @ob1 __@ob1+0.3=yellow* The cost of the goods__
  - @ob2 __@ob2+0.2 Selling__ and administrative
  - @ob3 In all, __@ob3+0.3=yellow 96% of its revenue__
--- @fair
# Compare lines that __@fair+1* hold the same thing__
table As a share of sales | {apple} | {costco}
- @op __@op+0.4 Operating expenses__ | @op1 16% | @op2 96%
- @fair1 __@fair1+0.4 Selling and administrative__ | ((@f6 6%)) | ((@f9 9%))
text @dif The first line __@dif+0.4=yellow does not compare__. The second one does.
--- @gm
# Costco shows __@ti2 no gross profit__
logo costco
table Costco, fiscal 2026 |
- @g1 Net sales, __@g1+0.4=yellow without the fees__ | $297 billion
- @g2 Merchandise costs | ((@g2+0.4 (264 billion)))
- @g3 (total) __@g3+0.2=arrow What is left__ | ((@g3b $33 billion))
eq @g4 $33 billion ÷ $297 billion = ((@g4b 11%))
text @g5 Apple prints that line, and calls it __@g5+0.5* gross margin__
```

Now, a trap. Both statements have a heading that says operating expenses. [oa] Under Apple's, you'll find [oa1] research and development, [oa2] and selling and administrative costs. The cost of what it sold is higher up. [oa3] So the total is 16% of sales. [ob] Now look under Costco's. [ob1] The first thing there is the cost of the goods, [ob2] and then selling and administrative costs. [ob3] That total is 96%. If you compared the two, you'd be comparing [ti1] different things. [fair] So find the lines that hold the same thing. [op] Operating expenses don't, [op1] at 16% [op2] and 96%. [fair1] Selling and administrative costs do. They're [f6] 6% of Apple's sales, [f9] and 9% of Costco's. [dif] That's a comparison that means something. [gm] It also means that Costco has [ti2] no line for gross profit. You can work it out. [g1] Take net sales, without the fees, [g2] and subtract the merchandise costs. [g3] That leaves [g3b] $33 billion, [g4] or about [g4b] 11% of net sales. [g5] Apple does print that line, but it calls it gross margin.

## What the balance sheets add (balance)

```screen
# The largest asset __@ti1 tells a story__
cards h=270
- @b1 ![shares] {apple} ;; __@b1c* Securities__: // $101 billion
- @b2 ![warehouse] {costco} ;; __@b2c* Property and equipment__: // $36 billion
--- @sh
# Apple has __@ti2 no treasury stock__
logo apple
[left 38]
image shred-shares 1:1 w=490
[right]
big @sh1 It __@sh1+0.5* retires__ the shares // that it buys back
list plain
- @sh2 In fiscal 2026: __@sh2+0.4 $86 billion__
- @sh3 It comes out of __@sh3+0.4* retained earnings__
- @sh4 End of fiscal 2025: __@sh4+0.8=yellow a deficit__
- @sh5 It had bought back // __@sh5+0.4 more than it had earned__
--- @d
# The current part grew as __@ti3 time passed__
logo costco
columns h=370 $ stacked
- (legend) gray Long-term debt, in billions
- (legend) green Its current portion
- @d August 2025 | 5.7 | ((@d1=black 0.1))
- @d2 August 2026 | 3.9 | ((@d2+0.8 2.2))
text @d3 Notes that were noncurrent __@d3+0.6* came due within a year__
```

The balance sheets tell you more. Look at [ti1] the largest asset of each. [b1] At Apple, it's [b1c] $101 billion of securities, mostly debt that it invests in. [b2] At Costco, it's [b2c] $36 billion of property and equipment, such as its warehouses. [sh] And here's something that Apple doesn't have: [ti2] treasury stock. [sh1] When it buys back its own shares, it doesn't hold on to them. It retires them. [sh2] In that one year, it bought back about $86 billion of them, [sh3] and the cost comes out of retained earnings. [sh4] After years of that, it had an accumulated deficit at the end of fiscal 2025. It wasn't losing money. [sh5] It had bought back more than it had earned. [d] One more, from Costco. The part of a debt that's due within a year is a current liability. At Costco, that part went from [d1] almost nothing [d2] to $2.2 billion in a year. [d3] Did it borrow all that? Mostly not. Some older notes were now [ti3] due within a year, so they moved up.

## A bank, and a power company (kinds)

```screen
# A bank has __@ti1 no cost of goods sold__
logo jpmorgan-chase
[left 38]
image bank 1:1 w=470
[right]
table In billions, 2025 |
- @i1 Interest __@i1+0.4 income__ | $193
- @i2 Interest __@i2+0.4 expense__ | (98)
- @i3 (total) __@i3+0.2=arrow Net interest income__ | ((@i3b $95))
--- @u
# Its balance sheet is __@ti2 not classified__
logo jpmorgan-chase
cards h=240
- @u1 ![loan] __@u1+0.3 Loans__ ;; Its largest asset
- @u2 ![piggybank] __@u2+0.3 Deposits__ ;; Its largest liability
text @u3 No current or noncurrent. It lists things __@u3b* in order of liquidity__.
--- @w
# Con Edison delivers __@ti3 electricity, gas, and steam__
logo con-edison
[left 38]
image power-plant 1:1 w=490
[right]
big @w1 __@w1+0.4* Three quarters__ of its assets // is plant
list plain
- @w2 Its regulators __@w2+0.4 set its prices__
- @w3 They let it collect some costs later
- @w4 So it shows them as __@w4+0.5* regulatory assets__
--- @x
# Plant and equipment, as a share of __@ti4 total assets__
columns h=430 % max=80
- @x3 JPMorgan Chase | ((@x3+0.6 0.8%))
- @x1 Apple | ((@x1+0.4 13%))
- @x2 Costco | ((@x2+0.4 40%))
- @x4 Con Edison | ((@x4+0.6 74%))
small Rounded, from their Forms 10-K
```

Apple and Costco both sell goods. Other businesses look different. Take JPMorgan Chase. [ti1] A bank doesn't sell goods, so there's no cost of goods sold. [i1] It earns interest on what it lends, [i2] and pays interest on what it borrows. [i3] The difference is called net interest income, [i3b] $95 billion in 2025. [u] Its balance sheet has [ti2] no current section. [u1] Loans are the largest asset, [u2] and the largest liability is its customers' deposits. [u3] It lists everything roughly [u3b] in order of liquidity, starting with cash. [w] And then there's a utility. Con Edison delivers [ti3] electricity, gas, and steam in and around New York City. [w1] About three quarters of its assets is plant, [w2] and regulators set its prices. [w3] They've allowed it to collect some costs from customers in later years. [w4] So those costs wait on the balance sheet, as regulatory assets. [x] Now look at one number, plant and equipment as a share of [ti4] total assets. [x3] The bank has almost none. [x1] At Apple it's 13%, [x2] at Costco it's 40%, [x4] and at the power company it's 74%. The shape tells you who you're looking at.

## How to read any of them (recap)

```screen
# Six things to do with any set
recap
- @r1 :calendar-days: Read the heading | @r1 Whose, when, and __@r1+1.2* in what units__
- @r2 :percent: Divide by sales | @r2 Now __@r2+0.5* size does not matter__
- @r3 :scan-search: Find the special line | @r3 __@r3+0.6 Services__, or __@r3b* membership fees__
- @r4 :refresh-cw: Set sales against assets | @r4 How hard __@r4+0.4* the assets work__
- @r5 :triangle-alert: Check what a line holds | @r5 __@r5+0.6=yellow* The same words__ can differ
- @r6 :building-2: Look at the largest asset | @r6 It shows __@r6+0.6* the kind of business__
```

You can do this with any company's statements. [r1] Read the heading. [r2] Divide by sales, so size doesn't matter. [r3] Find the special line, like Apple's services, [r3b] or Costco's fees. [r4] Set sales against assets. [r5] Before you compare two lines, check that they hold the same things. [r6] And look at the largest asset, because it shows you what kind of business it is.

## Where to go next (outro)

[links] So pick a company that you like, and open its Form {10-K|ten K} tonight. You'll be surprised how much you can read. [next] In the next video, we'll close a company's books at the end of its year, and see how its income gets into retained earnings. [date] Let's keep going.
