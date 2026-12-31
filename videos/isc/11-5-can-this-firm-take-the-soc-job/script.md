---
number: 11.5
title: Can this firm take the job?
subtitle: Independence, scope, and what to plan for
bear: scale
question: MCQ-ISC-01127
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## An old photo of a door (hook)

```screen
# A new client, and an old photo
[left 50]
doc Email from Bear Co.
- We need a SOC 1 Type 2 report on our payroll service
- @e1 Employers | 640
- @e2 Servers | At Kingfisher
- @e3 Can your firm start in January?
[right]
image @img zero-trust-keycard 1:1 w=430
```

You're a partner at a CPA firm, and Bear has sent you an email. It wants a {SOC 1|sock one} report. [e1] It pays people for 640 employers, [e2] its servers are at Kingfisher's data center, [e3] and could you start in January? It's a good job, and you're about to say yes. Then you open the old files, [img] and you find a photo of a door. It's Kingfisher's door. Last year, your own firm designed the locks on it. [title] In this video, we'll find out if your firm can still take this job, and what it has to think about before the work starts.

## Four parties, and who you owe distance (four)

```screen
# Who do you have to be independent of?
svg h=590
<path data-at="kf" data-fx="fade" d="M930 270L1390 120" fill="none" stroke="var(--ahead)" stroke-width="5" />
<path data-at="em" data-fx="fade" d="M930 330L1390 440" fill="none" stroke="var(--ahead)" stroke-width="5" />
<g data-at="yo"><icon name="user-check" x="120" y="236" size="88" /><text x="120" y="376" text-anchor="middle" font-weight="500">You</text></g>
<g data-at="be"><icon name="building-2" x="840" y="236" size="88" /><text x="840" y="376" text-anchor="middle" font-weight="500">Bear</text><text x="840" y="420" class="ax" text-anchor="middle">The client</text></g>
<g data-at="kf"><icon name="server" x="1480" y="40" size="88" /><text x="1480" y="180" text-anchor="middle" font-weight="500">Kingfisher</text><text x="1480" y="224" class="ax" text-anchor="middle">Subservice organization</text></g>
<g data-at="em"><icon name="store" x="1480" y="374" size="88" /><text x="1480" y="514" text-anchor="middle" font-weight="500">640 employers</text></g>
<path data-at="b!" data-fx="draw" d="M210 280H750" pathLength="1000" stroke-dasharray="1000" stroke="var(--green)" stroke-width="7" /><g data-at="b!"><text x="480" y="330" text-anchor="middle">Always</text></g>
<path data-at="k!" data-fx="draw" d="M170 210C340 60 900 60 1390 78" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="7" /><g data-at="k!"><text x="640" y="38" text-anchor="middle">Only if it's inside the report</text></g>
<g data-at="c!"><text x="1480" y="558" class="ax" text-anchor="middle">No line needed</text></g>
```

Start with who's who. [yo] You're on the left. [be] Bear's your client. [kf] Kingfisher works for Bear, [em] and the 640 employers buy from it. Now draw a line to everybody that you have to be independent of. [b] Bear, always. You're giving an opinion on its controls. [c] The employers? No. If you audit one of them, or a partner owns some of its stock, that doesn't stop you here. You aren't reporting on them. And Kingfisher? That one depends. [k] If Bear uses the inclusive method, Kingfisher's controls are inside the report, and you need a line to it, too. If it's carved out, you don't.

## The photo cuts one line (cut)

```screen
# You can't test locks that you designed
[left 54]
svg h=560
<icon name="user-check" x="110" y="170" size="88" /><text x="110" y="310" text-anchor="middle" font-weight="500">You</text>
<icon name="server" x="790" y="170" size="88" /><text x="790" y="310" text-anchor="middle" font-weight="500">Kingfisher</text>
<path d="M200 214H370M530 214H700" stroke="var(--green)" stroke-width="7" />
<icon name="door-closed-locked" x="450" y="166" size="96" />
<g data-at="ds"><text x="450" y="310" text-anchor="middle">Its locks,</text><text x="450" y="354" text-anchor="middle">designed by you</text></g>
[right]
note @in Bear includes Kingfisher ;; @inn You would test your own work, so you say no
note @ou Bear carves it out ;; @oun Nobody tests those locks here, so the old job doesn't stop you
note @who Who picks the method? ;; Bear's management
```

