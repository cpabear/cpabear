---
number: 4.1
title: Co-sureties: // who pays how much
subtitle: One debt, three signatures, and one phone call
bear: high-five
---

## The bank calls one of them (hook)

```screen
[left 44]
image three-signatures 4:3 ;; Three bears taking turns to sign one loan paper at a banker's desk, while a koala waits for the money
[right]
# Three companies signed for Koala
table They signed, too | For up to
- @g Grizzly Inc. | $100,000
- @k Kodiak Corp. | $60,000
- @p Panda Industries | $40,000
text @left Koala still owes **$80,000**
text @ask The bank asks Grizzly for ==@all all of it==
```

Koala Inc. borrows $100,000 from a bank. The bank isn't sure about Koala, so three other companies sign for the loan, too. [g] Grizzly promises to pay up to $100,000. [k] Kodiak promises up to $60,000, [p] and Panda, up to $40,000. Koala pays back $20,000, and then it runs out of money. [left] So there's $80,000 left. The next morning, the bank makes one phone call. [ask] It calls Grizzly, and it wants [all] all $80,000. Can it do that? And is Grizzly stuck with the whole bill? The first answer is yes, and the second one is no. [title] In this video, you'll see why, and you'll learn to work out what each of them really pays.

## No need to ask Koala first (surety)

```screen
# The bank can go straight to a surety
svg h=626
<g data-at="r1"><text x="0" y="32" font-weight="500">Grizzly is a surety</text></g>
<g data-at="r1" data-fx="fade"><icon name="landmark" x="70" y="92" size="140" /><icon name="building" x="1610" y="92" size="140" /><text x="70" y="272" text-anchor="middle">Bank</text><text x="1610" y="272" text-anchor="middle">Grizzly</text></g>
<road y="162" from="170" to="1510" around="840" data-at="r1" />
<road y="162" from="170" to="1510" around="840" class="green" data-at="go" />
<g data-at="r1+0.4" data-fx="left"><icon name="mail" x="840" y="102" size="120" /></g>
<g data-at="r1+0.4"><text x="840" y="272" text-anchor="middle">Pay $80,000</text></g>
<g data-at="r2"><text x="0" y="372" font-weight="500">If it were a guarantor of collection</text></g>
<g data-at="r2" data-fx="fade"><icon name="landmark" x="70" y="432" size="140" /><text x="70" y="612" text-anchor="middle">Bank</text></g>
<g data-at="first" data-fx="fade"><icon name="store" x="840" y="432" size="140" /><text x="840" y="612" text-anchor="middle">Koala, first</text></g>
<g data-at="then" data-fx="fade"><icon name="building" x="1610" y="432" size="140" /><text x="1610" y="612" text-anchor="middle">Grizzly</text></g>
<road y="502" from="170" to="1510" around="840" data-at="first" />
```

Start with what Grizzly signed. [r1] It's a surety, and a surety is primarily liable. That means that it's Grizzly's debt, too, and as soon as Koala defaults, [go] the bank can go straight to Grizzly. It doesn't have to sue Koala first, and it doesn't even have to tell Grizzly about the default. [r2] The exam likes to put somebody else next to it, called a guarantor of collection. That's a softer promise. The bank has to try to collect [first] from Koala, and fail, [then] before it can turn to the guarantor. So read the promise first. These three are all sureties for the same debt, and that makes them co-sureties.

## Two different questions (two)

```screen
# How much can the bank ask each one for?
table Co-surety | Its limit | The bank can collect
- @g Grizzly | $100,000 | @g1 $80,000
- @k Kodiak | $60,000 | @k1 $60,000
- @p Panda | $40,000 | @p1 $40,000
note @but Only $80,000 is owed ;; @pick The bank picks who pays it
```

Now keep two questions apart. The first one is between the bank and the sureties. How much can the bank ask for? The whole debt, up to each one's limit. [g] Grizzly promised up to $100,000, and there's $80,000 left, [g1] so the bank can ask it for all $80,000. [k] If it called Kodiak, [k1] it'd have to stop at $60,000. [p] And with Panda, [p1] it's $40,000. [but] The bank can't collect more than the $80,000 in the end. But [pick] it gets to pick who pays, and nobody can say, "Wait, I only owe my share." The second question is between the sureties. Once somebody has paid, who bears it?

## Each one's share (shares)

