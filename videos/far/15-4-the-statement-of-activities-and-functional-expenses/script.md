---
number: 15.4
title: The statement of activities // and functional expenses
subtitle: Two classes across, and every expense sorted twice
bear: pie
question: MCQ-FAR-01367
links: Not-for-Profit Accounting: the chapter, practice questions, and simulations
---

## 78 cents, or 71 (hook)

```screen
# Kodiak Heart Fund spent $500,000
stack max=100 Of every dollar, for its mission
- @a green 78 78 cents
- @a gray 22 The rest
stack max=100 Same spending, one mailing labeled differently
- @b green 71 71 cents
- @b gray 29 The rest
big @q Which one can it report?
```

Last year, Kodiak Heart Fund spent $500,000. [a] {78 cents|Seventy-eight cents} of every dollar went to its mission. [b] Or maybe it was {71 cents|seventy-one cents}. Nothing about the spending is different. It all depends on how the fund labels one mailing. [q] So which number can it report? Donors look at that number, so there's a rule. [title] In this video, we'll build the fund's statement of activities, sort every expense two ways, and then come back to that mailing.

## What happened this year (facts)

```screen
# The fund's year
table What happened | Amount
- @f1 Gifts with no restrictions | $500,000
- @f2 A gift for free heart screenings | 150,000
- @f3 Screenings paid for with that gift | 90,000
- @f4 Investment return, unrestricted | 20,000
- @f5 Total expenses ;; Including the screenings | 500,000
```

Here's the fund's year. [f1] It received $500,000 of gifts with no restrictions. [f2] One donor gave $150,000 for free heart screenings, [f3] and by the end of the year the fund had spent $90,000 of that on screenings. [f4] Its investments earned $20,000, after fees, and no donor restricted that. [f5] And all of its expenses came to $500,000. That includes the screenings.

## Build it in two columns (build)

```screen
# Money crosses over as it is spent
statement Kodiak Heart Fund ;; Statement of activities, Year 1 | Without donor // restrictions | With donor // restrictions | Total
- @r1 Contributions | $500,000 | @r1b $150,000 | @r1c $650,000
- @r2 Investment return | 20,000 | | 20,000
- @r3 (hl@r3) Net assets released | @r3b 90,000 | @r3a (90,000) | @r3c 0
- @r4 (total) Total support | $610,000 | $60,000 | $670,000
- @r5 Expenses | (500,000) | | (500,000)
- @r6 (double) Change in net assets | $110,000 | $60,000 | $170,000
```

Now build the statement, with one column for each class. [r1] The $500,000 goes in the first column, [r1b] and the gift for screenings goes in the second, all $150,000 of it. [r1c] That's $650,000 of contributions. [r2] The investment return is $20,000, without restrictions. [r3] Now the line that people forget: net assets released from restrictions. The fund spent $90,000 the way the donor asked, so that part of the restriction is met. [r3a] Take $90,000 out of the second column, [r3b] and put it in the first. [r3c] In total, it's zero, because it isn't new money. [r4] That's $610,000 in the first column, and $60,000 in the second. [r5] Then take off the expenses, all $500,000, and all in the first column. [r6] Net assets went up by $110,000 without restrictions, by $60,000 with them, and by $170,000 in all.

## Why the second column has no expenses (why)

```screen
# The with-restrictions column never has an expense
bridge h=430 $
- @b1 (start) Gift for screenings | 150,000
- @b2 Released as spent | -90,000
- @b3 (total) Left for next year | 60,000
buckets
- @w1 The trap
  - @w2 Putting the $90,000 of screenings in the second column
- @w3 The fix
  - @w4 Release it first, then expense it in the first column
```

Why does the second column never have an expense? Follow the gift. [b1] $150,000 came in with a restriction. [b2] As the fund pays for screenings, the restriction is met, so the money is released. By the time it's an expense, it isn't restricted anymore. [b3] What's left, $60,000, waits for next year's screenings. [w1] So the exam sets a trap. [w2] It puts the $90,000 of screenings in the second column, next to the gift. That looks right, and it's always wrong. [w3] Do it in this order. [w4] First release the money, then record the expense in the first column.

## Sort every expense twice (matrix)

```screen
# The same $500,000, sorted two ways
table | Program | Management // and general | Fundraising | Total
- @n1 Salaries | @p $220,000 | @m $50,000 | @f $15,000 | @t $285,000
- @n1+0.7 Medical supplies | @p 65,000 | @m 0 | @f 0 | @t 65,000
- @n1+1.4 Printing and postage | @p 35,000 | @m 0 | @f 15,000 | @t 50,000
- @n1+2.1 (hl@one) Rent | @p 40,000 | @m 12,000 | @f 8,000 | @t 60,000
- @n1+2.8 Depreciation | @p 30,000 | @m 8,000 | @f 2,000 | @t 40,000
- (total) @p Total | @p $390,000 | @m $70,000 | @f $40,000 | @t $500,000
text @share $390,000 ÷ $500,000 **= 78%**
```

