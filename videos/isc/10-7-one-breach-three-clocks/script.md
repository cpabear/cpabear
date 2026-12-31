---
number: 10.7
title: One breach, // three clocks
subtitle: Who you have to tell, and how long you've got
bear: hourglass
question: MCQ-ISC-00584
---

## Ten o'clock on Monday (hook)

```screen
# Who has to be told, and by when?
[left 52]
image @img alarm-watch 1:1 w=430
[right]
note @h1 Records ;; 2,600 patients
note @h2 Cards ;; Copied as people typed them
```

It's Monday, March 1, at 10 in the morning. [img] Grizzly Health is a hospital system in Illinois, and it's just found out that somebody's been inside its patient website. [h1] They could read the records of 2,600 patients. [h2] And on the page where you pay your bill, they were copying card numbers while people typed them in. Everybody in that office wants to know one thing. Who do we have to tell? Do we start calling now, or do we wait until we know what happened? [title] In this video, we'll find out who has to be told, what starts each clock, and which one runs out first.

## Whose data is it? (who)

```screen
# One breach comes under three sets of rules
svg h=500
<g data-at="n1" data-fx="fade"><text x="210" y="62" text-anchor="middle" font-weight="500" style="font-size:72px">2,100</text><text x="210" y="124" text-anchor="middle" class="ax">Illinois</text></g>
<g data-at="n2" data-fx="fade"><text x="590" y="62" text-anchor="middle" font-weight="500" style="font-size:72px">380</text><text x="590" y="124" text-anchor="middle" class="ax">Indiana</text></g>
<g data-at="n3" data-fx="fade"><text x="970" y="62" text-anchor="middle" font-weight="500" style="font-size:72px">120</text><text x="970" y="124" text-anchor="middle" class="ax">Ireland</text></g>
<g data-at="n4" data-fx="fade"><text x="1430" y="62" text-anchor="middle" font-weight="500" style="font-size:72px">Cards</text><text x="1430" y="124" text-anchor="middle" class="ax">Copied at the checkout</text></g>
<g data-at="l1" data-fx="fade"><path d="M60 182V200H1120V182" fill="none" stroke="var(--text)" stroke-width="5" stroke-linecap="round" /><text x="590.0" y="252" text-anchor="middle" font-weight="500">HIPAA</text><text x="590.0" y="298" text-anchor="middle" class="ax">Health records at a U.S. hospital</text></g>
<g data-at="l2" data-fx="fade"><path d="M820 372V390H1120V372" fill="none" stroke="var(--text)" stroke-width="5" stroke-linecap="round" /><text x="970.0" y="442" text-anchor="middle" font-weight="500">GDPR</text><text x="970.0" y="488" text-anchor="middle" class="ax">People in Europe</text></g>
<g data-at="l3" data-fx="fade"><path d="M1220 182V200H1640V182" fill="none" stroke="var(--text)" stroke-width="5" stroke-linecap="round" /><text x="1430.0" y="252" text-anchor="middle" font-weight="500">PCI DSS</text><text x="1430.0" y="298" text-anchor="middle" class="ax">A contract to take cards</text></g>
```

Before you look at any clock, ask whose data it is. [n1] 2,100 of these patients live in Illinois, [n2] and 380 live in Indiana. [n3] And there are 120 in Ireland. Grizzly's doctors give them second opinions by video, and they pay in euros. [l1] All of them are patients of a U.S. hospital, so HIPAA covers all of the records. [l2] The ones in Ireland are in Europe, too, and Grizzly went there to find them. So for those 120, there's also the GDPR. [n4] Then there are the cards. [l3] Grizzly signed a contract to take cards, so it has to follow PCI DSS. That's three sets of rules, and each one has its own idea of who should hear about it.

## The short one (gdpr)

```screen
# The GDPR gives you 72 hours
[left 64]
blocks 72 ;; Monday, 10:00 a.m. | Thursday, 10:00 a.m.
- @b1 green 72
note @b2 Tell the authority ;; Within 72 hours of becoming aware
note @b3 Tell the patients ;; Without undue delay, when the risk to them is high
[right]
image privacy-shredder-vault 1:1 w=390
```

