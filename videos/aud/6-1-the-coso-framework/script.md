---
number: 6.1
title: The five parts of COSO // in one small company
subtitle: One missing $28,000, and five floors to look on
bear: lantern
question: MCQ-AUD-00312
---

## Two signatures (hook)

```screen
# Two people sign every check, and $28,000 is gone
[left 50]
image teashop 4:3 ;; A small tea workshop: three people filling tins at a long table, and one alone at a laptop by the window
[right]
table tight To Eucalyptus Supply |
- @pay Seven payments | $28,000
- @got Boxes received | 0
- @who Signatures | 0
```

Koala Inc. sells tea, and 14 people work there. It has a rule. Two people sign every check. [pay] Last year, somebody paid $28,000 to a company called Eucalyptus Supply, a little at a time. [got] No tea ever came, because there's no such company. So which of the two signers missed it? [who] Neither one. Nobody ever asked them. How can that happen, with a rule like that? [title] In this video, we'll turn COSO into a building with five floors, and walk through Koala until we find out which lights were off.

## From a cube to a building (cube)

```screen
# COSO draws it as a cube
svg h=600
<g data-at="topf" data-fx="fade"><path d="M610 190L760 90L1160 90L1010 190Z" fill="var(--track)" /><path d="M743 190l150 -100" stroke="var(--quiet)" stroke-width="3" /><path d="M877 190l150 -100" stroke="var(--quiet)" stroke-width="3" /></g>
<g data-at="side" data-fx="fade"><path d="M1010 190L1160 90L1160 490L1010 590Z" fill="var(--line)" /><path d="M1048 165v400" stroke="var(--quiet)" stroke-width="3" /><path d="M1085 140v400" stroke="var(--quiet)" stroke-width="3" /><path d="M1122 115v400" stroke="var(--quiet)" stroke-width="3" /></g>
<g data-at="front" data-fx="fade"><path d="M610 190L1010 190L1010 590L610 590Z" fill="var(--tint)" /><path d="M610 270h400" stroke="var(--green)" stroke-width="3" /><path d="M610 350h400" stroke="var(--green)" stroke-width="3" /><path d="M610 430h400" stroke="var(--green)" stroke-width="3" /><path d="M610 510h400" stroke="var(--green)" stroke-width="3" /></g>
<path d="M610 190h400v400h-400zM610 190l150 -100h400l-150 100M1160 90v400l-150 100" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="topf" data-fx="fade"><text x="0" y="60" font-weight="500">Three goals</text></g>
<g data-at="topf" data-fx="fade"><text x="0" y="108" class="ax">Operations, reporting,</text></g>
<g data-at="topf" data-fx="fade"><text x="0" y="154" class="ax">and compliance</text></g>
<g data-at="side" data-fx="fade"><text x="1250" y="300" font-weight="500">Four levels</text></g>
<g data-at="side" data-fx="fade"><text x="1250" y="348" class="ax">Entity, division,</text></g>
<g data-at="side" data-fx="fade"><text x="1250" y="394" class="ax">operating unit, function</text></g>
<g data-at="front" data-fx="fade"><text x="0" y="380" font-weight="500">Five components</text></g>
<g data-at="front" data-fx="fade"><text x="0" y="428" class="ax">What we came for</text></g>
```

COSO is the group behind the framework that almost everybody in the United States uses for internal control. And it usually draws it as a cube. [topf] Across the top are the things a company is trying to do. Run well, report reliably, and follow the law. As auditors, we mostly care about the reporting. [side] Down the side is every level of the company, from the whole thing to one small department. [front] And on the front are the five parts, or components. The cube is saying that you need all five, for every goal, at every level. That's true, but it's hard to picture. So let's take the front of it, and build something.

## Five floors (floors)

