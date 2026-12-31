---
number: 10.5
title: Delete my data: // one request, three weeks
subtitle: What she can ask for, and how you check that it was done
bear: journal
question: MCQ-ISC-01096
---

## One kettle, 40 catalogs (hook)

```screen
# It's safe, so why is it her business?
[left 52]
image @img three-folders 1:1 w=430
[right]
note @h1 What she did ;; Bought one kettle, 4 years ago
note @h2 What she wrote ;; "Delete my data"
```

Maren bought a kettle from Kingfisher Industries. [h1] That was four years ago. It's a good kettle. [img] And every month since then, Kingfisher has sent her a catalog. So on March 3, she writes them an email. [h2] It says, delete my data. Now look at it from Kingfisher's side. Nobody stole her address. Nobody leaked it. It's in an encrypted database, and only the right people can open it. So what did they do wrong? [title] Maybe nothing. But she lives in Denmark, and she's allowed to ask. In this video, we'll follow her request for three weeks, check every step, and then see one that went badly.

## Two circles (circles)

```screen
# Safe is one question, and allowed is another
svg h=530
<g data-at="start" data-fx="fade"><circle cx="605" cy="262" r="256" fill="var(--track)" fill-opacity="0.6" stroke="var(--quiet)" stroke-width="4" /></g>
<g data-at="p0" data-fx="fade"><circle cx="925" cy="262" r="256" fill="var(--tint)" fill-opacity="0.45" stroke="var(--green)" stroke-width="4" /></g>
<g data-at="start" data-fx="fade"><text x="315" y="60" text-anchor="end" font-weight="500">Confidentiality</text><text x="315" y="108" text-anchor="end" class="ax">Who can see it?</text></g>
<g data-at="p0" data-fx="fade"><text x="1215" y="60" font-weight="500">Privacy</text><text x="1215" y="108" class="ax">What may you do with it?</text></g>
<g data-at="v4" data-fx="fade"><text x="315" y="470" text-anchor="end" class="ax">SOC 2 criteria</text><text x="315" y="518" text-anchor="end">C1</text></g>
<g data-at="v4+0.8" data-fx="fade"><text x="1215" y="470" class="ax">SOC 2 criteria</text><text x="1215" y="518">P1 to P8</text></g>
<g data-at="v1" data-fx="fade"><text x="507" y="254" text-anchor="middle">The design of</text><text x="507" y="300" text-anchor="middle">a new kettle</text></g>
<g data-at="v2" data-fx="fade"><text x="765" y="254" text-anchor="middle">Maren's</text><text x="765" y="300" text-anchor="middle">address</text></g>
<g data-at="v3" data-fx="fade"><text x="1027" y="254" text-anchor="middle">A review with</text><text x="1027" y="300" text-anchor="middle">her name on it</text></g>
```

First, there are two words that sound the same, and they aren't. Confidentiality asks who can see it. You keep it away from everybody who shouldn't. [p0] Privacy asks something else. This is about a person, so what may you do with it? Did you tell her? Did she agree? Can she look at it, fix it, or take it back? [v1] So here's Kingfisher's design for a new kettle. It's a secret, and it isn't about anybody. That's only confidential. [v2] Maren's address is both. [v3] And here's a review that she wrote on the website, with her name on it. The whole world can read it, so it's no secret. But it's still hers. So you can lock something up perfectly, and still have a privacy problem. [v4] In a SOC 2 report, they're two separate categories. Confidentiality has its own criteria, and they're numbered C1. Privacy's go from P1 to P8, and they cover things like notice, consent, and what Maren's asking for.

## The five steps (steps)

```screen
# Kingfisher wrote down what to do
[left 68]
table The procedure | <Because
- @s1 1. Log it on the day it arrives | <@s1b The clock has started
- @s2 2. Make sure it's really her | <@s2b You could tell a stranger about her
- @s3 3. Delete it from every system | <@s3b There's always more than one
- @s4 4. Tell everybody you gave it to | <@s4b They have a copy, too
- @s5 5. Answer within one month | <@s5b The law says so
[right]
image sql-table-join 1:1 w=350
```

Kingfisher has customers in Europe, so the GDPR applies, and it's got a procedure for this. [s1] First, log the request on the day it arrives, [s1b] because that's when the clock starts. [s2] Second, if there's any real doubt, make sure that it's her. [s2b] If a stranger writes in and says he's Maren, and you send him her file, then you've just had a breach. [s3] Third, delete it, from every system that has it. [s3b] There's always more than one. [s4] Fourth, tell everybody that you gave it to, [s4b] because they've got a copy. The law only lets you skip that if it's impossible, or far too much work. [s5] And fifth, answer her, without undue delay, and within one month. [s5b] That's in the law. What if it's a hard one? You can take two more months. But you have to tell her that, and why, before the first month is up.

