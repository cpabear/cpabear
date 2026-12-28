---
number: 10.8
title: The night // the plan was tested
subtitle: What a bakery's plan said, and what really happened
bear: rocket
question: MCQ-ISC-00579
years: as recorded
---

## Pull the plug? (hook)

```screen
# Who decides to pull the plug?
[left 52]
image @img pharmacy-screens-down 4:3 ;; A small pharmacy in the early morning. The pharmacist is on the phone beside a blank computer screen, and three people are waiting at the counter with prescriptions in their hands
[right]
note @h1 February 12, 2024 ;; Criminals get in
note @h2 February 21 ;; Nobody knows how yet
note @h3 The same day ;; The company cuts the connection
```

On the morning of February 21, 2024, ransomware locked the systems of Change Healthcare, which handles pharmacy claims all over the United States. [img] This is its parent company's own account, to a Senate committee that spring, with the investigation still going on. [h1] Criminals had got in nine days before, through a remote access system with no multi-factor authentication. [h2] On the 21st, the company didn't know yet how they'd got in. [h3] So it cut the connection to Change's data centers, right away, to keep the attack from spreading. Who gets to make a decision like that? [title] You want to settle that long before the morning comes. So let's leave the real case there, and go to a bakery that we made up. Its plan settled nearly everything, and somebody left one line blank.

## Most of it is nothing (funnel)

```screen
# 10,000 things happen, and one of them matters
svg h=460
<path data-at="e1" data-fx="fade" d="M120 0H1080L951 140H249Z" fill="var(--building)" fill-opacity="0.75" />
<g data-at="e1" data-fx="fade"><text x="600" y="86" text-anchor="middle" font-weight="500">10,000 events</text><text x="1140" y="86" class="ax">Anything that happens</text></g>
<path data-at="e2" data-fx="fade" d="M258 150H942L813 290H387Z" fill="var(--building)" fill-opacity="0.75" />
<g data-at="e2" data-fx="fade"><text x="600" y="236" text-anchor="middle" font-weight="500">40 alerts</text><text x="1140" y="236" class="ax">Worth a look</text></g>
<path data-at="e3" data-fx="fade" d="M396 300H804L675 440H525Z" fill="var(--tint)" />
<g data-at="e3" data-fx="fade"><text x="600" y="386" text-anchor="middle" font-weight="500">1 incident</text><text x="1140" y="386" class="ax">Something's at risk, so act</text></g>
```

This is our bakery, Honey Loaf, and it makes bread for 300 stores. Its computers write down everything that happens. [e1] On an ordinary day, that's about 10,000 things. Somebody signs in. Somebody mistypes a password. The firewall turns a stranger away. Each one's called an event, and nearly all of them are fine. [e2] A system reads through them, and it picks out 40 that somebody should look at. [e3] And once in a while, one of those is an incident. What's the difference? An event is anything that happens. An incident puts your information or your systems at risk, or it breaks your security policy. So when the firewall blocks a stranger, that's an event. When the stranger's inside, that's an incident.

## Ten past one (level)

```screen
# How bad is it?
[left 58]
list plain
- @t1 1:10 a.m. ;; 200 wrong passwords on the controller's account
- @t2 1:12 a.m. ;; Then the right one, from another country
- @t3 1:15 a.m. ;; The payroll file is copied
[right]
countdown Pick a level
--- @done
# The level sets how fast you move
table Level | <What it looks like | <What happens
- @l1 Critical | <Data is out, or a key system's down | <Everybody, now
- @l2 High | <An attacker likely has an important account | <The team, in an hour
- @l3 Medium | <Something odd, and nothing confirmed | <Look into it, within hours
- @l4 Low | <Malware that got caught | <Write it down
```

One night in March, at 1:10 in the morning, [t1] there are 200 wrong passwords on the controller's account. [t2] Then there's the right one, and it comes from a country where Honey Loaf doesn't have anybody. [t3] Three minutes later, the payroll file gets copied. Each of those is one line in a log. Put together, they're an incident. How bad is it? There are four levels, critical, high, medium, and low. [stop] Stop the video, and pick one. [pause 8] [done] [l4] Low is for malware that got caught. You write it down. [l3] Medium is something odd that nobody's confirmed yet. [l2] High is an attacker who's probably got an important account. If it had stopped at 1:12, it'd be this one. [l1] But at 1:15, the log shows the payroll file going out, and it has everybody's bank account in it. That's confirmed, so it's critical. At 1:20, the night operator declares it. And now it's not up to anybody how fast to move, because the level decides that.

