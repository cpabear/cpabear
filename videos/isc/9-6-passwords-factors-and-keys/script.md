---
number: 9.6
title: Passwords fail: // factors, codes, and keys
subtitle: What was guessed, what was borrowed, and what can't be
bear: far
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The SEC's own account (hook)

```screen
# __@ti1* Authentication__: prove that it is really you
[left 42]
image id-badge 1:1 w=460
[right]
list plain
- @a1 Most of the time, you type __@a1b a password__
- @a2 A password can be __@a2b=yellow guessed, or stolen__
- @a3 So ask for __@a3b a second proof__
--- @sec
# In January 2024, somebody took __@ti2=yellow the SEC's account on X__
[left 42]
image phone-tower 1:1 w=460
[right]
list plain
- @h1 The phone number ;; @h1b Taken over, __@h1c=yellow in an apparent SIM swap__
- @h2 The password ;; @h2b __@h2c=yellow Reset__, by whoever had the number
- @h3 The second factor ;; @h3b __@h3c=yellow Switched off__ for about six months
small Source: Securities and Exchange Commission (SEC), SECGov X Account, January 2024
```

[ti1] Authentication means proving that you're really you. [a1] Most of the time, you do that with [a1b] a password. [a2] But a password can be [a2b] guessed, or stolen, [a3] so you want [a3b] a second proof. [sec] In January 2024, somebody took over [ti2] the SEC's account on X. So how did they get past the password? [h1] According to the SEC, they got control of the phone number that went with the account, [h1b] in what looked like [h1c] a {SIM|sim} swap. That happened at the phone company, and not in the SEC's own systems. [h2] With the number in hand, [h2b] they [h2c] reset the password. [h3] And the second check, the one that's there for a day like this, [h3b] had been [h3c] switched off for about six months. [title] In this video, we'll look at how passwords fail, what you can add to one, and which kind of proof holds up. Then we'll come back to the SEC.

## Five guesses, and it locks (row)

```screen
# Grizzly Inc. __@ti1 locks an account after five tries__
[left 42]
image laptops 1:1 w=480
[right]
list plain
- @g1 __@g1b 2,000 accounts__ ;; @g2 We look at seven of them
- @g3 Five wrong passwords ;; @g4 __@g4b within half an hour__
- @g5 The account __@g5b* locks__
--- @r1
# Many guesses at one account __@ti2 set off the lock__
svg h=580
<text x="0" y="77" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">m.chen</text><text x="0" y="155" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">r.diaz</text><text x="0" y="233" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px" hl="who">k.fox</text><text x="0" y="311" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">j.kim</text><text x="0" y="389" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">s.patel</text><text x="0" y="467" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">a.wood</text><text x="0" y="545" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">t.reed</text>
<g data-at="one" data-fx="fade" data-hide="1"><circle cx="300" cy="220" r="24" fill="var(--quiet)" /><path d="M291 211L309 229M309 211L291 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="one+0.35" data-fx="fade" data-hide="1"><circle cx="384" cy="220" r="24" fill="var(--quiet)" /><path d="M375 211L393 229M393 211L375 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="one+0.70" data-fx="fade" data-hide="1"><circle cx="468" cy="220" r="24" fill="var(--quiet)" /><path d="M459 211L477 229M477 211L459 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="one+1.05" data-fx="fade" data-hide="1"><circle cx="552" cy="220" r="24" fill="var(--quiet)" /><path d="M543 211L561 229M561 211L543 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="one+1.40" data-fx="fade" data-hide="1"><circle cx="636" cy="220" r="24" fill="var(--quiet)" /><path d="M627 211L645 229M645 211L627 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="lk" data-fx="fade" data-hide="1"><icon name="lock" x="724" y="193" size="54" /><text x="772" y="234" font-weight="500" hl="lk2=yellow">Locked</text></g>
<text x="960" y="110" font-weight="500" data-at="r1" data-fx="fade">Many guesses at one account</text>
<text x="960" y="360" font-weight="500" data-at="lk" data-fx="fade">Five tries, and it locks</text>
--- @two
# Two attacks, and __@ti3 the lock stops both__
buckets h=250
- @d1 ![dictionary-of-fields] __@d1b* Dictionary attack__
  - @d1c It tries __@d1d ordinary words__
- @d2 ![rate-finder] __@d2b* Brute force attack__
  - @d2c It tries __@d2d every combination__
text @d3 In the log: __@d3b many failures, all on one account__
```

