---
number: 4.5
title: Simulation: distribute a // bankrupt company's assets
subtitle: Lowell Kitchen Supply's last $126,850
bear: pie
strip: Transfers | Priority claims | General claims | Proof
links: This simulation, more on bankruptcy, and the chapter
---

## Less than half of it is there (hook)

```screen
# There isn't enough for everybody
stack @owed max=276850 Still owed: $276,850
- @o1 gray 276850 $276,850 ;; To the bank, the staff, customers, the IRS, suppliers, and the trustee
stack @cash max=276850 Left to pay it with: $126,850
- @c1 green 126850 $126,850 ;; Cash
- @c2 (hatch) 150000 $150,000 ;; Nobody gets this
```

Lowell Kitchen Supply sold kitchen equipment, and it's just gone bankrupt. [owed] It still owes $276,850. It owes its bank, [o1] its own staff, customers who paid for kitchens that they never got, the IRS, a lot of suppliers, and the trustee who's running the case. [cash] And after everything's been sold, [c1] the trustee has $126,850. [c2] That's $150,000 short. So who goes without? They don't all lose the same share. Some of them get every dollar, and some get only a small part. [title] Let's work the whole simulation, one creditor at a time, and at the end, we'll make sure that every dollar went somewhere.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1404 ;; 1
- @colb box 1232,1074,601,341 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Part 1 ;; Pick from a menu
- @two Part 2 ;; Scroll down, and type amounts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top are three exhibits. [open] Click one, and it opens beside the task, so you can read it while you work. [colb] Part 1 has five payments and sales that Lowell made before it filed. For each one, you say whether the trustee can get it back. [two] Then scroll down to Part 2. It has five creditors, and you type in what each one ends up with.

## What each exhibit is for (plan)

```screen
# Two of the exhibits only make sense together
table Exhibit | What it gives you
- @p1 Trustee's Notes on Transfers | All of Part 1
- @p2 Trustee's Report | Who is owed, and for what
- @p3 Bankruptcy Priorities | The order, the dates, and the limits
--- @skip
# The first cell is the last one that you can fill in
table To find | You first need
- @s1 What the bank gets | @s2 The rate for general claims
- @s3 The rate for general claims | @s4 What is left over
- @s5 What is left over | @s6 ==@s6+0.5 Every priority claim==
```

What's each exhibit for? [p1] The notes on transfers are all you need for Part 1. [p2] The trustee's report tells you who's owed money, and what for. [p3] And the priorities tell you who goes first. You don't have to remember the limits, because they're right there. [skip] Now look at Part 2. The first creditor on the list is the bank, [s1] and it's natural to start there. But you can't finish it. [s2] Part of what the bank gets depends on a rate, [s3] the cents on the dollar for everybody at the end of the line. [s4] That depends on what's left over, [s5] and you don't know that [s6] until you've been through every claim with priority. So leave the bank for last.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open it from the link below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try the simulation yourself first. You'll get much more out of this. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell is filled in. [stop] Stop the video here, and come back when you're done. [pause 8]

## Three clocks (clocks)

```screen
strip 1
# Count back from September 14
timeline -760..0 pad=60
- @f 0 September 14, 2026
- @t -543 ^ March 20, 2025 ;; The truck
- @p -117 ^ May 20 ;; The president's loan
- @y2 span row=3 gray -730..0 2 years: fraudulent transfers
- @y1 span row=2 gray -365..0 1 year: insiders
- @d90 span row=1 green -90..0 90 days
--- @both
strip 1
# Both of these come back
table | Truck | President's loan
- @t2 What Lowell gave | Worth $40,000 | @p2 $60,000
- @t2 To | The president's family | @p2 The president
- @t2b For | $5,000 | @p2 An old debt
- (total) @t3 Recoverable as | @t3! A fraudulent transfer | @p3! A preference
```

Welcome back. In Part 1, everything is about when. [f] Lowell filed on September 14, 2026, so count back from there. [d90] A payment to one creditor, ahead of the others, can be undone if it's in the last 90 days. That's a preference. [y1] For an insider, it's a whole year. [y2] And if Lowell gave something away for much less than it was worth, that's a fraudulent transfer, and it goes back two years. [t] Here's the sale of the truck, 18 months before. Only the longest clock reaches it. [p] And here's where Lowell paid back a loan from its president, 117 days before. That's outside the 90 days, but inside the year. [both] So look at the truck. [t2] It was worth $40,000, and the president's brother-in-law got it [t2b] for $5,000, while Lowell was insolvent. [t3] That's a fraudulent transfer. [p2] The loan was a real debt, and Lowell paid exactly what it owed. For most creditors, 117 days would be safe. [p3] But the president is an insider, so it's a preference.

## Inside the 90 days (ninety)

