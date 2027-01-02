---
number: 2.9
title: Cash flows 1: operating, // investing, or financing?
subtitle: Three buckets, and the items that land in the wrong one
bear: piggy
voice: Reece
spoken: shine
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## Where the cash came from (hook)

```screen
# The statement of cash flows has __@ti1 three sections__
[left 38]
image three-buckets 1:1 w=500
[right]
big It shows __@st1 where cash came from__, // and __@st2 where it went__
list plain
- @s1 __@s1b Operating__
- @s2 __@s2b Investing__
- @s3 __@s3b Financing__
--- @three
# Three theaters, each with __@ti2 $30,000 more cash__
cards h=240
- @c1 ![tickets] The first ;; __@c1b Sold a lot of tickets__
- @c2 ![projector] The second ;; __@c2b=yellow Sold its projectors__
- @c3 ![loan] The third ;; __@c3b=yellow Took out a loan__
text @c4 Only one of them can __@c4b* count on doing it again__
--- @dyn
# The SEC found $300 million __@ti3 in the wrong section__
logo dynegy
[left 30]
image power-plant 1:1 w=420
[right]
big @d1 In 2001, Dynegy called it __@d1b operating cash__
list plain
- @d2 The SEC said it was // __@d2b=line* "a loan masquerading as operating cash flow"__
- @d3 Borrowed money is __@d3b=yellow financing__
small SEC Litigation Release No. 17744 (2002)
--- @look
# It made the business __@ti5 look better than it was__
logo dynegy
stack max=137 Dynegy's cash from operations in 2001
- @v6 gray 100 __@v6b Without the loan__
- @v7 (hatch) 37 __@v7b=yellow 37% more__ ;; With the loan
text @v8 The cash was real, but it __@v8b=yellow* had to be paid back__
text @v9 It settled in 2002, without admitting or denying it
small SEC Litigation Release No. 17744 (2002)
```

The statement of cash flows shows [st1] where a company's cash came from, and [st2] where it went. It sorts all of it into [ti1] three sections: [s1] [s1b] operating, [s2] [s2b] investing, [s3] and [s3b] financing. [three] Why does the section matter? Here are three movie theaters, and each one has [ti2] $30,000 more than a year ago. [c1] The first one [c1b] sold a lot of tickets. [c2] The second one [c2b] sold its projectors. [c3] And the third one [c3b] borrowed the money. [c4] The cash is the same, but only the first theater can [c4b] count on doing it again. [dyn] Here's a real case. In 2001, an energy company called Dynegy reported $300 million [d1] as [d1b] operating cash. [d2] The Securities and Exchange Commission, the SEC, said it was really [d2b] a loan. [d3] Borrowed money is [d3b] financing, so the SEC found the $300 million [ti3] in the wrong section. [look] What difference did it make? [v6] [v6b] Without the loan, its cash from operations would've been much lower. [v7] With it, the number was [v7b] 37% higher. [v8] The cash was real, but it [v8b] had to be paid back. So the business [ti5] looked better than it was. [v9] The company settled with the SEC in 2002, without admitting or denying it. [title] In this video, we'll start with [cash] what counts as cash, and [buckets] what goes in each section. Then come the hard ones, from [tricky] interest and dividends to [loans] loans and notes. And at the end, we'll read [whole] a theater's whole year.

## What counts as cash (cash)

