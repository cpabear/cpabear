---
number: 10.9
title: Did they follow // their own plan?
subtitle: A break-in at a bike company, checked step by step
bear: far
spoken: shine
strip: The level | The hours | The messages | The evidence | Afterward
links: Incident Response: the chapter, its practice questions, and a simulation
---

## It all went well (hook)

```screen
# Testing an __@ti0* incident response plan__
[left 40]
image plan-against-log 1:1 w=500
[right]
big @a1 What the plan said, // __@a1b beside what they did__
--- @kb
# A break-in at __@ti1 Kodiak Bikes__
[left 40]
image bike-website 1:1 w=480
[right]
list plain
- @kb2 It __@kb2b sells bikes__ on its website
- @kb3 In May, somebody got into __@kb3b the server__ behind it
--- @sm
# The security manager's __@ti2 summary__
doc To the board of Kodiak Bikes ;; About the break-in on May 6
- @s1 The server was cut off after | __@s1b 7.5 hours__, and we allow 10
- @s2 We told the insurance company | __@s2b In two days__, as we should
- @s3 The team met afterward | __@s3b On time__
text @s4 So it all __@s4b=yellow went well__?
```

When somebody breaks into a company, it's supposed to follow [ti0] its incident response plan. And later, somebody has to check whether it did. [a1] You take what the plan said, [a1b] and you put it beside what they really did. Let's do that once, from start to finish. [kb] This is [ti1] Kodiak Bikes, [kb2] and it [kb2b] sells bikes on its website. [kb3] In May, somebody got into [kb3b] the server behind that website. [sm] The security manager has written [ti2] a summary for the board. [s1] The server was cut off after [s1b] 7.5 hours, and the plan allows 10. [s2] The insurance company was told [s2b] in two days. [s3] And the team met afterward, [s3b] on time. [s4] So it all [s4b] went well. Every one of those is in the records somewhere, and the summary's still wrong. [title] In this video, we'll see what [promises] the plan promised, and [log] what really happened. Then we'll check five things, from [level hours mail evidence] the level to [after] the meeting at the end, and we'll write up [report] what we found.

## What the plan promised (promises)

```screen
# A plan is __@ti1 a list of promises__
[left 38]
image notes 1:1 w=440
[right]
big @p0 Each one has three parts
list plain
- @p1 __@p1b What__ has to happen
- @p2 __@p2b How fast__
- @p3 And the time is __@p3b* counted from when__
--- @lv
# Two of Kodiak's __@ti2 levels__
buckets h=200
- @c0 ![customer-cards] Critical
  - @c1 Customers' data has been __@c1b* copied out__
- @h0 ![hired-burglar] High
  - @h1 An attacker is inside, // and __@h1b nothing has been taken__
--- @lim
# The level __@ti3 changes the hours__
table The promise | High | Critical
- @t1 __@t1+0.2 Cut the attacker off__ | @t1a __@t1b 10 hours__ | @t1c __@t1d* 3 hours__
- @t2 __@t2+0.2 Tell the chief information officer__ | @t2a __@t2b 4 hours__ | @t2c __@t2d* 1 hour__
- @t3 __@t3+0.2 Tell the insurance company__ | @t3a __@t3b 48 hours__ | @t3a __@t3b 48 hours__
text @t4 All counted from the minute that the incident is __@t4b* declared__
```

So start with the plan, and not with the summary. [ti1] A plan is a list of promises. [p0] And each promise has three parts: [p1] [p1b] what has to happen, [p2] [p2b] how fast, [p3] and what the time's [p3b] counted from. People forget that last one. [lv] Now, Kodiak's plan has [ti2] levels, for how bad it is. Two of them matter here. [c0] An incident's critical [c1] when customers' data has been [c1b] copied out. [h0] It's high when [h1] an attacker's inside, and [h1b] nothing's been taken. [lim] And the level [ti3] changes the hours. [t1] Take cutting the attacker off. [t1a] If it's high, they've got [t1b] 10 hours. [t1c] If it's critical, they've got [t1d] 3. [t2] Then they have to tell the chief information officer, who runs all of the company's computers. [t2a] That's [t2b] 4 hours if it's high, [t2c] and [t2d] 1 hour if it's critical. [t3] And the insurance company has to hear [t3a] within [t3b] 48 hours, whichever level it is. [t4] All of those are counted from the minute that the incident's [t4b] declared. That's when somebody says it out loud: this is an incident.

## What really happened (log)

