---
number: 0.1
title: How the ISC exam works // and how to use this series
subtitle: One letter can change the answer
bear: isc
links: The free ISC textbook, practice questions, simulations, and flashcards
years: as recorded
---

## The alarm worked (hook)

```screen
# The alarm worked. How did they get in?
svg h=330
<g data-at="saw" data-fx="fade"><icon name="scan-eye" x="840" y="6" size="84" /><text x="908" y="62" style="font-size:36px">Koala's new system</text></g>
<g data-at="start" data-fx="fade"><icon name="globe" x="110" y="158" size="84" /><icon name="server" x="1570" y="158" size="84" /><text x="110" y="302" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Internet</text><text x="1570" y="302" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Payroll server</text></g>
<road y="200" from="220" to="1460" data-at="start" />
<g data-at="saw"><text x="840" y="302" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">An attack, Saturday, 2:10 a.m.</text></g>
list
- (v@saw2) @saw2 It spotted the attack
- (v@sent) @sent It sent an alert
- (x@in) @in It did not stop anybody
```

Koala Inc. bought a system that watches its network for break-ins. [saw] At 2:10 on a Saturday morning, [saw2] it spotted one. [sent] It sent out an alert, right away. [in] And the attacker got into the payroll server anyway. The system did exactly what it was built to do. So what went wrong? The answer is one letter, and this exam is full of questions like that. [title] In this video, you'll see what's on the ISC exam, how it's scored, and how to use this series. And we'll find that letter.

## The other side of the report (fits)

```screen
# The same report, on two exams
[left 44]
image @img servers 1:1 w=430
[right]
note @aud AUD ;; Here is a report on somebody's controls. Can you rely on it?
note @isc ISC ;; You test the controls, and you write the report.
text @judge You don't build the system. // You ==@judge2 judge its controls.==
```

ISC stands for Information Systems and Controls. Everybody takes FAR, AUD, and REG, and then you choose one of three Disciplines: BAR, ISC, or TCP. [img] ISC fits you if you're headed for IT audit, advisory, or SOC work. [aud] AUD taught you what a control is, and how to use a SOC 1 report, where another auditor has tested somebody's controls for you. [isc] In ISC, you're that other auditor. [judge] So if you've never worked in IT, don't worry. You'll read a database query, but you won't build a system. And if you have worked in IT, knowing the technology isn't enough. [judge2] You have to decide if a control is any good, and say how you know.

## Three areas, one bad night (areas)

```screen
# One break-in, seen from three areas
stack max=100 The middle of each range in the blueprint
- @a1 gray 40 35-45% ;; Systems and data
- @a2 gray 40 35-45% ;; Security and privacy
- @a3 gray 20 15-25% ;; SOC engagements
cards h=180
- @q1 ![cloud-shared-layers] :cloud: Who patches it? ;; Koala, or its cloud provider
- @q2 ![siem-log-radar] :shield-alert: What would stop it? ;; The control that fits the attack
- @q3 ![cloud-desk] :file-check: What did the tests find? ;; It's in the provider's SOC 2 report
```

The AICPA writes the exam, and its blueprint for 2027 has three areas. Let's take Koala's bad night through all three. That payroll server runs at a cloud provider. [a1] The first area is systems and data: the cloud, backups, changes to programs, and databases. [q1] It asks whose job it was to keep that server patched. [a2] The second is security, confidentiality, and privacy, and it's just as big. [q2] It asks which control would have stopped the attack. [a3] The third is SOC engagements. That's short for System and Organization Controls. [q3] An auditor tests the provider's controls, and writes a report on them. It's the smallest area, but it builds on the other two.

## Four hours, not half and half (hours)

