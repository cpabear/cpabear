---
number: 10.6
title: Where the translation // adjustment waits, // and when it leaves
subtitle: It sits in equity for years, until you let go of the business
bear: sitting-cross-legged
question: MCQ-BAR-00679
links: Foreign Currency Translation: the chapter, practice questions, and a simulation
---

## A $200,000 gain that isn't (hook)

```screen
# Grizzly sells its bookshops in London
[left 46]
image shop 1:1 w=440
[right]
table
- @p Price | $1,500,000
- @b On the books | 1,300,000
- (total) @d Difference | $200,000
- @g Gain that Grizzly reports | $100,000
```

Grizzly Inc. owns Black Bear Books, a chain of bookshops in London. On the first day of Year 4, it sells the whole thing [p] for $1.5 million, in cash. [b] On Grizzly's books, it's worth 1.3. [d] So the gain should be $200,000, right? [g] Grizzly reports 100. Nothing's wrong with the price, and nothing's wrong with the books. The other $100,000 is a loss that Grizzly already had. It's been sitting in equity for three years, and nobody had put it in net income yet. [title] In this video, you'll see how a translation adjustment builds up, what makes it leave, and what doesn't.

## Three years of waiting (fill)

```screen
# Each year's change goes into AOCI
[left 50]
table tight £1,000,000 on | Rate | Dollars
- @r0 The first day | 1.40 | 1,400,000
- @r1 End of Year 1 | 1.35 | 1,350,000
- @r2 End of Year 2 | 1.28 | 1,280,000
- @r3 End of Year 3 | 1.30 | 1,300,000
[right]
tacct AOCI
- @a1 left Year 1 | 50,000
- @a2 left Year 2 | 70,000
- @a3 right Year 3 | 20,000
- @az left (total) Balance | 100,000
image globe 1:1 w=310
```

Go back to Year 1. Black Bear has net assets of 1 million pounds, and it pays out its profit as it earns it, so it stays at a million. [r0] Grizzly paid $1.4 million, when a pound was worth $1.40. Black Bear lives on pounds, so Grizzly translates it. [r1] By the end of Year 1, the pound's at 1.35. The same million pounds is worth $50,000 less. [a1] So debit accumulated OCI for 50. [r2] In Year 2, the pound falls to 1.28, [a2] and that's another 70. [r3] In Year 3, it comes back a little, to 1.30, [a3] and that's a gain of 20. [az] So after three years, there's a debit of $100,000 in equity. That's the cumulative translation adjustment. Each year's piece went through OCI, and none of it went through net income.

## Where people look for it (show)

```screen
# It goes under net income, not in it
statement Grizzly Inc. ;; Statement of comprehensive income | Year 1
- @s1 Net income | $900,000
- @s2 Other comprehensive income:
- @s2 > Translation adjustment | (50,000)
- (double) @s3 Comprehensive income | $850,000
text @where Right after the income statement, or part of the same statement
```

You can see it in the statements. Here's Year 1. [s1] Grizzly's net income is $900,000. [s2] The translation adjustment comes under it, [s3] and together they make comprehensive income. [where] You can put all of this in one long statement, or in two, with this part right after the income statement. What you can't do is show it only in the statement of changes in equity. If an answer puts it there and nowhere else, cross it off. Then the 50 goes into accumulated OCI, on the balance sheet, and it waits.

## The day it leaves (sale)

```screen
# The old loss finally reaches net income
[left 64]
table
- @t1 Price | $1,500,000
- @t2 Net assets | (1,300,000)
- @t3 Loss waiting in AOCI | (100,000)
- (total) @t4 Gain on the sale | $100,000
note @sense Grizzly paid $1,400,000, and sold for $1,500,000 ;; It really made $100,000
[right]
image coin-swap 1:1 w=400
--- @j1
# The sale empties the account
[left 56]
journal The sale
- @j1 Dr Cash | 1,500,000
- @j2 Cr Net assets | 1,300,000
- @j3 Cr AOCI | 100,000
- @j4 Cr Gain | 100,000
[right]
tacct AOCI
- @j1 left Loss | 100,000
- @j3 right Sale | 100,000
- @j3+0.8 left (total) Balance | 0
image working-capital-pipes 1:1 w=310
```

Now, sell it. [t1] Grizzly gets 1.5 million. [t2] It gives up net assets of 1.3. [t3] And the $100,000 that's been waiting comes along, because there's nothing left to wait for. The pounds are gone. [t4] So the gain is $100,000. Does that make sense? [sense] Grizzly paid 1.4 million for this business, and it sold it for 1.5. It made $100,000. [j1] In the entry, debit cash. [j2] Credit the net assets. [j3] Credit accumulated OCI, to empty it out. [j4] And the gain is what's left. If you got 200, you left the old loss in equity, and it would sit there forever for a company that Grizzly doesn't own.

## So it isn't counted twice (twice)

```screen
# The loss was in OCI once, so take it back out
table | Years 1 to 3 | Year 4 | In all
- @n Net income | 0 | @n4 $100,000 | @na $100,000
- @o OCI | ($100,000) | @o4! 100,000 | @oa 0
- (total) @c Comprehensive income | ($100,000) | @c4 $200,000 | @ca $100,000
```