```screen
# Five floors, from the ground up
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g data-at="f1" data-fx="fade" data-hide="1"><rect x="50.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--tint)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--green)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--green)" /></g>
<g data-at="f2" data-fx="fade" data-hide="1"><rect x="50.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="f3" data-fx="fade" data-hide="1"><rect x="50.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="f4" data-fx="fade" data-hide="1"><rect x="50.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="f5" data-fx="fade" data-hide="1"><rect x="50.0" y="48" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--quiet)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
<g data-at="f5" data-fx="fade"><text x="540" y="86" font-weight="500">Monitoring</text></g><g data-at="f5" data-fx="fade"><text x="1130" y="86" class="ax">Is it still working?</text></g>
<g data-at="f4" data-fx="fade"><text x="540" y="186" font-weight="500">Information and communication</text></g><g data-at="f4" data-fx="fade"><text x="1130" y="186" class="ax">Who needs to know?</text></g>
<g data-at="f3" data-fx="fade"><text x="540" y="286" font-weight="500">Control activities</text></g><g data-at="f3" data-fx="fade"><text x="1130" y="286" class="ax">What do we do about it?</text></g>
<g data-at="f2" data-fx="fade"><text x="540" y="386" font-weight="500">Risk assessment</text></g><g data-at="f2" data-fx="fade"><text x="1130" y="386" class="ax">What could go wrong?</text></g>
<g data-at="f1" data-fx="fade"><text x="540" y="486" font-weight="500">Control environment</text></g><g data-at="f1" data-fx="fade"><text x="1130" y="486" class="ax">Do the leaders mean it?</text></g>
```

[f1] The ground floor is the control environment. That's the people at the top, and whether they mean what they say. Everything else stands on it. [f2] Next comes risk assessment. What could go wrong here? [f3] Then control activities. Those are the things you do about it, like a second signature. [f4] Then information and communication. Does the right person find out? [f5] And on the top floor, monitoring. Is all of this still working?

## The ground floor (env)

```screen
# The ground floor: do the leaders mean it?
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g data-at="lit" data-fx="fade" data-hide="1"><rect x="50.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--tint)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--green)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
note @said What the owner used to say ;; "I trust you. Just get it paid."
list numbers tight
- @p1 Integrity and ethics
- @p2 A board that oversees
- @p3 Clear authority
- @p4 Competent people
- @p5 People who answer for it
```

Start at the bottom. Koala's owner is busy. When somebody brought in a payment and asked who else had to sign, [said] the owner said, "I trust you. Just get it paid." Nobody meant any harm. But everybody learned that the rule didn't matter much. So what turns the light on? COSO has five principles for this floor. [p1] Honest leaders. [p2] A board that keeps an eye on them. [p3] Everybody knows who can approve what. [p4] People know how to do their jobs. [p5] And they answer for it when they don't. [lit] At Koala, the owner puts it in writing who can approve a payment, and then follows it, too.

## The second floor (risk)

```screen
# Risk assessment: the signatures were part of the paper
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--line)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--quiet)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="lit" data-fx="fade" data-hide="1"><rect x="50.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
svg h=560
<g data-at="a1" data-fx="fade"><text x="0" y="40" font-weight="500">By check</text></g>
<trail y="160" stops="a1 90, a2 370, a3 650, a4 930" />
<g data-at="a1"><icon name="receipt-text" x="90" y="76" size="46" /><text class="sm" x="90" y="224" text-anchor="middle">Bill</text></g><g data-at="a2"><icon name="banknote" x="370" y="76" size="46" /><text class="sm" x="370" y="224" text-anchor="middle">Check</text></g><g data-at="a3"><icon name="signature" x="650" y="76" size="46" /><text class="sm" x="650" y="224" text-anchor="middle">Two<tspan x="650" dy="42">signatures</tspan></text></g><g data-at="a4"><icon name="landmark" x="930" y="76" size="46" /><text class="sm" x="930" y="224" text-anchor="middle">Bank</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="350" font-weight="500">Online</text></g>
<trail y="470" stops="b1 90, b2 370, b3 930" />
<g data-at="b1"><icon name="receipt-text" x="90" y="386" size="46" /><text class="sm" x="90" y="534" text-anchor="middle">Bill</text></g><g data-at="b2"><icon name="laptop" x="370" y="386" size="46" /><text class="sm" x="370" y="534" text-anchor="middle">Website</text></g><g data-at="b3"><icon name="landmark" x="930" y="386" size="46" /><text class="sm" x="930" y="534" text-anchor="middle">Bank</text></g>
```

