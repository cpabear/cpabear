---
number: 2.8
title: Who else can sue // the accountant
subtitle: One mistake, three losers, and a circle that depends on the state
bear: star
links: Legal Duties and Responsibilities: the chapter, its practice questions, and a simulation
---

## Three losers, and one mistake (hook)

```screen
# None of them ever hired Ivy
text @i Ivy missed a large debt, so ==@i2 Panda looked healthy==
table Who lost money | What they did | Loss
- @b Polar Bank | Made a loan | $80,000
- @g Grizzly Inc. | Bought shares | 40,000
- @k Koala Inc. | Sold on credit | 15,000
```

Ivy is a CPA, and she prepared the financial statements for Panda Industries. [i] She was careless, and she missed a large debt. [i2] So Panda looked healthy, and it wasn't. Three companies saw those statements and trusted them. [b] Polar Bank made a loan, and lost $80,000. [g] Grizzly bought shares, and lost $40,000. [k] And Koala, a supplier, sold goods to Panda on credit, and lost $15,000. None of them hired Ivy, and none of them paid her. So which ones can sue her? It depends on what she knew, and on which state they're in. [title] In this video, you'll see who else can sue an accountant, and how far the circle goes.

## What did she know? (knew)

```screen
# When Ivy did the work, what had Panda told her?
table | What Panda said | How she knew them
- @b Polar Bank | "It's for a loan from Polar Bank" | @b2 By name
- @g Grizzly | "We'll show it to a few investors" | @g2 As one of a group
- @k Koala | Nothing | @k2 Not at all
```

In the last video, the client sued. That's simple, because the client has a contract. The law calls that privity, and these three don't have it. And a financial statement travels. Panda can hand out copies to anybody, and Ivy may never hear about it. So a court has to draw a line somewhere, and it asks one question. When Ivy did the work, what did she know? [b] Panda had told her that the statements were for a loan from Polar Bank. [b2] So she knew the bank by name. [g] Panda had also said that it would show them to a few investors, but not which ones. [g2] So she knew that there'd be a small group, and Grizzly turned out to be in it. [k] About Koala, she knew [k2] nothing at all.

## The case with 32 copies (ultramares)

```screen
# New York drew the first circle very small
[left 46]
image thirty-two-copies 4:3 ;; An office in the 1920s; an accountant, a bear in a vest, stamps the last of a tall stack of identical balance sheets
[right]
table tight Ultramares, 1931 |
- @c Copies the accountants signed | 32
- @l The lender they knew by name | None
- @m The mistake | Careless
- (total) @r Can the lender sue for it? | No
```

The most famous case about this is from New York, in 1931. It's called Ultramares. The accountants checked a company's books, [c] and they signed 32 copies of the balance sheet. They knew that the company would show them to lenders. [l] But they didn't know which ones. [m] They were careless, and they missed that the company was broke. A lender trusted the balance sheet, and lost its money. [r] The court said that the lender couldn't sue for negligence. The accountants had to know who would rely on them, and what for. But the court left one door open, and that was fraud. We'll come back to that door.

## Three circles (rings)

```screen
# Each approach draws a wider circle around Ivy
svg h=680
<circle cx="60" cy="300" r="16" fill="var(--text)" /><text x="60" y="366" text-anchor="middle">Ivy</text>
<g data-at="u" data-fx="fade"><path d="M546 12A520 520 0 0 1 546 608" fill="none" stroke="var(--quiet)" stroke-width="6" /><text x="520" y="664" text-anchor="middle" font-weight="500">Ultramares</text></g>
<g data-at="r" data-fx="fade"><path d="M1032 12A960 960 0 0 1 1032 608" fill="none" stroke="var(--green)" stroke-width="8" /><text x="1020" y="664" text-anchor="middle" font-weight="500">Restatement</text></g>
<g data-at="f" data-fx="fade"><path d="M1487 12A1400 1400 0 0 1 1487 608" fill="none" stroke="var(--quiet)" stroke-width="6" /><text x="1480" y="664" text-anchor="middle" font-weight="500">Foreseeable</text></g>
<g data-at="b"><text x="380" y="296" text-anchor="middle">Polar Bank</text><text x="380" y="344" text-anchor="middle" class="ax">Known by name</text></g>
<g data-at="g"><text x="860" y="296" text-anchor="middle">Grizzly</text><text x="860" y="344" text-anchor="middle" class="ax">In a known group</text></g>
<g data-at="k"><text x="1300" y="296" text-anchor="middle">Koala</text><text x="1300" y="344" text-anchor="middle" class="ax">Never heard of it</text></g>
```

Today, there are three approaches, and you can draw them as circles around Ivy. The states don't all use the same one. [u] The smallest is Ultramares. She has to know the person who will rely on her work, and what they'll use it for. [b] So Polar Bank is in, and nobody else. [r] The next one comes from a book called the Restatement, and most states use it. It's enough if she knew that a person, or a limited group, would get the statements and rely on them. She doesn't need a name. [g] So Grizzly is in, too. The bank still is, because every circle includes the one inside it. [f] And the widest circle is for anyone that she could reasonably expect to rely on the work. A supplier fits that. [k] So Koala is in, but only in the few states that use this one.

## The same mistake, three prices (cost)

```screen
# The state decides how much this mistake costs her
columns h=470 $
- @u Ultramares | 80000
- @r green Restatement | 120000
- @f Foreseeable | 135000
text @m Most states use ==@m2 the one in the middle==
```

