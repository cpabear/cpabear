---
number: 4.2
title: Attachment // and perfection
subtitle: Two papers, and the one that the bank forgot
bear: camera
---

## The bank gets back a fifth (hook)

```screen
[left 46]
image print-shop 4:3 ;; Two movers carry a printing press out of an empty print shop, while a banker, a bear, stares at the signed paper in his paw
[right]
# Why does the bank get only $10,000?
table
- @lent The bank lent Koala | $50,000
- @sold The press sold for | $50,000
- (total) (hl@got+0.4) @got The bank gets | $10,000
```

[lent] A bank lends $50,000 to Koala Inc., a print shop. Koala signs an agreement that says, if we don't pay you, you can have our printing press. Two years later, Koala goes bankrupt. [sold] The press is sold, for exactly $50,000. So the bank takes out its signed agreement, and asks for its money. [got] And it gets $10,000. The other $40,000 goes to people who never had any deal about the press at all. The agreement was fine. The loan was real. What did the bank forget? [title] In this video, you'll see how a lender gets a claim on somebody's property, and the one more step that makes the claim worth something.

## Two papers (papers)

```screen
# One paper is private, and one is public
[left 50]
doc Security agreement ;; Between Koala and the bank
- @a Loan | $50,000
- @a2 Collateral | Printing press
- @a3 Signed | Koala Inc.
text @a4 Good against Koala
[right]
doc Financing statement ;; Filed with the state
- @b Debtor | Koala Inc.
- @b+0.4 Secured party | The bank
- @b+0.8 Collateral | Printing press
text @b4 Good against ==@b4+0.4 everybody else==
```

There are two papers in this story. [a] The first is the security agreement. It's between Koala and the bank. [a2] The press is called the collateral, and the bank's claim on it is called a security interest. [a3] Koala signs. [a4] And that takes care of Koala. [b] The second is the financing statement, or {UCC-1|U C C one}. It's a short form that gets filed with the state, so that anybody can look it up. [b4] It takes care of everybody else. Each one has its own word on the exam. With the first, the interest attaches. With the second, it's perfected. The bank did the first one, and it never got to the second.

## Three things, in any order (attach)

```screen
# The claim attaches when the last of the three is done
svg h=560
<g data-at="start+0.3" data-fx="fade"><icon name="landmark" x="110" y="10" size="120" /><icon name="printer" x="1570" y="10" size="120" /><text x="110" y="182" text-anchor="middle">The bank</text><text x="1570" y="182" text-anchor="middle">The press</text></g>
<arrow x="250" y="22" width="1190" class="green" data-at="claim" text="The bank's security interest" />
<trail y="414" stops="c1 330, c2 840, c3 1350" />
<g data-at="c1"><icon name="banknote" x="330" y="316" size="56" /><text x="330" y="484" text-anchor="middle" font-weight="500">Value</text><text x="330" y="534" text-anchor="middle" class="ax">The bank lends</text></g>
<g data-at="c2"><icon name="key-round" x="840" y="316" size="56" /><text x="840" y="484" text-anchor="middle" font-weight="500">Rights</text><text x="840" y="534" text-anchor="middle" class="ax">Koala owns it</text></g>
<g data-at="c3"><icon name="file-pen-line" x="1350" y="316" size="56" /><text x="1350" y="484" text-anchor="middle" font-weight="500">Agreement</text><text x="1350" y="534" text-anchor="middle" class="ax">Koala signs</text></g>
```

Let's take attachment first. Three things have to be true. [c1] The bank gives value. It makes the loan, or it makes a binding promise to make it. [c2] Koala has rights in the press. You can't give somebody a claim on a thing that isn't yours. [c3] And Koala signs a security agreement that describes the press. An electronic signature is fine. [claim] When all three are done, and not a minute before, the bank's claim attaches, and it can enforce it against Koala. They can happen in any order. So when a question gives you three dates, take the last one.

## If nobody signs (possession)

```screen
# Holding the collateral can take the place of signing
flow
- @f1 Did the debtor sign an agreement? | Yes > @f1b The third step is done
- @f2 Is the lender holding the collateral? | Yes > @f2b The third step is done, too
- @f3 (end) No security interest
```

What if nothing gets signed? [f1] Say that Ben borrows some money, and all he does is hand over a painting. No paper. [f2] The lender has the painting on its own wall. [f2b] That's enough. Possession takes the place of a signature, and so does control, for things that you can't hold. [f3] But if there's no signature, and the lender isn't holding anything, there's no security interest at all. Just a loan.