## Three weeks in March (calendar)

```screen
# Check each day against the procedure
[left 50]
svg h=530 w=790
<text x="56.0" y="34" text-anchor="middle" class="ax sm">M</text>
<text x="168.0" y="34" text-anchor="middle" class="ax sm">T</text>
<text x="280.0" y="34" text-anchor="middle" class="ax sm">W</text>
<text x="392.0" y="34" text-anchor="middle" class="ax sm">T</text>
<text x="504.0" y="34" text-anchor="middle" class="ax sm">F</text>
<text x="616.0" y="34" text-anchor="middle" class="ax sm">S</text>
<text x="728.0" y="34" text-anchor="middle" class="ax sm">S</text>
<text x="56.0" y="119.0" text-anchor="middle">1</text>
<text x="168.0" y="119.0" text-anchor="middle">2</text>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="280.0" cy="106.0" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g><text x="280.0" y="119.0" text-anchor="middle" font-weight="500">3</text>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="392.0" cy="106.0" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g><text x="392.0" y="119.0" text-anchor="middle" font-weight="500">4</text>
<text x="504.0" y="119.0" text-anchor="middle">5</text>
<text x="616.0" y="119.0" text-anchor="middle">6</text>
<text x="728.0" y="119.0" text-anchor="middle">7</text>
<text x="56.0" y="211.0" text-anchor="middle">8</text>
<text x="168.0" y="211.0" text-anchor="middle">9</text>
<g data-at="c3" data-fx="fade" data-hide="1"><circle cx="280.0" cy="198.0" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g><text x="280.0" y="211.0" text-anchor="middle" font-weight="500">10</text>
<text x="392.0" y="211.0" text-anchor="middle">11</text>
<text x="504.0" y="211.0" text-anchor="middle">12</text>
<text x="616.0" y="211.0" text-anchor="middle">13</text>
<text x="728.0" y="211.0" text-anchor="middle">14</text>
<text x="56.0" y="303.0" text-anchor="middle">15</text>
<text x="168.0" y="303.0" text-anchor="middle">16</text>
<g data-at="c4" data-fx="fade" data-hide="1"><circle cx="280.0" cy="290.0" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g><text x="280.0" y="303.0" text-anchor="middle" font-weight="500">17</text>
<text x="392.0" y="303.0" text-anchor="middle">18</text>
<text x="504.0" y="303.0" text-anchor="middle">19</text>
<text x="616.0" y="303.0" text-anchor="middle">20</text>
<text x="728.0" y="303.0" text-anchor="middle">21</text>
<text x="56.0" y="395.0" text-anchor="middle">22</text>
<text x="168.0" y="395.0" text-anchor="middle">23</text>
<g data-at="c5" data-fx="fade" data-hide="1"><circle cx="280.0" cy="382.0" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g><text x="280.0" y="395.0" text-anchor="middle" font-weight="500">24</text>
<text x="392.0" y="395.0" text-anchor="middle">25</text>
<text x="504.0" y="395.0" text-anchor="middle">26</text>
<text x="616.0" y="395.0" text-anchor="middle">27</text>
<text x="728.0" y="395.0" text-anchor="middle">28</text>
<text x="56.0" y="487.0" text-anchor="middle">29</text>
<text x="168.0" y="487.0" text-anchor="middle">30</text>
<text x="280.0" y="487.0" text-anchor="middle">31</text>
<text x="392.0" y="487.0" text-anchor="middle" class="ax">1</text>
<text x="504.0" y="487.0" text-anchor="middle" class="ax">2</text>
<g data-at="c6" data-fx="fade" data-hide="1"><circle cx="616.0" cy="474.0" r="38" fill="none" stroke="var(--text)" stroke-width="4" /></g><text x="616.0" y="487.0" text-anchor="middle" font-weight="500">3</text>
<text x="728.0" y="487.0" text-anchor="middle" class="ax">4</text>
[right]
list
- @c1 (v@c1+0.4) Logged on March 3
- @c2 (v@c2+0.4) She signs in to her account
- @c3 (v@c3+0.4) Deleted from two systems
- @c4 (v@c4+0.4) The catalog printer is told
- @c5 (v@c5+0.4) The answer goes out
- @c6 It was due by April 3
image keys 1:1 w=250
```