Let's put money on it. It's the same mistake, and the same three losers. [u] In an Ultramares state, Ivy can owe the bank its $80,000. [r] In a Restatement state, add Grizzly's $40,000, and that's $120,000. [f] In a state with the widest circle, add Koala's $15,000, and it's $135,000. [m] If a question doesn't tell you anything special about the state, [m2] think about the one in the middle, because it's the majority rule. But most questions do name the approach, so look for that word before you look at anything else.

## When did she find out? (when)

```screen
# What counts is what she knew when she finished
timeline 0..10 pad=80
- @a 1 March 1 ;; Panda names the bank
- @w span green 2..4.4 Ivy does the work
- @d 4.4 March 20 ;; She's done
- @k 8.2 April 10 ;; She hears about Koala
text @n Hearing about it later ==@n2 does not put Koala in the circle==
```

Here's a small change that the exam likes. [a] Panda names the bank on March 1. [w] Ivy does the work, [d] and she's done on March 20. [k] Then, in April, Panda mentions that it's also giving a copy to Koala. Now she's heard of Koala. Does that change anything? [n] In a Restatement state, it doesn't. The question is what she knew when she finished the work and handed it over, because until then, she could still decide how careful to be. [n2] So read the dates, and don't count what she heard after the work was done.

## The door that was left open (fraud)

```screen
# Fraud opens the door to everyone who relied
flow
- @a Was Ivy only careless? | Yes > @a1 Use the state's circle
- @b Was she reckless, or did she lie? | Yes > @b1 No circle at all
text @c Then all three can sue: ==@c2 $135,000, in any state==
```

Now for that open door. Everything so far was for a careless mistake. [a] If that's all it was, [a1] you use the state's circle. [b] But say that Ivy knew about the debt and left it out. That's fraud. Or say that there were signs of it on every page, and she ignored them. That's gross negligence, and the law treats it like fraud. You saw that in the last video, and it's called constructive fraud. [b1] Then the circles disappear. [c] Anyone who reasonably relied on the statements, and lost money, can sue. The bank can, Grizzly can, and Koala can. [c2] That's all $135,000, even in an Ultramares state.

## Try three (try)

```screen
# Panda told Ivy only that "a bank" would read it
table Who sues | Ivy was | In this state | Can the bank sue?
- @a The bank | Careless | Restatement | @a2! Yes
- @b The bank | Careless | Ultramares | @b2! No
- @c The bank | Reckless | Ultramares | @c2! Yes
countdown
```

Your turn. In a new case, Panda tells Ivy that a bank will read the statements, but it doesn't say which bank. The bank loses money, and it sues. [a] First, Ivy was careless, in a Restatement state. [b] Second, she was careless, in an Ultramares state. [c] And third, she was reckless, in an Ultramares state. When can the bank sue? [stop] Stop the video here, and work it out. [pause 8] [a2] In the first one, it can. She knew that a bank would rely on it, and she doesn't need the name. [b2] In the second, it can't, because she didn't know who it was. [c2] And in the third, it can. Reckless means that the circle is gone.

## All of it on one screen (recap)

```screen
# Who else can sue the accountant?
recap
- @r1 Ultramares | @r1b Known by name, and for a purpose
- @r2 Restatement, in most states | @r2b Known, even as a group
- @r3 Foreseeable, in a few | @r3b Anyone she could expect
- @r4 When she has to know it | @r4b Before the work is done
- @r5 Fraud, or gross negligence | @r5b Anyone who relied on it
```

Here it is on one screen. [r1] Under Ultramares, [r1b] she has to know who it is, and what it's for. [r2] Under the Restatement, in most states, [r2b] a known group is enough. [r3] In a few states, [r3b] it's anyone that she could expect. [r4] What counts is what she knew [r4b] before the work was done. [r5] And with fraud, or gross negligence, [r5b] it's anyone who reasonably relied on it.

## Your turn (question)

Now one from the book. Polar's CPA never knew about the lender, and the state follows Ultramares. But read how careless the CPA was. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Gross negligence takes the circle away
[left 44]
table tight
- @k Known to the CPA? | No
- @s The state | Ultramares
- @g Only careless? | No
- (total) @r Can it sue? | Yes
[right]
answers
- @x1 The lender cannot recover, because... ;; Only for a careless mistake
- @ok The lender may recover for constructive... ;; No circle for this one
- @x2 The lender may recover for ordinary... ;; That's the widest circle
- @x3 The lender may recover only by... ;; Reckless is enough
```

[k] The CPA didn't know about the lender, [s] and in an Ultramares state, that would end a negligence claim. [g] But this CPA ignored obvious signs, and that's gross negligence. [r] So it's constructive fraud, [ok] and the lender may recover. Now the others. [x1] The first one stops at privity, which only protects a CPA who was just careless. [x2] Ordinary negligence to anyone foreseeable is the widest circle, and that's not the rule in this state. [x3] And the lender doesn't have to prove that the CPA meant to deceive it. That's what makes constructive fraud different.

## Where to go next (outro)

So find the state, find what the CPA knew, and then check how bad the mistake was. [links] All of it is in the free chapter on cpabear.com, with practice questions, and a simulation where a client, a bank, and a supplier all sue. [next] In the next video, somebody asks a CPA to open the client's file. We'll see who gets to look inside, and who doesn't. [date] See you there.
