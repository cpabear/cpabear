---
number: 2.6
title: Cash flows 1: operating, // investing, or financing?
subtitle: Three buckets, and the items that land in the wrong one
bear: piggy
question: MCQ-FAR-01054
---

## Three theaters (hook)

```screen
# Three movie theaters, each with $30,000 more cash
cards
- @c1 :ticket: The first ;; Sold a lot of tickets
- @c2 :warehouse: The second ;; Sold one of its buildings
- @c3 :landmark: The third ;; Took out a loan
big @q Which one is doing well?
text @why The statement of cash flows shows **where cash came from**
```

Here are three movie theaters. Each one has $30,000 more in the bank than it had a year ago. [c1] The first one got it by selling tickets. [c2] The second one sold a building. [c3] And the third one borrowed it. [q] They all have the same extra $30,000, but only one of them can count on doing it again. [why] That's why the statement of cash flows doesn't just tell you how much cash changed. It tells you where the cash came from. [title] In this video, you'll learn how to put any cash flow in the right section, including the ones that nearly everybody gets wrong.

## What counts as cash (cash)

```screen
# The statement explains all of this together
stack max=50 Cub Entertainment, January 1: $50,000
- @k1 gray 30 $30,000 ;; Cash
- @k2 gray 12 $12,000 ;; Cash equivalents
- @k3 gray 8 $8,000 ;; Restricted cash
table What Cub buys | Cash flow?
- @t1 A 60-day Treasury bill | **None**: it is a cash equivalent
- @t2 A six-month certificate of deposit | **Investing outflow**
```

Let's follow one theater, Cub Entertainment. It starts the year with $50,000, and the statement counts three things in that. [k1] Cash, [k2] cash equivalents, which are short-term investments due within three months of the day Cub buys them, [k3] and restricted cash. Moving money from one of these to another isn't a cash flow. [t1] So if Cub buys a Treasury bill that's due in 60 days, nothing shows up on the statement at all. [t2] But a six-month certificate of deposit isn't a cash equivalent. Buying one is a real outflow.

## Three buckets (buckets)

```screen
# Ask what the cash was for
buckets
- @op Operating ;; Running the business
  - @o1 Ticket sales
  - @o2 Wages and film rentals
- @inv Investing ;; Long-term assets, // and loans to others
  - @i1 New screens
  - @i2 An old projector, sold
- @fin Financing ;; Owners and lenders
  - @f1 A bank loan
  - @f2 Principal paid back
  - @f3 New stock issued
note @default Not investing, and not financing? ;; Then it is operating. That is the default.
```

Every cash flow goes into one of three buckets. [op] Operating is the everyday business. [o1] For Cub, that's selling tickets and popcorn, [o2] and paying for staff and films. [inv] Investing is buying and selling things that last, and lending money to others. [i1] New screens go here, [i2] and so does the cash from selling an old projector. [fin] Financing is dealing with the people who fund the company: its owners and its lenders. [f1] When Cub borrows from the bank, that's financing. [f2] So is paying back what it borrowed, [f3] and so is selling new stock. [default] And if something isn't investing or financing, it's operating.

## The tricky ones (tricky)

```screen
# Now drop in the tricky ones
buckets
- Operating
  - [q:Ticket sales]
  - @a1! **Interest paid**
  - @a3! **Interest and // dividends received**
  - @a4! **Income taxes paid**
- Investing
  - [q:New screens]
  - @a5! **A loan to a supplier**
- Financing
  - [q:A bank loan]
  - @a2! **Dividends paid**
note @why The test that settles most of them ;; ==@w2 Is it in net income?== Interest and taxes are. Dividends paid are not.
```

Those were the easy ones. Now the ones the exam loves. Cub pays the bank $12,000 of interest. Which bucket? [pause 2] [a1] It's operating. The loan is financing, but U.S. GAAP treats the interest as a cost of running the business. Next, Cub pays a dividend to its stockholders. [a2] That one is financing. A dividend isn't an expense. It's a payment to the owners. What about interest and dividends that Cub receives? [a3] Operating. And its income taxes? [a4] All operating, even the tax on something it sold. Last, Cub lends money to one of its suppliers. [a5] That's investing, because Cub is the one doing the lending. [why] There's a test that settles most of these. [w2] Ask whether it goes through net income. Interest and taxes do, so they're operating. Dividends paid never do.

## One check, two sections (check)

```screen
# One payment can land in two sections
journal Cub pays the bank $37,000
- @j1 Dr Note payable | 25,000
- @j2 Dr Interest expense | 12,000
- @j3 Cr Cash | 37,000
stack max=37
- @s1 gray 25 $25,000 ;; Principal: financing
- @s2 green 12 $12,000 ;; Interest: operating
--- @lease
# A finance lease splits, and an operating lease does not
stack max=37 A payment on a finance lease
- @lease gray 25 Principal ;; Financing
- @lease green 12 Interest ;; Operating
stack max=37 A payment on an operating lease
- @ol green 37 All of it ;; Operating
```

If you're not sure, look at the journal entry. [j3] The credit to cash tells you how much. The other side tells you where it goes. Take Cub's payment to the bank, one check for $37,000. [j1] $25,000 of it pays down the note, [s1] so that's financing. [j2] The other $12,000 is interest, [s2] so that's operating. One check, two sections. [lease] A payment on a finance lease splits the same way: the principal is financing, and the interest is operating. [ol] An operating lease is simpler. The whole payment is operating.

