---
number: 9.10
title: Write one finding, // in five parts
subtitle: A sentence that gets the right thing fixed
bear: reg
question: MCQ-ISC-01074
links: Security Testing: the chapter, its practice questions, and simulations
---

## The finding that came back (hook)

```screen
# Closed in October, and back a year later
[left 56]
doc Polar Inc. ;; Security assessment, Year 1
- @f1 Finding | Some people aren't trained
- @f2 Response | Trained 30 people
- @f3 Status | Closed
[right]
note @n1 Year 1 ;; 30 people never trained
note @n2 Year 2 ;; 26 people never trained
```

You found 30 people at Polar who'd never had the security training. [n1] So you wrote it up. [f1] "Some people aren't trained." Polar read it, [f2] put all 30 of them in a room on a Friday afternoon, and gave them the course. [f3] Then somebody marked it closed. A year later, you come back, and count again. [n2] There are 26 of them. They're different people, and it's the same problem. Did Polar do anything wrong? [pause 1] Not really. They fixed what you wrote down. So the trouble's in the sentence. [title] In this video, we'll write it again, in five parts, so that the right thing gets fixed. And then we'll decide how serious it is.

## What you found, and what should have been (page)

```screen
# Start with two facts that nobody can argue with
svg h=650
<rect x="0" y="4" width="1680" height="630" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="72" font-weight="500" style="font-size:42px">Condition</text></g>
<text x="52" y="116" class="ax" style="font-size:34px">What did we find?</text>
<g data-at="c1" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="72" style="font-size:42px">30 of the 330 people the policy covers were</text><text x="640" y="120" style="font-size:42px">never enrolled, including all 20 contractors</text></g></g>
<g style="font-family:'Source Serif 4',serif"><text x="52" y="192" font-weight="500" style="font-size:42px">Criteria</text></g>
<text x="52" y="236" class="ax" style="font-size:34px">What should have happened?</text>
<g data-at="c2" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="192" style="font-size:42px">Every employee and every contractor takes</text><text x="640" y="240" style="font-size:42px">the security course every year</text></g></g>
<path class="gr" d="M52 143H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="312" font-weight="500" style="font-size:42px">Cause</text></g>
<text x="52" y="356" class="ax" style="font-size:34px">Why did it happen?</text>
<path class="gr" d="M52 263H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="432" font-weight="500" style="font-size:42px">Effect</text></g>
<text x="52" y="476" class="ax" style="font-size:34px">What could go wrong?</text>
<path class="gr" d="M52 383H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="552" font-weight="500" style="font-size:42px">Recommendation</text></g>
<text x="52" y="596" class="ax" style="font-size:34px">What should be done?</text>
<path class="gr" d="M52 503H1628" />
```

Here's the page, and it has five parts. The first one's called the condition. What did you find? "Some people" won't do. Which people, and out of how many? [c1] It's 30 out of 330, and that includes every contractor. Now a manager can go and check it. The second part's the criteria. What should've happened? This is where you point to the rule. [c2] Polar's own policy says everybody takes the course, every year. It has to be a rule that the company's agreed to, or a standard that applies to it. If all you've got is that you'd have done it differently, you don't have a finding. So far, it's just a gap. On one side, there's what the policy says, and on the other side, there's what you saw.

## Keep asking why (why)

```screen
# Stop at an answer that somebody can change
[left 60]
svg h=400
<text x="0" y="46" font-weight="500" style="font-size:46px" data-at="y1" data-fx="fade">Rosa never got the course</text>
<g data-at="y2" data-fx="fade"><text x="50" y="146" class="ax" style="font-size:46px">Why?</text><text x="190" y="146" style="font-size:46px">Nobody enrolled her</text></g>
<g data-at="y3" data-fx="fade"><text x="100" y="246" class="ax" style="font-size:46px">Why?</text><text x="240" y="246" style="font-size:46px">HR doesn't have her name</text></g>
<g data-at="y4" data-fx="fade"><text x="150" y="346" class="ax" style="font-size:46px">Why?</text><text x="290" y="346" style="font-size:46px">Procurement hires contractors</text></g>
note @y5 Not a cause ;; "People were careless"
[right]
image @img why 4:3 ;; Two people at a whiteboard, with three arrows drawn down it
```

