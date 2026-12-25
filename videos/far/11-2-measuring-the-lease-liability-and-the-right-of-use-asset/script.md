---
number: 11.2
title: Measuring the lease liability // and the right-of-use asset
subtitle: Which payments count, and what they are worth today
bear: calculator
links: Lease Accounting: the chapter, practice questions, and simulations
question: MCQ-FAR-00562
---

## Where did $15,753 go? (hook)

```screen
# Panda records less than it will pay
stack max=100000 What Panda will pay for truck 7
- @pay gray 100000 $100,000 ;; Five payments of $20,000
stack max=100000 What Panda records on the first day
- @rec gray 84247 $84,247 ;; Lease liability
- @gap (hatch) 15753 $15,753
text @early Paid at the start of each year instead: **$69,302**
```

Panda Industries leases truck 7 from Kodiak for five years. [pay] It'll pay $20,000 at the end of each year, which comes to $100,000. [rec] But on the first day, it records a liability of only $84,247. [gap] So where did the other $15,753 go? And here's something stranger. [early] If Panda pays the same rent at the start of each year, the liability gets smaller, and the asset gets bigger. [title] In this video, you'll learn how to measure both sides of a lease: which payments count, what they're worth today, and what gets added to the asset.

## The missing part is interest (why)

```screen
# The missing part is interest not yet owed
svg h=556
<g data-at="start+0.3" data-fx="fade"><rect x="0" y="4" width="30" height="30" rx="6" style="fill:var(--tint)" /><text x="46" y="32">Worth today, at 6%</text><rect x="420" y="4" width="30" height="30" rx="6" style="fill:var(--line)" /><text x="466" y="32">Interest</text></g>
<g data-at="y1"><path d="M58 169V158a8 8 0 0 1 8 -8H270a8 8 0 0 1 8 8V169Z" style="fill:var(--line)" /><rect x="58" y="173" width="220" height="307" style="fill:var(--tint)" /><text x="168" y="134" text-anchor="middle">$1,132</text><text x="168" y="336" text-anchor="middle" font-weight="500">$18,868</text></g>
<text data-at="start+0.3" data-fx="fade" x="168" y="532" text-anchor="middle">Year 1</text>
<g data-at="y2"><path d="M394 186V158a8 8 0 0 1 8 -8H606a8 8 0 0 1 8 8V186Z" style="fill:var(--line)" /><rect x="394" y="190" width="220" height="290" style="fill:var(--tint)" /><text x="504" y="134" text-anchor="middle">$2,200</text><text x="504" y="345" text-anchor="middle" font-weight="500">$17,800</text></g>
<text data-at="start+0.3" data-fx="fade" x="504" y="532" text-anchor="middle">Year 2</text>
<g data-at="y2+0.4"><path d="M730 203V158a8 8 0 0 1 8 -8H942a8 8 0 0 1 8 8V203Z" style="fill:var(--line)" /><rect x="730" y="207" width="220" height="273" style="fill:var(--tint)" /><text x="840" y="134" text-anchor="middle">$3,208</text><text x="840" y="354" text-anchor="middle" font-weight="500">$16,792</text></g>
<text data-at="start+0.3" data-fx="fade" x="840" y="532" text-anchor="middle">Year 3</text>
<g data-at="y2+0.8"><path d="M1066 219V158a8 8 0 0 1 8 -8H1278a8 8 0 0 1 8 8V219Z" style="fill:var(--line)" /><rect x="1066" y="223" width="220" height="257" style="fill:var(--tint)" /><text x="1176" y="134" text-anchor="middle">$4,158</text><text x="1176" y="362" text-anchor="middle" font-weight="500">$15,842</text></g>
<text data-at="start+0.3" data-fx="fade" x="1176" y="532" text-anchor="middle">Year 4</text>
<g data-at="y5"><path d="M1402 233V158a8 8 0 0 1 8 -8H1614a8 8 0 0 1 8 8V233Z" style="fill:var(--line)" /><rect x="1402" y="237" width="220" height="243" style="fill:var(--tint)" /><text x="1512" y="134" text-anchor="middle">$5,055</text><text x="1512" y="368" text-anchor="middle" font-weight="500">$14,945</text></g>
<text data-at="start+0.3" data-fx="fade" x="1512" y="532" text-anchor="middle">Year 5</text>
<path data-at="start+0.2" data-fx="fade" d="M0 480H1680" fill="none" style="stroke:var(--text);stroke-width:3" />
eq @f $20,000 | @f × 4.212364 | @tot **= $84,247**
```

