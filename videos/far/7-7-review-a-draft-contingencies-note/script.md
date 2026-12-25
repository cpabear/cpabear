---
number: 7.7
title: Simulation: review // a draft contingencies note
subtitle: Three losses, a gain, and a guarantee
bear: lantern
strip: Losses | A gain and a claim | Guarantee | Entries and proof
links: This simulation, another on contingencies, and the chapter
---

## Every amount is wrong (hook)

```screen
doc Entries recorded at December 31, Year 2 ;; Loxley Coatings
- @a Lawsuit over a hull coating | 650,000 loss
- @b Fines from the state | 250,000 loss
- @c Lawsuit by a former manager | 100,000 loss
- @d Jury award in a patent suit | 600,000 gain
- @e Guarantee of another company's loan | 40,000 expense
note @all Every one of these is wrong ;; Four of the five should not be here at all.
```

Loxley Coatings makes industrial paint, and it had a rough year. Here's what it recorded at the end of Year 2. [a] A customer is suing over a coating that failed. [b] The state is about to fine it. [c] A manager was fired, and sued. [d] There's good news, too. A jury awarded Loxley $600,000. [e] And it guaranteed another company's loan. Somebody put a number on each one, [all] and every number is wrong. Four of the five shouldn't be there at all. [title] In this video, we'll fix the note and the entries, and you'll see how to sort one of these out before the draft can mislead you.

## What is on the screen (view)

```screen
# The draft note is the task
[left 68]
shot exam-view.png
- @exh (until@open) box 36,400,1916,206
- @open (until@task) box 2008,228,940,1404
- @task (until@pass) box 184,1068,1580,624
- @pass box 182,1264,1584,116
[right]
list numbers
- @exh Three exhibits ;; Letter, memo, and entries
- @task The draft ;; Note 12
- @pass Passages to check ;; Eight, all underlined
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @close
# Keep it, delete it, or replace it
shot choices.png w=1240
- @orig (until@del) box 24,314,1522,58
- @del (until@rest) box 24,376,1522,58
- @rest box 24,438,1522,184
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits. [open] The one to know best is this letter from Loxley's lawyers. The others are a memo from management, and the entries you just saw. [task] In part 1, you correct the draft note. [pass] The underlined passages are the ones to check, and there are eight. [close] Click one, and you get a list. [orig] You can keep the original, [del] delete it, [rest] or pick a better one. Below the note, there's a part 2, with two journal entries.

## Answer the letter, not the draft (plan)

```screen
# Read both parts, and see how they fit together
table Part | What it asks for | How it fits
- @p1 1 | Eight passages in the note | What should have been recorded?
- @p2 2 | Two entries that correct the books | Undo what should not have been
--- @list
# Make your own list before you look at the draft
table tight Matter | ==@h1 How likely?== | ==@h2 Can it be estimated?==
- @m1 Kessock, hull coating | @m1 Probable | @m1b $400,000 to $900,000
- @m2 State fines | @m2 Probable | @m2b Not yet
- @m3 Ollinger, former manager | @m3 Reasonably possible | @m3b $100,000 to $250,000
- @m4 Torrance, patent suit | @m4 A gain, not a loss |
- @m5 Primer batch | @m5 No claim made |
- @m6 Marrow Lane | @m6 A guarantee |
```

Read both parts before you start. [p1] Part 1 asks what the note should say, so it makes you decide what should have been recorded. [p2] Part 2 corrects the books. So part 1 does most of the work. [list] Now, don't start with the draft. It sounds sure of itself, and it'll pull you along. Start with the lawyers' letter, and make a list. For each loss, ask the two questions: [h1] how likely is it, [h2] and can you estimate it? [m1] Kessock is probable, [m1b] with a range. [m2] The fines are probable, [m2b] but the lawyers can't estimate them. [m3] Ollinger is only reasonably possible, [m3b] with a range. [m4] Torrance is the company that the jury ruled against. That's a gain, so it gets a different rule. [m5] For the primer batch, nobody has made a claim, [m6] and Marrow Lane is a guarantee. One more thing to watch. There are a lot of dollar amounts in these exhibits. For each one, ask whose number it is.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
svg h=420 w=620
<g data-at="stop" data-fx="fade" data-hide="">
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--track)" stroke-width="16" />
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--green)" stroke-width="16" stroke-linecap="round" pathLength="1000" transform="rotate(-90 310 170)" style="stroke-dasharray:1000 1000" data-at="pause" data-fx="undraw" data-d="8" data-hide="" />
<path d="M284 124V216M336 124V216" stroke="var(--text)" stroke-width="22" stroke-linecap="round" />
<text x="310" y="376" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Stop the video</text>
</g>
```