We'll work with Grizzly. [g1] It has [g1b] 2,000 accounts, [g2] and here are seven of them. [g3] If somebody gets a password wrong five times [g4] [g4b] within half an hour, [g5] the account [g5b] [ti1] locks. [r1] Now somebody's guessing. The guesses come in [who] on one account. [one] One, two, three, four, five. [lk] And it's [lk2] [ti2] locked. [two] [d1c] If the guesses are [d1d] ordinary words, [d1] that's [d1b] a dictionary attack. [d2c] If they're [d2d] every possible combination, [d2] that's [d2b] brute force. Against a sign-in page, they look the same: [d3] a lot of failures, [d3b] all on one account. And [ti3] the lock stops both.

## One guess each (column)

```screen
# One guess at every account, and __@ti1=yellow nothing locks__
svg h=580
<text x="0" y="77" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">m.chen</text><text x="0" y="155" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">r.diaz</text><text x="0" y="233" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">k.fox</text><text x="0" y="311" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">j.kim</text><text x="0" y="389" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">s.patel</text><text x="0" y="467" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">a.wood</text><text x="0" y="545" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:38px">t.reed</text>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="64" r="24" fill="var(--quiet)" /><path d="M291 55L309 73M309 55L291 73" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="142" r="24" fill="var(--quiet)" /><path d="M291 133L309 151M309 133L291 151" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="220" r="24" fill="var(--quiet)" /><path d="M291 211L309 229M309 211L291 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="298" r="24" fill="var(--quiet)" /><path d="M291 289L309 307M309 289L291 307" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="376" r="24" fill="var(--quiet)" /><path d="M291 367L309 385M309 367L291 385" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="454" r="24" fill="var(--quiet)" /><path d="M291 445L309 463M309 445L291 463" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="300" cy="532" r="24" fill="var(--quiet)" /><path d="M291 523L309 541M309 523L291 541" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="64" r="24" fill="var(--quiet)" /><path d="M375 55L393 73M393 55L375 73" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="142" r="24" fill="var(--quiet)" /><path d="M375 133L393 151M393 133L375 151" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="220" r="24" fill="var(--quiet)" /><path d="M375 211L393 229M393 211L375 229" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="298" r="24" fill="var(--quiet)" /><path d="M375 289L393 307M393 289L375 307" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="376" r="24" fill="var(--quiet)" /><path d="M375 367L393 385M393 367L375 385" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="454" r="24" fill="var(--quiet)" /><path d="M375 445L393 463M393 445L375 463" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="384" cy="532" r="24" fill="var(--quiet)" /><path d="M375 523L393 541M393 523L375 541" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="600" y="110" font-weight="500" data-at="c1" data-fx="fade" hl="c1b">One guess at every account</text>
<text x="600" y="235" data-at="c2" data-fx="fade" class="ax">Later, one more</text>
<text x="600" y="360" font-weight="500" data-at="c3" data-fx="fade" hl="c3b=yellow">Nobody gets to five, so nothing locks</text>
<text x="600" y="485" data-at="c4" data-fx="fade">Out of 2,000 people, <tspan font-weight="500">somebody</tspan> uses that password</text>
--- @spr
# This is called __@ti2* password spraying__
[left 42]
image one-key-many-doors 1:1 w=480
[right]
big @sp1 Would __@sp2 a lower limit__ help?
list ticks
- (x@sp4) @sp3 A limit of three ;; @sp4b __@sp5=yellow Nobody gets to three, either__
text @sp6 The lock counts guesses // at __@sp7 one account__
```

