---
number: 8.5
title: Confirmations 2: // what the replies tell you
subtitle: Five customers, and none of them says yes
bear: laptop
question: MCQ-AUD-00577
links: External Confirmations: the chapter, practice questions, and simulations
years: as recorded
---

## Five replies (hook)

```screen
# How many of these are mistakes?
table Customer | On the books | The reply
- @c1 Sun Bear Rentals | $24,000 | "We owe $9,000."
- @c2 Panda Paddle Club | 18,000 | "We owe $12,000."
- @c3 Kodiak Resort | 40,000 | "We owe nothing."
- @c4 Koala Camps | 30,000 | No reply
- @c5 Moon Bear Marine | 35,000 | Returned by the post office
```

Grizzly Inc. sells kayaks. You're its auditor, and you wrote to five of its customers to ask what they owed at December 31. Here's what came back. [c1] Sun Bear says that it owes a lot less. [c2] So does Panda. [c3] Kodiak says that it doesn't owe anything. [c4] Koala never wrote back. [c5] And the last one came back unopened. None of them agrees with the books. So is everything wrong? No. Some of these are perfectly fine. And at least one of them could be a crime. [title] In this video, we'll open all five, and find out which is which.

## A difference is not a mistake yet (exception)

```screen
# A difference can be four things
cards
- @x1 :clock: Timing ;; Something was in the mail
- @x2 :scale: A dispute ;; They say that you billed them wrong
- @x3 :pencil: A misstatement ;; The books are wrong
- @x4 :user: Their mistake ;; The customer is wrong
```

When a reply doesn't match the books, it's called an exception. And here's the first thing to know. An exception isn't a misstatement, at least not yet. It's a question. There are four possible answers. [x1] It could be timing. A payment or some goods were on their way at year-end. [x2] It could be a dispute, where the customer thinks that it was billed wrong. [x3] It could be a real misstatement in the client's books. [x4] Or the customer could've made a mistake. You don't know until you look. So let's look.

## Sun Bear Rentals (timing)

```screen
# Reply 1: the check was in the mail
[left 46]
doc Sun Bear Rentals ;; Reply to the auditor
- Your books say | $24,000
- (hl@note) Check mailed, December 29 | 15,000
- We owe | $9,000
[right]
list
- (v@ok1) @chk The check is in the January receipts
- (v@ok2) @cut It came in after year-end
note @fine Timing ;; The books were right
--- @line
# Both of them were right on December 31
timeline 0..10 pad=170
- @l1 2 December 29 ;; Sun Bear mails $15,000
- @l2 4.8 December 31 ;; The date you asked about
- @l3 9 January 3 ;; Grizzly gets the check
- @l1 span gray 2..9 In the mail
```

Sun Bear says that it owes $9,000, not $24,000. [note] It mailed a check for $15,000 on December 29. Is that true? You don't have to take Sun Bear's word for it. [chk] You look at Grizzly's January cash receipts. [ok1] There's the check, for $15,000, [cut] and it arrived on January 3. [ok2] So on December 31, it wasn't Grizzly's cash yet. [fine] The books are right. [line] Here's how both sides can be right. [l1] Sun Bear took it off its books on the day it mailed the check. [l2] On December 31, the check was still in the mail. [l3] Grizzly didn't have it until January. That's a timing difference. You check it, you write it down, and you're done.

## Panda Paddle Club (misstated)

```screen
# Reply 2: three kayaks went back
[left 46]
doc Panda Paddle Club ;; Reply to the auditor
- Your books say | $18,000
- (hl@sent) 3 kayaks returned in November | 6,000
- We owe | $12,000
[right]
doc Grizzly's receiving log
- @log November 20 | 3 kayaks, cracked
- @log From | Panda Paddle Club
- (hl@not) @log Credit recorded | None
--- @wrong
# So the books are $6,000 too high
journal The adjustment that you propose
- @adj Dr Sales returns | 6,000
- @adj Cr Accounts receivable | 6,000
note @more Then ask how it was missed ;; Are there other returns like this one?
```

