---
number: 13.2
title: Correcting errors
subtitle: Where the fix goes when the old statements were wrong
bear: checklist
links: Accounting Changes and Error Corrections: the chapter, practice questions, and simulations
question: MCQ-FAR-00225
years: as recorded
---

## Hertz goes back (hook)

```screen
# Hertz restates its results
cards
- @when :calendar-days: July 2015 ;; Restates 2012, 2013, // and earlier years
- @cut :trending-down: $235 million ;; Off the pretax income // it had reported
- @areas :file-text: 17 areas ;; Had material // accounting errors
big @q Where does the fix go?
small @when Source: SEC Release No. 33-10601. The $235 million includes revisions made in 2014.
```

In 2015, the car rental company Hertz had to go back and fix its old statements. [when] It restated its results for 2012, for 2013, and for the years before. [cut] Counting some revisions from 2014, that took $235 million off the pretax income it had already reported. [areas] The SEC says that there were material errors in 17 different areas. [q] Now picture just one of those errors on your desk. That year is closed, its statements are out, and you're in a new year. Where does the fix go? [title] In this video, you'll learn where it goes, and why some errors need an entry, while others have already fixed themselves.

## Fix it where it happened (rule)

```screen
# Fix an error where it happened
buckets
- @what What counts as an error
  - @math A math mistake
  - @gaap GAAP applied the wrong way
  - @facts Facts that were overlooked
- @fix How to fix it
  - @restate **Restate** the old years in the report
  - @ppa Adjust **opening retained earnings**, net of tax
  - @never Never through this year's income
```

[what] First, what counts as an error? [math] A math mistake does. [gaap] So does GAAP applied the wrong way. [facts] And so does a fact that was there all along, and got missed. An estimate that turns out wrong isn't an error, as long as it used the best information there was at the time. [fix] Now, a material error in an old year gets fixed in that old year. [restate] If the year is in your report, restate it. [ppa] The effect on all the years before that goes on one line, called a prior period adjustment. It changes opening retained earnings, net of tax. [never] And it never goes through this year's income. This year didn't make the mistake.

## An error that stays (stays)

```screen
# Panda Industries left out $40,000 of depreciation
table The mistake was in Year 1 | <Year 1 | <Year 2
- @e1 Depreciation expense | < @e1 **Too low** | < @y2 [q:Right]
- @n1 Net income | < @n1 **Too high** | < @y2 [q:Right]
- @r1 Retained earnings, year-end | < @r1 **Too high** | < @r2 [g:Still too high]
text @stay It stays wrong until the equipment is gone, or until you correct it
--- @entry
# So it always needs an entry
stack max=40000 The missing depreciation: $40,000
- @tax gray 10000 $10,000 ;; Tax, at 25%
- @re green 30000 $30,000 ;; Retained earnings
journal January 1, Year 3
- @j1 Dr Retained earnings | 30,000
- @j2 Dr Deferred tax liability | 10,000
- @j3 Cr Accumulated depreciation | 40,000
--- @stmt
# This is where a reader sees it
statement Panda Industries ;; Retained earnings, Year 3
- @s1 Beginning balance, as previously reported | $500,000
- @s2 (hl@s2+0.6) Prior period adjustment, net of tax | (30,000)
- @s3 (total) Beginning balance, as restated | $470,000
- @s4 Net income | 120,000
- @s4 Dividends | (30,000)
- @s5 (double) Ending balance | $560,000
```

Our company is Panda Industries. Early in Year 3, it finds out that it left $40,000 of depreciation out of Year 1. Follow the mistake through the statements. [e1] Year 1's expense was too low, [n1] so its net income was too high. [r1] Income closes into retained earnings, so that was too high, too. [y2] Year 2 recorded its own depreciation, so its income is right. [r2] But look at retained earnings. It's still too high, because nothing ever took the mistake out. [stay] And it'll stay that way until the equipment is gone, unless somebody corrects it. [entry] So correct it. [tax] Take out the tax first. At 25%, that's $10,000, [re] and $30,000 is left. [j1] Debit retained earnings for the $30,000. [j2] Debit the deferred tax liability for the $10,000. Panda's tax return had the depreciation right, so only the books overstated the equipment, and the deferred tax on it. If the return had missed it too, this would be a tax refund instead. [j3] And credit accumulated depreciation for the full $40,000. [stmt] Here's what a reader of the Year 3 statements sees. [s1] The balance that was reported before, [s2] the adjustment, [s3] and the balance as restated. [s4] Then the year goes on as usual, with its own income and its own dividends, [s5] down to the ending balance. The mistake never touches the $120,000.

