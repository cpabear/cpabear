---
number: 9.6
title: Passwords fail: // factors, codes, and keys
subtitle: What was guessed, what was borrowed, and what can't be
bear: far
question: MCQ-ISC-00489
links: Security Mitigation: the chapter, its practice questions, and simulations
years: as recorded
---

## The SEC's own account (hook)

```screen
# The SEC's account on X, January 9, 2024
[left 52]
note @h1 The phone number ;; Taken over, in an apparent SIM swap
note @h2 The password ;; Reset, by whoever had the number
note @h3 The second factor ;; Switched off since July 2023
[right]
image @img zero-trust-keycard 1:1 w=430
[full]
small Source: SEC, SECGov X Account, January 2024
```

In January 2024, somebody took over the SEC's account on X. So how did they get past the password? [h1] According to the SEC, they got control of the phone number that went with the account, [img] in what looked like a {SIM|sim} swap. That happened at the phone company, and not in the SEC's own systems. [h2] With the number in hand, they reset the password. [h3] And the second check, the one that's there for a day like this, had been switched off for about six months. [title] In this video, we'll look at how passwords fail, what you can add to one, and which kind of proof holds up. Then we'll come back to the SEC.

## Five guesses, and it locks (row)

```screen
# Many guesses at one account, and it locks
svg h=570
<text x="0" y="83" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">m.chen</text>
<text x="0" y="161" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">r.diaz</text>
<text x="0" y="239" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">k.fox</text>
<text x="0" y="317" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">j.kim</text>
<text x="0" y="395" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">s.patel</text>
<text x="0" y="473" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">t.reed</text>
<text x="0" y="551" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">l.west</text>
<text x="290" y="20" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="376" y="20" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="462" y="20" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="548" y="20" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="634" y="20" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="720" y="20" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="806" y="20" text-anchor="middle" class="ax" style="font-size:36px">7</text>
<text x="892" y="20" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<circle cx="290" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="226" r="22" fill="var(--text)" data-at="r1+0.00" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="226" r="22" fill="var(--text)" data-at="r1+0.45" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="462" cy="226" r="22" fill="var(--text)" data-at="r1+0.90" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="548" cy="226" r="22" fill="var(--text)" data-at="r1+1.35" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="634" cy="226" r="22" fill="var(--text)" data-at="r1+1.80" data-fx="fade" data-d="0.2" data-hide="1" />
<g data-at="lk" data-fx="fade" data-hide="1"><icon name="lock" x="720" y="199" size="54" /><text x="768" y="239" font-weight="500" style="font-size:36px">Locked</text></g>
<g data-at="r1" data-fx="fade"><text x="1080" y="161" font-weight="500">Many guesses at one account</text><text x="1080" y="221" class="ax" style="font-size:38px">Brute force, or a dictionary attack</text></g>
<g data-at="lk" data-fx="fade"><text x="1080" y="395" font-weight="500">Locked after 5</text><text x="1080" y="455" class="ax" style="font-size:38px">So the attack stops</text></g>
```

We'll work with Grizzly. It has 2,000 accounts, and here are seven of them. If somebody gets a password wrong five times within half an hour, the account locks. Now somebody's guessing. [r1] The guesses come in on one account. One, two, three, four, five. [lk] And it's locked. If the guesses are ordinary words, that's a dictionary attack. If they're every possible combination, that's brute force. Against a sign-in page, they look the same: a lot of failures, all on one account. And the lock stops both.

## One guess each (column)

