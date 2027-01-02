---
number: 14.6
title: A consolidation worksheet // from start to finish
subtitle: One group, every elimination, and the finished statements
bear: high-five
voice: Brendon
spoken: shine
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## Two sets of books, one worksheet (hook)

```screen
# A worksheet turns two sets of books __@ti1 into one__
[left 38]
image two-books 1:1 w=480
[right]
list plain
- @h1 A parent and its subsidiary // __@h1b keep separate books__
- @h2 Investors need __@h2b one set of statements__
- @h3 The consolidation worksheet // __@h3b* is where you build it__
--- @cols
# The worksheet has __@ti2 four columns__
table Column | What goes in it
- @c1 The parent | Its own books
- @c2 The subsidiary | Its own books, __@c2b* 100% of every line__
- @c3 Eliminations | Entries that take out // __@c3b* what is only between the two__
- @c4 The group | __@c4b Add across__
```

A consolidation worksheet takes the books of two companies, and turns them [ti1] into one set of statements. [h1] A parent company and its subsidiary [h1b] keep separate books. [h2] But investors need [h2b] one set of statements, [h3] and this worksheet [h3b] is where you build it. [cols] It has [ti2] four columns. [c1] First comes the parent, straight from its own books. [c2] Then the subsidiary, with [c2b] 100% of every line. [c3] The third column is for eliminations. Those are entries that take out [c3b] whatever is only between the two companies. [c4] Then you [c4b] add across, and that's the group. [title] In this video, we'll fill in a whole one. We'll look at [deal] the deal, swap out [one] the investment, and remove [inside] what happened inside the group. Then we'll work out [other] the other owners' part, [sheet] add up all four columns, and read [state] the finished statements.

## The deal (deal)

```screen
# On January 1, Grizzly Inc. __@ti1 buys 80% of Polar Co.__
[left 38]
image eighty-percent-stake 1:1 w=500
[right]
list plain
- @d1 Grizzly Inc. __@d1b sells toys__
- @d1c Polar Co. __@d1d makes puzzles__
- @d2 The price: __@d2b $640,000 in cash__
- @d3 The other 20%: __@d3c a noncontrolling interest (NCI)__, // worth __@d3b $160,000__
- @d4 All of Polar Co.: __@d4b* $800,000__
--- @what
# What is __@ti2 inside the $800,000__?
stack max=800000 All of Polar Co., on the day of the deal
- @a1 gray 500000 __@a1b $500,000__ ;; Net assets, // on its books
- @a2 dark 150000 __@a2b $150,000__ ;; Step-ups
- @a3 green 150000 __@a3b $150,000__ ;; Goodwill
--- @step
# Two things were worth more __@ti3 than the books said__
buckets h=230
- @s1 ![factory-machine] Equipment
  - @s1b Worth __@s1c* $100,000 more__
- @s2 ![customer-cards] Customer relationships
  - @s2b Worth __@s2c* $50,000__, but never recorded
text @s3 Both will last __@s3b* 10 years__
--- @cost
# Grizzly Inc.'s own books use __@ti4 the cost method__
[left 38]
image ledger 1:1 w=460
[right]
list plain
- @m1 The investment stays at __@m1b $640,000__
- @m2 A dividend from Polar Co. // is __@m2b* dividend income__
```

Here's our group. [d1] Grizzly [d1b] sells toys, [d1c] and Polar [d1d] makes puzzles. On January 1, Grizzly [ti1] buys 80% of Polar, [d2] and pays [d2b] $640,000 in cash. [d3] The other 20% stays with other owners. We call that [d3c] the noncontrolling interest, or NCI, and it's worth [d3b] $160,000. [d4] So all of Polar is worth [d4b] $800,000. [what] What's [ti2] inside that? [a1] Polar's own books show [a1b] $500,000 of net assets, which is what it owns, less what it owes. [a2] Some of its things were worth more than the books said, by [a2b] $150,000. [a3] The last [a3b] $150,000 is goodwill. [step] So what was worth more [ti3] than the books said? [s1] Polar's equipment was, [s1b] by [s1c] $100,000. [s2] And its relationships with its customers [s2b] were worth [s2c] $50,000, but they were never on its books at all. These two extra amounts are called step-ups. [s3] And both of these will last [s3b] 10 years. [cost] One more thing. In its own books, Grizzly uses [ti4] the cost method. [m1] So the investment just stays [m1b] at $640,000, [m2] and when Polar pays Grizzly a dividend, Grizzly records [m2b] income.