```screen
# Cub Entertainment starts with __@ti1 $50,000__
stack max=50000 A __@k0 movie theater's__ cash on January 1
- @k1 gray 30000 __@k1b $30,000__ ;; Cash
- @k2 dark 12000 __@k2b $12,000__ ;; Cash equivalents
- @k3 green 8000 __@k3b $8,000__ ;; Restricted
text @k4 The statement counts __@k4b* all three together__
--- @bill
# A cash equivalent is due __@ti2 within three months__
timeline 0..6.6 pad=110
- @b1 0 __@b1b Both are bought__
- @b2 3 __@b2b Three months__
- @b3 span green 0..2 60-day bill
- @b4 span gray row=2 0..6 __@b4b Six-month certificate of deposit__
buckets
- @b5 The Treasury bill ;; __@b5b Cash to cash: not on the statement__
- @b6 The certificate of deposit ;; __@b6b=yellow* Cash paid out: investing__
--- @move
# Moving cash around is __@ti3 not a cash flow__
[left 38]
image coin-move 1:1 w=480
[right]
big @m1 $5,000 is set aside for a new roof
list plain
- @m2 Its cash __@m2b goes down__
- @m3 Its restricted cash __@m3b goes up__
- @m4 The total __@m4b* stays the same__
```

First, what does the statement count as cash? Let's follow one [k0] movie theater, Cub Entertainment. It starts the year with [ti1] $50,000. [k1] [k1b] $30,000 of that is plain cash. [k2] [k2b] $12,000 is in cash equivalents, [k3] and [k3b] $8,000 is restricted, so Cub can only use it for one purpose. [k4] The statement counts [k4b] all three together. [bill] A cash equivalent is a safe, short-term investment that's due [ti2] within three months of the day you buy it. [b1] Say Cub [b1b] buys two things on the same day. [b3] One is a Treasury bill, due in 60 days. [b4] The other is [b4b] a six-month certificate of deposit. [b2] The limit is [b2b] three months. [b5] So the Treasury bill still counts as cash, and buying it [b5b] isn't on the statement at all. [b6] But the certificate doesn't, so buying it is [b6b] an investing outflow. [move] It's the same when Cub [ti3] moves its own cash around. [m1] If it puts $5,000 in a restricted account for a new roof, [m2] cash [m2b] goes down, [m3] restricted cash [m3b] goes up, [m4] and the total [m4b] stays the same.

## Three sections (buckets)

```screen
# What goes __@ti1 in each section__
buckets h=160
- @o0 ![tickets] __@o0b Operating__
  - @o1 Ticket sales
  - @o2 Wages, film rentals
- @i0 ![projector] __@i0b Investing__
  - @i1 New screens
  - @i2 Old projectors, sold
  - @i3 Loans to others
- @f0 ![loan] __@f0b Financing__
  - @f1 Money borrowed
  - @f2 Principal paid back
  - @f3 Its stock, sold // or bought back
--- @ask
# Ask __@ti2 two questions__
flow
- @q1 Long-term assets, investments // not for trading, or loans to others? | @q1b Yes > Investing
- @q2 The company's own lenders or owners? | @q2b Yes > Financing
- @q3 (end) __@q3b* Operating__
--- @ent
# The entry __@ti3 tells you both__
journal Cub Entertainment buys new screens
- @e1 Dr __@e1b Equipment__ | 116,000
- @e2 Cr Cash | __@e2b 116,000__
list plain
- @e3 The cash line gives __@e3b the amount__
- @e4 The other line gives __@e4b* the section__
```

Now, [ti1] what goes in each section? [o0] [o0b] Operating is the everyday business. [o1] For Cub, that's ticket sales, [o2] wages, and film rentals. [i0] [i0b] Investing is buying and selling things that last. [i1] New screens go here, [i2] and so does the cash from selling old projectors. [i3] So do loans that Cub makes to somebody else. [f0] And [f0b] financing is about the people who fund the company, its lenders and its owners. [f1] That's money it borrows, [f2] principal it pays back, [f3] and its own stock, when it sells some or buys it back. [ask] When you aren't sure, ask [ti2] two questions. [q1] Is it about long-term assets, investments not for trading, or loans to others? [q1b] That's investing. [q2] Is it about the company's own lenders or owners? [q2b] That's financing. [q3] If both answers are no, it's [q3b] operating. [ent] Or think of the journal entry, because it [ti3] tells you both things you need. [e1] Cub debits [e1b] equipment [e2] and credits cash for [e2b] $116,000. [e3] The cash line gives you [e3b] the amount, [e4] and the other line gives you [e4b] the section. Equipment means investing.