## What the claim can reach (reach)

```screen
# The claim can move to something new
svg h=420
<trail y="236" stops="p1 250, p2 840, p3 1430" />
<g data-at="p1"><icon name="package" x="250" y="132" size="60" /><text x="250" y="308" text-anchor="middle" font-weight="500">Paper in stock</text><text x="250" y="358" text-anchor="middle" class="ax">Named in the agreement</text></g>
<g data-at="p2"><icon name="banknote" x="840" y="132" size="60" /><text x="840" y="308" text-anchor="middle" font-weight="500">A customer's check</text><text x="840" y="358" text-anchor="middle" class="ax">Automatic</text></g>
<g data-at="p3"><icon name="truck" x="1430" y="132" size="60" /><text x="1430" y="308" text-anchor="middle" font-weight="500">New paper</text><text x="1430" y="358" text-anchor="middle" class="ax">Only with a clause</text></g>
```

A press just sits there. But what if the collateral is something that Koala sells, [p1] like paper? [p2] When a customer buys it, the claim moves to the check. Those are called proceeds, and it happens automatically, even if the agreement doesn't mention them. [p3] Then Koala buys more paper. The claim reaches that only if the agreement has an after-acquired property clause, which covers what Koala gets later. Lenders love those. There's one limit, and it's for consumer goods. The clause reaches only what the debtor gets within 10 days after the lender gives value.

## From Koala to the world (perfect)

```screen
# Perfection starts on the day the bank files
timeline 0..30 pad=60
- @t1 3 March 3 ;; Loan
- @t2 10 March 10 ;; Koala signs
- @t3 20 March 20 ;; The bank files
- @s1 span gray 10..20 Only against Koala
- @s2 span green 20..30 Against others, too
table If the bank files on | It is perfected on
- @w1 March 20 | @w1b! March 20
- @w2 March 1, before the loan | @w2b! March 10
```

Now perfection. That's what makes the claim good against other people, like another lender, or the trustee in a bankruptcy. Here are the dates. [t1] The bank lends on March 3. [t2] Koala signs on March 10, and the interest attaches. [s1] From then on, it's good against Koala, and nobody else. [t3] Now suppose that the bank had filed, say, on March 20. [s2] From that day, it's good against others, too. [w1] So it's perfected [w1b] on March 20. [w2] What if the bank had filed early, on March 1, before anybody signed anything? It's allowed to do that. But there's nothing to perfect until the interest attaches. [w2b] So it's perfected on March 10, the moment it attaches.

## What the form was worth (pot)

```screen
# One missing form cost the bank $40,000
stack @f max=50000 If the bank had filed
- @f1 green 50000 $50,000 ;; The bank
stack @n max=50000 The bank did not file
- @n1 green 10000 $10,000 ;; The bank
- @n2 gray 40000 $40,000 ;; Everybody else
small @n3 Owed to the bank: $50,000. Owed to everybody else: $200,000.
```

So let's go back to the $50,000 from the press. To keep it simple, leave out the costs of the case. [f] If the bank had filed, it'd be first, [f1] and the whole $50,000 would be its. [n] But it never filed. The trustee can set aside a claim that isn't perfected. The debt is still there, so the bank gets in line with everybody else that Koala owes. [n3] They're owed $200,000, and the bank is owed $50,000. The bank is one fifth of the line, so it gets one fifth of the money. [n1] $10,000. [n2] One form cost it $40,000.

## Filing isn't always the way (methods)

```screen
# The collateral decides how you perfect
table The collateral | How to perfect
- @m1 Equipment, inventory, receivables | @m1b! File
- @m2 Cash | @m2b! Possession only
- @m3 A bank account | @m3b! Control only
- @m4 A car for personal use | @m4b! Note it on the title
- @m5 Bitcoin | @m5b! File, or control
```

Filing works for most things, but not for all of them. [m1] For equipment, inventory, and accounts receivable, [m1b] you file. [m2] For cash, [m2b] you have to hold it. [m3] For a bank account, [m3b] you need control of it. If somebody files a form on cash, or on a bank account, it does nothing. [m4] Cars have a certificate of title, [m4b] so the claim goes on the title. [m5] And for Bitcoin, in the states with the newest rules, [m5b] you can file, or you can get control. Control wins over a lender who only filed.

## One sofa, three answers (sofa)