Next is the cause, and that's the part that was missing. Why did it happen? Don't stop at the first answer. [img] [y1] Take Rosa, a contractor. She never got the course. Why? [y2] Because nobody enrolled her. That's true, but it doesn't help you. Why didn't they? [y3] Because the training system copies its names from HR, and she isn't there. And why not? [y4] Because contractors go through procurement, and procurement doesn't tell HR. Now you can stop, because somebody could change that on Monday. [y5] If you end up at "people were careless," keep going. You can't fix careless. But you can usually find out what was counting on them to be careful.

## Before it, and after it (mix)

```screen
# The cause comes before, and the effect comes after
svg h=330
<g data-at="b1" data-fx="fade"><text x="230" y="60" text-anchor="middle" font-weight="500">Cause</text><text x="230" y="190" text-anchor="middle" style="font-size:40px">Nobody tells HR</text><text x="230" y="240" text-anchor="middle" style="font-size:40px">about contractors</text></g>
<g data-at="b2" data-fx="fade"><text x="840" y="60" text-anchor="middle" font-weight="500">Condition</text><text x="840" y="190" text-anchor="middle" style="font-size:40px">30 people were</text><text x="840" y="240" text-anchor="middle" style="font-size:40px">never enrolled</text></g>
<g data-at="b3" data-fx="fade"><text x="1450" y="60" text-anchor="middle" font-weight="500">Effect</text><text x="1450" y="190" text-anchor="middle" style="font-size:40px">Somebody gives</text><text x="1450" y="240" text-anchor="middle" style="font-size:40px">away a password</text></g>
<trail y="112" stops="b1 230, b2 840, b3 1450" />
--- @pg
# Now the page says why, and what could go wrong
svg h=650
<rect x="0" y="4" width="1680" height="630" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="72" font-weight="500" style="font-size:42px">Condition</text></g>
<text x="52" y="116" class="ax" style="font-size:34px">What did we find?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="72" style="font-size:42px">30 of the 330 people the policy covers were</text><text x="640" y="120" style="font-size:42px">never enrolled, including all 20 contractors</text></g></g>
<g style="font-family:'Source Serif 4',serif"><text x="52" y="192" font-weight="500" style="font-size:42px">Criteria</text></g>
<text x="52" y="236" class="ax" style="font-size:34px">What should have happened?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="192" style="font-size:42px">Every employee and every contractor takes</text><text x="640" y="240" style="font-size:42px">the security course every year</text></g></g>
<path class="gr" d="M52 143H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="312" font-weight="500" style="font-size:42px">Cause</text></g>
<text x="52" y="356" class="ax" style="font-size:34px">Why did it happen?</text>
<g data-at="c1" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="312" style="font-size:42px">The training system copies names from HR</text><text x="640" y="360" style="font-size:42px">once a year, and HR has no contractors</text></g></g>
<path class="gr" d="M52 263H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="432" font-weight="500" style="font-size:42px">Effect</text></g>
<text x="52" y="476" class="ax" style="font-size:34px">What could go wrong?</text>
<g data-at="c2" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="432" style="font-size:42px">Somebody untrained gives away a password,</text><text x="640" y="480" style="font-size:42px">and the 95% report hides the gap</text></g></g>
<path class="gr" d="M52 383H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="552" font-weight="500" style="font-size:42px">Recommendation</text></g>
<text x="52" y="596" class="ax" style="font-size:34px">What should be done?</text>
<path class="gr" d="M52 503H1628" />
```

The fourth part's the effect, and people mix it up with the cause. So put them on a line. [b2] In the middle, there's what you found. [b1] The cause is what came before it. [b3] And the effect is what could come after. If you read "former employees could copy the customer list," is that a cause, or an effect? [pause 1.5] It's an effect. It's what could happen next. It doesn't tell you why their access was still open. [pg] So here's our page again. [c1] The cause goes in. [c2] And so does the effect. Write that one for somebody who's never heard of a training system. They want to know what it could cost them, and why nobody noticed.

## Fix the cause (rec)