## Who owes the money? (owes)

```screen
# For money collected, ask where the receivable came from
table Cub gets cash from | Section
- @q1 A customer's two-year note | Operating
- @q2 A loan it made: the principal | **Investing**
- @q3 A loan it made: the interest | Operating
- @r1 Selling its receivables to a factor | Operating
- @r2 Borrowing, with receivables as collateral | **Financing**
--- @sale
# Report the cash, not the gain
stack max=8000 The old projector sold for $8,000
- @book gray 5000 $5,000 ;; Carrying amount
- @gain gray 3000 $3,000 ;; Gain
eq @all Investing inflow: | @all2 [g:**$8,000**]
```

Collecting money goes in one of two places. It depends on why Cub was owed the money in the first place. [q1] If it came from a sale to a customer, it's operating. That's true even for a two-year note. [q2] If Cub lent the money, collecting the principal is investing. [q3] The interest is operating either way. [r1] Selling customer receivables to a factor is just another way to collect from customers, so that's operating. [r2] But borrowing against them is a loan, and a loan is financing. [sale] One more habit to build. When Cub sells the old projector, [book] it was carried at $5,000, [gain] so there's a $3,000 gain. The investing section doesn't care about either number. [all] It shows the cash that came in, [all2] all $8,000. In the next video, you'll see what happens to the gain.

## The whole year (year)

```screen
# Cub went from $50,000 to $80,000
bridge h=480 max=140 $
- @b0 (start) January 1 | 50
- @b1 green Operating | +70
- @b2 dark Investing | -87
- @b3 gray Financing | +47
- @b4 (total) December 31 | 80
small @b0 In thousands of dollars
--- @non
# No cash, no line on the statement
cards join=for
- @non :land-plot: Land ;; Worth $100,000
- @non :scroll-text: Cub's own stock ;; Issued to the seller
list
- @n1 Not an investing outflow, and not a financing inflow
- @n2 Described in a schedule or a note instead
```

Now put Cub's year together. [b0] It started with $50,000. [b1] Operations brought in $70,000. [b2] It spent $87,000 on investing, mostly on those new screens. [b3] Stockholders and the bank put in $47,000, after dividends and repayments. [b4] And that leaves $80,000. That's another theater with an extra $30,000, but now you can see why. The movies made money, and Cub put it into things that last. [non] There's one kind of deal you won't find anywhere on this statement. Say Cub gets a piece of land, and pays for it with its own stock. [n1] No cash moved, so there's no outflow and no inflow. [n2] It's too important to leave out, though, so it goes in a separate schedule or a note.

## The whole thing on one screen (recap)

```screen
# Where does it go?
recap
- @r1 Interest paid, interest received, taxes | @r1b Operating
- @r2 Dividends received | @r2b Operating
- @r3 Dividends paid | @r3b Financing
- @r4 Long-term assets, loans to others | @r4b Investing
- @r5 A loan's principal | @r5b Financing if you owe it
- @r6 No cash, or cash into equivalents | @r6b Not on the statement
```

Here it is on one screen. [r1] Interest, paid or received, and taxes: [r1b] operating. [r2] Dividends received: [r2b] operating. [r3] Dividends paid: [r3b] financing. [r4] Buying or selling long-term assets, and lending to others: [r4b] investing. [r5] The principal on a loan [r5b] is financing if you owe it, and investing if it's owed to you. [r6] And if no cash moved, or it only moved into cash equivalents, [r6b] it isn't on the statement.

## Your turn (question)

Now you try one. This question is from the book. Panda Industries gets one check from its insurance company, and it's for two different things. Think about what each part replaces. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda: $150,000 operating, $320,000 investing
[left 54]
stack max=470 One check for $470,000
- @inv gray 150 $150,000 ;; Operating
- @wh green 320 $320,000 ;; Investing
stack max=470 The warehouse, for $320,000
- @bv gray 260 $260,000 ;; Carrying amount
- @gain gray 60 $60,000 ;; Gain
text @all All $320,000 is cash that came in
[right]
answers
- @w1 $0; $470,000 ;; Follows the bigger part
- @w2 $150,000; $260,000 ;; Uses the carrying amount
- @ok $150,000; $320,000
- @w3 $470,000; $0 ;; Uses the default
```

It's one check, but it doesn't have to go in one section. Ask what each part was for. $150,000 replaces inventory. Buying and selling that is Panda's everyday business, [inv] so that part is operating. The other $320,000 replaces a warehouse. That's a long-term asset, so it goes where the cash from selling the warehouse would go: [wh] investing. What about the $260,000? [bv] That's what the warehouse was carried at, [gain] so there's a $60,000 gain. But the statement doesn't care about either one. [all] It shows the cash that came in, all $320,000. [ok] So it's $150,000 operating, and $320,000 investing. Now the wrong answers. [w1] The first one puts the whole check in investing, because the warehouse is the bigger part. [w2] The second one splits it, but it stops at the carrying amount, and leaves out the gain. [w3] And the last one puts everything in operating. Operating is the default, but only for cash that isn't investing or financing. The warehouse is investing.

## Where to go next (outro)

Now you can put any cash flow in the right section. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll take the hardest of the three, operating, and get there from net income, with the indirect method. [date] See you there.
