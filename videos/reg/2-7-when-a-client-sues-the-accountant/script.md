---
number: 2.7
title: When a client sues
subtitle: A broken promise, a careless mistake, and a lie
bear: coffee
links: Legal Duties and Responsibilities: the chapter, its practice questions, and a simulation
---

## How much can they get back? (hook)

```screen
# The return was two months late
[left 48]
image theater-lobby 4:3 ;; The lobby of a small movie theater; the owner, a bear cub in a bow tie, shows a letter from the IRS to an accountant holding a briefcase
[right]
table Cub's bill | Amount
- @t The tax | $50,000
- @p IRS penalties | 5,000
- @f Rosa's fee | 4,000
- (total) @s Total | $59,000
```

Cub Entertainment owns a small movie theater, and Rosa is its CPA. She promised to file its tax return by April 15. She filed it in June. [t] The tax on the return was $50,000, and that part was right. [p] But the IRS added $5,000 of penalties, because it was late. [f] And Cub had paid Rosa $4,000. [s] Now Cub is angry, and it wants all $59,000 back. How much will it get? It's a lot less than that. [title] In this video, you'll see three ways that a client can sue an accountant, what the client has to prove each time, and how much it can get.

## The promise (contract)

```screen
# A contract claim starts with the promise
[left 56]
doc Engagement letter ;; Rosa and Cub Entertainment
- @w The work | One tax return
- (hl@b) @d File by | April 15
- @fee The fee | $4,000
[right]
list ticks tight
- @e1 There was a contract
- @e2 Rosa broke it
- @e3 Cub lost money because of it
```

The first way is a broken promise. When Rosa took the job, she and Cub signed an engagement letter. [w] It says what the work is, [d] it says that she'll file by April 15, [fee] and it gives the fee. That letter is a contract. So Cub has to prove only three things. [e1] There was a contract, and here it is. [e2] Rosa broke it. [b] She promised April 15, and she filed in June. It doesn't matter if she was busy, or sick, or usually very careful. A broken promise is enough. [e3] And the third thing is that Cub lost money because of it. That's the part that people get wrong.

## Only what the mistake cost (damages)

```screen
# Ask what Cub would have paid if she had been on time
table  | On time | In June | The mistake cost
- @t The tax | @t1 $50,000 | @t2 $50,000 | @t3 $0
- @f The fee | @f1 4,000 | @f2 4,000 | @f3 0
- @p Penalties | @p1 0 | @p2 5,000 | @p3 5,000
- (total) @s Cub can recover | | | $5,000
```

To find the loss, ask one question. What would Cub have paid if Rosa had kept her promise? [t] Take the tax. [t1] If she'd filed on time, it's $50,000. [t2] In June, it's still $50,000. [t3] So the tax isn't a loss. Cub owed it either way. [f] Now the fee. [f1] On time, Cub pays her $4,000, [f2] and in June, it's the same $4,000. [f3] No loss there, either. [p] That leaves the penalties. [p1] On time, there aren't any. [p2] In June, there's $5,000. [p3] Her mistake made that happen. [s] So out of the $59,000, Cub gets $5,000 back.

## A mistake needs four legs (negligence)

```screen
# A negligence claim stands on four legs
svg h=560
<path data-at="top" d="M140 140H1540" fill="none" stroke="var(--text)" stroke-width="10" stroke-linecap="round" />
<text data-at="top" x="840" y="96" text-anchor="middle">Rosa missed an election, and it cost Cub $9,000 more tax</text>
<g data-at="a"><path d="M250 146V360" fill="none" stroke="var(--green)" stroke-width="10" /><text x="250" y="424" text-anchor="middle" font-weight="500">Duty</text><text x="250" y="474" text-anchor="middle" class="ax">To be careful</text></g>
<g data-at="b"><path d="M640 146V360" fill="none" stroke="var(--green)" stroke-width="10" /><text x="640" y="424" text-anchor="middle" font-weight="500">Breach</text><text x="640" y="474" text-anchor="middle" class="ax">She wasn't</text></g>
<g data-at="c"><path d="M1040 146V360" fill="none" stroke="var(--green)" stroke-width="10" /><text x="1040" y="424" text-anchor="middle" font-weight="500">Cause</text><text x="1040" y="474" text-anchor="middle" class="ax">That led to the loss</text></g>
<g data-at="d"><path d="M1430 146V360" fill="none" stroke="var(--green)" stroke-width="10" /><text x="1430" y="424" text-anchor="middle" font-weight="500">Loss</text><text x="1430" y="474" text-anchor="middle" class="ax">$9,000</text></g>
```

