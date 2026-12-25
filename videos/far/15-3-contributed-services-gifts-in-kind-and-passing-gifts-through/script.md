---
number: 15.3
title: Contributed services, gifts in kind, // and passing gifts through
subtitle: When a gift is not money, or not yours
bear: watering-can
---

## Ten thousand hours (hook)

```screen
# A year of help at Polar Food Bank
table Who gave their time | Hours | In the books
- @v Volunteers, sorting food | @v 10,000 | @zero! **$0**
- @e An electrician, wiring a freezer room | @e 10 | @nine! **$900**
big @q Why does the smaller gift count?
```

Last year, [v] volunteers gave Polar Food Bank 10,000 hours of their time, sorting canned food. [e] An electrician gave it ten, wiring a new freezer room, a job that normally costs $900. One of those gifts is in the books, and the other one isn't there at all. [nine] It's the ten hours that count, at $900. [zero] For the 10,000 hours, there's no entry. [q] Why does the smaller gift count? [title] In this video, you'll learn when donated time goes in the books, how to value things like food and free space, and what happens when a gift was meant for somebody else.

## When time counts (services)

```screen
# There are only two ways in
buckets
- @t1 It creates or improves an asset ;; A nonfinancial one, such as a building
  - @t1b The freezer room qualifies
- @t2 It is skilled work ;; All three have to be true
  - @c1 The work takes special skills
  - @c2 The person has those skills
  - @c3 The food bank would have to buy it
text @else Anything else: **no entry**
--- @try
# Same lawyer, different answer
table Who helps | In the books?
- @w1 Volunteers sort food for 10,000 hours | @a1! **No entry**
- @w2 A lawyer reviews a lease for 5 hours | @a2! **$1,500**
- @w3 The same lawyer sorts food for 5 hours | @a3! **No entry**
--- @entry
# Record it at fair value, as revenue
journal Donated services
- @j1 Dr Freezer room | 900
- @j2 Dr Legal expense | 1,500
- @j3 Cr Contribution revenue | 2,400
note @hours Volunteers' hours in a question ;; They usually come with an hourly rate. Leave them out.
```

There are only two ways for donated time to get into the books. [t1] The first is that it creates or improves an asset, like a building. [t1b] The electrician's wiring is part of the freezer room, so it counts. [t2] The second is that it's skilled work, and that takes three things. [c1] The work needs special skills. [c2] The person doing it has those skills. [c3] And the food bank would normally have to pay for it if nobody gave it. [else] If it doesn't pass either way, there's no entry, however helpful it was. [try] So try these. [w1] The volunteers. [a1] No special skills, and no asset. No entry. [w2] A lawyer reviews the food bank's lease. [pause 1.5] [a2] That counts. She normally charges $300 an hour, so five hours are worth $1,500. [w3] Then she stays to sort food. [pause 1.5] [a3] No entry. She has special skills, but sorting food doesn't take any. [entry] When it counts, record it at fair value, and record both sides. [j1] The wiring is part of an asset. [j2] The legal work is an expense. [j3] And the credit is contribution revenue. [hours] The exam will hand you the volunteers' hours, with a rate, and hope that you multiply them. Don't.

## Food and free space (kind)

```screen
# Use what it is worth, not what it cost
stack max=60000 A free warehouse for a year
- @rent green 60000 $60,000 ;; What the same space rents for
stack max=60000 What it costs the owner
- @cost gray 25000 $25,000 ;; Depreciation and taxes
text @worth The gift is the rent that the food bank does not have to pay
--- @d1
# Free rent is still an expense
journal Free use of the warehouse, Year 1
- @d1 Dr Rent expense | 60,000
- @d2 Cr Contribution revenue | 60,000
list
- @net Net assets do not change
- @real But the statements show what it takes to run the food bank
--- @food
# Gifts in kind get a line of their own
journal Donated food
- @f1 Dr Inventory | 10,000
- @f2 Cr Contribution revenue | 10,000
buckets
- @line On the statement of activities
  - @line2 Apart from gifts of cash
- @notes In the notes
  - @notes2 Broken down by category
```

Now gifts that you can use. A company lets the food bank use a warehouse for free, all year. What's that worth? [rent] The same space rents for $5,000 a month, so it's $60,000. [cost] The owner's own costs are only $25,000. Ignore them. [worth] The gift is the rent that the food bank doesn't have to pay, not what the space costs the donor. [d1] So debit rent expense for $60,000, [d2] and credit contribution revenue for the same amount. [net] Net assets don't change, [real] but now the statements show what it really takes to run the food bank. [food] Donated food works the same way, at fair value. [f1] Say that it's worth $10,000. Debit inventory, [f2] and credit contribution revenue. If it's handed out right away, the debit can go straight to expense. [line] And gifts like these, called gifts in kind, get their own line on the statement of activities, [line2] apart from gifts of cash. [notes] The notes break them down [notes2] by category.

## Art can stay off the books (art)

```screen
# A museum can leave its collection off the books
list numbers
- @m1 It is held for the public to see, or for education or research
- @m2 It is protected and cared for
- @m3 Money from selling a piece buys other pieces, // or cares for the ones it has
text @m4 If it elects this: **no asset, and no revenue**
```

There's one exception you should know, and it's for collections, like art in a museum. The museum doesn't have to put a donated painting on its books if three things are true. [m1] The collection is there for the public, or for education or research. [m2] It's protected and looked after. [m3] And when the museum sells a piece, the money has to go to new pieces, or to caring for the ones it has. [m4] Then it can choose to record no asset, and no revenue.

## Somebody else's gift (pass)

