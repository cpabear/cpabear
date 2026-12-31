---
number: 6.1
title: One risk, from SWOT // to a response
subtitle: Five answers, and what each one costs
bear: crystal-ball
question: MCQ-BAR-00332
links: Risk Management: the chapter, its practice questions, and a simulation
---

## Three people (hook)

```screen
# What if one of them gets a phone call?
[left 50]
image erm-climate-umbrella 1:1 w=440
[right]
table Sloth Security |
- @a Its next bid | <A government contract
- @b Its engineers who know how | <3
- @c Who would like to hire them | <Bigger rivals
```

Sloth Security is a mid-size cybersecurity firm, [a] and it's about to bid on a big government contract. [b] It has three engineers who know how everything works. [c] And the companies that it'll be up against are a lot bigger, and they're hiring. So what happens if one of those three gets a phone call? There are five things that Sloth can do about it. One of them is the cheapest by far, and it still isn't good enough. [title] In this video, we'll take one risk, put it on a map, and watch each of the five answers move it.

## Where the risk came from (swot)

```screen
# Read a SWOT analysis across the lines
table  | Favorable | Unfavorable
- @in Internal | @s Strength: ;; Its own software | @w Weakness: ;; ==@pair Three key engineers==
- @ex External | @o Opportunity: ;; A growing market | @t Threat: ;; ==@pair Larger rivals moving in==
note @risk Put the weakness beside the threat ;; That is the risk: the rivals hire an engineer away
```

Where did this risk come from? Sloth did a SWOT analysis. Strengths, weaknesses, opportunities, and threats. The exam likes to mix up the two rows, so ask yourself, is this about the company, or about the world around it? [in] The top row is Sloth itself. [s] It has good software. [w] It also depends on three people. [ex] The bottom row is everything outside. [o] The market is growing, [t] and larger companies are moving into it. A list like that doesn't do much on its own. So put things together. [pair] It depends on three people, and larger companies are coming who'd love to have them. [risk] Now you've got a risk that you can do something about.

## Where this fits (erm)

```screen
# COSO: risk is part of the strategy
[left 68]
table Component of ERM | The question that it answers
- @g Governance and Culture | Who is responsible for risk?
- @o Strategy and Objective-Setting | How much risk will we take?
- (hl@now) @p Performance | What could go wrong, and what do we do?
- @r Review and Revision | Is it still working?
- @i Information, Communication, and Reporting | Do the right people know?
[right]
image swot-compass-board 1:1 w=360
--- @app
# The board sets the appetite, and managers set the limits
[left 50]
note @app Risk appetite ;; "We accept moderate risk to win government work."
[right]
note @tol Tolerance ;; "No single loss above $500,000."
[full]
stack @num max=1000000 What one bad year could cost
- @num gray 500000 $0 to $500,000 ;; Within the tolerance
- @num+0.8 (hatch) 500000 Above $500,000 ;; Out of bounds
```

There's a COSO framework for this, called Enterprise Risk Management. Its main point is that you think about risk while you're choosing a strategy, not afterward. It has five components, and on the exam, you should be able to match each one with what it does. [g] Governance and Culture is who's responsible. [o] Strategy and Objective-Setting is how much risk we want. [p] Performance is where you find a risk, rate it, and respond to it. [now] That's what we're about to do. [r] Then you check that it's still working, [i] and you make sure that the right people hear about it. [app] One pair of words to keep apart. Risk appetite is broad, and the board sets it. [tol] Tolerance is a limit that you can measure. [num] At Sloth, it's $500,000 for any one loss. Remember that number.

## Put it on the map (map)

```screen
# Two ratings put a risk on the heat map
[left 66]
svg h=620
<rect x="230" y="64" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<text class="sm ax" x="248" y="176">Monitor</text>
<rect x="500" y="64" width="264" height="132" fill="var(--line)" fill-opacity="1" />
<text class="sm ax" x="518" y="176">Significant</text>
<rect x="770" y="64" width="264" height="132" fill="var(--ahead)" fill-opacity="1" />
<text class="sm" x="788" y="176">Critical</text>
<rect x="230" y="202" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="248" y="314">Low</text>
<rect x="500" y="202" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<text class="sm ax" x="518" y="314">Monitor</text>
<rect x="770" y="202" width="264" height="132" fill="var(--line)" fill-opacity="1" />
<text class="sm ax" x="788" y="314">Significant</text>
<rect x="230" y="340" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="248" y="452">Low</text>
<rect x="500" y="340" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="518" y="452">Low</text>
<rect x="770" y="340" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<text class="sm ax" x="788" y="452">Monitor</text>
<text class="ax" x="204" y="143" text-anchor="end">High</text>
<text class="ax" x="204" y="281" text-anchor="end">Medium</text>
<text class="ax" x="204" y="419" text-anchor="end">Low</text>
<text class="ax" x="362" y="522" text-anchor="middle">Low</text>
<text class="ax" x="632" y="522" text-anchor="middle">Medium</text>
<text class="ax" x="902" y="522" text-anchor="middle">High</text>
<text x="204" y="38" text-anchor="end" font-weight="500">Likelihood</text>
<text x="632" y="578" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="dot" data-fx="fade"><circle cx="545" cy="108" r="17" fill="var(--green)" /></g>
[right]
note @like Likelihood: high ;; 40% a year
note @imp Impact: medium ;; $1,000,000
note @inh Inherent risk ;; Before anyone does anything
image currency-option-floor 1:1 w=290
```

