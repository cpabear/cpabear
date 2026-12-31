---
number: 9.5
title: Prevent, detect, correct: // one ransomware night
subtitle: Which control saved Bear Co., and which ones only tried?
bear: trophy
question: MCQ-ISC-00486
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The morning after (hook)

```screen
# Who saved Bear Co.?
[left 50]
list
- (x@h1b) @h1 The training
- (x@h2b) @h2 The email filter
- (x@h3b) @h3 The firewall
[right]
image @img siem-log-radar 1:1 w=430
```

On Wednesday morning, everybody at Bear Co. comes in, sits down, and gets to work. That's strange, because at 11:38 the night before, a program started locking every file it could find. [img] The only person who looks any different is an engineer, asleep at the desk. So what saved Bear? [h1] It wasn't the training. [h1b] Somebody opened the email. [h2] It wasn't the filter, [h2b] because the filter let that email in. [h3] And the firewall [h3b] didn't see a thing. [title] In this video, we'll go through that one night from the first click to the last file, and sort every control by the job it did. The exam likes to ask you which job is which.

## One night, five moments (night)

```screen
# Every control has a place on the night
svg h=620
<g data-at="e1" data-fx="fade"><icon name="mail-open" x="130" y="0" size="80" /><text x="130" y="206" text-anchor="middle" font-weight="500">4:50 p.m.</text><text x="130" y="262" text-anchor="middle" class="ax" style="font-size:38px">A bad email</text><text x="130" y="310" text-anchor="middle" class="ax" style="font-size:38px">is opened</text></g>
<g data-at="e2" data-fx="fade"><icon name="file-lock" x="500" y="0" size="80" /><text x="500" y="206" text-anchor="middle" font-weight="500">11:38 p.m.</text><text x="500" y="262" text-anchor="middle" class="ax" style="font-size:38px">Files start</text><text x="500" y="310" text-anchor="middle" class="ax" style="font-size:38px">to lock</text></g>
<g data-at="e3" data-fx="fade"><icon name="bell-ring" x="850" y="0" size="80" /><text x="850" y="206" text-anchor="middle" font-weight="500">11:41 p.m.</text><text x="850" y="262" text-anchor="middle" class="ax" style="font-size:38px">An alert</text><text x="850" y="310" text-anchor="middle" class="ax" style="font-size:38px">goes out</text></g>
<g data-at="e4" data-fx="fade"><icon name="unplug" x="1200" y="0" size="80" /><text x="1200" y="206" text-anchor="middle" font-weight="500">11:44 p.m.</text><text x="1200" y="262" text-anchor="middle" class="ax" style="font-size:38px">The laptop</text><text x="1200" y="310" text-anchor="middle" class="ax" style="font-size:38px">is cut off</text></g>
<g data-at="e5" data-fx="fade"><icon name="folder-check" x="1550" y="0" size="80" /><text x="1550" y="206" text-anchor="middle" font-weight="500">5:40 a.m.</text><text x="1550" y="262" text-anchor="middle" class="ax" style="font-size:38px">The files</text><text x="1550" y="310" text-anchor="middle" class="ax" style="font-size:38px">are back</text></g>
<trail y="126" stops="e1 130, e2 500, e3 850, e4 1200, e5 1550" />
<g data-at="k1" data-fx="fade"><path d="M0 372V392H330V372" fill="none" stroke="var(--text)" stroke-width="3" /><text x="165.0" y="456" text-anchor="middle" font-weight="500">Preventive</text><text x="165.0" y="512" text-anchor="middle" class="ax" style="font-size:38px">Before</text></g>
<g data-at="k2" data-fx="fade"><path d="M700 372V392H1000V372" fill="none" stroke="var(--text)" stroke-width="3" /><text x="850.0" y="456" text-anchor="middle" font-weight="500">Detective</text><text x="850.0" y="512" text-anchor="middle" class="ax" style="font-size:38px">During or after</text></g>
<g data-at="k3" data-fx="fade"><path d="M1050 372V392H1680V372" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1365.0" y="456" text-anchor="middle" font-weight="500">Corrective</text><text x="1365.0" y="512" text-anchor="middle" class="ax" style="font-size:38px">After</text></g>
```