```screen
# One guess at every account, and nothing locks
svg h=570
<text x="0" y="83" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">m.chen</text>
<text x="0" y="161" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">r.diaz</text>
<text x="0" y="239" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">k.fox</text>
<text x="0" y="317" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">j.kim</text>
<text x="0" y="395" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">s.patel</text>
<text x="0" y="473" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">t.reed</text>
<text x="0" y="551" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">l.west</text>
<text x="290" y="20" text-anchor="middle" class="ax" style="font-size:36px">1</text>
<text x="376" y="20" text-anchor="middle" class="ax" style="font-size:36px">2</text>
<text x="462" y="20" text-anchor="middle" class="ax" style="font-size:36px">3</text>
<text x="548" y="20" text-anchor="middle" class="ax" style="font-size:36px">4</text>
<text x="634" y="20" text-anchor="middle" class="ax" style="font-size:36px">5</text>
<text x="720" y="20" text-anchor="middle" class="ax" style="font-size:36px">6</text>
<text x="806" y="20" text-anchor="middle" class="ax" style="font-size:36px">7</text>
<text x="892" y="20" text-anchor="middle" class="ax" style="font-size:36px">8</text>
<circle cx="290" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="70" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="148" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="226" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="304" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="382" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="460" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="376" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="462" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="548" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="634" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="720" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="806" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="892" cy="538" r="22" fill="none" stroke="var(--ahead)" stroke-width="3" aria-hidden="true" />
<circle cx="290" cy="70" r="22" fill="var(--green)" data-at="c1+0.00" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="148" r="22" fill="var(--green)" data-at="c1+0.35" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="226" r="22" fill="var(--green)" data-at="c1+0.70" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="304" r="22" fill="var(--green)" data-at="c1+1.05" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="382" r="22" fill="var(--green)" data-at="c1+1.40" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="460" r="22" fill="var(--green)" data-at="c1+1.75" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="290" cy="538" r="22" fill="var(--green)" data-at="c1+2.10" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="70" r="22" fill="var(--green)" data-at="c2+0.00" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="148" r="22" fill="var(--green)" data-at="c2+0.20" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="226" r="22" fill="var(--green)" data-at="c2+0.40" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="304" r="22" fill="var(--green)" data-at="c2+0.60" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="382" r="22" fill="var(--green)" data-at="c2+0.80" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="460" r="22" fill="var(--green)" data-at="c2+1.00" data-fx="fade" data-d="0.2" data-hide="1" />
<circle cx="376" cy="538" r="22" fill="var(--green)" data-at="c2+1.20" data-fx="fade" data-d="0.2" data-hide="1" />
<g data-at="c1" data-fx="fade"><text x="1080" y="161" font-weight="500">One guess at every account</text><text x="1080" y="221" class="ax" style="font-size:38px">Password spraying</text></g>
<g data-at="c3" data-fx="fade"><text x="1080" y="395" font-weight="500">Nobody gets to 5</text><text x="1080" y="455" class="ax" style="font-size:38px">So nothing locks</text></g>
```

Now look at a different night. [c1] Every account has one wrong guess, and it's the same common password on all of them. [c2] A while later, every account has two. [c3] But nobody ever gets to five, so nothing locks. And with 2,000 people, somebody probably did pick a password that common. This is called password spraying. So could Grizzly fix it with a lower limit? Say, three? [pause 1.5] No. It never gets to three, either. The lock counts guesses at one account, and this attack doesn't make many of those.

## What the log shows (log)

```screen
# What the log shows, and what answers it
table | <What the log shows | <What answers it
- @l1 Brute force | <Many failures, one account | <Lockout
- @l2 Password spraying | <==@l2b One failure, every account== | <@l2c MFA, and screening
- @l3 Credential stuffing | <Passwords from another site | <@l3c MFA
note @l4 Count across all accounts ;; @l5 1,800 failures in one night is an attack
```

You're not going to be the attacker, so look at it from the other side. What's in the log? [l1] With brute force, it's a pile of failures on one account. [l2] With spraying, [l2b] each account has one or two, and that looks like somebody's Monday morning. You only see it when you add up everybody. [l4] So one failure is nothing. [l5] But 1,800 accounts with one failure each, in one night, from the same few addresses? That's an attack. [l2c] Grizzly can also screen new passwords, and refuse any that are on a list of common ones. And don't make people change theirs every month, because a lot of them just add a number at the end. [l3] The last one is credential stuffing. Here, the password isn't a guess. It's the right one, stolen from some other site, where the same person used it twice. [l3c] No limit on guesses will help much if the first try is right. You need something besides a password.

## Three kinds of proof (factors)

```screen
# Two kinds of proof are better than two passwords
cards h=180
- @k1 ![zero-trust-keycard] :brain: Something you know ;; A password, a PIN, a security question
- @k2 ![sql-table-join] :smartphone: Something you have ;; A phone, a smart card, a key
- @k3 ![firewall-shield-wall] :scan-face: Something you are ;; A fingerprint, a face
note @b1 A password and a fingerprint ;; @b3 Know, and are: two different kinds
```

