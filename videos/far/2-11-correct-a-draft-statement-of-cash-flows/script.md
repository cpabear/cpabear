---
number: 2.11
title: Simulation: correct a draft statement of cash flows
subtitle: Ollerton Hardware Supply, part by part
bear: laptop
strip: Operating lines | Where each item goes | Two totals | Proof
links: This simulation, three more on cash flows, and the chapter
---

## A draft that does not reach the cash balance (hook)

```screen
[left 50]
doc Draft statement of cash flows ;; Ollerton Hardware Supply
- @ops Operating activities | 561,500
- Investing activities | (358,000)
- Financing activities | (265,000)
- (total) (hl@down+0.6) @down Net decrease in cash | (61,500)
[right]
doc Balance sheets ;; Ollerton Hardware Supply
- @bs Cash, end of Year 2 | 412,000
- Cash, end of Year 1 | 317,500
- (total) (hl@up+0.4) @up Increase in cash | 94,500
[full]
note @quote A note at the bottom of the draft ;; "I could not find the difference."
```

Ollerton Hardware Supply is about to send its statement of cash flows to the auditors. [ops] A staff accountant drafted it, [down] and the draft says that cash went down by $61,500. [bs] But look at the balance sheets. [up] Cash went up, by $94,500. [quote] At the bottom of the draft, the accountant left a note: "I could not find the difference." Now the draft is on your desk. [title] We'll find all $156,000 of that difference, and you'll see how to work a simulation like this one from start to finish.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 40,404,1908,200
- @open (until@task) box 2008,228,940,1404
- @task (until@cells) box 160,636,1620,572
- @cells box 1332,1358,504,342
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @task The task ;; Three parts, so scroll down
- @cells Answer cells ;; Yours to fill in
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @close
# Column C is yours to fill in
shot part-1.png w=1440
- @colb (until@colc) box 872,70,346,592
- @colc box 1212,70,510,592
text @minus Enter a **minus sign** if it lowers cash, and a **zero** if it does not belong.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top are the exhibits: the balance sheets, the income statement with some ledger notes, and the draft. [open] Click one, and it opens beside the task. [task] The task is on the left. It has three parts, so you'll have to scroll. [cells] And these are the answer cells. [close] Here's part 1 up close. [colb] Column B is what the draft says. [colc] Column C is yours: the amount that should be there. [minus] If a line lowers cash, use a minus sign. If it doesn't belong in the operating section, enter a zero. So a zero is a real answer here.

## Read what is asked first (plan)

```screen
# Read all three parts before you open an exhibit
table Part | What it asks for | Where to look
- @p1 1 | Six amounts in the operating section | Balance sheets, ledger notes
- @p2 2 | Where five items are reported | Ledger notes
- @p3 3 | Two totals, investing and financing | Ledger notes, balance sheets
--- @skip
# Two facts are only there to distract you
doc Notes from the general ledger ;; Prepared by the controller
- @land Note 6: land acquired by issuing stock | $150,000
- @app ~~@appx Note 6: the same land, appraised in December~~ | ~~@appx $165,000~~
- @loc ~~@locx Note 9: line of credit, with nothing drawn on it~~ | ~~@locx $500,000~~
note @rule When a fact answers none of the parts ;; Let it go, and move on.
```