```screen
# Whose contribution is it?
svg h=420
<g data-at="d1"><g class="icon" transform="translate(128 30) scale(5.4)" style="stroke-width:0.93"><path d="M10 12h4" /><path d="M10 8h4" /><path d="M14 21v-3a2 2 0 0 0-4 0v3" /><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /></g><text x="192" y="240" text-anchor="middle" style="font-weight: 500">Panda Industries</text><text x="192" y="288" text-anchor="middle" class="ax">The donor</text></g>
<g data-at="d2"><path d="M330 96H684M666 82L684 96L666 110" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round" /><text x="506" y="66" text-anchor="middle">$50,000</text><g class="icon" transform="translate(776 30) scale(5.4)" style="stroke-width:0.93"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><text x="840" y="240" text-anchor="middle" style="font-weight: 500">Polar Food Bank</text><text x="840" y="288" text-anchor="middle" class="ax">The recipient</text></g>
<g data-at="d3"><path d="M978 96H1326" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-dasharray:14 12" /><path d="M1314 82L1332 96L1314 110" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round" /><text x="1154" y="66" text-anchor="middle">Pass it on</text><g class="icon" transform="translate(1424 30) scale(5.4)" style="stroke-width:0.93"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></g><text x="1488" y="240" text-anchor="middle" style="font-weight: 500">Koala Shelter</text><text x="1488" y="288" text-anchor="middle" class="ax">The beneficiary</text></g>
text @who The food bank has the cash. Does it have **revenue**?
--- @two
# Two questions decide it
flow
- @v Can the food bank redirect it? ;; Variance power, from the donor | @vy Yes > Contribution revenue
- @i Are the two financially interrelated? ;; Influence, and an ongoing interest | @iy Yes > Contribution revenue | No
- @n (end) No to both: it is an agent, with a liability
```

Now the last kind. [d1] Panda Industries writes a check for $50,000 [d2] to Polar Food Bank, and says, [d3] "Please pass this on to Koala Shelter." [who] The cash is in the food bank's account. But does it have $50,000 of revenue? Two questions decide it. [two] The first is about power. [v] Did the donor say that the food bank can send the money to somebody else, if it wants to? That's called variance power. [vy] With it, the food bank decides where the money goes, so it's the food bank's contribution. [i] The second is about the two charities. Are they financially interrelated? That takes two things. One can influence the other's decisions, and one has an ongoing economic interest in the other's net assets. [iy] If so, it's the food bank's contribution, too. [n] If the answer is no both times, the food bank is just an agent. It's holding the shelter's money, so it records the cash, and a liability to the shelter.

## Both sides of the gift (sides)

```screen
# What each side records
table | Polar Food Bank | Koala Shelter
- @s1 Neither | @s1f **Liability** | @s1k Receivable and // contribution revenue
- @s2 Variance power | @s2f Contribution revenue | @s2k Nothing
- @s3 Interrelated | @s3f Contribution revenue | @s3k An interest in the food // bank's net assets
note @trap If Panda keeps the power to redirect it ;; @mind Then Panda has not given it away yet, and nobody has a contribution.
```

So what does the shelter do? It's the mirror image. [s1] With neither one, [s1f] the food bank has a liability, [s1k] and the shelter records a receivable and contribution revenue, even before the cash gets there. [s2] With variance power, [s2f] it's the food bank's revenue, [s2k] and the shelter records nothing. It might never see the money. [s3] And if the two are interrelated, [s3f] the food bank has the contribution, [s3k] and the shelter reports an interest in the food bank's net assets. [trap] Watch who holds the power, though. Variance power belongs to the food bank. [mind] If it's Panda that can still change its mind, then Panda hasn't really given the money away, so neither charity has a contribution.

## The whole thing on one screen (recap)

```screen
# What did the food bank get?
recap
- @r1 Ordinary volunteers | @r1b No entry
- @r2 Skilled work, or work on an asset | @r2b Revenue, at fair value
- @r3 Goods, or free space | @r3b Revenue, at fair value
- @r4 Money to pass on | @r4b A liability, with two exceptions
```

Here it is on one screen. [r1] Ordinary volunteers, [r1b] no entry. [r2] Skilled work that it would have to buy, or work that improves an asset, [r2b] is revenue, at fair value. [r3] So are goods, and free space, [r3b] at what they're worth to the food bank. [r4] And money to pass on [r4b] is a liability, with two exceptions: variance power, and two charities that are interrelated.

## Your turn (question)

Now you try one from the book. Kodiak gives money to Bruin Community Foundation, but it's meant for Polar University. Ask the two questions, and then find the answer. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The foundation is only an agent
[left 45]
table Bruin and the $150,000 | 
- @f1 Can it redirect the gift? | @f1n No
- @f2 Are the two interrelated? | @f2n No
text @f3 No to both: it is an **agent**
[right]
answers
- @ok As a liability to Polar University
- @x1 As contribution revenue with donor restrictions ;; It is not the foundation's gift
- @x2 As contribution revenue without donor restrictions ;; Not the foundation's to spend
- @x3 In the notes only, with no amounts recognized ;; It has the cash, so it has to record it
```

[f1] Can the foundation send the money somewhere else? [f1n] No. Kodiak didn't give it that power. [f2] Are the foundation and the university financially interrelated? [f2n] No. [f3] That's no both times, so the foundation is an agent. [ok] It debits cash, and credits a liability to Polar University, for $150,000. Now the wrong answers. [x1] Revenue with donor restrictions is the tempting one, because the money is for scholarships. But that restriction belongs to the university's gift, not the foundation's. [x2] Revenue without restrictions would mean that the foundation could spend it. [x3] And it can't just go in the notes. The foundation has the cash, so both the cash and the liability have to be on its books.

## Where to go next (outro)

So before you record a gift, ask what it is, and whose it is. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll build a whole statement of activities, and see how one mailing can change what a charity says it spends on its mission. [date] See you there.