There are three kinds of proof, and they're called factors. [k1] The first is something you know, like a password. [k2] The second is something you have, like your phone, or a card. [k3] The third is something you are, like your fingerprint. Say that Grizzly's laptops ask for two of them. [b1] The password is something you know, and the fingerprint is something you are. A thief who has only the password gets nothing. [b3] That's multi-factor authentication, or {MFA|M F A}, and the word that matters is "different". Two things that you know aren't two factors. They're one factor, twice, and one trick can get both.

## Not all of them hold up (second)

```screen
# How does each second factor fail?
svg h=530
<g data-at="f1" data-fx="fade"><rect x="0" y="6" width="250" height="350" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M95 34H155" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="message-square" x="125" y="76" size="64" /><text x="125" y="218" text-anchor="middle" style="font-size:32px">Your code is</text><text x="125" y="272" text-anchor="middle" font-weight="500" style="font-size:44px">482913</text><text x="0" y="420" font-weight="500">Text message</text><text x="0" y="474" class="ax" style="font-size:36px">It goes wherever</text><text x="0" y="522" class="ax" style="font-size:36px">the number goes</text></g>
<g data-at="f2" data-fx="fade"><rect x="460" y="6" width="250" height="350" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M555 34H615" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="timer" x="585" y="76" size="64" /><text x="585" y="218" text-anchor="middle" style="font-size:32px">Grizzly</text><text x="585" y="272" text-anchor="middle" font-weight="500" style="font-size:44px">730551</text><text x="460" y="420" font-weight="500">App code</text><text x="460" y="474" class="ax" style="font-size:36px">It works for anybody</text><text x="460" y="522" class="ax" style="font-size:36px">who gets you to type it</text></g>
<g data-at="f3" data-fx="fade"><rect x="920" y="6" width="250" height="350" rx="28" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M1015 34H1075" stroke="var(--line)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" /><icon name="bell-ring" x="1045" y="76" size="64" /><text x="1045" y="218" text-anchor="middle" style="font-size:32px">Is this you?</text><text x="990" y="290" text-anchor="middle" style="font-size:40px">No</text><text x="1098" y="290" text-anchor="middle" font-weight="500" style="font-size:40px">Yes</text><text x="920" y="420" font-weight="500">Push</text><text x="920" y="474" class="ax" style="font-size:36px">Somebody asks until</text><text x="920" y="522" class="ax" style="font-size:36px">you tap yes</text></g>
<g data-at="f4" data-fx="fade"><icon name="key-round" x="1490" y="96" size="180" /><text x="1380" y="420" font-weight="500">Key, or passkey</text><text x="1380" y="474" class="ax" style="font-size:36px">It only answers</text><text x="1380" y="522" class="ax" style="font-size:36px">the real site</text></g>
```

So Grizzly adds a second factor. Is that the end of it? It depends which one. [f1] A code in a text message goes to a phone number, and a phone number can be moved. An attacker talks the phone company into it, and that's a {SIM|sim} swap. What does the victim see? Their phone loses its signal, while it's still in their hand. [f2] A code from an app stays on the phone. That's better. But if a fake page asks for it, you'll type it in, and somebody can use it on the real page, right away. [f3] A push asks if it's you. And it asks again, and again, until you're tired, and you tap yes. It helps if you have to type a number that's on the sign-in screen. [f4] The strongest is a security key, or a passkey. It's tied to the real site. You can be fooled by a fake page, but the key can't. That's why it's called phishing-resistant.

## Can you tell them apart? (pages)

```screen
# Which one is Grizzly's real sign-in page?
[left 52]
svg h=330
<g data-at="p1" data-fx="fade"><rect x="0" y="20" width="740" height="96" rx="48" style="fill:var(--building)" /></g><rect data-at="dt" data-fx="sweep" x="225" y="70" width="32" height="18" fill="var(--marker)" /><text x="70" y="83" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:44px" data-at="p1" data-fx="fade">signin.grizzly.example</text>
<g data-at="p2" data-fx="fade"><rect x="0" y="190" width="740" height="96" rx="48" style="fill:var(--building)" /></g><rect data-at="dt" data-fx="sweep" x="225" y="240" width="32" height="18" fill="var(--marker)" /><text x="70" y="253" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:44px" data-at="p2" data-fx="fade">signin-grizzly.example</text>
[right]
note @p3 A person ;; Sees Grizzly's logo, and types the code
note @p4 A key ;; Sees a different site, and does nothing
image tracker 1:1 w=280
```