So here's what the photo does. [ds] Your firm designed those locks. [in] If Kingfisher is inside the report, somebody has to test whether the locks were designed well. That's you, grading your own homework. [inn] You can't, so you turn the job down. [ou] But say that Kingfisher's carved out. Then its locks aren't in your report, and nobody's asking you about them. [oun] So the old job doesn't stop you. [who] Just remember who picks. It's Bear's management that picks the method. You look at what they picked, and then you see if you can take the job.

## Four things in the file on Bear (threats)

```screen
# And if the old job was for Bear itself?
[left 68]
table What your firm did | <The threat
- @t1 Set up Bear's user logins | @t1n Self-review
- @t2 Approves Bear's program changes | @t2n Management participation
- @t3 Recommends Bear in its ads | @t3n Advocacy
- @t4 The partner and Bear's owner are old friends | @t4n Familiarity
note @mg Deciding on Bear's controls, designing them, or running them ;; @mg2 That's management's job. No safeguard fixes it
[right]
image sql-table-join 1:1 w=370
```

Now, that line to Bear is always there. So what could cut it? Think about what your firm might have done for Bear. [t1] It set up Bear's user logins. You'd be checking your own work, [t1n] and that's a self-review threat. [t2] It approves Bear's program changes. Then you're doing part of Bear's job. [t2n] That's management participation. [t3] It recommends Bear in its ads. You're on Bear's side now, [t3n] and that's advocacy. [t4] Or the partner and Bear's owner are old friends, and it's hard to doubt a friend. [t4n] That's familiarity. [mg] The hardest line runs round management's job. If your firm decides on Bear's controls, or designs them, or runs them, [mg2] it isn't independent, and there's no safeguard that fixes it.

## Bear's second email (scope)

```screen
# Bear wants to change two things
[left 50]
doc Second email from Bear
- @s1 (hl@s1b) Please cover only the paper paychecks
- @s2 (hl@s2b) Our database team is busy, so please don't ask them for anything
[right]
note @s1b Only paper paychecks? ;; @s1c Hardly anybody gets one, so the report would help nobody
note @s2b Don't ask the database team? ;; @s2c You need the people who have the evidence
note @s3 So what do you answer? ;; @s4 No, unless Bear changes both
image cicd-release-gate 1:1 w=210
```

Say that you're independent. You still aren't done. The next day, there's a second email. [s1] Bear would like you to cover only the paper paychecks. [s1b] Most of these employers pay by direct deposit. [s1c] So a report on paper checks would tell their auditors almost nothing, and you don't take a job that's so narrow that it's no use to anybody. [s2] And its database team is busy, so please don't ask them for anything. [s2b] But they're the ones with the evidence. [s2c] Management has to give you all the information, and let you talk to the people that you need. [s3] So you explain what's missing, [s4] and you say no, unless Bear fixes both.

## What Bear has to agree to (terms)

```screen
# What has to be true before you say yes
[left 47]
doc About you
- @y1 You know enough about payroll systems and IT
- @y4 Suitable, available criteria
- @y2 You expect to get enough evidence
- @y3 The scope is wide enough to be useful
[right]
doc About Bear's management
- @m1 Writes the description and signs the assertion
- @m2 Sets the control objectives
- @m3 Designs the controls
- @m4 Gives you access, and a letter at the end
```