How bad is it? COSO asks two things. [like] How likely is it? Sloth thinks there's a 40% chance that it loses an engineer this year. That's high. [imp] And how much would it hurt? About $1,000,000, between the late work and finding somebody new. For Sloth, that's medium. [dot] So it goes here, in the row for high and the column for medium. That's a significant risk. You need both ratings. If something is very likely but hardly matters, it's over on the left, and you just keep an eye on it. [inh] And this is the inherent risk, before anybody does anything about it.

## Which one goes first? (first)

```screen
# Same cell, but one of them gives you no time
svg h=480
<path d="M100 60V410H1600" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M102 408C118 408 122 104 150 104H1600" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" data-at="fast" data-fx="draw" data-d="1.6" />
<path d="M102 408C700 390 1100 260 1600 122" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="slow" data-fx="draw" data-d="1.8" />
<text data-at="fast" data-fx="fade" x="190" y="164" font-weight="500">An engineer leaves</text>
<text data-at="slow" data-fx="fade" x="1000" y="372" font-weight="500">Rivals take the clients</text>
<text x="100" y="26" class="ax" text-anchor="start">Impact on Sloth</text>
<text x="100" y="462" class="ax">Today</text><text x="1600" y="462" text-anchor="end" class="ax">Three years</text>
text @five COSO's criteria: adaptability, complexity, ==@vel velocity==, persistence, recovery
```

Say that Sloth has a second risk in that same cell. Its rivals could take its clients, too. Which one should it work on first? [slow] That would build up over about three years. [fast] But an engineer gives two weeks' notice, and then the damage is done. [five] COSO gives you five things to look at when the ratings don't settle it. [vel] This one is velocity, how fast a risk hits you. Persistence is how long it lasts, and recovery is whether you can get back to within your tolerance. Sloth has years to work on its clients. So the engineers go first.

## Five answers (five)

```screen
# Each response moves the risk its own way
[left 66]
svg h=640
<rect x="230" y="112" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<rect x="500" y="112" width="264" height="132" fill="var(--line)" fill-opacity="1" />
<rect x="770" y="112" width="264" height="132" fill="var(--ahead)" fill-opacity="1" />
<rect x="230" y="250" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="500" y="250" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<rect x="770" y="250" width="264" height="132" fill="var(--line)" fill-opacity="1" />
<rect x="230" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="500" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="770" y="388" width="264" height="132" fill="var(--building)" fill-opacity="1" />
<text class="ax" x="204" y="191" text-anchor="end">High</text>
<text class="ax" x="204" y="329" text-anchor="end">Medium</text>
<text class="ax" x="204" y="467" text-anchor="end">Low</text>
<text class="ax" x="362" y="570" text-anchor="middle">Low</text>
<text class="ax" x="632" y="570" text-anchor="middle">Medium</text>
<text class="ax" x="902" y="570" text-anchor="middle">High</text>
<text x="632" y="626" text-anchor="middle" font-weight="500">Impact</text>
<text x="204" y="86" text-anchor="end" font-weight="500">Likelihood</text>
<circle cx="632" cy="160" r="17" fill="var(--text)" />
<text data-at="ac!" data-fx="fade" x="632" y="226" text-anchor="middle" font-weight="500">Accept</text>
<path d="M632 132L632 58" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="av2!" data-fx="draw" data-d="0.8" /><circle data-at="av2!+0.6" data-fx="fade" cx="632" cy="30" r="17" fill="#ffffff" stroke="var(--green)" stroke-width="6" /><text data-at="av2!+0.6" data-fx="fade" x="666" y="43" text-anchor="start" font-weight="500">Avoid</text>
<path d="M660 160L874 160" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="pu2!" data-fx="draw" data-d="0.8" /><circle data-at="pu2!+0.6" data-fx="fade" cx="902" cy="160" r="17" fill="var(--green)" /><text data-at="pu2!+0.6" data-fx="fade" x="902" y="226" text-anchor="middle" font-weight="500">Pursue</text>
<path d="M632 262L632 408" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="re2!" data-fx="draw" data-d="0.8" /><circle data-at="re2!+0.6" data-fx="fade" cx="632" cy="436" r="17" fill="var(--green)" /><text data-at="re2!+0.6" data-fx="fade" x="632" y="502" text-anchor="middle" font-weight="500">Reduce</text>
<path d="M604 160L390 160" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="sh2!" data-fx="draw" data-d="0.8" /><circle data-at="sh2!+0.6" data-fx="fade" cx="362" cy="160" r="17" fill="var(--green)" /><text data-at="sh2!+0.6" data-fx="fade" x="362" y="226" text-anchor="middle" font-weight="500">Share</text>
[right]
table tight Response | At Sloth
- @ac Accept | <Do nothing
- @av Avoid | <Do not bid
- @pu Pursue | <Bid on two
- @re Reduce | <Pay a bonus
- @sh Share | <Get backup
```