```screen
# For what happened, __@ti1 ask the computers__
[left 42]
image log-lumber-reader 1:1 w=500
[right]
list plain
- @q1 People remember a bad day __@q1b badly__
- @q2 The systems wrote down __@q2b* every time__
--- @dy
# What the records say, __@ti2 May 6__
table Time | What happened
- @l1 __@l1+0.2 8:50 a.m.__ | @l1a A file is copied: __@l1b* 6,000 customers__
- @l2 __@l2+0.2 9:00 a.m.__ | @l2a An alert __@l2b goes off__
- @l3 __@l3+0.2 9:30 a.m.__ | @l3a The team leader __@l3b* declares an incident__: "high"
- @l4 __@l4+0.2 10:15 a.m.__ | @l4a __@l4b The chief__ is told
- @l5 __@l5+0.2 10:40 a.m.__ | @l5a The attacker is __@l5b=yellow* in the email__ too
- @l6 __@l6+0.2 5:00 p.m.__ | @l6a The server is __@l6b cut off__
```

So what really happened? You could ask the manager. [q1] But people remember a day like that [q1b] badly. [ti1] So go to the computers, [q2] because they wrote down [q2b] every time as it happened. [dy] Here's [ti2] the 6th of May. [l1] At 8:50 in the morning, [l1a] somebody copies a file off the server. It has the names and addresses of [l1b] 6,000 customers. [l2] At 9:00, [l2a] an alert [l2b] goes off. [l3] At 9:30, [l3a] the team leader [l3b] declares an incident, and marks it high. [l4] At 10:15, [l4a] [l4b] the chief is told. [l5] At 10:40, [l5a] the log shows that the attacker's [l5b] in the company's email too. [l6] And at 5:00 in the afternoon, [l6a] the server's [l6b] cut off. Now we've got both sides, and we can start checking.

## First, the level (level)

```screen
strip 1
# Start with the level, because __@ti1 it sets the hours__
[left 38]
image triage-sorting 1:1 w=460
[right]
big @v1 Why did the team leader say __@v1b "high"__?
list plain
- @v2 The website __@v2b never went down__
- @v3 It __@v3b didn't feel__ like a disaster
--- @w0
strip 1
# The plan doesn't ask __@ti2 how it felt__
[left 38]
image notes 1:1 w=440
[right]
list plain
- @w1 Customers' data copied out is __@w1b* critical__
- @w2 The file went out at __@w2b 8:50__
- @w3 At __@w3b 9:30__, the log already showed it
big @w4 So it was critical __@w4b* from the start__
--- @wc
strip 1
# The summary used __@ti3=yellow the wrong column__
table The promise | High | Critical
- @wc+0.3 Cut the attacker off | @wc+0.3 10 hours | @wc+0.3 __@wc2* 3 hours__
- @wc+0.3 Tell the chief information officer | @wc+0.3 4 hours | @wc+0.3 __@wc3* 1 hour__
strip done 1 @wc4 Critical, not high
text @wc4 Our first finding: __@wc5* the level was wrong__
```

First, was the level right? We start there, [ti1] because it sets the hours for everything else. [v1] So why did the team leader say [v1b] high? [v2] The website [v2b] never went down. [v3] It [v3b] didn't feel like a disaster. [w0] But the plan doesn't ask [ti2] how it felt. [w1] It says that if customers' data has been copied out, [w1b] it's critical. [w2] And the file went out [w2b] at 8:50. [w3] That was already in the log [w3b] at 9:30, when the level was set. Nobody looked. [w4] So it was critical [w4b] from the start. [wc] And now look at the hours again. The summary took them from [ti3] the wrong column. They didn't have 10 hours to cut the attacker off. They had [wc2] 3. And they had [wc3] 1 hour to tell the chief. [wc4] So that's our first finding, [wc5] the level was wrong, and it changes everything after it.

## Next, the hours (hours)

