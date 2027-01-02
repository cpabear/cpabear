---
number: 13.6
title: Ten events after year-end
subtitle: Adjust, disclose, or leave it alone?
bear: lantern
voice: Wren
spoken: shine
links: Subsequent Events: the chapter, practice questions, and simulations
---

## A bankruptcy in January (hook)

```screen
# Kodak's customer __@ti1 failed in January__
logo kodak
timeline 0..10 pad=170
- @k1 0 w=400 December 31, 2001 ;; Kodak's year ends
- @k2 4 ^ w=460 January 22, 2002 ;; Kmart files for __@k2b bankruptcy__
- @k3 10 w=400 March 20, 2002 ;; The date of Kodak's report
text @k4 Which year __@k4b* gets the loss__?
small Kodak's and Kmart's Forms 10-K, both filed in 2002
--- @kod
# Kodak put it in __@ti2 the old year__
logo kodak
[left 38]
image failed-store 1:1 w=460
[right]
list plain
- @q1 A charge of __@q1b $20 million__
- @q2 In the last quarter __@q2b* of 2001__
- @q3 "to provide for the potential // __@q3b=line uncollectible amounts due from Kmart__"
small Eastman Kodak, Form 10-K for 2001, Note 2
```

[k1] Kodak's year ended on December 31, 2001. [k2] Three weeks later, [ti1] Kmart, which owed it money, [k2b] filed for bankruptcy. [k3] Kodak's annual report wasn't out yet. It's dated March 20. [k4] So which year [k4b] gets the loss? [kod] Kodak took [q1] a charge of [q1b] $20 million, [q2] and put it [ti2] in the last quarter [q2b] of 2001. [q3] It was, quote, "to provide for the potential [q3b] uncollectible amounts due from Kmart." [title] In this video, we'll follow one company through ten events after its year ends. We'll [plan] put them on a timeline, and then take [customers] two customers that can't pay, [estimates] three estimates that get an answer, [shares] new shares, [debt] and two debts. Then [after] one event comes too late, and we'll see [result] what all ten did to Year 1.

## One company, and ten events (plan)

```screen
# Panda Industries __@ti1 makes bicycles__
[left 38]
image bike-line 1:1 w=500
[right]
table tight Its draft for Year 1 |
- @d1 Net income | __@d1b $990,000__
- @d2 Shares | __@d2b 225,000__
- @d3 Current assets | __@d3b $1,665,000__
- @d4 Current liabilities | __@d4b $1,425,000__
text @d5 It files with __@d5b* the SEC__
--- @tl
# __@ti2b* Ten things__ happen __@ti2 after December 31__
timeline 0..11 pad=130
- @t0 0 w=230 December 31 ;; Year-end
- @t1 1 ^ w=250 January 8 ;; A bike shop fails
- @t2 2 w=230 January 15 ;; A store burns down
- @t3 3 ^ w=250 January 22 ;; Old bikes are sold
- @t4 4 w=230 January 30 ;; A lawsuit is settled
- @t5 5 ^ w=250 February 3 ;; A bill for repairs
- @t6 6 w=230 February 10 ;; A stock split
- @t7 7 ^ w=250 February 17 ;; New shares are sold
- @t8 8 w=230 February 24 ;; A new loan
- @t9 9 ^ w=250 March 5 ;; The bank gives up a right
- @t10 10 w=230 March 12 ;; __@t10b* Statements issued__
- @t11 11 ^ w=230 March 31 ;; Another lawsuit
--- @three
# Every event gets __@ti3 one of three answers__
cards h=230
- @a1 ![bookkeeper] It was there at year-end ;; __@a1b Adjust__ the numbers
- @a2 ![letter] It came after year-end ;; Write __@a2b=yellow a note__, if it matters
- @a3 ![postbox] The statements are out ;; __@a3b=yellow Leave them alone__
```