Now look at a different night. [c1] Every account has [c1b] one wrong guess, and it's the same common password on all of them. [c2] A while later, every account has two. [c3] But nobody ever gets to five, [c3b] so [ti1] nothing locks. [c4] And with 2,000 people, somebody probably did pick a password that common. [spr] This is called [ti2] password spraying. [sp1] So could Grizzly fix it with [sp2] a lower limit? [sp3] Say, three? [pause 1.5] [sp4] No. [sp4b] [sp5] It never gets to three, either. [sp6] The lock counts guesses at [sp7] one account, and this attack doesn't make many of those.

## What the log shows (log)

```screen
# Spraying hides __@ti1 until you add up everybody__
table The attack | <What the log shows
- @l1 Brute force | @l1b __@l1c Many failures__, one account
- @l2 Password spraying | @l2b __@l2c=yellow One or two each__, on every account
text @l4 One failure is nothing
text @l5 __@l5b=yellow 1,800 accounts__ with one failure each, // in one night, __@l6=yellow is an attack__
--- @scr
# So what helps __@ti2 against spraying__?
[left 42]
image guest-list-rope 1:1 w=480
[right]
list ticks
- (v@w1) @w1 __@w1b Count__ across all accounts
- (v@w2) @w2 __@w2b Refuse__ common passwords
- (x@w3) @w3 A new password every month ;; @w4 People __@w4b=yellow just add a number__
--- @stu
# __@ti3* Credential stuffing__ needs no guess at all
[left 42]
image bike-website 1:1 w=480
[right]
list plain
- @x1 The password is __@x1b=yellow the right one__
- @x2 It was stolen __@x2b from some other site__
- @x3 The same person __@x3b used it twice__
text @x4 So you need __@x4b* something besides a password__
```

You're not going to be the attacker, so look at it from the other side. What's in the log? [l1] With brute force, [l1b] it's [l1c] a pile of failures on one account. [l2] With spraying, [l2b] each account has [l2c] one or two, and that looks like somebody's Monday morning. You only see it when you [ti1] add up everybody. [l4] So one failure is nothing. [l5] But [l5b] 1,800 accounts with one failure each, in one night, from the same few addresses? [l6] That's an attack. [scr] So [ti2] what helps? [w1] Count [w1b] across all the accounts. [w2] Grizzly can also screen new passwords, and [w2b] refuse any that are on a list of common ones. [w3] And don't make people change theirs every month, [w4] because a lot of them [w4b] just add a number at the end. [stu] The last one is [ti3] credential stuffing. [x1] Here, the password isn't a guess. It's [x1b] the right one, [x2] stolen from [x2b] some other site, [x3] where the same person [x3b] used it twice. No limit on guesses will help much if the first try is right. [x4] You need [x4b] something besides a password.

## Three kinds of proof (factors)

```screen
# There are __@ti1 three kinds of proof__
cards h=250
- @k1 :keyboard: __@k1b* Something you know__ ;; @k1c A password
- @k2 :smartphone: __@k2b* Something you have__ ;; @k2c A phone, or a card
- @k3 :fingerprint-pattern: __@k3b* Something you are__ ;; @k3c A fingerprint
--- @b0
# Two factors means __@ti2 two different kinds__
table What you show | <The kinds | <Two factors?
- @b1 Password and fingerprint | @b2 Know, and are | @b3 __@b3b* Yes__
- @b4 Two things you know | @b5 Know, and know | @b6 __@b6b=yellow No__
text @b7 __@b7b* Multi-factor authentication (MFA)__ needs different kinds
```

