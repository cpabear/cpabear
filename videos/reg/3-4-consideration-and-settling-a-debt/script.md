---
number: 3.4
title: Consideration: // settling a debt for less
subtitle: What did you give up for that promise?
bear: coins
---

## Paid in full? (hook)

```screen
# It says paid in full, so is it over?
[left 46]
doc Cub Painting ;; To Koala Inc., May 1
- @o You owe us | $10,000
- @p We got your check | $7,000
- (hl@f) @f0 Balance | Paid in full
- @s Signed | Cub Painting
[right]
table One month later
- @w Cub wants | $3,000
- @q Can it collect? | @q2! Yes
```

Cub Painting painted an ice cream shop for Koala Inc., and it did a good job. [o] The bill is $10,000. But money's tight, so on the day it's due, Koala offers $7,000. [p] Cub takes the check, [f0] and writes back, [f] "Paid in full." [s] It even signs the letter. [w] A month later, Cub asks for the other $3,000. [q] Can it do that? It said that it was over. It's in writing, and it's signed. [q2] And still, Cub can collect. [title] In this video, you'll see why that promise didn't count, and what Koala could've done to make it stick.

## Something in both pans (trade)

```screen
# Consideration: each side gives something up
svg h=520
<path d="M840 96V430M720 430H960M410 96L1270 96" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><circle cx="840" cy="96" r="14" fill="var(--quiet)" />
<path d="M410 96L280 272M410 96L540 272" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M260 272Q410 334 560 272Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="cub" data-fx="fade"><icon name="paint-roller" x="410" y="180" size="84" /></g>
<g data-at="cub"><text x="410" y="368" text-anchor="middle" font-weight="500">Cub Painting</text><text x="410" y="416" text-anchor="middle" class="ax">Paints the shop</text></g>
<path d="M1270 96L1140 272M1270 96L1400 272" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M1120 272Q1270 334 1420 272Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="koa" data-fx="fade"><icon name="banknote" x="1270" y="180" size="84" /></g>
<g data-at="koa"><text x="1270" y="368" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="1270" y="416" text-anchor="middle" class="ax">Promises $10,000</text></g>
text @fair A court checks that ==@fair2 neither pan is empty==, not that they weigh the same
```

A contract is a trade. Each side gives something up to get what the other side has. That's all that consideration means. Let's put it on a scale. [cub] Cub gives up its time, and paints the shop. [koa] Koala gives up its money, or at least it promises to. There's something in both pans, so there's a contract. Now, this is a strange kind of scale. [fair] A court won't ask whether $10,000 was a good price. If you sold your boat for much less than it's worth, that's your business. [fair2] It only checks that neither pan is empty.

## An empty pan (empty)

```screen
# A promise for something already done
svg h=520
<path d="M840 96V430M720 430H960M410 50L1270 142" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><circle cx="840" cy="96" r="14" fill="var(--quiet)" />
<path d="M410 50L280 226M410 50L540 226" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M260 226Q410 288 560 226Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="cub"><text x="410" y="322" text-anchor="middle" font-weight="500">Cub Painting</text><text x="410" y="370" text-anchor="middle" class="ax">Nothing new: it was already done</text></g>
<path d="M1270 142L1140 318M1270 142L1400 318" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M1120 318Q1270 380 1420 318Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="koa" data-fx="fade"><icon name="gift" x="1270" y="226" size="84" /></g>
<g data-at="koa"><text x="1270" y="414" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="1270" y="462" text-anchor="middle" class="ax">Promises a $500 bonus</text></g>
--- @more
# A promise for something you already owe
table Halfway through the job | Koala | Cub
- @m1 First contract | Pays $10,000 | Paints the shop
- @m2 Cub wants more | Pays $12,000 | Paints the shop
note @m3 Cub can't collect the extra $2,000 ;; It already had to do the work
text @ucc For a ==@ucc2 sale of goods==, a change agreed in good faith needs nothing new
```

So when is a pan empty? There are two ways, and both are easy to miss. Here's the first. The shop is finished, and Koala is so happy with it that [koa] it promises Cub a $500 bonus. Can Cub hold it to that? [cub] What did Cub give up for the bonus? Nothing. The work was already done. That's called past consideration, and it isn't consideration at all. [more] The second one happens in the middle of the job. [m1] The deal is $10,000. [m2] Halfway through, Cub says that it won't finish for less than 12. Koala needs the shop open, so it says yes. [m3] But Cub already had to paint the shop. It gave up nothing for the extra $2,000. That's a preexisting duty, and it leaves the pan empty, too. [ucc] One warning. That's the common law, for things like services and land. [ucc2] When goods are sold, the two sides can agree to a new price in good faith, and nobody has to give anything new.