Panda Industries [ti1] makes bicycles, [d5] and it files with [d5b] the SEC. [d1] Its draft for Year 1 shows net income of [d1b] $990,000, [d2] on [d2b] 225,000 shares. [d3] Keep an eye on [d3b] current assets [d4] and [d4b] current liabilities too, because both will change. We'll leave out income taxes. [tl] [t0] Its year ends on December 31, [t10] and it issues its statements [t10b] on March 12. [ti2] A lot happens in between. In January, [t1] one customer fails, [t2] another one's store burns down, [t3] old bikes are sold, [t4] and a lawsuit is settled. In February, [t5] a bill comes in for repairs, [t6] the stock is split, [t7] new shares are sold, [t8] and a new loan replaces a note. In March, [t9] the bank gives up a right. [t11] And the last event comes on March 31, after the statements are out. We'll take [ti2b] all ten, one at a time. [three] For each one, [ti3] there are three possible answers. [a1] If the cause was there at year-end, [a1b] adjust the numbers. [a2] If it came later, [a2b] write a note, when it matters. [a3] And once the statements are out, [a3b] leave them alone.

## Two customers that cannot pay (customers)

```screen
# 1. A bike shop files for __@ti1 bankruptcy__
[left 38]
image quiet-bikes 1:1 w=500
[right]
list plain
- @c1 On January 8, it owes // Panda Industries __@c1b $50,000__
- @c2 It has paid late __@c2b* since the summer__
- @c3 Panda Industries expects // to collect __@c3b=yellow none of it__
--- @al
# Year 1 needs __@ti2 $40,000 more__
stack max=50000 The $50,000 that the bike shop owes
- @s1 gray 10000 __@s1b $10,000__ ;; In the allowance
- @s2 green 40000 __@s2b $40,000__ ;; Not in the allowance yet
journal December 31, Year 1
- @j1 Dr __@j1b Credit loss expense__ | 40,000
- @j2 Cr __@j2b Allowance for credit losses__ | 40,000
--- @fi
# 2. A fire destroys __@ti3 another customer's store__
[left 38]
image burned-shop 1:1 w=500
[right]
list plain
- @f1 It owes Panda Industries __@f1b $70,000__, // and it cannot pay
- @f2 It had always paid __@f2b* on time__
- @f3 At year-end, nothing was wrong: // __@f3b=yellow no entry__
--- @no
# So the fire goes in __@ti4 a note__
doc Subsequent events ;; Panda Industries, Year 1
- @n1 (hl@n1b) On January 15, Year 2, a fire destroyed the store of a customer.
- @n2 (hl@n2b) It owed the Company $70,000 at December 31, Year 1.
- @n3 (hl@n3b) The Company does not expect to collect that amount.
- @n4 (hl@n4b) The loss is not reflected in these statements.
--- @fl
# A real fire, __@ti5 a month after year-end__
logo 1-800-flowers
timeline 0..10 pad=170
- @r1 0 w=380 June 28, 2026 ;; The year ends
- @r2 4.2 ^ w=460 July 29, 2026 ;; A fire damages // a building in Ohio
- @r3 10 w=400 September 11, 2026 ;; The report is signed
text @r4 "__@r4b=line no loss related to the fire has been recognized__"
small 1-800-Flowers.com, Form 10-K for the year ended June 28, 2026, note on subsequent events
```

Event one. [c1] On January 8, a bike shop files for [ti1] bankruptcy. It owes Panda [c1b] $50,000. [c2] And it has paid late [c2b] since the summer, so it was already in trouble at year-end. [c3] Panda now expects to collect [c3b] none of it. [al] [s1] Of that, [s1b] $10,000 is already in the allowance for credit losses. [s2] The other [s2b] $40,000 isn't, [ti2] so Year 1 needs that much more. [j1] Debit [j1b] credit loss expense, because the loss was there in Year 1. [j2] And credit [j2b] the allowance, as of December 31. [fi] Event two. A week later, [ti3] a fire destroys another customer's store. [f1] That one owes [f1b] $70,000, and it can't pay either. [f2] But it had always paid [f2b] on time. [f3] At year-end, nothing was wrong, so there's [f3b] no entry in Year 1. [no] It gets [ti4] a note. [n1] First, the note says what happened: [n1b] on January 15, a fire destroyed a customer's store. [n2] Then it says how much money that's about: [n2b] $70,000. [n3] It says that Panda [n3b] doesn't expect to collect it. [n4] And it says that the loss [n4b] isn't in these statements. [fl] Here's a real one. [r1] 1-800-Flowers, which sells flowers and gifts, ended its year on June 28, 2026. [r2] A month later, [ti5] a fire damaged a building in Ohio. [r3] The report was signed in September. [r4] And it says that, quote, "[r4b] no loss related to the fire has been recognized." It's only in a note.