Panda says that it owes $12,000. It's not about a check this time. [sent] It sent back three cracked kayaks in November, and it doesn't want to pay for them. You'd understand that. So go down to Grizzly's warehouse, [log] and look at the receiving log. There they are, on November 20. [not] The kayaks came back, and nobody ever told accounting. [wrong] So Panda's right, and the books are wrong. [adj] That's a misstatement, and you propose an adjustment for $6,000. [more] And then you ask one more question. If this return got missed, how many others did?

## Kodiak Resort (fake)

```screen
# Reply 3: they never bought anything
[left 46]
doc Kodiak Resort ;; Reply to the auditor
- Your books say | $40,000
- (hl@never) We owe | Nothing
- @never We never ordered from you |
[right]
list
- (x@o1) @order A customer's order
- (x@o2) @ship A shipping document
- (x@o3) @paid A payment, ever
note @fraud Who recorded this sale, and why? ;; Do more fraud work
```

Now Kodiak. [never] It says that it's never ordered from Grizzly at all. Maybe it mixed up the name. So you look. [order] Is there an order? [o1] No. [ship] Did anything ship? [o2] No. [paid] Has it ever paid for anything? [o3] No. This sale doesn't look like a mistake. It looks like somebody made it up. [fraud] So you don't just take out the $40,000 and move on. You find out who recorded it, and you expand your work on fraud. One fake sale is almost never about the amount of that one sale.

## Koala Camps (silent)

```screen
# Reply 4: silence is not a yes
flow
- @s1 Did it answer the first request? | Yes > Read the reply
- @s2 Did it answer the second one? | Yes > Read the reply
- @s3 (end) Find the proof another way
--- @alt
# Look for proof that Koala owed $30,000
table Alternative procedure | What you found
- (hl@a1b) @a1 Cash received after year-end | @a1b $30,000 on January 19
- @a2 Shipping documents and orders | @a2b 15 kayaks, on December 8
- @a3 Letters and emails | @a3b Koala asked for more time
note @nec Unless you had to hear it from them ;; Such as the terms of a big, unusual sale
```

Koala never answered. This was a positive confirmation, so silence doesn't mean yes. [s1] You asked once. [s2] So ask again, and maybe pick up the phone. [s3] If you still don't hear anything, you do alternative procedures. That means finding the proof some other way. [alt] [a1] The best one is cash that came in after year-end. [a1b] Koala paid $30,000 on January 19. People don't pay bills that they don't owe. [a2] You can also look at the order, and at the shipping document. [a2b] 15 kayaks went out on December 8. [a3] Or read what they've written to each other. [a3b] Koala asked for more time to pay, and you don't do that for a bill that isn't yours. [nec] There's one catch. Sometimes nothing else will do. If you needed Koala itself to tell you about the terms of a big, unusual sale, then a shipping document can't replace that. Without the answer, you may have a problem with your opinion.

## Moon Bear Marine (returned)

```screen
# Reply 5: does this customer exist?
[left 46]
image envelope 4:3 ;; A sealed envelope on a desk, stamped to show that the post office could not deliver it, beside a laptop with a map of a harbor
[right]
list numbers
- @m1 Look it up yourself
- @m2 Send the request again
- @m3 Look for cash since year-end
table tight What you found |
- @f1 Address | None, anywhere
- @f2 Sale recorded | December 28
- @f3 Paid since then | $0
```

And the last one never even got there. The post office couldn't find Moon Bear Marine. That counts as a nonresponse, but it bothers you more than Koala does. Koala was just quiet. This one might not exist. [m1] So where do you get a better address? Not from Grizzly. That's who gave you the bad one. You look it up yourself, on its website, or in a business directory. [m2] If you find it, you send the request again. [m3] And you look for cash that came in from the customer. [f1] Here, there's no address to be found. [f2] The sale was recorded on December 28, [f3] and nobody's paid a dollar. Put those together, and you may be looking at another fake sale.

