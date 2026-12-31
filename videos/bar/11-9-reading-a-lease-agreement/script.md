---
number: 11.9
title: Reading a lease as the lessee
subtitle: Seven clauses, and one liability
bear: textbook
links: Leases: the chapter, its practice questions, and a simulation
---

## Six pages, and one number (hook)

```screen
# Which of these go into the liability?
[left 40]
image warehouse 1:1 w=440
[right]
doc Equipment lease ;; Grizzly Inc., lessor. Polar Inc., lessee.
- @a Rent | $50,000 a year
- @b Repairs | $6,000 a year
- @c Each pallet stored | $2
- @d Option to renew | 2 years
- @e Guaranteed value | $20,000
```

Polar Inc. is about to lease a big freezer from Grizzly, and the contract just landed on your desk. [a] There's rent. [b] There's a charge for repairs, [c] and another one for every pallet that goes in. [d] There's an option to renew, [e] and Polar has to promise what the freezer will be worth at the end. On the exam, nobody's going to tell you which of these matter. They'll hand you the contract, and ask for one number. [title] In this video, we'll read it clause by clause, and we'll decide what goes into the liability, and what stays out.

## The order of the questions (order)

```screen
# Ask five questions, in this order
[left 64]
list numbers
- @q1 Is there a lease? ;; An identified asset, and control
- @q2 What is the rent for? ;; The freezer, or a service
- @q3 How long is it? ;; Count the options that are nearly certain
- @q4 What will Polar pay? ;; Fixed, indexed, or by use
- @q5 Which kind is it? ;; Then measure it
[right]
image working-capital-pipes 1:1 w=400
```

In FAR, you were given the term and the payments, and you did the math. Here, finding them is the job. So ask five questions, and keep them in order. [q1] Is there a lease in here at all? [q2] What is the money for? [q3] How long does the lease last? [q4] What will Polar have to pay? [q5] And which kind of lease is it? The first one's quick. This freezer has a serial number, and Grizzly can't swap it for another one. Only Polar uses it, and Polar decides how. So that's a lease.

## The money buys two things (parts)

```screen
# Part of the payment is for a service
[left 66]
stack max=56000 Polar pays Grizzly $56,000 a year
- @l green 50000 $50,000 ;; The freezer
- @s gray 6000 $6,000 ;; Repairs
list plain
- @s1 Repairs are a service ;; Expense them as you get them
- @s2 Unless you choose to combine them ;; Then all $56,000 is a lease payment
[right]
image sale-leaseback-building 1:1 w=380
```

Next, what's the money for? Polar pays Grizzly $56,000 a year. [l] $50,000 of that is for the freezer. [s] And $6,000 is for repairs. [s1] Repairs aren't a freezer. They're a service, so they're a separate piece, and Polar expenses them as it gets them. [s2] There's a shortcut that you're allowed to take. For a whole class of equipment, you can choose not to split them, and then all $56,000 counts as lease payments. Look for a sentence that says so. If you don't see one, take the service out.

## How long is it? (term)

```screen
# The lease is for 4 years, or is it 6?
timeline 0..7 pad=90
- @t1 span green 0..4 Must stay
- @t2 span gray 4..6 Can renew
- @t1 0 Today
- @t1 4 4 years
- @t2 6 6 years
- @t3 7 The freezer wears out
list plain
- @w1 The rent ;; Stays at $50,000, far below the market
- @w2 The cold room ;; Polar built it around this freezer
```

Now, how long is this lease? [t1] Polar has to stay for 4 years. [t2] After that, it can renew for 2 more. You count those 2 years only if Polar is reasonably certain to renew. That's a high bar, and it isn't about what Polar says it'll do. It's about what Polar would lose by leaving. [w1] So read the clause. If Polar renews, the rent stays at $50,000, and that's far below the market. That's one good reason to stay. [w2] And Polar's spending a lot of money on a cold room, built around this freezer. If it left, it'd walk away from that. With both of those, Polar's going to renew. So the term isn't 4 years. It's 6. [t3] Keep that in mind, because the freezer lasts for 7.

## What counts as a reason (reasons)

