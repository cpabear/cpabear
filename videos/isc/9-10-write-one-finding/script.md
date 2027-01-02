---
number: 9.10
title: Write one finding, // in five parts
subtitle: A sentence that gets the right thing fixed
bear: reg
spoken: shine
links: Security Testing: the chapter, its practice questions, and simulations
---

## The finding that came back (hook)

```screen
# What do you hand over __@t0 at the end of a test__?
[left 38]
image report 1:1 w=440
[right]
big @a1 A __@a1b* security assessment report__
list plain
- @a2 __@a2b A finding__ is one page, about one problem
- @a3 It can be true, and __@a3b=yellow still be no help__
--- @yo
# One finding, from __@yo1 Polar Inc.__
[left 58]
doc Polar Inc. ;; Security assessment, Year 1
- @f1 Finding | __@f1b Some people aren't trained__
- @f2 Response | __@f2b Trained 30 people__
- @f3 Status | __@f3b Closed__
[right]
big @n1 ((@n1b 30)) people
text @n1c They __@n1d never had__ the training
--- @yt
# A year later, __@yt1=yellow it is back__
buckets
- Year 1
  - 30 people with no training
- @n2 __@n2+0.2 Year 2__
  - @n2b ((@n2c=black 26)) people with no training
text @n3 __@n3b Different people__, and __@n3c=yellow the same problem__
text @n4 Polar Inc. fixed __@n4b what you wrote down__
text @n5 So the trouble is __@n5b* in the sentence__
```

When you test a company's security, you hand over a report [t0] at the end. [a1] It's called [a1b] a security assessment report. [a2] Each problem gets a page of its own in there, and that page is called [a2b] a finding. [a3] And a finding can be true, and [a3b] still be no help at all. [pause 0.8] [yo] [n1] You found [n1b] 30 people at [yo1] Polar [n1c] who'd [n1d] never had the security training. So you wrote it up. [f1] [f1b] "Some people aren't trained." Polar read it, [f2] [f2b] put all 30 of them in a room on a Friday afternoon, and gave them the course. [f3] Then somebody [f3b] marked it closed. [yt] A year later, [yt1] you come back, and count again. [n2] [n2b] There are [n2c] 26 of them. [n3] [n3b] They're different people, and it's [n3c] the same problem. Did Polar do anything wrong? [pause 1] Not really. [n4] They fixed [n4b] what you wrote down. [n5] So the trouble's [n5b] in the sentence. [title] In this video, we'll write it again, [page] in five parts, so that [rec] the right thing gets fixed. And then we'll decide [rate] how serious it is.

## What you found, and what was expected (page)

```screen
# A finding has __@t1 five parts__
svg h=490
<rect x="0" y="4" width="1560" height="464" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="66" font-weight="500" style="font-size:42px" hl="k1">Condition</text></g>
<path class="gr" d="M48 102H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="156" font-weight="500" style="font-size:42px">Criteria</text></g>
<path class="gr" d="M48 192H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="246" font-weight="500" style="font-size:42px">Cause</text></g>
<path class="gr" d="M48 282H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="336" font-weight="500" style="font-size:42px">Effect</text></g>
<path class="gr" d="M48 372H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="426" font-weight="500" style="font-size:42px">Recommendation</text></g>
--- @co
# Condition: __@co1 what did you find__?
list plain
- @x1 "Some people": __@x1b=yellow which people__, out of how many?
big @c1 ((@c1a 30)) of the ((@c1b 330)) people were never enrolled
list plain
- @c1c That includes __@c1d every contractor__
- @c1e Now a manager can __@c1f* check it__
--- @cr
# Criteria: __@cr1 what should have happened__?
[left 38]
image criteria-measuring-stick 1:1 w=440
[right]
big @c2 "Everybody takes the course, __@c2b every year__"
list plain
- @r1 __@r1b Polar Inc.'s own policy__ says so
- @r2 Or use __@r2b a standard__ that applies to it
- @r3 "I'd do it differently" __@r3b=yellow* is not a finding__
--- @ga
# So far, it is just __@ga1 a gap__
svg h=330
<g data-at="g1" data-fx="fade"><text x="0" y="80" class="ax">The policy says</text><text x="0" y="150" font-weight="500" style="font-size:56px" hl="g1+0.4">Everybody</text></g>
<g data-at="g2" data-fx="fade"><text x="980" y="80" class="ax">You saw</text><text x="980" y="150" font-weight="500" style="font-size:56px" hl="g2+0.4">300 of 330 enrolled</text></g>
<arrow x="390" y="92" width="500" class="gray" text="The gap" data-at="ga1" />
```