Now, the five answers. [ac] Sloth can accept the risk. The dot stays right where it is. That's fine for a small risk that's inside your appetite. [av] It can avoid it, and not bid at all. [av2] The risk is off the map, but so is the contract. [pu] It can pursue it. That means taking on more risk on purpose, to do better. Bid on two contracts, [pu2] and losing somebody would hurt even more. [re] It can reduce it. Pay the three of them a bonus to stay, [re2] and it's less likely that anybody leaves. The dot goes down. [sh] Or it can share the risk. Pay a larger firm to step in and cover most of the loss. It's just as likely that somebody leaves, [sh2] but it costs Sloth a lot less when they do. The dot goes to the left. Sharing usually means insurance, hedging, or outsourcing. And it's called sharing, not removing, because the risk is still there. Somebody else is just being paid to carry it.

## You price one (try)

```screen
# What would it cost to reduce the risk?
[left 58]
table If Sloth pays the bonuses |
- @f1 Bonuses, each year | $120,000
- @f2 Chance of a departure | 10%
- @f3 Cost of a departure | $1,000,000
note @f4 Expected loss ;; Likelihood × impact
[right]
countdown Add the cost to the loss that is left
image factory-machine 1:1 w=290
```

So which one is worth it? Let's put a number on the bonuses. [f1] The bonuses cost $120,000 a year. [f2] The chance that somebody leaves drops from 40% to 10%. [f3] But if they do, it still costs $1,000,000. [f4] The expected loss is just the likelihood times the impact. So what does this answer cost in all, once you count the loss that's left? [stop] Stop the video here, and work it out. [pause 8]

## Cheapest is not enough (cost)

```screen
# The cheapest answer can still lose $1,000,000
table  | Annual cost | Expected loss | Total | Largest loss
- @a Accept | $0 | $400,000 | $400,000 | $1,000,000
- @b Reduce | 120,000 | 100,000 | @b2 220,000 | @b3 1,000,000
- @c Share | 390,000 | 40,000 | @c2 430,000 | @c3 100,000
- (hl@d3) @d! Both | 230,000 | 10,000 | 240,000 | 100,000
note @res Residual risk ;; What is left after the response
```

10% of $1,000,000 is $100,000. [b] Add the $120,000 of bonuses, [b2] and it's $220,000. [a] Compare that with doing nothing, which is 40% of $1,000,000, or $400,000. So the bonuses are a bargain. [c] The backup firm charges $390,000, and it covers any loss above $100,000. [c2] That's $430,000 in all, more than doing nothing. That's normal. The other firm has to cover the losses that it expects, and make a profit. So, reduce it, right? Look at the last column. [b3] There's still a 10% chance of losing the whole million. And what was the limit? $500,000. [c3] Only the backup firm keeps the loss under it. [d] So what if Sloth did both? If its people are more likely to stay, the backup firm charges a lot less, just $110,000. [d3] Now it's $240,000, and it can't lose more than $100,000. [res] What's left is the residual risk, and it's inside the tolerance.

## Risks to the planet and the people (esg)

```screen
# ESG risks go through the same five components
cards h=180
- @e ![city-safety-hub] :leaf: Environmental ;; Emissions, water, floods
- @s ![factory] :users: Social ;; Labor practices, data privacy
- @g ![working-capital-pipes] :landmark: Governance ;; Board independence, executive pay
note @same No process of their own ;; Same appetite, same map, same five responses
```

