---
number: 15.6
title: Not-for-profit cash flows
subtitle: Same three sections, with one new sorting rule
bear: coins
---

## Two checks for one library (hook)

```screen
# Two checks for the same library
[left]
doc The first check
- @a Kodiak College | $400,000
- @a2 For your new library
[right]
doc The second check
- @b Kodiak College | $400,000
- @b2 Use it however you like
[full]
text @v The board votes: **spend the second one on the library, too**
```

On Monday, Kodiak College gets two checks in the mail. Each one is for $400,000. [a] The first donor writes, [a2] This is for your new library. [b] The second one writes, [b2] Use it however you like. [v] That night, the board votes to spend the second check on the library, too. So the same amount of cash came in on the same day, for the same building. But on the statement of cash flows, those checks land in two different sections. [title] In this video, you'll learn which gifts are operating, which ones are financing, and how to get from the change in net assets to operating cash.

## The rule for gifts (rule)

```screen
# Two questions sort any gift of cash
flow
- @f1 Did the donor restrict it? | No > Operating
- @f2 For a long-lived asset // or an endowment? | No > Operating
- @f3 (end) Financing
--- @t1
# Try four gifts
table A gift of cash | Section
- @t1 For the library, says the donor | @t1b Financing
- @t2 For anything, but the board says library | @t2b **Operating**
- @t3 For this year's tutoring program | @t3b **Operating**
- @t4 To keep forever, as an endowment | @t4b Financing
```

Ask two questions about any gift of cash. [f1] First, did the donor restrict it? If not, it's operating. [f2] If so, what for? If it's for a long-lived asset, like a building, or for an endowment, [f3] then it's financing. If it's for anything else, it's operating. So try four of them. [t1] A donor gives money for the library. That's a donor, and it's a long-lived asset, [t1b] so it's financing. [t2] A donor says to use it for anything, and the board picks the library. The board isn't a donor, [t2b] so it's operating. [t3] A gift for this year's tutoring program is restricted, but tutoring isn't a long-lived asset. [t3b] That's operating, too. This one catches people, because restricted doesn't always mean financing. [t4] And money to keep forever is an endowment, [t4b] so it's financing.

## Why a gift can be financing (why)

```screen
# Who pays for the long term?
buckets
- @b1 A business
  - @b2 Lenders
  - @b3 Stockholders
- @n1 A not-for-profit
  - @n2 Lenders
  - @n3 ==Donors==, for buildings // and endowments
text @x Paying the builder is still **investing**
```

But why would a gift ever be financing? Think about what that section is for. It shows who puts up money for the long term. [b1] In a business, that's [b2] lenders [b3] and stockholders. [n1] A not-for-profit has [n2] lenders, but it doesn't have any stockholders. [n3] The people who pay for its buildings, and build up its endowment, are donors. So those gifts go where stock would go for a business. The rest of the gifts just help pay for the year, so they're operating. [x] And when the college pays the builder, that's an investing outflow, no matter whose money it was.

## Start like a business (start)

```screen
# The first steps are the same as a business's
bridge h=560 $
- @b1 (start) Change in total net assets | 900,000
- @b2 Depreciation | +120,000
- @b3 Increase in receivables | -30,000
- @b4 Increase in payables | +10,000
- @b5 (total) So far | 1,000,000
```

Now let's get to operating cash. A not-for-profit can use the direct method or the indirect method, just like a business. Let's do the indirect one. A business starts with net income. [b1] A not-for-profit starts with the change in total net assets, both classes together. For Kodiak College, that's $900,000, and both of those checks are in it. Then the usual steps. [b2] Add back $120,000 of depreciation, because it didn't take any cash. [b3] Receivables went up by $30,000. That's revenue the college hasn't collected, so take it out. [b4] Payables went up by $10,000. Those are bills it hasn't paid, so add it back. [b5] That's $1,000,000 so far.

## Then take out three things (take)

```screen
# Take out what is not operating cash
bridge h=560 $
- @c0 (start) So far | 1,000,000
- @c1 The donor's library gift | -400,000
- @c2 Unrealized gain | -50,000
- @c3 Donated lab equipment | -60,000
- @c4 (total) Operating cash | 490,000
```

[c0] But $1,000,000 is too high, because some of that increase isn't operating cash. [c1] Take out the first check, the $400,000 that the donor gave for the library. It's real cash, but it belongs in financing. Leave it here, and you'd count it twice. [c2] Then the college's investments went up by $50,000. Nobody sold anything, so that's not cash at all. [c3] And a company gave the college $60,000 of lab equipment. That's contribution revenue, but no cash came with it. [c4] So net cash from operating activities is $490,000. Notice what we didn't take out. The second check is still in there.

