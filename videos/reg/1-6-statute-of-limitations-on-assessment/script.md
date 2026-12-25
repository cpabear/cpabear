---
number: 1.6
title: How long the IRS has: three // years, six years, or forever
subtitle: When the clock starts, and what makes it longer
bear: hourglass
question: MCQ-REG-00053
---

## A letter in 2031 (hook)

```screen
# Is the IRS too late?
[left 50]
doc A letter from the IRS ;; June 3, 2031
- @y Kodiak Inc., tax year | 2026
- @f Return filed | February 20, 2027
- @p We propose more tax: | $54,600
[right]
note @q More than four years later ;; @q2 Does Kodiak have to answer?
```

It's June of 2031, and Kodiak Inc. gets a letter from the IRS. [y] It's about the company's tax return for 2026. [f] Kodiak filed that one back in February of 2027. [p] And now the IRS says that Kodiak left out some sales, and it wants another $54,600. The bookkeeper from those days has moved away. Half of the receipts are gone. [q] It's been more than four years. [q2] Can the IRS still do that? It depends on two things: the day that the clock started, and how much was missing. [title] In this video, we'll work out how long the IRS has to come back for more tax, and how to tell three years from six.

## When the clock starts (start)

```screen
# Start from the later date
table Due April 15, 2027 | The clock starts | Three years end
- (hl@k) @e Filed February 20 | @e1! April 15, 2027 | @e2! April 15, 2030
- @x Filed September 10, extended | @x1! September 10, 2027 | @x2! September 10, 2030
- @n Never filed | @n1! Never | @n2! No end
```

As a rule, the IRS has three years to add more tax. The hard part is, three years from when? It's the day that you filed, or the day that the return was due, whichever is later. [e] So take Kodiak. It filed in February, but the return wasn't due until April 15. What starts the clock? [pause 1.5] [e1] April 15. Filing early doesn't start the clock early, so its three years end on [e2] April 15, 2030. [x] What if it had taken an extension, and filed on September 10? [x1] Then the clock starts that day, because it's later than April 15. An extension doesn't move the due date for this rule. [x2] So it ends on September 10, 2030. [n] And if it never filed at all? [n1] Then nothing ever started the clock, [n2] and the IRS can come back whenever it wants to. [k] So for Kodiak, the date to remember is April 15.

## Twenty-five percent of what? (test)

```screen
# If more than 25% is missing, three years become six
table tight Kodiak's return for 2026 | 
- (hl@base) @s Sales | $1,000,000
- @c Cost of goods sold | (700,000)
- (total) @g Gross profit | $300,000
stack max=300000 What it left out
- @out green 260000 $260,000 ;; Cash sales
- (mark) @line! 250000 25% of sales
```

Three years were over in April of 2030. So is Kodiak safe? Not yet. If a return leaves out a lot of income, three years become six. And a lot means more than 25% of the gross income that's on the return. So here's what Kodiak reported. [s] A million dollars in sales, [c] $700,000 for the goods, [g] and $300,000 of gross profit. [out] And it left out $260,000 of cash sales. 25% of what, though? Is it the sales, or the gross profit? [pause 2] [base] For a business, it's the sales, before you take anything off for the goods. [line] So the line's at $250,000. And Kodiak left out $260,000. That's 26%. It went over the line by $10,000.

## The clock gets longer (stretch)

```screen
# At 26%, the letter is in time
timeline 2027..2034 pad=120
- @due 2027.29 April 2027 ;; The clock starts
- @three 2030.29 April 2030 ;; Three years
- @letter 2031.42 ^ June 2031: the letter
- @six 2033.29 April 2033 ;; Six years
- @a span row=1 gray 2027.29..2030.29 Three years
- @b span row=2 green 2027.29..2033.29 Six years
note @all Now the whole return is open ;; @all2 Not only the cash sales
```

Now put it on a line. [due] The clock started on April 15, 2027. [three] [a] Three years took it to April of 2030. [letter] The letter came in June of 2031, and that would've been too late. [b] But at 26%, the IRS gets six years, [six] until April 15, 2033. So the letter's in time, and Kodiak does have to answer. And there's something worse. [all] Those six years are for the whole return. [all2] So the IRS can look at the cash sales, and also at the travel, and the truck, and everything else on it.

## If Kodiak had said something (told)

```screen
# What you tell the IRS about doesn't count
stack max=300000 The same $260,000
- @miss gray 210000 $210,000 ;; Never mentioned
- @told (hatch) 50000 $50,000 ;; Explained on the return
- (mark) @line 250000 25% of sales
table tight Kodiak left out | Of its sales | The IRS has
- @r $210,000 | @r1! 21% | @r2! Three years
```

