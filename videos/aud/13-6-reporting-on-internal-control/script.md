---
number: 13.6
title: Reporting on internal control: // one weakness is enough
subtitle: Two opinions on one company, and why they can differ
bear: isc
links: Reporting on Internal Control: the chapter, practice questions, and a simulation
question: MCQ-AUD-01015
---

## The open vault (hook)

```screen
# The money is all there, so what is the problem?
[left 50]
image vault 4:3 ;; A bank vault at night with its huge round door standing wide open, every gold bar still stacked neatly inside, and nobody around
[right]
note @a Is all the money there? ;; Yes, to the dollar
note @b Does the door lock? ;; No, and it hasn't all year
```

A bank leaves its vault open, all year long. On December 31, you count the money. [a] It's all there, to the dollar. [b] But the door still doesn't lock. So is the money right? Yes. Is the vault safe? No. Those are two questions, and they get two answers. [title] In this video, we'll answer both of them for a public company. We'll look for the open door, and then we'll write two opinions that seem to disagree. You'll see why one weakness is enough.

## Two opinions (two)

```screen
# A large public company gets two opinions
table  | Financial statements | Internal control (ICFR)
- @q The question | Are they fairly presented? | Did the controls work?
- @w The time | The whole year | One day, December 31
- @r Who reports | Management and the auditor | Management and the auditor
[full]
note @small! Smaller and newer public companies ;; Management still reports on its controls, but the auditor doesn't
```

Our client is Panda Industries, a large public company. So we follow the PCAOB, and do both audits together. [q] One opinion asks if the statements are fairly presented. The other one asks if its internal control over financial reporting was effective. On the exam, that's {ICFR|I C F R}. [w] The first covers the whole year. The second is about a single day, the last day of the year. Remember that date, because questions are built on it. [r] Panda's management reports on both, and so do we. [small] A smaller public company, or a newly public one that qualifies as an emerging growth company, doesn't need our opinion on its controls. But management still has to report on them, starting with the company's second annual report.

## Start at the top (path)

```screen
# Start at the top, and work down to a few controls
svg h=360
<trail y="150" stops="t1 150, t2 495, t3 840, t4 1185, t5 1530" />
<g data-at="t1"><icon name="file-text" x="150" y="66" size="52" /><text class="sm" x="150" y="214" text-anchor="middle">The statements<tspan x="150" dy="42">as a whole</tspan></text></g>
<g data-at="t2"><icon name="building" x="495" y="66" size="52" /><text class="sm" x="495" y="214" text-anchor="middle">Controls over the<tspan x="495" dy="42">whole company</tspan></text></g>
<g data-at="t3"><icon name="list-checks" x="840" y="66" size="52" /><text class="sm" x="840" y="214" text-anchor="middle">Accounts that<tspan x="840" dy="42">matter most</tspan></text></g>
<g data-at="t4"><icon name="footprints" x="1185" y="66" size="52" /><text class="sm" x="1185" y="214" text-anchor="middle">What could<tspan x="1185" dy="42">go wrong</tspan></text></g>
<g data-at="t5"><icon name="flask-conical" x="1530" y="66" size="52" /><text class="sm" x="1530" y="214" text-anchor="middle">Controls<tspan x="1530" dy="42">to test</tspan></text></g>
note @find! What we find at Panda ;; Anyone in shipping can change a ship date, and nobody reviews it
```

Panda has hundreds of controls, and we don't test them all. We work from the top down. [t1] Start with the statements as a whole, and the big risks. [t2] Then look at the controls over the whole company, like the audit committee, and the way that the books get closed. [t3] Then pick the accounts that could have a material error. For Panda, sales is one. [t4] Follow a sale through the system, and ask what could go wrong. [t5] And only then, choose the controls to test. [find] That's how we find Panda's open door. Anyone in the shipping department can change a ship date, and nobody reviews the changes. So a sale from January could move into December.

## Could, not did (weak)

```screen
# The test is what could happen
[left 50]
note @a Did a sale move? ;; We'll find out for the other opinion
[right]
note @b Could a material one move? ;; Yes, and more than a remote chance
[full]
text @mw So it is a ==@mw+0.6 material weakness==, even if nothing went wrong.
```

Now, did anybody move a sale? [a] We don't know yet. And for the opinion on controls, it isn't the question. [b] The question is if a material one could move, without anyone catching it in time. If there's a reasonable possibility of that, which only means more than remote, [mw] it's a material weakness. The vault is open. It doesn't matter if somebody has walked in.

## One is enough (opinions)

```screen
# For controls, there is no qualified opinion
table What we found | Opinion on the controls
- @o1 No material weakness | Unqualified
- @o2 Only significant deficiencies | Unqualified
- @o3 One material weakness | Adverse
- @o4 We weren't allowed to do the tests | Disclaimer, or we withdraw
note @no! Never "effective, except for..." ;; The door locks, or it doesn't
```