There's one more line to fix. Look at just the exchange rates and the sale, over all four years. [o] In the first three, OCI had a loss of $100,000. [c] It was already in comprehensive income. [n] Net income had nothing. [n4] In Year 4, the gain is 100, and that same old loss is buried inside it. So now you've counted it twice. How do you fix that? [pause 1.5] [o4] Put a positive $100,000 in OCI, in Year 4. That's called a reclassification adjustment. [c4] Year 4 shows 200. [na] And over four years, [oa] OCI comes to zero, [ca] and Grizzly made $100,000. It just moved from one place to the other.

## Does it leave? (try)

```screen
# How much of the $100,000 loss goes to net income?
[left 60]
list numbers
- @q1 Black Bear pays Grizzly a big dividend
- @q2 Grizzly sells 30%, and keeps 70%
- @q3 Grizzly sells 60%, and keeps 40%
[right]
countdown
image coins 1:1 w=290
```

Now let's say that Grizzly doesn't sell the whole thing. Here are three other things that it could do, one at a time. [q1] Black Bear pays Grizzly a big dividend. [q2] Grizzly sells 30% of the shares, and keeps 70. [q3] Or it sells 60%, and keeps 40. For each one, how much of that $100,000 goes into net income? [stop] Stop the video here, and work it out. [pause 8]

## Did you let go? (events)

```screen
# It leaves when you let go of the business
[left 68]
table tight What happens | Goes to net income
- @e1 Black Bear pays a dividend | None
- @e2 Grizzly sells 30%, and keeps control | None
- @e3 Grizzly sells 60%, and loses control | All of it
- @e4 Black Bear sells one of its shops | None
- @e5 Black Bear is liquidated, or nearly so | All of it
- @e6 You sell part of an equity method investment | The same part
[right]
image bank 1:1 w=360
```

[e1] The dividend releases nothing. Some cash came home, but Grizzly still owns the business. [e2] The 30% sale doesn't release anything, either. Grizzly keeps control, so it's a trade between owners, like the ones we did earlier in this unit. $30,000 of the adjustment moves to the noncontrolling interest, and the other side goes to paid-in capital. [e3] But at 60%, Grizzly loses control, and all of it goes. Not 60% of it. The whole $100,000, even though Grizzly keeps some shares. If you said 60,000, that's the most common mistake here. What else? [e4] If Black Bear sells one of its shops, nothing happens. The rest of the business is still there. [e5] If it's liquidated, or almost completely liquidated, all of it goes. [e6] And there's one case where a part of it goes. That's when you never had control. You use the equity method on a foreign company, and you sell some of your shares. Then the same part of the adjustment goes to net income.

## When there are other owners (nci)

```screen
# What if Grizzly had owned only 80%?
[left 66]
stack max=50000 The Year 1 loss: $50,000
- @p green 40000 $40,000 ;; Grizzly's AOCI
- @n gray 10000 $10,000 ;; Noncontrolling interest
text @all Consolidated OCI shows the whole $50,000, and then you split it.
[right]
image city-bond 1:1 w=380
```

One more. Grizzly owned all of Black Bear, so all of the adjustment was Grizzly's. What if it had only owned 80%? Then in Year 1, [all] consolidated OCI still shows the full $50,000, because you consolidate the whole subsidiary. After that, you split it. [p] $40,000 goes to Grizzly's own accumulated OCI. [n] And 10,000 goes to the outside owners, inside the noncontrolling interest. So if a question asks what's in the parent's accumulated OCI, check how much of the subsidiary it owns.

## Ask if it's really gone (recap)

```screen
# Has the parent let go of the business?
recap
- @r1 While you own it | @r1 OCI each year, and it builds up in AOCI
- @r2 You sell it, lose control, or liquidate it | @r2 All of it goes to net income
- @r3 You keep control | @r3 None of it does
- @r4 The year it leaves | @r4 The opposite amount goes in OCI
```

So when a question gives you a translation adjustment and then something happens, ask one thing. Has the parent let go of the business? [r1] While it owns it, the adjustment goes to OCI every year, and it builds up in equity. [r2] Sell it, lose control, or liquidate it, and all of it goes to net income, as part of the gain or loss. [r3] Keep control, and none of it does. [r4] And in the year that it leaves, put the opposite amount in OCI, so that you don't count it twice.

## Four things that could happen (question)

Here's one from the book. It's a German subsidiary, and the parent owns all of it. You'll see four events, and only one of them releases the entire adjustment. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one ends the business?
[left 64]
answers
- @x1 Polar pays Bear a dividend of half its retained earnings ;; Bear still owns it all
- @x2 Polar sells one of its three factories to an outside buyer ;; Two factories left
- @ok Polar sells its operations and is substantially liquidated
- @x3 Bear sells 20% of Polar's shares to an investor and keeps control ;; A trade between owners
[right]
image cash 1:1 w=400
```

[x1] A dividend can be huge, and Bear still owns the whole business. Nothing's released. [x2] Selling one factory out of three is a sale inside the subsidiary. Two factories are still running. [ok] If it sells its operations, and it's substantially liquidated, that's the end of the business. All of it goes to net income. [x3] And if Bear sells 20% and keeps control, it's a trade between owners. A fifth of the adjustment moves to the noncontrolling interest, and none of it goes to net income. If you picked that one, you saw the word "sells" and stopped reading. Look for who's in control at the end.

## Where to go next (outro)

So a loss can wait in equity for years, and then turn up on the day that you sell. When you see a gain that looks too small, check what was waiting. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a British subsidiary. [next] In the next video, we start on derivatives. We'll take four contracts, hold each one up to the same three tests, and see which ones are derivatives. [date] See you there.
