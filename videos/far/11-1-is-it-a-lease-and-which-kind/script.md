---
number: 11.1
title: Is it a lease, and which kind?
subtitle: Two questions to settle before any numbers
bear: checklist
strip: Ownership | Written option | Ninety percent | Economic life | Specialized
---

## Two contracts, one price (hook)

```screen
# Panda Industries signs two contracts with Kodiak
[left 50]
doc Contract 1
- @both Term | 5 years
- @both Price | $20,000 a year
- @one Truck | Number 7
- @one Routes | Panda decides
text @liab On the balance sheet: **$84,247**
[right]
doc Contract 2
- @both Term | 5 years
- @both Price | $20,000 a year
- @two Truck | Kodiak's choice
- @two Routes | Kodiak decides
text @none On the balance sheet: **nothing**
```

Panda Industries signs two contracts with Kodiak. [both] Both run for five years, and both cost $20,000 a year. [one] In the first, Panda gets truck number 7, and sends it wherever it likes. [two] In the second, Kodiak makes Panda's deliveries, with any truck it chooses. The first contract puts [liab] a liability of $84,247 on Panda's balance sheet. [none] The second puts nothing there at all. Why? [title] In this video, you'll learn how to tell when a contract is a lease, and then which of the two kinds of lease it is.

## What makes it a lease (test)

```screen
# A lease gives you control of an identified asset
table | Contract 1 | Contract 2
- @id Is the truck identified? ;; You can say which one it is | @id1 Yes, truck 7 | @id2 No, any truck
- @ctrl Does Panda control its use? ;; It directs the use, and gets the benefits | @c1 Yes | @c2 No, Kodiak does
- (total) @res So it is | @res1 ==@res1 A lease== | @res2 A service
```

A lease gives you the right to control the use of an identified asset, for a period of time, in exchange for payment. Two words in there do all the work: identified, and control. [id] Identified first. Can you say which asset it is? [id1] Contract 1 names truck 7. [id2] In contract 2, any truck will do. [ctrl] Now control, and that takes two things. Panda has to direct how the truck is used, and what for. And it has to get substantially all of the economic benefits while it has the truck. [c1] With truck 7, Panda does both. It picks the routes, and nobody else uses the truck. [c2] In contract 2, Kodiak runs the trucks. [res] So [res1] the first contract is a lease. [res2] The second is a service, and Panda records the expense as the deliveries are made.

## When the supplier can swap it (swap)

```screen
# What if Kodiak can swap the truck?
flow
- @s1 Is Kodiak really able to swap it? | No > Truck 7 is still identified
- @s2 Would Kodiak gain from the swap? | No > Truck 7 is still identified
- @s3 (end) No identified asset, so no lease
--- @part
# What if Panda buys part of an asset?
stack max=100 The output of a power plant
- @p20 green 20 20% ;; Panda's share
- @p80 gray 80 80% ;; Everyone else's
note @p20no Not an identified asset ;; It is not physically distinct, and it is not substantially all of the plant.
```

The exam likes to blur that first word. Suppose the contract names truck 7, but lets Kodiak swap in a different one. Is truck 7 still identified? Ask two things. [s1] Is Kodiak able to make that swap in practice? [s2] And would it come out ahead by doing it? If a swap would only cost Kodiak money, it's a right on paper, and truck 7 is still identified. [s3] But if swapping is easy, and it pays, the right is what the standard calls substantive. There's no identified asset, so there's no lease. [part] The same thinking works for a piece of something bigger. [p20] Say that Panda buys 20% of what a power plant puts out. [p80] The rest goes to other customers. Can you point to Panda's 20%? [p20no] You can't. It isn't physically distinct, and it's nowhere near all of the plant's capacity. Panda is buying electricity, not leasing a power plant.

## What happens once it is a lease (books)

```screen
# A lease goes on the balance sheet
[left 50]
tacct Right-of-use asset
- @rou left Truck 7 | 84,247
[right]
tacct Lease liability
- @ll right Owed | 84,247
[full]
text @old The present value of five payments of $20,000, at 6%
--- @short
# The exception is 12 months or less
timeline 0..18
- @nine span gray 0..9 Lease, 9 months
- @renew span green 9..15 Renewal, 6 months
- @nine 0 Lease begins
- @lim 12 Month 12 ;; The limit
- @fif 15 ^ Month 15
list
- @cond No purchase option that Panda is reasonably certain to use
- @class Chosen for a whole class of assets, not lease by lease
```