## Swap out the investment (one)

```screen
# Now it is December 31, and __@ty two columns are full__
[left 38]
image spreadsheet 1:1 w=480
[right]
list plain
- @yy1 The first two columns: // __@yy1b each company's own books__
- @yy2 The entries go __@yy2b* in the third__
- @yy3 Nobody __@yy3b=yellow posts them__ in a company's books
--- @own
# Entry 1 starts with Polar Co.'s own equity, __@ti1 on January 1__
table January 1, Year 1 | Amount
- @q1 Common stock | __@q1b $100,000__
- @q2 Additional paid-in capital | __@q2b 150,000__
- @q3 Retained earnings, __@q3c* January 1__ | __@q3b 250,000__
- @q4 (total) Polar Co.'s own equity | ((@q4b $500,000))
--- @ent
# Entry 1: trade the investment __@ti2 for what it stands for__
journal On the worksheet
- @j1 Dr __@j1b Polar Co.'s own equity__ | 500,000
- @j2 Dr __@j2b Equipment, net__ | 100,000
- @j3 Dr __@j3b Customer relationships__ | 50,000
- @j4 Dr __@j4b Goodwill__ | 150,000
- @j5 Cr __@j5b* Investment in Polar Co.__ | 640,000
- @j6 Cr __@j6b* Noncontrolling interest__ | 160,000
--- @car
# To remember it, think of __@ti3 CAR IN BIG__
[left 38]
image car-in-big 1:1 w=500
[right]
table
- @k1 CAR | __@k1b Common stock, paid-in capital, // and retained earnings__
- @k2 IN | __@k2b Investment, and // noncontrolling interest__
- @k3 BIG | __@k3b Book value to fair value, // intangibles, and goodwill__
text @k4 Each side: __@k4b $800,000__
--- @dep
# Entry 2: one of __@ti4 the 10 years__ is used up
table Step-up | On January 1 | Used in Year 1
- @x1 Equipment | $100,000 | __@x1b $10,000__
- @x2 Customer relationships | 50,000 | __@x2b 5,000__
- @x3 (total) Extra expense | | ((@x3b $15,000))
text @x4 Goodwill, at a public company: __@x4b=yellow* no amortization__
--- @depj
# The worksheet adds __@ti5 the extra expense__
journal On the worksheet
- @y1 Dr __@y1b* Operating expenses__ | 15,000
- @y2 Cr __@y2b Equipment, net__ | 10,000
- @y3 Cr __@y3b Customer relationships__ | 5,000
text @y4 Polar Co.'s own books __@y4b never had the step-ups__
```

Now it's December 31, and [ty] the first two columns are full. [yy1] They come straight from [yy1b] each company's own books. [yy2] Our entries go [yy2b] in the third. [yy3] They stay on the worksheet, and nobody [yy3b] posts them in either company's books. [own] Entry 1 takes out Polar's own equity, because a group can't own shares in itself. [q1] Polar has common stock of [q1b] $100,000, [q2] paid-in capital of [q2b] $150,000, [q3] and retained earnings of [q3b] $250,000. Be careful with that one. It's the balance [q3c] on January 1, [ti1] the day of the deal, and not the one at the end of the year. [q4] Together, that's [q4b] $500,000. [ent] So [j1] debit [j1b] Polar's equity for $500,000. [j2] Debit [j2b] equipment for its step-up, $100,000. [j3] Debit [j3b] the customer relationships, $50,000, [j4] and debit [j4b] goodwill, $150,000. [j5] Then credit [j5b] the investment for $640,000, and it's gone. [j6] And credit [j6b] the noncontrolling interest for $160,000. We've traded one line [ti2] for everything that it stands for. [car] To remember that entry, think of [ti3] {CAR IN BIG|car, in, big}. [k1] C, A, R is [k1b] the subsidiary's equity. [k2] I, N is [k2b] the investment, and the noncontrolling interest. [k3] And B, I, G is [k3b] book value going up to fair value, then intangibles, and goodwill. [k4] Each side comes to [k4b] $800,000. [dep] Entry 2 is for the year that has gone by. Both step-ups last [ti4] 10 years, so a tenth of each is used up. [x1] That's [x1b] $10,000 for the equipment, [x2] and [x2b] $5,000 for the customer relationships. [x3] So the group has [x3b] $15,000 more expense. [x4] A public company [x4b] doesn't amortize goodwill. It only tests it for impairment. [depj] [y1] Debit [y1b] operating expenses for $15,000, [y2] and credit [y2b] the equipment, [y3] and [y3b] the customer relationships. [y4] Why on the worksheet? Because Polar's own books [y4b] never had the step-ups, so they're missing [ti5] this expense.

