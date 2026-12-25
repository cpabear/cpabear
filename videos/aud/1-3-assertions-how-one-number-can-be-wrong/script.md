---
number: 1.3
title: Assertions: how one number // can be wrong
subtitle: One balance, four claims, and a test for each
bear: pie
strip: Existence | Rights | Completeness | Valuation
question: MCQ-AUD-00190
---

## My truck is worth $20,000 (hook)

```screen
# One sentence, and four claims
[left 48]
image truck 4:3 ;; A proud person points at a shiny pickup truck in a driveway while a friend bends down to look at a rental company's sticker on the bumper
[right]
big "My truck is worth $20,000"
list plain
- @a There is a truck
- @b It is mine
- @d It is worth $20,000
- @c I have told you about them all
```

Your friend says, "my truck is worth $20,000." It sounds like one claim. But count them. [a] There's a truck. [b] It belongs to your friend. [d] It's worth $20,000. [c] And if you asked about all their trucks, you'd assume that they told you about every one. Any of those could be false, all by itself. The truck could be real, and shiny, and rented. [title] Every number on a balance sheet works the same way. In this video, we'll take one number apart, and find everything that's wrong with it.

## What the number is telling you (claim)

```screen
# A number on a balance sheet makes claims, too
tree
- @num Accounts receivable, $400,000 ;; Sloth Security, December 31
  - @e It is there ;; Existence
  - @r It is ours ;; Rights
  - @c It is all here ;; Completeness
  - @v It is worth this ;; Valuation
text @def Each claim is called an ==@def2 assertion==
```

Sloth Security puts in alarms. [num] At the end of the year, its balance sheet says that customers owe it $400,000. Sloth's managers put that number there, and they're telling you four things. [e] Somebody really owes this. [r] They owe it to us. [c] Nothing's missing. [v] And we'll get this much. [def] The word for a claim like that is an assertion. [def2] Why do auditors care about these names? Because one test can't check all four. If you know which claim you're worried about, you know which test to do. So let's go through them.

## Is anybody there? (exist)

```screen
strip 1
# Existence: does anybody really owe this?
[left 54]
doc Who owes Sloth at year-end
- @l1 Honey Entertainment | $80,000
- (hl@moon) @l1 Moonlight Motel | 30,000
- @l1 Billed for Kodiak | 40,000
- @l1 Everybody else | 250,000
- (total) @l1 Total | $400,000
[right]
note @test What we do ;; Write to the customers
note @res Moonlight Motel ;; The letter comes back
```

[l1] Here's the list behind that $400,000. First, does somebody really owe each of these? [test] So we write to the customers, and ask. Most of them write back, and say yes. [moon] But the letter to Moonlight Motel comes back unopened. [res] There's no motel at that address, and there never was. Somebody at Sloth made up a customer. That $30,000 doesn't exist. This is the claim that you worry about when something on the books might not be real.

## Real, but not theirs (rights)

```screen
strip 2
# Rights: does the money belong to Sloth?
svg h=330
<g data-at="cus"><icon name="users" x="180" y="60" size="92" /><text x="180" y="216" text-anchor="middle" font-weight="500">Real customers</text><text x="180" y="264" text-anchor="middle" class="ax">They do owe $40,000</text></g>
<arrow data-at="col" x="350" y="106" width="300" text="Pay" />
<g data-at="col"><icon name="building" x="840" y="60" size="92" /><text x="840" y="216" text-anchor="middle" font-weight="500">Sloth</text><text x="840" y="264" text-anchor="middle" class="ax">Collects it for a fee</text></g>
<arrow data-at="kod" x="1010" y="106" width="300" class="green" text="Passes it on" />
<g data-at="kod"><icon name="bell" x="1500" y="60" size="92" /><text x="1500" y="216" text-anchor="middle" font-weight="500">Kodiak Alarms</text><text x="1500" y="264" text-anchor="middle" class="ax">Owns the $40,000</text></g>
text @trap They are real, but ==@trap2 not Sloth's==
```