```screen
strip 1
# Three payments, and only one comes back
timeline -100..0 pad=60
- @l1 -76 June 30 ;; Pacific
- @l2 -46 July 30 ;; Brennan
- @l3 -20 August 25 ;; Hollis
- @l0 0 September 14
- @win span green -90..0 90 days
table Paid | An old debt? | More than its share? | Recoverable?
- @a1 Pacific, $10,000 | @a2 Yes | @a3 No, the van covers it | @a4! No
- @b1 Brennan, $45,000 | @b2 Yes | @b3 Yes, paid in full | @b4! As a preference
- @h1 Hollis, $12,000 | @h2 No, cash on delivery | @h2 - | @h4! No
```

[l0] The other three [win] are all inside the 90 days, [l1] so the date isn't enough. [l2] Ask two more things. [l3] Was it for an old debt? And did it get that creditor more than it would've had by waiting in line? [a1] Pacific had a loan on a van. [a2] That's an old debt. [a3] But the van's worth $40,000, and the loan was only $28,000, so Pacific would've been paid in full anyway. [a4] It isn't recoverable. [b1] Brennan is a supplier with no collateral. [b2] It was owed money for more than seven months, [b3] and it got all of it. There's an exception for paying a bill the way you always do. But Lowell always paid within 30 days, and this was one big payment, after a threat to sue. [b4] So it's a preference. [h1] And Hollis was paid in cash, on the day that it delivered. [h2] There was never an old debt, [h4] so it's not recoverable.

## Do not add it twice (pot)

```screen
strip done 1 @done 3 come back
# That money is already in the $126,850
doc Trustee's Report ;; November 30, 2026
- (hl@r2+0.5) @r1 Cash, with every transfer recovered | $126,850
- @r3 Warehouse equipment, sold | $110,000
- @r4 Paid to Granger Bank | (110,000)
```

[done] So three of the five come back. Should you add them to the cash? Read the report carefully. [r1] The $126,850 [r2] is what the trustee has after recovering every transfer. So it's already in there, and you don't add anything. [r3] The other number is $110,000, from the warehouse equipment. The bank had a perfected claim on that, [r4] and it's already been paid. So that isn't in the pot, either.

## The people who worked there (wages)

```screen
strip 2
# Was it earned in the last 180 days?
timeline -262..0 pad=60
- @w0 -180 March 18
- @w9 0 September 14
- @tom span row=1 gray -256..-226 Tom
- @maria span row=1 green -75..0 Maria
- @rob span row=2 green -105..0 Rob
- @win span row=3 gray -180..0 180 days
text @cap For each person, up to **$17,150**
--- @split
strip 2
# Split each claim in two
table | Owed | Priority | General
- @m1 Maria Chen | $9,400 | @m2! $9,400 | @m2! $0
- @b1 Rob Ellis | 21,150 | @b2! ==@b2+0.5 17,150== | @b3! 4,000
- @t1 Tom Fisk | 6,000 | @t2! 0 | @t3! 6,000
```

Now Part 2. Take every claim, and split it in two: the part with priority, and the rest, which is a general claim. Start with the three people who worked there. [win] Pay has priority if it was earned in the 180 days before the filing, [w0] so back to March 18. [w9] Look at when each of them earned it. [maria] Maria's pay starts in July, [rob] and Rob's in June, so they're both inside. [tom] But Tom earned his in January, and he's too early. [cap] There's a limit, too, $17,150 for each person. [split] So split them. [m1] Maria's $9,400 is under the limit, [m2] so all of it has priority. [b1] Rob is owed $21,150. [b2] He gets priority for $17,150, [b3] and the other $4,000 is a general claim. [t1] And for Tom, [t2] none of it has priority. [t3] He's still owed it, though. All $6,000 is a general claim.

## The people who paid a deposit (deposits)

```screen
strip 2
# Who paid, and what was it for?
table Deposit | For | Paid | Priority | General
- @h1 Hannah Ross | Her home | $5,000 | @h2! $3,800 | @h3! $1,200
- @k1 Ken Ibarra | His home | 2,500 | @k2! 2,500 | @k2! 0
- @c1 Coral Bay | A restaurant | 8,000 | @c2! ==@c2+0.5 0== | @c3! 8,000
note @lim Up to $3,800 for each individual ;; For personal, family, or household use
```

Next are three customers who paid for something, and never got it. [lim] The limit here is $3,800, and it's only for individuals, buying for themselves. [h1] Hannah paid $5,000 for a kitchen in her home. [h2] So $3,800 has priority, [h3] and $1,200 is general. [k1] Ken paid $2,500, for his home, [k2] and that's under the limit. [c1] Then there's Coral Bay. It paid $8,000, but it's a restaurant, buying for its business. [c2] So it has no priority at all, [c3] and all $8,000 goes to the end of the line.

## The pot after priority (priority)

```screen
strip 2
# Everybody with priority is paid in full
bridge
- @b0 (start) Cash | 126850
- @b1 Trustee | -26000
- @b2 IRS | -18000
- @b3 Rob | -17150
- @b4 Maria | -9400
- @b5 Hannah | -3800
- @b6 Ken | -2500
- @b7 (total) Left | 50000
```