```screen
strip 2
# The chief was told, __@ti1 and it looks late__
timeline 8.75..10.75 pad=150
- @b1 9 __@b1b 9:00__ ;; The alert
- @b2 10.25 __@b2b 10:15__ ;; The chief is told
- @b2c span gray 9..10.25 __@b2d 1 hour, 15 minutes__
text @b2e The limit is __@b2f 1 hour__
--- @b3
strip 2
# The clock starts when it is __@ti5* declared__
timeline 8.75..10.75 pad=150
- 9 9:00 ;; The alert
- @b3 9.5 __@b3b* 9:30__ ;; Declared
- 10.25 10:15 ;; The chief is told
- @b4 span green 9.5..10.25 __@b4b* 45 minutes__
text @b5 The limit is 1 hour, so this one is __@b5b* on time__
--- @s0
strip 2
# The server was cut off, and it is __@ti2=yellow late__
timeline 9..20 pad=150
- @s1 9.5 __@s1b 9:30__ ;; Declared
- @s4 12.5 ^ __@s4b* 12:30__ ;; 3 hours: critical
- @s2 17 __@s2b 5:00__ ;; Cut off
- @s3 19.5 ^ __@s3b 7:30__ ;; 10 hours: high
- @s5 span green 12.5..17 __@s5b* 4.5 hours late__
text @s2 It took __@s2c 7.5 hours__
--- @n0
strip 2
# __@ti3 "Two days"__ is not 48 hours
timeline 0..58 pad=170
- @n1 0 __@n1b May 6, 9:30 a.m.__ ;; Declared
- @n2 48 ^ __@n2b* May 8, 9:30 a.m.__ ;; 48 hours
- @n3 54 __@n3b* May 8, 3:30 p.m.__ ;; The insurer is told
- @n5 span green 48..54 __@n5b* 6 h__
strip done 2 @n4 Two of three late
text @n4 That is __@n4b 54 hours__, so it is 6 hours late
```

Now the hours. Each time, ask when the clock started, and how long they had. Take the chief. [b1] The alert came [b1b] at 9:00, [b2] and the chief heard [b2b] at 10:15. [b2c] That's [b2d] an hour and 15 minutes, and for a critical incident [b2e] they've got [b2f] 1 hour. [ti1] So it looks late. [b3] But the clock doesn't start at the alert. It starts when the incident's [ti5] declared, [b3b] at 9:30. [b4] From there, it's [b4b] 45 minutes. [b5] So this one's [b5b] on time. [s0] Now the server. [s1] It was declared [s1b] at 9:30, [s2] and cut off [s2b] at 5:00. That's [s2c] 7.5 hours, and the summary's right about that. [s3] But it's measured against 10 hours, which would've been [s3b] 7:30 that evening. [s4] A critical incident gets 3 hours, so they had until [s4b] 12:30. [s5] They were [ti2] [s5b] 4.5 hours late. [n0] And the insurance company? The summary says [ti3] two days. [n1] So count it. From 9:30 in the morning [n1b] on May 6, [n2] 48 hours takes you to 9:30 [n2b] on May 8. [n3] They wrote to the insurer that same day, but [n3b] at 3:30 in the afternoon. [n4] That's [n4b] 54 hours, [n5] so it's [n5b] 6 hours late. When a plan says hours, count the hours.

## Who was reading the email? (mail)

```screen
strip 3
# The attacker was __@ti1=yellow reading the email__
timeline 9.5..15 pad=170
- @m1 10.667 __@m1b 10:40__ ;; The log shows the attacker // in the email
- @m2 14 __@m2b 2:00__ ;; The team moves // to phones
- @m3 span green 10.667..14 __@m3b* 3 hours, 20 minutes__
text @m4 The team was still __@m4b=yellow* planning by email__
--- @o0
strip 3
# Why did nobody __@ti2 say stop__?
[left 40]
image war-room-walkie-talkies 1:1 w=480
[right]
list plain
- @o1 The plan: if email isn't safe, __@o1b use phones__
- @o1c That is __@o1d* out-of-band communication__
--- @oz
strip 3
# Everybody __@ti3 waited for somebody else__
[left 40]
image shrug 1:1 w=440
[right]
list plain
- @o2 Each one thought that __@o2b another one__ would say so
- @o3 The plan doesn't say __@o3b=yellow* who decides__
strip done 3 @o4 Late, and a hole
text @o4 So there are __@o5* two problems__ here
```

Third, how did the team talk to each other? It matters, because at 10:40, [m1] the log showed [m1b] [ti1] the attacker in the company's email. [m4] And the team was still [m4b] planning by email, until [m2] they moved to phones [m2b] at 2:00. [m3] For [m3b] 3 hours and 20 minutes, the attacker could read every step before they took it. [o0] So why did nobody [ti2] say stop? [o1] The plan does say that if the email isn't safe, you [o1b] use phones. [o1c] That's called [o1d] out-of-band communication. It's a way to reach each other that doesn't go through the system that's been broken into. [oz] But everybody [ti3] waited. [o2] Each of them thought that [o2b] somebody else would say so. [o3] And the plan doesn't say [o3b] who decides. [o4] So there are [o5] two problems here. They didn't follow the plan, and the plan has a hole in it.

