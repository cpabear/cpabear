---
number: 9.3
title: Buying 80 percent, // and buying in steps
subtitle: The buyer, the other owners, and a stake from years ago
bear: high-five
question: MCQ-BAR-00616
---

## A bargain, or not? (hook)

```screen
# It looks like a gain of $40,000
[left 66]
stack max=1180 What Panda paid: $960,000
- @a1 gray 960 $960,000 ;; For 80% of the shares
stack max=1180 What the company's net assets are worth: $1,000,000
- @a2 gray 1000 $1,000,000 ;; At fair value
text @a3 So is it a bargain? **No. There is $180,000 of goodwill.**
[right]
image funded-research-lab 1:1 w=380
```

Panda Industries just bought control of Cub Cinemas. [a1] It paid $960,000. [a2] And Cub's net assets are worth $1 million. So Panda paid less than they're worth. In the last video, that was a bargain, and you'd take a gain of $40,000. [a3] But here, there's no gain at all. There's $180,000 of goodwill. What's wrong with the picture? Panda only bought 80% of the shares. [title] In this video, we'll put the missing owners back in. And then we'll do it again, with a buyer who already had some of the shares.

## You control all of it (control)

```screen
# Panda owns 80%, but it runs 100%
[left 48]
image cinema 1:1 w=440
[right]
note @b1 Every screen, seat, and loan ;; All of it goes on Panda's statements
note @b2 The other 20% ;; A line in equity, called the noncontrolling interest
```

When you own 80%, what do you put on your books? 80% of a movie screen? No. [b1] Panda decides what happens to every screen, every seat, and every loan. So it puts 100% of them on its consolidated balance sheet, at fair value. But some of that belongs to other people. [b2] They get one line in equity, and it's called the noncontrolling interest. You saw that line in FAR. Today, we need its number for the first day, because without it, the goodwill comes out wrong.

## One bar for the whole company (whole)

```screen
# One bar for the whole company
stack max=1180 Cub Cinemas, 10,000 shares: $1,180,000
- @c1 green 960 $960,000 ;; Panda: 8,000 shares at $120
- @c2 gray 220 $220,000 ;; Others, at $110
[left 50]
note @c3 Why only $110? ;; @c4 These shares don't come with control
[right]
note @c5 Don't use Panda's price ;; @c6 2,000 shares at $120 is $240,000, and that is too high
```

So draw one bar for the whole company. Cub has 10,000 shares. [c1] Panda bought 8,000 of them, at $120 each. That's $960,000. [c2] Other people still have 2,000. Those shares trade at $110, so they're worth $220,000. Under U.S. GAAP, that's the number you need, the fair value of the noncontrolling interest on the day of the deal. [c3] Why are those shares worth less? [c4] Panda paid a little more to be the one who decides. If you own a few of the other shares, you don't decide anything. [c5] So don't use Panda's price for the other 20%. [c6] That gives you $240,000, and it's too high. If the question gives you a price for the other shares, use it. The whole company comes to $1,180,000.

## Now find the goodwill (goodwill)

```screen
# Compare the whole company with all of its net assets
[left 66]
stack max=1180 The whole company: $1,180,000
- @d1 gray 960 $960,000 ;; Panda
- @d1 gray 220 $220,000 ;; Others
stack max=1180 What is inside: $1,000,000
- @d2 gray 1000 $1,000,000 ;; Net assets at fair value
- @d3 green 180 $180,000 ;; Goodwill
[right]
image patent-seal-vault 1:1 w=380
```

And now you can compare. [d1] The whole company is worth $1,180,000. [d2] Its net assets are worth $1 million. [d3] So there's $180,000 of goodwill. Do you see what went wrong at the start? We compared the price for 80% with 100% of the net assets. That's like paying for eight slices, and then asking why you didn't get ten.

## Whose goodwill is it? (split)

```screen
# The goodwill does not split 80 and 20
table | Panda | Others | Total
- @e1 What it is worth | $960,000 | $220,000 | $1,180,000
- @e2 Share of the net assets | (800,000) | (200,000) | (1,000,000)
- (total) @e3 Goodwill | $160,000 | @e4 $20,000 | $180,000
note @e5 Not 80% and 20% of $180,000 ;; @e6 That would be $144,000 and $36,000
--- @j0
# All of the goodwill goes in, with all of the owners
[left 66]
journal Panda buys 80% of Cub
- @j1 Dr Net assets | 1,000,000
- @j2 Dr Goodwill | 180,000
- @j3 Cr Cash | 960,000
- @j4 Cr Noncontrolling interest | 220,000
text @j5 The noncontrolling interest is **equity**, not a loan
[right]
image city-bond 1:1 w=380
```

The exam may also ask whose goodwill it is. Do each owner by itself. [e1] Take what each part is worth, [e2] and take away its share of the net assets. [e3] Panda's part is $960,000 less $800,000. That's $160,000. [e4] For the others, it's $220,000 less $200,000, so $20,000. [e5] If you just split the $180,000 into 80 and 20, [e6] you'd give the others $36,000. That's too much, because Panda paid more for each share, so more of the goodwill is its own. [j0] Now the entry. [j1] The net assets go in at 100%, [j2] with all of the goodwill. [j3] Panda paid its cash, [j4] and the other owners get their $220,000. [j5] That's equity. Panda doesn't owe it to anybody. It just means that part of the company belongs to somebody else.

## A stake from years ago (steps)