Here's the page, and it has [t1] five parts. The first one's called [k1] the condition. [co] [co1] What did you find? [x1] "Some people" won't do. [x1b] Which people, and out of how many? [c1] It's [c1a] 30 out of [c1b] 330, and [c1c] that includes [c1d] every contractor. [c1e] Now a manager can go and [c1f] check it. [cr] The second part's the criteria. [cr1] What should've happened? This is where you point to the rule. [r1] [r1b] Polar's own policy [c2] says everybody takes the course, [c2b] every year. It has to be a rule that the company's agreed to, or [r2] [r2b] a standard that applies to it. [r3] If all you've got is that you'd have done it differently, [r3b] you don't have a finding. [ga] So far, [ga1] it's just a gap. On one side, [g1] there's what the policy says, and on the other side, [g2] there's what you saw.

## Keep asking why (why)

```screen
# Cause: __@t1 why did it happen__?
[left 62]
svg h=400
<text x="0" y="46" font-weight="500" style="font-size:46px" data-at="y1" data-fx="fade" hl="y1+0.3">Rosa never got the course</text>
<g data-at="w2" data-fx="fade"><text x="50" y="146" class="ax" style="font-size:46px">Why?</text></g><g data-at="y2" data-fx="fade"><text x="190" y="146" style="font-size:46px" hl="y2+0.2">Nobody enrolled her</text></g>
<g data-at="w3" data-fx="fade"><text x="100" y="246" class="ax" style="font-size:46px">Why?</text></g><g data-at="y3" data-fx="fade"><text x="240" y="246" style="font-size:46px" hl="y3+0.2">HR doesn't have her name</text></g>
<g data-at="w4" data-fx="fade"><text x="150" y="346" class="ax" style="font-size:46px">Why?</text></g><g data-at="y4" data-fx="fade"><text x="290" y="346" style="font-size:46px" hl="y4+0.2">Procurement hires contractors</text></g>
[right]
image @img search 1:1 w=400
--- @st
# When do you __@st1 stop asking__?
[left 38]
image broken-pipe 1:1 w=450
[right]
big @s1 When somebody __@s1b* could change it__
list plain
- @y5 "People were careless" __@y5b=yellow is not a cause__
- @y6 What was __@y6b counting on them__ to be careful?
```

Next is the cause, and that's the part that was missing. [t1] Why did it happen? Don't stop at the first answer. [img] [y1] Take Rosa, a contractor. She never got the course. [w2] Why? [y2] Because nobody enrolled her. That's true, but it doesn't help you. [w3] Why didn't they? [y3] Because the training system copies its names from HR, and she isn't there. [w4] And why not? [y4] Because contractors go through procurement, and procurement doesn't tell HR. [st] Now you can [st1] stop, because [s1] somebody [s1b] could change that on Monday. [y5] If you end up at "people were careless," [y5b] keep going. You can't fix careless. [y6] But you can usually find out [y6b] what was counting on them to be careful.

## Before it, and after it (mix)

