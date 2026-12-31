---
number: 11.5
title: Simulation: a cash flow hedge over two years
subtitle: Ashgrove Hospitality, five entries and three amounts
bear: laptop
strip: Year 1 | Year 2 | Three amounts | Proof
links: This simulation and the chapter
---

## Two values on one day (hook)

```screen
# One swap, one day, and two values
[left 46]
image notes 1:1 w=440
[right]
table December 31, Year 2
- @b Before it settles | $25,845 asset
- @a After it settles | $24,155 liability
text @q Which one goes in your entry?
```

Ashgrove Hospitality runs hotels, and it has a swap. On December 31, Year 2, its dealer sends two quotes for that swap. [b] One says that it's an asset, worth $25,845. [a] The other says that it's a liability, of $24,155. It's the same swap, on the same day, and both quotes are right. [q] So which one do you use? [title] Let's work the whole simulation, and at the end, we'll prove the last number without the dealer's help.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@none) box 2008,228,940,1392 ;; 1
- @none (until@ent) box 68,1262,1800,52 ;; 2
- @ent box 84,1314,1802,388 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @none No Entry Required ;; It can be the answer
- @ent One table for each entry ;; It has more lines than you need
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits along the top: the loan, the swap, and the hedge file. [open] This one's the hedge file, and it has the market data. Then there are five events, and you write an entry for each. [none] See this box? Sometimes nothing gets recorded, and then you check it. [ent] The table has more lines than any entry needs, so empty lines don't mean that you've missed something. Below the entries, there are three amounts to fill in.

## Put it on a line (plan)

```screen
# Match each rate to the year it is for
timeline 0..3 pad=150
- @y1 span gray 0..1 SOFR 4%
- @y2 span green 1..2 SOFR 5%
- @y3 span gray 2..3 SOFR 3.5%
- @d0 0 Year 1 starts ;; Swap: $0
- @d1 1 Year 1 ends ;; $92,971 asset
- @d2 2 Year 2 ends ;; $25,845 asset, // then $24,155 liability
- @d3 3 Year 3 ends ;; Loan is due
[left 50]
note @loan The loan, $5,000,000 ;; Pays SOFR + 1%
[right]
note @swap The swap, on $5,000,000 ;; Pays 4%, receives SOFR
[full]
text @br ~~@brx The 6.2% borrowing rate~~
```