```screen
# Which one would you want back in a year?
table We could tell Polar to | <What it fixes | <A year later
- @t1 Train these 30 people | <@t1b The condition | <@t1c 26 new ones
- @t2 Remind procurement to tell HR | <@t2b Somebody's memory | <@t2c Somebody forgot
- @t3 No course, no email account | <@t3b ==@t3d The cause== | <@t3c Nobody slips by
--- @pg
# One action, and one person who owns it
svg h=650
<rect x="0" y="4" width="1680" height="630" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="72" font-weight="500" style="font-size:42px">Condition</text></g>
<text x="52" y="116" class="ax" style="font-size:34px">What did we find?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="72" style="font-size:42px">30 of the 330 people the policy covers were</text><text x="640" y="120" style="font-size:42px">never enrolled, including all 20 contractors</text></g></g>
<g style="font-family:'Source Serif 4',serif"><text x="52" y="192" font-weight="500" style="font-size:42px">Criteria</text></g>
<text x="52" y="236" class="ax" style="font-size:34px">What should have happened?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="192" style="font-size:42px">Every employee and every contractor takes</text><text x="640" y="240" style="font-size:42px">the security course every year</text></g></g>
<path class="gr" d="M52 143H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="312" font-weight="500" style="font-size:42px">Cause</text></g>
<text x="52" y="356" class="ax" style="font-size:34px">Why did it happen?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="312" style="font-size:42px">The training system copies names from HR</text><text x="640" y="360" style="font-size:42px">once a year, and HR has no contractors</text></g></g>
<path class="gr" d="M52 263H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="432" font-weight="500" style="font-size:42px">Effect</text></g>
<text x="52" y="476" class="ax" style="font-size:34px">What could go wrong?</text>
<g data-at="start" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="432" style="font-size:42px">Somebody untrained gives away a password,</text><text x="640" y="480" style="font-size:42px">and the 95% report hides the gap</text></g></g>
<path class="gr" d="M52 383H1628" />
<g style="font-family:'Source Serif 4',serif"><text x="52" y="552" font-weight="500" style="font-size:42px">Recommendation</text></g>
<text x="52" y="596" class="ax" style="font-size:34px">What should be done?</text>
<g data-at="c1" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="640" y="552" style="font-size:42px">Open an email account only for somebody</text><text x="640" y="600" style="font-size:42px">enrolled in the course. Owner: IT manager</text></g></g>
<path class="gr" d="M52 503H1628" />
```

The last part's the recommendation. What should Polar do? [t1] They could train the 30 people. They should. [t1b] But that only fixes the condition, [t1c] and we know how that went. [t2] They could remind procurement to tell HR. [t2b] Then it all depends on somebody remembering, [t2c] and one day, they won't. [t3] Or, they could stop opening email accounts for people who aren't enrolled. [t3b] Everybody needs email, so everybody gets the course. [t3c] Nobody has to remember anything. [t3d] That's the one that fixes the cause. [pg] So that goes on the page, [c1] with one thing to do, and one person who owns it. You recommend, and Polar's management decides. They write their answer beside it, with a date.

## How serious is it? (rate)