```screen
# The cause comes __@t1 before__, and the effect comes __@t2 after__
svg h=330
<g data-at="b1" data-fx="fade"><text x="230" y="60" text-anchor="middle" font-weight="500" hl="b1+0.2">Cause</text><text x="230" y="190" text-anchor="middle" style="font-size:40px">Nobody tells HR</text><text x="230" y="240" text-anchor="middle" style="font-size:40px">about contractors</text></g>
<g data-at="b2" data-fx="fade"><text x="790" y="60" text-anchor="middle" font-weight="500" hl="b2+0.2">Condition</text><text x="790" y="190" text-anchor="middle" style="font-size:40px">30 people were</text><text x="790" y="240" text-anchor="middle" style="font-size:40px">never enrolled</text></g>
<g data-at="b3" data-fx="fade"><text x="1350" y="60" text-anchor="middle" font-weight="500" hl="b3+0.2">Effect</text><text x="1350" y="190" text-anchor="middle" style="font-size:40px">Somebody gives</text><text x="1350" y="240" text-anchor="middle" style="font-size:40px">away a password</text></g>
<trail y="112" stops="b1 230, b2 790, b3 1350" />
--- @qu
# Is this __@qu1 a cause, or an effect__?
big "Former employees __@q1 could copy the customer list__"
list plain
- @q2 __@q2b* An effect__: it is what could __@q2c happen next__
- @q3 It doesn't say __@q3b=yellow why their access was still open__
--- @pg
# Now the page says __@pg1 why__, and __@pg2 what could go wrong__
svg h=490
<rect x="0" y="4" width="1560" height="464" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="66" font-weight="500" style="font-size:42px">Condition</text><text x="450" y="66" style="font-size:42px">30 of 330 people were never enrolled</text></g>
<path class="gr" d="M48 102H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="156" font-weight="500" style="font-size:42px">Criteria</text><text x="450" y="156" style="font-size:42px">Everybody takes the course, every year</text></g>
<path class="gr" d="M48 192H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="246" font-weight="500" style="font-size:42px" hl="c1">Cause</text><g data-at="c1" data-fx="fade"><text x="450" y="246" style="font-size:42px" hl="c1+0.4">Names come only from HR, once a year</text></g></g>
<path class="gr" d="M48 282H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="336" font-weight="500" style="font-size:42px" hl="c2">Effect</text><g data-at="c2" data-fx="fade"><text x="450" y="336" style="font-size:42px" hl="c2+0.4">Somebody untrained gives away a password</text></g></g>
<path class="gr" d="M48 372H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="426" font-weight="500" style="font-size:42px">Recommendation</text></g>
text @c3 Write it for somebody who has __@c4 never heard of a training system__
```

The fourth part's the effect, and people mix it up with the cause. So put them on a line. [b2] In the middle, there's what you found. [b1] The cause is what came [t1] before it. [b3] And the effect is what could come [t2] after. [qu] If you read "former employees [q1] could copy the customer list," is that [qu1] a cause, or an effect? [pause 1.5] [q2] It's [q2b] an effect. It's what could [q2c] happen next. [q3] It doesn't tell you [q3b] why their access was still open. [pg] So here's our page again. [c1] [pg1] The cause goes in. [c2] [pg2] And so does the effect. [c3] Write that one for somebody who's [c4] never heard of a training system. They want to know what it could cost them, and why nobody noticed.

## Fix the cause (rec)

```screen
# Recommendation: __@t0 what should they do__?
table They could | <What it fixes | <A year later
- @t1 Train __@t1+0.2 these 30 people__ | <@t1b __@t1b+0.2=yellow Only the condition__ | <@t1c 26 new ones
- @t2 Remind __@t2+0.2 procurement__ | <@t2b Somebody has to remember | <@t2c __@t2c+0.2=yellow Somebody forgot__
- @t3 No course, __@t3+0.5 no email account__ | <@t3b __@t3d* The cause__ | <@t3c Nobody slips by
--- @pg
# __@pg1 One thing to do__, and __@pg2 one person who owns it__
svg h=490
<rect x="0" y="4" width="1560" height="464" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="66" font-weight="500" style="font-size:42px">Condition</text><text x="450" y="66" style="font-size:42px">30 of 330 people were never enrolled</text></g>
<path class="gr" d="M48 102H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="156" font-weight="500" style="font-size:42px">Criteria</text><text x="450" y="156" style="font-size:42px">Everybody takes the course, every year</text></g>
<path class="gr" d="M48 192H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="246" font-weight="500" style="font-size:42px">Cause</text><text x="450" y="246" style="font-size:42px">Names come only from HR, once a year</text></g>
<path class="gr" d="M48 282H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="336" font-weight="500" style="font-size:42px">Effect</text><text x="450" y="336" style="font-size:42px">Somebody untrained gives away a password</text></g>
<path class="gr" d="M48 372H1512" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="426" font-weight="500" style="font-size:42px" hl="c1">Recommendation</text><g data-at="c1" data-fx="fade"><text x="450" y="426" style="font-size:42px" hl="c1+0.4">No course, no email account. Owner: the IT manager</text></g></g>
text @m1 __@m1+0.2 You recommend__, and __@m2 management decides__
text @m3 Its answer goes beside it, __@m3b with a date__
```