## Cable out, power on (evidence)

```screen
strip 4
# They pulled __@ti1 the network cable__, and not the power
[left 40]
image servers 1:1 w=480
[right]
list plain
- @e1 The attacker is __@e1b* cut off__
- @e2 And the server __@e2b* stays on__
text @e3 Why leave it on?
--- @f0
strip 4
# The first thing to go is __@ti2 the memory__
cards h=230
- @f1 ![chip] 1. Copy the memory ;; What is __@f1b* running now__: // gone without power
- @f2 ![power-button] 2. Turn it off ;; Now it's __@f2b safe__ to
- @f3 ![hard-drive] 3. Copy the disk ;; __@f3b Bit for bit__, // and then record its hash
--- @h0
strip 4
# A __@ti3 hash__ is like a fingerprint
[left 40]
image salted-hash 1:1 w=460
[right]
list plain
- @h1 It is a short code, __@h1b worked out from the copy__
- @h2 Change one letter, and it __@h2b* won't match__
--- @g0
strip 4
# And who has had it __@ti4 since then__?
[left 40]
image evidence-bag 1:1 w=480
[right]
big @g1 __@g1b* The chain of custody__
list plain
- @g2 A name, a date, and a reason, __@g2b each time it is handed over__
- @g3 We read it all, and there's __@g3b* no gap__
strip done 4 @g3 Kept, with no gap
```

Fourth, the evidence. To cut the server off, they pulled [ti1] the network cable, and not the power cord. [e1] So the attacker's [e1b] cut off, [e2] and the server [e2b] stays on. [e3] Why leave it on? [f0] Because of [ti2] the memory. [f1] It holds [f1b] what's running right now, such as the attacker's programs, and it's gone when the power goes. So you copy that first. [f2] Then you can [f2b] turn the server off. [f3] And then you copy the whole disk, [f3b] bit for bit, and you record its hash. [h0] What's [ti3] a hash? [h1] It's a short code that's [h1b] worked out from everything on the copy, so it works like a fingerprint. [h2] If anybody changes even one letter, [h2b] it won't match anymore. [g0] And who's had that copy [ti4] since then? [g1] There's a form for that, called [g1b] the chain of custody. [g2] It has a name, a date, and a reason [g2b] for each time that it was handed over. Without it, a lawyer could say that somebody changed the evidence. [g3] We read Kodiak's from the first name to the last, and there's [g3b] no gap. So they did this one right, and a fair report says that too.

## They met, and then nothing (after)

```screen
strip 5
# The meeting was __@ti1 on time__
timeline 18..43 pad=170
- @k1 20 __@k1b May 20__ ;; The incident is closed
- @k2 41 ^ __@k2b June 10__ ;; The limit: 21 days
- @k3 36 __@k3b* June 5__ ;; They meet
- @k4 span green 20..36 __@k4b* 16 days__
--- @r0
strip 5
# But what __@ti2 came out of it__?
[left 40]
image dusty-files 1:1 w=480
[right]
list plain
- @r1 First lesson: __@r1b look in the log__ before you set the level
- @r2 Second lesson: __@r2b get off the email__ sooner
- @r3 But the plan was last changed __@r3b=yellow* in January__
strip done 5 @r3 Plan not changed
big @r4 The next break-in gets __@r4b=yellow the same plan__
```

Fifth, what did they do afterward? [k1] The incident was closed [k1b] on May 20. [k2] The plan gives them 21 days to meet, so that's [k2b] June 10. [k3] They met [k3b] on June 5. [k4] That's [k4b] 16 days, so they were [ti1] on time. [r0] But a meeting isn't the point. The point is [ti2] what comes out of it. Kodiak's plan says that each lesson has to go into the plan. [r1] And there were two good ones in the notes: [r1b] look in the log before you set the level, [r2] and [r2b] get off the email sooner. [r3] So we open the plan, and it was last changed [r3b] in January. [r4] Nothing went in. The next time, they'll have [r4b] the same plan, with the same hole in it.

## The whole test on one page (report)