Bear gives in on both. So here's what has to be true before you sign. On your side, [y1] your team knows enough about payroll systems and IT. [y4] The criteria are suitable, and the readers can get them. [y2] You expect to get enough evidence. [y3] And the scope's wide enough. On the other side, Bear's management accepts its part. [m1] It writes the description, and it signs an assertion. If it won't sign one, there's no engagement. [m2] In a {SOC 1|sock one}, it sets the control objectives, [m3] and it designs the controls that meet them. [m4] It gives you access to everything, and at the end, it signs a letter. We'll read that letter next time.

## Two findings, and which one matters (matter)

```screen
# Which one worries you more?
[left 47]
doc Finding 1 ;; Two pay runs out of 25
- @f1 Review signed a day late
- @f1b The supervisor was sick
[right]
doc Finding 2 ;; One pay run out of 25
- @f2 No review at all
- @f2b (hl@f2c) Skipped, to hide a raise
[full]
buckets
- @g1 It isn't about one employer's books ;; It's about Bear's description and controls
- @g2 It isn't only about numbers ;; One failure on purpose can outweigh two by accident
```

You sign, and you start to plan. What would be bad enough to matter? Picture two findings. [f1] In two pay runs out of 25, the review was signed a day late. [f1b] The supervisor was sick. [f2] In another one, nobody reviewed it at all. [f2b] And that's because a clerk skipped it, to hide a raise that nobody approved. Which one worries you more? [pause 1] [f2c] The second, and it's the smaller number. Materiality works like that here. [g1] You aren't asking what's material to one employer's financial statements. You're asking what matters about Bear's description, and its controls, to the people who read the report. [g2] And a lot of that can't be counted. In a {SOC 2|sock two}, one administrator's login that's left on might be material, with no dollars in it at all.

## Put the tests where the risk is (risk)

```screen
# Bear changed its database in May
svg h=560
<text x="444" y="452" class="sm" text-anchor="middle">Jan</text>
<text x="552" y="452" class="sm" text-anchor="middle">Feb</text>
<text x="660" y="452" class="sm" text-anchor="middle">Mar</text>
<text x="768" y="452" class="sm" text-anchor="middle">Apr</text>
<text x="876" y="452" class="sm" text-anchor="middle">May</text>
<text x="984" y="452" class="sm" text-anchor="middle">Jun</text>
<text x="1092" y="452" class="sm" text-anchor="middle">Jul</text>
<text x="1200" y="452" class="sm" text-anchor="middle">Aug</text>
<text x="1308" y="452" class="sm" text-anchor="middle">Sep</text>
<text x="1416" y="452" class="sm" text-anchor="middle">Oct</text>
<text x="1524" y="452" class="sm" text-anchor="middle">Nov</text>
<text x="1632" y="452" class="sm" text-anchor="middle">Dec</text>
<path class="gr" d="M390 404H1680" />
<g data-at="ba"><text x="0" y="152">Backups</text></g>
<g data-at="ba" data-fx="fade"><circle cx="444" cy="140" r="12" fill="var(--ahead)" /><circle cx="768" cy="140" r="12" fill="var(--ahead)" /><circle cx="1092" cy="140" r="12" fill="var(--ahead)" /><circle cx="1416" cy="140" r="12" fill="var(--ahead)" /></g>
<g data-at="db"><text x="0" y="388">Database access</text></g>
<g data-at="db" data-fx="fade"><circle cx="444" cy="376" r="12" fill="var(--green)" /><circle cx="552" cy="376" r="12" fill="var(--green)" /><circle cx="660" cy="376" r="12" fill="var(--green)" /><circle cx="660" cy="344" r="12" fill="var(--green)" /><circle cx="768" cy="376" r="12" fill="var(--green)" /><circle cx="768" cy="344" r="12" fill="var(--green)" /><circle cx="768" cy="312" r="12" fill="var(--green)" /><circle cx="768" cy="280" r="12" fill="var(--green)" /><circle cx="876" cy="376" r="12" fill="var(--green)" /><circle cx="876" cy="344" r="12" fill="var(--green)" /><circle cx="876" cy="312" r="12" fill="var(--green)" /><circle cx="876" cy="280" r="12" fill="var(--green)" /><circle cx="876" cy="248" r="12" fill="var(--green)" /><circle cx="984" cy="376" r="12" fill="var(--green)" /><circle cx="984" cy="344" r="12" fill="var(--green)" /><circle cx="984" cy="312" r="12" fill="var(--green)" /><circle cx="984" cy="280" r="12" fill="var(--green)" /><circle cx="1092" cy="376" r="12" fill="var(--green)" /><circle cx="1092" cy="344" r="12" fill="var(--green)" /><circle cx="1200" cy="376" r="12" fill="var(--green)" /><circle cx="1308" cy="376" r="12" fill="var(--green)" /><circle cx="1416" cy="376" r="12" fill="var(--green)" /><circle cx="1524" cy="376" r="12" fill="var(--green)" /><circle cx="1632" cy="376" r="12" fill="var(--green)" /></g>
<g data-at="nw"><rect x="828" y="470" width="96" height="6" fill="var(--green)" /><text x="876" y="524" text-anchor="middle">New database</text></g>
<g data-at="al"><text x="1680" y="524" class="ax" text-anchor="end">And last year's failures, and fraud</text></g>
```

