---
number: 11.6
title: The lessor's three kinds of lease
subtitle: Two gates, and a way out at each one
bear: checklist
links: Leases: the chapter, its practice questions, and a simulation
---

## One more promise (hook)

```screen
# Who promises that it is worth $10,000?
[left 42]
image truck-key 1:1 w=440
[right]
table Who promises? | Kodiak calls it
- @a Panda | @a1! Sales-type
- @b An insurance company | @b1! Direct financing
- @c Nobody | @c1! Operating
```

Kodiak leases a truck to Panda for five years. When the truck comes back, Kodiak would like somebody to promise that it'll still be worth $10,000. [a] Panda could promise that. [b] An insurance company could promise it, for a fee. [c] Or nobody could. It's the same truck, with the same rent, for the same five years. But those three cases are three different leases for Kodiak. [a1] One counts as a sale. [b1] One counts as a loan. [c1] And one is just rent. [title] In this video, we'll walk one lease through two gates, and you'll see how a single promise can change where it gets out.

## The other side of the desk (sides)

```screen
# The lessee has two kinds, and the lessor has three
[left 50]
note Panda, the lessee
list plain
- Finance
- Operating
[right]
note @k! Kodiak, the lessor
list plain
- @k1! Sales-type ;; You sold it, on credit
- @k2! Direct financing ;; You lent money against it
- @k3! Operating ;; You still own it, and collect rent
```

In FAR, you sat on Panda's side, where a lease is either a finance lease or an operating lease. [k] Now you own the truck, and you have three to pick from. [k1] In a sales-type lease, you've really sold it, and the customer pays over time. [k2] In a direct financing lease, you haven't quite sold it to the customer, but you'll get all your money back, with interest, so you're acting like a lender. [k3] And in an operating lease, the truck is still yours. You're just letting somebody use it.

## Two gates (gates)

```screen
# A lease leaves at the first gate that opens
svg h=600
<trail y="180" stops="s 130, g1 560, g2 1060, o 1550" />
<g data-at="s"><icon name="truck" x="130" y="74" size="72" /><text x="130" y="244" text-anchor="middle" font-weight="500">The lease</text></g>
<g data-at="g1"><icon name="door-open" x="560" y="74" size="72" /><text x="560" y="244" text-anchor="middle" font-weight="500">Gate 1</text><text x="560" y="294" text-anchor="middle" class="ax">Is it really a sale?</text></g>
<g data-at="e1"><text x="560" y="500" text-anchor="middle" font-weight="500">Sales-type</text><text x="560" y="550" text-anchor="middle" class="ax">Any one of five tests</text></g><g transform="rotate(90 560 334)"><road y="334" from="560" to="660" data-at="e1" /></g>
<g data-at="g2"><icon name="door-open" x="1060" y="74" size="72" /><text x="1060" y="244" text-anchor="middle" font-weight="500">Gate 2</text><text x="1060" y="294" text-anchor="middle" class="ax">Is it really a loan?</text></g>
<g data-at="e2"><text x="1060" y="500" text-anchor="middle" font-weight="500">Direct financing</text><text x="1060" y="550" text-anchor="middle" class="ax">Both of two tests</text></g><g transform="rotate(90 1060 334)"><road y="334" from="1060" to="1160" data-at="e2" /></g>
<g data-at="o"><icon name="truck" x="1550" y="74" size="72" /><text x="1550" y="244" text-anchor="middle" font-weight="500">Operating</text><text x="1550" y="294" text-anchor="middle" class="ax">Whatever is left</text></g>
```

[s] Every lease starts at the same place, and goes to the first gate. [g1] Gate 1 asks if this is really a sale. There are five tests, and passing any one of them is enough. [e1] If it passes, it's a sales-type lease, and you stop right there. [g2] If it doesn't, it goes on to gate 2, which asks if this is really a loan. [e2] There are two tests, and it needs both of them. [o] And if it doesn't get out there, either, it's an operating lease. You never look at gate 2 until all five tests at gate 1 have failed.

## Gate 1: five tests, any one (five)

```screen
# Gate 1: the same five tests as in FAR
table tight | Test | This truck | Passes?
- @t1 1 | Panda gets title | It goes back | No
- @t2 2 | A purchase option that is a sure thing | Only at market price | No
- @t3 3 | Most of the life, 75% or more | @t3a 5 of 10 years | No
- @t4 4 | Most of the value, 90% or more | @t4a We need to compute it | ?
- @t5 5 | Too specialized for anybody else | An ordinary truck | No
```

