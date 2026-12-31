---
number: 9.8
title: Your phone, our data: // the acceptable use policy
subtitle: One phone in a taxi, and a page that didn't mention it
bear: tcp
question: MCQ-ISC-00501
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The phone in the taxi (hook)

```screen
# Should they erase Theo's phone?
[left 50]
note @h1 On the phone, for work ;; Tour contracts, and what each artist gets paid
note @h2 Also on the phone ;; Four years of family photos
note @h3 The button ;; It erases everything
[right]
image @img phonecall 1:1 w=430
```

It's Friday night, and Theo has just left his phone in a taxi. It's his own phone. He pays the bill. [img] But he's a tour manager at Illini Entertainment, [h1] so his work email is on it, with the contracts, and what every artist on the tour gets paid. [h2] And so are four years of pictures of his kids. He calls {IT|I T}. They can send a command [h3] that erases the whole phone. Should they? [pause 1] Are they even allowed to? [title] In this video, we'll look for the answer in the one page that everybody signed, find out what it forgot to say, and write in the missing lines.

## Look it up (old)

```screen
# Does this page cover Friday night?
svg h=570
<rect x="0" y="4" width="1070" height="554" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="48" y="72" font-weight="500">Technology acceptable use policy</text>
</g>
<rect data-at="x1" data-fx="sweep" x="597" y="139" width="371" height="15" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="s1" data-fx="fade"><text x="48" y="150" font-weight="500" style="font-size:38px">Scope</text><text x="334" y="150" style="font-size:38px">Employees, on company computers</text></g></g>
<text x="1130" y="150" style="font-size:40px" data-at="x1" data-fx="fade">Theo's phone is not one</text>
<g style="font-family:'Source Serif 4',serif"><g data-at="s2" data-fx="fade"><text x="48" y="212" font-weight="500" style="font-size:38px">Permitted use</text><text x="334" y="212" style="font-size:38px">Work, and a little personal email</text></g></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="s3" data-fx="fade"><text x="48" y="274" font-weight="500" style="font-size:38px">Prohibited</text><text x="334" y="274" style="font-size:38px">Harassment, illegal software copies</text></g></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="s4" data-fx="fade"><text x="48" y="336" font-weight="500" style="font-size:38px">Security</text><text x="334" y="336" style="font-size:38px">Strong passwords, and lock your screen</text></g></g>
<text x="1130" y="336" style="font-size:40px" data-at="x2" data-fx="fade">Nothing on a lost phone</text>
<g style="font-family:'Source Serif 4',serif"><g data-at="s5" data-fx="fade"><text x="48" y="398" font-weight="500" style="font-size:38px">Monitoring</text><text x="334" y="398" style="font-size:38px">We may monitor company systems</text></g></g>
<text x="1130" y="398" style="font-size:40px" data-at="x3" data-fx="fade">Nothing on erasing it</text>
<g style="font-family:'Source Serif 4',serif"><g data-at="s6" data-fx="fade"><text x="48" y="460" font-weight="500" style="font-size:38px">Consequences</text><text x="334" y="460" style="font-size:38px">Up to losing your job</text></g></g>
```

This is Illini's acceptable use policy. That's the page that says how you may use the company's technology. It has six parts. [s1] Scope says who it's for, and which systems. [s2] Then there's what you can do, [s3] and what you can't. [s4] There's what you have to do to keep things safe. [s5] Monitoring warns you that the company may be watching. [s6] And then there's what happens if you break it. So where's Friday night? [pause 1] [x1] Look at the scope. It says company computers. Theo's phone isn't one. [x2] Nothing in here says what to do when a phone's lost. [x3] And nobody ever told Theo that {IT|I T} might erase it.

## Friday at eleven (stuck)

```screen
# What could anybody do at 11 p.m.?
table IT asks | <Theo's phone | <So
- @q1 Is there a passcode? | <@q1a No | <@q1b Anybody can open it
- @q2 Is it encrypted? | <@q2a Nobody knows | <@q2b The files may be readable
- @q3 Can we erase only our files? | <@q3a No, it was never set up | <@q3b It's everything, or nothing
note @q4 IT changed his email password ;; @q5 The contracts were already saved on the phone
```

So here's the phone call. [q1] Is there a passcode on it? [q1a] No. Theo found it annoying. [q1b] [q2] Is it encrypted? [q2a] He doesn't know, and neither does {IT|I T}. [q2b] [q3] Can they erase only the company's files? [q3a] That has to be set up ahead of time, and it wasn't. [q3b] So it's everything, or nothing. If they erase it, they destroy his pictures, and he never agreed to that. If they don't, the contracts ride around town all weekend. In the end, [q4] they changed his email password, so no new mail would show up. [q5] But whatever was already on the phone stayed there. Nobody did anything wrong that night. The mistake was made months before, when everybody started reading work email on their own phones, and the page stayed the same.

## Write in what is missing (new)