```screen
# There are 82 questions and 6 simulations
svg h=226
<g data-at="t1"><g style="fill:var(--line)"><rect x="0" y="20" width="23" height="23" rx="4" /><rect x="30" y="20" width="23" height="23" rx="4" /><rect x="60" y="20" width="23" height="23" rx="4" /><rect x="90" y="20" width="23" height="23" rx="4" /><rect x="120" y="20" width="23" height="23" rx="4" /><rect x="150" y="20" width="23" height="23" rx="4" /><rect x="180" y="20" width="23" height="23" rx="4" /><rect x="210" y="20" width="23" height="23" rx="4" /><rect x="240" y="20" width="23" height="23" rx="4" /><rect x="270" y="20" width="23" height="23" rx="4" /><rect x="300" y="20" width="23" height="23" rx="4" /><rect x="330" y="20" width="23" height="23" rx="4" /><rect x="360" y="20" width="23" height="23" rx="4" /><rect x="390" y="20" width="23" height="23" rx="4" /><rect x="0" y="50" width="23" height="23" rx="4" /><rect x="30" y="50" width="23" height="23" rx="4" /><rect x="60" y="50" width="23" height="23" rx="4" /><rect x="90" y="50" width="23" height="23" rx="4" /><rect x="120" y="50" width="23" height="23" rx="4" /><rect x="150" y="50" width="23" height="23" rx="4" /><rect x="180" y="50" width="23" height="23" rx="4" /><rect x="210" y="50" width="23" height="23" rx="4" /><rect x="240" y="50" width="23" height="23" rx="4" /><rect x="270" y="50" width="23" height="23" rx="4" /><rect x="300" y="50" width="23" height="23" rx="4" /><rect x="330" y="50" width="23" height="23" rx="4" /><rect x="360" y="50" width="23" height="23" rx="4" /><rect x="390" y="50" width="23" height="23" rx="4" /><rect x="0" y="80" width="23" height="23" rx="4" /><rect x="30" y="80" width="23" height="23" rx="4" /><rect x="60" y="80" width="23" height="23" rx="4" /><rect x="90" y="80" width="23" height="23" rx="4" /><rect x="120" y="80" width="23" height="23" rx="4" /><rect x="150" y="80" width="23" height="23" rx="4" /><rect x="180" y="80" width="23" height="23" rx="4" /><rect x="210" y="80" width="23" height="23" rx="4" /><rect x="240" y="80" width="23" height="23" rx="4" /><rect x="270" y="80" width="23" height="23" rx="4" /><rect x="300" y="80" width="23" height="23" rx="4" /><rect x="330" y="80" width="23" height="23" rx="4" /><rect x="360" y="80" width="23" height="23" rx="4" /></g><text x="206" y="166" text-anchor="middle" font-weight="500">Testlet 1</text><text class="ax" x="206" y="212" text-anchor="middle">41 questions</text></g>
<g data-at="t1"><g style="fill:var(--line)"><rect x="460" y="20" width="23" height="23" rx="4" /><rect x="490" y="20" width="23" height="23" rx="4" /><rect x="520" y="20" width="23" height="23" rx="4" /><rect x="550" y="20" width="23" height="23" rx="4" /><rect x="580" y="20" width="23" height="23" rx="4" /><rect x="610" y="20" width="23" height="23" rx="4" /><rect x="640" y="20" width="23" height="23" rx="4" /><rect x="670" y="20" width="23" height="23" rx="4" /><rect x="700" y="20" width="23" height="23" rx="4" /><rect x="730" y="20" width="23" height="23" rx="4" /><rect x="760" y="20" width="23" height="23" rx="4" /><rect x="790" y="20" width="23" height="23" rx="4" /><rect x="820" y="20" width="23" height="23" rx="4" /><rect x="850" y="20" width="23" height="23" rx="4" /><rect x="460" y="50" width="23" height="23" rx="4" /><rect x="490" y="50" width="23" height="23" rx="4" /><rect x="520" y="50" width="23" height="23" rx="4" /><rect x="550" y="50" width="23" height="23" rx="4" /><rect x="580" y="50" width="23" height="23" rx="4" /><rect x="610" y="50" width="23" height="23" rx="4" /><rect x="640" y="50" width="23" height="23" rx="4" /><rect x="670" y="50" width="23" height="23" rx="4" /><rect x="700" y="50" width="23" height="23" rx="4" /><rect x="730" y="50" width="23" height="23" rx="4" /><rect x="760" y="50" width="23" height="23" rx="4" /><rect x="790" y="50" width="23" height="23" rx="4" /><rect x="820" y="50" width="23" height="23" rx="4" /><rect x="850" y="50" width="23" height="23" rx="4" /><rect x="460" y="80" width="23" height="23" rx="4" /><rect x="490" y="80" width="23" height="23" rx="4" /><rect x="520" y="80" width="23" height="23" rx="4" /><rect x="550" y="80" width="23" height="23" rx="4" /><rect x="580" y="80" width="23" height="23" rx="4" /><rect x="610" y="80" width="23" height="23" rx="4" /><rect x="640" y="80" width="23" height="23" rx="4" /><rect x="670" y="80" width="23" height="23" rx="4" /><rect x="700" y="80" width="23" height="23" rx="4" /><rect x="730" y="80" width="23" height="23" rx="4" /><rect x="760" y="80" width="23" height="23" rx="4" /><rect x="790" y="80" width="23" height="23" rx="4" /><rect x="820" y="80" width="23" height="23" rx="4" /></g><text x="666" y="166" text-anchor="middle" font-weight="500">Testlet 2</text><text class="ax" x="666" y="212" text-anchor="middle">41 questions</text></g>
<g data-at="t2"><g style="fill:var(--line)"><rect x="963" y="7" width="74" height="100" rx="8" /></g><text x="1000" y="166" text-anchor="middle" font-weight="500">Testlet 3</text><text class="ax" x="1000" y="212" text-anchor="middle">1 simulation</text></g>
<g data-at="t2"><g style="fill:var(--line)"><rect x="1145" y="7" width="74" height="100" rx="8" /><rect x="1233" y="7" width="74" height="100" rx="8" /><rect x="1321" y="7" width="74" height="100" rx="8" /></g><text x="1270" y="166" text-anchor="middle" font-weight="500">Testlet 4</text><text class="ax" x="1270" y="212" text-anchor="middle">3 simulations</text></g>
<g data-at="t2"><g style="fill:var(--line)"><rect x="1479" y="7" width="74" height="100" rx="8" /><rect x="1567" y="7" width="74" height="100" rx="8" /></g><text x="1560" y="166" text-anchor="middle" font-weight="500">Testlet 5</text><text class="ax" x="1560" y="212" text-anchor="middle">2 simulations</text></g>
stack max=100 Your score
- @mcq green 60 60% ;; Testlets 1 and 2
- @tbs gray 40 40% ;; Testlets 3 to 5
--- @time
# Do not spend 90 seconds on every question
stack max=240 Four hours: 240 minutes
- @m123 gray 123 123 ;; 82 questions, 90 seconds each
- @m108 gray 108 108 ;; 6 simulations, 18 minutes each
- @left (hatch) 9 9
table fit For each multiple-choice question | Time left at the end
- @slow 90 seconds | 9 minutes
- (hl@fast) @fast 75 seconds | About 30 minutes
```

