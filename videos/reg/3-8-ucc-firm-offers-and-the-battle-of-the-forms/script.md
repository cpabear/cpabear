---
number: 3.8
title: Goods change the rules: // firm offers and // the battle of the forms
subtitle: Two forms that don't match, and a contract anyway
bear: dancing
links: Sales Article of the UCC: the chapter, its practice questions, and a simulation
---

## Two forms that don't match (hook)

```screen
# Do they have a deal?
[left 49]
doc Kodiak Inc. ;; Offer
- @a1 Lamps | 200
- @a2 Price | $40 each
[right]
doc Panda Industries ;; Purchase order
- @b1 Lamps | 200
- @b2 Price | $40 each
- (hl@b5) @b3 Delivery | Before 8 a.m.
- (hl@b5) @b4 Any dispute | Arbitration
```

Kodiak makes lamps, and Panda has a chain of furniture shops. [a1] Kodiak offers to sell it 200 lamps, [a2] for $40 each. [b1] Panda sends back its own form. It has the same lamps, [b2] and the same price. [b3] But the form says that they have to come before 8 in the morning, [b4] and that any dispute goes to arbitration. Kodiak never said that. [b5] In video 3.3, a yes that changed something was a no. So is there a contract here? [title] Yes, there is, because these are goods. In this video, you'll learn how goods change the rules, and what happens to those two extra lines.

## Is it goods? (goods)

```screen
# Article 2 is only for goods
table What Panda buys | Which law?
- @g1 200 lamps | @g1a Article 2
- @g2 A new shop, or shares of stock | @g2a! Not Article 2
- @g3 A crew to rewire its shops | @g3a! Common law
- @g4 Lamps, and an hour to hang them | @g4a! Article 2
note @m A merchant deals in that kind of goods ;; @m2 Kodiak and Panda both do, for lamps
```

The rules come from Article 2 of the Uniform Commercial Code, or the {UCC|U C C}. It covers goods, and goods are things that you can touch, and move. So start there. [g1] The lamps are goods. [g1a] What about these? [g2] A building doesn't move, and you can't touch a share of stock. [g2a] So they're out. [g3] A crew that rewires the shops is a service, [g3a] and that's common law. [g4] And what if it's both? Panda buys lamps, and Kodiak sends somebody for an hour to hang them. [g4a] Then you ask what the deal's mostly for. It's mostly for lamps, so Article 2 covers it. [m] The other word to know is merchant. A merchant deals in that kind of goods, or claims to have a special skill with them. [m2] For lamps, Kodiak and Panda are both merchants. If Panda sells its old truck, it isn't one, because it doesn't deal in trucks.

## We'll hold the price (firm)

```screen
# This offer can't be taken back
[left 46]
doc Kodiak Inc. ;; March 1
- Lamps | $40 each
- (hl@r3) Open until | September 1
- (hl@r2) Signed | Kodiak
[right]
table It's a firm offer if
- @r1 A merchant makes it
- @r2 It's in a signed writing
- @r3 It says it will stay open
--- @how
# But for how long?
timeline 0..10 pad=90
- 1 w=360 March 1 ;; The letter
- @t2! 5 w=360 June 1 ;; 3 months, the limit
- @t3 9 w=360 September 1 ;; What the letter said
- @s1! span green 1..5 Kodiak can't take it back
- @s2! span gray 5..9 It can, until Panda accepts
note @nt What if the letter doesn't say how long? ;; @nt2 Then it's a reasonable time, up to 3 months
```

Now let's go back a step. On March 1, Kodiak sent Panda a signed letter. It offered the lamps for $40, and it promised to keep that offer open for 6 months. Panda didn't pay for that promise. Under common law, you know what happens. Kodiak could take it back tomorrow. But this is goods. [r1] If a merchant makes the offer, [r2] in a signed writing, [r3] and it says that the offer will stay open, it's called a firm offer. The merchant can't take it back, even if nobody paid for it. [how] So how long is Panda safe? [t3] The letter says until September. [pause 1] [t2] But the law only goes up to 3 months, [s1] so that's June 1. [s2] After that, the offer doesn't just vanish. It's still there, but Kodiak can take it back any time before Panda accepts. [nt] And if the letter doesn't say how long, [nt2] it's a reasonable time, and still no more than 3 months.

## Which terms get in? (forms)

```screen
# There's a contract, so what's in it?
[left 46]
doc Panda Industries ;; Purchase order
- Lamps | 200
- Price | $40 each
- (hl@n1) Delivery | Before 8 a.m.
- (hl@n2) Any dispute | Arbitration
[right]
table New term | In the contract?
- @d1 Before 8 a.m. | @d1a! Yes
- @d2 Arbitration | @d2a! Probably not
--- @out
# Between merchants, a new term gets in, unless...
[left 46]
image two-forms 4:3 ;; Two bears at one desk, each with a magnifying glass, comparing two very long paper forms that run onto the floor
[right]
table
- @o1 The offer said | "Only these terms"
- @o2 The change is | A big one
- @o3 Kodiak | Objects in time
```