```screen
# A reason costs money if you ignore it
table | A reason to stay? | Why
- @r1 Low renewal rent | Yes | You would give up a bargain
- @r2 Costly improvements | Yes | You would leave them behind
- @r3 Hard to replace | Yes | The business depends on it
- @r4 Renewal at market rent | No | You could rent anywhere
- @r5 "We plan to stay" | No | It costs nothing to say
```

Let's stay on that for a minute, because the exam does. What's a reason to renew? [r1] A bargain rent is one. [r2] So are costly improvements that'd still be worth something when the option comes up. [r3] And so is an asset that you need, and can't easily replace. [r4] But a renewal at market rent isn't a reason. You could get that deal anywhere. [r5] And neither is a manager who says, we plan to stay. People change their minds for free. The habit of renewing in the past can help your case, but it doesn't settle it.

## In, or out? (clauses)

```screen
# Fixed or indexed goes in, and usage stays out
svg h=640
<text data-at="r1" x="0" y="52">Rent, $50,000 a year</text>
<road y="40" from="640" to="1140" class="green" data-at="r1a" /><text data-at="r1a" x="1200" y="52" font-weight="500">In</text>
<path class="gr" d="M0 94H1680" />
<text data-at="r2" x="0" y="160">Repairs, $6,000 a year</text>
<text data-at="r2a" x="1200" y="160" class="ax">Expense as you go</text>
<path class="gr" d="M0 202H1680" />
<text data-at="r3" x="0" y="268">Raises that follow an index</text>
<road y="256" from="640" to="1140" class="green" data-at="r3a" /><text data-at="r3a" x="1200" y="268" font-weight="500">In, at today's level</text>
<path class="gr" d="M0 310H1680" />
<text data-at="r4" x="0" y="376">$2 for each pallet</text>
<text data-at="r4a" x="1200" y="376" class="ax">Expense as you go</text>
<path class="gr" d="M0 418H1680" />
<text data-at="r5" x="0" y="484">The $20,000 guarantee</text>
<road y="472" from="640" to="1140" class="green" data-at="r5a" /><text data-at="r5a" x="1200" y="484" font-weight="500">$5,000 of it</text>
<path class="gr" d="M0 526H1680" />
<text data-at="r6" x="0" y="592">Buying it at market value</text>
<text data-at="r6a" x="1200" y="592" class="ax">Left out</text>
```

So we have 6 years. What will Polar pay? [r1] The rent is fixed, [r1a] so it goes in. [r2] The repairs, [r2a] you've already taken out. [r3] The rent goes up each year with the consumer price index. A payment that follows an index is in, [r3a] but at today's level. Don't guess what inflation will be. [r4] Then there's $2 for each pallet. That depends on how much Polar uses the freezer, [r4a] so it stays out, and it's an expense as it happens. [r5] The guarantee is the tricky one. Polar promises $20,000, and it expects the freezer to be worth $15,000. [r5a] So the lessee counts only what it'll probably owe, and that's $5,000. [r6] Last, Polar can buy the freezer at whatever it's worth then. That's no bargain, so nobody's certain to use it. [r6a] It's out.

## You try the liability (try)

```screen
# Now put a number on it
[left 60]
table
- @f1 Rent, at each year-end | $50,000
- @f2 Probably owed at the end | $5,000
- @f3 Term | 6 years
- @f4 PV of an annuity, 6% | 4.917324
- @f5 PV of $1, 6% | 0.704961
[right]
countdown
image currency-option-floor 1:1 w=290
```

Now you do the math. [f1] [f2] You have the rent, and the $5,000. [f3] You have 6 years. Polar doesn't know the rate that Grizzly used, so it uses its own borrowing rate, 6%. [f4] This is the factor for the yearly payments, [f5] and this is the one for a single amount at the end. What's the liability? [stop] Stop the video here, and work it out. [pause 8]

## One liability, in two pieces (measure)

```screen
# The liability is $249,391
[left 66]
stack max=300000 The freezer is worth $300,000
- @a green 245866 $245,866 ;; Rent
- @b dark 3525 $3,525 ;; Guarantee
- @c (hatch) 50609
text @e $245,866 + $3,525 = **$249,391**
[right]
image forecast-hedge-shield 1:1 w=380
--- @kind
# Two more years make it a finance lease
[left 70]
table | With 4 years | With 6 years
- @k Share of the freezer's 7 years | @k4 57% | @k6 86%
- (hl@k6+1) @m Kind of lease | @k4 Operating | @k6 Finance
[right]
image npv-cash-ladder 1:1 w=360
```