Now you're the auditor. You pick one request, and you follow it from start to finish. That's a walkthrough. And you've picked Maren's. [c1] Her email came in on March 3, and it was logged on March 3. So the clock's right. [c2] On the 4th, she signed in to her account, so they know that it's her. [c3] On the 10th, she was deleted from the customer database, and from the system that sends the emails. That's two. Ask how they know that there isn't a third. [c4] On the 17th, they told the company that prints and mails the catalogs. That's the one that people forget. If they'd forgotten it, she'd have been deleted, and she'd still get a catalog in April. [c5] On the 24th, they wrote back to her, and said that it was done. [c6] They had until April 3. So this one's fine.

## Now try Jonas (jonas)

```screen
# Same company, same procedure
[left 60]
doc Request from Jonas ;; Kingfisher's file
- @j1 Emailed the help desk | March 5
- @j2 Passed on, and logged | March 10
- @j3 How we know it's him | Gave his name and address
- @j4 Deleted from both systems | March 18
- @j5 Answered | April 8
[right]
countdown What went wrong?
image siem-log-radar 1:1 w=280
--- @done
# Four of the five steps went wrong
table The procedure | <What they did | <The problem
- @a1 Log it that day | <March 10 | <@a1b It arrived on March 5
- @a2 Make sure it's him | <Name and address | <@a2b That's on every envelope
- @a4 Tell the others | <Nothing in the file | <@a4b The printer still has him
- @a5 Answer in a month | <April 8 | <@a5b It was due by April 5
```

One isn't enough, so you pick another. This is Jonas. [j1] He emailed the help desk on March 5. [j2] The help desk passed it on, and it was logged on March 10. [j3] He gave his name and his address. [j4] He was deleted from both systems on March 18, [j5] and he got his answer on April 8. Kingfisher says that this one's fine, too. It was logged on March 10, and answered within a month. What do you say? [stop] Stop the video, and find what went wrong. [pause 8] [done] [a1] Start with the clock. [a1b] It doesn't start when the right department opens the email. It starts when Kingfisher gets it, and that was March 5. [a5] So the answer was due by April 5, [a5b] and it was three days late. [a2] Next, his name and address. [a2b] Anybody who's ever picked up his mail knows those. That doesn't show it was Jonas. [a4] And look for what isn't there. Nobody told the company that prints the catalogs. [a4b] So he's been deleted twice, and he'll still get a catalog.

## Bad plan, or bad day? (which)

```screen
# Not done is one thing, and not written is another
svg h=420
<g data-at="f1" data-fx="fade"><text x="0" y="40" font-weight="500">What happened to Jonas</text></g>
<g data-at="f1b" data-fx="fade"><text x="0" y="92" style="fill:var(--green-text)">Operating deviation</text></g>
<g data-at="f1" data-fx="fade"><circle cx="760" cy="48" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="760" y="61" text-anchor="middle" font-weight="500">1</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="760" cy="132" r="22" fill="var(--quiet)" /><path d="M751.6 123.6L768.4 140.4M768.4 123.6L751.6 140.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1" data-fx="fade"><circle cx="960" cy="48" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="960" y="61" text-anchor="middle" font-weight="500">2</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="960" cy="132" r="22" fill="var(--quiet)" /><path d="M951.6 123.6L968.4 140.4M968.4 123.6L951.6 140.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1" data-fx="fade"><circle cx="1160" cy="48" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1160" y="61" text-anchor="middle" font-weight="500">3</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1160" cy="132" r="22" fill="var(--green)" /><path d="M1150.8 132.9L1157.8 139.9L1169.7 125.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f1" data-fx="fade"><circle cx="1360" cy="48" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1360" y="61" text-anchor="middle" font-weight="500">4</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1360" cy="132" r="22" fill="var(--quiet)" /><path d="M1351.6 123.6L1368.4 140.4M1368.4 123.6L1351.6 140.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1" data-fx="fade"><circle cx="1560" cy="48" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1560" y="61" text-anchor="middle" font-weight="500">5</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1560" cy="132" r="22" fill="var(--quiet)" /><path d="M1551.6 123.6L1568.4 140.4M1568.4 123.6L1551.6 140.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f2" data-fx="fade"><text x="0" y="284" font-weight="500">If step 4 had never been written</text></g>
<g data-at="f2b" data-fx="fade"><text x="0" y="336" style="fill:var(--green-text)">Design deficiency</text></g>
<g data-at="f2" data-fx="fade"><circle cx="760" cy="292" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="760" y="305" text-anchor="middle" font-weight="500">1</text></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="760" cy="376" r="22" fill="var(--green)" /><path d="M750.8 376.9L757.8 383.9L769.7 369.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2" data-fx="fade"><circle cx="960" cy="292" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="960" y="305" text-anchor="middle" font-weight="500">2</text></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="960" cy="376" r="22" fill="var(--green)" /><path d="M950.8 376.9L957.8 383.9L969.7 369.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2" data-fx="fade"><circle cx="1160" cy="292" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1160" y="305" text-anchor="middle" font-weight="500">3</text></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="1160" cy="376" r="22" fill="var(--green)" /><path d="M1150.8 376.9L1157.8 383.9L1169.7 369.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2b" data-fx="fade" data-hide="1"><text x="1360" y="305" text-anchor="middle" class="ax">?</text><text x="1360" y="388" text-anchor="middle" class="ax sm">Missing</text></g>
<g data-at="f2" data-fx="fade"><circle cx="1560" cy="292" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1560" y="305" text-anchor="middle" font-weight="500">5</text></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="1560" cy="376" r="22" fill="var(--green)" /><path d="M1550.8 376.9L1557.8 383.9L1569.7 369.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
```

