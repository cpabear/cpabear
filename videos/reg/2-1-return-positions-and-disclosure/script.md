---
number: 2.1
title: How sure do you have to be: // return positions and disclosure
subtitle: A ladder with four rungs, and the one where you have to tell the IRS
bear: painting
links: Federal Tax Procedures: the chapter, its practice questions, and a simulation
---

## One chance in four (hook)

```screen
# Can this go on her tax return?
[left 48]
image bakery-wall 4:3 ;; A baker, a bear in an apron, and an accountant with a folder stand outside a small bakery, looking at its half-rebuilt brick front wall
[right]
table
- @a Ava's new front wall | $60,000
- @b To deduct this year | All of it
- @c Is the law clear? | No
- @d Her chance to win | About 1 in 4
text @e What about 1 in 2, or 1 in 10?
```

Ava owns a bakery, and [a] she's just spent $60,000 to rebuild the front wall of the building. [b] She'd like to deduct all of it this year, as a repair. Ben, her CPA, has read everything he can find, [c] and the law isn't clear on a wall like hers. [d] He thinks that if the IRS ever fought them on it, they'd win about one time in four. So can she put it on her return? [e] Would your answer change if it were one in two? What about one in ten? [title] In this video, you'll see how sure you have to be about a position on a tax return, and when you also have to tell the IRS about it.

## Four rungs (ladder)

```screen
# There are four rungs, and each one has a name
svg h=690
<path d="M400 10V680M620 10V680" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<g data-at="nf"><path d="M400 610H620" stroke="var(--text)" stroke-width="8" /><text x="350" y="623" text-anchor="end">Over 5% to 10%</text><text x="680" y="623" font-weight="500">Not frivolous</text></g>
<g data-at="rb"><path d="M400 460H620" stroke="var(--text)" stroke-width="8" /><text x="350" y="473" text-anchor="end">About 20%</text><text x="680" y="473" font-weight="500">Reasonable basis</text></g>
<g data-at="sa"><path d="M400 220H620" stroke="var(--text)" stroke-width="8" /><text x="350" y="233" text-anchor="end">About 40%</text><text x="680" y="233" font-weight="500">Substantial authority</text></g>
<g data-at="ml"><path d="M400 70H620" stroke="var(--text)" stroke-width="8" /><text x="350" y="83" text-anchor="end">Over 50%</text><text x="680" y="83" font-weight="500">More likely than not</text></g>
<g data-at="thumb" data-fx="fade"><text x="1680" y="313" text-anchor="end" class="ax">Rules of thumb,</text><text x="1680" y="361" text-anchor="end" class="ax">not in the regulations</text></g>
<g data-at="ava" data-fx="fade" data-hide="1"><path d="M400 396H620" stroke="var(--green)" stroke-width="8" stroke-dasharray="18 12" /><text x="680" y="409" style="fill:var(--green-text)" font-weight="500">Ava, at about 25%</text></g>
```

Think of it as a ladder. The higher you stand, the better your chance of winning, and the safer you are from a penalty. [nf] At the bottom is a position that's not frivolous. It has somewhere above a 5 or 10% chance. That's the floor. [rb] The next rung is a reasonable basis, at about 20%. [sa] Then comes substantial authority, at about 40%. [ml] And at the top is more likely than not, which means more than 50%. [thumb] Those percentages are only rules of thumb. You won't find them in the regulations, but they help you to keep the rungs in order. [ava] So where's Ava? At one in four, she's above a reasonable basis, but she's well short of substantial authority. That's an awkward place to stand, and it's the one the exam likes most.

## Where disclosure begins (line)

```screen
# Two lines on the ladder decide what she has to do
svg h=560
<path class="gr" d="M0 190H1680M0 370H1680" />
<path d="M120 10V550M300 10V550M120 60H300M120 190H300M120 370H300M120 500H300" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<text x="380" y="112" data-at="up" font-weight="500">Substantial authority</text><text x="1010" y="112" data-at="up">Take it, and say nothing</text>
<g data-at="mid" data-fx="fade" data-hide="1"><rect x="124" y="194" width="172" height="172" fill="var(--tint)" /></g>
<text x="380" y="292" data-at="mid" font-weight="500">Only a reasonable basis</text><text x="1010" y="292" data-at="mid">Take it, and tell the IRS</text>
<text x="380" y="472" data-at="low" font-weight="500">No reasonable basis</text><text x="1010" y="472" data-at="low">Telling the IRS won't help</text>
note @pen What is at stake ;; @pen2 20% of the tax that a big mistake leaves off the return
```