## An error that fixes itself (fixes)

```screen
# This one fixes itself by the end of Year 2
svg h=510
<g><text x="640" y="34" font-weight="500">Year 1</text><text x="1220" y="34" font-weight="500">Year 2</text><path d="M0 62H1620" style="stroke:var(--text);stroke-width:2" /></g>
<text x="0" y="118">Beginning inventory</text>
<g data-at="bi1"><text x="640" y="118" class="ax">Right</text></g>
<g data-at="bi"><text x="1220" y="118">$20,000 too high</text></g>
<path class="gr" d="M0 150H1620" style="stroke-width:1.5" />
<text x="0" y="206">Ending inventory</text>
<g data-at="ei"><text x="640" y="206">$20,000 too high</text></g>
<g data-at="bi1"><text x="1220" y="206" class="ax">Right</text></g>
<path class="gr" d="M0 238H1620" style="stroke-width:1.5" />
<text x="0" y="294">Cost of goods sold</text>
<g data-at="c1"><text x="640" y="294">Too low</text></g>
<g data-at="c2"><text x="1220" y="294">Too high</text></g>
<path class="gr" d="M0 326H1620" style="stroke-width:1.5" />
<text x="0" y="382">Net income</text>
<g data-at="n1"><text x="640" y="382">Too high</text></g>
<g data-at="n2"><text x="1220" y="382">Too low</text></g>
<path class="gr" d="M0 414H1620" style="stroke-width:1.5" />
<text x="0" y="470">Retained earnings, year-end</text>
<rect data-at="r2+0.4" data-fx="fade" data-hide="1" x="1202" y="426" width="130" height="60" rx="8" style="fill:var(--tint)" />
<g data-at="r1"><text x="640" y="470">Too high</text></g>
<g data-at="r2"><text x="1220" y="470">Right</text></g>
<path data-at="bi" data-fx="draw" pathLength="1000" d="M951 193C1072 193 1070 105 1190 105" fill="none" style="stroke:var(--green);stroke-width:4.5;stroke-dasharray:1000 1000" />
<path data-at="bi+1.1" data-fx="fade" d="M1178 93.5l15.7 11.5l-15.7 11.5" fill="none" style="stroke:var(--green);stroke-width:4.5;stroke-linejoin:round;stroke-linecap:round" />
--- @found
# When you find it decides the entry
timeline 0..3 pad=60
- @open span gray 0..1 Year 1
- @open span green 1..2 Year 2: still wrong
- @closed span gray 2..3 Year 3: right again
- @open 1 The miscount
- @closed 2 Year 2 books close
[left 56]
journal Found in Year 2
- @j1 Dr Retained earnings | 20,000
- @j2 Cr Inventory | 20,000
[right]
cap @none Found in Year 3
text @none No entry
small @show Still restate the years shown
small @other The same goes for missed accruals // and prepaid items
```

Now a different kind of error. Say that Panda counted its inventory wrong at the end of Year 1. [ei] The count was $20,000 too high. [c1] When ending inventory is too high, cost of goods sold is too low. [n1] So income is too high, [r1] and so is retained earnings. But here's the difference. [bi] The end of Year 1 is the beginning of Year 2. So Year 2 starts out with $20,000 too much. [c2] That pushes its cost of goods sold up, [n2] and its income down, by the same $20,000. [bi1] As long as Year 2's own count is right, look at what happens to retained earnings. [r2] Income was $20,000 too high, and then $20,000 too low, so it comes out right. That's called a counterbalancing error, and it takes two years. [found] So the entry depends on when you find it. We'll leave out tax here. [open] Say it's still Year 2, and the books are open. Retained earnings is still wrong. [j1] Debit it for the $20,000, [j2] and credit inventory. [closed] But once the Year 2 books close, the error is gone. [none] In Year 3, there's no entry to make. [show] The income of each year was still wrong, though. So if those years are in the report, restate them. [other] And other errors work the same way, such as wages that nobody accrued, or a prepaid item that went straight to expense.

## An asset charged to expense (asset)