The last part's the recommendation. [t0] What should Polar do? [t1] They could train the 30 people. They should. [t1b] But that only fixes the condition, [t1c] and we know how that went. [t2] They could remind procurement to tell HR. [t2b] Then it all depends on somebody remembering, [t2c] and one day, they won't. [t3] Or, they could stop opening email accounts for people who aren't enrolled. [t3b] Everybody needs email, so everybody gets the course. [t3c] Nobody has to remember anything. [t3d] That's the one that fixes the cause. [pg] So that goes on the page, [c1] with [pg1] one thing to do, and [pg2] one person who owns it. [m1] You recommend, and [m2] Polar's management decides. [m3] They write their answer beside it, [m3b] with a date.

## How serious is it? (rate)

```screen
# Each finding gets __@t1 two scores__
svg h=570
<rect x="134" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="24" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="434" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="434" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="584" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="584" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="734" y="288" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="112" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" /><rect x="734" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<g data-at="k" data-fx="fade" data-hide="1"><circle cx="655" cy="152" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<text x="205" y="429" text-anchor="middle" style="font-size:36px">1</text><text x="205" y="341" text-anchor="middle" style="font-size:36px">2</text><text x="205" y="253" text-anchor="middle" style="font-size:36px">3</text><text x="205" y="165" text-anchor="middle" style="font-size:36px">4</text><text x="205" y="77" text-anchor="middle" style="font-size:36px">5</text><text x="96" y="429" text-anchor="middle" class="ax" style="font-size:36px">1</text><text x="205" y="506" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="355" y="429" text-anchor="middle" style="font-size:36px">2</text><text x="355" y="341" text-anchor="middle" style="font-size:36px">4</text><text x="355" y="253" text-anchor="middle" style="font-size:36px">6</text><text x="355" y="165" text-anchor="middle" style="font-size:36px">8</text><text x="355" y="77" text-anchor="middle" style="font-size:36px">10</text><text x="96" y="341" text-anchor="middle" class="ax" style="font-size:36px">2</text><text x="355" y="506" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="505" y="429" text-anchor="middle" style="font-size:36px">3</text><text x="505" y="341" text-anchor="middle" style="font-size:36px">6</text><text x="505" y="253" text-anchor="middle" style="font-size:36px">9</text><text x="505" y="165" text-anchor="middle" style="font-size:36px">12</text><text x="505" y="77" text-anchor="middle" style="font-size:36px">15</text><text x="96" y="253" text-anchor="middle" class="ax" style="font-size:36px">3</text><text x="505" y="506" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="655" y="429" text-anchor="middle" style="font-size:36px">4</text><text x="655" y="341" text-anchor="middle" style="font-size:36px">8</text><text x="655" y="253" text-anchor="middle" style="font-size:36px">12</text><text x="655" y="165" text-anchor="middle" style="font-size:36px">16</text><text x="655" y="77" text-anchor="middle" style="font-size:36px">20</text><text x="96" y="165" text-anchor="middle" class="ax" style="font-size:36px">4</text><text x="655" y="506" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="805" y="429" text-anchor="middle" style="font-size:36px">5</text><text x="805" y="341" text-anchor="middle" style="font-size:36px">10</text><text x="805" y="253" text-anchor="middle" style="font-size:36px">15</text><text x="805" y="165" text-anchor="middle" style="font-size:36px">20</text><text x="805" y="77" text-anchor="middle" style="font-size:36px">25</text><text x="96" y="77" text-anchor="middle" class="ax" style="font-size:36px">5</text><text x="805" y="506" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="505" y="564" text-anchor="middle" font-weight="500">Likelihood</text><text transform="translate(38 240) rotate(-90)" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="l1" data-fx="fade"><text x="980" y="56" font-weight="500">How likely is it?</text></g>
<g data-at="l1b" data-fx="fade"><text x="980" y="108" hl="l1b+0.2">9 of 20 contractors clicked</text></g>
<g data-at="l1c" data-fx="fade"><text x="980" y="160" hl="l1c+0.2">Likelihood: 4</text></g>
<g data-at="l2" data-fx="fade"><text x="980" y="262" font-weight="500">How bad would it be?</text></g>
<g data-at="l2b" data-fx="fade"><text x="980" y="314" hl="l2b+0.2">Every customer's file</text></g>
<g data-at="l2c" data-fx="fade"><text x="980" y="366" hl="l2c+0.2">Impact: 4</text></g>
<g data-at="k2" data-fx="fade"><text x="980" y="468" font-weight="500" hl="k2+0.2">4 × 4 = 16</text></g>
<g data-at="k3" data-fx="fade"><text x="980" y="520" hl="k3+0.2*">High: 10 to 16</text></g>
--- @more
# What moves __@mo1 the likelihood__?
svg h=570
<rect x="134" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="24" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="434" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="434" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="584" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="584" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="734" y="288" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="112" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" /><rect x="734" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<circle cx="655" cy="152" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 7" />
<g data-at="mvc+0.4" data-fx="fade" data-hide="1"><circle cx="355" cy="152" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<text x="205" y="429" text-anchor="middle" style="font-size:36px">1</text><text x="205" y="341" text-anchor="middle" style="font-size:36px">2</text><text x="205" y="253" text-anchor="middle" style="font-size:36px">3</text><text x="205" y="165" text-anchor="middle" style="font-size:36px">4</text><text x="205" y="77" text-anchor="middle" style="font-size:36px">5</text><text x="96" y="429" text-anchor="middle" class="ax" style="font-size:36px">1</text><text x="205" y="506" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="355" y="429" text-anchor="middle" style="font-size:36px">2</text><text x="355" y="341" text-anchor="middle" style="font-size:36px">4</text><text x="355" y="253" text-anchor="middle" style="font-size:36px">6</text><text x="355" y="165" text-anchor="middle" style="font-size:36px">8</text><text x="355" y="77" text-anchor="middle" style="font-size:36px">10</text><text x="96" y="341" text-anchor="middle" class="ax" style="font-size:36px">2</text><text x="355" y="506" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="505" y="429" text-anchor="middle" style="font-size:36px">3</text><text x="505" y="341" text-anchor="middle" style="font-size:36px">6</text><text x="505" y="253" text-anchor="middle" style="font-size:36px">9</text><text x="505" y="165" text-anchor="middle" style="font-size:36px">12</text><text x="505" y="77" text-anchor="middle" style="font-size:36px">15</text><text x="96" y="253" text-anchor="middle" class="ax" style="font-size:36px">3</text><text x="505" y="506" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="655" y="429" text-anchor="middle" style="font-size:36px">4</text><text x="655" y="341" text-anchor="middle" style="font-size:36px">8</text><text x="655" y="253" text-anchor="middle" style="font-size:36px">12</text><text x="655" y="165" text-anchor="middle" style="font-size:36px">16</text><text x="655" y="77" text-anchor="middle" style="font-size:36px">20</text><text x="96" y="165" text-anchor="middle" class="ax" style="font-size:36px">4</text><text x="655" y="506" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="805" y="429" text-anchor="middle" style="font-size:36px">5</text><text x="805" y="341" text-anchor="middle" style="font-size:36px">10</text><text x="805" y="253" text-anchor="middle" style="font-size:36px">15</text><text x="805" y="165" text-anchor="middle" style="font-size:36px">20</text><text x="805" y="77" text-anchor="middle" style="font-size:36px">25</text><text x="96" y="77" text-anchor="middle" class="ax" style="font-size:36px">5</text><text x="805" y="506" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="505" y="564" text-anchor="middle" font-weight="500">Likelihood</text><text transform="translate(38 240) rotate(-90)" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="mv" data-fx="fade"><text x="980" y="56" font-weight="500" hl="mvb">A second factor at sign-in</text></g>
<g data-at="mvc" data-fx="fade"><text x="980" y="160" hl="mvc+0.3">Likelihood: from 4 to 2</text></g>
<g data-at="mve" data-fx="fade"><text x="980" y="212" hl="mve+0.2">Impact: still 4</text></g>
<g data-at="mvd" data-fx="fade"><text x="980" y="314" font-weight="500" hl="mvd+0.2">2 × 4 = 8</text></g>
<g data-at="mvd+0.7" data-fx="fade"><text x="980" y="366" hl="mvd+1*">Medium: 5 to 9</text></g>
<road y="152" from="614" to="540" data-at="mvc" />
<road y="152" from="470" to="402" data-at="mvc+0.3" />
--- @ts
# Another finding: __@ts1 the screen in the lobby__
svg h=570
<rect x="134" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="134" y="24" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" />
<rect x="284" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="284" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="112" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="284" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="434" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="434" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="200" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="434" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="434" y="24" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" />
<rect x="584" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:0.45" /><rect x="584" y="288" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="584" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="112" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="584" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<rect x="734" y="376" width="142" height="80" rx="6" style="fill:var(--building);fill-opacity:1" /><rect x="734" y="288" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="200" width="142" height="80" rx="6" style="fill:var(--tint);fill-opacity:0.6" /><rect x="734" y="112" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" /><rect x="734" y="24" width="142" height="80" rx="6" style="fill:var(--green);fill-opacity:0.42" />
<g data-at="s3" data-fx="fade" data-hide="1"><circle cx="655" cy="416" r="35" fill="#ffffff" stroke="var(--text)" stroke-width="5" /></g>
<text x="205" y="429" text-anchor="middle" style="font-size:36px">1</text><text x="205" y="341" text-anchor="middle" style="font-size:36px">2</text><text x="205" y="253" text-anchor="middle" style="font-size:36px">3</text><text x="205" y="165" text-anchor="middle" style="font-size:36px">4</text><text x="205" y="77" text-anchor="middle" style="font-size:36px">5</text><text x="96" y="429" text-anchor="middle" class="ax" style="font-size:36px">1</text><text x="205" y="506" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="355" y="429" text-anchor="middle" style="font-size:36px">2</text><text x="355" y="341" text-anchor="middle" style="font-size:36px">4</text><text x="355" y="253" text-anchor="middle" style="font-size:36px">6</text><text x="355" y="165" text-anchor="middle" style="font-size:36px">8</text><text x="355" y="77" text-anchor="middle" style="font-size:36px">10</text><text x="96" y="341" text-anchor="middle" class="ax" style="font-size:36px">2</text><text x="355" y="506" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="505" y="429" text-anchor="middle" style="font-size:36px">3</text><text x="505" y="341" text-anchor="middle" style="font-size:36px">6</text><text x="505" y="253" text-anchor="middle" style="font-size:36px">9</text><text x="505" y="165" text-anchor="middle" style="font-size:36px">12</text><text x="505" y="77" text-anchor="middle" style="font-size:36px">15</text><text x="96" y="253" text-anchor="middle" class="ax" style="font-size:36px">3</text><text x="505" y="506" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="655" y="429" text-anchor="middle" style="font-size:36px">4</text><text x="655" y="341" text-anchor="middle" style="font-size:36px">8</text><text x="655" y="253" text-anchor="middle" style="font-size:36px">12</text><text x="655" y="165" text-anchor="middle" style="font-size:36px">16</text><text x="655" y="77" text-anchor="middle" style="font-size:36px">20</text><text x="96" y="165" text-anchor="middle" class="ax" style="font-size:36px">4</text><text x="655" y="506" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="805" y="429" text-anchor="middle" style="font-size:36px">5</text><text x="805" y="341" text-anchor="middle" style="font-size:36px">10</text><text x="805" y="253" text-anchor="middle" style="font-size:36px">15</text><text x="805" y="165" text-anchor="middle" style="font-size:36px">20</text><text x="805" y="77" text-anchor="middle" style="font-size:36px">25</text><text x="96" y="77" text-anchor="middle" class="ax" style="font-size:36px">5</text><text x="805" y="506" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="505" y="564" text-anchor="middle" font-weight="500">Likelihood</text><text transform="translate(38 240) rotate(-90)" text-anchor="middle" font-weight="500">Impact</text>
<g data-at="s1" data-fx="fade"><text x="980" y="56" font-weight="500" hl="s1b">No update in two years</text></g>
<g data-at="s1c" data-fx="fade"><text x="980" y="108" hl="s1c+0.2">Likelihood: 4</text></g>
<g data-at="s2" data-fx="fade"><text x="980" y="210" font-weight="500" hl="s2b">It shows the weather</text></g>
<g data-at="s2c" data-fx="fade"><text x="980" y="262" hl="s2c+0.2">Impact: 1</text></g>
<g data-at="s3" data-fx="fade"><text x="980" y="364" font-weight="500" hl="s3+0.2">4 × 1 = 4</text></g>
<g data-at="s3+0.8" data-fx="fade"><text x="980" y="416" hl="s3+1*">Low: 1 to 4</text></g>
--- @su
# So what do __@su1 the two scores__ ask?
buckets h=230
- @u1 ![knock-or-break-in] __@u1+0.2 Likelihood__
  - @u1b How easy is it __@u1c* to get in__?
- @u2 ![safe] __@u2+0.2 Impact__
  - @u2b What is __@u2c* in there__?
```