You get four hours, and the questions come in five groups, called testlets. [t1] The first two are multiple choice, 41 questions in each. That's 82, and no other section has that many. [t2] Then come the simulations: one, then three, then two. That's six, and no other section has so few. [mcq] And in every other section, the two kinds are half and half. In ISC, multiple choice is 60% of your score, [tbs] and the simulations are 40. [time] Now, the time. Our own practice clock gives you 90 seconds for a question, [m123] and 82 of them take 123 minutes. [m108] The simulations, at 18 minutes each, take 108 more. [left] That leaves you [slow] only nine. But a lot of ISC questions ask what something is, and you either know it or you don't. So answer, and move on. [fast] At 75 seconds each, you'd have about half an hour to spare.

## When you can take it (when)

```screen
# Four windows a year, and a wait for your score
svg h=282
<rect x="0" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="59" y="272" text-anchor="middle">Jan</text><rect x="142" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="201" y="272" text-anchor="middle">Feb</text><rect x="284" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="343" y="272" text-anchor="middle">Mar</text><rect x="426" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="485" y="272" text-anchor="middle">Apr</text><rect x="568" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="627" y="272" text-anchor="middle">May</text><rect x="710" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="769" y="272" text-anchor="middle">Jun</text><rect x="852" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="911" y="272" text-anchor="middle">Jul</text><rect x="994" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="1053" y="272" text-anchor="middle">Aug</text><rect x="1136" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="1195" y="272" text-anchor="middle">Sep</text><rect x="1278" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="1337" y="272" text-anchor="middle">Oct</text><rect x="1420" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="1479" y="272" text-anchor="middle">Nov</text><rect x="1562" y="130" width="118" height="90" fill="var(--track)" /><text class="ax" x="1621" y="272" text-anchor="middle">Dec</text>
<g data-at="q" data-fx="fade"><rect x="0" y="130" width="118" height="90" fill="var(--tint)" /><rect x="0" y="130" width="118" height="6" fill="var(--green)" /></g>
<g data-at="q+0.3" data-fx="fade"><rect x="426" y="130" width="118" height="90" fill="var(--tint)" /><rect x="426" y="130" width="118" height="6" fill="var(--green)" /></g>
<g data-at="jul" data-fx="fade"><rect x="894" y="130" width="76" height="90" fill="var(--tint)" /><rect x="894" y="130" width="76" height="6" fill="var(--green)" /></g>
<g data-at="jul" data-fx="fade"><rect x="994" y="130" width="46" height="90" fill="var(--tint)" /><rect x="994" y="130" width="46" height="6" fill="var(--green)" /></g>
<g data-at="q+0.9" data-fx="fade"><rect x="1278" y="130" width="118" height="90" fill="var(--tint)" /><rect x="1278" y="130" width="118" height="6" fill="var(--green)" /></g>
<g data-at="score" data-fx="fade"><icon name="mail" x="343" y="0" size="46" /><text class="sm" x="343" y="88" text-anchor="middle">Mar 16</text><path d="M343 116V220" style="stroke:var(--text);stroke-width:4;fill:none" /></g>
<g data-at="score+0.4" data-fx="fade"><icon name="mail" x="743" y="0" size="46" /><text class="sm" x="743" y="88" text-anchor="middle">Jun 9</text><path d="M743 116V220" style="stroke:var(--text);stroke-width:4;fill:none" /></g>
<g data-at="score+0.8" data-fx="fade"><icon name="mail" x="1244" y="0" size="46" /><text class="sm" x="1244" y="88" text-anchor="middle">Sep 28</text><path d="M1244 116V220" style="stroke:var(--text);stroke-width:4;fill:none" /></g>
<g data-at="score+1.2" data-fx="fade"><icon name="mail" x="1625" y="0" size="46" /><text class="sm" x="1625" y="88" text-anchor="middle">Dec 17</text><path d="M1625 116V220" style="stroke:var(--text);stroke-width:4;fill:none" /></g>
note @wait One score day for each window ;; About six or seven weeks after it closes. These are the targets for 2027
note @chk Check the dates before you book ;; In 2027, there are no exams from July 1 to 11
```