## Take out what happened inside (inside)

```screen
# Polar Co. pays __@ti1 a $20,000 dividend__
stack max=20000 Where the money went
- @v1 gray 16000 __@v1b $16,000__ ;; 80%, to Grizzly Inc.: __@v1c* it never left the group__
- @v2 green 4000 __@v2b $4,000__ ;; 20%, to the others
text @v3 Grizzly Inc. recorded its part as __@v3b dividend income__
--- @divj
# Entry 3: take __@ti2 the dividend__ out
journal On the worksheet
- @w1 Dr __@w1b* Dividend income__ | 16,000
- @w2 Dr __@w2b Noncontrolling interest__ | 4,000
- @w3 Cr __@w3b Dividends declared__ | 20,000
text @w4 Polar Co.'s profit is in already, so this would __@w4b=yellow* count it twice__
--- @puz
# Polar Co. also sells puzzles __@ti3 to Grizzly Inc.__
[left 38]
image puzzles 1:1 w=480
[right]
list plain
- @p1 They cost Polar Co. __@p1b $45,000__
- @p2 Grizzly Inc. pays __@p2b $60,000__
- @p3 Polar Co.'s profit: __@p3b $15,000__
- @p4 On December 31, __@p4b* a third of them // are still on the shelf__
--- @puj
# Entry 4: take out __@ti4 the whole sale__
journal On the worksheet
- @u1 Dr __@u1b* Sales__ | 60,000
- @u2 Cr __@u2b* Cost of goods sold__ | 60,000
text @u3 The group only __@u3b moved them to another shelf__
--- @shelf
# Some of the profit __@ti5 has to wait__
stack max=15000 Polar Co.'s profit on the puzzles: $15,000
- @o1 gray 10000 __@o1b $10,000__ ;; Sold to customers
- @o2 green 5000 __@o2b $5,000__ ;; Still on the shelf
--- @ent5
# Entry 5: take out __@ti8 the profit on the shelf__
journal On the worksheet
- @o3 Dr __@o3b* Cost of goods sold__ | 5,000
- @o4 Cr __@o4b* Inventory__ | 5,000
text @o5 Take out __@o5b* all of it__, not 80%
--- @owe
# Entry 6: take out __@ti6 the unpaid bill__
[left 34]
image pocket-to-pocket 1:1 w=420
[right]
journal On the worksheet
- @n1 Dr __@n1b* Accounts payable__ | 30,000
- @n2 Cr __@n2b* Accounts receivable__ | 30,000
text @n3 Net income __@n3b does not change__
```

Next, take out what the two companies did with each other. In December, Polar pays [ti1] a $20,000 dividend. [v1] 80% of it, [v1b] $16,000, goes to Grizzly, so that money [v1c] never left the group. [v2] The other [v2b] $4,000 goes to the other owners. [v3] And Grizzly recorded its part as [v3b] income. [divj] So for Entry 3, [w1] debit [w1b] dividend income, to take out the $16,000. [w2] Debit [w2b] the noncontrolling interest for $4,000, because those owners took some of their money out. [w3] And credit [w3b] Polar's dividends for all of [ti2] the $20,000. [w4] Why can't Grizzly keep that income? Polar's whole profit is already in the group, so [w4b] you'd count it twice. [puz] Polar also sells some puzzles [ti3] to Grizzly. [p1] They cost Polar [p1b] $45,000 to make, [p2] and Grizzly pays [p2b] $60,000 for them. [p3] So Polar has a profit of [p3b] $15,000. [p4] By December 31, Grizzly has sold most of them, but [p4b] a third are still on the shelf. [puj] For the group, that wasn't a sale. [u3] The puzzles only [u3b] moved to another shelf. So Entry 4 takes out [ti4] the whole thing. [u1] Debit [u1b] sales for $60,000, [u2] and credit [u2b] cost of goods sold for $60,000. [shelf] Then look at the profit. [o1] Two thirds of it, [o1b] $10,000, is fine, because customers bought those puzzles. [o2] But [o2b] $5,000 is still sitting on the shelf, so it [ti5] has to wait until Grizzly sells them. [ent5] So Entry 5 takes out [ti8] the profit on the shelf. [o3] Debit [o3b] cost of goods sold for $5,000, [o4] and credit [o4b] inventory, which brings those puzzles back to what they cost Polar. [o5] And take out [o5b] all of it, not 80%. [owe] Last, Grizzly still hasn't paid [ti6] $30,000 of that bill. A group can't owe itself money. So for Entry 6, [n1] debit [n1b] accounts payable, [n2] and credit [n2b] accounts receivable. [n3] Net income [n3b] doesn't change.