## The phone list (plan)

```screen
# The plan says who does what
doc Honey Loaf's incident response plan ;; Page 3
- @p1 Incident commander | Decides, and can shut things down
- @p2 Lawyer | Says who has to be told
- @p3 Communications | Talks to stores and staff
- @p4 On-call analyst | Cuts the attacker off
- @p5 If the analyst doesn't answer | ==@p7 Blank==
- @p6 If email isn't safe | Company phones, and an outside app
```

So the operator opens the plan. A plan like this says what counts as an incident, how bad each kind is, and how fast to move. And it says who. [p1] There's an incident commander, who decides. That's the person who can pull the plug. [p2] There's a lawyer, who says who has to be told, and by when. [p3] Somebody talks to the stores, so that nobody else does. [p4] And there's an analyst on call, who cuts the attacker off. [p6] It even says how to talk to each other, because if somebody's in your systems, they may be reading your email. That's called out-of-band communication. It's a good plan. The operator calls the analyst, and it rings, and it rings. [p5] So who's next? [p7] There isn't anybody. That line's blank.

## The hours (night)

```screen
# The plan's hours, and the real ones
svg h=400
<g data-at="start" data-fx="fade"><text x="0" y="188" font-weight="500">The plan</text></g>
<g data-at="start" data-fx="fade"><text x="0" y="334" font-weight="500">That night</text></g>
<g data-at="n0" data-fx="fade"><path d="M300 230V286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="280" y="334" font-weight="500">Declared</text><text x="280" y="382" class="ax">1:20 a.m.</text></g>
<path d="M260 250H1660" stroke="var(--quiet)" stroke-width="4" fill="none" />
<g data-at="p1" data-fx="fade"><path d="M384 214V246" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="364" y="140" font-weight="500">Contained</text><text x="364" y="188" class="ax">2 hours</text></g>
<g data-at="p2" data-fx="fade"><path d="M1308 214V246" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1308" y="140" text-anchor="middle" font-weight="500">Insurer told</text><text x="1308" y="188" text-anchor="middle" class="ax">24 hours</text></g>
<g data-at="n1" data-fx="fade"><path d="M636 254V286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="636" y="334" text-anchor="middle" font-weight="500">Contained</text><text x="636" y="382" text-anchor="middle" class="ax">8 hours</text></g>
<g data-at="n2" data-fx="fade"><path d="M1602 254V286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1658" y="334" text-anchor="end" font-weight="500">Insurer told</text><text x="1658" y="382" text-anchor="end" class="ax">31 hours</text></g>
<path data-at="m1!" data-fx="draw" d="M384 250H636" stroke="var(--green)" stroke-width="16" fill="none" />
<path data-at="m2!" data-fx="draw" d="M1308 250H1602" stroke="var(--green)" stroke-width="16" fill="none" />
```

Here's what the plan said. The clock starts when the incident's declared, [n0] at 1:20. [p1] Contain it within 2 hours. [p2] And tell the insurance company within 24. And here's what happened. The analyst was asleep, with the phone on silent. The operator didn't have anybody else to call. [n1] The analyst got up at 7, saw 14 missed calls, and had the account locked by 9:20. That's 8 hours. [m1] So for 6 hours, the plan said that this should be over, and it wasn't. [n2] Then everybody was busy, and nobody called the insurer until the next morning. That's 31 hours. [m2] It's only 7 hours late. But the policy wants to hear from them promptly, and being late can cost them the cover. So how does an auditor know all this? From the times. Every step leaves one, on the alert, the ticket, and the email to the insurer. You put those beside the plan.

## Two findings (findings)

```screen
# One late night, and two different problems
table What went wrong | <What it is | <What fixes it
- @f1 8 hours, not 2, and 31, not 24 | <@f1b Operating deviations | <@f1c Find out why, and train
- @f2 No second name on the list | <@f2b Design deficiency | <@f2c ==Change the plan==
```

So what does the auditor write? It's the same two kinds of finding that we had with the catalogs. [f1] The plan said 2 hours, and it took 8. It said 24, and it took 31. [f1b] Those are operating deviations, [f1c] so find out why. [f2] And for the 8 hours, you know why. The plan had one name on it, with nobody behind it. [f2b] That's a design deficiency. The next time that one person's asleep, or on a plane, it'll happen again. [f2c] So fix the plan, and not only the person.