You'll also see ESG risks in this part of the exam. [e] Environmental, [s] social, [g] and governance. Poor labor practices, say, can cost you good people. COSO's guidance on this makes one main point. [same] These risks don't get a process of their own. A flood goes on the same map as a lost engineer, and it gets the same five answers. So if a question describes an ESG risk, use what you already know.

## The whole trip (recap)

```screen
# From a list to a decision
recap
- @r1 Find it | @r1b Weakness + threat
- @r2 Rate it | @r2b Likelihood and impact
- @r3 Rank it | @r3b Severity first, then speed and the rest
- @r4 Respond | @r4b Accept, avoid, pursue, reduce, share
- @r5 Check it | @r5b Total cost, then the largest loss
```

Here's the whole trip. [r1] Find the risk, [r1b] where something inside the company meets something outside. [r2] Rate it [r2b] both ways. [r3] If two of them tie, [r3b] ask how fast each one moves. [r4] Then pick a response. [r4b] Reducing changes how likely it is or how much it hurts, and sharing gives part of the loss to somebody else. [r5] And before you're done, [r5b] check two numbers. What does it cost in all? And what's the most that you could still lose?

## One from the book (question)

Here's one from the book. Grizzly Industries has four risks, and each of them has already been rated both ways. All you have to do is put them on the map, and see which one ends up closest to the top right corner. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The recall is the closest to the corner
[left 45]
svg h=540
<rect x="164" y="56" width="180" height="116" fill="var(--building)" fill-opacity="1" />
<rect x="350" y="56" width="180" height="116" fill="var(--line)" fill-opacity="1" />
<rect x="536" y="56" width="180" height="116" fill="var(--ahead)" fill-opacity="1" />
<rect x="164" y="178" width="180" height="116" fill="var(--track)" fill-opacity="0.6" />
<rect x="350" y="178" width="180" height="116" fill="var(--building)" fill-opacity="1" />
<rect x="536" y="178" width="180" height="116" fill="var(--line)" fill-opacity="1" />
<rect x="164" y="300" width="180" height="116" fill="var(--track)" fill-opacity="0.6" />
<rect x="350" y="300" width="180" height="116" fill="var(--track)" fill-opacity="0.6" />
<rect x="536" y="300" width="180" height="116" fill="var(--building)" fill-opacity="1" />
<text class="ax" x="138" y="127" text-anchor="end">High</text>
<text class="ax" x="138" y="249" text-anchor="end">Medium</text>
<text class="ax" x="138" y="371" text-anchor="end">Low</text>
<text class="ax" x="254" y="466" text-anchor="middle">Low</text>
<text class="ax" x="440" y="466" text-anchor="middle">Medium</text>
<text class="ax" x="626" y="466" text-anchor="middle">High</text>
<text x="0" y="36" font-weight="500">Likelihood</text><text x="440" y="518" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="a1" data-fx="fade"><circle cx="254" cy="98" r="15" fill="var(--text)" /><text x="254" y="158" text-anchor="middle" class="sm">Strike</text></g>
<g data-at="a2" data-fx="fade"><circle cx="626" cy="342" r="15" fill="var(--text)" /><text x="626" y="402" text-anchor="middle" class="sm">Flood</text></g>
<g data-at="a3" data-fx="fade"><circle cx="440" cy="220" r="15" fill="var(--text)" /><text x="440" y="280" text-anchor="middle" class="sm">Key staff</text></g>
<g data-at="a4" data-fx="fade"><circle cx="626" cy="220" r="15" fill="var(--green)" /><text x="626" y="280" text-anchor="middle" class="sm">Recall</text></g>
[right]
answers
- @x1 A strike at a supplier... ;; Likely, but it hardly matters
- @x2 A flood at the main plant... ;; Serious, but not likely
- @ok A product recall...
- @x3 A departure of key staff... ;; Medium on both
```

[a1] The strike is very likely, but it wouldn't matter much. It goes in the top left. [a2] The flood is the opposite. It would be terrible, and it probably won't happen, so it's in the bottom right. [a3] Losing key staff is medium and medium, right in the middle. All three of those are risks to monitor. [a4] The recall is medium and high, [ok] and that's the only one here in the significant band. [x1] If you picked the strike, you only looked at how likely it was. [x2] If you picked the flood, you only looked at the impact. [x3] And the key staff would matter less than the recall, with the same odds.

## Where to go next (outro)

So when you're worried about something, ask how likely it is, how much it would hurt, and what's the most that you could lose. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we'll look at a risk that nobody can avoid. We'll find out what one point of inflation does to a company. [date] See you there.