What is Ava afraid of? If the IRS disallows the deduction, she'll owe the tax either way. [pen] What she wants to avoid is the penalty on top of it. When the tax on a return is much too low, [pen2] the penalty is 20% of what's missing. We'll work that one out in video 2.4. For now, look at two lines on the ladder. [up] If a position has substantial authority, she can take it and say nothing. Even if she loses, that item stays out of the penalty. [mid] Below that line, silence isn't safe. But if she has at least a reasonable basis, she can still take the position, as long as she tells the IRS what she's doing. [low] And below the second line, telling the IRS won't save her. So Ava can deduct the wall. She just can't be quiet about it.

## How you tell them (form)

```screen
# Telling the IRS takes one form with the return
[left 48]
doc Disclosure Statement ;; Form 8275
- @who Ava's Bakery | This year
- @item Item | New front wall
- @amt Amount deducted | $60,000
- (hl@why2) @why Reason | In plain words
[right]
note @r Against a regulation? ;; Use Form 8275-R
note @low What it changes ;; Not substantial authority, only ==@low2 a reasonable basis==
```

Telling the IRS is called disclosure, and there's a form for it. [who] It's Form 8275, and it goes in with the return. [item] It names the item, [amt] and the amount, [why] and it explains [why2] why she took the position. [r] If the position goes against a Treasury regulation, there's a different version, Form 8275-R. The R is easy to remember that way. [low] So what does the form buy her? It lowers the bar. Without it, she needs substantial authority. [low2] With it, a reasonable basis is enough. That's all it does. It doesn't make the position right, and the IRS can still say no.

## What the form can't fix (cannot)

```screen
# Three things that a disclosure cannot save
cards
- @x1 :feather: Too weak ;; No reasonable basis
- @x2 :receipt: No proof ;; No records for the item
- @x3 :umbrella: A tax shelter ;; Whatever the odds
text @must A **reportable transaction** ==@must2 always goes on Form 8886==, even a strong one
```

Now, the exam loves to stretch this too far. There are three things that a disclosure can't save. [x1] The first one, you already know. It's a position without even a reasonable basis. [x2] The second is an item with no records. If Ava can't show what she paid for the wall, filling in a form won't fix that. [x3] And the third is a tax shelter. For a shelter, disclosure doesn't help at all, and we'll come back to that in a minute. There's also one time when disclosure isn't a choice. [must] Some deals, like the ones the IRS has listed as tax avoidance schemes, are called reportable transactions. If you're in one, [must2] you have to say so, on Form 8886, no matter how strong your position is. If you don't, that's a penalty of its own.

## What counts as authority (weigh)

```screen
# Substantial authority is weighed, not felt
svg h=460
<path d="M520 60V400M420 400H620M180 40L860 100" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<path d="M180 44V130M860 104V190" fill="none" stroke="var(--line)" stroke-width="4" />
<g data-at="for"><text x="180" y="184" text-anchor="middle" font-weight="500">For Ava</text><text x="180" y="240" text-anchor="middle">1 court case</text></g>
<g data-at="ag"><text x="860" y="244" text-anchor="middle" font-weight="500">Against her</text><text x="860" y="300" text-anchor="middle">2 revenue rulings</text></g>
<g data-at="no"><text x="1240" y="84" font-weight="500">Not on the scale</text><text x="1240" y="156">A journal article</text><text data-at="no2" x="1240" y="220">A treatise</text><text data-at="no3" x="1240" y="284">Ben's own opinion</text></g>
text @obj You ask how the law looks, and ==@obj2 not how sure you feel==
```

So how did Ben get to one in four? [obj] He didn't ask himself [obj2] how he felt about it. Substantial authority is an objective test, like a scale. [for] The authorities for the position go on one side. Ben found one court case, but its facts aren't very close to hers. [ag] The ones against it go on the other, and he found two revenue rulings. Then you ask if the weight on your side is substantial, compared with theirs. But only some sources get onto the scale. The Code does, and so do regulations, cases, and rulings. [no] A journal article doesn't. [no2] Neither does a treatise, [no3] or Ben's own opinion. They can explain the law, but they aren't the law. In video 2.6, we'll put all of those sources in order.

## Two people on one ladder (preparer)