Now, is this one urgent? Say that Polar gives each finding [t1] two scores, from one to five. [l1] How likely is it to go wrong? In the last fake phishing email, [l1b] nine of the 20 contractors clicked. Let's call that [l1c] a four. [l2] And how bad would it be? They're working on the new customer system, so they can [l2b] open every customer's file. Let's call that [l2c] a four, too. [k] Four times four is [k2] 16, and on Polar's scale, [k3] that's high. Every company has its own scale, so use theirs. [more] Now watch what moves it. [mv] Say that you can't sign in at Polar [mvb] without a second factor. A stolen password isn't enough anymore, so [mo1] the likelihood [mvc] drops to two. That's [mvd] eight, and it's medium. They're still the same customer files, so the impact [mve] doesn't change. [ts] And here's another finding. [ts1] The screen in the lobby [s1] hasn't been [s1b] updated in two years, so it'd be easy to get into. That's [s1c] a four. But it's on a network of its own, and [s2] all it shows is [s2b] the weather, so the impact's [s2c] a one. Four times one is [s3] four, and that's low. [su] So [u1] likelihood is about [su1] [u1b] how easy it is [u1c] to get in. [u2] And impact is about [u2b] what's [u2c] in there.

## Where does your page go? (report)

```screen
# __@t1 Your finding__ is one page in the report
[left 38]
image report-anatomy 1:1 w=440
[right]
text @a0 What goes __@a0b around it__?
big @a1 First, __@a1b* the executive summary__
list plain
- @a2 One page, for the people __@a2b who run the company__
- @a3 In plain words: __@a3b what is serious__
--- @sc
# Next comes __@sc1* the scope__
buckets
- @s1 __@s1+0.2 What you tested__
  - @s1b The email system, and the training
  - @s1c From __@s1d June to August__
- @s2 __@s2+0.2=yellow What you didn't__
  - @s2b The warehouse system
text @s3 If you don't say so, somebody will think __@s3b=yellow it passed__
--- @fi
# Then come __@fi1 the findings__
list numbers
- @f1 __@f1b The most serious__ goes first
- @f2 Each one has __@f2b its rating__
- @f3 And the company's __@f3b answer__
--- @dl
# The rating also sets __@dl1 the deadline__
table Polar Inc.'s rule | Time to fix it
- @d1 High | ((@d1b 120)) days
- @d2 Low | __@d2b A year__
```