The second way is a careless mistake, and the law calls it negligence. Let's change the story. This time, Rosa files on time. [top] But she misses an election that Cub clearly should have made, and it costs Cub $9,000 more in tax. The letter never said a word about elections. Cub can still sue, but it needs four things, like the legs of a table. [a] A duty. Rosa has to work with the skill and care of a reasonably competent tax preparer. [b] A breach. A competent one would have caught this, and she didn't. [c] A cause. Her mistake is what led to the extra tax. [d] And a real loss, $9,000. Notice that this time, the tax is a loss, because a careful CPA would have saved it.

## Take one leg away (missing)

```screen
# With one leg gone, there is no claim
svg h=460
<path d="M140 80L1540 189" fill="none" stroke="var(--text)" stroke-width="10" stroke-linecap="round" />
<g><path d="M250 160V380" fill="none" stroke="var(--quiet)" stroke-width="10" /><text x="250" y="444" text-anchor="middle">Duty</text></g>
<g><path d="M640 160V380" fill="none" stroke="var(--quiet)" stroke-width="10" /><text x="640" y="444" text-anchor="middle">Breach</text></g>
<g><path d="M1040 160V380" fill="none" stroke="var(--quiet)" stroke-width="10" /><text x="1040" y="444" text-anchor="middle">Cause</text></g>
<g data-at="fix"><text x="1430" y="330" text-anchor="middle" style="fill:var(--green-text)">No loss</text></g>
note @r How careful is careful? ;; Reasonably competent, ==@r2 not perfect==
```

Now change one fact. Say that Rosa finds the mistake while it can still be fixed. She files an amended return, and Cub gets every dollar back. [fix] There's no loss anymore, so there's no claim. She was careless, and it doesn't matter. It works the same way with any leg. If the extra tax came from something else, there's no cause. And if any competent preparer could have read the law the way she did, there's no breach. [r] Remember that the standard is a reasonably competent preparer. [r2] It isn't a perfect one, so a wrong answer alone doesn't prove anything.

## The same words, three ways (mind)

```screen
# In June, Rosa says, "I filed it in April"
table What was in her mind | What it is | More than the loss?
- @a She mixed up two clients | @a1 Negligence | @a2 No
- @b She had no idea, and didn't check | @b1 Constructive fraud | @b2 Treated like fraud
- @c She knew it wasn't true | @c1 Fraud | @c2 Yes, punitive damages
note @cap A limit on damages in the letter ;; Generally won't protect her from fraud
```

The third way is a lie. Go back to the late return. In June, Cub asks about it, and Rosa says, "I filed it in April." That's false. But what was in her mind? [a] Maybe she mixed up two clients. [a1] That's careless, so it's negligence. [c] Maybe she knew that it was still on her desk, and she said it so that Cub would stop calling. She lied about something that mattered, she wanted Cub to believe it, and Cub did, and lost money. [c1] That's fraud. [b] And there's a case in the middle. She had no idea, she could've checked in 10 seconds, and she didn't bother. That's a reckless kind of careless, called gross negligence. [b1] The name for that claim is constructive fraud, [b2] and the law treats it like fraud, even though she didn't mean to lie. Why does it matter? [a2] For negligence, Cub gets its loss. [c2] For fraud, a court can add punitive damages on top. [cap] And if the letter says that she never owes more than her fee, that limit generally won't protect her from fraud.

