---
number: 5.4
title: Partners: authority, liability, // and winding up
subtitle: What a handshake can cost you
bear: high-five
---

## A handshake (hook)

```screen
[left 46]
image coffee-roastery 4:3 ;; Three bears shaking hands in front of a big coffee roasting machine, with sacks of coffee beans around them
[right]
# Eli ordered $12,000 of beans
list plain
- @a Dana didn't know
- @b Fay didn't know
- @c The shop can't pay
text @w Can the seller ==@fay come after Fay==?
```

Dana, Eli, and Fay want to sell coffee. They buy a roasting machine, they shake hands on it, and they open. One day, Eli orders $12,000 of coffee beans. [a] He doesn't ask Dana, [b] and he doesn't ask Fay. [c] Then business gets bad, and the shop can't pay for them. [w] So the seller looks up Fay, who never saw the order. [fay] Can it take the money out of her own savings? [title] It can. By the end of this video, you'll know why, and you'll know who gets paid, and in what order, when the three of them close the shop.

## They already have a partnership (defaults)

```screen
# They already have a partnership
table What the three friends did
- @d1 Signed an agreement | No
- @d2 Filed papers with the state | No
- (hl@d4) @d3 Run a business together, for profit | Yes
--- @s1
# With no agreement, the law splits it evenly
stack @s1 max=100 What they put in: $100,000
- @s1 gray 60 $60,000 ;; Dana
- @s1 gray 30 $30,000 ;; Eli
- @s1 gray 10 $10,000 ;; Fay
stack @s2 max=100 How they share a profit of $90,000
- @s2 green 33.4 $30,000 ;; Dana
- @s2 green 33.3 $30,000 ;; Eli
- @s2 green 33.3 $30,000 ;; Fay
text @l Losses are shared ==@same the same way== as profits
```

[d1] They never signed anything, [d2] and they never filed anything. It doesn't matter. [d3] If two or more people run a business together, as owners, to make a profit, [d4] they've got a general partnership. So what are the rules? Whatever the partners agree on. And if they haven't agreed, the state's partnership law fills in the blanks. [s1] Dana put in $60,000, Eli put in 30, and Fay put in just 10. Then they make $90,000. Who gets what? [s2] $30,000 each. The law doesn't look at what they put in. And if Fay's the one who's there every day? She still doesn't get a salary, unless they agreed on one. [l] Now, what about a loss? Losses follow [same] profits. So if the partners had agreed to split profits 50, 30, and 20, and never said a word about losses, the losses would go 50, 30, and 20, too.

## Can one partner sign for everybody? (authority)

```screen
# When does Eli's signature bind the shop?
flow
- @q1 Is it the shop's ordinary business? | No > @n1 Bound only if all agree
- @q2 Did the seller know about the limit? | Yes > @n2 The shop is not bound
- @bnd (end) The shop is bound
--- @owe
# Change one fact at a time
table What Eli signs | Is the shop bound?
- @c0 Beans, and the seller knows nothing | Yes, and Eli owes it for the loss
- @c1 Beans, and the seller has read the agreement | @c1a No
- @c2 A contract to sell the building | @c2a Only if all the partners agree
```

Back to Eli and his beans. Every partner is an agent of the partnership, so one of them can sign for all three. But say they'd agreed on a limit. Nobody orders more than $5,000 without asking the others. Eli's order was $12,000. Is the shop stuck with it? Ask two questions. [q1] Is this the ordinary business of a coffee shop? [n1] If it isn't, he needs the others. But buying beans? Of course it is. [q2] And did the seller know about the limit? [n2] If it did, the shop isn't bound. But it had no idea. [bnd] So the shop is bound. A limit only protects you from people who know about it. [owe] Eli isn't off the hook, though. [c0] He broke the limit, so he owes the shop for whatever it loses. Now change a fact. [c1] Say the partners wrote the limit down, and the seller had read it. [c1a] Then it knew, and the shop doesn't have to take the beans. [c2] Or say that Eli signs a contract to sell the building. That isn't the ordinary business of a coffee shop, [c2a] so it takes the consent of all the partners, no matter what the buyer knew.