## Back to the $7,000 (debt)

```screen
# Paying part of a debt gives up nothing
svg h=520
<path d="M840 96V430M720 430H960M410 142L1270 50" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><circle cx="840" cy="96" r="14" fill="var(--quiet)" />
<path d="M410 142L280 318M410 142L540 318" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M260 318Q410 380 560 318Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="cub" data-fx="fade"><icon name="banknote" x="410" y="226" size="84" /></g>
<g data-at="cub"><text x="410" y="414" text-anchor="middle" font-weight="500">Cub Painting</text><text x="410" y="462" text-anchor="middle" class="ax">Gives up $3,000</text></g>
<path d="M1270 50L1140 226M1270 50L1400 226" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M1120 226Q1270 288 1420 226Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="koa"><text x="1270" y="322" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="1270" y="370" text-anchor="middle" class="ax">Nothing: it owed the $7,000 anyway</text></g>
--- @bar
# So Cub can take the $7,000, and still ask for the rest
stack @bar max=10000 Koala's bill: $10,000
- gray 7000 $7,000 ;; Paid on the due date
- @rest green 3000 $3,000 ;; Cub can still collect
table A debt is liquidated if it is | Koala's bill
- @q1 Due | On May 1
- @q2 Certain in amount | $10,000
- @q3 Not in dispute | Good work, and Koala says so
```

Now let's weigh that letter. [cub] Cub promised to forget about $3,000. That's a real thing to give up. [koa] And what did Koala give up? It paid $7,000. But it already owed that, and more. So its pan is empty, and Cub's promise doesn't bind it. [bar] Cub can keep the $7,000, [rest] and still collect the rest. This happens when a debt is liquidated. That's a funny word for it. [q1] It means that the debt is due, [q2] the amount is certain, [q3] and nobody's arguing about it. So when a question tells you that the debtor agrees that it owes the money, that isn't filler. It's telling you that the pan is empty.

## Put something in it (new)

```screen
# Any new thing will do
table Koala pays | What is new? | Can Cub collect the rest?
- @a $7,000 on April 1 | A month early | @a2 No
- @b A van worth $7,000 | Not cash | @b2 No
- (hl@c3) @c $7,000 on May 1 | Nothing | @c2 Yes
```

So what could Koala have done? It had to put something in its pan, and it doesn't take much. [a] Say that it had paid the $7,000 a month early. It didn't have to do that, so it's new, [a2] and now Cub's promise counts. The other $3,000 is gone. [b] Or say that Koala hands over an old van. The deal was for cash, so a van is something different, [b2] and that's enough, if Cub agrees to it. And nobody checks if the van is worth $10,000. [c] It's only when you pay the same kind of money, on the day it's due, [c2] that you've given nothing new, [c3] and the rest is still owed.

## If they're fighting about it (dispute)

```screen
[left 44]
image peeling-paint 4:3 ;; A koala in an apron pointing at peeling paint in an ice cream shop, and a bear in overalls looking away
[right]
# Koala says the job was bad
table
- @d1 Cub says | $10,000
- @d2 Koala says | $5,000
- @d3 They settle for | $7,000
--- @weigh
# In a real dispute, both sides give something up
svg h=520
<path d="M840 96V430M720 430H960M410 96L1270 96" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><circle cx="840" cy="96" r="14" fill="var(--quiet)" />
<path d="M410 96L280 272M410 96L540 272" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M260 272Q410 334 560 272Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="cub" data-fx="fade"><icon name="receipt" x="410" y="180" size="84" /></g>
<g data-at="cub"><text x="410" y="368" text-anchor="middle" font-weight="500">Cub Painting</text><text x="410" y="416" text-anchor="middle" class="ax">Its claim to the full $10,000</text></g>
<path d="M1270 96L1140 272M1270 96L1400 272" fill="none" stroke="var(--line)" stroke-width="4" /><path d="M1120 272Q1270 334 1420 272Z" fill="var(--track)" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" />
<g data-at="koa" data-fx="fade"><icon name="message-square-exclamation-point" x="1270" y="180" size="84" /></g>
<g data-at="koa"><text x="1270" y="368" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="1270" y="416" text-anchor="middle" class="ax">Its claim that it owes less</text></g>
text @over Once Koala pays the $7,000, ==@over2 the whole debt is gone==
```