A lease is a lot like a loan, and every payment has some interest inside it. Panda doesn't owe that interest yet on the day it drives the truck away. [y1] Take the first payment. $20,000, a year from now, at 6%, is worth $18,868 today. The rest is interest. [y2] The longer the wait, the more of the payment is interest, [y5] and by the fifth payment, it's more than $5,000. The liability is just the green parts, added up. [f] You don't have to do them one at a time, because the exam gives you a factor. For five equal payments, each at the end of a year, it's 4.212364. [tot] Times $20,000, that's $84,247. So you need three things: how many years, which payments, and what rate.

## How many years count (term)

```screen
# The lease term can run past the fixed years
timeline 0..8 pad=170
- @five span green 0..5 Panda cannot cancel
- @ren span gray 5..7 Option to renew
- @five 0 Lease begins
- @five+0.4 5 Year 5
- @ren 7 Year 7
table Option | Its years count if Panda is
- @ren2 To renew | Reasonably certain to **renew**
- @quit To leave early | Reasonably certain to **stay**
text @term Truck 7: no plan to renew, so the term is 5 years
```

Start with the years. [five] Panda can't get out of the first five, so those count. [ren] But suppose that it could renew for two more. Do you discount five payments, or seven? [ren2] The extra years count only if Panda is reasonably certain to renew. A maybe isn't enough. [quit] An option to leave early is the mirror image. The years after it count if Panda is reasonably certain that it won't use the option. [term] For truck 7, Panda has no plans to renew, so the term is five years.

## In or out? (sort)

```screen
# Which promises go into the liability?
table The contract says | In or out?
- @p1 Pay $20,000 a year | @a1! **In**
- @p2 The rent follows a price index | @a2! **In**, at the index on the first day
- @p3 Pay 10 cents for every mile | @a3! **Out** ;; An expense as Panda drives
- @p4 Panda may buy the truck at the end | @a4! **Out**, unless it is reasonably certain to
- @p5 Pay a penalty for leaving early | @a5! **Out**, unless the term assumes that it leaves
```

Next, the payments. Imagine that the contract had all five of these lines. For each one, say in or out before I do. [p1] A fixed $20,000 a year. [a1] In. That's the easy one. [p2] The rent goes up with a price index. [pause 1.5] [a2] In, but use the index as it stands on the first day. Don't guess where it's going. [p3] 10 cents for every mile. [a3] Out. It depends on how much Panda drives, so it's an expense as the miles happen. Rent that's a percent of sales works the same way. [p4] A price to buy the truck. [a4] Out, unless Panda is reasonably certain to pay it. [p5] And a penalty for leaving early [a5] counts only if you set the term as though Panda will leave.

## The guarantee, again (guarantee)

```screen
# Count only the shortfall Panda expects to pay
stack @g max=10000 Panda guarantees $10,000 at the end of the lease
- @worth gray 7000 $7,000 ;; What the truck should be worth
- @short green 3000 $3,000 ;; What Panda expects to owe
table The same guarantee, in two places | Count
- @n The 90% test, to classify the lease | All $10,000
- @l The lease liability | Only the $3,000, at present value
```