Now it's your turn. [go] Open the simulation from the link below. [time] Give yourself about 20 minutes, [no] and finish both parts before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## One fix changes the next sentence (kessock)

```screen
strip 1
# Kessock: accrue the low end, and disclose the rest
stack @rng max=900 Counsel's range goes up to $900,000
- @low green 400 Accrue $400,000
- @rest gray 500 Disclose ==@more $500,000== more
doc Note 12: Kessock Marine
- ...has accrued ~~@cut $650,000, the midpoint...~~ | @fix! ==@fix+0.4 $400,000, the minimum...==
- ==@keep ...the loss will exceed the amount accrued by up to $500,000==
```

Welcome back. We'll start with Kessock. The lawyers call a loss probable, [rng] and their range is $400,000 to $900,000. No amount in there is a better estimate than any other. [low] So accrue the low end, $400,000. [cut] The draft took the middle, and there's no rule for that. [fix] That's your first correction. And the $2,500,000 that Kessock wants? That's Kessock's number, not the lawyers'. [rest] Now read the next sentence. It says that the loss could be more than the amount accrued, by up to $500,000. Is that right? [pause 1.5] [more] It is, now. From $400,000 to $900,000 is $500,000. Next to $650,000, it looked wrong. [keep] So when you fix one sentence, read the next one again before you touch it.

## Somebody else's fine (fines)

```screen
# To accrue a loss, you need both answers
table | Likely? | An estimate? | Draft | Accrue
- @k Kessock | Probable | Yes, a range | @k 650,000 | @k 400,000
- State fines | @like Probable | @est **Not yet** | @draft ~~@cut 250,000~~ | @zero! 0
doc Note 12: environmental matter
- @new ==@new No amount has been accrued... cannot be reasonably estimated...==
```

Next, the state fines. [like] The lawyers say that fines are probable. [est] But they can't estimate the amount until the state finishes its review. [k] To accrue a loss, you need both, and Kessock had both. Here you have only one. [draft] So where did $250,000 come from? It's what the state charged another company, in another year. [cut] That's somebody else's number, so take it out. [zero] Accrue nothing. [new] And the note says why. But don't leave the matter out, either. A probable loss always goes in the note, even when you can't put a number on it.

## Look at when it happened (ollinger)

```screen
# Ollinger: a Year 2 event, with a Year 3 lawsuit
timeline 0..4
- @fired 0 October: dismissed
- @ye 2 December 31
- @sued 3.4 January: sued
doc Note 12: employment claim
- ~~@cut The Company has accrued $100,000, the low end of counsel's range...~~
- @new! ==@new ...reasonably possible but not probable... no amount has been accrued.==
```

The third one is Ollinger, the manager who was dismissed. [sued] The lawsuit came in January. One of the choices calls it a subsequent event, and moves it to another note. [fired] But the dismissal was in October, [ye] before year-end. That's the event that counts, so it belongs in this note. Is it accrued? [cut] The draft used the low end of the range, just as you did for Kessock. But that rule is only for a loss that's probable, and the lawyers call this one reasonably possible. [new] So nothing is accrued. Disclose it, with the range, and stop there.

## A win that has to wait (torrance)