Here's the cash again, [b0] $126,850. Pay everybody who has priority. [b1] First come the trustee and the accountants, with $26,000 for running the case. [b2] The IRS is owed $18,000 for 2025. That return was due in April 2026, well inside three years, so all of it has priority. Then the people you've just split: [b3] Rob, [b4] Maria, [b5] Hannah, [b6] and Ken. I've put them by size, because here, it doesn't matter. If the cash ran out partway, the order would decide who gets nothing. But they're all paid in full, $76,850 in all. [b7] And that leaves $50,000.

## Everybody else (general)

```screen
strip done 2 @prio $76,850
# What is left is worth 25 cents on the dollar
stack @all max=200000 General claims: $200,000
- @g1 green 40000 $40,000 ;; The bank
- @g2 gray 19200 $19,200 ;; The rest
- @g3 gray 140800 $140,800 ;; Suppliers and others
eq @e1 $126,850 - $76,850 | @e2 **= $50,000**
eq @e3 $50,000 ÷ $200,000 | @e4 **= ==@e4+0.5 25%==**
```

[prio] Now the end of the line, the general claims. This is where the bank comes back. It lent $150,000, and the equipment brought in $110,000. [g1] The $40,000 that's missing has nothing behind it, so it's a general claim, like any other. [g2] Then add the rest of the four that we split. Rob's $4,000, Tom's $6,000, Hannah's $1,200, and Coral Bay's $8,000. That's $19,200. [g3] And the report gives you $140,800 for all the others. [all] Together, it's $200,000. [e1] And there's [e2] $50,000 to pay it with. [e3] So everybody here gets [e4] 25 cents on the dollar.

## Fill in the five cells (cells)

```screen
strip done 3 @rate 25%
# Now all five cells can be filled in
table | Paid in full | 25% of | Total
- @g1 Granger Bank | $110,000 | $40,000 | @g2! **$120,000**
- @r1 Rob Ellis | 17,150 | 4,000 | @r2! **18,150**
- @t1 Tom Fisk | 0 | 6,000 | @t2! **1,500**
- @h1 Hannah Ross | 3,800 | 1,200 | @h2! **4,100**
- @c1 Coral Bay | 0 | 8,000 | @c2! **2,000**
```

[rate] That's the rate you were waiting for. So go back to the top. [g1] The bank got $110,000 from the equipment, and now it gets 25% of $40,000. [g2] That's $120,000. The question asks for the total, with the collateral, so don't stop at $10,000. [r1] Rob gets his $17,150, and a quarter of $4,000. [r2] $18,150. [t1] Tom gets a quarter of $6,000, [t2] $1,500. [h1] Hannah gets $3,800, and a quarter of $1,200. [h2] $4,100. [c1] And Coral Bay gets a quarter of $8,000, [c2] $2,000.

## Prove it (check)

```screen
strip done 4 @ok Every dollar is used
# Does it add up to the cash?
table From the estate's cash | Amount
- @p1 The five cells, without the bank's $110,000 | $35,750
- @p2 Trustee, IRS, Maria, and Ken | 55,900
- @p3 All the others, 25% of $140,800 | 35,200
- (total) @p4 Paid out | ==@ok $126,850==
--- @why
# If one of your cells was different
table You put | What happened
- @w1 Granger, $110,000 | Forgot the shortfall
- @w2 Rob, $17,150 | Stopped at the limit
- @w3 Tom, $0 | Took no priority to mean no claim
- @w4 Coral Bay, over $3,800 | Treated a business as an individual
```

Does every dollar go somewhere? [p1] Add up the five cells, but leave out the bank's $110,000, since that was never in this cash. It's $35,750. [p2] Add the four who were paid in full and weren't on the list, $55,900. [p3] And all the others get 25% of theirs, $35,200. [p4] The total [ok] is $126,850, to the dollar. [why] And if you got something else, here's where it probably came from. [w1] With $110,000 for the bank, you stopped at the collateral. [w2] With $17,150 for Rob, you stopped at the limit, and lost the rest of his claim. [w3] A zero for Tom is the same kind of mistake. He's lost his place in line, but he's still in the line. [w4] And with anything over $3,800 for Coral Bay, you gave a restaurant the limit that's only for people.

## The habits to keep (recap)

```screen
# Five habits for a distribution
recap
- @r1 Count the days back | @r1b 90 days, 1 year, 2 years
- @r2 Split every claim in two | @r2b Priority, and the rest
- @r3 Check who, when, and the limit | @r3b Coral Bay, Tom, and Rob
- @r4 Find the rate last | @r4b What is left, over what is owed
- @r5 Prove the total | @r5b Every dollar goes to somebody
```

So here's what to take to your next one. [r1] Count the days back from the filing, [r1b] and know which clock you're on. [r2] Split every claim in two, [r2b] the part with priority, and the rest. [r3] Check who it is, when they earned it, and the limit, [r3b] because each of those moved somebody down the line. [r4] Find the rate last, [r4b] after everything ahead of it. [r5] And add it all up, [r5b] because the cash has to come out to zero.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, along with more on bankruptcy, and the full chapter. [next] In the next video, somebody earns $100, and we'll pay it to an employee, and then to a contractor, to see who owes the payroll tax. [date] See you there.