```screen
# The same sofa can be three kinds of collateral
cards
- @c1 :store: Inventory ;; For sale in the store
- @c2 :house: Consumer goods ;; In a family's living room
- @c3 :briefcase: Equipment ;; In a law firm's lobby
note @p A PMSI in ==@auto consumer goods== is perfected with no filing ;; Purchase money security interest: the credit paid for the goods
```

And here's the one that needs no filing at all. It depends on what kind of goods they are, and that depends on who has them, and why. Take a sofa. [c1] In the store, it's for sale, so it's inventory. [c2] In a family's living room, it's consumer goods. [c3] In a law firm's lobby, it's equipment. It's the same sofa. [p] Now say that the store sells it on credit, and keeps a claim on it. That's a purchase money security interest, because the store's credit is what paid for the sofa. [auto] If the buyer is the family, the store is perfected as soon as the interest attaches. It doesn't have to file. If the buyer is the law firm, it does. And remember the car. Even for a family, that goes on the title.

## Try one (try)

```screen
# When does it attach, and when is it perfected?
[left 60]
table tight Kodiak's milling machine | Date
- @d1 Kodiak signs the agreement | May 2
- @d2 The lender files | May 5
- @d3 It approves the loan, and pays | May 9
[right]
countdown Find two dates
--- @ans
# Nothing attaches before the money
timeline 0..12 pad=60
- @e1 2 May 2 ;; Signed
- @e2 5 May 5 ;; Filed
- @e3 9 May 9 ;; Loan
- @e4 span green 9..12 Attached, perfected
text @e5 Both happen on **May 9**
```

Here's one to try. Kodiak already owns a milling machine, and it wants a loan. [d1] It signs a security agreement on May 2. [d2] The lender files on May 5. [d3] It doesn't promise anything until May 9, when it approves the loan and pays the money. When does the interest attach, and when is it perfected? [stop] Stop the video here, and work it out. [pause 8] [ans] Kodiak owned the machine all along. [e1] The agreement came on May 2. [e2] The filing came on May 5, and it had nothing to perfect yet. [e3] The lender gave value on May 9, and that's the last of the three. [e4] So the interest attached on May 9, [e5] and it was perfected on the same day.

## All of it on one screen (recap)

```screen
# First attach, then perfect
recap
- @r1 It attaches | @r1b Value, rights, and agreement
- @r2 Good against | @r2b The debtor
- @r3 It is perfected | @r3b Filing, possession, or control
- @r4 Good against | @r4b Other creditors, and a trustee
- @r5 With no filing | @r5b A PMSI in consumer goods, not cars
```

So here's the whole thing. [r1] First it attaches, [r1b] with value, rights, and an agreement. [r2] That makes it good against [r2b] the debtor. [r3] Then it's perfected, [r3b] by filing, by possession, or by control. [r4] That makes it good against [r4b] everybody else. [r5] And one kind takes care of itself: [r5b] a purchase money interest in consumer goods, as long as it isn't a car.

## One from the book (question)

Here's one from the practice set. Four interests have all attached, and only one of them is perfected. For each one, ask what the collateral is, before you look at what the creditor did. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Match the method to the collateral
[left 50]
table The collateral | It needs
- @a A checking account | Control
- @b Cash in a safe | Possession
- @c A car | The title
- @d A refrigerator at home | @d2 ==Nothing more==
[right]
answers
- @x1 Polar Bank's interest in... ;; Filing doesn't work here
- @x2 Kodiak Inc.'s interest in cash... ;; Bear still has the cash
- @x3 Grizzly Motors' PMSI in a car... ;; Not noted on the title
- @ok Polar Co.'s PMSI in a refrigerator... ;; Perfected when it attached
```

[a] The checking account needs control. [x1] Polar Bank filed a form, and that does nothing. [b] The cash needs possession. [x2] Kodiak filed, too, but the money is still in Bear's safe. [c] The car is a trap. It's for personal use, and the seller's credit paid for it, so it looks automatic. But a car has a title, [x3] and nobody noted anything on it. [d] That leaves the refrigerator. It's for Ava's kitchen, so it's consumer goods, and Polar's credit paid for it. [ok] So it's perfected with nothing filed, [d2] because there's nothing more to do.

## Where to go next (outro)

So a signature gets you a claim on the borrower. It takes one more step to get a claim that other people have to respect. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a boat dealer and its lenders. [next] In the next video, two lenders have done everything right, on the same machine, and there isn't enough money for both. [date] See you there.