## Interest, dividends, and taxes (tricky)

```screen
# Cub Entertainment pays its bank __@ti1 $37,000__
stack max=37000 One check, two sections
- @p1 gray 25000 __@p1b $25,000__ ;; Principal: financing
- @p2 green 12000 __@p2b $12,000__ ;; Interest: operating
text @p3 The interest is an expense, so it __@p3b* goes with net income__
--- @fdx
# At FedEx, __@ti2 each one__ goes to a different section
logo fedex
table Paid in fiscal 2026 | Amount | Section
- @x1 For planes, trucks, and equipment | ((@x1b=black $3.8 billion)) | @x1c __@x1d Investing__
- @x2 To lenders, as interest | ((@x2b=black $881 million)) | @x2c __@x2d* Operating__
- @x3 To shareholders, as dividends | ((@x3b=black $1.4 billion)) | @x3c __@x3d* Financing__
small Rounded, from FedEx's Form 10-K for fiscal 2026
--- @test
# Does it go into __@ti3 net income__?
table The cash flow | In net income? | Section
- @n1 __@n1b Interest paid__ | Yes | @n1c __@n1d Operating__
- @n2 __@n2b Interest and dividends received__ | Yes | @n2c __@n2d Operating__
- @n3 __@n3b Income taxes paid__ | Yes | @n3c __@n3d Operating__
- @n4 __@n4b Dividends paid__ | @n4c __@n4d=yellow No__ | @n4e __@n4f* Financing__
--- @lease
# What if Cub Entertainment __@ti5 leases two things__?
cards h=230
- @y5 ![projector] New projectors, on a finance lease ;; Principal: __@y6 financing__ // Interest: __@y7 operating__
- @y8 ![office] An office, on an operating lease ;; The whole payment: __@y9* operating__
--- @decl
# Only dividends __@ti4 that were paid__ count
tacct Dividends payable
- @t1 right January 1 | 3,000
- @t2 right Declared | 20,000
- @t3 left Paid | ((@t3b 18,000))
- @t4 right (total) December 31 | 5,000
text @t5 Financing shows __@t5b* $18,000__, not $20,000
--- @nfp
# Not-for-profits __@ti6 have donors__ instead of owners
cards h=230
- @c5 ![stage] A gift for // this year's shows ;; __@c5b Operating__
- @c6 ![theater] A gift only for // a new building ;; __@c6b* Financing__
```

Here are the ones that people miss. Cub writes its bank [ti1] one check for $37,000. [p1] [p1b] $25,000 of it pays back principal, and that's financing. [p2] The other [p2b] $12,000 is interest, and that's operating. [p3] Interest is an expense, so it [p3b] goes with net income, even though a loan is behind it. [fdx] FedEx shows the difference. In fiscal 2026, [x1] it paid [x1b] $3.8 billion for planes, trucks, and other equipment, [x1c] and that's [x1d] investing. [x2] It paid lenders [x2b] $881 million of interest, [x2c] and that's [x2d] operating. [x3] It paid shareholders [x3b] $1.4 billion of dividends, [x3c] and that's [x3d] financing. So [ti2] each one goes somewhere else. [test] What's the test? Ask whether it goes into [ti3] net income. [n1] [n1b] Interest you pay does, [n1c] so it's [n1d] operating. [n2] [n2b] Interest and dividends you receive do, too. [n2c] That's [n2d] operating. [n3] So do [n3b] income taxes, [n3c] and they're [n3d] operating, even when the tax is on selling a building. [n4] But [n4b] dividends you pay [n4c] [n4d] never do, [n4e] so they're [n4f] financing. [lease] The same test works if Cub [ti5] leases something. [y5] Say it gets new projectors on a finance lease, which works like a loan. So the principal is [y6] financing, and the interest is [y7] operating. [y8] Or say its office is on an operating lease. That's just rent, so the whole payment is [y9] operating. [decl] And only dividends [ti4] that were paid count. [t1] Cub owed $3,000 at the start of the year [t2] and declared $20,000 more. [t4] At the end, it still owes $5,000, [t3] so it must have paid [t3b] $18,000. [t5] That's [t5b] the number in financing, not the $20,000. [nfp] A not-for-profit uses the same three sections, but it [ti6] has donors instead of owners. [c5] A gift for this year's shows is [c5b] operating. [c6] But when the donor says that the cash is only for a new building, it's [c6b] financing.