Up one floor. [a1] Here's how Koala used to pay a bill. The bill came in, [a2] somebody wrote a check, [a3] two people signed it, [a4] and it went to the bank. Last spring, Koala started paying online. [b1] The bill comes in, [b2] somebody types it into the bank's website, [b3] and the money's gone. What's missing? [pause 1.5] The signatures. Nobody took them away. There just wasn't any paper to sign, and nobody noticed, because nobody asked. [lit] So COSO has a principle for this. When something big changes, stop, and ask what it does to your controls. And notice who's asking. This is the company's own risk assessment. The auditor's is a different thing.

## The third floor (acts)

```screen
# Control activities: do something about it
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--line)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--quiet)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="lit" data-fx="fade" data-hide="1"><rect x="50.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
table Control | Kind
- @prev A second person approves each payment | Preventive
- @det The owner reads last month's payments | Detective
- @it Only the owner hands out logins | @itk Control over technology
```

Now Koala knows what could go wrong, so what does it do about it? [lit] That's the third floor. [prev] On the bank's website, one person enters the payment, and a second one approves it before any money moves. That's preventive. It stops the mistake. [det] And every month, the owner reads down the list of what went out. That's detective. It finds the mistake afterward. You want some of each. [it] And here's one that people put on the wrong floor. Only the owner can give somebody a login, and it gets shut off the day they leave. That's about computers, so it must be information and communication, right? [itk] No. It's a control over the technology, and COSO puts those right here, with a principle of their own.

## The fourth floor (info)

```screen
# Information and communication: who needs to know?
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--line)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--quiet)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="lit" data-fx="fade" data-hide="1"><rect x="50.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
doc New vendors this week ;; To the owner, every Monday
- @v Vendor | Eucalyptus Supply
- @by Added by | Accounting
- (hl@zero) @del Deliveries | 0
```

The warehouse manager at Koala had noticed something odd. Boxes come in every day, and there had never been one from Eucalyptus Supply. But who do you tell? The manager didn't know, so nobody heard about it. That's the fourth floor, and it was dark. [lit] Now there's a number to call. And every Monday, the system sends the owner a list of the new vendors. [v] Who they are, [by] who added them, [del] and what they've delivered. [zero] If that had gone out last year, this would have been over in a week. So the information has to be right, and it has to get to somebody who can use it. And that includes people outside the company, like a regulator.

## The top floor (mon)

```screen
# Monitoring: is it still working?
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--line)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--quiet)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--quiet)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--quiet)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--line)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--quiet)" /></g>
<g data-at="lit" data-fx="fade" data-hide="1"><rect x="50.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
list
- @ong Ongoing ;; Each month, read the list of payments that skipped approval
- @sep Separate ;; Once a year, an outsider tests 25 payments
- @fix Report it, and fix it ;; @again Then check that it got fixed
```

It's six months later. Is anybody still doing all of this? [lit] That's the top floor. [ong] Some of it is built into the work. You can skip the second approval in an emergency, so every month, somebody reads the list of payments that skipped it. That's an ongoing evaluation. [sep] And some of it is separate. Once a year, an accountant who has nothing to do with payments pulls 25 of them, and looks for that second approval. [fix] If it's missing, the owner hears about it, [again] and somebody goes back later to see that it got fixed. A problem that you report and never fix is still a problem.

## One list, three floors (sort)

```screen
# One list can be on three floors
[left 64]
table tight With the list of new vendors | Floor
- @t1 The system sends it to the owner | @a1! Information
- @t2 The owner calls any company that looks wrong | @a2! Control activity
- @t3 An outsider checks that the owner did | @a3! Monitoring
[right]
countdown Which floor?
```

Let's see if you can sort them. Take that list of new vendors. [t1] The system sends it to the owner every Monday. [t2] The owner goes down it, and calls any company that doesn't look right. [t3] And in December, somebody from outside checks that the owner really did that, every week. It's the same list. Which floor is each one on? [stop] Stop the video here, and work it out. [pause 8] Ask what each one does. The first one moves information to somebody who needs it. [a1] Fourth floor. The second one uses it to catch a mistake. [a2] So it's a control activity, on the third. And the last one doesn't look for bad vendors at all. It checks on a control. [a3] That's monitoring. On the exam, all three can sound the same.

## All five at once (whole)