## Three estimates get an answer (estimates)

```screen
# 3. Last year's bikes sell __@ti1 below cost__
[left 38]
image tagged-bikes 1:1 w=500
[right]
table January 22 |
- @i1 The bikes cost | __@i1b $90,000__
- @i2 Sold for, net of selling costs | __@i2b $65,000__
- (total) @i3 Write-down | __@i3b $25,000__
text @i4 The price had been dropping // __@i4b* since September__
--- @wd
# When did __@ti2 the price fall__?
table The price first fell | The loss goes in | The entry
- @w1 In September | __@w1b* Year 1__ | __@w1c Dr Cost of goods sold, Cr Inventory__
- @w2 In January | __@w2b=yellow Year 2__ | __@w2c None in Year 1__
--- @la
# 4. A lawsuit is __@ti3 settled for more__
[left 38]
image rider-sling 1:1 w=500
[right]
stack max=130000 Settled on January 30 for __@l1b $130,000__
- @l1 gray 100000 __@l1a $100,000__ ;; Accrued
- @l2 green 30000 __@l2b $30,000__
text @l3 The rider was hurt __@l3b* in October__
--- @ro
# 5. The final bill is __@ti4 less than expected__
[left 38]
image new-roof 1:1 w=500
[right]
stack max=50000 Accrued for repairs in December: __@o1b $50,000__
- @o2 gray 45000 __@o2b $45,000__ ;; The final bill, February 3
- @o3 green 5000 __@o3b $5,000__
text @o4 The estimate was __@o4b* too high__
--- @en
# One entry adds, and __@ti5 one takes away__
journal Event 4: the lawsuit
- @e1 Dr __@e1b Loss from litigation__ | 30,000
- @e2 Cr __@e2b Estimated liability__ | 30,000
journal Event 5: the repairs
- @e3 Dr __@e3b Accrued liabilities__ | 5,000
- @e4 Cr __@e4b Repairs expense__ | 5,000
--- @br
# Year 1's net income is now __@ti6 $900,000__
bridge h=400 $
- @b0 (start) Draft | 990000
- @b1 Bike shop | -40000
- @b2 Old bikes | -25000
- @b3 Lawsuit | -30000
- @b4 Repairs | +5000
- @b5 (total) Final | ((@b5b 900000))
```

The next three answer a question that Panda already had at year-end. Event three: what are last year's bikes worth? [i1] They cost [i1b] $90,000. [i2] On January 22, Panda sells them for [i2b] $65,000, net of selling costs. [ti1] That's below cost, [i3] by [i3b] $25,000. [i4] And the price had been dropping [i4b] since September. [wd] So the date to look for is [ti2] when the price fell. [w1] That was in September, so [w1b] Year 1 takes the write-down. [w1c] Debit cost of goods sold, and credit inventory. [w2] If it had first fallen in January, the loss would be in [w2b] Year 2, and there'd be [w2c] no entry in Year 1. [la] Event four. [l3] A rider got hurt [l3b] in October, and sued. [l1] Panda accrued [l1a] $100,000 for that. On January 30, it settles for [l1b] $130,000, [ti3] so Year 1 needs [l2] [l2b] $30,000 more. [ro] Event five goes the other way. In December, Panda had its roof repaired, [o1b] and accrued $50,000. [o2] On February 3, the final bill is only [o2b] $45,000. [ti4] [o3] That's [o3b] $5,000 less, [o4] so the estimate was [o4b] too high. [en] For the lawsuit, [e1] debit [e1b] the loss for the other $30,000, [e2] and credit [e2b] the liability, because Panda owes more. For the repairs, [ti5] go backwards. [e3] Debit [e3b] the liability, because Panda owes less. [e4] And credit [e4b] the expense, so that Year 1's cost comes down by $5,000. [br] Now add them up. [b0] The draft said $990,000. [b1] Take off 40,000 for the bike shop, [b2] 25,000 for the old bikes, [b3] and 30,000 for the lawsuit. [b4] Add back 5,000 for the repairs. [b5] Net income is [b5b] [ti6] $900,000.

