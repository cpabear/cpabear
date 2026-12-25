---
number: 6.6
title: Intangible assets: // recognize, amortize, impair
subtitle: Things you own but can't touch
bear: idea
links: Intangible Assets: the chapter, practice questions, and a simulation
---

## Same spending, different asset (hook)

```screen
# Both companies spent $160,000 on a patent
stack max=160000 On Bear Co.'s balance sheet
- @b green 160000 $160,000
stack max=160000 On Cub Co.'s balance sheet
- @c green 10000 $10,000
- @gone (hatch) 150000
big @why Cub invented its patent. Bear bought one.
```

Bear Co. and Cub Co. each have a patent, and each of them spent $160,000 to get it. Now look at the balance sheets. [b] Bear shows its patent at $160,000. [c] Cub shows its patent at $10,000. [gone] The other $150,000 isn't there at all. And nobody made a mistake. So where did it go? [why] The difference is that Cub invented its patent, and Bear bought one. [title] In this video, you'll learn when an intangible asset goes on the books, how it comes off, and what happens when it loses value.

## Buy it or build it (source)

```screen
# Buying makes an asset, and building mostly does not
table | Bear bought it | Cub built it
- @r1 Paid to the inventor | $150,000 |
- @r2 Work in its own lab | | @r2b Expense
- @r3 Legal fees to register it | @r3a 10,000 | $10,000
- @tot (total) On the books | $160,000 | $10,000
note @why Why the lab work is not an asset ;; It is hard to separate from the cost of running the business.
```

Start with Bear. [r1] It paid an inventor $150,000, in a real deal, so there's no doubt about the cost. [r3a] It also paid $10,000 of legal fees to register the patent. A cost to get the asset ready is part of the asset, so Bear records all of it. Now Cub. [r2] It spent its $150,000 in its own lab, on salaries and materials. [r2b] That's research and development, so it's an expense right away. [why] Why? When you build something like this inside a company, it's hard to separate its cost from the cost of just running the business. [r3] But the legal fees are different. They bought one thing that you can point to: the legal right. So Cub records those, [tot] and nothing else.

## Sorting the costs (sort)

```screen
# The same idea sorts everything else
table | Asset | Expense
- @a1 A customer list | You buy it | @a2 You build it
- @b1 A patent lawsuit | You win | @b2 You lose
- @c1 A new office | | @c2 The cost to open it
- @d1 Your own brand | | @d2 Always
```

Once you have that idea, you can sort almost anything. [a1] A customer list? If you buy it from somebody, it's an asset. [a2] If you build it yourself, with ads and phone calls, it's an expense. [b1] What about a lawsuit to defend your patent? If you win, the legal costs go into the patent, because they protected a right that still has value. [b2] If you lose, they're an expense, and you write off the patent too. [c1] The cost of opening a new office is a start-up cost. [c2] That's always an expense, even though it feels like it should last. [d1] And a brand that you built yourself? [d2] It could be the most valuable thing you have, and it still never goes on your books.

## How long will it last? (life)

```screen
# A patent runs out, so Bear amortizes it
timeline 0..16 pad=60
- @leg 0 Bought
- @leg 16 Year 16
- @use 8 Year 8
- @use span green 0..8 Amortize it
- @old span gray 8..16 Still legal, but out of date
eq @e1 $160,000 | @e1 ÷ 8 years | @e2 **= $20,000 a year**
journal Each year
- @j1 Dr Amortization expense | 20,000
- @j2 Cr Accumulated amortization (patent) | 20,000
--- @mark
# A trademark may never run out
[left 60]
chart h=600 x=0..8 y=0..160000:40000 $ xt="0 Bought, 4 Year 4, 8 Year 8"
- @pat line green 0,160000 8,0 at=1.9,140000 ;; Patent
- @tm line gray 0,80000 8,80000 at=5.6,92000 ;; Trademark
- @same dot dark 4,80000
[right]
text @tm2 **No limit in sight** // It can be renewed again and again, for very little.
text @no **Nothing to spread** // With no end, there is no amortization.
```

Now, how does it come off the books? That depends on how long it lasts. [leg] Bear's patent has 16 years of legal life left. [use] But Bear thinks that the technology will be out of date in eight. So use the shorter one, eight years, [old] because after that, the patent doesn't bring in any money. [e1] $160,000 over eight years [e2] is $20,000 a year. There's usually no residual value, so you spread the whole cost. [j1] Debit amortization expense, [j2] and credit accumulated amortization. [mark] Bear also bought a trademark, for $80,000. [tm2] It can renew it over and over, for very little, so nothing limits how long it'll last. We call that an indefinite life. [tm] And its line is flat. [no] There's no end date, so there's nothing to spread the cost over. [pat] The patent goes down every year, [same] and after four years, both of them are on the books at $80,000.

## Same drop, two answers (test)

```screen
# Step one: does the cash cover the carrying amount?
[left 62]
chart h=600 x=0..12 y=0..120000:40000 $ xt="0 Now, 4 Four years, 12 Twelve years"
- @bk hline gray 80000 On the books
- @p1 line green 0,0 4,90000
- @p2 dot green 4,90000 at=2.2,104000 ;; Patent
- @t1 line dark 0,0 12,120000 at=8.4,64000 ;; Trademark
[right]
text @p2 **Patent** // $90,000 covers $80,000, so there is no loss.
text @skip **Trademark** // It never stops, so it nearly always passes. Skip this step.
--- @fv
# Now both are worth only $70,000
table End of Year 4 | Patent | Trademark
- @fv On the books | $80,000 | $80,000
- @fv1 Fair value | 70,000 | 70,000
- @l1 (total) Impairment loss | $0 | @l2! $10,000
note @still The trademark is still not amortized ;; A loss does not give it an end date.
text @endd If something else does, test it, and then amortize it.
```