```screen
# A machine that went straight to expense
table | Year 1 | Year 2
- @exp What Panda expensed | $50,000 | $0
- @dep What it should have | 10,000 | 10,000
- @net (total) Income was | $40,000 too low | @net2 $10,000 too high
eq @sum $40,000 - $10,000 | @sum+1.5 **= $30,000 too low** by Year 3
--- @back
# Put the machine back, with its depreciation
stack max=50000 The machine on January 1, Year 3: $50,000
- @j2 gray 20000 $20,000 ;; Depreciation so far
- @j3 green 30000 $30,000 ;; Book value
journal January 1, Year 3, before tax
- @j1 Dr Machine | 50,000
- @j2 Cr Accumulated depreciation | 20,000
- @j3 Cr Retained earnings | 30,000
```

Here's one the exam likes, because it works in both directions. On the first day of Year 1, Panda bought a $50,000 machine, with a five-year life and no salvage value. [exp] Somebody charged it all to repairs expense. [dep] It should've been $10,000 of depreciation each year. [net] So Year 1's income was $40,000 too low. [net2] And Year 2, which recorded nothing, was $10,000 too high. [sum] Put the two together, and by the start of Year 3, retained earnings is $30,000 too low, before tax. [back] So bring the machine back. [j1] Put it on the books at its cost. [j2] Give it the two years of depreciation it should have by now. [j3] And the difference goes to retained earnings. That's the machine's book value, not its whole cost. Then Year 3 records its own $10,000, as it normally would.

## One question first: when? (when)

```screen
# Ask when it was found
flow
- @q1 Are that year's books still open? | @a1 Yes > Move it to // the right account
- @q2 Has the error already reversed? | @a2 Yes > No entry
- @end3 (end) Adjust opening retained earnings ;; @net Net of tax
text @shown Either way, restate any wrong year that is in the report
```

Put that together, and there's one thing to ask first. When was it found? [q1] If that year's books are still open, [a1] nothing has closed yet, so just move the amount. Say that a $5,000 repair went to equipment, and you catch it in December. Debit repairs expense, and credit equipment. That's all. [q2] If the books are closed, ask whether the error has already reversed. [a2] If it has, there's no entry. [end3] If it hasn't, adjust opening retained earnings, [net] net of tax. [shown] And if a wrong year is in the report next to this one, restate it, whether there's an entry or not.

## The whole thing on one screen (recap)

```screen
# Two years, two kinds of error
recap
- @r1 Missing depreciation | @r1b Stays wrong, so it needs an entry
- @r2 Inventory, accruals, prepaids | @r2b Reverse in the next year
- @r3 Asset charged to expense | @r3b Cost, less depreciation so far
- @r4 The adjustment | @r4b Opening retained earnings, net of tax
- @r5 This year's income | @r5b Never takes an old year's mistake
```

Here it is on one screen. [r1] Missing depreciation [r1b] stays wrong until you correct it. [r2] Inventory errors, missed accruals, and prepaids [r2b] reverse in the next year. [r3] For an asset that went to expense, [r3b] put back the cost, less the depreciation so far. [r4] The adjustment [r4b] goes to opening retained earnings, net of tax. [r5] And this year's income [r5b] never takes an old year's mistake.

## Your turn (question)

Now you try one from the book. Bear Co. misses some goods in its count, and nobody ever finds out. Follow the mistake through both years, one line at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Year 1 is too low, and Year 2 is too high
[left 56]
table fit After one bad count | <Year 1 | <Year 2
- @b2 Beginning inventory | < Right | < Low
- @e1 Ending inventory | < Low | < @e2 Right
- @c1 Cost of goods sold | < High | < @c2 Low
- (hl@n1) @n1 Net income | < Low | < @n2 High
[right]
answers
- @x1 Overstated; understated ;; Is backward
- @x2 Understated; no effect ;; Stops after Year 1
- @x3 Understated; understated ;; Repeats Year 1
- @ok Understated; overstated
```

Bear left $15,000 of goods out of its count. [e1] So ending inventory in Year 1 is too low. [c1] The missing goods end up in cost of goods sold, which is too high, [n1] and net income is too low. [b2] Now Year 2 starts with that same count, so its beginning inventory is too low. [e2] The count at the end of Year 2 is right. [c2] That makes cost of goods sold too low, [n2] and net income too high, by the same $15,000. [ok] So it's understated, and then overstated. Now the wrong answers. [x1] The first one is backward. It's what you'd get from a count that's too high. [x2] No effect in Year 2 forgets that one year's ending inventory is the next year's beginning inventory. [x3] And understated twice misses the turn. The error reverses in Year 2. It doesn't happen again.

## Where to go next (outro)

That's how you correct an error. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with the entries and the restated balance to work out. [next] In the next video, the year is over, the statements aren't out yet, and something happens. Does it count? [date] See you there.