## Is the reply itself real? (reliable)

```screen
# Longtop Financial, 2011
flow join
- @q1 The auditor had replies from the banks
- @q2 It went to the banks anyway
- @q3 (end) Earlier replies were said to be false
note @src From the auditor's resignation letter ;; Filed with the SEC
```

So far, we've believed the replies. Should we? In 2011, the auditor of Longtop Financial was working on that year's audit. [q1] It already had written replies from the company's banks. [q2] Then it made follow-up visits to some of the banks. [q3] And according to its resignation letter, replies that it had already received were said to be false. [src] The auditor quit. False records of the company's cash were its first reason, and its letter was filed with the SEC. So ask where a reply came from. A strange email address, a sign that something was changed, or a reply that went through the client all mean the same thing. Contact the sender yourself.

## Which can you use? (try)

```screen
# Only one of these is good as it is
[left 62]
list numbers
- @t1 A customer calls you and says yes
- @t2 A bank's reply says "without liability"
- @t3 A bank's reply says "may not include all accounts"
[right]
countdown Which one?
--- @done
# Read what the warning is about
table The reply | Can you use it? | Why
- @d1 A phone call | @d1 No | @d1 It has to be in writing
- @d2 "Without liability" | @d2 Yes | @d2 It only protects the bank
- @d3 "May not include all accounts" | @d3 Not yet | @d3 It may be incomplete
```

Try these. [t1] A customer calls you up and says, "Yes, that's right." [t2] A bank confirms a balance, and adds that it's doing this without liability. [t3] And another bank confirms a balance, and adds that its answer may not include all accounts. Only one of these is good as it is. Which one? [stop] Stop the video here, and work it out. [pause 8] [done] [d1] A phone call isn't a confirmation. It has to be in writing. [d2] "Without liability" is fine. The bank is just protecting itself. [d3] But "may not include all accounts" is a warning about the answer. So you ask the bank to clear it up, or you find the evidence somewhere else.

## Sorted (recap)

```screen
# Two were fine, and two may be fake
table Customer | It turned out to be | So you
- @r1 Sun Bear | Timing | Check it, and move on
- @r2 Panda | A misstatement | Propose an adjustment
- @r3 Kodiak | A fake sale | Do more fraud work
- @r4 Koala | No reply, but it paid | Rely on the cash
- @r5 Moon Bear | Maybe not a real customer | Do more fraud work
```

So let's sort them. [r1] Sun Bear was timing. The books were right. [r2] Panda was a misstatement, so you propose an adjustment. [r3] Kodiak was a sale that never happened. [r4] Koala didn't answer, but it paid, and that's good evidence. [r5] And Moon Bear may not be real. Five surprises, and only one of them was an ordinary mistake.

## One from the book (question)

Here's one from the book. It's Panda Industries this time, and three requests came back in the mail. Look at when those customers showed up, and think about where you'd get a better address. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask first if they are real
[left 38]
list
- @w1 All three are new
- @w2 Added in December
- @w3 Cannot be reached
[right]
answers
- @ok Verify the customers independently... ;; They fit a pattern
- @x1 Treat the three as exceptions... ;; Nobody has disagreed yet
- @x2 Ask Panda's credit manager... ;; The bad addresses came from Panda
- @x3 Replace the three customers... ;; Drops the ones that matter
```

[w1] Three new customers, [w2] all added in December, [w3] and none of them can be found. That's not bad luck. That's a pattern. [ok] So you check on them yourself, outside of Panda, and you think about whether they were made up. [x1] They aren't exceptions. An exception is a reply that disagrees, and nobody replied. [x2] The credit manager works for Panda, and Panda gave you the bad addresses in the first place. [x3] And if you swap them for three other customers, you've thrown out the only ones that you needed to worry about.

## Where to go next (outro)

So when a reply surprises you, don't fix it, and don't throw it out. Find out why. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, the client's own auditors offer to help you, and you'll decide how much to let them do. [date] See you there.