So what do you write down? [f1] The procedure had the right steps in it, [f1m] and for Jonas, people didn't do them. [f1b] That's an operating deviation. [f2] Now say that step 4 had never been written. [f2m] Everybody does all that the procedure says, and nobody ever calls the printer, for anybody. [f2b] That's a design deficiency. It matters, because the fix is different. You'd train people for the first one, and for the second one, you'd have to change the procedure.

## When the answer is no (no)

```screen
# She can't delete her side of a lawsuit
buckets h=180
- @n1 ![two-key-encryption] Goes now ;; Nothing to do with the case
  - @n1b Her name on the catalog list
- @n2 ![privacy-shredder-vault] Stays for now ;; The case needs it
  - @n2b The unpaid bill
  - @n2b+0.8 The letters about it
```

Does Maren get everything deleted, whatever it is? No. Say that she never paid for the kettle, and Kingfisher's taking her to court. [n1b] Her name on the catalog list has nothing to do with that. [n1] So it goes. [n2b] But the bill, and the letters about it, are what the case is about. [n2] The law lets you keep what you need for a legal claim. It doesn't let you keep the rest of it, just because there's a claim.

## What to look for (recap)

```screen
# Follow one request to the end
[left 66]
recap
- @r1 Confidentiality | Who can see it
- @r2 Privacy | What you may do with it
- @r3 The clock | One month, from the day it arrives
- @r4 The copies | Tell everybody you gave it to
- @r5 A legal claim | Keep what it needs, and nothing more
[right]
image filing-cabinet 1:1 w=360
```

So here's what to look for. [r1] Confidentiality is about who can see it, [r2] and privacy is about what you may do with it. [r3] The clock is one month, and it starts on the day that the request arrives. [r4] Don't forget the copies that you gave to somebody else. [r5] And if there's a legal claim, keep what it needs, and nothing more.

## One from the book (question)

Here's one from the practice set. A former client asks Bear to delete everything, and she's also suing Bear. So sort her data into two piles before you look at the choices. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two piles, and two answers
[left 36]
note @w1 The engagement's files ;; The lawsuit needs them
note @w2 The mailing list ;; The lawsuit doesn't
image policy-office 1:1 w=260
[right]
answers
- @x1 Erase all of her data, since the right to erasure overrides the hold ;; It doesn't reach what a claim needs
- @ok Keep the files under the hold, and erase her other data
- @x2 Keep all of her data until the lawsuit ends, then erase it ;; The hold isn't for the mailing list
- @x3 Anonymize the held files, and erase all her other data ;; That spoils the evidence
```

[w1] The files from the engagement are what the lawsuit's about, so they're under the hold. [w2] The mailing list isn't. [ok] So Bear keeps the first pile, and it erases the second one now. [x1] If it erased all of it, it'd be destroying evidence, and her right doesn't reach that far. [x2] If it kept all of it, it'd be using the lawsuit as an excuse to keep sending her mail. [x3] And if you take the names out of the evidence, it isn't much use as evidence.

## Where to go next (outro)

So when somebody says, delete my data, ask who else has a copy. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, somebody does steal the data. We'll put a price on that before it happens, and after it does, we'll see which bills the insurance company won't pay. [date] See you there.