One promise needs a closer look, because the exam loves it. [g] Panda guarantees that the truck will be worth $10,000 at the end. In the last video, it expected a truck worth a lot more than that, so nothing went into the $84,247. [worth] But say that the truck should be worth only $7,000. [short] Then Panda expects to make up $3,000. [n] When you classify the lease, the 90% test counts the whole $10,000. [l] When you measure the liability, count only the $3,000 that Panda expects to owe, at its present value. Same guarantee, two different numbers.

## One payment for two things (parts)

```screen
# Rent and repairs are two different purchases
stack @both max=25000 One payment of $25,000 a year
- @truck green 20000 $20,000 ;; The truck
- @fix gray 5000 $5,000 ;; Repairs
table @split tight | On its own | Share
- @t1 The truck | $24,000 | @t1b 80%
- @t2 Repairs | 6,000 | @t2b 20%
text @elect Or choose not to split it, for a whole class of assets
```

Sometimes one payment buys two things. [both] Suppose Kodiak charged $25,000 a year, and also took care of the repairs. The truck is a lease, but the repairs are a service. [split] So split the payment by what each one would cost on its own. [t1] The truck would be $24,000, [t2] and the repairs, $6,000. [t1b] The truck is 80% of that total, [truck] so $20,000 of the payment is rent. [t2b] The other 20%, [fix] $5,000, is an expense as Kodiak does the work. [elect] Panda can choose to skip the split, and treat all of it as rent. That's easier, but it makes the liability bigger.

## Which rate (rate)

```screen
# Use the lease's own rate only if Panda knows it
flow
- @q Can Panda readily determine the rate // that Kodiak built into the lease? | @yes Yes > Use it: the rate // implicit in the lease
- @no (end) Use what Panda would pay to borrow ;; Its incremental borrowing rate
note @rf If Panda is not a public business entity ;; It may choose a risk-free rate, for a whole class of assets
```

Last, the rate. [q] Kodiak set the rent to earn some rate of return. If Panda can readily tell what that rate is, [yes] it uses that one. Usually, it can't. [no] Then it uses its own incremental borrowing rate, which is what it would pay to borrow. Watch for a question that prints Kodiak's rate, and then says that Panda doesn't know it. In that case, ignore it. [rf] And a company that isn't a public business entity may choose a risk-free rate instead.

## Paying on the first day (due)

```screen
# Rent on January 1 splits the two numbers
timeline 0..5 pad=170
- @first 0 First day ;; Paid $20,000
- @owe span green 1..4 Still owed
- @owe 1 Year 2
- @owe+0.2 2 Year 3
- @owe+0.4 3 Year 4
- @owe+0.6 4 Year 5
table Five payments of $20,000, at 6% | Liability | Asset
- @t1 Paid at the end of each year | $84,247 | @t1 $84,247
- @l2 Paid at the start of each year | @l2 ==@l2 $69,302== | @a2 89,302
--- @fac
# An annuity due starts today
table Five payments of $20,000, at 6% | Factor | Present value
- @f1 Ordinary annuity: paid at the end | 4.212364 | $84,247
- @f2 Annuity due: paid at the start | 4.465106 | 89,302
note @less That second number is the asset, not the liability ;; Subtract the $20,000 already paid, and Panda owes $69,302.
```

Now for the strange part from the beginning. Say that Panda pays each January 1, instead of each December 31. [first] The first $20,000 goes out the door on day one. [owe] So Panda doesn't owe five payments anymore. It owes four. [t1] Paid at the end of the year, both numbers were $84,247. [l2] Now the liability is the present value of only the four that are left, $69,302. [a2] But Panda still gets the truck for five years, so the asset includes the payment it just made. That's $89,302. [fac] There's a factor that gets you there in one step, and the exam often puts two of them side by side. [f1] An ordinary annuity is for payments at the end of each year. [f2] An annuity due is for payments at the start. [less] Just remember what the second one gives you. It's all five payments, so it's the asset. For the liability, subtract the one that Panda already made.

## Building the asset (asset)