```screen
strip done 1 @start Accrue $400,000
strip 2
# A probable gain still has to wait
buckets
- @v3 A probable loss ;; Accrue it, if you can estimate it
- @v3b A probable gain ;; Wait until it is realized
doc Note 12: patent suit
- @v1 ~~@cut The Company recorded a receivable and a gain of $600,000 in Year 2.~~
- @new! ==@app Torrance has appealed...== ==@only will recognize the award only when... realized.==
```

Now the good news. [v1] In February, a jury awarded Loxley $600,000. Torrance appealed. The lawyers think that the appeal will fail, but nothing gets paid until it's over. [v3] If this were a loss, you'd be ready to accrue it. [v3b] But it's a gain, so you wait until it's realized, and a verdict under appeal isn't. [cut] So the receivable comes out, and so does the gain. [new] The note can say that there was an award, as long as it says that [app] Torrance appealed. Two of the other choices sound careful: defer the gain, or record half of it. Don't. [only] They both put a receivable on the books that isn't Loxley's to collect yet.

## The claim that nobody has made (primer)

```screen
strip done 2 @out No gain, no mention
# An unasserted claim has a question of its own
note @def Unasserted claim ;; The event has happened, but nobody has made a claim yet.
flow
- @q1 Is a claim probable? | @q1n No > Leave it out
- (end) @q2 Now ask the usual two questions
text @pr ~~@out The paragraph about the primer batch~~
```

This is the one people miss. [pr] In December, Loxley found out that a batch of primer might not meet a customer's specification. Nobody has complained. [def] That's called an unasserted claim. The event has happened, but no one has made a claim about it yet. So before you ask whether Loxley would lose, there's a question that comes first. [q1] Is it probable that somebody will make a claim? [q2] If it is, go on to the usual two. How likely is a loss, and can you estimate it? [q1n] But if it isn't, stop. There's nothing to record, and nothing to disclose. Management says that a claim isn't probable, and the lawyers agree. [out] So delete the whole paragraph. That might feel like hiding something. But a note like that could invite the claim.

## The same owner on both sides (guarantee)

```screen
strip 3
# Under common control: disclose it, do not record it
[left 48]
tree
- @vera Majority shareholder
  - @lox Loxley
  - @mar Marrow Lane
[right]
list
- @norm Usually a liability from day one
- (x@cut) @fee The draft: a bank's fee, $40,000
- @exc The exception: common control
[full]
doc Note 12: guarantee
- @new ==@new ...under common control, no liability has been recognized for it.==
--- @max
strip done 3 @keep Disclosed, not recorded
# The maximum is the whole loan
stack max=2000 The most that Loxley could pay
- @m1 gray 2000 $2,000,000
- (mark) @m2 1400 $1,400,000 after collateral
list
- (x@m2) Do not subtract the collateral
- (x@rem) Do not leave it out because default is remote
- (v@keep) "...maximum potential amount... is $2,000,000" stays as it is
```

Last, the guarantee. Loxley promised to pay Marrow Lane's $2,000,000 loan if Marrow Lane can't. [norm] Usually, that's a liability from day one, at its fair value, even if you'll probably never pay. [fee] The draft did that. A bank would have charged $40,000, so it recorded $40,000. But look at who's behind these companies. [vera] The same shareholder [lox] controls Loxley, [mar] and controls Marrow Lane. [exc] A guarantee between two companies under common control is an exception. You don't record it. [cut] So take out the $40,000, [new] and say why there's no liability. You still have to disclose it. [max] And the note has to give the maximum that Loxley could have to pay. [m1] That's the whole loan, $2,000,000. [m2] Marrow Lane pledged equipment worth $600,000, and it's tempting to take that off. Don't. Describe it, but leave the maximum alone. [rem] Default is remote, and that doesn't get you out of it, either. A guarantee of somebody else's debt is always disclosed. [keep] The draft has the right maximum, so keep the original text.

## Undo what should not be there (entries)