Next, look at the line that says "billed for Kodiak." [cus] We write to those customers, and they're real. They say that they owe $40,000. So we're done, right? No. We read the contract. [col] Sloth only sends out the bills, and collects the money, [kod] and then it passes the money on to another company, Kodiak Alarms, and gets a small fee for the work. So this is the rented truck. [trap] It's real, it's right there in the driveway, [trap2] and it isn't yours. And look at what our first test told us. The customers said, yes, we owe this. That's true. It just didn't answer the second question.

## What isn't on the list (complete)

```screen
strip 3
# Completeness: what did Sloth leave out?
timeline 0..10 pad=170
- @job 1.5 December 18 ;; Alarm put in
- @ye 5.6 December 31 ;; Year-end
- @bill 8.5 January 9 ;; Bill sent
- @sp span green 1.5..8.5 Owed $25,000, and not on the list
note @nolist Do not start from the list ;; @from Start from the job sheets
```

Now for the hard one. Is anything missing? You could check every name on that list all day, and you'd never find it, because it isn't there. [nolist] So you have to start somewhere else. [from] We take the job sheets that Sloth's crews filled in, and we look for each one on the books. [job] And here's an alarm that they put in on December 18. [bill] The bill didn't go out until January 9. [ye] So at year-end, [sp] a customer owed $25,000, and it wasn't on the list. That's completeness. And of Sloth's four problems, it's the only one that makes the number too low.

## Will they pay? (value)

```screen
strip 4
# Valuation: how much will Sloth get?
stack max=80000 Honey Entertainment owes $80,000
- @get green 25000 $25,000 ;; What Sloth can expect
- (hatch) @lose 55000 $55,000 ;; What it will not get
[left 50]
note @look What we do ;; See who is late, and who has paid
[right]
note @out At the right amount ;; What Sloth expects to collect
```

And the last one is Honey Entertainment. It's a real customer, it owes the money, and it owes it to Sloth. But it's nine months late, and it's closing its doors. [look] So we look at how late each customer is, and who has paid since year-end. [get] Sloth can expect about $25,000 from Honey. [lose] The other $55,000 isn't coming. [out] A receivable belongs on the balance sheet at what you expect to collect, not at what's on the bill. The exam's long name for this one is accuracy, valuation, and allocation.

## The number, put right (bridge)

```screen
strip 4
# Four problems, and four different tests
bridge h=400 $
- @b0 (start) On the books | 400,000
- @b1 Made up | -30,000
- @b2 Not theirs | -40,000
- @b3 Left out | +25,000
- @b4 Won't be paid | -55,000
- @b5 (total) Really | 300,000
```

Let's put it all together. [b0] Sloth said $400,000. [b1] Take out the motel that was never there. [b2] Take out Kodiak's money. [b3] Put in the job that they billed too late. [b4] And take out what Honey won't pay. [b5] That's $300,000, so Sloth's number was a third too high. And no single test would have found all of that. The letters caught the motel. A contract caught Kodiak, a job sheet caught the missing job, and the late payments caught Honey.

## A photo and a movie (movie)

```screen
# A balance is a photo, and sales are a movie
table You ask | About a balance | About the year's sales
- @m1 Is it real? | Existence | Occurrence
- @m2 Is it all here? | Completeness | Completeness
- @m3 Is the amount right? | Valuation | Accuracy
- @m4 Is it ours? | Rights and obligations |
- (hl@m5b) @m5 Is it in the right year? | | Cutoff
--- @both
# These go with both, and with the notes
table What went wrong | The claim that fails
- @n1 A repair is recorded as a new machine | Classification
- @n2 A note is too technical to follow | Presentation
- @n3 A big contract is not in the notes | Completeness
note @pc Is the client an issuer? ;; The PCAOB sorts the same ideas into five groups
```