There are [ti1] three kinds of proof, and they're called factors. [k1] The first is [k1b] something you know, [k1c] like a password. [k2] The second is [k2b] something you have, [k2c] like your phone, or a card. [k3] The third is [k3b] something you are, [k3c] like your fingerprint. [b0] Say that Grizzly's laptops ask for two of them. [b1] The password is [b2] something you know, and the fingerprint is something you are. [b3] [b3b] A thief who has only the password gets nothing. [b7] That's [b7b] multi-factor authentication, or {MFA|M F A}, and the word that matters is [ti2] "different". [b4] Two things that [b5] you know [b6] [b6b] aren't two factors. They're one factor, twice, and one trick can get both.

## When the proof is you (are)

```screen
# A fingerprint reader __@ti1 makes two mistakes__
buckets h=230
- @m1 ![stolen-badge] It lets a stranger in
  - @m1b __@m1c* False acceptance__
  - @m1d The __@m1e=yellow dangerous__ one
- @m2 ![closed-door] It keeps an employee out
  - @m2b __@m2c* False rejection__
  - @m2d The __@m2e=yellow annoying__ one
--- @ch
# Make it stricter, and __@ti2 one goes down, the other up__
chart h=500 left=110 right=420 x=0..4 y=0..4:1 %
- @n1 line dark 0,4 1,2.6 2,1.5 3,0.8 4,0.4 ;; Strangers let in
- @n2 line green 0,0.4 1,0.8 2,1.5 3,2.6 4,4 ;; Employees kept out
- @n3 dot dark 2,1.5 at=2,2.5 ;; 1.5%, both
text @n4 __@n4b* Crossover error rate__: where the two are equal. __@n5 Lower is better__
--- @sso
# __@ti3* Single sign-on__: one sign-in for everything
[left 42]
image green-key 1:1 w=400
[right]
list ticks
- (v@o1) @o1 __@o1b Fewer passwords__ to remember
- (v@o2) @o2 One account __@o2b to switch off__
- (x@o3) @o3 One stolen sign-in __@o3b=yellow opens everything__
text @o4 So put __@o4b* MFA in front of it__
```

The third kind, something you are, is called biometrics, and the exam asks how good a reader is. [ti1] It can make two mistakes. [m1] It can let a stranger in. [m1b] That's [m1c] a false acceptance, [m1d] and it's [m1e] the dangerous one. [m2] Or it can keep an employee out. [m2b] That's [m2c] a false rejection, [m2d] and it's [m2e] the annoying one. [ch] You can't get rid of both. [n1] Make Grizzly's reader stricter, and it lets in fewer strangers. [n2] But it turns away more of its own people, [ti2] so one goes down while the other goes up. [n3] At one setting, the two are the same. Here, that's 1.5%. [n4] It's called [n4b] the crossover error rate, and it's how you compare two readers. [n5] The lower one is more accurate. [sso] There's one more term that you'll meet here. [ti3] Single sign-on means that you sign in once, and it opens all of your applications. [o1] You have [o1b] fewer passwords to remember. [o2] And when somebody leaves, there's one account [o2b] to switch off. [o3] But if one sign-in is stolen, [o3b] it opens everything. [o4] So you put [o4b] {MFA|M F A} in front of it.

## Not all of them hold up (second)