## The other owners' part (other)

```screen
# They get 20% of the income, but __@ti1 fix it first__
bridge h=400 $
- @b1 (start) Polar Co.'s // own books | 110000
- @b2 Extra // expense | -15000
- @b3 Profit on // the shelf | -5000
- @b4 (total) What you // share | ((@b4b 90000))
--- @dirn
# Who made the profit __@ti2 on the shelf__?
buckets h=230
- @r1 ![puzzles] The subsidiary: __@r1b* an upstream sale__
  - @r2 The other owners __@r2b* share the change__
- @r3 ![toys] The parent: __@r3b a downstream sale__
  - @r4 Their part __@r4b=yellow* does not change__
--- @shr
# Entry 7: give them __@ti3 their 20%__
eq @f1 20% × $90,000 | @f2 = ((@f2b $18,000))
journal On the worksheet
- @f3 Dr __@f3b Net income attributable to NCI__ | 18,000
- @f4 Cr __@f4b* Noncontrolling interest__ | 18,000
--- @tac
# So where does __@ti4 their balance__ end?
tacct Noncontrolling interest
- @t1 right January 1 | __@t1b 160,000__
- @t2 right Their part of the income | __@t2b 18,000__
- @t3 left Dividends to them | __@t3b 4,000__
- @t4 right (total) December 31 | ((@t4b 174,000))
```

Now for the other owners. They get 20% of Polar's income, but you have to [ti1] fix that income first. [b1] Polar's own books say $110,000. [b2] Take off the extra expense on the step-ups, $15,000. [b3] Then take off the $5,000 of profit that's still on the shelf. [b4] So the amount that you share is [b4b] $90,000. [dirn] Why does that profit on the shelf change their part? Ask who made it. [r1] Here, the subsidiary sold to the parent. That's [r1b] an upstream sale. Polar made the profit, [r2] so its other owners [r2b] share the change. [r3] If Grizzly had sold toys to Polar, that would be [r3b] a downstream sale. [ti2] The profit on the shelf would be Grizzly's, [r4] and their part [r4b] wouldn't change. [shr] So [f1] take 20% of $90,000, [f2] and [ti3] their part is [f2b] $18,000. [f3] Entry 7 debits [f3b] net income attributable to the noncontrolling interest, [f4] and credits [f4b] the noncontrolling interest. [tac] And [ti4] their balance? [t1] It started at [t1b] $160,000. [t2] Add [t2b] $18,000 of income, [t3] and take off [t3b] the $4,000 dividend. [t4] They end the year at [t4b] $174,000.

## Add across (sheet)