Change one fact. Say that $50,000 of that money wasn't from sales. It came from a lawsuit, and Kodiak attached a statement to the return that said so, and explained why it didn't think that it was income. It turned out to be wrong about that. Does it still count as left out? [told] No. If the return tells the IRS enough to know what the item is and how big it is, it isn't hidden, so it isn't in the count. [miss] That leaves $210,000. [line] And that's under the line. [r] $210,000 out of a million [r1] is 21%, [r2] so the IRS only has three years. The letter in 2031 is too late, and Kodiak doesn't owe the $54,600. That's what one page with the return was worth.

## Forever (forever)

```screen
# Some returns are never safe
table What happened | The IRS has
- @a An ordinary mistake | Three years
- @b More than 25% of gross income left out | Six years
- (hl@h) @c Fraud | @c1 No limit
- (hl@h) @d No return | @d1 No limit
- @e You agree to more time, in writing | @e1 Until the date you agree on
```

[a] So a mistake gives the IRS three years. [b] A big omission gives it six. And there are two cases with no limit at all. [c] One is fraud. If somebody at Kodiak hid those sales on purpose, [c1] it doesn't matter if it's 26% or 2%. [d] The other is that you never filed, [d1] and we just saw why. [h] That's the forever in the title. [e] There's one more way to get a longer clock, and it's to sign up for it. [e1] The IRS sometimes asks for more time to finish an audit, and the taxpayer can agree to it in writing. And one date for after all of this. Once the IRS adds the tax to your bill, it has ten years to collect it.

## When the IRS owes you (refund)

```screen
# To get your money back, take the later date
timeline 2027..2032 pad=130
- @f 2027.29 April 2027 ;; The return
- @p 2029.84 ^ November 2029: paid $8,000 more
- @t 2030.29 April 2030 ;; Three years
- @w 2031.84 November 2031 ;; Two years
- @s1 span row=1 gray 2027.29..2030.29 From filing
- @s2 span row=2 green 2029.84..2031.84 From paying
note @only In those last months, it can only get back the $8,000 ;; That is all it paid in the last two years
```

The clock works the other way, too. Say that Kodiak paid too much. How long does it have to ask for its money? [s1] It has three years from filing, [s2] or two years from paying, whichever is later. [f] The return counts as filed on April 15, 2027, [t] so three years is April of 2030. [p] But say that Kodiak paid another $8,000 after an audit, on November 1, 2029. [w] Two years from that is November 1, 2031. That's later, so that's the deadline. [only] But if it only makes the second one, it can only get back what it paid in the last two years. That's the $8,000. For a bad debt or a worthless stock, there's a special rule, and you get seven years.

## Before you answer (recap)

```screen
# Find the start, then test for 25%
recap
- @r1 The clock starts | @r1b Due date or filing date, the later one
- @r2 The usual time | @r2b Three years
- @r3 Over 25% of gross income missing | @r3b Six years
- @r4 Fraud, or no return | @r4b No limit
- @r5 A refund | @r5b Three from filing, or two from paying
```

Here it is on one screen. [r1] Start the clock [r1b] at the due date or the filing date, whichever is later. [r2] Then it's three years, [r2b] unless something changes it. [r3] If more than 25% of the gross income is missing, [r3b] it's six. For a business, use sales, before the cost of the goods. [r4] And for fraud, or no return, [r4b] there's no limit. [r5] For a refund, [r5b] it's three years from filing or two from paying, whichever is later.

## One from the book (question)

Here's one from the book. It has two parts, and you can get either one wrong: where the clock starts, and how long it runs. So write down both before you look at the choices. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 30% is missing, so it is six years
[left 46]
table Polar | 
- @s Reported | $800,000
- @o Left out | $240,000
- @p Share | @p1 30%
- @d Clock starts | @d1 April 15, 2027
- (total) (hl@ok) @e Six years later | @e1 April 15, 2033
[right]
answers
- @ok April 15, 2033 ;; The due date, and six years
- @x3 March 10, 2033 ;; Six years, from the wrong day
- @x2 April 15, 2030 ;; The right day, and three years
- @x1 March 10, 2030 ;; Both parts wrong
```

Take the length first. [s] Polar reported $800,000, [o] and it left out $240,000. [p] Divide, and that's [p1] 30%. It's more than 25%, so it's six years. Now the start. Polar filed on March 10, but the return wasn't due until April 15. The later one wins, [d] so it starts on [d1] April 15, 2027. [e] And six years from there is [e1] [ok] April 15, 2033. [x3] If you got March 10, 2033, you had the six years right, but you started on the day that Polar filed. [x2] April 15, 2030 has the right start, and you missed the 25%. [x1] And March 10, 2030 missed both. A lot of questions are built like this one, with a wrong answer for each step that you could miss.

## Where to go next (outro)

So start at the later date, and check for 25% before you say three years. [links] The full chapter is free on cpabear.com, along with practice questions on all of these dates. [next] In the next video, a client wants a deduction that might not hold up, and we'll see how sure you have to be before you put it on a return. [date] See you there.