You know these five from FAR, because they're the lessee's tests, too. [t1] Does Panda get title at the end? No, the truck goes back. [t2] Is there a purchase option that Panda is reasonably certain to use? It can only buy at the market price then, so no. [t3] Does the lease cover most of the truck's remaining life? The common benchmark is 75%, [t3a] and this one's 5 years out of 10. [t5] Is the truck so specialized that nobody else could use it? It's a truck. So that leaves number 4. [t4] Is the present value of what Panda will pay most of what the truck is worth? The usual benchmark for that is 90%. [t4a] And this is where the promise comes in.

## The promise, in numbers (ninety)

```screen
# The promise takes it over the line
[left 66]
stack max=100000 The truck is worth $100,000
- @p gray 84247 $84,247 ;; Panda's rent, at present value
- @g green 7473 $7,473 ;; The promise
- (mark) @p 90000 90%
list plain
- @f2 The rent ;; 5 payments of $20,000, at 6%
- @g The promise ;; $10,000 in five years, at 6%
[right]
image forecast-hedge-shield 1:1 w=380
```

The truck is worth $100,000. [f2] Panda pays $20,000 at the end of each of the 5 years, and the rate in the lease is 6%. [p] The present value of the rent is $84,247. That's 84% of the truck, so the rent alone doesn't get you to 90. [g] Now add the promise. $10,000, five years from now, is worth $7,473 today. Together, that's $91,720, or about 92%. So with the promise, it's over the line, and without it, it isn't. Now the only question is whose promise counts.

## Whose promise counts (who)

```screen
# Gate 2 takes a promise that gate 1 will not
table Who made the promise | Gate 1 | Gate 2 | The lease is
- @p1 Panda | @p1a 92%, yes | | @p1d Sales-type
- (hl@p2d) @p2 An insurance company | @p2a 84%, no | @p2b 92%, yes | @p2d Direct financing
- @p3 Nobody | @p3a 84%, no | @p3b 84%, no | @p3d Operating
```

Here's the rule. At gate 1, you only count a promise from the lessee. At gate 2, you count the lessee's promise, or one from any outsider that isn't related to you. [p1] So say that Panda makes it. [p1a] It counts at gate 1. You're at 92%, and the lease is out: [p1d] it's a sales-type lease. [p2] Say that an insurance company makes it. [p2a] At gate 1, that doesn't count, so you're at 84%, and you go on. [p2b] At gate 2, it does count, so you're at 92%. [p2d] That makes it a direct financing lease, as long as one more thing is true, and we'll get to that. [p3] And if nobody promises anything, [p3a] it's 84% [p3b] at both gates, [p3d] so it's an operating lease. Why the difference? If Panda takes the risk, Panda has nearly bought a truck. If an insurer takes it, Panda hasn't bought anything, but Kodiak still gets its money back.

## The other half of gate 2 (collect)

```screen
# Gate 2 has a second half: will you get paid?
flow
- @c1 Is it about 90%, with anybody's promise? | No > Operating | Yes
- @c2 Is it probable that you will collect? | No > Operating | Yes
- @c3 (end) Direct financing
```

So what's the one more thing? [c1] Gate 2 asks for 90%, with anybody's promise. [c2] And then it asks if it's probable that you'll collect the rent, and whatever the promise might pay. If you have real doubts about that, it's an operating lease, even at 92%. [c3] You need both. You wouldn't call it a loan if you didn't expect to be paid back. And notice what isn't on this list. Nobody asked what the truck cost Kodiak. Under the old rules, that mattered. Now it tells you how much profit there is, but not what kind of lease it is.

## What the label does (books)

```screen
# The label decides what stays on your books
table tight | Sales-type | Direct financing | Operating
- @b1 The truck | Gone | Gone | Stays, and depreciates
- @b2 In its place | Net investment | Net investment | Nothing
- @b3 Profit | On day one | Deferred | None
- @b4 Income | Interest | Interest | Straight-line rent
```

Why does the label matter so much? Look at Kodiak's books. [b1] In the first two, the truck is gone. [b2] In its place, there's a receivable, called the net investment in the lease. In an operating lease, the truck stays, and Kodiak keeps depreciating it. [b3] In a sales-type lease, any profit is there on day one, just like a sale. In direct financing, a profit gets deferred, and it comes in bit by bit, as part of the interest. [b4] And in an operating lease, there's no profit on a sale, because nothing was sold. There's just rent, the same amount every year.