Before you open an exhibit, read all three parts. [p1] Part 1 wants six amounts in the operating section. Three of them are changes in a balance, so you'll need the balance sheets. [p2] Part 2 asks where five items are reported. For that, you need to know what happened, and the controller's ledger notes tell you. [p3] Part 3 wants two totals, investing and financing, and the notes list most of those payments too. [skip] Some of what's in the ledger notes is there to distract you. [land] In note 6, Ollerton gets land worth $150,000. [app] In December, an appraiser says $165,000. [appx] What counts is the value when Ollerton got it, so skip the appraisal. [loc] In note 9, the bank approves a $500,000 line of credit. [locx] But nothing has been borrowed. [rule] When a fact doesn't answer any of the three parts, let it go.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
svg h=420 w=620
<g data-at="stop" data-fx="fade" data-hide="">
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--track)" stroke-width="16" />
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--green)" stroke-width="16" stroke-linecap="round" pathLength="1000" transform="rotate(-90 310 170)" style="stroke-dasharray:1000 1000" data-at="pause" data-fx="undraw" data-d="8" data-hide="" />
<path d="M284 124V216M336 124V216" stroke="var(--text)" stroke-width="22" stroke-linecap="round" />
<text x="310" y="376" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Stop the video</text>
</g>
```

You'll learn more from this video if you try the simulation first. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell is filled in. [stop] Stop the video here, and come back when you're done. [pause 8]

## The gain (gain)

```screen
strip 1
# The gain is already in net income
[left 59]
doc Ledger note 2: shelving equipment
- @cost Cost | $160,000
- @ad Accumulated depreciation | $118,000
[right]
stack @cash max=64 Cash received: $64,000
- @bv gray 42 $42,000 ;; Carrying amount
- @gain green 22 $22,000 ;; Gain
[full]
table tight Part 1 | Draft | Corrected
- @row Gain on sale of equipment | 22,000 | @ans! **(22,000)**
```

Welcome back. Let's work part 1, starting with the gain on the equipment. [cost] Note 2 says the shelving cost $160,000, [ad] with accumulated depreciation of $118,000, [cash] and it sold for $64,000. [bv] It was on the books at $42,000, [gain] so the gain is $22,000. [row] The draft adds that gain. But it's already inside net income, so adding it counts it again. [ans] Take it out instead: minus $22,000. The cash from the sale belongs in investing.

## Two signs that are backward (signs)

```screen
# The discount is expense with no cash in it
[left 60]
journal Ledger note 4
- @dr Dr Interest expense | 4,000
- Cr Discount on bonds payable | 4,000
[right]
list
- @nocash No cash, so ==@addb add it back==
- @prem Subtract only for a **premium**
[full]
table tight Part 1 | Draft | Corrected
- @row Amortization of discount on bonds | (4,000) | @ans! **4,000**
--- @inv
# Inventory went down, and that helps cash
stack max=745 Inventory at the start of Year 2: $745,000
- @i2 gray 702 $702,000 ;; Still there at the end
- @i3 green 43
text @i4 $43,000 was sold this year, but ==@i4+1 bought earlier==
table tight Part 1 | Draft | Corrected
- @irow Change in inventory | (43,000) | @ians! **43,000**
```

Next, the discount on the bonds. Note 4 says that interest expense includes $4,000 of amortization, and here's the entry behind it. [dr] Debit interest expense, credit the discount. [nocash] There's no cash in that entry. It works just like depreciation, [addb] so add it back. [row] The draft subtracted it. [prem] That's what you do for a premium, and it's easy to flip the two. [ans] The answer is plus $4,000. [inv] Now inventory. Ollerton started the year with $745,000 of it, [i2] and ended with $702,000. [i3] So $43,000 of the goods it sold weren't replaced. They're in cost of goods sold this year, [i4] but Ollerton bought them in an earlier year. They took none of this year's cash, so add the $43,000 back. [irow] The draft has it in parentheses, because inventory went down. [ians] But the sign follows the cash, not the account. Inventory down means plus $43,000.

## A line that is missing, and one that does not belong (liabs)

```screen
# To find a missing line, start from the balance sheet
[left 50]
list tight
- (v@c1) @c1 Accounts receivable
- (v@c1+0.6) Inventory
- (v@c1+1.2) Prepaid rent
- (v@c1+1.8) Accounts payable
[right]
list tight
- (v@c2) @c2 Wages and interest payable
- (v@c2+0.8) Income taxes, payable and deferred
- (x@c3+0.5) @c3 Customer deposits ;; No line in the draft
- (!@c4+0.5) @c4 Dividends payable ;; Has a line, but should it?
--- @two
# Two liabilities went up, and only one belongs here
buckets
- @dep Customer deposits ;; From $15,000 to $27,000
  - @dep2 Cash is in, but it is not revenue yet
- @div Dividends payable ;; From $30,000 to $40,000
  - @div2 Never in net income, so leave it out