```screen
# A code by text __@ti0=yellow follows the phone number__
[left 42]
svg h=440 w=660
<rect x="215" y="6" width="230" height="320" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M300 34H360" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="message-square" x="330" y="70" size="60" /><text x="330" y="200" text-anchor="middle" class="sm">Your code is</text><text x="330" y="262" text-anchor="middle" font-weight="500" style="font-size:46px">482913</text>
<text x="330" y="396" text-anchor="middle" font-weight="500" hl="f1b">Text message</text>
[right]
list plain
- @f1c It goes to a number, and __@f1d=yellow a number can be moved__
- @f1e __@f1f* A SIM swap__: the phone company // is talked into it
- @f1g The sign: __@f1h your phone loses its signal__
--- @f2
# These two __@ti1=yellow depend on you__
svg h=490
<g><rect x="185" y="6" width="230" height="320" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M270 34H330" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="timer" x="300" y="70" size="60" /><text x="300" y="200" text-anchor="middle" class="sm">Grizzly Inc.</text><text x="300" y="262" text-anchor="middle" font-weight="500" style="font-size:46px">730551</text><text x="300" y="396" text-anchor="middle" font-weight="500" hl="f2b">Code from an app</text></g>
<text x="300" y="450" text-anchor="middle" class="sm ax" data-at="f2c" data-fx="fade" hl="f2d=yellow">A fake page can ask for it</text>
<g data-at="f3" data-fx="fade"><rect x="985" y="6" width="230" height="320" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M1070 34H1130" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="bell-ring" x="1100" y="70" size="60" /><text x="1100" y="200" text-anchor="middle" class="sm">Is this you?</text><text x="1100" y="262" text-anchor="middle" font-weight="500" style="font-size:46px">Yes</text><text x="1100" y="396" text-anchor="middle" font-weight="500" hl="f3b">Push</text></g>
<text x="1100" y="450" text-anchor="middle" class="sm ax" data-at="u1" data-fx="fade" hl="u2=yellow">It asks until you tap yes</text>
text @u3 A better push: __@u3b type the number__ that is on the sign-in screen
--- @f4
# A key __@ti3 answers only the real site__
[left 42]
image security-key-touch 1:1 w=480
[right]
big @v1 __@v1b* A security key, or a passkey__
list plain
- @v2 It is __@v2b tied to the real site__
- @v3 A fake page fools you, // and __@v3b not the key__
text @v4 The exam's word: __@v4b* phishing-resistant__
```

So Grizzly adds a second factor. Is that the end of it? It depends which one. A code in [f1b] a text message goes to a phone number, [f1c] and a phone number [f1d] [ti0] can be moved. [f1e] An attacker talks the phone company into it, and that's [f1f] a {SIM|sim} swap. What does the victim see? [f1g] Their phone [f1h] loses its signal, while it's still in their hand. [f2] A code from [f2b] an app stays on the phone. That's better. [f2c] But if a fake page [f2d] asks for it, you'll type it in, and somebody can use it on the real page, right away. [f3] A [f3b] push asks if it's you. [u1] And it asks again, and again, until you're tired, [u2] and [ti1] you tap yes. [u3] It helps if you have to [u3b] type a number that's on the sign-in screen. [f4] The strongest is [v1] [v1b] a security key, or a passkey. [v2] It's [ti3] [v2b] tied to the real site. [v3] You can be fooled by a fake page, but [v3b] the key can't. [v4] That's why it's called [v4b] phishing-resistant.

## Can you tell them apart? (pages)

```screen
# One of these addresses __@ti1=yellow is fake__
svg h=320
<g data-at="p1" data-fx="fade"><rect x="0" y="20" width="820" height="104" rx="52" style="fill:var(--building)" /></g><rect data-at="dt" data-fx="sweep" x="238" y="74" width="36" height="20" fill="var(--marker)" /><text x="70" y="88" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:48px" data-at="p1" data-fx="fade">signin.grizzly.example</text>
<text x="880" y="86" data-at="p3a" data-fx="fade" font-weight="500" hl="p3b">The real one</text>
<g data-at="p2" data-fx="fade"><rect x="0" y="190" width="820" height="104" rx="52" style="fill:var(--building)" /></g><rect data-at="dt" data-fx="sweep" x="238" y="244" width="36" height="20" fill="var(--marker)" /><text x="70" y="258" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:48px" data-at="p2" data-fx="fade">signin-grizzly.example</text>
<text x="880" y="256" data-at="dt" data-fx="fade" font-weight="500" hl="dt2=yellow">A hyphen, not a dot</text>
--- @who
# The person can be wrong, and __@ti2 the key still holds__
buckets h=250
- @p3 ![typing] A person
  - @p3c Sees the logo, and __@p3d=yellow types the code__
- @p4 ![security-key-touch] A key
  - @p4b Sees a different site, and __@p4c does nothing__
text @p5 Best against phishing: __@p5b* a security key, a passkey, or a smart card__
```