The GDPR's is the short one. You have 72 hours. [b1] That's hours, and not working days, so it's Thursday, March 4, at 10 in the morning. What starts it? It isn't when the attack began. It's when you become aware of it. [b2] And who has to be told? The supervisory authority. In Ireland, that's the Data Protection Commission. You could skip that only if the breach is unlikely to be a risk to anybody, and these are health records. [b3] When the risk to people is high, you have to tell them as well, without undue delay. But what if it's Wednesday night, and you still don't know how they got in? You tell the authority what you know, and you send the rest when you've got it. The law lets you do it in pieces. It doesn't let you wait until you've got them all.

## The long one (hipaa)

```screen
# HIPAA gives you 60 days, at the most
[left 68]
table Who hears about it | <Why | When
- @p1 Each patient | <All 2,600 of them | @p1b By April 30
- @p2 HHS | <500 people or more | @p2b At the same time
- @p3 The media in Illinois | <More than 500 in one state | @p3b By April 30
- @p4 The media in Indiana | <Only 380 | @p4b No need
[right]
image sql-table-join 1:1 w=340
```

HIPAA's is longer. [p1] You have to tell each patient, without unreasonable delay, [p1b] and no later than 60 days after you discover the breach. That's Friday, April 30. Is 60 days what you're aiming for? No. That's the outside limit. If you've got everything that you need on day 10, you send the letters on day 10. [p2] Then there's the Department of Health and Human Services, or HHS. This breach has 500 people in it, or more, [p2b] so HHS hears at the same time as the patients. [p3] And then you count again, one state at a time. If it's more than 500 people in one state, you have to tell the news there. Illinois has 2,100, [p3b] so yes. [p4] Indiana has 380. [p4b] So those patients get their letters, but nobody has to call the newspaper.

## If it were smaller (small)

```screen
# Under 500, only the government can wait
buckets h=180
- @s1 ![two-key-encryption] 500 people or more
  - @s1 The patients ;; Within 60 days
  - @s2 HHS ;; At the same time
- @s3 ![siem-log-radar] Fewer than 500
  - @s3 The patients ;; Within 60 days
  - @s4 HHS ;; ==@s5 Within 60 days after the year ends==
note @s6 Encrypted, and the key's safe? ;; Then HIPAA asks for no notice at all
```

What if it had been only 200 patients? [s1] We've done the big one. The patients within 60 days, [s2] and HHS at the same time. [s3] For a small one, nothing changes for the patients. It's still 60 days, because it's their record, and it doesn't matter how many others there were. [s4] But HHS doesn't want a call about each small one. You keep a list, [s5] and you send it within 60 days after the end of the calendar year. So the number 500 changes when you tell the government. It doesn't change when you tell the patient. [s6] And all of this is for records that somebody could read. If they're encrypted, and nobody got the key, HIPAA doesn't ask you to tell anybody.

## The one with no date (cards)

```screen
# PCI DSS tells you to have a plan
[left 64]
note @c1 No deadline ;; For telling the people whose cards they were
note @c2 A response plan ;; It has to say who tells the card brands and the bank
note @c3 A question about the page ;; Who checks the scripts that run on it?
[right]
image card 1:1 w=390
```

And the cards? [c1] PCI DSS doesn't set any deadline for telling the people whose cards they were. It isn't a law, and it's between Grizzly and its bank. [c2] What it wants is a plan, made before any of this, that includes telling the card brands, and the bank that handles Grizzly's card payments. So on Monday, Grizzly opens the plan, and it calls the bank. How fast? As fast as its plan says, and its contract. [c3] And the bank will have a question. PCI DSS says that you have to manage what runs on your payment page. So how did somebody else's script get there?

## All three at once (three)

```screen
# They start together, and only one ends this week
svg h=560
<g data-at="start" data-fx="fade"><text x="380" y="34" class="ax">Monday, March 1, 10:00 a.m.</text></g>
<g data-at="z1" data-fx="fade"><text x="0" y="104" font-weight="500">GDPR</text><text x="0" y="150" class="ax">72 hours</text><bar x="380" y="66" width="62" lines="6" class="green" /><text x="478.0" y="118">Thursday, March 4, 10:00 a.m.</text></g>
<g data-at="z2" data-fx="fade"><text x="0" y="294" font-weight="500">HIPAA</text><text x="0" y="340" class="ax">60 days</text><bar x="380" y="256" width="1240" class="gray" /><text x="1620" y="390" text-anchor="end">Friday, April 30</text></g>
<g data-at="z3" data-fx="fade"><text x="0" y="484" font-weight="500">PCI DSS</text><text x="0" y="530" class="ax">No days given</text><text x="380" y="508">As fast as your own plan and your bank say</text></g>
```