```screen
# The test, __@ti1 one line for each promise__
table The first hours | The plan | What they did
- @x1 __@x1+0.2 The level__ | Data copied out: critical | @x1b __@x1c=yellow* High__
- @x2 __@x2+0.2 Tell the chief__ | 1 hour | @x2b __@x2c* 45 minutes__
- @x3 __@x3+0.2 Cut the attacker off__ | 3 hours | @x3b __@x3c=yellow* 7.5 hours__
- @x4 __@x4+0.2 Get off the email__ | At once | @x4b __@x4c=yellow* 3 hours, 20 minutes__
--- @x5
# And __@ti5 the rest of it__
table After that | The plan | What they did
- @x5 __@x5+0.2 Keep the evidence__ | Memory first, and no gap | @x5b __@x5c* Done__
- @x6 __@x6+0.2 Tell the insurer__ | 48 hours | @x6b __@x6c=yellow* 54 hours__
- @x7 __@x7+0.2 Change the plan__ | After the meeting | @x7b __@x7c=yellow* Not done__
--- @y0
# There are __@ti2 two kinds of finding__
buckets h=170
- @y1 ![diary-with-gaps] Operating deviation
  - @y2 The plan was clear, and __@y2b they didn't do it__
  - @y3 __@y3b* Level, server, email, insurer, update__
- @z1 ![blank-box-on-form] Design deficiency
  - @z2 __@z2b The plan itself__ had a hole
  - @z3 __@z3b* Nobody decides__ when to leave the email
--- @j0
# And each one needs __@ti3 its own fix__
[left 38]
image review-talk 1:1 w=480
[right]
list plain
- @j1 Deviations ;; Find out __@j1b* why__, and practice
- @j2 The hole ;; Write in __@j2b* a name__, and a backup
--- @i0
# Now __@ti4 the summary__ is right
doc To the board of Kodiak Bikes ;; About the break-in on May 6
- @i1 The server was cut off after | 7.5 hours. The limit is __@i1b* 3, not 10__
- @i2 We told the insurer after | __@i2b* 54 hours__. The limit is __@i2c 48__
- @i3 The team met on time | The plan __@i3b* wasn't changed__
```

So here's the whole test, with [ti1] one line for each promise. [x1] The level should've been critical, [x1b] and they said [x1c] high. [x2] The chief had to know in 1 hour, [x2b] and it took [x2c] 45 minutes. That's good. [x3] The server had 3 hours, [x3b] and it took [x3c] 7.5. [x4] They should've left the email at once, [x4b] and it took [x4c] 3 hours and 20 minutes. [x5] Then [ti5] the rest. The evidence had to be saved, memory first, [x5b] and that was [x5c] done right. [x6] The insurer had to hear in 48 hours, [x6b] and it was [x6c] 54. [x7] And the plan had to change, [x7b] and it [x7c] didn't. [y0] Then we sort those into [ti2] two kinds. [y1] Most of them are operating deviations. [y2] The plan was clear, and [y2b] they didn't do it. [y3] That's [y3b] the level, the server, the email, the insurer, and the update. [z1] And one's a design deficiency. [z2] There, [z2b] the plan itself had a hole, [z3] because [z3b] nobody decides when to leave the email. [j0] They need [ti3] different fixes. [j1] For the deviations, you find out [j1b] why, and you practice. [j2] For the hole, you write in [j2b] a name, and a backup for that name. [i0] And now [ti4] the summary can be put right. [i1] The server was cut off after 7.5 hours, and the limit is [i1b] 3, and not 10. [i2] The insurance company heard after [i2b] 54 hours, and the limit is [i2c] 48. [i3] And they met on time, but the plan [i3b] wasn't changed.

## When you test a plan yourself (recap)

```screen
strip off
# Five questions for __@ti0 any response plan__
[left 66]
recap
- @r1 :gauge: The level | Does it match __@r1b* the plan's own words__?
- @r2 :clock: The clock | __@r2b* When did it start__, and how long?
- @r3 :phone: The messages | Did they leave __@r3b* the broken system__?
- @r4 :hard-drive: The evidence | Memory first, and __@r4b* no gap__?
- @r5 :pencil: Afterward | Did __@r5b* the plan change__?
[right]
image plan-against-log 1:1 w=400
```

So when you test [ti0] a plan yourself, ask five questions. [r1] Does the level match [r1b] the plan's own words? [r2] For each clock, [r2b] when did it start, and how long did they have? [r3] Did they stop using [r3b] the broken system to talk to each other? [r4] Was the memory saved first, and is there [r4b] no gap in who's had the evidence? [r5] And when it was over, did [r5b] the plan change?

## Where to go next (outro)

[links] So read the plan first, then go to the records, and keep the summary for last. [next] In the next video, we stay with plans and promises, and turn to people's private information. We'll follow one customer's details through a company, from the day that it collects them to the day that it deletes them, and check what the privacy policy promised at each step.