## More shares, in two ways (shares)

```screen
# 6. Panda Industries __@ti1 splits its stock__
[left 38]
image split-share 1:1 w=480
[right]
list plain
- @p1 February 10: a 2-for-1 split
- @p2 225,000 shares become __@p2b 450,000__
- @p3 Nobody __@p3b* paid for the new ones__
--- @ep
# Year 1's earnings per share are __@ti2 cut in half__
table Panda Industries, Year 1 | Before the split | After the split
- @g1 Net income | $900,000 | __@g1b $900,000__
- @g2 Shares | __@g2a 225,000__ | __@g2b 450,000__
- (total) @g3 Earnings per share | ((@g3b=black $4.00)) | ((@g3c $2.00))
text @g4 And so is __@g4b* every earlier year__ in the report
--- @wh
# A split shows up in __@ti3 three places__
cards h=200
- @h1 :calculator: Earnings per share ;; For __@h1b every year__
- @h2 :table-2: The balance sheet ;; If a company files // __@h2b* with the SEC__
- @h3 :file-text: A note ;; What changed, // __@h3b and when__
--- @sa
# 7. Then it __@ti4 sells 100,000 shares__
[left 38]
image new-holders 1:1 w=500
[right]
table Sold on February 17 | In Year 1?
- @v1 $3,000,000 of cash | __@v1b=yellow No__
- @v2 100,000 shares | __@v2b=yellow No__
- @v3 A note | __@v3b* Yes__
text @v4 This time, the buyers __@v4b* paid__
text @v5 Year 1's earnings per share: // 450,000 shares, __@v5b=yellow* not 550,000__
--- @am
# AMC sold __@ti5 more shares than it had__
logo amc
columns h=270
- (legend) gray Class A shares, in millions
- @m1 gray Outstanding, // December 31, 2020 | ((@m1b=black 173))
- @m2 green Sold in // January 2021 | ((@m2b 187))
text @m3 In the statements for 2020, // the sale is __@m3b* only in a note__
small AMC Entertainment, Form 10-K for 2020, Note 17
```

[p1] Event six. On February 10, Panda [ti1] splits its stock, two for one. [p2] So 225,000 shares become [p2b] 450,000. [p3] Nobody [p3b] paid for the new ones. It's the same company, in smaller pieces. [ep] So Year 1's earnings per share change, as if the new shares had always been there. [g1] Net income is still [g1b] $900,000. [g2] The shares go from [g2a] 225,000 to [g2b] 450,000, [g3] and earnings per share go from [g3b] $4 [ti2] to [g3c] $2. [g4] Do the same for [g4b] every earlier year in the report. [wh] In all, a split shows up in [ti3] three places. [h1] There's earnings per share, for [h1b] every year. [h2] There's the balance sheet, which shows the new number of shares [h2b] when a company files with the SEC. [h3] And there's a note that says what changed, [h3b] and when. [sa] Event seven. A week later, Panda [ti4] sells 100,000 new shares for $3 million. [v4] This time, the buyers [v4b] paid, so it's a new deal. [v1] The cash [v1b] isn't in Year 1, [v2] and neither are [v2b] the shares. [v3] It gets [v3b] a note. On the exam, watch for a question that has both a split and a sale. [v5] Here, Year 1's earnings per share use 450,000 shares, [v5b] not 550,000. [am] {AMC|A M C} did this in a big way. [m1] It ended 2020 with [m1b] 173 million Class A shares. [m2] In January, it sold another [m2b] 187 million, [ti5] which is more than it had. [m3] In its 2020 statements, that's [m3b] only in a note.

## Two debts change places (debt)