Let's change one more fact. This time, the paint is peeling, and Koala won't pay the full price for it. [d1] Cub says that it's owed $10,000. [d2] Koala honestly thinks that the job is worth 5. [d3] They meet in between, at $7,000, and Koala pays it. Can Cub come back for the other $3,000? [weigh] Look at the pans. [cub] Cub gives up its claim to the whole $10,000. [koa] But now, Koala gives up something, too. It could have gone on fighting to pay less. [over] So the settlement is a contract, and once Koala pays, [over2] that's the end of it. A debt like this is called unliquidated. The dispute has to be honest, though, and in good faith. You can't just make up a complaint to get a discount.

## A promise with nothing back (estoppel)

```screen
# Sometimes a bare promise counts anyway
svg h=300
<trail y="110" stops="e1 200, e2 840, e3 1480" />
<g data-at="e1"><icon name="megaphone" x="200" y="20" size="52" /><text x="200" y="180" text-anchor="middle" font-weight="500">A promise</text><text x="200" y="228" text-anchor="middle">$3,000 for a new roof</text></g>
<g data-at="e2"><icon name="hammer" x="840" y="20" size="52" /><text x="840" y="180" text-anchor="middle" font-weight="500">Somebody relies on it</text><text x="840" y="228" text-anchor="middle">The club orders the roof</text></g>
<g data-at="e3"><icon name="ban" x="1480" y="20" size="52" /><text x="1480" y="180" text-anchor="middle" font-weight="500">The promise is broken</text><text x="1480" y="228" text-anchor="middle">The club is stuck</text></g>
note @p Promissory estoppel ;; A court can enforce it, if there is no other fair way out
```

There's one way around all of this. [e1] Koala tells a little club in town that it'll give them $3,000 for a new roof. That's a gift. The club gives nothing back, so there's no consideration. [e2] But Koala should expect the club to count on that money, and it does. It orders the roof. [e3] Then Koala changes its mind, and the club is stuck with the bill. [p] A court can still make Koala keep its word, if that's the only way to avoid an injustice. It's called promissory estoppel. You need all of that, though: a promise that you'd expect somebody to rely on, somebody who really did, and got hurt by it, and no other fair way out.

## Two questions (recap)

```screen
# Can the creditor still collect the rest?
flow
- @f1 Was there an honest dispute? | Yes > @f1b No: they settled it
- @f2 Did the debtor give something new? | Yes > @f2b No: the promise counts
- @f3 (end) Yes: part of a debt is not consideration
```

So when somebody agrees to take less, ask two questions. [f1] Was there an honest dispute about the debt? [f1b] If there was, the settlement ends it. [f2] If not, did the debtor give something new, like an early payment, or something other than cash? [f2b] Then the promise counts. [f3] And if both answers are no, the creditor can come back for the rest.

## Your turn (question)

Now one from the book. Bear owes Polar $12,000, and you get four different ways that Polar agrees to take less. In three of them, the debt is gone. Find the one where Bear's pan is empty. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of them gives nothing new
[left 40]
table What Bear gives up
- @t1 A fight over the work
- @t2 Money, a month early
- @t3 A truck
- (hl@ok) @t4 Nothing
[right]
answers
- @x1 Bear honestly disputes... ;; Both sides give something up
- @x2 At Polar's request, Bear pays $11,000... ;; It didn't have to pay early
- @x3 Bear gives Polar a used pickup truck... ;; Not what it owed
- @ok Bear, which agrees it owes $12,000...
```

Look for what Bear gives up in each one. [t1] In the first, Bear honestly thinks that the repairs were bad, and it gives up that fight. [x1] So they've settled it. [t2] In the second, Bear pays a month early. [x2] It didn't have to, so that's new, and the last $1,000 is gone. [t3] In the third, it hands over a truck. [x3] It owed cash, so a truck is something different, and it doesn't matter that the truck is worth less. [t4] And in the last one, Bear agrees that it owes the $12,000, and it pays $9,000, in cash, on the day that it's due. It gives up nothing. [ok] So Polar can still collect the other $3,000.

## Where to go next (outro)

So the next time somebody writes "paid in full," check the other pan. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll take one contract, change one fact at a time, and see if it's void, or voidable, or good, but no use in court. [date] See you there.