```screen
# All five lights have to be on
[left 34]
svg h=560
<g><rect x="50.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--track)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--ahead)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--ahead)" /></g>
<g><rect x="50.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--ahead)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--track)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--ahead)" /></g>
<g data-at="tog" data-fx="fade" data-hide="1"><rect x="50.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="206.0" y="450" width="58" height="74" fill="var(--tint)" /><rect x="206.0" y="450" width="58" height="4" fill="var(--green)" /><rect x="290.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="448" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="448" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="448" width="50" height="4" fill="var(--green)" /></g>
<g data-at="tog" data-fx="fade" data-hide="1"><rect x="50.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="348" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="348" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="348" width="50" height="4" fill="var(--green)" /></g>
<g data-at="tog" data-fx="fade" data-hide="1"><rect x="50.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="248" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="248" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="248" width="50" height="4" fill="var(--green)" /></g>
<g data-at="tog" data-fx="fade" data-hide="1"><rect x="50.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="148" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="148" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="148" width="50" height="4" fill="var(--green)" /></g>
<g data-at="tog" data-fx="fade" data-hide="1"><rect x="50.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="50.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="130.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="130.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="210.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="210.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="290.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="290.0" y="48" width="50" height="4" fill="var(--green)" /><rect x="370.0" y="48" width="50" height="52" fill="var(--tint)" /><rect x="370.0" y="48" width="50" height="4" fill="var(--green)" /></g>
<path class="gr" d="M20 424H450" />
<path class="gr" d="M20 324H450" />
<path class="gr" d="M20 224H450" />
<path class="gr" d="M20 124H450" />
<path d="M20 524V24M450 524V24" stroke="var(--quiet)" stroke-width="3" />
<path d="M6 24H464" stroke="var(--text)" stroke-width="5" />
<path d="M0 524H470" stroke="var(--text)" stroke-width="5" />
[right]
table Each part must be |
- @pre Present | In the design
- @fun Functioning | Working as designed
- @tog Working with the rest | All five at once
note @maj A major deficiency ;; Not effective until it is fixed
```

So how many lights do you need? All of them. COSO says that each part has to be [pre] present, so it's there, in the design. It has to be [fun] functioning, so it works the way it was designed. [tog] And the five have to work together. Think back to Koala. The rule about two signatures was a good one. But it was one good rule, on one floor, in a building that was mostly dark. [maj] And if a problem seriously hurts the company's chances of reaching its goals, COSO calls it a major deficiency. Until it's fixed, management can't say that its internal control is effective.

## A way to remember them (recap)

```screen
# The letters spell CRIME
table | Component | Principles | It asks
- @r1 C | Control activities | 3 | <What do we do about it?
- @r2 R | Risk assessment | 4 | <What could go wrong?
- @r3 I | Information and communication | 3 | <Who needs to know?
- @r4 M | Monitoring | 2 | <Is it still working?
- @r5 E | Control environment | 5 | <Do the leaders mean it?
- (total) @r6 | | 17 |
```

Here's an easy way to remember all five. The letters spell crime. [r1] C is for control activities. [r2] R, risk assessment. [r3] I, information and communication. [r4] M, monitoring. [r5] And E is for the control environment, so remember that it comes last here, and first in the building. [r6] Together, they have 17 principles. You don't need to recite them. But a question can describe one, and ask you which part it belongs to.

## Your turn (question)

And here's one of those, from the book. Polar's {IT|I T} department has rules about its programs. You have to say which of the five components they belong to. Remember to ask what the rules do, not what they're about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask what the rules do
[left 46]
table What Polar does | Why
- @k1 Limits who can change programs | Stops a bad change
- @k2 Tests every change | Finds an error in time
[right]
answers
- @x2 Control environment ;; Leaders, honesty, and accountability
- @x1 Information and communication ;; Moves information
- @x3 Monitoring activities ;; Checks on the controls
- @ok Control activities
```

What do these rules do? [k1] They stop the wrong person from changing a program, [k2] and they catch a bad change before anybody uses it. Those are things you do about a risk. [ok] So they're control activities, and controls over technology have their own principle there. [x1] Information and communication is the tempting one, because it's about computers. But these rules don't move information to anybody. [x2] The control environment is about the people at the top. [x3] And monitoring would be somebody checking, later on, that these rules were followed.

## Where to go next (outro)

So nobody missed a signature at Koala. The floors around that rule were dark. [links] The full chapter is free on cpabear.com, along with practice questions on all 17 principles. [next] In the next video, we'll stay on the third floor, and look for the one person in an office who has too much power. [date] See you there.