Here's why that matters. These are two addresses. [p1] One belongs to Grizzly, [p2] and one doesn't. Can you tell which? [pause 2] It's the first. In the second one, [dt] somebody changed a dot to a hyphen, and that makes it a different site. [p3] On a busy day, most of us would see the logo, and type in the code. [p4] A key doesn't look at the logo. It was set up with the first address, so on the second one, it has nothing to say. The person can be wrong, and it still holds. So if the question asks for the best protection against phishing, look for a security key, a passkey, or a smart card.

## Back to the SEC (sec)

```screen
# About six months without a second factor
timeline 0..7 pad=230
- @t1 0 July 2023 ;; MFA switched off
- @t2 6 ^ January 9, 2024 ;; The account is taken over
- @t4 span green 0..6 Off
- @t3 6.2 After that ;; MFA back on
note @who The staff asked for it ;; @who2 And nobody switched it back on until the account was taken
small Source: SEC, SECGov X Account, January 2024
--- @ask
# Ask these about any company
[left 64]
list numbers
- @q1 Which accounts have it switched off, and who agreed to that?
- @q2 Is there a date to switch it back on?
- @q3 Which number, or which email, can reset the password?
[right]
image keys 1:1 w=390
```

Now back to the SEC. [t1] In July 2023, its staff was having trouble getting into the account. [who] So they asked X to switch off the multi-factor authentication, and X did. [t4] And it stayed off [t2] [who2] until the account was taken over in January. [t3] Then the staff turned it back on. [ask] You don't need to be an engineer to catch that at your own client. [q1] Ask for a list of the accounts that have it switched off, and who agreed to it. [q2] Ask if there's a date when it goes back on. [q3] And ask what can reset the password. If a phone number can do it, then the account is only as safe as the phone number.

## The three questions (recap)

```screen
# From a guess to a key
[left 68]
recap
- @r1 One account, many guesses | Lockout stops it
- @r2 Many accounts, one guess | Count across accounts, and add MFA
- @r3 Two factors | Two different kinds
- @r4 Know, have, are | Password, phone, fingerprint
- @r5 Against a fake page | A key, a passkey, or a smart card
- @r6 The evidence | Who has it switched off?
[right]
image data-center 1:1 w=340
```

Here's what to take with you. [r1] Many guesses at one account, and the lock works. [r2] One guess at many accounts, and it doesn't, so count across all of them, and add a second factor. [r3] Two factors means two different kinds: [r4] something you know, something you have, or something you are. [r5] Against a fake page, you want a key. [r6] And in an audit, ask who has it switched off.

## One from the book (question)

Here's one from the chapter. Kingfisher wants multi-factor authentication for its treasury system, and you get four pairs to choose from. For each half of a pair, say which kind it is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Are they two different kinds?
[left 32]
note @a1 A smart card ;; Something you have
note @a2 A PIN ;; Something you know
image cabinet-guard 1:1 w=260
[right]
answers
- @ok A smart card and a PIN
- @x1 A password and a PIN ;; Know, and know
- @x2 A fingerprint scan and a facial scan ;; Are, and are
- @x3 A password and the answer to a security question ;; Know, and know
```

[a1] A smart card is something you have. [a2] A {PIN|pin} is something you know. [ok] That's two different kinds, so that's the one. [x1] A password and a {PIN|pin} are both something you know. [x2] The fingerprint and the face look very modern, and they're still one kind, because they're both something you are. [x3] And the answer to a security question is really one more password, and somebody who knows you might guess it.

## Where to go next (outro)

So the next time a system asks you for two things, check whether they're two different kinds. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] Once you're in, there's another question. What can you open? In the next video, we'll take five people and five files, and decide who gets what, in three different ways. [date] See you there.