So what's the opinion? [o1] With no material weakness, it's unqualified. That's the PCAOB's word for clean. [o2] With only significant deficiencies, it's still unqualified. We tell the audit committee about those in writing, but the public report doesn't mention them. [o3] And with one material weakness, it's adverse. Not two, not five. One. [o4] If somebody limits what we can test, we disclaim, or we withdraw. [no] Notice what's missing. There's no qualified opinion. With the statements, you can say that everything is fine except for one account. But the controls as a whole are effective, or they aren't.

## Now the statements (more)

```screen
# We test more sales, since the control can't help us
[left 56]
columns h=430
- @c1 Planned | 40
- @c2 After the weakness | 220
[right]
note @res! What we found ;; Every sale is in the right year
note @op! So the statements ;; ==@op+0.6 Unqualified==
```

Let's go back to the statements. We'd planned to rely on that control, [c1] and test 40 sales around the end of the year. But now the control can't help us. [c2] So we test 220, and we do it closer to year-end, and match each one to the shipping papers. [res] And they're all in the right year. Nobody had moved a thing. [op] So the statements are fairly presented, and that opinion is unqualified. If we'd found a material error, and Panda had fixed it, the statements would still be fine. What counts is whether the final numbers are right.

## Side by side (both)

```screen
# Two opinions, and both are true
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:32px"><rect x="4" y="0" width="800" height="536" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="s1" data-fx="sweep" x="43.5" y="246.8" width="212.5" height="13.1" fill="var(--marker)" />
<text x="404" y="52" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text><path class="gr" d="M48 72H760" />
<text x="48" y="124" font-weight="500">Opinion on the</text>
<text x="48" y="166" font-weight="500">Financial Statements</text>
<text x="48" y="214" style="font-size:32px">In our opinion, the financial statements</text>
<text x="48" y="258" style="font-size:32px">present fairly, in all material respects, the</text>
<text x="48" y="302" style="font-size:32px">financial position of the Company...</text>
<rect x="48" y="356" width="712" height="7" rx="3.5" fill="var(--line)" /><rect x="48" y="374" width="611" height="7" rx="3.5" fill="var(--line)" />
<rect x="876" y="0" width="800" height="536" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="c1x" data-fx="sweep" x="915.5" y="290.8" width="427.5" height="13.1" fill="var(--marker)" />
<rect data-at="c2x" data-fx="sweep" x="915.5" y="398.8" width="314.5" height="13.1" fill="var(--marker)" />
<rect data-at="c2x+0.8" data-fx="sweep" x="1130" y="442.8" width="345.7" height="13.1" fill="var(--marker)" />
<text x="1276" y="52" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text><path class="gr" d="M920 72H1632" />
<text x="920" y="124" font-weight="500">Opinion on Internal Control</text>
<text x="920" y="166" font-weight="500">over Financial Reporting</text>
<text x="920" y="214" style="font-size:32px">...because of the effect of the material</text>
<text x="920" y="258" style="font-size:32px">weakness described below..., the Company</text>
<text x="920" y="302" style="font-size:32px">has not maintained effective internal control</text>
<text x="920" y="346" style="font-size:32px">over financial reporting as of December 31...</text>
<text x="920" y="410" style="font-size:32px">A material weakness is a deficiency...</text>
<text x="920" y="454" style="font-size:32px">We identified: changes to ship dates...</text></g>
text @date Both have the same date, in one report or in two.
```

Here they are, side by side. [s1] The statements present fairly, in all material respects. [c1x] And Panda did not maintain effective internal control as of December 31, because of a material weakness. [c2x] The report has to say what a material weakness is, and point to this one, as management describes it. Do they contradict each other? No. The money is all there, and the door doesn't lock. This is a pair that you'll see a lot. [date] We can put them in one report, or in two. If it's two, each one mentions the other. Either way, they have the same date, because the audits end together.

## What management may say (mgmt)

```screen
# Management has a report of its own
svg h=270
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="1680" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="56" y="76" font-weight="500" style="font-size:36px">Management's Report on Internal Control over Financial Reporting</text>
<text x="56" y="144" style="font-size:36px">Based on this assessment, management concluded that internal control over financial</text>
<text x="56" y="200" style="font-size:36px">reporting was effective, except for controls over changes to ship dates, as of December 31.</text>
<path data-at="bad+0.6" data-fx="sweep" d="M293.4 188.8H1239.7" stroke="var(--quiet)" stroke-width="4" />
</g>
list numbers
- @m1 Who is responsible for the controls ;; Management
- @m2 What it measured them against ;; Usually COSO
- @m3 Whether they were effective ;; Yes or no, on December 31
- @m4 That the auditor has reported, too ;; Only when it must
```