```screen
# Two scores, and you multiply them
svg h=570
<rect x="134" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="24" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="284" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="284" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="434" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="434" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="434" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="584" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="584" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="734" y="288" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="734" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="734" y="112" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<g data-at="k" data-fx="fade" data-hide="1"><circle cx="655.0" cy="152.0" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<text x="205.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="205.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="205.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="205.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="205.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="355.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="355.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="355.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="355.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<text x="355.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">10</text>
<text x="505.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="505.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="505.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">9</text>
<text x="505.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">12</text>
<text x="505.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">15</text>
<text x="655.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="655.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<text x="655.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">12</text>
<text x="655.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">16</text>
<text x="655.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">20</text>
<text x="805.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="805.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">10</text>
<text x="805.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">15</text>
<text x="805.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">20</text>
<text x="805.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">25</text>
<text x="96" y="429.0" text-anchor="middle" style="font-size:36px">1</text>
<text x="205.0" y="506" text-anchor="middle" style="font-size:36px">1</text>
<text x="96" y="341.0" text-anchor="middle" style="font-size:36px">2</text>
<text x="355.0" y="506" text-anchor="middle" style="font-size:36px">2</text>
<text x="96" y="253.0" text-anchor="middle" style="font-size:36px">3</text>
<text x="505.0" y="506" text-anchor="middle" style="font-size:36px">3</text>
<text x="96" y="165.0" text-anchor="middle" style="font-size:36px">4</text>
<text x="655.0" y="506" text-anchor="middle" style="font-size:36px">4</text>
<text x="96" y="77.0" text-anchor="middle" style="font-size:36px">5</text>
<text x="805.0" y="506" text-anchor="middle" style="font-size:36px">5</text>
<text x="505.0" y="564" text-anchor="middle" font-weight="500">Likelihood</text>
<text transform="translate(38 240.0) rotate(-90)" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="l1" data-fx="fade"><text x="1010" y="60" font-weight="500">9 of 20 contractors clicked</text><text x="1010" y="112">Likelihood: 4</text></g>
<g data-at="l2" data-fx="fade"><text x="1010" y="204" font-weight="500">They can open customer files</text><text x="1010" y="256">Impact: 4</text></g>
<g data-at="k" data-fx="fade"><rect x="1010" y="330" width="44" height="44" rx="6" style="fill:var(--green);fill-opacity:0.42" /><text x="1074" y="364" style="font-size:38px">Critical</text><text x="1304" y="364" class="ax" style="font-size:38px">20 to 25</text><rect x="1010" y="392" width="44" height="44" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><text x="1074" y="426" style="font-size:38px">High</text><text x="1304" y="426" class="ax" style="font-size:38px">10 to 16</text><rect x="1010" y="454" width="44" height="44" rx="6" style="fill:var(--building);fill-opacity:1" /><text x="1074" y="488" style="font-size:38px">Medium</text><text x="1304" y="488" class="ax" style="font-size:38px">5 to 9</text><rect x="1010" y="516" width="44" height="44" rx="6" style="fill:var(--building);fill-opacity:0.45" /><text x="1074" y="550" style="font-size:38px">Low</text><text x="1304" y="550" class="ax" style="font-size:38px">1 to 4</text></g>
--- @more
# What changes each score?
svg h=570
<rect x="134" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="134" y="24" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="284" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="284" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="434" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="434" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="434" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" />
<rect x="584" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="584" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="734" y="288" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="734" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="734" y="112" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<circle cx="655.0" cy="152.0" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 7" />
<g data-at="mv+0.7" data-fx="fade" data-hide="1"><circle cx="355.0" cy="152.0" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<g data-at="ts+0.6" data-fx="fade" data-hide="1"><circle cx="655.0" cy="416.0" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<text x="205.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="205.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="205.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="205.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="205.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="355.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="355.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="355.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="355.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<text x="355.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">10</text>
<text x="505.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="505.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="505.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">9</text>
<text x="505.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">12</text>
<text x="505.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">15</text>
<text x="655.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="655.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<text x="655.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">12</text>
<text x="655.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">16</text>
<text x="655.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">20</text>
<text x="805.0" y="429.0" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="805.0" y="341.0" text-anchor="middle" class="ax" style="font-size:36px">10</text>
<text x="805.0" y="253.0" text-anchor="middle" class="ax" style="font-size:36px">15</text>
<text x="805.0" y="165.0" text-anchor="middle" class="ax" style="font-size:36px">20</text>
<text x="805.0" y="77.0" text-anchor="middle" class="ax" style="font-size:36px">25</text>
<text x="96" y="429.0" text-anchor="middle" style="font-size:36px">1</text>
<text x="205.0" y="506" text-anchor="middle" style="font-size:36px">1</text>
<text x="96" y="341.0" text-anchor="middle" style="font-size:36px">2</text>
<text x="355.0" y="506" text-anchor="middle" style="font-size:36px">2</text>
<text x="96" y="253.0" text-anchor="middle" style="font-size:36px">3</text>
<text x="505.0" y="506" text-anchor="middle" style="font-size:36px">3</text>
<text x="96" y="165.0" text-anchor="middle" style="font-size:36px">4</text>
<text x="655.0" y="506" text-anchor="middle" style="font-size:36px">4</text>
<text x="96" y="77.0" text-anchor="middle" style="font-size:36px">5</text>
<text x="805.0" y="506" text-anchor="middle" style="font-size:36px">5</text>
<text x="505.0" y="564" text-anchor="middle" font-weight="500">Likelihood</text>
<text transform="translate(38 240.0) rotate(-90)" text-anchor="middle" font-weight="500">Impact</text>
<mask id="rate-run-1" maskUnits="userSpaceOnUse" x="525" y="132" width="98" height="40"><path data-at="mv" data-fx="draw" data-d="0.35" data-hide="1" d="M615.0 152.0L533.0 152.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rate-run-1)"><path d="M606.8 145.0L599.2 152.0L606.8 159.0M577.8 145.0L570.2 152.0L577.8 159.0M548.8 145.0L541.2 152.0L548.8 159.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="rate-run-2" maskUnits="userSpaceOnUse" x="389" y="132" width="96" height="40"><path data-at="mv+0.35" data-fx="draw" data-d="0.35" data-hide="1" d="M477.0 152.0L397.0 152.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rate-run-2)"><path d="M468.8 145.0L461.2 152.0L468.8 159.0M440.8 145.0L433.2 152.0L440.8 159.0M412.8 145.0L405.2 152.0L412.8 159.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<g data-at="mv" data-fx="fade"><text x="1010" y="60" font-weight="500">A second factor at sign-in</text><text x="1010" y="112">Likelihood falls to 2: medium</text></g>
<g data-at="ts" data-fx="fade"><text x="1010" y="230" font-weight="500">Another finding: the lobby screen</text><text x="1010" y="282">Two years without an update: 4</text><text x="1010" y="334">All it shows is the weather: 1</text></g>
```