```screen
# Each new line answers one thing that could happen
svg h=640
<rect x="0" y="4" width="1070" height="624" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="48" y="72" font-weight="500">Technology acceptable use policy</text>
</g>
<g style="font-family:'Source Serif 4',serif"><g data-at="a0" data-fx="fade"><text x="48" y="150" font-weight="500" style="font-size:38px">Scope</text><text x="334" y="150" style="font-size:38px">Employees, on company computers</text></g></g>
<rect data-at="a1" data-fx="sweep" data-hide="1" x="322" y="175" width="626" height="50" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="a1" data-fx="fade" data-hide="1"><text x="334" y="212" style="font-size:38px">and any phone that holds our data</text></g></g>
<text x="1130" y="212" style="font-size:40px" data-at="a1" data-fx="fade">Whoever paid for it</text>
<g style="font-family:'Source Serif 4',serif"><g data-at="a0" data-fx="fade"><text x="48" y="274" font-weight="500" style="font-size:38px">Security</text><text x="334" y="274" style="font-size:38px">Strong passwords, and lock your screen</text></g></g>
<rect data-at="a2" data-fx="sweep" data-hide="1" x="322" y="299" width="652" height="50" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="a2" data-fx="fade" data-hide="1"><text x="334" y="336" style="font-size:38px">Enroll it, encrypt it, keep it updated</text></g></g>
<text x="1130" y="336" style="font-size:40px" data-at="a2" data-fx="fade">A lost phone, or an old one</text>
<rect data-at="a3" data-fx="sweep" data-hide="1" x="322" y="361" width="700" height="50" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="a3" data-fx="fade" data-hide="1"><text x="334" y="398" style="font-size:38px">Open work files only in approved apps</text></g></g>
<text x="1130" y="398" style="font-size:40px" data-at="a3" data-fx="fade">An app nobody checked</text>
<g style="font-family:'Source Serif 4',serif"><g data-at="a0" data-fx="fade"><text x="48" y="460" font-weight="500" style="font-size:38px">Monitoring</text><text x="334" y="460" style="font-size:38px">We may monitor company systems</text></g></g>
<rect data-at="a4" data-fx="sweep" data-hide="1" x="322" y="485" width="637" height="50" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="a4" data-fx="fade" data-hide="1"><text x="334" y="522" style="font-size:38px">We cannot see your photos or texts</text></g></g>
<text x="1130" y="522" style="font-size:40px" data-at="a4" data-fx="fade">Worries about privacy</text>
<rect data-at="a5" data-fx="sweep" data-hide="1" x="322" y="547" width="632" height="50" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="a5" data-fx="fade" data-hide="1"><text x="48" y="584" font-weight="500" style="font-size:38px">Lost phone</text><text x="334" y="584" style="font-size:38px">Tell us, and we erase the work side</text></g></g>
<text x="1130" y="584" style="font-size:40px" data-at="a5" data-fx="fade">Friday night</text>
```

When people use their own devices for work, it's called bring your own device, or {BYOD|B Y O D}. [a0] Let's fix the page, one worry at a time. [a1] First, the scope. If it holds our data, it's covered, and it doesn't matter who paid for it. [a2] Next, the phone could be lost, or years out of date. So before the first work email, you enroll it with the company, and the company checks for encryption, a six-digit passcode, and a recent version of the software. The tool for that is called mobile device management. [a3] Then there are the apps. Theo's phone is full of them, and nobody at Illini has checked a single one. So work files open only in apps that Illini has approved. [a4] People worry about their privacy, so say what the company can't see. [a5] And if the phone's lost, or you leave the company, the work side gets erased. You agree to that now, and not at eleven at night.

## Two sides of one phone (split)

```screen
# Keep work on its own side
svg h=580
<g data-at="w1" data-fx="fade"><path d="M350 20H44A44 44 0 0 0 0 64V516A44 44 0 0 0 44 560H350Z" style="fill:var(--tint)" /><text x="40" y="96" font-weight="500">Work</text></g>
<g data-at="w1" data-fx="fade"><icon name="mail" x="72" y="140" size="64" /><text x="126" y="185" style="font-size:38px">Email</text><icon name="file-text" x="72" y="258" size="64" /><text x="126" y="303" style="font-size:38px">Contracts</text><icon name="calendar" x="72" y="376" size="64" /><text x="126" y="421" style="font-size:38px">Tour dates</text></g>
<g data-at="p1" data-fx="fade"><path d="M362 20H668A44 44 0 0 1 712 64V516A44 44 0 0 1 668 560H362Z" style="fill:var(--building)" /><text x="402" y="96" font-weight="500">Personal</text></g>
<g data-at="p1" data-fx="fade"><icon name="image" x="434" y="140" size="64" /><text x="488" y="185" style="font-size:38px">Photos</text><icon name="message-circle" x="434" y="258" size="64" /><text x="488" y="303" style="font-size:38px">Messages</text><icon name="music" x="434" y="376" size="64" /><text x="488" y="421" style="font-size:38px">Music</text></g>
<g data-at="wp" data-fx="fade" data-hide="1"><rect x="20" y="130" width="310" height="320" style="fill:var(--tint)" /></g>
<text x="40" y="520" data-at="wp" data-fx="fade" data-hide="1">Erased</text>
<g data-at="fw" data-fx="fade"><text x="860" y="110" font-weight="500">Full wipe</text><text x="860" y="166">Both sides go, photos and all</text></g>
<g data-at="sw" data-fx="fade"><text x="860" y="280" font-weight="500">Selective wipe</text><text x="860" y="336">Only the work side goes</text></g>
<g data-at="see" data-fx="fade"><text x="860" y="450" font-weight="500">What Illini can see</text><text x="860" y="506">The work side, and the phone's settings</text></g>
```

