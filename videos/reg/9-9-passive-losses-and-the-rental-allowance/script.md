---
number: 9.9
title: Passive losses and // the $25,000 rental allowance
subtitle: Why hard work isn't enough when you're a landlord
bear: sitting-cross-legged
---

## 700 hours (hook)

```screen
[left 44]
image duplex-sink 4:3 ;; A brown bear lying under a kitchen sink with a wrench, water spraying, while two tenants, both polar bears, hold a bucket and a towel
[right]
# How much of the loss can June use?
table June in 2026 | Amount
- @h Her hours of work | 700
- @l The duplex lost | $18,000
- @a With $90,000 of income | $18,000
- @b With $130,000 of income | $10,000
- @c With $160,000 of income | $0
```

June teaches at a college, and she owns a duplex that she rents out. In 2026, [h] she spent 700 hours on it. She fixed the sinks, showed the apartments, and even painted the porch. And the duplex [l] still lost $18,000. So how much of that can come off her salary? It depends on something that has nothing to do with the duplex. [a] If her income is $90,000, all of it. [b] At $130,000, $10,000. [c] And at $160,000, nothing at all. The tax law calls her loss passive, after 700 hours of work. [title] In this video, you'll see what passive means, why a rental is almost always passive, and how a special allowance lets some of the loss through. Then you'll see what happens to the rest.

## Three baskets (baskets)

```screen
# A passive loss stays in its own basket
buckets
- @b1 Active
  - @b1a A salary
  - @b1b A business you work in
- @b2 Passive
  - @b2a A business you don't work in
  - @b2b Almost any rental
- @b3 Portfolio
  - @b3a Interest and dividends
  - @b3b Gains on investments
```

Think of all of your income as going into three baskets. [b1] The first one is active. [b1a] Your salary goes there, [b1b] and so does a business that you work in. [b2] The second one is passive. [b2a] That's a business that you own part of, but don't work in, [b2b] and almost any rental. [b3] The third one is portfolio income, [b3a] and that's interest and dividends, [b3b] and gains on your investments. Here's the rule. A loss from the passive basket can come off only passive income. It can't reach into the other two. And watch for one trick. If a partnership that you don't work in earns some interest, your share of that interest is still portfolio income. So it can't use up a passive loss, even one from the same partnership.

## Do you really work there? (work)

```screen
# For a business, any one of these is enough
table You work there | Such as
- @t1 More than 500 hours in the year | 600 hours
- @t2 Nearly all of the work that anybody does | 60 hours, with no help
- @t3 Over 100 hours, and nobody does more | 150, to a partner's 120
- @t4 You passed in 5 of the last 10 years | A founder who slowed down
--- @rent
# For a rental, the hours do not matter
flow
- @q1 Is it a rental? | No > Use the tests
- @q2 Is real estate her main job? ;; Over half of her work, and over 750 hours | @q2+1 Yes > Use the tests
- @q3 (end) It is passive
```

For a business, what counts as working there? There are seven tests, and you need only one. [t1] The famous one is more than 500 hours a year. [t2] Or you do nearly all of the work, however little that is. [t3] Or you put in more than 100 hours, and nobody else does more. [t4] It also counts if you passed in five of the last ten years. If you're a limited partner, only a few of these are open to you, and the main one is the 500 hours. So with 700 hours, June passes, right? [rent] [q1] Not for a rental. A rental is passive, no matter how many hours you put in. [q2] There's one way out, and it's for people whose main job is real estate. That takes more than half of all of your working hours, and more than 750 of them. Even then, you have to pass one of the tests. June has a full-time job at a college, so that's not her. [q3] Her duplex is passive.

## The allowance (allowance)

```screen
# A small landlord gets a second chance
cards
- @c1 :pie-chart: Owns at least 10% ;; June owns all of it
- @c2 :key-round: Helps to run it ;; Picks tenants, sets the rent
- @c3 :house: Not filing separately while living together ;; June is single
--- @chart
# The allowance fades from $100,000 to $150,000
chart h=560 x=80..170 y=0..30000:5000 $ xt="80 $80, 100 $100, 130 $130, 150 $150, 170 $170"
- @flat line green 80,25000 100,25000 at=83.5,27700 ;; The whole allowance
- @fall line green 100,25000 150,0 dur=2
- @zero line green 150,0 170,0
- @june dot dark 130,10000 at=131.5,11900 ;; June: $10,000
small Across: modified AGI, in thousands. Up: the most rental loss that can come off other income.
```

But Congress made an exception for small landlords. If you qualify, up to $25,000 of rental losses can come off your salary, or anything else. [c1] You need to own at least 10% of the place. [c2] And you need to take part in running it, by approving the tenants, and setting the rent. That's a much lower bar than 500 hours. You can even have a manager. [c3] And it's not for a married person who files separately, unless the two of you lived apart all year. June passes all three. [chart] Then comes the part that gets tested. The allowance depends on your income. [flat] Up to $100,000, you get all $25,000. [fall] Above that, you lose 50 cents of it for every extra dollar. [zero] And at $150,000, it's gone. These numbers don't go up with inflation, so they're worth knowing. [june] Suppose that June's income is $130,000. She's $30,000 over, so she loses half of that, $15,000. That leaves $10,000. Her loss is $18,000, so $10,000 comes off, and $8,000 waits.