Here's the whole night. [e1] At 4:50 on Tuesday afternoon, somebody in purchasing opens a bad email. [e2] It waits until 11:38, and then it starts locking files, one after another. That's ransomware. It locks your files, and then somebody asks for money to unlock them. [e3] At 11:41, an alert goes out. [e4] At 11:44, the laptop's cut off from the network. [e5] And by 5:40 in the morning, the files are back. Now look at where a control could have acted. [k1] If it works before the event, to keep it from happening, it's preventive. [k2] If it finds out that something's going on, or already happened, it's detective. [k3] And if it limits the damage, or puts things back, it's corrective.

## The ones that came before (prevent)

```screen
# Preventive controls work before it happens
table Control | <What it was there for | <That night
- @p1 Email filter | <Keep bad emails out | <@p1b Missed one
- @p2 Training | <Keep people from clicking | <@p2b One person clicked
- @p3 Firewall | <Keep strangers out | <@p3b Nobody came in that way
- @p4 Limited access | <Keep one account to its own files | <==@p4b It held==
```

Start on the left, with the preventive ones. [p1] The filter stops thousands of bad emails a day at Bear, [p1b] and it missed one. [p2] People get trained. [p2b] One of them was tired, and clicked. [p3] The firewall keeps strangers out, [p3b] but nobody broke in. An employee opened the door from the inside. Does that make them bad controls? [pause 1] No. Think of all the nights when nothing happened. You just don't get a story about those. [p4] And one of them did work. This person can only open purchasing's files, [p4b] so that's all the program could lock. It couldn't open payroll, or the ledger. A preventive control can fail at stopping the attack, and still make it smaller.

## Find the odd line (detect)

```screen
# One of these lines is not like the others
[left 58]
code Tuesday night, the file server
- @g0 23:12  nightly job   copied   1 file
- @g0 23:20  suppliers     sent     6 files
- @g0 23:31  suppliers     sent     4 files
- (hl@odd) @g0 23:38  purchasing 4  changed  412 files
- @g0 23:38  suppliers     sent     2 files
[right]
note @n1 No person does this ;; 412 files in one minute, at 11:38 at night
note @n2 The log did not stop it ;; It told somebody, and that is a detective control
image search 1:1 w=280
```

Now it's 11:38. [g0] This is from the log on the file server. One of these lines should worry you. Can you see it? [pause 3] [odd] An account in purchasing changed 412 files, in one minute. [n1] The person who owns that account is at home, asleep. And nobody can change 412 files in a minute, even wide awake. Bear has a system that collects the logs from everywhere, and looks for things like this. It's called a {SIEM|sim}, for security information and event management. The filter knew about the email, and the file server knew about the files. The {SIEM|sim} puts the two side by side, and at 11:41, it wakes somebody up. [n2] Notice that it didn't stop anything. It told somebody. That's what detective means, and it's only worth something if somebody's listening.

## Put it back (correct)

```screen
# Corrective controls limit the damage, and repair it
timeline 0..60 pad=170
- @t0 0 11:00 p.m. ;; Last backup
- @t1 38 ^ 11:38 p.m. ;; Files start to lock
- @t2 44 11:44 p.m. ;; Laptop cut off
- @t3 span green 0..44 Lost: under an hour of files
list numbers
- @c1 Cut the laptop off from the network
- @c2 Restore the locked files from the backup
- @c3 Install the missing patch, so it can't come back that way
```

The engineer gets the alert, and everything from here on is corrective. [c1] First, stop it from spreading. The laptop comes off the network, so the program can't reach any more files. [c2] Then get the files back. [t0] The last backup was at 11 o'clock, [t1] and the locking started at 11:38. [t2] By 11:44, it was over. [t3] So Bear needs whatever its suppliers sent to purchasing in those 44 minutes. They can send that again. [c3] And at the end, somebody installs the patch that was missing from that laptop. On the exam, a patch is on the corrective list, since you're fixing something you know is broken. It also stops the next attack.

## Take one away (missing)

```screen
# How long did it run?
svg h=430
<text x="0" y="36" data-at="b1" data-fx="fade">Bear, with an alert at 11:41</text>
<bar x="0" y="62" width="15.5" lines="3" class="green" data-at="b1" data-fx="fade" />
<text x="60" y="114" font-weight="500" data-at="b1" data-fx="fade">6 minutes</text>
<text x="0" y="256" data-at="b2" data-fx="fade">Nobody knows until 8:00 a.m.</text>
<bar x="0" y="282" width="1300" class="gray" data-at="b2" data-fx="sweep" />
<text x="1330" y="334" font-weight="500" data-at="b2+0.6" data-fx="fade">8 hours, 22 minutes</text>
[left 50]
note @m1 No detective control ;; You find out from your own staff
[right]
note @m2 No corrective control ;; You know at 11:41, and you can only watch
```