```screen
# The preparer stands on the same ladder
table  | Ava, the taxpayer | Ben, the preparer
- @n Not disclosed | Substantial authority | Substantial authority
- @d Disclosed | Reasonable basis | Reasonable basis
- (hl@s3) @s A tax shelter | @s1 No rung helps | @s2 More likely than not
```

Ava isn't the only one at risk here. Ben prepares the return for her, and there's a penalty for preparers, too. The good news is that it's mostly the same ladder. [n] If the position isn't disclosed, both of them need substantial authority. [d] If it is, a reasonable basis is enough for both. [s] The difference is at the top, with tax shelters. [s2] For a shelter or a reportable transaction, Ben needs to believe that the position is more likely than not to win, and disclosure doesn't lower that. [s1] And Ava? For a tax shelter item, no rung takes it out of her understatement. [s3] Her only way out is to show reasonable cause and good faith, which is a defense of its own.

## Which ones are protected? (try)

```screen
# Four positions: which ones are safe from the penalty?
[left 58]
table The chance to win | Form 8275? | Safe?
- @a 50% | No | @a2! Yes
- @b 25% | No | @b2! No
- @c 25% | Yes | @c2! Yes
- @d 10% | Yes | @d2! No
[right]
countdown
```

Your turn. Here are four positions, and none of them is a tax shelter. [a] One has a 50% chance, with no disclosure. [b] One has 25%, with no disclosure. [c] The same 25%, but on Form 8275. [d] And one has 10%, on Form 8275. If each of them loses, which ones stay out of the penalty? [stop] Stop the video here, and work it out. [pause 8] [a2] One in two is over the line for substantial authority, so it's safe, and nobody had to say a word. [b2] 25% isn't safe without disclosure. [c2] With disclosure, it is. That's Ava. [d2] And one in ten isn't a reasonable basis, so the form doesn't help.

## All of it on one screen (recap)

```screen
# How sure do you have to be?
recap
- @r1 Substantial authority | @r1b No disclosure needed
- @r2 Only a reasonable basis | @r2b Disclose it
- @r3 Less than that | @r3b Leave it off
- @r4 No records, or a tax shelter | @r4b Disclosure won't help
- @r5 A reportable transaction | @r5b Always disclose it
```

Here's the whole thing. [r1] With substantial authority, about 40%, [r1b] you don't have to say anything. [r2] With only a reasonable basis, about 20%, [r2b] you disclose it on Form 8275. [r3] With less than that, [r3b] leave it off the return. [r4] If there are no records, or it's a tax shelter, [r4b] the form won't help. [r5] And a reportable transaction [r5b] always gets disclosed.

## Your turn (question)

Now one from the book. Grizzly, a corporation, is filling in Form 8275 for several positions, and it wants to stay out of the same penalty. The form can protect only one of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The form works between two rungs
[left 42]
svg h=470
<path d="M60 10V460M240 10V460M60 60H240M60 170H240M60 320H240M60 420H240" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" />
<g data-at="z" data-fx="fade" data-hide="1"><rect x="64" y="174" width="172" height="142" fill="var(--tint)" /></g>
<text data-at="s" x="290" y="183">Substantial<tspan x="290" dy="44">authority</tspan></text>
<text data-at="b" x="290" y="333">Reasonable<tspan x="290" dy="44">basis</tspan></text>
[right]
answers
- @x1 A tax shelter item that has... ;; No help for a tax shelter
- @x2 A deduction for travel costs that... ;; No records
- @x3 A position that is not frivolous... ;; One rung too low
- @ok A position that has a reasonable... ;; The gap that disclosure fills
```

Go back to the two lines. [s] Above substantial authority, you don't need the form. [b] Below a reasonable basis, the form doesn't help. [z] So it does its work in between, [ok] and that's the last choice. It has a reasonable basis, but not substantial authority. Now the others. [x1] The first one sounds strong, because it does have substantial authority. But it's a tax shelter item, and nothing on the form changes that. [x2] The travel costs have no records, so there's nothing to protect. [x3] And the third one is only not frivolous. That's the bottom rung, and disclosure doesn't reach down that far.

## Where to go next (outro)

So before you sign anything, find the rung, and then ask if the IRS has to hear about it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with four positions to place on the ladder. [next] In the next video, we'll look at proof. What records does a deduction need, and who has to know about a bank account in another country? [date] See you there.