## Your turn with a couple (try)

```screen
# How much can Ona and Reed deduct?
[left 62]
table A joint return for 2026 | Amount
- @f1 Loss on her rental house | $20,000
- @f2 Loss on his rental condo | $20,000
- @f3 Modified AGI, together | $116,000
- @f4 Passive income | $0
[right]
countdown
--- @work
# A couple shares one allowance
table | Ona and Reed
- @g1 The allowance | $25,000
- @g2 Less: half of $16,000 | (8,000)
- (total) @g3 They deduct | $17,000
- @g4 It waits | $23,000
--- @apart
# Living apart, each one gets half
table | Most people | Apart all year, filing separately
- @m1 The allowance | $25,000 | $12,500
- @m2 It starts to shrink at | $100,000 | $50,000
- @m3 It is gone at | $150,000 | $75,000
```

Now try it with two people. Ona and Reed are married, and they file together. [f1] She has a rental house that lost $20,000. [f2] He has a condo that lost $20,000. They each run their own. [f3] Together, their modified AGI is $116,000, [f4] and they have no passive income. [stop] Stop the video here, and work it out. [pause 8] [work] Two people, and two rentals. How many allowances? One. It belongs to the return. [g1] So start with $25,000. [g2] They're $16,000 over, and half of that is $8,000. [g3] They deduct $17,000. [g4] Their losses add up to $40,000, so $23,000 waits. If you got $34,000, you gave them one each. What if they'd filed separately? If they lived together for even one day of the year, they'd get nothing. [apart] If they lived apart for the whole year, everything is cut in half. [m1] It's $12,500 each, [m2] shrinking from $50,000, [m3] and gone at $75,000.

## What sets it free (free)

```screen
# The waiting losses pile up
columns h=520 $
- @y1 gray 2026 | 8000
- @y2 gray 2027 | 16000
- @y3 gray 2028 | 24000
- @y4 green 2029, sold | 32000
--- @how
# Only one kind of sale sets them free
table June lets go of the duplex | The waiting losses
- @s1 Sells all of it to a stranger | All of them count now
- @s2 Sells it to her brother | They wait until he sells it
- @s3 Sells half of it | They wait, except against that gain
- @s4 Gives it to her niece | They go into the niece's basis
```

So June has $8,000 waiting. Say that every year goes the same way. [y1] [y2] After two years, it's $16,000, [y3] and then $24,000. They never expire. She can use them against passive income, if she ever has some. [y4] Then, at the end of 2029, she sells the duplex to a stranger, and everything is set free. All $32,000 can come off her salary, no matter how much she makes. By then, she knows for sure how much she's lost. [how] But it has to be the right kind of sale. [s1] It has to be all of it, to somebody who isn't related, and taxable. [s2] If she sells to her brother, the losses wait until he sells to a stranger. [s3] If she sells half, they wait, except for what they can take off the gain. [s4] And if she gives it away, nobody ever deducts them. They're added to her niece's basis. One more: if June dies, her last return gets only what's left after the step-up in basis.

## From the loss to the deduction (recap)

```screen
# How to work a passive loss
recap
- @r1 Is it a rental? | @r1 Passive, whatever the hours
- @r2 Is there passive income? | @r2 Use that first
- @r3 Does she help to run it? | @r3 Up to $25,000 of the rest
- @r4 Is her income over $100,000? | @r4 Take off half of the extra
- @r5 Did she sell all of it? | @r5 Everything counts
```

Here's how to work one. [r1] If it's a rental, it's passive, whatever the hours. [r2] Use any passive income first. [r3] If the owner helps to run it, let up to $25,000 of the rest through. [r4] If their income is over $100,000, take half of the extra off the allowance. [r5] And if they sold the whole thing to a stranger, everything that's been waiting counts now.

## Your turn (question)

Here's one from the book. Carla has a rental house, and she does everything that she needs to do for the allowance. So the question is only how much of it she has left. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Shrink the allowance, and not the loss
[left 60]
table Carla | Amount
- @a Income over $100,000 | $12,000
- @b The allowance | $25,000
- @c Less: half of $12,000 | (6,000)
- (total) @d What she can deduct | $19,000
- @e Her loss is $28,000, so this waits | $9,000
[right]
answers
- @x1 $0 ;; No allowance
- @x2 $9,000 ;; The part that waits
- @ok $19,000
- @x3 $25,000 ;; Never shrank it
```

[a] Carla's income is $12,000 over the line. [b] She starts with $25,000, [c] and loses half of that $12,000. That's $6,000, [d] so her allowance is $19,000. [e] Her loss is bigger than that, so she deducts $19,000, and $9,000 waits. [ok] So it's $19,000. [x1] If you got $0, you stopped at the word passive. She owns the house, and she picks the tenants, so she gets the allowance. [x2] $9,000 is the part that waits. [x3] And $25,000 is the allowance at $100,000 or less.

## Where to go next (outro)

So the next time a landlord tells you how many hours they worked, ask what their income is. [links] The full chapter is free on cpabear.com, along with practice questions on every kind of loss. [next] In the next video, we have taxable income, and now we'll figure the tax. You'll see how the brackets stack up, and why capital gains sit on top. [date] See you there.