So which one saved Bear? Take one away, and see. [b1] That night, the program ran for six minutes. [b2] Now take away the alert. Nobody knows anything until the first person comes in at 8, and by then, it's been running for more than eight hours. [m1] It's the same attack, and the same backup. But now, it's a whole night of locked files. [m2] Or keep the alert, and take away the backup. At 11:41, you know all about it, and there's nothing to restore. You need all three kinds, because each one covers for the one before it. So if a company shows you 20 controls, and all of them are preventive, ask what happens on the night that they fail.

## Six for you (sort)

```screen
# What job does each one do?
[left 58]
list numbers
- @s1 Reviewing the audit trail every morning
- @s2 Encrypting the customer file
- @s3 Following the incident response plan
- @s4 An intrusion detection system
- @s5 Removing software that nobody uses
- @s6 Restoring from last night's backup
[right]
countdown Prevent, detect, or correct?
image disaster-hot-site 1:1 w=280
--- @ans
# Ask when it acts
buckets h=180
- @v1 ![firewall-shield-wall] Preventive ;; Before
  - @v1 Encryption
  - @v1+0.8 Removing software
- @v2 ![zero-trust-keycard] Detective ;; During or after
  - @v2 The audit trail
  - @v2+0.8 Intrusion detection
- @v3 ![siem-log-radar] Corrective ;; After
  - @v3 The response plan
  - @v3+0.8 The restore
note @av Anti-malware software does all three ;; @av2 So go by the action, and not by the name of the tool
```

Your turn. Here are six more. [s1] Somebody reviews the audit trail. [s2] The customer file's encrypted. [s3] Something's gone wrong, and people follow the incident response plan. [s4] There's an intrusion detection system. [s5] {IT|I T} removes software that nobody uses, which is called hardening. [s6] And somebody restores from a backup. [stop] Stop the video, and sort them. [pause 8] [ans] For each one, ask when it acts. [v1] Encryption and hardening are there before anything happens. [v2] An audit trail and an {IDS|I D S} tell you about it. [v3] The response plan and the restore come after, and limit the damage. [av] There's one that fits everywhere. Anti-malware software blocks a bad file, it finds one that's already in, and it cleans up afterward. That's prevent, detect, and correct. [av2] So don't classify the tool. Classify what it's doing in the question.

## The three jobs (recap)

```screen
# Three jobs, and what an auditor asks to see
[left 66]
recap
- @r1 Preventive: keep it from happening | @r1b The settings, on every machine
- @r2 Detective: find out | @r2b Who got the alert, and what they did
- @r3 Corrective: limit it, and repair | @r3b The last time a restore was tested
[right]
image servers 1:1 w=360
```

Here's the short version, with something for the auditor in each one. [r1] A preventive control keeps it from happening. [r1b] So look at the settings, and look at every machine, not only one. [r2] A detective control finds out. [r2b] Ask who got the alert, when, and what they did about it. [r3] And a corrective control limits the damage, and repairs it. [r3b] Ask to see the last restore that somebody really tested.

## One from the book (question)

Here's one from the chapter. It's Bear again, on another day, with other computers. It asks for the control, and what kind it is, so watch the moment that the question is asking about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The files have already been found
[left 32]
note @a1 What they want now ;; Stop the files from running and spreading
note @a2 When that is ;; After the malware got in
image tracker 1:1 w=260
[right]
answers
- @ok Quarantining the infected files; corrective
- @x1 Quarantining the infected files; detective ;; Finding them was the detective part
- @x2 Hardening the workstations; preventive ;; It is too late for that
- @x3 Analyzing the workstations' logs in the SIEM; detective ;; It explains the attack, and stops nothing
```

[a1] They want to keep the files from running and spreading, [a2] and the files are already there. [ok] So you quarantine them. That means they're set apart, where they can't run, and it's corrective. [x1] The one that catches people has the right action, and the wrong kind. Anti-malware did find the files, and that was detective. But that part's over. Locking them away is the next step. [x2] Hardening is something you do before. [x3] And the logs will tell you how it got in, but they won't stop anything.

## Where to go next (outro)

So nothing stopped the attack, and Bear was still open on Wednesday. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, somebody takes over an account that belongs to the SEC. We'll see how passwords fail, and what you can add to one. [date] See you there.