## A sale, and a fire (old)

```screen
# Cub Entertainment sells an old projector for __@ti1 $8,000__
[left 38]
image projector 1:1 w=460
[right]
table The sale |
- @j1 Cash received | ((@j1b=black $8,000))
- @j2 Carrying amount | (5,000)
- (total) @j3 Gain, in net income | ((@j3b=black $3,000))
text @j4 Investing shows __@j4b* all $8,000__, // __@j5=yellow not the $3,000 gain__
--- @more
# Three more that __@ti3 can surprise you__
cards h=200
- @o3 ![scissors] A penalty for paying // a loan off early ;; __@o3b Financing__
- @o4 ![share-price] Stocks bought // to trade ;; __@o4b Generally operating__
- @o5 ![digital-coin] Crypto from sales, // sold almost at once ;; __@o5b* Operating__
--- @fire
# Insurance money __@ti2 follows what was lost__
[left 38]
image burned 1:1 w=460
[right]
big @r1 A fire at Panda Industries
table The insurer pays for |
- @r2 __@r2b The inventory__: $150,000 | @r2c __@r2d Operating__
- @r3 __@r3b The warehouse__: $320,000 | @r3c __@r3d* Investing__
```

Now for something Cub sells. [j1] Cub gets [ti1] [j1b] $8,000 for an old projector. [j2] On the books, it was still worth $5,000, [j3] so there's a gain of [j3b] $3,000 in net income. What goes in investing? [j4] It's [j4b] all $8,000, the whole amount of cash, and [j5] not just the gain. [more] Here are three more that can [ti3] surprise you. [o3] If a company pays a loan off early and there's a penalty, that's part of paying the loan back, so it's [o3b] financing. [o4] Stocks that it buys to trade are [o4b] generally operating. [o5] And if customers pay in crypto, and the company sells it almost at once, that's [o5b] operating. It's really just collecting from customers. [fire] What about insurance money? It [ti2] follows whatever was lost. [r1] Say there's a fire at Panda Industries. [r2] The insurer pays $150,000 for [r2b] the inventory, [r2c] and that's [r2d] operating, because selling inventory would've been operating. [r3] It pays $320,000 for [r3b] the warehouse, [r3c] and that's [r3d] investing.

## Customers, loans, and part-owners (loans)

```screen
# Two notes, and __@ti1 where each one came from__
buckets h=190
- @a1 ![movie-party] A customer's note
  - @a1 It is for renting the theater, // and __@a1b runs for two years__
  - @a2 $9,000 comes in: __@a2b* operating__
- @a3 ![handshake] A loan to a supplier
  - @a3 The theater __@a3b lent the money__
  - @a4 $6,000 comes in: __@a4b* investing__
text @a5 The interest on either one is __@a5b operating__
--- @fact
# Getting cash early from __@ti2 what customers owe__
cards h=220
- @g1 ![invoice] __@g1b Sell__ the receivables ;; The customers' money, sooner: __@g1c* operating__
- @g2 ![bank] __@g2b Borrow__ against them ;; It has to be paid back: __@g2c* financing__
--- @eqm
# Cub Entertainment owns 30% of __@ti3 a film studio__
[left 38]
image film-studio 1:1 w=460
[right]
table | Its share // of earnings | Its cash // received
- @h1 Year 1 | __@h1b $40,000__ | __@h1c $30,000__
- @h2 Year 2 | __@h2b 20,000__ | __@h2c 45,000__
- (total) @h3 In total | ((@h3b=black $60,000)) | @h4 ((@h4b=black $75,000))
--- @split
# Year 2's $45,000 __@ti4 goes to two sections__
text @u0 Earnings of $60,000, less Year 1's check of $30,000: __@u0b $30,000 is left__
stack max=45000 __@u4 The cumulative earnings approach__
- @u1 green 30000 __@u1b $30,000__ ;; Still out of earnings: operating
- @u2 gray 15000 __@u2b $15,000__ ;; Past them: investing
text @u3 That is __@u3b=yellow* part of its own investment, coming back__
--- @nat
# Or ask __@ti5 where the studio got the money__
cards h=220
- @x5 ![movie-night] The studio pays out // what a film earned ;; __@x5b Operating__
- @x6 ![empty-warehouse] The studio sells a building // and pays that out ;; __@x6b* Investing__
text @x7 This is the __@x7b nature of the distribution approach__
```