```screen
# Getting control ends the old investment
timeline 0..10 pad=80 w=420
- @f1 0 Five years ago ;; Buys 20%
- @f2 5.6 Until today ;; On the books at $150,000
- @f3 10 Today ;; Buys 60% more
- @f2 span gray 0..10 Equity method
table The old 20% | Amount
- @g1 Worth today, 2,000 shares at $110 | @g1b $220,000
- @g2 On the books | (150,000)
- (total) @g3 Gain, in income | $70,000
```

Now let's change the story. It's the same Cub, but [f1] Panda bought 20% of it five years ago. [f2] It used the equity method, and today that investment is on the books at $150,000. [f3] Now Panda buys another 60%, and it has control. What happens to the old 20%? Think of it this way. Panda had an investment, and now it has a company. Those are two different things. So you act as if Panda sold the old shares today, and then put them into the deal. [g1] What are they worth? 2,000 shares at $110 is $220,000. [g1b] That's the number that counts from now on. [g2] They were on the books at $150,000, so the difference has to go somewhere. [g3] It's a gain of $70,000, and it goes in income on the day that Panda gets control. If some of the old gains were waiting in other comprehensive income, those go to income, too.

## Put it together (try)

```screen
# What is the goodwill this time?
[left 62]
table tight Panda gets to 80% in two steps | Amount
- @h1 Bought today, 6,000 shares | $720,000
- @h2 Already held, on the books | $150,000
- @h3 Already held, at fair value | $220,000
- @h4 Other owners, at fair value | $220,000
- @h5 Net assets, at fair value | $1,000,000
[right]
countdown
--- @done
# Three kinds of owners, one bar
stack max=1180 The whole company: $1,160,000
- @k1 gray 720 $720,000 ;; Bought today
- @k2 dark 220 $220,000 ;; Already held
- @k3 gray 220 $220,000 ;; Others
stack max=1180 What is inside: $1,000,000
- @k4 gray 1000 $1,000,000 ;; Net assets at fair value
- @k5 green 160 $160,000 ;; Goodwill
text @k6 If you got **$90,000**, you used the old $150,000
--- @n0
# The gain is in the same entry
journal Panda gets control of Cub
- @n1 Dr Net assets | 1,000,000
- @n2 Dr Goodwill | 160,000
- @n3 Cr Cash | 720,000
- @n4 Cr Investment in Cub | 150,000
- (hl@n5) @n5 Cr Gain on the old shares | 70,000
- @n6 Cr Noncontrolling interest | 220,000
```

So now you do the goodwill. [h1] Panda pays $720,000 today for 6,000 shares. [h2] The old shares were on the books at $150,000, [h3] and they're worth $220,000. [h4] The other owners have $220,000, [h5] and the net assets are worth $1 million. [stop] Stop the video here, and work it out. [pause 8] [done] It's one bar again, but now it has three parts. [k1] The shares that Panda bought today, $720,000. [k2] The ones that it already had, at what they're worth today, $220,000. [k3] And the ones that still belong to somebody else, $220,000. That's $1,160,000. [k4] Take away the $1 million of net assets, [k5] and goodwill is $160,000. [k6] If you got $90,000, you used the old $150,000. That's the most common mistake here. The question will always give you the old amount, and you need it for the gain. But don't let it get into the goodwill. [n0] Here's the entry. [n1] All of the net assets, [n2] and the goodwill. [n3] Panda pays cash for the new shares. [n4] The old investment comes off the books at $150,000, [n5] and the gain is $70,000. [n6] And the other owners have their line, the same as before.

## Before you answer (recap)

```screen
# Every owner goes in at today's value
recap
- @r1 The net assets | @r1b All of them, at fair value
- @r2 The other owners | @r2b What their shares are worth
- @r3 Shares you already had | @r3b What they are worth today
- @r4 The change in those shares | @r4b A gain or loss in income
- @r5 Goodwill | @r5b All of the owners, less the net assets
```

Before the question, here's the short version. [r1] The net assets go in [r1b] at 100%. [r2] The other owners go in [r2b] at what their own shares are worth. [r3] If you already had some, [r3b] those go in at today's value, [r4] and the change [r4b] goes to income. [r5] Then goodwill [r5b] is all of the owners together, less the net assets.

## One from the book (question)

In this question, Polar buys 75% of Kodiak. But read the end carefully, because it doesn't ask for all of the goodwill. It only wants the part that belongs to the other owners. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Do the other owners by themselves
[left 54]
table The other 25% | Amount
- @w1 25,000 shares at $14 | $350,000
- @w2 25% of $1,240,000 | (310,000)
- (total) @w3 Their goodwill | $40,000
[right]
answers
- @x1 $0 ;; Leaves out their goodwill
- @ok $40,000
- @x2 $77,500 ;; 25% of all the goodwill
- @x3 $90,000 ;; Uses Polar's $16
```

Look only at the other owners. [w1] They have 25,000 shares, and those trade at $14, so they're worth $350,000. [w2] Their share of the net assets is 25% of $1,240,000. That's $310,000. [w3] So their goodwill is $40,000, [ok] and that's the answer. [x1] If you said zero, that's what you'd get if you valued them at just their share of the net assets. International rules allow that. U.S. GAAP doesn't. [x2] $77,500 is 25% of all the goodwill, but it doesn't split that way. [x3] And $90,000 uses the $16 that Polar paid. That's a price for control, and these owners don't have it.

## Where to go next (outro)

So when you see 80%, ask who has the other 20%, and what it's worth. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] We've been acting as if everything is known on the day of the deal. It almost never is. In the next video, we'll see what happens when the numbers change after the closing. [date] See you there.