That's when a competitor shows up, and both of them lose value. For the patent, you run the same test that you use for a machine. Step one, can Bear get its money back? [bk] It has to cover $80,000. [p1] Bear expects cash from the patent for four more years, [p2] and it adds up to $90,000, undiscounted. That covers it, so stop there. No loss. Now try that on the trademark. [t1] Its cash has no end. It might come in slowly, but if you wait long enough, it nearly always gets over the line. [skip] So the test would tell you nothing, and you skip it. For the trademark, you go straight to fair value. [fv] Both are on the books at $80,000, [fv1] and both are worth $70,000 today. [l1] The patent already passed, so its loss is zero. [l2] The trademark takes a loss of $10,000. [still] After that, it's on the books at $70,000, and it still isn't amortized. A loss doesn't give it an end date. [endd] If something else does, you test it one more time, and then you amortize it over the years it has left.

## When the patent fails (fail)

```screen
# With worse news, the patent fails step one
[left 54]
chart h=600 x=0..8 y=0..160000:40000 $ xt="0 Bought, 4 Year 4, 8 Year 8"
- @old line gray 0,160000 4,80000
- @drop line dark 4,80000 4,48000
- @new line green 4,48000 8,0 at=4.9,52000 ;; $12,000 a year
[right]
table Patent | Year 4
- @b1 On the books | $80,000
- @b2 Cash it will bring in | 60,000
- @b3 Fair value | 48,000
- @loss (total) Impairment loss | $32,000
text @up It never goes back up.
```

What if the news had been worse? [old] The patent's still at $80,000. [b1] But now, [b2] Bear expects only $60,000 of cash from it. That doesn't cover $80,000, so it fails step one. How big is the loss? [b3] For that, use the fair value, $48,000. [loss] The loss is $32,000. [drop] The line drops, and $48,000 is the new starting point. [new] With four years left, that's $12,000 a year from now on. [up] And if the patent recovers later, Bear can't write it back up.

## Goodwill (goodwill)

```screen
# Goodwill is the part you cannot point to
stack max=500000 Bear buys a whole business for $500,000
- @net gray 260000 $260,000 ;; Other net assets
- @br dark 140000 $140,000 ;; Patents and brand
- @gw green 100000 $100,000 ;; Goodwill
[left 50]
cap @pub Like the trademark
list tight
- @pub No amortization
- @pub2 Tested at least once a year
- @pub3 Never written back up
[right]
cap @priv Private companies
list tight
- @priv They can choose to amortize
- @priv2 Straight-line, 10 years or less
```

One intangible only shows up when you buy a whole business. Say that Bear pays $500,000. [net] First, it records everything that it can identify, at fair value. [br] That includes the patents, and even the brand that the other company built itself, because now somebody has paid for it. That comes to $400,000. [gw] The $100,000 that's left is goodwill. After that, [pub] it works like the trademark. There's no amortization, [pub2] a test at least once a year, [pub3] and no going back up. [priv] A private company has another choice. It can amortize its goodwill, [priv2] straight-line, over ten years or less.

## The two columns (recap)

```screen
# Ask how long it lasts, and the rest follows
table | Finite, like a patent | Indefinite, like a trademark
- @a Amortize it? | @a1 Yes, over the shorter life | @a2 No
- @t When to test | @t1 When something goes wrong | @t2 At least once a year
- @s The test | @s1 Cash first, then fair value | @s2 Fair value only
- @r Write it back up? | @r No | @r No
```

So here are the two columns. Ask how long it lasts, and the rest follows. [a] Do you amortize it? [a1] A patent, yes, over its legal life or its useful life, whichever is shorter. [a2] A trademark with no end, no. [t] When do you test it? [t1] The patent, when something goes wrong. [t2] The trademark, at least once a year, because no amortization is bringing it down. [s] And what's the test? [s1] For the patent, look at the cash first, and then the fair value. [s2] For the trademark, only the fair value. [r] And neither one ever goes back up.

## Your turn (question)

Now try one from the book. Panda Industries has four costs, and all of them could help it for years. But only one is an intangible asset. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda: only the legal fees
answers
- @x1 Salaries of engineers... ;; Research and development, so it is an expense
- @x2 Costs of a campaign... ;; A customer list that Panda builds is never an asset
- @ok Legal and filing fees... ;; They buy a legal right
- @x3 Costs of opening... ;; Start-up costs are an expense
```

Look for the cost that buys a right you can point to. [ok] That's the legal and filing fees. Panda developed the process itself, so the work behind it is an expense, but the cost of getting the patent is an asset. Now the others. [x1] The engineers' salaries are research and development. They're an expense, even if the product turns out to be a hit. [x2] The campaign builds a customer list. If Panda had bought that list from another company, it would be an asset. It's building its own, so it's an expense. [x3] And opening a sales office is a start-up cost. On the tax return, you can amortize part of it. In the financial statements, it's an expense right away.

## Where to go next (outro)

That's how intangibles go on the books, and how they come off. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about patents and software. [next] In the next video, we'll do the software. Some of what you pay for it is an asset, and some isn't, and when it runs in the cloud, there's a twist. [date] See you there.