## Who has to pay (liability)

```screen
# The shop pays first, and then the partners
stack @s max=30000 The shop owes $30,000
- @s1 gray 12000 $12,000 ;; All that the shop has left
- @s2 green 18000 $18,000 ;; From Dana, Eli, or Fay
table @each The creditors can ask | For as much as
- @d Dana | $18,000
- @e Eli | $18,000
- @f Fay | $18,000
```

So the shop owes for the beans, and by now it owes other people, too. [s] It comes to $30,000. Who pays? [s1] The shop goes first. Creditors generally have to use up what the partnership owns, and here, that's $12,000. [s2] That leaves $18,000, and now they can go after the partners' own money. How much from each of them? You might say $6,000. [each] But the partners are jointly and severally liable. [d] That means they can ask Dana for the whole $18,000. [e] Or Eli. [f] Or Fay, who put in the least, and never saw the order. They share the loss among themselves, but that's for the three of them to sort out. The creditors don't have to wait.

## Coming and going (change)

```screen
# Were you a partner when the debt was made?
timeline 0..12 pad=20
- @b1 3 March ;; The shop borrows $20,000
- @g 6 ^ June ;; Fay leaves, and Gus joins
- @b2 9 September ;; The shop orders new cups
table Can the creditor collect? | The March loan | The September order
- @f Fay | @f1 Yes | @f2 Usually not
- @u Gus | @u1 Only what he put in | @u2 Yes
```

What if somebody leaves? [b1] In March, the shop borrows $20,000. [g] In June, Fay leaves, and Gus takes her place. [b2] And in September, the shop orders new cups. For each debt, ask who was a partner on that day. [f] Fay was there in March, [f1] so she's still liable for that loan. The others can promise to pay it for her, but the bank never agreed to let her go. [f2] She usually isn't liable for the cups. There's one catch, though. For up to two years, she can be, if the seller thought she was still a partner, and nobody had told it. [u] Now Gus. [u2] He's a partner in September, so the cups are his problem. And the old loan? He isn't personally liable for it. [u1] But the money that he put in belongs to the shop now, so the bank can reach that.

## Closing the shop (close)

```screen
# They sell everything. How much does Dana get?
[left 62]
table tight
- @f1 Assets, on the books | $180,000
- @f2 Sold for | $150,000
- @f3 Owed to outsiders | $40,000
- @f4 Dana's loan to the shop | $10,000
- @f5 Dana's capital | $70,000
- @f5 Eli's capital | $40,000
- @f5 Fay's capital | $20,000
[right]
countdown
--- @done
# First, share the loss on the sale
table Capital accounts | Dana | Eli | Fay
- @c1 Before the sale | $70,000 | $40,000 | $20,000
- @c2 Loss of $30,000, a third each | (10,000) | (10,000) | (10,000)
- (total) @c3 After the sale | $60,000 | $30,000 | $10,000
--- @cash
# Then pay the creditors, and then the partners
table | Paid | Cash left
- @p0 From the sale | | $150,000
- @p1 Outside creditors | $40,000 | 110,000
- @p2 Dana's loan | 10,000 | 100,000
- @p3 Dana's capital | 60,000 | 40,000
- @p4 Eli's capital | 30,000 | 10,000
- @p5 Fay's capital | 10,000 | **$0**
```