```screen
# 8. A note is __@ti1 replaced by a long loan__
[left 38]
image note-swap 1:1 w=500
[right]
stack max=300000 A __@x1b $300,000__ note, due March 1
- @x2 gray 250000 $250,000 ;; Paid with a five-year loan
- @x3 green 50000 __@x3b* $50,000__ ;; Its own cash
text @x4 The new loan came __@x4b* before March 12__, // so __@x5 $250,000 is noncurrent__
--- @wa
# 9. The bank __@ti2 gives up a right__
[left 38]
image bank-waits 1:1 w=500
[right]
list plain
- @y1 At year-end, Panda Industries had // __@y1b=yellow broken a covenant__
- @y2 So the bank could demand __@y2b $400,000__, // a loan that is due in Year 5
- @y3 On March 5, it gives up that right
--- @ho
# Is that __@ti3 long enough__?
timeline 0..18 pad=0
- year gray 0..12 Year 2
- year gray 12..18 Year 3
- @z1 0 w=400 December 31, Year 1 ;; The balance sheet date
- @z2 12 w=340 One year later
- @z3 15 ^ w=400 March 31, Year 3
- @z4 span green 0..15 The bank cannot ask for its money
text @z5 It is __@z5b* more than a year__, // so the loan is noncurrent
--- @mo
# In all, $650,000 __@ti4 leaves current liabilities__
table Panda Industries, December 31, Year 1 | Current | Noncurrent
- @u1 The note | $50,000 | __@u1b $250,000__
- @u2 The bank's loan | $0 | __@u2b $400,000__
text @u3 It still owes __@u3b* the same amount__
```

The next two don't change how much Panda owes. They change where it goes. Event eight is a note. [x1b] In its draft, a $300,000 note is current, because it's due on March 1. [x2] In February, Panda borrows $250,000 for five years, [ti1] and uses it to pay the note. [x3] The other $50,000 is its own cash. [x4] It did that [x4b] before March 12, when the statements were issued. So [x5] $250,000 is noncurrent at year-end, and [x3b] $50,000 stays current. [wa] Event nine is about a bank. [y1] At year-end, Panda had [y1b] broken a covenant, which is a promise in the loan agreement. [y2] So the bank could demand [y2b] all $400,000 of a loan that's due in Year 5, and the draft shows it as current. [y3] On March 5, the bank [ti2] gives up that right for a while. [ho] But is it [ti3] long enough? It has to be more than a year, and you don't count from March. [z1] Start at the balance sheet date, [z2] and go one year. [z3] The bank will wait until March 31, Year 3. [z4] That's 15 months, [z5] so it's [z5b] more than a year, and the loan is noncurrent. [mo] So in all, $650,000 [ti4] leaves current liabilities. [u1] That's [u1b] $250,000 of the note, [u2] and all [u2b] $400,000 of the loan. [u3] Panda still owes [u3b] the same amount.

## The event that came too late (after)

```screen
# 10. A second lawsuit is __@ti1 settled in March__
[left 38]
image late-letter 1:1 w=500
[right]
table March 31 |
- @aa1 Panda Industries pays | __@aa1b $35,000__
- @aa2 Accrued, its best estimate | __@aa2b $20,000__
- (total) @aa3 More loss | __@aa3b $15,000__
text @aa4 The statements __@aa4b=yellow are already out__
--- @tw
# Two lawsuits, and __@ti2 one difference__
table Panda Industries | The first rider | The second rider
- @bb1 Got hurt | In October | __@bb1b In November__
- @bb2 Settled | January 30 | __@bb2b March 31__
- @bb3 The rest of the loss | __@bb3b* Year 1__ | __@bb4b=yellow* Year 2__
--- @er
# Is Year 1 __@ti3 wrong now__?
buckets h=200
- @cc1 ![bookkeeper] In March, it did its best
  - @cc2 $20,000 was the best estimate
  - @cc3 So it is __@cc3b* not an error__
- @cc4 ![gavel] Later, it learned more
  - @cc5 That is __@cc5b a change in estimate__
  - @cc6 $15,000 more loss __@cc6b* in Year 2__
```

The last one looks familiar. [aa4] On March 31, with the statements [aa4b] already out, [ti1] Panda settles a second lawsuit. [aa1] It pays [aa1b] $35,000. [aa2] At year-end, its best estimate was [aa2b] $20,000, [aa3] so the loss is [aa3b] $15,000 more. [tw] Put the two lawsuits [ti2] next to each other. [bb1] Both riders got hurt before year-end, one in October, and one [bb1b] in November. [bb2] But the first case was settled in January, and the second [bb2b] on March 31, after the statements were out. [bb3] So the first one changes [bb3b] Year 1, and the second one goes in [bb4b] Year 2. [er] Does that make Year 1 [ti3] wrong? No. [cc1] In March, [cc2] $20,000 was the best estimate that Panda could make, [cc3] so it's [cc3b] not an error. [cc4] Later, it learned more. [cc5] That's [cc5b] a change in estimate, [cc6] and it goes into income [cc6b] in Year 2.