Our opinion sits beside a report that management writes. And Panda's draft says, effective, except for the ship dates. [bad] It can't say that. If there's a material weakness, the answer is, not effective, and the weakness has to be described. It's as strict for management as it is for us. The rest of that report is short. [m1] It says that management is responsible for the controls. [m2] It names the framework that it used, and that's nearly always COSO. [m3] It gives the conclusion. [m4] And for a company like Panda, it says that the auditor has reported on them, too. If management leaves the weakness out, our report says so, and describes it.

## Fixed in time? (time)

```screen
# It depends on which side of December 31 you fix it
timeline 0..14
- (start) 0 Jan
- @t0 5 ^ w=300 June ;; We find it
- @fx 7 w=330 August ;; Panda fixes it
- @ts span green 9.2..11.6 We test it
- @ye 12 ^ w=380 December 31 ;; The date that counts
- @late 13 w=300 January ;; Too late
[left 50]
note @ok! Fixed in August ;; Unqualified
[right]
note @no! Fixed in January ;; Still adverse
```

What if Panda fixes it? That depends on when. [t0] Say that we find the problem in June. [fx] In August, Panda takes away that access, and somebody starts reviewing every change. [ts] In the fall, we test the new control, and it works. [ye] So on December 31, the door locks. [ok] If there's nothing else, the opinion is unqualified. But we still can't rely on that control for the months before August, so we test more of those sales. [late] Now move the fix to January. It's a good fix. But on December 31, the door was still open. [no] So it's adverse. Management can say that it fixed the problem, and we'll add that we don't give an opinion on that part.

## Three companies (try)

```screen
# Which two opinions does each one get?
[left 66]
table tight  | What we have at the end
- @p1 1 | One material weakness, and the statements are right
- @p2 2 | Two significant deficiencies, and the statements are right
- @p3 3 | A material weakness, and a material error in one account that the client won't fix
[right]
countdown
--- @back
# Answer each question by itself
table  | On the controls | On the statements
- @a1 One material weakness | @b1 Adverse | @c1 Unqualified
- @a2 Two significant deficiencies | @b2 Unqualified | @c2 Unqualified
- @a3 A weakness and an error | @b3 Adverse | @c3 Qualified
```

Here are three other companies, and each one gets two opinions. [p1] The first has a material weakness, but its statements are right. [p2] The second has two significant deficiencies. We looked at them together, and they don't add up to a material weakness. [p3] And the third has a material weakness, and an error in one account that's material, and the client won't fix it. [stop] Stop the video here, and work it out. [pause 8] [back] [a1] The first is Panda again. [b1] Adverse on the controls, [c1] and unqualified on the statements. [a2] The second [b2] is unqualified on the controls, because neither one is a material weakness, [c2] and unqualified on the statements. [a3] The third one [b3] is adverse on the controls, and qualified on the statements. [c3] There, "except for" is allowed, because the rest of the statements are fine.

## Remember the vault (recap)

```screen
# Two questions, two answers
recap
- @k1 What does each opinion ask? | Are they right? Did they work?
- @k2 How many weaknesses does it take? | One, and it's adverse
- @k3 What can you never say? | Effective, except for
- @k4 Which day counts? | The last day of the year
- @k5 Can the opinions differ? | Yes, if we test more
```

So remember the vault. [k1] One opinion asks if the numbers are right, and the other asks if the controls worked. [k2] It takes one material weakness to make it adverse. [k3] Nobody can say, effective, except for. [k4] The last day of the year is the one that counts. [k5] And the two opinions can differ, as long as we did the extra testing.

## Your turn (question)

Now one from the chapter. The company is Bear Co., and this time the question is about what management can say. Think about the draft that Panda wrote. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The door was open on December 31
answers
- @ok ICFR is not effective... ;; The only choice left when a weakness exists
- @x1 ICFR is effective except... ;; Management can't make an exception, either
- @x2 ICFR is effective, because the financial... ;; That answers the other question
- @x3 ICFR is effective, because the weakness... ;; January is after the date that counts
```

There's a material weakness on December 31, and both sides agree that it's there. So three of these are gone as soon as you see the word "effective." [x1] "Except for" doesn't work for management, just as it doesn't work for us. [x2] The statements are fairly presented, but that's only because the auditor did more testing. The money is there, and the door is still open. [x3] And they fixed it in January, but the report is about December 31. [ok] So management has to say that its internal control isn't effective, and describe the weakness.

## Where to go next (outro)

So keep the two questions apart, and one weakness won't confuse you. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, there are two years of statements on the page, and one report has to cover them both, even if somebody else audited last year. [date] See you there.