```screen
# They share it in proportion to what they promised
stack @lim max=200000 They promised up to $200,000
- @l1 green 100000 $100,000 ;; Grizzly: 50%
- @l2 gray 60000 $60,000 ;; Kodiak: 30%
- @l3 gray 40000 $40,000 ;; Panda: 20%
stack @owe max=80000 They have to cover $80,000
- @o1 green 40000 $40,000 ;; Grizzly: 50%
- @o2 gray 24000 $24,000 ;; Kodiak: 30%
- @o3 gray 16000 $16,000 ;; Panda: 20%
```

You might think that it's a third each. It isn't. They didn't promise the same amount, so they don't share the same amount. [lim] Add up what they promised. It comes to $200,000. [l1] $100,000 of that is Grizzly's, so its share is 50%. [l2] Kodiak's is 30%, [l3] and Panda's is 20%. [owe] Now use those percentages on what's in default. Not on the $100,000 loan, because Koala already paid some of that back. It's the $80,000 that's left. [o1] Grizzly's share is $40,000, [o2] Kodiak's is $24,000, [o3] and Panda's is $16,000.

## Grizzly gets some of it back (contribution)

```screen
# Grizzly paid it all, but it doesn't bear it all
bridge h=440 $
- @paid (start) Grizzly pays | 80000
- @kod From Kodiak | -24000
- @pan From Panda | -16000
- @own (total) Its own share | 40000
text @name The right to collect from the others is ==@name2 contribution==
```

So let's say that Grizzly pays. [paid] It writes the bank a check for all $80,000, and the bank is done. But that's more than Grizzly's share, so it can go to the other two for the rest. [kod] It collects $24,000 from Kodiak, [pan] and $16,000 from Panda. [own] And it ends up with $40,000, its own share. [name] That right has a name, and you'll need it. [name2] It's called contribution, and it only works between co-sureties.

## Four rights (rights)

```screen
# Grizzly has rights against Koala, too
timeline 0..10 pad=40
- @def 0 Koala defaults
- @pay 3.4 Grizzly pays
- @exo span row=4 gray 0..3.4 Exoneration
- @rei span row=3 gray 3.4..10 Reimbursement: get the money back
- @sub span row=2 gray 3.4..10 Subrogation: take over the bank's rights
- @con span row=1 green 3.4..10 Contribution: collect from the co-sureties
text @go The first three are against **Koala**
```

There are three other rights, and those are against Koala. The names sound alike, so go by the timing. [def] Koala has defaulted, and Grizzly hasn't paid yet. [exo] So it can ask a court to make Koala pay its own debt. That's exoneration. [pay] Then Grizzly pays, and the other rights open up. [rei] With reimbursement, it can get its money back from Koala, if Koala has any. [sub] With subrogation, it steps into the bank's shoes. If the bank had a claim on Koala's truck, now Grizzly has it. [con] And contribution is the one that you just saw. [go] The first three are against Koala, and only that last one is against the co-sureties.

## The bank lets one go (release)

```screen
# What if the bank lets Kodiak go?
stack @owe max=80000 The bank releases Kodiak, and $80,000 is still owed
- @g gray 40000 $40,000 ;; Grizzly's share
- @p gray 16000 $16,000 ;; Panda's share
- @k (hatch) 24000 $24,000 ;; Kodiak's share, released
table The most that Grizzly can owe | Amount
- @t1 In default | $80,000
- @t2 Kodiak's share | (24,000)
- (total) @t3 The bank can collect | $56,000
```

Now change one fact. [owe] Before any of this, Kodiak asks the bank to let it out of the deal, and the bank says yes. It never asks the other two. What can it collect from Grizzly now? [t1] $80,000 is still in default. [k] But Grizzly was counting on $24,000 of it from Kodiak, and the bank just gave that away. So the law makes the bank take that part of the loss. [t2] Take Kodiak's share off, not its $60,000 limit, [t3] and the most that the bank can collect is $56,000. See how fair that is? [p] Grizzly pays $56,000, gets $16,000 back from Panda, [g] and still ends up with $40,000. It's the same as before. If Grizzly and Panda had agreed to the release, nothing would come off.

## Which excuses work? (defenses)

```screen
# If Grizzly were the only surety, what would it owe?
table What happened | Grizzly owes
- @d1 Koala files for bankruptcy | @a1! $80,000
- @d2 The bank never told Grizzly about the default | @a2! $80,000
- @d3 The bank gives up $30,000 of collateral | @a3! $50,000
- @d4 The bank and Koala change the loan | @a4! $0
note @rule Ask who caused it ;; The bank's own actions can help a surety. Koala's troubles can't.
```