Before you write anything, get the facts onto one line. [loan] From the loan: $5,000,000, at {SOFR|so-fer} plus 1%. [swap] From the swap: Ashgrove pays 4%, and it receives {SOFR|so-fer}. Now the market data, and be careful here. After the first one, each rate is set on December 31, for the year after. [y1] So 4% is for Year 1. [y2] The 5% has a date in Year 1, but it's for Year 2. [y3] And 3.5% is for Year 3. Then add the swap's values. [d0] It starts at zero. [d1] After a year, it's an asset of $92,971. [d2] And at the end of Year 2, there are those two quotes, before and after the settlement. [d3] A year later, both contracts are over. [br] The file also gives you a borrowing rate of 6.2%. Nothing here uses it, [brx] so let it go.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Finish every entry before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image forecast-hedge-shield 1:1 w=290
```

Try the simulation yourself first. You'll get much more out of this. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every entry is done. [stop] Stop the video here, and come back when you're done. [pause 8]

## Nothing, and then a gain (year1)

```screen
strip 1
# Entry 1: the swap costs nothing and is worth nothing
[left 68]
table January 1, Year 1
- @up Paid up front | $0
- @fv Fair value | $0
- (total) @ans Entry | None
note @not Not the $5,000,000 ;; @notx The notional amount is only there to multiply by
[right]
image currency-option-floor 1:1 w=380
--- @two
strip done 1 @oci $92,971 in OCI
# Entry 2: the whole change goes to OCI
[left 66]
journal December 31, Year 1
- @dr! Dr Interest rate swap | 92,971
- @oci! Cr Other comprehensive income | 92,971
[right]
note @v0 From $0 to $92,971 ;; The swap's new value
note @no No settlement ;; 4% in, and 4% out
image city-bond 1:1 w=310
```

Welcome back. Entry 1 is the day the swap starts. [up] Ashgrove pays nothing for it, [fv] and it's worth nothing yet. [not] But there's a $5,000,000 notional amount in the exhibit, and it's tempting to record that. Don't. Nobody lends it, and nobody pays it. [notx] You multiply by it, and that's all. [ans] So check No Entry Required. [two] Entry 2 is December 31, Year 1. [v0] The swap was worth zero, and now it's worth $92,971. [dr] Debit the swap, because it's an asset now. And the credit? This is a cash flow hedge, so it goes to OCI, [oci] all of it. [no] There's no settlement to record, because {SOFR|so-fer} was 4% for Year 1, and 4% is what Ashgrove pays.

## One day, two steps (year2)

```screen
strip 2
# First the value moves, and then the cash comes in
[left 66]
bridge h=440 $
- @s (start) Start of Year 2 | 92971
- @m Change in value | -67126
- @c Cash received | -50000
- @e (total) End of Year 2 | -24155
[right]
list plain
- @w1 Year 2's cash is due ;; $50,000 coming in
- @w2 Year 3 goes the other way ;; Ashgrove will pay
image working-capital-pipes 1:1 w=290
```

Now December 31, Year 2, the day with two quotes. Here's why there are two. Two things happen to the swap that day, one after the other. [s] It starts the year as an asset of $92,971. [m] First, its value changes. By the end of the year, it's down to $25,845, and that's the quote before the settlement. Why did it fall? A year ago, it looked like two good years. [w1] Now only one of them is left, and it's due today. [w2] And {SOFR|so-fer} for Year 3 is only 3.5%, so next year, Ashgrove will be the one that pays. [c] Then the bank pays what it owes for Year 2, $50,000, and that takes the swap below zero. [e] It's a liability of $24,155, and that's the second quote.

## Entries 3 and 4 (settle)

```screen
strip 2
# Entry 3 stops at the first quote
[left 62]
journal Before the settlement
- @d3! Dr Other comprehensive income | 67,126
- @c3! Cr Interest rate swap | 67,126
[right]
table The swap
- @f1 Start of the year | $92,971
- @f2 First quote | 25,845
- (total) @f3 Down | @a3! $67,126
[full]
note @trap Not $117,126 ;; @trap2 That hides the cash inside a loss
--- @four
strip 2
# Entry 4 is only the cash
[left 60]
journal The settlement
- @d4! Dr Cash | 50,000
- @c4! Cr Interest rate swap | 50,000
[right]
table Year 2
- @g1 Receives | 5%
- @g2 Pays | 4%
- @g3 Difference | 1%
- (total) @g4 On $5,000,000 | @a4! $50,000
```

So entry 3 stops at the first quote. [f1] Take $92,971, [f2] less $25,845. [f3] The swap went down by [a3] $67,126. [d3] The debit goes to OCI, because that's where the gain was, [c3] and the credit is to the swap. [trap] What if you went straight to the second quote? You'd get $117,126. [trap2] That number has $50,000 of cash inside it, and cash isn't a loss. [four] Entry 4 is that cash. [g1] For Year 2, Ashgrove receives 5% [g2] and pays 4%. [g3] That's 1% [g4] on $5,000,000, [a4] or $50,000. [d4] Debit cash, [c4] and credit the swap, because the bank just paid part of what the swap was worth.

## Entry 5 (reclass)

```screen
strip done 2 @a5b Down $117,126
# Entry 5 moves the gain to interest expense
[left 60]
journal December 31, Year 2
- @d5! Dr Other comprehensive income | 50,000
- @c5! Cr Interest expense | 50,000
[right]
list plain
- @w1 Same amount as the cash
- @w2 Same line as the interest
image bond 1:1 w=310
```

Entry 5 is the one from our last video. The cash is in, but AOCI doesn't know that yet. Year 2's interest is now an expense, so the gain that was waiting for it comes out. [w1] How much? The same as the settlement. [d5] Debit OCI for $50,000. [c5] And the credit is to interest expense, [w2] because that's the line it was protecting. [a5b] Not to a gain, and not to cash again.

## The three amounts (amounts)

```screen
strip 3
# Interest expense comes to 5%, not 4%
[left 68]
table Interest expense for Year 2
- @i1 The loan, at 5% + 1% | $300,000
- @i2 From AOCI | (50,000)
- (total) @i3 Net of the hedge | @i3a! $250,000
note @i4 If you got $200,000 ;; @i5 You left out the 1% that Ashgrove pays on top of SOFR
[right]
image loan 1:1 w=380
--- @oci2
strip done 3 @a7 AOCI: -$24,155
# OCI is for the year, and AOCI is what is left
[left 68]
table The swap in equity | Amount
- @o1 Change in value, entry 3 | -67,126
- @o2 Moved to interest expense, entry 5 | -50,000
- (total) @o3 OCI for Year 2 | @o3a! ==@o3a+0.5 -117,126==
- @o4 AOCI at the start of the year | 92,971
- (total) @o5 AOCI at the end of the year | @a7! ==@a7+0.5 -24,155==
[right]
image banker 1:1 w=380
```

Part 2 asks for three amounts. First, interest expense, net of the hedge. [i1] The loan is at {SOFR|so-fer} plus 1%, so that's 6% for Year 2, or $300,000. [i2] Take off the $50,000 from entry 5, [i3] and it's [i3a] $250,000. That's 5% of the loan: the 4% that the swap locked in, and the 1% on top, which Ashgrove always pays. [i4] If you got $200,000, [i5] you left out that 1%. [oci2] Next is OCI for Year 2. Two of your entries touched it. [o1] Entry 3 took it down by $67,126, [o2] and entry 5 took it down by another $50,000. [o3] Together, that's [o3a] negative $117,126. If you stopped at $67,126, you forgot that moving a gain out of OCI counts, too. [o4] Then AOCI. It started the year at $92,971. [o5] Take off the $117,126, [a7] and it's negative $24,155.

## Prove it (check)

```screen
strip 4
# What will Ashgrove pay in Year 3?
[left 68]
table The one payment that is left
- @p1 Pays 4%, receives 3.5% | 0.5%
- @p2 On $5,000,000 | $25,000
- (total) @p3 Worth today, at 3.5% | ==@p3+2.5 $24,155==
note @p4 AOCI matches the swap ;; @p5 Everything older has already gone to interest expense
[right]
image bank 1:1 w=380
--- @flat
strip done 4 @t3 $250,000 a year
# The hedge did its job in every year
table Interest expense | Year 1 | Year 2 | Year 3
- @t1 On the loan | $250,000 | $300,000 | $225,000
- @t2 From AOCI | 0 | (50,000) | 25,000
- (total) @t3 For the year | $250,000 | $250,000 | $250,000
```

Now let's prove that last number without the dealer. After the settlement, the swap has one payment left. [p1] In Year 3, Ashgrove pays 4% and receives 3.5%. [p2] Half a percent of $5,000,000 is $25,000, and it'll owe that a year from now. [p3] Divide by 1.035 to bring it back to today, and you get $24,155. That's the liability. [p4] And AOCI is the same amount, [p5] because everything older has already gone to interest expense. So whenever you've finished a year, compare AOCI with the swap. If they don't match, go back to your entries. [flat] One more look, at all three years. [t1] The loan's interest goes from $250,000 up to $300,000, and then down to $225,000. [t2] The swap gives back $50,000 in Year 2, and it takes $25,000 in Year 3. [t3] And interest expense is $250,000 every time. That's what Ashgrove wanted.

## The habits to keep (recap)

```screen
# Five habits for a hedge simulation
recap
- @r1 Put the rates on a line | @r1b Each with the year it is for
- @r2 Leave the notional alone | @r2b It is only for multiplying
- @r3 Split the settlement day | @r3b Value first, then cash
- @r4 Keep the 1% on the loan | @r4b The swap does not cover it
- @r5 Compare AOCI with the swap | @r5b They should match
```

So here's what to take to your next one. [r1] Put the rates on a line, [r1b] each with the year that it's for. [r2] Leave the notional amount alone. [r2b] You multiply by it, and that's all. [r3] On the settlement day, do two steps: [r3b] the value first, and then the cash. [r4] Keep the extra 1% on the loan, [r4b] because the swap doesn't cover it. [r5] And at the end, compare AOCI with the swap, [r5b] because they should match.

## Where to go next (outro)

So both quotes were right. You just had to ask, before the cash, or after? [links] The simulation is free on cpabear.com, along with the full chapter. [next] In the next video, we'll go back to leases, but this time, you're the one who owns the building. [date] See you there.