Your finding is [t1] one page in the report. [a0] So what goes [a0b] around it? [a1] First, there's [a1b] the executive summary. [a2] That's one page, for the people [a2b] who run Polar. They may not read any further, so [a3] it says in plain words [a3b] what's serious, and what you need from them. [sc] Next comes [sc1] the scope. [s1] That's what you tested, and when. [s1b] You looked at the email system, and the training, [s1c] from [s1d] June to August. [s2] And say what you didn't test. [s2b] You never opened the warehouse system. [s3] If you leave that out, somebody will think [s3b] it passed. [fi] Then come [fi1] the findings, and [f1] [f1b] the most serious one goes first. [f2] Each one has [f2b] its rating, [f3] and [f3b] Polar's answer. [dl] And the rating sets [dl1] the deadline. [d1] At Polar, a high finding has to be fixed in [d1b] 120 days. [d2] A low one can take [d2b] a year.

## When is it closed? (follow)

```screen
# Is it closed when __@t1 the 30 are trained__?
timeline 0..10 pad=190
- @d1 0 September ;; Finding written
- @d2 2.4 ^ October ;; The 30 are trained
big @o1 No. That fixes only __@o1b=yellow the condition__
--- @ja
# Is it closed when __@ja1 they say it works__?
timeline 0..10 pad=190
- 0 September ;; Finding written
- 2.4 ^ October ;; The 30 are trained
- @d3 5 January 1 ;; The new rule starts
text @d3b The rule: __@d3c no course, no email__
big @o2 Not yet. You __@o2b=yellow haven't seen it__
--- @ju
# It is closed when __@ju1 you have tested it__
timeline 0..10 pad=190
- 0 September ;; Finding written
- 2.4 ^ October ;; The 30 are trained
- 5 January 1 ;; The new rule starts
- @d4 9.8 June ;; You test it again
- @d5 span green 5..9.8 Pick people who joined in here
text @e1 They show you __@e1b if the fix works__
big @e2 ((@e2b 15)) people, and __@e2c* all of them are enrolled__
--- @no
# What if management __@no1 says no__?
[left 38]
image signing 1:1 w=440
[right]
list plain
- @p1 It decides to __@p1b live with the risk__
- @p2 Somebody __@p2b signs for it__
- @p3 And that __@p3b goes in the report__
text @p4 But the rating __@p4b=yellow* stays the same__
--- @rf
# What if __@rf1=yellow the fix didn't work__?
[left 38]
image reopened-finding 1:1 w=450
[right]
list plain
- @h1 One of the 15 __@h1b=yellow has no course__
- @h2 Then the finding __@h2b* stays open__
- @h3 Back next year? It is __@h3b* a repeat finding__
- @h4 And it goes __@h4b higher up__
--- @wa
# How long do you __@wa1 have to wait__?
list plain
- @i1 On January 2, __@i1b=yellow nobody had joined yet__
- @i2 The new rule needs __@i2b some work to do__
big @i3 A control that runs every quarter needs __@i3b* at least one quarter__
```