Two amounts can look alike, so ask [ti1] where each one came from. [a1] A company rents the whole theater for a party, and [a1b] signs a two-year note. [a2] When Cub collects $9,000 on it, that's money from a customer, so it's [a2b] operating, no matter how long the note runs. [a3] But say Cub [a3b] lent money to a supplier. [a4] When it gets $6,000 of that back, it's [a4b] investing. [a5] The interest on either one is [a5b] operating. [fact] A company can also get cash early from [ti2] what its customers owe. [g1] If it [g1b] sells its receivables, that's customers' money, just sooner, so it's [g1c] operating. [g2] If it [g2b] borrows against them, it's a loan, and that's [g2c] financing. [eqm] Then there's money from a company you partly own. Suppose Cub owns 30% of [ti3] a film studio, and uses the equity method. So 30% of what the studio earns goes into Cub's net income. [h1] In Year 1, that's [h1b] $40,000, and the studio pays Cub [h1c] $30,000 in cash. [h2] In Year 2, it's [h2b] $20,000, and the cash is [h2c] $45,000. [h3] So far, its share of the earnings is [h3b] $60,000, [h4] but it's received [h4b] $75,000. [split] So Year 2's check [ti4] goes to two sections. [u0] Of the $60,000 of earnings, Year 1's check used up $30,000, [u0b] and $30,000 is left. [u1] So the first [u1b] $30,000 still comes out of earnings, so it's operating. [u2] The last [u2b] $15,000 goes past them. [u3] That's [u3b] part of Cub's own investment coming back, so it's investing. That's [u4] the cumulative earnings approach. [nat] A company can also choose to ask [ti5] where the studio got the money. [x5] If it's paying out what a film earned, that's [x5b] operating. [x6] If it sold a building and paid that out, it's [x6b] investing. [x7] That's called [x7b] the nature of the distribution approach.

## No cash, no line (noncash)

```screen
# Cub Entertainment pays for land __@ti1 with its own stock__
journal Land for a second theater
- @y1 Dr __@y1b Land__ | 100,000
- @y2 Cr __@y2b Common stock and additional paid-in capital (APIC)__ | 100,000
text @y3 There is __@y3b=yellow* no cash line__, so nothing goes on the statement
--- @disc
# It goes __@ti2 in the disclosures__ instead
[left 38]
image notes 1:1 w=460
[right]
big @z0 Investing and financing, without cash
list plain
- @z1 __@z1b Stock__ for land
- @z2 Bonds that __@z2b become stock__
- @z3 A building bought with // __@z3b a loan from the seller__
```

What if there's no cash at all? Cub wants land for a second theater, and pays [ti1] with its own stock. [y1] The entry debits [y1b] land for $100,000 [y2] and credits [y2b] common stock and additional paid-in capital. [y3] There's [y3b] no cash line, so there's nothing to put on the statement. [disc] But it's still a big deal, so it goes [ti2] in the disclosures. [z0] The same is true of [z1] [z1b] stock for land, [z2] bonds that [z2b] turn into stock, [z3] and a building that's bought with [z3b] a loan from the seller.