Go back to the three friends, who never brought in Gus. They all agree to stop. That's called dissolution, and now they have to wind up. They sell everything, and hand out the money. [f1] On the books, everything the shop owns is worth $180,000. [f2] It sells for 150. [f3] The shop owes $40,000 to outsiders, [f4] and $10,000 to Dana, who lent it some money. [f5] And here are the capital accounts. How much does Dana walk away with? [stop] Stop the video here, and work it out. [pause 8] [done] Before anybody gets paid, share the loss. [c1] Start with the three accounts. [c2] The shop lost $30,000 on the sale, and they split losses evenly, so each of them takes 10. [c3] That leaves 60, 30, and 10. [cash] Now hand out the cash. [p0] There's $150,000. [p1] The creditors go first. [p2] And Dana's loan is a debt, too, so she's a creditor for that $10,000. [p3] Then the partners get their capital. That's $60,000 for Dana, [p4] 30 for Eli, [p5] and 10 for Fay, and it comes out to exactly zero. So Dana gets $70,000 in all. If you got 80, you forgot her share of the loss.

## When the money runs short (short)

```screen
# What if it all sells for $105,000?
table Capital accounts | Dana | Eli | Fay
- @a1 Before the sale | $70,000 | $40,000 | $20,000
- @a2 Loss of $75,000, a third each | (25,000) | (25,000) | (25,000)
- (total) @a3 After the sale | $45,000 | $15,000 | @neg ($5,000)
- @a4 Fay pays in | | | 5,000
- (total) @a5 Final | $45,000 | $15,000 | $0
```

Now change one number. Say that it all sells for only $105,000. [a1] The accounts start in the same place. [a2] But now the loss is $75,000, so it's 25 each. [a3] Dana's down to 45, and Eli has 15. [neg] Fay had 20, so she's below zero, by $5,000. Does she just walk away? No. A partner who ends up with a deficit has to pay it in. [a4] So Fay writes a check for $5,000, [a5] and that's what lets the other two get all of theirs. She put in the least, but the loss was split evenly, so she's the one who ran out.

## Before you answer (recap)

```screen
# Four questions about any partnership
recap
- @r1 How are losses shared? | Like profits, and evenly by default
- @r2 Is the partnership bound? | Ordinary business, and no notice
- @r3 Who owes a creditor? | The partnership, then any partner
- @r4 Who gets paid at the end? | Creditors, and then the partners
```

So with a partnership, there are four things to ask. [r1] How do they share a loss? The same way they share profits, and evenly, unless they agreed on something else. [r2] Is the partnership bound? It is, if it's ordinary business, and the other side didn't know about a limit. [r3] Who owes the creditors? The partnership first, and then any partner, for all of it. [r4] And at the end, creditors get paid before partners.

## Your turn (question)

Here's one from the book. It's Grizzly Partners, with a loss to share. The agreement tells you about profits, but it doesn't say anything about losses. Find Ben's part. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Losses follow the profits
[left 50]
table Partner | Profits | Loss
- @a1 Ava | 30% | $27,000
- (hl@ok) @a2 Ben | 50% | $45,000
- @a3 Cal | 20% | $18,000
- (total) @a4 Total | 100% | $90,000
[right]
answers
- @x1 $27,000 ;; Uses the capital they put in
- @x2 $30,000 ;; Ignores their agreement
- @ok $45,000
- @x3 $90,000 ;; What a creditor could ask for
```

The agreement is silent about losses, so they go the same way as profits. [a2] Ben gets 50% of the profits, so he takes 50% of the loss. [ok] That's $45,000. [a1] Ava takes 27, [a3] and Cal takes 18, [a4] and that's the whole 90. [x1] If you had $27,000 for Ben, you used the capital, and capital doesn't matter here. [x2] $30,000 is an even split. That's only for partners who haven't agreed on anything, and these three agreed on profits. [x3] And $90,000 mixes up two ideas. A creditor could ask Ben for a whole debt, but among the partners, he only bears his share.

## Where to go next (outro)

So before you shake hands with anybody, remember that you may be signing for all of their mistakes. [links] The full chapter is free on cpabear.com, along with practice questions on authority, and on closing a partnership. [next] In the next video, the same business fails four times, and each time the owners picked a different kind of company. [date] See you there.