Now open up that $500,000. A not-for-profit has to show its expenses two ways at once. [n1] The rows are what kind of cost it was: salaries, supplies, printing, rent, depreciation. That's nature. The columns are what the money was for. That's function. [p] Program is the mission: the screenings, and the nurses who do them. [m] Management and general is the back office, like accounting and human resources. [f] And fundraising is asking for money. [one] One cost can belong to all three. The rent is $60,000, and it's split by who uses the space. [t] Both ways, it adds up to the $500,000 on the statement of activities, and that's a quick check on the exam. [share] Program is $390,000 out of $500,000. There's our 78 cents.

## The mailing that does two jobs (joint)

```screen
# One mailing, two jobs
[left 48]
doc Check your blood pressure! ;; To adults over 60
- @d1 Test it at home every week
- @d2 See a doctor if it is high
- @d3 (hl@d3) Please send a gift today
[right]
table What it cost | $50,000
- @c1 Health advice, 70% | $35,000
- @c2 The appeal, 30% | $15,000
text @c3 May the fund split it?
```

So what about that mailing? Look at the printing line again. It's one letter, and it cost $50,000. [d1] It tells people to test their blood pressure every week, [d2] and to see a doctor if it's high. That's the mission. [d3] And at the bottom, it asks for money. That's fundraising. When one activity does both, its costs are called joint costs. [c1] The fund figures that 70% of the letter is health advice, so $35,000 went to program, [c2] and the other $15,000 went to fundraising. [c3] But it can only split the cost if the mailing passes three tests.

## All three, or none of it (tests)

```screen
# Pass all three, or it is all fundraising
list numbers
- @t1 **Purpose:** it asks for an action that helps the mission
- @t2 **Audience:** they were chosen because they need the message
- @t3 **Content:** it says what to do, not only why to give
--- @what
# If the audience had been past donors
stack max=510 Passes all three: split it
- @s1 green 390 $390,000 ;; Program, 78%
- @s1 gray 70 $70,000
- @s1 dark 40 $40,000
stack max=510 Fails one: all of it is fundraising
- @s2 green 355 $355,000 ;; Program, 71%
- @s2 gray 70 $70,000
- @s2 dark 75 $75,000
small @s3 Gray is management and general. Black is fundraising.
```

[t1] The first test is purpose. The mailing has to ask people to do something that helps the mission, and testing your blood pressure does. [t2] The second is audience. Who got the letter, and why them? It passes if they were chosen because they need the message. If they were chosen because they're likely to give, it fails. [t3] And the third is content. The letter has to call for that action, not just ask for money. This letter went to adults over 60, because they're the ones who need the advice. So it passes, and the fund can report its {78 cents|seventy-eight cents}. [what] But say that the fund had mailed the very same letter to its past donors, just because they might give again. Now the audience test fails, and it only takes one. [s1] Before, program was $390,000. [s2] Now the $35,000 moves over to fundraising. Program drops to $355,000, or {71 cents|seventy-one cents} of every dollar, [s3] and fundraising goes from $40,000 to $75,000. The health advice didn't change. The mailing list did.

## The whole thing on one screen (recap)

```screen
# The statement of activities, start to finish
recap
- @r1 Gifts and return | @r1b By donor restriction
- @r2 Restriction met | @r2b Release it to the first column
- @r3 Expenses | @r3b Always without donor restrictions
- @r4 Function and nature | @r4b Same total, sorted two ways
- @r5 Joint costs | @r5b Split only if it passes all three tests
```

Here it is on one screen. [r1] Put each gift and each return [r1b] in the right column, by donor restriction. [r2] When a restriction is met, [r2b] release the money to the first column. [r3] Expenses are [r3b] always in the first column. [r4] Then sort those expenses by function and by nature, [r4b] and make sure that both give you the same total. [r5] And joint costs [r5b] can be split only if the activity passes all three tests.

## Your turn (question)

Now you try one from the book. An animal shelter mails a brochure, and it wants to call part of the cost a program expense. One of these facts won't let it. Hold each one up against the three tests. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# If it only asks for money, it is all fundraising
[left 46]
table fit Its only action is to give | Passes?
- @p Purpose | No
- @a Audience | Maybe
- @c Content | No
text @one One "No" is enough
[right]
answers
- @w1 The recipients were chosen... ;; They need the message
- @w2 The brochure urges readers... ;; An action that helps the mission
- @w3 The brochure includes a reply card... ;; It may ask, but not only ask
- @ok The brochure's only call to action...
```

Look for the fact that fails a test. [ok] It's the last one. If the only thing the brochure asks people to do is send money, then it never asks for anything that helps the animals. [p] That fails the purpose test, [c] and it fails the content test. [a] It doesn't matter who got the brochure, [one] because failing one test is enough. All of the cost is fundraising. The other three facts are fine. [w1] People who just adopted a pet can use advice about pets, so that's a good audience. [w2] Asking readers to have their pets spayed or neutered is an action that helps the mission. [w3] And a reply card for donations is allowed. A mailing that does two jobs always asks for money. It just can't be the only thing it asks for.

## Where to go next (outro)

So that's how one mailing can move the number donors care about. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll take a trial balance that balances perfectly, and find eight things wrong with it. [date] See you there.