You can take FAR, AUD, or REG nearly any time of the year, but the Disciplines have windows. [q] As a rule, you can take ISC only in the first month of each quarter: January, April, July, and October. [jul] In 2027, the summer window moves, to July 12 through August 12, because the exam is changing to a new screen. What it tests stays the same. [score] Then you wait. [wait] Everybody in a window gets a score on the same day, weeks after it closes. If your credit for another section runs out soon, count that wait, too. [chk] And check the dates before you book, because they can move.

## What a simulation is (sims)

```screen
# A simulation gives you papers to compare
shot exam-view.png w=1080
- @ex box 38,400,1912,208 ;; 1
- @doc box 2010,230,936,1400
- @task (until@pick) box 178,1104,1590,588
- @pick box 188,1363,1548,92 ;; none
small @note CPA Bear's practice screen. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here's an ISC simulation, from the practice pages on cpabear.com. [ex] At the top are the exhibits, the papers that you work from. [doc] This one is a company's plan for a break-in: what to do, and how fast. [task] Then there was a break-in, and down here is a manager's draft report on how well they followed the plan. You're the internal auditor. [pick] For each underlined part, is it right, or should it say something else? That's a lot of ISC, right there: what was supposed to happen, and what did? We'll work through this one together, in video 10.9. [note] Our screen is laid out like the exam's, but we have no connection to its makers.

## The letter (letter)

```screen
# One letter: detection or prevention
svg h=690
<g data-at="ids"><text x="0" y="32" font-weight="500">Intrusion detection system (IDS)</text></g>
<g data-at="ids" data-fx="fade"><icon name="scan-eye" x="840" y="84" size="76" /><icon name="globe" x="110" y="180" size="76" /><icon name="server" x="1570" y="180" size="76" /><text x="110" y="306" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Internet</text><text x="1570" y="306" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Payroll server</text></g>
<road y="218" from="220" to="1460" data-at="ids" />
<g data-at="warn"><text x="840" y="306" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Watches a copy, and sends an alert</text></g>
<g data-at="warn!"><text x="1680" y="32" text-anchor="end">The attack goes through</text></g>
<wave y="392" data-at="ids" />
<g data-at="ips"><text x="0" y="490" font-weight="500">Intrusion prevention system (IPS)</text></g>
<g data-at="ips" data-fx="fade"><icon name="globe" x="110" y="546" size="76" /><icon name="shield" x="840" y="540" size="88" /><icon name="server" x="1570" y="546" size="76" /><text x="110" y="672" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Internet</text><text x="1570" y="672" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Payroll server</text></g>
<road y="584" from="220" to="760" data-at="ips" />
<g data-at="ips+3"><text x="840" y="672" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Sits in the path, and blocks attacks</text></g>
<g data-at="block!"><text x="1680" y="490" text-anchor="end" style="fill:var(--green-text)">The attack is blocked</text></g>
```

Now, back to Koala, and that letter. [ids] What it bought was an IDS, an intrusion detection system. It sits beside the traffic, and watches a copy of it. [warn] When it sees an attack, it sends an alert, and that's all it does. Somebody has to read the alert, and act. [ips] The other one is an IPS, an intrusion prevention system. This one sits right in the path. [block] When it sees an attack, it blocks it. A D or a P. When a question asks which system would have stopped the attack, that one letter is the whole question.

## How it asks (skills)

```screen
# More than half asks if you know it
stack max=100
- @rem green 60 55-65% ;; Remembering
- @app gray 25 20-30% ;; Application
- @ana gray 15 10-20% ;; Analysis
table Level | With Koala's alert
- @rem2 Remembering and understanding | Know that an IDS only warns
- @app2 Application | Choose the system that would block it
- @ana2 Analysis | Find out why nobody acted on the alert
--- @back
# Everybody followed the rule
timeline 0..60 pad=170
- @sat 2.2 Saturday, 2:10 a.m. ;; Alert sent
- @mon 56.5 Monday, 8:30 a.m. ;; Alert read
- @gap span green 2.2..56.5 54 hours
[left 48]
note @goal The goal ;; Act on every alert within an hour
note @rule The rule ;; Read alerts at 8:30 each weekday
[right]
note @design Design deficiency ;; Followed, and it still fails
note @oper Operating deviation ;; A good rule, not followed
```

The blueprint also says how hard the questions push. [rem] In ISC, 55 to 65% is remembering and understanding. No other section leans on it this much. [rem2] You'd know that an IDS only warns. [app] About a quarter is application. [app2] You'd pick the system that would have blocked the attack. [ana] And the rest is analysis. [ana2] Most of that is finding what's wrong with a control, so let's try it. [back] The warning came, so why didn't anybody act? [goal] Koala wants somebody on every alert within an hour. [rule] And its rule says to read the alerts at 8:30, every weekday morning. [sat] This one came in at 2:10 on Saturday. [mon] Somebody read it on Monday, right at 8:30. [gap] That's 54 hours. Did anybody break the rule? No. [design] The rule was the problem. It's too slow to meet the goal, even when everybody follows it. That's a design deficiency. [oper] Now say that the rule put somebody on call, who slept through the alert. The rule is fine, but it wasn't followed, and that's an operating deviation. The two need different fixes, so the exam wants to know which one it is.

## Words in pairs (pairs)

```screen
# Learn the words in pairs
[left 68]
table These two | The question that tells them apart
- @p1 Detection or prevention | Does it block anything?
- @p2 Design or operation | Could it ever have worked?
- @p3 IaaS or PaaS | Who patches the operating system?
- @p4 Carve-out or inclusive | Are the vendor's controls in the report?
text @page Keep ==@page2 one page of pairs==, and add to it as you go.
[right]
image data-center 1:1 w=350
```

That's twice now that one word decided the answer. So learn the words of ISC in pairs, along with the question that tells them apart. [p1] You have two already: does it block anything, [p2] and could it ever have worked? [p3] There's another pair waiting for you in the cloud, [p4] and one in the SOC report. [page] Keep one page for them, [page2] and when a video gives you a new pair, write it down with its question.

## How the series is arranged (series)

```screen
# The series follows the three areas
[left 68]
table Units | What they teach
- @u1 1 to 6 | Systems: the cloud, backups, changes, databases, processes
- @u2 7 to 10 | Security and privacy: rules, attacks, defenses, breaches
- @u3 11 and 12 | SOC: planning the engagement, testing, and the report
text @aud New to controls? ==@aud2 Watch Unit 6 of AUD first.==
[right]
image three-folders 1:1 w=350
```

This series follows the ISC textbook on cpabear.com, with a few topics moved. [u1] Units 1 to 6 are systems and data. Start here, because you can't protect a system until you know how it works. [u2] Units 7 to 10 are security and privacy: what the rules ask for, then the attacks, the defenses, and what a company does after a breach. [u3] And units 11 and 12 are SOC engagements, from taking the job to writing the report. [aud] If controls are new to you, or it's been a while, [aud2] watch Unit 6 of our AUD series first.

## How to use a lesson (use)

```screen
# One lesson, and what to do with it
svg h=290
<trail y="124" stops="w 190, r 623, p 1057, f 1490" />
<g data-at="w"><icon name="play" x="190" y="40" size="46" /><text class="sm" x="190" y="188" text-anchor="middle"><tspan font-weight="500">1. Watch</tspan><tspan class="ax" x="190" dy="42">Stop for</tspan><tspan class="ax" x="190" dy="42">the question</tspan></text></g>
<g data-at="r"><icon name="book-open" x="623" y="40" size="46" /><text class="sm" x="623" y="188" text-anchor="middle"><tspan font-weight="500">2. Read</tspan><tspan class="ax" x="623" dy="42">The same part</tspan><tspan class="ax" x="623" dy="42">of the chapter</tspan></text></g>
<g data-at="p"><icon name="pencil" x="1057" y="40" size="46" /><text class="sm" x="1057" y="188" text-anchor="middle"><tspan font-weight="500">3. Practice</tspan><tspan class="ax" x="1057" dy="42">Questions and</tspan><tspan class="ax" x="1057" dy="42">simulations</tspan></text></g>
<g data-at="f"><icon name="layers" x="1490" y="40" size="46" /><text class="sm" x="1490" y="188" text-anchor="middle"><tspan font-weight="500">4. Come back</tspan><tspan class="ax" x="1490" dy="42">Flashcards, a few</tspan><tspan class="ax" x="1490" dy="42">days later</tspan></text></g>
note @alone Probably not enough by itself ;; Use it to get started, or beside the prep materials you already have.
```

And here's how to use each lesson. [w] Watch it, and when a question comes up, stop the video and work it out. [r] Then read the same part of the chapter, for the terms that we left out. [p] Practice next. When you miss one, go back and find the word that you read past. [f] Then come back a few days later with the flashcards. And one more thing, to be honest with you. [alone] CPA Bear is a young project, and it's probably not enough to pass the exam by itself. It works best as a way to get started, or beside the prep materials you already have.

## The whole thing on one screen (recap)

```screen
# The ISC exam, and your plan
[left 66]
recap
- @r1 Time | @r1 Four hours, in four windows a year
- @r2 Questions | @r2 82 multiple choice, 6 simulations
- @r3 Score | @r3 Questions 60%, simulations 40%
- @r4 Words | @r4 In pairs, with a question for each
- @r5 A control | @r5 Could it work, and did it?
[right]
image test-center 1:1 w=360
```

Here it is on one screen. [r1] You get four hours, and there are four windows a year. [r2] There are 82 multiple-choice questions and six simulations, [r3] and the questions count for more. [r4] Learn the words in pairs. [r5] And whenever you see a control, ask two things. Could it work? And did it?

## Where to go next (outro)

That's the ISC exam. [links] The textbook, the practice questions, the simulations, and the flashcards are free on cpabear.com. [next] In the next video, we'll take one journal entry, look at the six layers of technology under it, and ask who'd notice if somebody changed the number down there. [date] See you there.