One more thing, and the exam loves it. Some of the names change when you look at sales and expenses. A balance is a photo of one day. Sales are a movie of the whole year. [m1] In a photo, a thing exists. In a movie, it occurred. Did this sale really happen? [m2] Completeness is the same in both. [m3] Valuation becomes accuracy. [m4] Rights is only for a balance, since you can't own a sale. [m5] And cutoff is only for the movie. Did it happen in this year, or the next one? [m5b] That alarm from December was completeness for the balance, and cutoff for the sales. [both] Then there are two that go with both. [n1] Classification asks if it's in the right account. [n2] And presentation asks if it's described so that somebody can understand it. That matters most in the notes. The notes make claims, too. [n3] If a big contract should be in there, and it isn't, that's completeness again. [pc] And if the client is an issuer, the PCAOB has its own list, with five groups instead. But the ideas are the same.

## Try it on inventory (try)

```screen
# Now try it on Panda's warehouse
[left 56]
list numbers
- @i1 Sealed boxes with nothing in them
- @i1 Chairs that belong to a supplier
- @i1 Lamps that nobody buys anymore
- @i1 A truckload that nobody counted
[right]
countdown Which claim is wrong?
--- @sol
# The same four claims, on another account
table In Panda's warehouse | The claim that fails
- @s1 Sealed boxes with nothing in them | Existence
- @s2 Chairs that belong to a supplier | Rights
- @s3 Lamps that nobody buys anymore | Valuation
- @s4 A truckload that nobody counted | Completeness
```

This works on any account, so let's try it on inventory. Panda Industries has a warehouse, [i1] and here are four things that we found in it. Which claim is wrong in each one? [stop] Stop the video, and work out all four. [pause 8] [sol] Okay. [s1] The empty boxes are existence. Panda says that something's there, and it isn't. [s2] The supplier's chairs are real, but they're not Panda's. That's rights. [s3] The lamps are there, and Panda owns them. They're just not worth what they cost, so that's valuation. [s4] And the truckload that nobody counted is completeness.

## What to ask about any number (recap)

```screen
# What to ask about any number
recap
- @r1 Is it there? | @r1 Existence, or occurrence
- @r2 Is it ours? | @r2 Rights and obligations
- @r3 Is anything missing? | @r3 Completeness
- @r4 Is it the right amount? | @r4 Valuation, or accuracy
- @r5 Is it in the right year? | @r5 Cutoff
```

So here's what to ask about any number. [r1] Is it there? [r2] Is it ours? [r3] Is anything missing? [r4] Is it the right amount? [r5] And for sales and expenses, is it in the right year? If a question describes a procedure, ask which of these it could answer. That's the assertion.

## One from the book (question)

Here's one from the book. Polar sold some of its customer accounts to a finance company, and if a customer doesn't pay, that's the buyer's loss. The auditor takes the list of accounts that were sold, and compares it with the year-end list. So what's the worry here? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Whose money is it now?
[left 46]
table The accounts it sold | Now
- @p1 Is the money owed? | Yes
- (hl@ok) @p2 Is it owed to Polar? | No
[right]
answers
- @x1 Completeness ;; Looks for what is missing
- @x2 Existence ;; The customers do owe it
- @ok Rights and obligations
- @x3 Accuracy, valuation, and allocation ;; How much will be paid
```

Think about the accounts that Polar sold. [p1] The customers still owe that money, so it's real. [p2] But they don't owe it to Polar anymore. If one of those accounts is still on Polar's list, then Polar is showing something that it sold. [ok] So the assertion is rights and obligations. [x1] Completeness goes the other way. It looks for something that should be on the list, and isn't. [x2] Existence is the trap. The customers are real, and they really owe the money. The question is, to whom? [x3] And valuation asks how much of it will get paid, and nobody's asking that here.

## Where to go next (outro)

From now on, when you see one number, look for the claims inside it. [links] The full chapter is free on cpabear.com, along with practice questions on assertions. [next] In the next video, a sale has three documents behind it, and they don't agree. We'll see what a good auditor does next, and why it's so easy not to. [date] See you there.