Now, is this one urgent? Say that Polar gives each finding two scores, from one to five. [l1] How likely is it to go wrong? In the last fake phishing email, nine of the 20 contractors clicked. Let's call that a four. [l2] And how bad would it be? They're working on the new customer system, so they can open every customer's file. Let's call that a four, too. [k] Four times four is 16, and on Polar's scale, that's high. Every company has its own scale, so use theirs. [more] Now watch what moves it. [mv] Say that you can't sign in at Polar without a second factor. A stolen password isn't enough anymore, so the likelihood drops to two. That's eight, and it's medium. They're still the same customer files, so the impact doesn't change. [ts] And here's another finding. The screen in the lobby hasn't been updated in two years, so it'd be easy to get into. That's a four. But it's on a network of its own, and all it shows is the weather, so the impact's a one. Four times one is four, and that's low. So likelihood is about how easy it is to get in. And impact is about what's in there.

## When is it closed? (follow)

```screen
# "It's fixed" is where you start checking
timeline 0..10 pad=190
- @d1 0 September ;; Finding written
- @d2 2 ^ October ;; The 30 are trained
- @d3 4 January 1 ;; The new rule starts
- @d4 9.6 June ;; You test it again
- @d5 span green 4..9.6 Pick people who joined in here
note @e1 What you test ;; @e2 15 people who joined after January 1, all of them enrolled
```

So let's go back, and send Polar the good one. [d1] It goes out in September. [d2] In October, they train the 30 people. Is it closed? [pause 1] No. That's the condition again. [d3] On January 1, the new rule starts. No course, no email. The {IT|I T} manager tells you that it's working. Now is it closed? [pause 1] Not yet. That's what they told you, and you haven't seen it. [d4] So in June, you come back, [d5] and you only look at people who joined after January 1. [e1] They're the ones who show you if the fix works. [e2] You pick 15, and every one of them is enrolled. Now it's closed. Polar could also have said no. If management decides to live with a risk, and somebody signs for it, that goes in the report, too. But it doesn't change the rating.

## Five parts, and a rating (recap)

```screen
# Five questions, and then a rating
recap
- @r1 Condition | What did we find?
- @r2 Criteria | What should have happened?
- @r3 Cause | Why did it happen?
- @r4 Effect | What could go wrong?
- @r5 Recommendation | What should be done, and by whom?
- @r6 Rating | Likelihood times impact
```

So here's the whole thing. [r1] The condition is what you found, with numbers. [r2] The criteria's the rule. [r3] The cause is why, [r4] and the effect is what could happen because of it. [r5] The recommendation fixes the cause, and it has somebody's name on it. [r6] And for the rating, it's how likely, times how bad.

## One from the book (question)

Here's one from the practice set. Bear Co. has a server that still uses the password it came with, and you're given four facts about it. Three of them are about how likely it is that somebody gets in, and only one's about the damage. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Getting in, or what happens then?
[left 32]
note @a1 Likelihood ;; How easy is it to get in?
note @a2 Impact ;; What would they find?
[right]
answers
- @ok The server holds the payroll records of every Bear employee
- @x1 The server can be reached by anyone on the internet ;; More people can try
- @x2 Default passwords for this product are published on the vendor's website ;; Easier to get in
- @x3 Monitoring would alert the security team to any sign-in within minutes ;; Harder to get away with
```

[a1] For each fact, ask if it's about getting in, [a2] or about what's there. [ok] The payroll records are what's there. If somebody gets in, that's the damage, so this one's the impact. [x1] If anyone on the internet can reach it, more people can try. That's likelihood. [x2] A password that's on the vendor's website makes it easier. That's likelihood, too. [x3] And monitoring's another control. It would catch somebody quickly, so it brings the likelihood down.

## Where to go next (outro)

And before you send your next finding, read only the recommendation, and ask yourself if you'd be back in a year. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, somebody's buying an old ferry, and the bid has to go by email. It takes one key to keep it secret, and a different one to prove who sent it. [date] See you there.