table tight Part 1 | Draft | Corrected
- @r1 Change in customer deposits | Not included | @a1! **12,000**
- @r2 Change in dividends payable | 10,000 | @a2! **0**
```

A missing line is harder to catch. So go down the balance sheets, and tick off each operating account that has a line in the draft. [c1] Receivables, inventory, prepaid rent, accounts payable. [c2] Wages and interest, income taxes, deferred taxes. [c3] Customer deposits? There's no line for it. [c4] And dividends payable has a line, but should it? [two] Take those two together. [dep] Customer deposits rose by $12,000. Contractors paid in advance for special orders. [dep2] So the cash is in the bank, but it isn't revenue yet. [r1] That's an operating liability, [a1] so add $12,000. [div] Dividends payable rose by $10,000. That's money owed to the owners. [div2] Dividends never go through net income, so there's nothing to adjust. They're a financing item. [r2] On this line, [a2] the answer is zero. But hold on to that $10,000, because part 3 needs it.

## The total for part 1 (total)

```screen
strip done 1 @t2 $613,500
# Fix the total without starting over
table Part 1 | Draft | Corrected | Difference
- @g Gain on sale of equipment | 22,000 | (22,000) | @g1! (44,000)
- @d Amortization of discount on bonds | (4,000) | 4,000 | @d1! 8,000
- @i Change in inventory | (43,000) | 43,000 | @i1! 86,000
- @c Change in customer deposits | Not included | 12,000 | @k1! 12,000
- @v Change in dividends payable | 10,000 | 0 | @v1! (10,000)
- (total) @t Net cash from operations | 561,500 | @t2! ==@t2+0.4 613,500== | @t1! 52,000
```

The last line of part 1 is the total. The draft's other lines agree with the exhibits, so you can correct its total by the differences. [g] The gain goes from plus $22,000 to minus $22,000. [g1] A wrong sign counts double, so that changes the total by $44,000. [d] The discount goes from minus to plus, [d1] so up $8,000. [i] Inventory, the same way, [i1] up $86,000. [c] Customer deposits [k1] add $12,000, [v] and taking out dividends payable [v1] removes $10,000. [t1] The differences come to $52,000. [t] The draft said $561,500. [t2] So net cash provided by operating activities is $613,500.

## Part 2, one question at a time (classify)

```screen
strip 2
# Ask these questions, in this order
flow
- @q1 Did cash change hands? | No > @q1n Noncash disclosure
- @q2 For a long-term asset? | Yes > @q2y Investing
- @q3 For debt principal or owners? | Yes > @q3y Financing
- (end) @q4 Operating, including interest
--- @machine
# The Kentmore machine has two answers
[left 50]
tacct Note payable, Kentmore Equipment
- @paid left Paid | 18,000
- @buy right Machine | 90,000
- @bal right (total) Ending | 72,000
[right]
list
- @buy2 Noncash disclosure ;; Ollerton signed a note and paid nothing
- @paid2 Financing ;; Cash went out to repay a debt
--- @five
strip done 2 @e2 5 items placed
# The five answers
table Part 2 | Reported as
- @a $64,000 received for the shelving | @a2! **Investing**
- @b Machine acquired by signing a note | @b2! **Noncash disclosure**
- @c $18,000 of principal paid on that note | @c2! **Financing**
- @d Land acquired by issuing stock | @d2! **Noncash disclosure**
- @e Interest paid on the bonds and notes | @e2! **Operating**
```

Part 2. Five items, and you pick where each one is reported. Ask the same questions about each. [q1] Did cash change hands? [q1n] If it didn't, the item isn't in the statement. It's disclosed as a noncash investing and financing activity. [q2] If it did, was the cash for buying or selling a long-term asset, or an investment? [q2y] That's investing. [q3] Was it borrowing, repaying principal, or dealing with the owners? [q3y] Financing. [q4] What's left is operating, and that includes interest. [machine] The hard one is the packaging machine from Kentmore, because one purchase gives you two answers. [buy] Ollerton got a $90,000 machine by signing a three-year note. [buy2] No cash moved, so you disclose it. [paid] Later in the year, Ollerton paid $18,000 of principal. [paid2] That is cash, and it repays a debt, so it's financing. It isn't investing, even though the debt was for a machine. [bal] That leaves $72,000, which is what the balance sheet shows. [five] So here are all five. [a] The $64,000 for the shelving [a2] is investing. The draft reported only the $42,000 carrying amount. [b] The machine [b2] is a noncash disclosure, [c] and the principal [c2] is financing. [d] The land for stock [d2] is noncash too. [e] And interest paid [e2] is operating under U.S. GAAP.

## Investing: how was it paid for? (investing)

```screen
strip 3
# The $400,000 of new equipment was not all cash
[left 48]
table Equipment | At cost
- @beg Start of Year 2 | 1,600,000
- @sold Shelving sold | (160,000)
- @add Added | 400,000
- @fin (total) End of Year 2 | 1,840,000
[right]
stack max=400 Equipment added: $400,000
- @cash gray 310 $310,000 ;; Paid in cash
- @note green 90 $90,000 ;; Note
list
- @only Only the **cash** is an investing outflow
```

Part 3 asks for two totals. Start with investing. The draft says that Ollerton spent $400,000 on equipment. [beg] Equipment started the year at $1.6 million. [sold] The shelving took out $160,000. [fin] It ended at $1.84 million, [add] so $400,000 must have been added. That math is right, but it doesn't say how the equipment was paid for. [cash] Note 3 does: $310,000 in cash, [note] and $90,000 with the Kentmore note. [only] Only the cash is an investing outflow.

## Financing: declared or paid? (dividends)

```screen
# Dividends declared are not dividends paid
[left 55]
tacct Dividends payable
- @paid left Paid | @paid! **110,000**
- @beg right Beginning | 30,000
- @decl right Declared | 120,000
- @fin right (total) Ending | 40,000
[right]
list
- @draft The draft reports what was **declared**
- @here The $10,000 increase belongs here, not in operating
--- @sum
strip done 3 @ftot -$246,000 and -$273,000
# The two totals
[left 44]
statement Investing activities
- @i1 Shelving sold | 64,000
- @i2 Equipment bought | (310,000)
- (double) @itot Net cash used | (246,000)
[right]
statement Financing activities
- @f1 Repayment of bank note | (100,000)
- @f2 Principal, Kentmore note | (18,000)
- @f3 Dividends paid | (110,000)
- @f4 Purchase of treasury stock | (45,000)
- (double) @ftot Net cash used | (273,000)
```

Financing has a trap of its own. The board declared $120,000 of dividends, [draft] and the draft reports all of it as paid. Check that against dividends payable. [beg] At the start of the year, Ollerton owed its stockholders $30,000. [decl] Declaring dividends added $120,000. [fin] At the end of the year, it still owed $40,000. [paid] So it must have paid $110,000. [here] That's where the $10,000 from part 1 goes. [sum] Now add up the totals. [i1] Investing: $64,000 from the shelving, [i2] minus $310,000 for equipment. [itot] That's minus $246,000. [f1] Financing: $100,000 on the bank note, [f2] the $18,000 on the Kentmore note that the draft left out, [f3] $110,000 of dividends, [f4] and $45,000 for treasury stock. [ftot] That's minus $273,000. Both cells need the minus sign.

## Prove it (check)

```screen
strip 4
strip done 4 @e Agrees at $412,000
# Does it reach the cash on the balance sheet?
bridge h=400 max=960 $
- @s (start) Cash, Year 1 | 317.5
- @o Operating | +613.5
- @i Investing | -246
- @f Financing | -273
- @e (total) Cash, Year 2 | 412
small @s In thousands of dollars
--- @found
# Where the $156,000 was
table | Draft | Corrected | Difference
- @fo Operating activities | 561,500 | 613,500 | 52,000
- @fi Investing activities | (358,000) | (246,000) | 112,000
- @ff Financing activities | (265,000) | (273,000) | (8,000)
- (total) (hl@ft+0.5) @ft Change in cash | (61,500) | 94,500 | 156,000
--- @limit
# A total that agrees can still hide a mistake
table Dividends | Draft | Corrected
- @l1 Operating: change in dividends payable | 10,000 | 0
- @l2 Financing: dividends paid | (120,000) | (110,000)
- (total) @l3 Effect on the change in cash | (110,000) | (110,000)
note @l4 Two mistakes that cancel ;; So check that each line is in the right section, too.
```

One more step: prove it. [s] Start with the cash at the beginning of the year, $317,500. [o] Add $613,500 from operations. [i] Take away $246,000 for investing, [f] and $273,000 for financing. [e] You land on $412,000, exactly the cash on the balance sheet. [found] And here's the difference that nobody could find. [fo] The draft was $52,000 too low in operating, [fi] $112,000 too low in investing, [ff] and $8,000 too high in financing. [ft] Net those three, and there's the whole $156,000. [limit] But be careful with a total that agrees. Look at the dividends again. [l1] The draft had $10,000 in operating that didn't belong, [l2] and $10,000 too much paid out in financing. [l3] Together, the effect on cash is the same as in the correct statement. [l4] Two mistakes canceled out, and the total would never have told you. So check that each line is in the right section, too.

## The habits to keep (recap)

```screen
# Five habits for any simulation
recap
- @r1 Read every part first | @r1b Six amounts, five items, two totals
- @r2 Skip what no part asks about | @r2 The appraisal, the credit line
- @r3 Follow the cash, then pick the sign | @r3 Inventory down, cash up
- @r4 Correct the draft, do not rebuild it | @r4b $561,500 + $52,000
- @r5 Prove the total | @r5 $412,000 of cash
```

Most of what we did here works on any simulation. [r1] Read every part first, [r1b] so you know what you're looking for. [r2] Skip the facts that no part asks about. [r3] Follow the cash, and then pick the sign. [r4] When you're given a draft, correct it. [r4b] You don't have to rebuild it. [r5] And when the exhibits give you a number to land on, prove that you land on it.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, with three more on cash flows and the full chapter. [next] In the next video, we'll do another kind: a note to the financial statements, with errors in it for you to find. [date] See you there.