But what does "the work side" mean? This is the part that would've saved Friday night. [w1] The company puts its email and its files in a container, a locked area with a passcode of its own. [p1] Everything that belongs to Theo stays outside of it. It's called containerization. So now there are two ways to erase the phone. [fw] A full wipe takes everything, and that includes the pictures. [sw] A selective wipe [wp] takes only the container. [see] And the wall works in both directions. Illini manages the work side, and it can check the phone's settings, but it can't read Theo's messages. That's usually what gets people to sign up. If your staff think you'll read their texts, they won't enroll, and they'll find some way to get their email anyway.

## The same Friday, again (again)

```screen
# With the new page, Friday looks like this
timeline 0..20 pad=190
- @v1 0 11:00 p.m. ;; Left in a taxi
- @v2 10 11:10 p.m. ;; Theo calls IT
- @v3 15 ^ 11:15 p.m. ;; Work side erased
- @v5 span green 0..15 The contracts are out there: 15 minutes
note @v4 Sunday ;; The driver brings the phone back
note @e3 What was lost ;; @e4 The contracts, on purpose. The photos are still there
```

Let's play it again, with the new page. [v1] At 11, the phone leaves in the taxi. [v2] At 11:10, Theo borrows a phone and calls {IT|I T}, because the page tells him to. [v3] At 11:15, the work side's erased. [v5] That's 15 minutes, and not a weekend. Nobody has to argue about it, because he agreed to it in the spring. And if somebody picks up the phone, there's a passcode. [v4] On Sunday, the driver brings it back. [e3] So what was lost? [e4] The contracts, and that was on purpose. {IT|I T} still has them on the server. And his pictures are all still there.

## Is the page enough? (test)

```screen
# A signed page is not a protected phone
[left 68]
table Ask to see | <What it tells you
- @t1 The signed policies | <People were told
- @t2 Each phone's settings, in the tool | <The rule is really on
- @t3 The last lost phone, start to finish | <It works at 11 p.m.
[right]
image sql-table-join 1:1 w=370
```

So now Illini has a good policy. Is that a control? [pause 1] Not by itself. [t1] Signatures tell you that people were told, and that matters. If somebody breaks the rules, the company can act, because the rules were clear. [t2] But a page can't lock a phone. The management tool can, so look in there. Does every phone that gets work email have a passcode, and encryption? [t3] And ask about the last phone that went missing. When was it reported, and when was it erased? If the answer's three days later, you've found something.

## What could happen, and the line for it (recap)

```screen
# Match the worry to the line in the policy
[left 66]
recap
- @r1 Lost or stolen | Passcode, encryption, remote wipe
- @r2 Work mixed with personal | A separate container
- @r3 An old, unsafe phone | A minimum version, and updates
- @r4 An app nobody checked | Approved apps only
- @r5 "Can they see my photos?" | Say what you can and can't see
[right]
image staff-class 1:1 w=360
```

On the exam, you'll get a worry, and you'll pick the line that answers it. [r1] If the phone's lost, it's the passcode, encryption, and a remote wipe. [r2] If work's mixed in with personal things, it's a container. [r3] If the phone's old, set a minimum version. [r4] If somebody uses an app that nobody checked, allow only the approved ones. [r5] And if people are worried about their privacy, write down what you can see, and what you can't.

## One from the book (question)

Here's one from the chapter. Polar has a problem with phones, too. All four choices belong in a good policy, so find the worry first, and then the line that answers that one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Where did the documents go?
[left 32]
note @a1 The worry ;; Work files, on an app maker's servers
note @a2 The phone itself ;; Not lost, and not old
image tracker 1:1 w=260
[right]
answers
- @ok Allowing access to work data only through approved apps
- @x1 Requiring encryption and a passcode on every enrolled phone ;; That helps when a phone is lost
- @x2 Requiring a minimum operating system version for access ;; That is for old phones
- @x3 Stating what Polar can and cannot see on personal phones ;; That is about privacy
```

[a1] The documents went into an app, and onto somebody else's servers. [a2] Nobody lost a phone, and nobody's phone was old. [ok] So you want work data to open only in the apps that Polar has approved. [x1] Encryption and a passcode are good to have, but these people unlocked their own phones, and copied the files themselves. [x2] A minimum version fixes old software. [x3] And telling people what you can see is about their privacy, and not about where the files go.

## Where to go next (outro)

So before you sign the next one, see if it says anything about your phone. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] A policy only helps if people know what it says. In the next video, a company tells you that 95% of its staff has been trained, and we'll check who got counted. [date] See you there.