So let's go back, and send Polar the good one. [d1] It goes out in September. [d2] In October, [t1] they train the 30 people. Is it closed? [pause 1] [o1] No. That's [o1b] the condition again. [ja] [d3] On January 1, the new rule starts. [d3b] [d3c] No course, no email. The {IT|I T} manager [ja1] tells you that it's working. Now is it closed? [pause 1] [o2] Not yet. That's what they told you, and [o2b] you haven't seen it. [ju] [d4] So in June, [ju1] you come back, [d5] and you only look at people who joined after January 1. [e1] They're the ones who show you [e1b] if the fix works. [e2] You pick [e2b] 15, and [e2c] every one of them is enrolled. Now it's closed. [no] Polar could also have [no1] said no. [p1] If management decides to [p1b] live with a risk, and [p2] somebody [p2b] signs for it, [p3] that [p3b] goes in the report, too. [p4] But it doesn't [p4b] change the rating. [pause 0.8] [rf] And what if [rf1] the fix hadn't worked? [h1] Say that one of the 15 [h1b] never got the course. [h2] Then the finding [h2b] stays open, and you write down why. [h3] If it's back in next year's report, it's called [h3b] a repeat finding. [h4] That usually goes [h4b] higher up, because the first answer didn't reach the cause. [wa] And give it time [wa1] before you test. [i1] On January 2, [i1b] nobody had joined yet. [i2] The new rule has to have [i2b] some work to do. [i3] So if a control runs every quarter, you wait for [i3b] at least one quarter.