Why does it matter? Because once it's a lease, Panda records two things. [rou] A right-of-use asset, which is its right to use truck 7. [ll] And a lease liability, for the payments it owes. [old] That's the $84,247, and the next video shows how to work it out. Under ASC 842, almost every lease goes on the balance sheet this way. [short] The one way to stay off is a short lease. If the term is 12 months or less, a company can choose to leave it out, and just record a straight-line expense. [nine] Say that Panda rents a forklift for nine months. That's short enough. [renew] But suppose it can renew for six more, and it's reasonably certain that it will. Then those months count too. [fif] The term is 15 months, [lim] and that's over the limit. [cond] A short lease also can't have a purchase option that Panda is reasonably certain to use. [class] And Panda makes this choice for a whole class of assets, such as all of its forklifts, and not one lease at a time.

## Which kind of lease (kinds)

```screen
# Did Panda rent the truck, or all but buy it?
[left 46]
list plain tight
- @o **O**wnership transfers
- @w **W**ritten purchase option
- @n **N**inety percent
- @e **E**conomic life
- @s **S**pecialized asset
note @any One yes: finance lease ;; All no: operating lease
[right]
doc Contract 1: truck 7
- @facts Fair value | $100,000
- @life Remaining life | 10 years
- @five Payments | $20,000 for 5 years
- @facts2 Option to buy | At fair value
- @facts3 Guaranteed value | $10,000
```

Now the second question: which kind of lease is it? Did Panda just rent the truck, or did it, in effect, buy it? Five tests decide, and their first letters spell {OWNES|owns}, with an extra E. [o] Ownership. [w] Written option. [n] Ninety percent. [e] Economic life. [s] And specialized. [any] If even one is a yes, it's a finance lease. It takes five no's to make an operating lease. So here are the facts. [facts] Truck 7 is worth $100,000 today, [life] and it has 10 years of life left. [five] Panda pays $20,000 a year, for five years. [facts2] At the end, Panda may buy the truck at its fair value then. [facts3] And it guarantees Kodiak that the truck will still be worth $10,000. Keep that last line in mind.

## O and W: who ends up with it (ow)

```screen
strip 1
strip done 1 @ono No, it goes back
strip 2 @w
strip done 2 @wno No, at fair value
# Would Panda ever use its option to buy?
columns h=400 $
- (legend) Option price
- (legend) What the truck is expected to be worth then
- @cheap A fixed price | 5000 | 30000
- @fair Panda's option, at fair value | 30000 | 30000
```

O is for ownership. Does the title pass to Panda by the end of the lease? [ono] No. Truck 7 goes back to Kodiak. [w] W is for a written purchase option. It counts only if Panda is reasonably certain to use it, so look at the price. [cheap] Say that the truck should be worth $30,000 at the end, and Panda could buy it for $5,000. It would be silly not to. That would be a yes. [fair] But Panda's real option is to pay whatever the truck is worth on that day. Anyone would pay that, so it gives Panda no special reason to buy. [wno] W is a no.

## N: ninety percent (n)

```screen
strip 3
strip done 3 @nyes Yes, 92%
# Is Panda paying for nearly all of the truck?
stack max=100000 Fair value: $100,000
- @pay gray 84247 $84,247, or 84% ;; Five payments of $20,000, at present value
- @guar green 7473 Guarantee
- (hatch) 8280
- (mark) @line 90000 90% line
note @prom Panda also guarantees $10,000 at the end ;; @full All of it counts in this test, even if Panda expects to owe nothing
eq @sum! $84,247 + $7,473 = $91,720, | @yes! **or 92%**
```

N is for ninety percent. Take the present value of the payments, and compare it with what the asset is worth today. Paying for nearly all of the truck is a lot like buying it. [line] The fair value is $100,000, so the line is at $90,000. [pay] The five payments, discounted at 6%, are worth $84,247. That's 84%, so it falls short, and plenty of people stop right there. [prom] But remember the last line of the contract. Panda guarantees that the truck will be worth $10,000 at the end. If it's worth less, Panda makes up the difference. [full] For this test, you count the whole guarantee, even though Panda expects a truck worth $30,000, and expects to owe nothing. [guar] At present value, the guarantee adds $7,473. [sum] Together, that's $91,720, [yes] or 92% of the fair value. So [nyes] N is a yes, and Panda has a finance lease. Just don't carry that guarantee into the liability. The liability counts only what Panda expects to owe.