## You sort these three (try)

```screen
# Three leases, and none has an option or a transfer
table tight | Years | Rent alone | With an insurer | Will it pay?
- @q1 Crane | 8 of 10 | 82% | No promise | Yes
- @q2 Van | 4 of 8 | 70% | 95% | Yes
- @q3 Trailer | 4 of 8 | 70% | 95% | Not sure
countdown Name each lease
--- @done
# One gets out at gate 1, and one at gate 2
[left 70]
table | It comes down to | So it is
- @a1 Crane | 80% of its life | Sales-type
- @a2 Van | An insurer's promise | Direct financing
- @a3 Trailer | Doubts about collecting | Operating
[right]
image currency-option-floor 1:1 w=360
```

Now you're Kodiak. Here are three more leases, and none of them has a purchase option, or a transfer of title. [q1] A crane, for 8 of its 10 years. [q2] A van, where an insurance company's promise takes it from 70% to 95%, and you expect to collect. [q3] And a trailer, with the same numbers as the van, but you're not so sure that this customer will pay. What kind of lease is each one? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The crane never needs the 90% test. 8 years out of 10 is 80% of its life, so it's out at gate 1, and it's sales-type. [a2] The van fails gate 1, because an insurer's promise doesn't count there. But it counts at gate 2, and you expect to be paid. That's direct financing. [a3] The trailer has the same promise, but not the second half. It's an operating lease.

## One rule on top (loss)

```screen
# One rule can overrule the gates
[left 64]
text It goes back to operating if **both** are true
list numbers
- @l1 Some rent varies, but not with an index or a rate
- @l2 You would book a loss on day one
[right]
image sale-leaseback-building 1:1 w=400
```

There's one more rule, and it sits on top of everything. [l1] Say that some of the rent depends on something like miles driven, and not on an index or a rate. You can't count that rent in the present value. So a perfectly good lease [l2] can show a loss on the first day. When both of those are true, you call it an operating lease, whatever the gates said.

## The two gates (recap)

```screen
# Two gates, in order
recap
- @k1 Gate 1, any one of five | @k1b Sales-type
- @k2 Gate 2, both of two | @k2b Direct financing
- @k3 Neither | @k3b Operating
- @k4 The lessee's promise | @k4b Counts at both gates
- @k5 An outsider's promise | @k5b Counts only at gate 2
```

So that's the whole walk. [k1] At gate 1, any one of the five tests [k1b] makes it a sales-type lease. [k2] At gate 2, you need about 90%, and you need to expect to collect. [k2b] With both, it's direct financing. [k3] Anything else [k3b] is operating. [k4] The lessee's promise [k4b] counts at both gates. [k5] An outsider's promise [k5b] counts only at the second one.

## One from the book (question)

Here's one from the book. Grizzly leases equipment to Panda, and all five tests at the first gate have already failed. What does Grizzly still need, to call it a direct financing lease? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Gate 2 asks about value, and about getting paid
[left 42]
table Gate 2 asks
- @g1 90%, with anybody's promise
- (hl@g2+0.8) @g2 Collection is probable
[right]
answers
- @x1 The lease term is at least 75% ... ;; That would be gate 1, so sales-type
- @x2 The residual value is guaranteed by the lessee ... ;; An outsider's promise counts, too
- @x3 The equipment's fair value equals ... ;; That was the old standard
- @ok Collection of the payments and any ...
```

You're at gate 2, and it has two tests. [g1] One is the 90%, with a promise from anybody who isn't related to Grizzly. [g2] The other is that Grizzly will probably collect. [ok] That's on the list, so that's the answer. [x1] A lease for 75% of the equipment's life would've gotten out at gate 1, and it'd be sales-type. [x2] The promise can come from the lessee, but it doesn't have to. That's the whole point of gate 2. [x3] And comparing fair value with the carrying amount comes from the old rules. It tells you if there's a profit, not what kind of lease you have.

## Where to go next (outro)

So before you compute anything for a lessor, look for the promise, and look for who made it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with all three kinds of lease. [next] In the next video, we'll put real numbers on the first two. The same machine gets leased twice. One time, the profit's there on the first day. The other time, you have to wait for it. [date] See you there.