## What the ten events did (result)

```screen
# Ten events, and __@ti1 what happened to Year 1__
table tight What it did | The events
- @dd1 It changed net income | __@dd1b The bike shop, the old bikes, the first lawsuit, the repairs__
- @dd2 It changed the number of shares | __@dd2b The split__
- @dd3 It moved a debt | __@dd3b The note, and the bank's loan__
- @dd4 Only a note | __@dd4b=yellow The fire, and the new shares__
- @dd5 Nothing at all | __@dd5b=yellow The second lawsuit__
--- @fin
# Year 1, __@ti2 draft and final__
table tight Panda Industries | Draft | Final
- @ff1 Net income | $990,000 | __@ff1b $900,000__
- @ff2 Earnings per share | __@ff2a $4.40__ | __@ff2b $2.00__
- @ff3 Current assets | $1,665,000 | __@ff3b $1,600,000__
- @ff4 Current liabilities | $1,425,000 | __@ff4b $800,000__
- (total) @ff5 Current ratio | __@ff5a 1.17__ | ((@ff5b 2.00))
--- @why
# Why current liabilities fell __@ti3 so much__
bridge h=400 $
- @hh1 (start) Draft | 1425000
- @hh2 The note | -250000
- @hh3 The bank's loan | -400000
- @hh4 Lawsuit | +30000
- @hh5 Repairs | -5000
- @hh6 (total) Final | ((@hh6b 800000))
```

So here's [ti1] what happened to Year 1. [dd1] Four events changed net income: [dd1b] the bike shop, the old bikes, the first lawsuit, and the repairs. [dd2] One changed the number of shares, and that's [dd2b] the split. [dd3] Two of them moved a debt: [dd3b] the note, and the bank's loan. [dd4] [dd4b] The fire and the new shares are only in a note, [dd5] and [dd5b] the second lawsuit did nothing at all. [fin] Look at the draft, [ti2] and then the final. [ff1] Net income went down to [ff1b] $900,000, [ff2] and earnings per share from [ff2a] $4.40 to [ff2b] $2, mostly because of the split. [ff3] Current assets lost the bike shop's debt and the write-down, so they're at [ff3b] $1.6 million. [ff4] And current liabilities fell to [ff4b] $800,000, [ff5] so the current ratio, which is current assets divided by current liabilities, went from [ff5a] 1.17 to [ff5b] 2. [why] That last fall is [ti3] mostly the two debts. [hh1] Start with the draft. [hh2] Take off the part of the note that was replaced, [hh3] and the bank's loan. [hh4] Add 30,000 for the lawsuit, [hh5] and take off 5,000 for the repairs. [hh6] That's [hh6b] $800,000.

## The whole thing on one screen (recap)

```screen
# Events after year-end
recap
- @r1 :pencil: The cause was there | __@r1b* Adjust__, up or down
- @r2 :file-text: The cause came later | __@r2b=yellow* Only a note__, if it matters
- @r3 :scissors: A stock split | __@r3b* Restate EPS__ for every year
- @r4 :users: A sale of shares | A note, and __@r4b=yellow* the same EPS__
- @r5 :landmark: A note replaced, or a covenant waived | It may be __@r5b* noncurrent__
- @r6 :calendar-x: The statements are out | __@r6b=yellow* Leave them alone__
```

Here it is on one screen. [r1] If the cause was there at year-end, [r1b] adjust the numbers, up or down. [r2] If it came later, [r2b] write a note, when it matters. [r3] A stock split [r3b] restates earnings per share. [r4] A sale of shares [r4b] doesn't. [r5] A new long-term loan, or a waiver of more than a year, can make a debt [r5b] noncurrent. [r6] And once the statements are out, [r6b] leave them alone.

## Where to go next (outro)

[links] In a question like this, write two dates at the top of your paper: the day the year ended, and the day the statements were issued. [next] In the next video, we'll put a price on things that aren't for sale, and see the three levels of fair value. [date] Happy studying.