## Where everything lands (statement)

```screen
# Where each check lands
statement Kodiak College ;; Statement of cash flows, Year 1 |
- @s1 Net cash from operating activities ;; Includes the second check | $490,000
- @s2 Investing: paid to the builder | (650,000)
- @s3 (hl@s3) Financing: gift restricted for the library | 400,000
- @s4 (total) Increase in cash | $240,000
note @s5 Noncash activity: donated equipment, $60,000 ;; Disclosed with the statement, because no cash moved.
```

Here's the whole statement. [s1] Operating is $490,000, and that's where the second check is. [s2] Investing is the $650,000 that the college paid the builder this year. [s3] Financing is the first check, $400,000. [s4] So cash went up by $240,000. [s5] And the lab equipment isn't in any of the three sections. A gift of land, a building, or equipment is a noncash investing and financing activity, so the college discloses it with the statement.

## Gifts of stock (stock)

```screen
# A gift of stock depends on when it is sold
table When the college sells it | Cash from the sale
- @g1 Almost right away | @g3 Like a gift of cash
- @g2 Later, after keeping it as an investment | @g2b **Investing**
note @g4 Almost right away counts only if ;; the college put no limits of its own on the sale.
--- @i0
# Income on the endowment has a rule, too
table $30,000 of dividends | Section
- @i1 The college can spend them | @i1b **Operating**
- @i2 The donor wants them added to the endowment | @i2b Financing
```

There's one more case the exam likes. Somebody gives the college stock, and the college sells it. [g1] If it sells the stock almost right away, it's as if the donor had given cash. [g3] So ask the same two questions. It's operating, unless the donor restricted it for something like a building or an endowment, and then it's financing. [g4] That works only if the college didn't put any limits of its own on the sale. [g2] But if it keeps the stock as an investment, and sells it later, [g2b] the cash is an investing inflow, like any other sale of investments. [i0] And one more. The endowment's investments pay $30,000 of dividends this year. [i1] If the college can spend them, they're operating, [i1b] the same as in a business. [i2] But some donors want the income added to the endowment, so that it keeps growing. That's a donor's restriction for a long-term purpose, [i2b] so those dividends are financing.

## On one screen (recap)

```screen
# Whose restriction, and what for?
recap
- @r1 No donor restriction | @r1b Operating
- @r2 For this year's programs | @r2b Operating
- @r3 For a building or an endowment | @r3b Financing
- @r4 Indirect method | @r4b Subtract the financing gifts
- @r5 Gifts that are not cash | @r5b Subtract, and disclose
```

So back to our two checks. [r1] The second one had no donor restriction, [r1b] so it's operating, whatever the board decided. [r2] Even a restricted gift is operating [r2b] if it's for this year's programs. [r3] The first check was restricted for a building, [r3b] so it's financing. [r4] With the indirect method, [r4b] subtract those financing gifts from the change in net assets. [r5] And if a gift isn't cash, like equipment, [r5b] subtract it, and disclose it.

## Your turn (question)

Now you try one from the book. Bruin got two gifts of cash, and only one of them has to come out. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the donor's restriction comes out
[left 50]
table Bruin's Year 1 |
- @f1 Increase in total net assets | $600,000
- @f2 Depreciation | 80,000
- @f3 Increase in payables | 15,000
- @f4 Endowment gift | (250,000)
- @ok (total) Operating cash | $445,000
text @bd The board's $100,000 stays in
[right]
answers
- @x1 $345,000 ;; Takes out the board's gifts, too
- @x2 $415,000 ;; Subtracts the payables
- @ok $445,000
- @x3 $695,000 ;; Leaves the endowment gift in
```

[f1] Start with $600,000, the increase in total net assets. [f2] Add back $80,000 of depreciation, [f3] and the $15,000 increase in payables. [f4] Then the gifts. A donor restricted $250,000 to a permanent endowment, so that's financing. Subtract it. [bd] The other $100,000 had no donor restrictions. The board just has a plan for it, so leave it where it is. [ok] That's $445,000. Now the wrong answers. [x1] $345,000 takes out the board's $100,000, too. [x2] $415,000 subtracts the increase in payables, when it should be added. [x3] And $695,000 forgets to take out the endowment gift.

## Where to go next (outro)

So with a gift of cash, look for the donor's words, not the board's. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] Next, we'll go from charities to cities, and see how one fire truck can cost $200,000 in one statement, and $20,000 in another. [date] See you there.