So here they are, all on the same scale. They all start on Monday, at 10. [z1] The GDPR's clock is this long. It's done on Thursday. [z2] HIPAA's is this long. [z3] And PCI DSS doesn't give you a number. So on Monday, which call do you make first? If somebody in the room says, we've got 60 days, they're thinking of the wrong clock.

## A week earlier (earlier)

```screen
# What if somebody already knew?
[left 60]
list plain
- @e1 Monday, February 22 ;; A billing clerk sees a stranger in the records, and tells her manager
- @e2 The manager's on vacation
- @e3 Monday, March 1 ;; The privacy office finds out
[right]
countdown When does HIPAA's clock start?
image filing-cabinet 1:1 w=280
--- @done
# The hospital knew when the clerk knew
timeline 0..67 pad=240
- @f1 0 Feb 22 ;; The clerk knows
- @f2 7 ^ March 1 ;; The privacy office knows
- @f3 60 April 23 ;; The real last day
- @f4 67 ^ April 30 ;; Seven days too late
- @f1 span green 0..60 60 days
```

Now change one thing. [e1] Say that a week before, on February 22, a clerk in the billing office noticed a stranger opening patients' records. She told her manager. [e2] And her manager was on vacation. [e3] So the privacy office didn't hear about it until March 1. When does HIPAA's clock start? [stop] Stop the video, and decide. [pause 8] [done] [f1] It started on February 22. HIPAA says that the hospital knows whatever anybody who works there knows. The only person who doesn't count is the one who did it. [f3] So the 60 days run out on April 23. [f2] The privacy office thinks that it has until April 30, [f4] and that's a week too late. It also counts from the day that you would've known, with reasonable diligence. So nobody gets extra time for not looking. If you're auditing this, don't ask when it got to the privacy office. Ask who saw it first.

## Three clocks (recap)

```screen
# What starts it, and who hears
table  | <It starts when | <The authority | <The people
- @r1 GDPR | <You're aware | <72 hours | <Without undue delay
- @r2 HIPAA | <Anybody there knew | <500 or more: same time | <60 days, at the most
- @r3 PCI DSS | <Your plan says so | <Card brands, bank | <No deadline
```

So here are all three. [r1] For the GDPR, it's 72 hours from when you're aware, and it's the authority that you tell. People hear without undue delay, if the risk to them is high. [r2] For HIPAA, it's 60 days at the most, from when anybody there knew or should have known. HHS hears at the same time, if it's 500 or more. [r3] And for PCI DSS, it's whatever your plan says. There are others, like state laws, and your insurer. But the two that the exam's references cover are the GDPR and HIPAA, so learn those dates.

## One from the book (question)

Here's one from the chapter. It's a health plan, and the date's in March. Look at how many people there are, and at who the question's asking about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 300 people, and it asks about HHS
[left 38]
note @w1 How many? ;; 300, so fewer than 500
note @w2 Who's being told? ;; ==@w3 HHS, and not the patients==
image policy-office 1:1 w=260
[right]
answers
- @x1 Within 72 hours after discovering the breach ;; That's the GDPR
- @x2 Within 30 days after discovering the breach ;; That's from other U.S. rules
- @x3 Within 60 days after discovering the breach ;; That's for the 300 people
- @ok Within 60 days after the calendar year ends
```

[w1] There are 300 people, so it's a small one. [w2] And the question's about HHS, [w3] and not about the patients. [ok] So it goes on the list, and the list goes in within 60 days after the year ends. [x3] The one to be careful with is 60 days after discovering it. That's a real deadline, and it's for the 300 people. It'd be HHS's deadline, too, if there were 500 of them. [x1] The 72 hours is the GDPR's. [x2] And 30 days comes from rules for certain financial companies, and not from HIPAA.

## Where to go next (outro)

So when somebody says, we've got 60 days, ask who for, and since when. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, there's an attack in the middle of the night, and a plan that says what to do about it. We'll put the plan's hours next to the real ones. [date] See you there.