```screen
# Three entries __@ti1 changed the costs__
table What changed them | Costs
- @e1 Entry 4: the sale of puzzles | __@e1b ($60,000)__
- @e2 Entry 5: the profit on the shelf | __@e2b 5,000__
- @e3 Entry 2: the step-ups | __@e3b 15,000__
- @e4 (total) The change in costs | ((@e4b ($40,000)))
--- @inc
# The group earned __@ti2 $370,000__
table Year 1 | Grizzly Inc. | Polar Co. | Eliminate | The group
- @i1 Sales | $1,200,000 | $520,000 | __@i1b (60,000)__ | __@i1c $1,660,000__
- @i2 Costs and expenses | (920,000) | (410,000) | __@i2b 40,000__ | __@i2c (1,290,000)__
- @i3 Dividend income | 16,000 | | __@i3b (16,000)__ | __@i3c 0__
- @i4 (double) Net income | $296,000 | $110,000 | ($36,000) | ((@i4b $370,000))
--- @who
# Whose __@ti3 $370,000__ is it?
stack max=370000 The group's net income
- @g2 gray 352000 __@g2b* $352,000__ ;; Grizzly Inc.'s stockholders
- @g1 green 18000 __@g1b $18,000__ ;; The other owners
--- @ret
# Retained earnings are __@ti4 Grizzly Inc.'s alone__
tacct The group's retained earnings
- @l1 right Grizzly Inc., January 1 | __@l1b 600,000__
- @l2 right Its part of the income | __@l2b 352,000__
- @l3 left Its own dividends | __@l3b 100,000__
- @l4 right (total) December 31 | ((@l4b 852,000))
text @l5 Polar Co.'s $250,000 __@l5b went out in Entry 1__
--- @ass
# The group has __@ti5 $2,630,000__ of assets
table December 31 | Grizzly Inc. | Polar Co. | Eliminate | The group
- @z1 Current assets | $740,000 | $390,000 | __@z1b (35,000)__ | $1,095,000
- @z2 Investment | 640,000 | | __@z2b (640,000)__ | __@z2c* 0__
- @z3 Equipment, net | 800,000 | 450,000 | __@z3b 90,000__ | 1,340,000
- @z4 Intangibles and goodwill | | | __@z4b 195,000__ | 195,000
- @z6 (double) Total | $2,180,000 | $840,000 | ($390,000) | ((@z6b $2,630,000))
--- @lia
# And the other side __@ti6 agrees__
table December 31 | Grizzly Inc. | Polar Co. | Eliminate | The group
- @aa1 Liabilities | $884,000 | $250,000 | __@aa1b (30,000)__ | $1,104,000
- @aa2 Stock and // paid-in capital | 500,000 | 250,000 | __@aa2b (250,000)__ | 500,000
- @aa3 Retained earnings | 796,000 | 340,000 | __@aa3c (284,000)__ | __@aa3b* 852,000__
- @aa4 NCI | | | __@aa4b 174,000__ | 174,000
- @aa5 (double) Total | $2,180,000 | $840,000 | ($390,000) | ((@aa5b $2,630,000))
```

Now we can add up the columns. One line needs a closer look first, because three entries [ti1] changed the costs. [e1] The sale of puzzles took out [e1b] $60,000. [e2] The profit on the shelf put [e2b] $5,000 back, [e3] and the step-ups added [e3b] $15,000. [e4] So costs go down by [e4b] $40,000. [inc] Here's the income statement. [i1] Sales lose [i1b] the $60,000 that stayed inside, and come to [i1c] $1,660,000. [i2] Costs go down by [i2b] the $40,000, to [i2c] $1,290,000. [i3] The dividend income [i3b] comes out, [i3c] all of it. [i4] And the group earned [ti2] [i4b] $370,000. [who] But [ti3] whose is it? [g1] [g1b] $18,000 belongs to the other owners, [g2] and [g2b] $352,000 is for Grizzly's stockholders. [ret] You need that number for retained earnings, which are [ti4] Grizzly's alone. [l1] Start with its own [l1b] $600,000 from January 1. [l2] Add its part of the income, [l2b] $352,000, [l3] and take off the dividends that it paid to its own stockholders, [l3b] $100,000. [l4] You get [l4b] $852,000. [l5] Polar's old $250,000 isn't in there. It [l5b] went out in Entry 1. [ass] Now the assets. [z1] Current assets lose [z1b] $35,000: the unpaid bill, and the profit on the shelf. [z2] The investment [z2b] goes out, and ends [z2c] at zero. [z3] Equipment gets [z3b] $90,000, which is the step-up after one year. [z4] What's left of the customer relationships comes in, with all of the goodwill: together, [z4b] $195,000. [z6] So the group has [ti5] [z6b] $2,630,000 of assets. [lia] And the other side? [aa1] Liabilities lose [aa1b] the unpaid bill. [aa2] Polar's stock and paid-in capital [aa2b] are gone. [aa3] Retained earnings lose [aa3c] $284,000, and that leaves [aa3b] the $852,000 that we just worked out. [aa4] The noncontrolling interest comes in at [aa4b] $174,000. [aa5] And the total is [aa5b] $2,630,000, so the two sides [ti6] agree.

## The finished statements (state)