## Five parts, and a rating (recap)

```screen
# __@t1 Five questions__, and then a rating
recap
- @r1 :search: Condition | @r1b __@r1c* What did we find?__
- @r2 :ruler: Criteria | @r2b __@r2c* What should have happened?__
- @r3 :git-branch: Cause | @r3b __@r3c* Why did it happen?__
- @r4 :triangle-alert: Effect | @r4b __@r4c* What could go wrong?__
- @r5 :wrench: Recommendation | @r5b __@r5c* What should be done, and by whom?__
- @r6 :gauge: Rating | @r6b __@r6c* Likelihood times impact__
```

[t1] So here's the whole thing. [r1] The condition is [r1b] [r1c] what you found, with numbers. [r2] The criteria's [r2b] [r2c] the rule. [r3] The cause is [r3b] [r3c] why, [r4] and the effect is [r4b] [r4c] what could happen because of it. [r5] The recommendation [r5b] fixes the cause, [r5c] and it has somebody's name on it. [r6] And for the rating, [r6b] [r6c] it's how likely, times how bad.

## Where to go next (outro)

[links] And before you send your next finding, read only the recommendation, and ask yourself if you'd be back in a year. [next] In the next video, a visitor sits down in a dentist's waiting room, and gets on the clinic's wireless network. We'll see what should have stopped it.