## E: economic life (e)

```screen
strip 4 @eco
strip done 4 @no No, 50%
# How much of its remaining life does Panda use?
blocks 10 ;; Today | The lease ends | Worn out
- @five green 5
eq @five 5 ÷ 10 years | @no **= 50%** | @need  [q:and the line is 75%]
note @skip Skip this test for an old asset ;; When a lease begins in about the last 25% of the asset's life
```

One yes is enough, so you could stop there. But a question can turn on any of the five, so let's finish. [eco] E is for economic life. Does the lease cover the major part of the life the asset has left? [five] Panda has the truck for five of its 10 remaining years. [no] That's 50%, [need] and the usual line is 75%, so E is a no. For a used truck, count the years it has left, and not the years it had when it was new. [skip] And if the lease begins near the end of the asset's life, commonly the last 25%, skip this test altogether.

## S: specialized asset (s)

```screen
strip 5
strip done 5 @sno No, a normal truck
# Could Kodiak use the truck again?
cards
- @plain :truck: A normal truck ;; Someone else can use it next
- @odd :puzzle: Made for one customer ;; No other use to Kodiak
note @verdict Truck 7 is a finance lease ;; @without Without the guarantee, it would be an operating lease.
```

Last one. S is for specialized. When the lease is over, does the asset have any other use to its owner? [plain] Truck 7 is a normal truck. Somebody else can drive it the next day, [sno] so S is a no. [odd] It would be a yes if Kodiak had built something so unusual that only Panda could ever use it. [verdict] So that's four no's, and one yes. Truck 7 is a finance lease. [without] Take away the guarantee, and the same truck, at the same price, is an operating lease. Both kinds go on the balance sheet. The kind of lease decides how the cost shows up in the income statement.

## The whole thing on one screen (recap)

```screen
# From contract to classification
recap
- @r1 No control of an identified asset | @r1b A service
- @r2 A lease of 12 months or less | @r2b May stay off the balance sheet
- @r3 Any one of the five tests is met | @r3b Finance lease
- @r4 None of the five is met | @r4b Operating lease
```

Here's the whole thing on one screen, in the order you'd ask it. [r1] Does the customer control an identified asset? If not, [r1b] it's a service. [r2] If it's a lease, is it 12 months or less? [r2b] Then it can stay off the balance sheet. [r3] If not, run the five tests. [r3b] One yes makes it a finance lease. [r4] And if they're all no, [r4b] it's an operating lease.

## Your turn (question)

Now you try one. This question is from the book. Bear leases a machine from Polar, and each answer gives you one more fact about the lease. Which one, all by itself, makes this a finance lease? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one fact passes its test
[left 46]
table Test | Bear's machine
- @o Ownership | No, stays with Polar
- @w Written option | No, at fair value
- @n Ninety percent | No, 85%
- @e Economic life | No, 70%
- @s Specialized | **Yes**, no other use
[right]
answers
- @e The lease term is seven years... ;; 7 of 10 years is 70%, short of 75%
- @ok The machine is built... ;; One yes is enough
- @n The present value... ;; 85% of fair value, short of 90%
- @w Bear may buy the machine... ;; No special reason to use it
```

Take the tests in order. [o] Ownership. The title stays with Polar, so no. [w] Written option. There is one, but it's at fair value, so Bear has no special reason to use it. No. [n] Ninety percent. $170,000 out of $200,000 is 85%. That's close, but it's short. [e] Economic life. Seven years out of 10 is 70%. Close again, and short again. [s] And specialized. The machine is built to Bear's design, and Polar has no other use for it. [ok] That's a yes, and one yes is all it takes. Look at how the wrong answers were made. Two of them land just under the line, and the third is an option that sounds good until you check the price.

## Where to go next (outro)

So now you can tell a lease from a service, and a finance lease from an operating one. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll work out where that $84,247 comes from, and what goes into the right-of-use asset. [date] See you there.