```screen
# Check it __@ti1 another way__
stack max=352000 Grizzly Inc.'s part of the income
- @ab4 gray 280000 __@ab3b $280,000__ ;; Earned on its own
- @ab7 green 72000 __@ab6b $72,000__ ;; From Polar Co.
text @ab1 On its own: __@ab1b $296,000__ - __@ab2b $16,000__ of dividends
text @ab5 From Polar Co.: __@ab5b 80% × $90,000__
eq @ab8 $280,000 + $72,000 | @ab9 = ((@ab9b $352,000))
--- @eqy
# The other owners are __@ti2 in equity__
statement Grizzly Inc. and Subsidiary ;; Equity, December 31, Year 1 | Amount
- @ac1 Common stock and additional paid-in capital | $500,000
- @ac2 Retained earnings | 852,000
- @ac3 (total) Grizzly Inc. stockholders' equity | __@ac3b 1,352,000__
- @ac4 Noncontrolling interest | __@ac4b* 174,000__
- @ac5 (double) Total equity | __@ac5b $1,526,000__
--- @chg
# They get a column in __@ti3 the statement of changes in equity__
table Year 1 | Grizzly Inc.'s // stockholders | __@ad0* Noncontrolling // interest__ | Total
- @ad1 January 1 | $1,100,000 | __@ad1b $160,000__ | $1,260,000
- @ad2 Net income | 352,000 | __@ad2b 18,000__ | 370,000
- @ad3 Dividends | (100,000) | __@ad3b (4,000)__ | (104,000)
- @ad4 (double) December 31 | $1,352,000 | __@ad4b $174,000__ | $1,526,000
--- @oci
# Other comprehensive income (OCI) __@ti4 is shared, too__
big @ae0 Say that Polar Co. also had __@ae0b a $10,000 gain in OCI__
stack max=10000 Goes in the group's OCI: $10,000
- @ae1 gray 8000 __@ae1b $8,000__ ;; Grizzly Inc.'s stockholders
- @ae2 green 2000 __@ae2b $2,000__ ;; The other owners
text @ae3 Grizzly Inc.'s own OCI __@ae3b* stays with Grizzly Inc.__
```

You can check that $352,000 [ti1] another way. [ab1] Grizzly's own books say [ab1b] $296,000. Take out [ab2b] the $16,000 dividend, [ab4] and it earned [ab3b] $280,000 on its own. [ab5] Then take [ab5b] 80% of Polar's $90,000. [ab7] That's [ab6b] $72,000 more. [ab8] Add the two, [ab9] and it's [ab9b] $352,000 again. [eqy] Now read the finished statements. On the balance sheet, [ac1] you have Grizzly's stock and paid-in capital, [ac2] and retained earnings. [ac3] That's [ac3b] $1,352,000 for Grizzly's stockholders. [ac4] The noncontrolling interest goes under it, [ac4b] $174,000, [ti2] inside equity. It's not a liability. [ac5] Together, that's [ac5b] $1,526,000. [chg] The statement of changes in equity gives those owners [ad0] a column of their own. [ad1] They start with [ad1b] $160,000, [ad2] get [ad2b] $18,000 of the income, [ad3] and take [ad3b] $4,000 of dividends. [ad4] And they end at [ad4b] $174,000, as they did [ti3] on the balance sheet. [oci] There's one more thing to share. [ae0] Say that Polar also had [ae0b] a $10,000 gain in other comprehensive income, or OCI. All of it goes in the group's OCI, and then you share it [ti4] the same way: [ae1] [ae1b] $8,000 for Grizzly's stockholders, [ae2] and [ae2b] $2,000 for the other owners. [ae3] Anything in Grizzly's own OCI [ae3b] stays with Grizzly.

## The whole thing on one screen (recap)

```screen
# A consolidation worksheet, __@z0 step by step__
recap
- @rr1 :columns-4: Four columns | @rr1b 100% of both companies, __@zz1* then add across__
- @rr2 :replace: The investment | @rr2b Swap it for __@zz2* what it stands for__
- @rr3 :trending-down: The step-ups | @rr3b Record __@zz3* each year's expense__
- @rr4 :scissors: Inside the group | @rr4b Take out __@zz4* all of it__
- @rr5 :users: The other owners | @rr5b Fix Polar Co.'s income, __@zz5* then share it__
- @rr6 :scale: The check | @rr6b No investment left, and __@zz6* both sides agree__
```

Here it is, [z0] step by step. [rr1] Put in [rr1b] 100% of both companies, and after the entries, [zz1] add across. [rr2] Swap the investment [rr2b] for [zz2] what it stands for, as of the day of the deal. [rr3] For the step-ups, [rr3b] record [zz3] each year's expense. [rr4] Whatever happened inside the group [rr4b] comes out, [zz4] all of it. [rr5] For the other owners, [rr5b] fix the subsidiary's income first, [zz5] and then share it. [rr6] And at the end, [rr6b] the investment is zero, and [zz6] both sides agree.

## Where to go next (outro)

[links] It's a long job, but every step is a small one. [next] In the next video, we'll see what changes when the parent uses the equity method in its own books.