## When the client helped cause it (defense)

```screen
# Cub is 30% at fault for a $40,000 loss
stack max=40000 In most states, Cub gets $28,000
- @a green 28000 $28,000 ;; Rosa's 70%
- @b (hatch) 12000 $12,000 ;; Cub's own 30%
stack max=40000 In a few states, Cub gets nothing
- @c (hatch) 40000 $0 ;; Any fault of its own ends the claim
```

What if it's partly Cub's fault? Say there's a $40,000 loss, and the court finds that Cub gave Rosa the wrong ticket sales, so 30% of the fault is Cub's. It depends on the state. [a] Most of them use comparative negligence. [b] Cub loses its own 30%, and it can still get the other 70%, so $28,000. [c] A few use contributory negligence. There, if Cub is even a little at fault, it gets nothing. And Rosa has other defenses. She can show that one of the legs is missing, or that Cub waited too long to sue.

## Try one (try)

```screen
# How much can Koala get?
[left 60]
table tight Koala sues for negligence |
- @a Tax it owed anyway | $70,000
- @b Penalties from the mistake | $12,000
- @c Tax from a missed election | $8,000
- @d Koala's share of the fault | 10%
[right]
countdown
[full]
eq @w! ($12,000 + $8,000) | @w1! × 90% | @w2! = $18,000
```

Your turn. A different client, Koala, sues its CPA in a state with comparative negligence. [a] It wants back $70,000 of tax that it owed anyway, [b] $12,000 of penalties, [c] and $8,000 of tax from a missed election. [d] And 10% of the fault is Koala's. How much does it get? [stop] Stop the video here, and work it out. [pause 8] The $70,000 is out, because Koala owed it anyway. [w] The penalties and the election are real losses, so that's $20,000. [w1] Take 90% of it, [w2] and Koala gets $18,000.

## All of it on one screen (recap)

```screen
# Three ways a client can sue
recap
- @r1 A broken promise | @r1b Show the contract
- @r2 A careless mistake | @r2b Duty, breach, cause, and loss
- @r3 A lie | @r3b Punitive damages, and no cap
- @r4 How much | @r4b Only what the mistake cost
- @r5 The client's own fault | @r5b Less, or nothing
```

Here's all of it. [r1] For a broken promise, [r1b] show the contract. [r2] For a careless mistake, [r2b] you need duty, breach, cause, and loss. [r3] A lie [r3b] can bring punitive damages, and a cap won't stop it. [r4] The client gets [r4b] only what the mistake cost. [r5] And if the client was at fault, too, [r5b] it gets less, or nothing.

## Your turn (question)

Now one from the book. Kodiak Partners and its CPA were both careless, and the court has split the fault between them. Check which rule the state uses, and check whose share you're given. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Take off the client's own share
[left 50]
table tight
- @l The loss | $60,000
- @c Kodiak's share, 25% | (15,000)
- (total) @r Kodiak recovers | $45,000
[right]
answers
- @x1 $0 ;; Contributory negligence
- @x2 $15,000 ;; Kodiak's own share
- @ok $45,000 ;; The CPA's 75%
- @x3 $60,000 ;; Ignores Kodiak's fault
```

[l] The loss is $60,000. [c] The state uses comparative negligence, so Kodiak loses its own 25%, which is $15,000. [r] It gets the rest, [ok] $45,000. Now the others. [x1] Zero is what happens under contributory negligence, and that's not this state. [x2] $15,000 is the wrong share. It's what Kodiak has to carry, not what it gets. [x3] And $60,000 would be right if Kodiak had done nothing wrong.

## Where to go next (outro)

So before you decide who pays, ask what the mistake really cost. [links] The full chapter is free on cpabear.com, with practice questions, and a simulation on who can sue an accountant, and for what. [next] In the next video, it isn't the client who sues. It's a bank that read the CPA's work and lost money on it. We'll see who else can sue. [date] See you there.