```screen
# The asset starts from the liability
bridge h=400 $
- @b1 (start) Lease liability | 69302
- @b2 First payment | +20000
- @b3 Broker's commission | +3000
- @b4 Cash back from Kodiak | -5000
- @b5 (total) Right-of-use // asset | 87302
--- @ent
# The cash is what changed hands that day
journal January 1, Year 1
- @ent Dr Right-of-use asset | 87,302
- @j2 Cr Lease liability | 69,302
- @j3 Cr Cash | 18,000
eq @j3 $20,000 + $3,000 - $5,000 **= $18,000**
--- @costs
# Would Panda have paid it without the lease?
buckets
- @no No: add it to the asset ;; An initial direct cost
  - @no The broker's commission
  - @n2 Paying a tenant to move out
- @yes Yes: expense it ;; Never part of the asset
  - @yes Lawyers who negotiate the terms
  - @y2 Salaries of its own staff
```

That gives you the rule for the asset. [b1] Start with the liability. [b2] Add what Panda has already paid Kodiak, by the first day. [b3] Add its initial direct costs. Here, that's $3,000 to the broker who found the truck. [b4] And subtract any incentive. Kodiak gave Panda $5,000 in cash for signing. [b5] The right-of-use asset is $87,302. [ent] In the entry, debit the asset. [j2] Credit the liability for what's still owed. [j3] And credit cash for the difference, $18,000. That's the first payment, plus the commission, minus the cash back. [costs] Be careful with those direct costs. Ask whether Panda would have paid the money even if the lease had fallen through. [no] The broker gets paid only if Panda signs, so the commission goes in. [n2] So does paying another tenant to move out of a building that you want. [yes] The lawyers send a bill either way, [y2] and the staff get their salaries either way. Those are expenses.

## The whole thing on one screen (recap)

```screen
# Three inputs, then two numbers
recap
- @r1 Lease term | Years it is reasonably certain to stay
- @r2 Payments | Fixed, indexed, expected shortfall
- @r3 Rate | The lease's rate, or its borrowing rate
- @r4 Lease liability | Present value of what is **not yet paid**
- @r5 Right-of-use asset | Liability + paid + costs - incentives
```

Here's the whole thing. [r1] Find the lease term. [r2] Pick the payments that count, and leave out anything that depends on use or sales. [r3] Find the rate. [r4] The liability is the present value of the payments that Panda hasn't made yet. [r5] And the asset is the liability, plus what's already paid, plus the direct costs, minus the incentives.

## Your turn (question)

Now you try one from the book. Grizzly leases a store, and the landlord gives it some money to fix it up. The question wants two numbers: the right-of-use asset, and the improvements. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly records $520,000 and $240,000
[left 56]
bridge h=400 $
- @w1 (start) Lease liability | 600000
- @w2 Landlord's allowance | -80000
- @w3 (total) Right-of-use asset | 520000
text @w4 The improvements are a separate asset: **$240,000**
[right]
answers
- @ok $520,000; $240,000
- @x1 $600,000; $160,000 ;; Takes it off the wrong asset
- @x2 $600,000; $240,000 ;; Leaves it out
- @x3 $680,000; $240,000 ;; Adds it
```

Start the asset from the liability. [w1] That's $600,000, and Grizzly hasn't paid anything yet, so there's nothing to add. [w2] The $80,000 is cash back from the landlord. It doesn't matter that it's meant for improvements. It's an incentive, so subtract it. [w3] The right-of-use asset is $520,000. [w4] Now the improvements. Grizzly made them, and Grizzly owns them, so they're an asset of their own, at what they cost: $240,000. [ok] There's your pair. Now the wrong answers. [x1] $600,000 and $160,000 takes the allowance off the improvements. [x2] $600,000 and $240,000 never uses it at all. [x3] And $680,000 adds it, as if Grizzly had paid the landlord.

## Where to go next (outro)

One more thing. None of this depended on the kind of lease. Operating or finance, you measure both the same way on day one. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three leases to measure. [next] After day one, the two kinds go separate ways. In the next video, we'll follow an operating lease, year by year. [date] See you there.