On May 1, Panda sends its form. Kodiak's lawyer looks at it, and says, "This doesn't match." It doesn't matter. For goods, if you clearly say yes, and you say it in time, that's an acceptance, even if you add something. The only exception is if you say, "We accept, but only if you agree to our terms." So there's a contract, for 200 lamps at $40. Now, what about [n1] the two [n2] extra lines? Between merchants, new terms go in automatically, unless there's a reason to keep them out. [d1] Take the delivery time. [d1a] That's a detail, so it's in, unless Kodiak speaks up. [d2] Arbitration is different. Kodiak would be giving up its day in court. [d2a] That's more likely to be a material change, so it stays out, unless Kodiak agrees to it. [out] So there are three things that keep a new term out. [o1] The offer said that these are the only terms. [o2] The new term is a big change. [o3] Or the other side objects, within a reasonable time.

## If somebody isn't a merchant (home)

```screen
# At home, a new term is only a request
svg h=300
<trail y="110" stops="h1 200, h2 840, h3 1480" />
<g data-at="h1"><icon name="store" x="200" y="20" size="52" /><text x="200" y="180" text-anchor="middle" font-weight="500">Panda</text><text x="200" y="228" text-anchor="middle">"One lamp, $90"</text></g>
<g data-at="h2"><icon name="house" x="840" y="20" size="52" /><text x="840" y="180" text-anchor="middle" font-weight="500">Ben, for his desk</text><text x="840" y="228" text-anchor="middle">"Yes, and add 3 bulbs"</text></g>
<g data-at="h3"><icon name="message-circle-question-mark" x="1480" y="20" size="52" /><text x="1480" y="180" text-anchor="middle" font-weight="500">Panda</text><text x="1480" y="228" text-anchor="middle">Says nothing</text></g>
note @k There is a contract for the lamp ;; @k2 The bulbs are only a proposal, so silence means no
```

All of that is between merchants. What if one of them isn't? [h1] Panda offers to sell Ben a lamp for $90. [h2] Ben writes back, "Yes, and add 3 bulbs." He wants it for his desk at home, so he's not a merchant. [h3] Panda doesn't say anything. What did he buy? [pause 1.5] [k] He bought a lamp. There's still a contract. But the bulbs are only a proposal, [k2] and they get in only if Panda agrees to them. It takes two merchants for a new term to get in by itself. One isn't enough.

## It was only a phone call (phone)

```screen
# Panda didn't sign, but it didn't object
timeline 0..10 pad=90
- @p1 0 w=300 June 10 ;; Phone order
- @p2 1.8 w=260 June 13 ;; Letter arrives
- @p3 7.8 w=340 June 23 ;; The 10 days are up
- @p4 span gray 1.8..7.8 Time to object
- @p5 span green 7.8..10 Panda is bound
--- @swap
# SWAP: goods for $500 or more, and no signature
table
- @w1 Specially made | Too odd to sell to anybody else
- @w2 Written confirmation | Between merchants, 10 days to object
- @w3 Admitted | In court
- @w4 Performed | Accepted, or paid for
```

One more change. The lamps sell well, [p1] so on June 10, Panda calls Kodiak, and orders 100 more, for $4,000. For goods, anything that's $500 or more needs a writing, with the quantity in it, signed by the one that you're suing. And there's no writing. [p2] The next day, Kodiak sends a signed letter that says, "This confirms 100 lamps," and it gets there on June 13. Panda puts it in a drawer. In July, Panda says, "We don't owe you anything. We never signed." Is that right? [pause 1] No. Between merchants, if you get a confirmation like that, [p4] you have 10 days to object in writing. [p3] Panda didn't, [p5] so it's stuck with the order. [swap] That's one of four ways to do without a signature, and the first letters spell swap. [w1] S is for specially made goods, once the seller's really started on them. [w2] W is for that written confirmation. [w3] A is for admitting it in court. [w4] And P is for performance, but only for the goods that were accepted, or paid for.

## Side by side (recap)

```screen
# Services and land, or goods?
table | Common law | Goods
- @c1 A yes that adds a term | Counteroffer | A contract
- @c2 "We'll hold it open" | Has to be paid for | Signed, up to 3 months
- @c3 A change to the deal | Something new | Good faith
text @c4 New terms get in by themselves only ==@c5 between two merchants==
```

So the first question is always the same. Is it goods? [c1] Then a yes that adds something is still a contract. [c2] A merchant's signed promise to hold an offer open is good for up to 3 months, and nobody has to pay for it. [c3] And the two sides can change the deal later, in good faith, without anybody giving anything new. [c4] And before you let a new term in, [c5] count the merchants. You need two.

## Your turn (question)

Here's one from the book. Ann is buying a refrigerator, and when she says yes, she adds something. Ask who's a merchant here, and who isn't. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One merchant isn't enough
answers
- @x1 No contract was formed... ;; That is the mirror image rule
- @x2 A contract was formed, and it includes free installation unless... ;; Only between two merchants
- @x3 A contract was formed, and it includes free installation because... ;; Ann isn't a merchant
- @ok A contract was formed, and free installation is part of it only if...
```

A refrigerator is goods, so you use Article 2. Ann clearly said yes, so there's a contract. [x1] If you said that there isn't one, you used the mirror image rule, and that's for services and land. Now, who's a merchant? Polar sells appliances, so it is one. Ann wants it for her home, so she isn't. That means free installation is only a proposal. [ok] It's in the contract only if Polar agrees, and Polar never said a word. [x2] A new term gets in by silence only between two merchants, [x3] and one merchant isn't enough.

## Where to go next (outro)

So ask if it's goods, and then count the merchants. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, the contract's fine, and everything's on its way. Then the truck catches fire. [date] See you there.