## Before, during, and after (phases)

```screen
# Most of the work comes before
svg h=330
<trail y="126" stops="a1 230, a2 640, a3 1050, a4 1450" />
<g data-at="a1" data-fx="fade"><icon name="notebook-pen" x="230" y="14" size="76" /><text x="230" y="198" text-anchor="middle" font-weight="500">Prepare</text><text x="230" y="250" text-anchor="middle" class="ax">The plan</text><text x="230" y="296" text-anchor="middle" class="ax">and the phone list</text></g>
<g data-at="a2" data-fx="fade"><icon name="siren" x="640" y="14" size="76" /><text x="640" y="198" text-anchor="middle" font-weight="500">Detect, analyze</text><text x="640" y="250" text-anchor="middle" class="ax">The alert,</text><text x="640" y="296" text-anchor="middle" class="ax">and how bad it is</text></g>
<g data-at="a3" data-fx="fade"><icon name="shield-check" x="1050" y="14" size="76" /><text x="1050" y="198" text-anchor="middle" font-weight="500">Contain, fix, recover</text><text x="1050" y="250" text-anchor="middle" class="ax">Stop it, clean it,</text><text x="1050" y="296" text-anchor="middle" class="ax">and come back</text></g>
<g data-at="a4" data-fx="fade"><icon name="graduation-cap" x="1450" y="14" size="76" /><text x="1450" y="198" text-anchor="middle" font-weight="500">Learn</text><text x="1450" y="250" text-anchor="middle" class="ax">Change the plan</text><text x="1450" y="296" text-anchor="middle" class="ax">before next time</text></g>
note @a5 No incidents all year? ;; @a6 Then practice one: a tabletop exercise
```

That whole night fits into four phases. [a1] You prepare. That's the plan, and the phone list. [a2] You detect it, and you work out how bad it is. [a3] You contain it, you get rid of whatever let them in, and you bring things back. [a4] And you learn from it. Those four come from NIST. Its newer guide sorts the same work under the six functions of the Cybersecurity Framework, so you may see either one. [a5] But what if there were no incidents all year? An auditor goes through the alerts, to see if that's true. If it is, there's nothing to test, and that isn't a failure. But it also means that you don't know if the plan works. [a6] So practice. Put everybody around a table, and say, it's 1:20 in the morning, and the analyst doesn't answer. What do you do? That's a tabletop exercise, and it'd have found that blank line in five minutes.

## What the night showed (recap)

```screen
# A plan is tested one way or the other
recap
- @r1 An event | Anything that happens
- @r2 An incident | It puts something at risk
- @r3 The level | Sets how fast you move
- @r4 The test | The plan's hours beside the real ones
- @r5 A late step | Ask why, before you write it down
```

So here's what to keep. [r1] An event is anything that happens, [r2] and an incident puts something at risk. [r3] How bad it is decides how fast you move. [r4] To test it, take the plan's hours, and put the real ones beside them. [r5] And when something's late, ask why. It might be the person, and it might be the plan.

## One from the book (question)

Here's one from the chapter. Kodiak has a plan. It's been approved, everybody's read it, and nothing's ever happened. So what don't they know yet? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# They've read it, and nobody's tried it
[left 34]
note @w1 What they know ;; What the plan says
note @w2 What they don't know ;; ==@w3 If they can do it==
[right]
answers
- @ok Run a tabletop exercise that walks the team through a scenario
- @x1 Have senior management approve the plan again at its next meeting ;; Approving isn't trying
- @x2 Wait to update the plan until after the next significant incident ;; Then the test is a real one
- @x3 Email the plan to every employee and record who opens it ;; Opened, and maybe read
```

[w1] They know what it says. [w2] What they don't know is [w3] if they can do it. And the question wants to find that out before something real happens. [ok] So you walk the team through a made-up attack, and you see where they get stuck. [x1] Management's approved it once already. Doing that again tells you that they still like it. [x2] If you wait for a real incident, you'll find out, but it's the expensive way. [x3] And if everybody opens the email, you know that they've got the plan. Honey Loaf's operator had it, too.

## Where to go next (outro)

So the next time somebody shows you a plan, look for the blank line. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, you do the comparing. It's a full simulation, with a plan, the times from a real ticket, and a manager who says that it all went well. [date] See you there.