And where do you look hardest? You look where something's likely to go wrong. Every dot here is a test. [nw] In May, Bear moved its payroll to a new database. A big change is a risk, [db] so you do more tests of who can get into the database, before the move and after it. [ba] The backups didn't change, and Bear's internal auditors tested them this year. You still do your own tests. But you may take their work into account when you decide how many. [al] You'd also look at what went wrong in last year's report, and at where somebody could cheat.

## Yes or no? (try)

```screen
# A different client: can you take it?
[left 58]
list numbers
- @v1 You audit the financial statements of one of its customers
- @v2 Your staff run its backups every night
- @v3 Its management won't sign an assertion
[right]
countdown Which one still lets you say yes?
image two-key-encryption 1:1 w=280
--- @ans
# Only the first one is all right
[left 68]
table What you find | <Can you take it? | <Why
- @a1 You audit a customer | ==@a1+0.6 Yes== | Not in the report
- @a2 You run its backups | No | You run one of its controls
- @a3 No assertion | No | Management has to sign one
[right]
image tracker 1:1 w=340
```

Try three more, with a new client. [v1] You audit the financial statements of one of its customers. [v2] Your staff run its backups every night. [v3] Or its management won't sign an assertion. Which one still lets you say yes? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] Auditing a customer is fine. You don't have to be independent of the customers. [a2] Running the backups isn't. That's one of its controls, and your own staff do it. [a3] And without an assertion, there's no engagement, even if everything else is perfect.

## One from the book (question)

Here's Polar again, with four things that you might find in the firm's files. All four are trouble. You're looking for one threat by name. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Four problems, and four names
[left 30]
note @w1 Ask what your firm is ;; Its designer, its staff, its salesperson, or its friend
note @w2 The customers, and the fee? ;; You don't need them
image keys 1:1 w=260
[right]
answers
- @x1 Firm staff designed the access review process the team now tests ;; Self-review
- @ok The partner has worked closely with Polar's CFO for 11 years
- @x2 Firm staff review Polar's security alerts each week as a control ;; Management participation
- @x3 The firm promotes Polar Ledger to prospective customers at trade shows ;; Advocacy
```

[w1] For each one, ask what your firm is to Polar. [x1] If it designed the process, it's checking its own work, and that's self-review. [x2] If it goes over the alerts every week, it's doing Polar's job, and that's management participation. [x3] If it promotes the software, it's a salesperson, and that's advocacy. [ok] And if the partner's worked closely with the CFO for 11 years, they know each other very well. After that long, it's easy to take somebody's word for it. That's familiarity. [w2] And the 1,850 customers and the fee in the question? You don't need either of them.

## Where to go next (outro)

So before you say yes, find out who's inside the report, and look in your own files. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, the year is over, and the testing's done, and then somebody tells you something new. We'll see what you have to do about it. [date] See you there.