[a] $50,000 times the annuity factor is $245,866. [b] $5,000 times the other one is $3,525. [e] Together, that's $249,391, for the liability, and for the right-of-use asset. [c] It's less than the freezer is worth, and that makes sense, because Polar gives it back. [kind] So what kind of lease is it? [k] [m] Look at the term again. [k4] If you'd stopped at 4 years, that's 57% of the freezer's life, and you'd probably have called it an operating lease. [k6] But 6 years out of 7 is 86%. So it's a finance lease. One clause about renewing changed the payments, and it changed the kind of lease, too.

## The first year (year1)

```screen
# Year 1 has interest and amortization
[left 50]
journal The payment
- @a Dr Interest expense | 14,963
- @b Dr Lease liability | 35,037
- @c Cr Cash | 50,000
[right]
journal The asset
- @d Dr Amortization | 41,565
- @d Cr Right-of-use asset | 41,565
```

You've seen this part in FAR, so quickly. [c] Polar pays $50,000. [a] 6% of the liability is $14,963, and that's interest. [b] The rest, $35,037, brings the liability down. [d] And the right-of-use asset gets amortized evenly over the lease term. Use 6 years, not 7, because the freezer goes back. That's $41,565. The repairs, and the $2 for each pallet, are expenses of their own.

## Grizzly reads it differently (lessor)

```screen
# Two companies read one guarantee
[left 68]
table The $20,000 guarantee | Counts
- @g1 Polar, in its liability | $5,000
- @g2 Grizzly, in its receivable | $20,000
- @g3 Both, in the 90% test | $20,000
[right]
image cash 1:1 w=380
```

One trap before we finish. [g1] Polar puts $5,000 of the guarantee in its liability, because that's what it'll probably owe. [g2] But Grizzly puts the whole $20,000 in its receivable. It'll get that much either way, some of it in freezer, and the rest in cash. [g3] And when either one does the 90% test, it uses the full $20,000. So when you see a guarantee, first ask whose books you're on.

## What to do with each clause (recap)

```screen
# What to do with each clause
recap
- @k1 A service | @k1b Take it out, unless you combine
- @k2 An option | @k2b In, if there is a real reason
- @k3 An index | @k3b In, at today's level
- @k4 Usage | @k4b Out, and expensed
- @k5 A guarantee | @k5b What you will probably owe
```

So here's what to do with each clause. [k1] If it's a service, [k1b] take it out, unless the company chose to combine. [k2] If it's an option, [k2b] look for a reason that costs money. [k3] If it follows an index, [k3b] put it in at today's level. [k4] If it depends on usage, [k4b] leave it out. [k5] And with a guarantee, [k5b] the lessee counts only what it'll probably owe.

## One from the book (question)

Here's one from the book. Panda leases a store, and it can renew for 5 more years. Four facts all sound like reasons to stay. Which one would really cost Panda something if it left? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask what Panda would lose by leaving
[left 45]
table If Panda left, it would lose
- (hl@t1+0.8) @t1 Fixtures | 10 years
- @t2 Market rent | Nothing
- @t3 A plan to stay | Nothing
- @t4 Past renewals | Nothing
[right]
answers
- @x1 The renewal rent will be the market rent ... ;; It could get that anywhere
- @x2 Panda's managers have said they intend ... ;; An intention is not an incentive
- @x3 Panda has renewed about half ... ;; Half says nothing either way
- @ok Panda installed costly fixtures ...
```

[t1] The fixtures last for 15 years, and they can't be moved. After the first 5 years, they'd have 10 good years left, and Panda would have to leave them behind. [ok] That's a real reason to renew. [t2] [x1] Market rent isn't one, because Panda could find the same deal down the street. [t3] [x2] What the managers say they'll do isn't one, either. You need an economic reason, not a plan. [t4] [x3] And if Panda renews half the time, then you could just as well flip a coin.

## Where to go next (outro)

So the math was two multiplications. The reading was the hard part, and that's what this topic is about. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where somebody else's memo gets a lease wrong, and you find out where. [next] In the next video, we'll follow a single number through a public company's annual report, and you'll see which rules it runs into on the way. [date] See you there.