## A theater's whole year (whole)

```screen
# Cub Entertainment's cash, __@ti1 in three sections__
statement Cub Entertainment ;; Statement of cash flows | This year
- @w1 __@w1b Operating activities__ | ((@w1c $70,000))
- @w2 > __@w2b New screens__ | (116,000)
- @w3 > __@w3b Projector, loan, and film studio__ | 29,000
- @w4 (total) __@w4b Investing activities__ | ((@w4c=black (87,000)))
- @w5 > __@w5b New bank loan__ | 90,000
- @w6 > __@w6b Principal and dividends paid__ | (43,000)
- @w7 (total) __@w7b Financing activities__ | ((@w7c=black 47,000))
- @w8 (double) __@w8b=arrow Increase in cash__ | ((@w8c $30,000))
--- @br
# It explains __@ti2 all of the change__
bridge h=400 max=128000 $
- @v1 (start) January 1 | ((@v1b=black 50,000))
- @v2 Operating | ((@v2b=black +70,000))
- @v3 Investing | ((@v3b=black -87,000))
- @v4 Financing | ((@v4b=black +47,000))
- @v5 (total) December 31 | ((@v5b 80,000))
--- @read
# So __@ti3 what kind of theater__ is it?
[left 38]
image cinema 1:1 w=480
[right]
text @l0 __@l0b $30,000 more__ than a year ago
list plain
- @l1 Its business __@l1b brings in cash__
- @l2 It is __@l2b buying new screens__
- @l3 It __@l3b borrowed part of the money__
big @l4 It is __@l4b* growing__
```

Now let's look at [ti1] Cub's whole year. [w1] Its [w1b] operating activities brought in [w1c] $70,000. [w2] In investing, it spent $116,000 on [w2b] new screens, [w3] and got $29,000 back from [w3b] the projector, the supplier, and the film studio. [w4] So [w4b] investing used [w4c] $87,000. [w5] In financing, it borrowed $90,000 with [w5b] a new loan, [w6] and paid $43,000 in [w6b] principal and dividends. [w7] So [w7b] financing brought in [w7c] $47,000. [w8] Together, cash [w8b] went up by [w8c] $30,000. [br] And that explains [ti2] all of the change. [v1] Cub started with [v1b] $50,000. [v2] Add [v2b] $70,000, [v3] take away [v3b] $87,000, [v4] add [v4b] $47,000, [v5] and it ends with [v5b] $80,000. [read] Remember the three theaters, [l0] each with [l0b] $30,000 more? Now we can tell [ti3] what kind this one is. [l1] Its business [l1b] brings in cash. [l2] It's [l2b] buying new screens, [l3] and it [l3b] borrowed part of the money to do it. [l4] That's a theater that's [l4b] growing.

## The whole thing on one screen (recap)

```screen
# Operating, investing, or financing?
recap
- @r1 :wallet: What counts | @r1b Cash, equivalents, __@z4* and restricted cash__
- @r2 :building-2: Investing | @r2b __@z5* Long-term assets__, and loans to others
- @r3 :landmark: Financing | @r3b Its own __@z6* lenders and owners__
- @r4 :store: Operating | @r4b __@z7* Everything else__
- @r5 :percent: Interest, taxes | @r5b __@z8* Operating__
- @r6 :coins: Dividends paid | @r6b __@z9=yellow* Financing__
```

Here it is on one screen. [r1] Cash includes [r1b] equivalents [z4] and restricted cash. [r2] Investing is [r2b] [z5] long-term assets and loans to others. [r3] Financing is [r3b] the company's own [z6] lenders and owners. [r4] Operating is [r4b] [z7] everything else. [r5] Interest and taxes [r5b] are [z8] operating. [r6] And dividends paid [r6b] are [z9] financing. If you can say what the cash was for, you can say where it goes.

## Where to go next (outro)

[links] That's the three sections. [next] In the next video, we'll take the cash flows that people get wrong the most, and sort them one by one. [date] Nice work getting through this one.