Grizzly may also try to get out of paying. Let's make it the only surety, and go through four excuses. [d1] "Koala is bankrupt." [a1] That doesn't help. It's the very risk that Grizzly signed up for. [d2] "Nobody told me about the default." [a2] Nobody had to. [d3] Now say that the bank had a claim on $30,000 of Koala's equipment, and gave it up without asking. That does help. Grizzly could have taken that equipment, [a3] so $30,000 comes off. [d4] And what if the bank raises Koala's interest rate, and adds a year to the loan, without asking? That isn't the loan that Grizzly promised to pay. If it signed without being paid for it, [a4] it's released completely. A paid surety gets out only if the change makes its risk materially bigger. [rule] So ask who caused the problem.

## Try one (try)

```screen
# Two sureties, and two questions
[left 60]
table tight
- @d Sloth Security still owes | $60,000
- @a Ava signed for up to | $90,000
- @b Ben signed for up to | $30,000
list numbers
- @q1 Ava pays it all. What does Ben owe her?
- @q2 What if the bank had released Ben?
[right]
countdown
```

Your turn. [d] Sloth Security is in default, and it owes $60,000. [a] Ava signed for up to $90,000, [b] and Ben signed for up to $30,000. [q1] First, Ava pays the whole $60,000. How much can she get from Ben? [q2] Then go back, and say that the bank had released Ben without asking Ava. What's the most that it could collect from her? [stop] Stop the video here, and work it out. [pause 8]

## Ben's quarter (tried)

```screen
# Ben's share is one quarter
stack @lim max=120000 They promised up to $120,000
- @l1 gray 90000 $90,000 ;; Ava: 75%
- @l2 green 30000 $30,000 ;; Ben: 25%
stack @owe max=60000 They have to cover $60,000
- @o1 gray 45000 $45,000 ;; Ava: 75%
- @o2 green 15000 $15,000 ;; Ben: 25%
```

[lim] Together, they promised up to $120,000. [l1] Ava's part of that is 75%, [l2] and Ben's is 25%. [owe] So of the $60,000, [o2] Ben's share is $15,000, and that's what Ava can get from him. And if the bank had let him go? Then that $15,000 is gone for the bank, too. [o1] The most it could collect from Ava is $45,000. It's the same split both times. Only the question changed.

## All of it on one screen (recap)

```screen
# One debt, step by step
recap
- @r1 The bank can collect | @r1b The whole debt, up to a limit
- @r2 A co-surety's share | @r2b Its limit ÷ all the limits
- @r3 A share of what? | @r3b What is in default
- @r4 Paid more than a share | @r4b Contribution from the others
- @r5 One was released | @r5b Take that one's share off
```

So here's the order to work in. [r1] The bank can go after any one of them, [r1b] for the whole debt, up to that one's limit. [r2] To find a share, [r2b] divide one limit by all of the limits. [r3] Then use that on the amount in default, [r3b] and not on the original loan. [r4] If somebody paid more than their share, [r4b] they get the rest from the others. [r5] And if the bank released somebody without asking, [r5b] take that one's share off.

## One from the book (question)

Here's one from the book. There are three co-sureties again, and the borrower paid part of its loan before it stopped. Watch which amount you take a share of, and whose share the question asks for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Surety B's share is one quarter
[left 50]
table
- @a All of the limits | $400,000
- @b Surety B's limit | $100,000
- @c Surety B's share | 25%
- @d Paid on the default | $120,000
- (total) @e B owes A | $30,000
[right]
answers
- @ok $30,000
- @x1 $40,000 ;; Splits it evenly
- @x2 $50,000 ;; Uses the $200,000 loan
- @x3 $60,000 ;; Adds Surety C's share
```

[a] The limits add up to $400,000, [b] and $100,000 of that is Surety B's. [c] So B's share is 25%. [d] A share of what? The $120,000 that Surety A paid. [e] That's $30,000. [ok] And if you got something else, here's why. [x1] $40,000 is a third of $120,000, but they didn't promise the same amount, so it isn't a third each. [x2] $50,000 is 25% of the whole loan, and $80,000 of that was already paid back. [x3] $60,000 is everything that Surety A can recover, but half of it comes from Surety C.

## Where to go next (outro)

So the bank can call anybody it likes. Who really pays gets settled afterward, by the shares. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three co-sureties, and one of them released. [next] In the next video, the lender wants more than a promise. It wants a claim on the borrower's property, and we'll see what it has to do to get one. [date] See you there.