```screen
strip 4
# Compare what was recorded with what should be
table Losses accrued | Recorded | Should be | Reverse
- @t1 Kessock | 650,000 | @s1! 400,000 | @s1! 250,000
- @t2 State fines | 250,000 | @s2! 0 | @s2! 250,000
- @t3 Ollinger | 100,000 | @s3! 0 | @s3! 100,000
- (total) @t4 Total | 1,000,000 | @s4! 400,000 | @s4! 600,000
--- @one
# Entry 1 reverses the difference
stack max=1000 Recorded: $1,000,000
- gray 400 $400,000 stays
- @one green 600 $600,000 comes out
journal
- @j1 Dr Estimated litigation and claims liability | 600,000
- @j2 Cr Litigation and claims expense | 600,000
--- @jr
# Entry 2 takes out the jury award
journal
- @j3 Dr Gain on litigation | 600,000
- @j4 Cr Litigation receivable | 600,000
note @co Also $600,000 ;; Only a coincidence, so keep the two entries apart.
```

Now part 2, and most of the work is done. The first entry corrects the three losses. [t1] For Kessock, Loxley recorded $650,000, [s1] and it should be $400,000. Reverse $250,000. [t2] The fines, $250,000, [s2] all of it. [t3] Ollinger, $100,000, [s3] all of it. [t4] In total, $1,000,000 was recorded, [s4] and $400,000 should stay. [one] So reverse $600,000. [j1] Debit the liability, [j2] and credit the expense. [jr] The second entry is the jury award. [j3] Debit the gain, [j4] and credit the receivable. [co] That's $600,000 again, and it's only a coincidence. They're different accounts, so enter them separately.

## Prove it (check)

```screen
strip done 4 @n1 $400,000 in both
# Does the note match the books?
table | Note 12 says | On the books now
- @n1 Kessock | $400,000 accrued | $400,000
- @n2 Fines, Ollinger | Nothing accrued | 0
- @n3 Torrance | Not recognized yet | 0
- @n4 Marrow Lane | No liability | @n4b 40,000, still to reverse
--- @inc
# The income statement would never have told you
table Effect on income | Draft | Corrected
- @i1 Litigation expense | (1,000,000) | (400,000)
- @i2 Gain on litigation | 600,000 | 0
- @i3 Guarantee expense | (40,000) | 0
- (total) (hl@i4+0.5) @i4 Total | (440,000) | (400,000)
```

Now prove it. The note and the books describe the same things, so put them side by side. [n1] Kessock: the note says $400,000, and after your entry, so does the liability. [n2] For the fines and Ollinger, nothing in either one. [n3] Torrance, nothing. [n4] And Marrow Lane. The note says that there's no liability, [n4b] but the $40,000 is still on the books. Part 2 doesn't ask for that entry. In real life, you'd have to reverse it, too. This check is how you'd catch it. [inc] And here's something else to see. [i1] The draft had $600,000 too much expense, [i2] and $600,000 of gain that it shouldn't have. [i3] Then there's the guarantee's $40,000. [i4] Add it all up, and the total is off by only $40,000. Two big mistakes canceled out. So don't trust a draft because its bottom line looks reasonable.

## The habits to keep (recap)

```screen
# Five habits for a contingencies note
recap
- @r1 Read every part first | @r1 Part 1 feeds part 2
- @r2 Answer the letter before the draft | @r2 How likely? How much?
- @r3 Ask whose number it is | @r3 Another company's fine
- @r4 Fix one, then reread the next | @r4 Up to $500,000
- @r5 Prove the total | @r5 $400,000 in the note and the books
```

Here are the habits. [r1] Read every part first, because one part often feeds another. [r2] Answer the lawyers' letter before you read the draft, so that the draft can't answer for you. [r3] Ask whose number it is. A plaintiff's demand, another company's fine, and a bank's fee aren't Loxley's loss. [r4] When you fix one sentence, read the next one again. [r5] And prove the total. The note and the books should tell the same story.

## Where to go next (outro)

That's contingencies, from the lawyers' letter to the entries. [links] The simulation is free on cpabear.com, with another one on contingencies, and the full chapter. [next] In the next video, we'll start on bonds and notes, and first, the one tool that all of them need: present value. [date] See you there.