Here's why that matters. These are two addresses. [p1] One belongs to Grizzly, [p2] and [ti1] one doesn't. Can you tell which? [pause 1.5] [p3a] [p3b] It's the first. In the second one, [dt] somebody changed a dot [dt2] to a hyphen, and that makes it a different site. [who] [p3] On a busy day, most of us would [p3c] see the logo, and [p3d] type in the code. [p4] A key doesn't look at the logo. [p4b] It was set up with the first address, so on the second one, [p4c] it has nothing to say. The person can be wrong, and [ti2] it still holds. [p5] So if the question asks for the best protection against phishing, [p5b] look for a security key, a passkey, or a smart card.

## Back to the SEC (sec)

```screen
# About six months __@ti1=yellow without a second factor__
timeline 0..7 pad=230
- @t1 0 __@t1b July 2023__ ;; MFA switched off
- @t2 6 ^ __@t2b January 9, 2024__ ;; The account is taken over
- @t4 span green 0..6 __@t4b=yellow Switched off__
- @t3 6.2 After that ;; __@t3b MFA back on__
text @who1 The staff __@who2 asked for it__, to get into the account
small Source: SEC, SECGov X Account, January 2024
--- @ask
# Ask these __@ti2 about any company__
[left 42]
image it-auditor-at-rack 1:1 w=460
[right]
list numbers
- @q1 Who has it __@q1b switched off__, and who agreed?
- @q2 Is there __@q2b a date__ to switch it back on?
- @q3 What can __@q3b reset the password__?
text @q4 If it's a phone number, the account is // __@q4b=yellow only as safe as the phone number__
```

Now back to the SEC. [t1] In [t1b] July 2023, its staff was having trouble getting into the account. [who1] So they [who2] asked X to switch off the multi-factor authentication, and X did. [t4] And it [t4b] stayed [ti1] off [t2] until the account was taken over [t2b] in January. [t3] Then the staff [t3b] turned it back on. [ask] You don't need to be an engineer to catch that at [ti2] your own client. [q1] Ask for a list of the accounts that have it [q1b] switched off, and who agreed to it. [q2] Ask if there's [q2b] a date when it goes back on. [q3] And ask what can [q3b] reset the password. [q4] If a phone number can do it, then the account is [q4b] only as safe as the phone number.

## The three questions (recap)

```screen
# From __@ti1 a guess to a key__
[left 74]
recap
- @r1 :lock: One account, many guesses | @r1b __@r1c* Lockout__ stops it
- @r2 :users: Many accounts, one guess | @r2b __@r2c* Count across__, and add MFA
- @r3 :layers: Two factors | @r3b __@r3c* Two different kinds__
- @r5 :key-round: A fake page | @r5b __@r5c* A key__, or a passkey
- @r6 :file-search: The evidence | @r6b __@r6c* Who has it switched off?__
[right]
image keys 1:1 w=340
```

Here's what [ti1] to take with you. [r1] Many guesses at one account, [r1b] and [r1c] the lock works. [r2] One guess at many accounts, and it doesn't, [r2b] so [r2c] count across all of them, and add a second factor. [r3] Two factors means [r3b] [r3c] two different kinds: something you know, something you have, or something you are. [r5] Against a fake page, [r5b] you want [r5c] a key. [r6] And in an audit, [r6b] ask [r6c] who has it switched off.

## Where to go next (outro)

[links] So the next time a system asks you for two things, check whether they're two different kinds. [next] Once you're in, there's another question. What can you open? In the next video, we'll take five people and five files, and decide who gets what, in three different ways.
