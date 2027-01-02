---
number: 10.5
title: Delete my data: // one request, three weeks
subtitle: What she can ask for, and how you check that it was done
bear: journal
spoken: shine
---

## One kettle, 40 catalogs (hook)

```screen
# In Europe, you can say, __@ti1 delete my data__
[left 42]
image letter-desk 1:1 w=480
[right]
list plain
- @g1 The law ;; The __@g1b* GDPR__, Europe's privacy law
- @g2 The right ;; The __@g2b* right to erasure__
- @g3 Your job ;; Check that the company __@g3b did it properly__
--- @ma
# Maren bought __@ti2 one kettle__
[left 42]
image catalog 1:1 w=480
[right]
list plain
- @h1 That was ((@h1b 4 years)) ago
- @h2 Every month since then, // she gets __@h2b=yellow a catalog__
- @h3 March 3: she writes, // __@h3b "Delete my data"__
--- @sf
# Nobody __@ti3 stole it__. So what did they do wrong?
[left 42]
image locked-files 1:1 w=480
[right]
list plain
- @s1 Nobody __@s1b leaked__ her address
- @s2 It's in __@s2b an encrypted database__
- @s3 Only __@s3b the right people__ can open it
- @s4 But she lives in Denmark, // and she's __@s4b allowed to ask__
```

In Europe, a customer can write to a company and say, [ti1] delete my data. [g1] The law is called [g1b] the GDPR, [g2] and it gives her [g2b] the right to erasure. [g3] The exam wants you to check that the company [g3b] did it properly. So let's follow one. [ma] Maren bought [ti2] a kettle from Kingfisher Industries. [h1] That was [h1b] 4 years ago. It's a good kettle. [h2] And every month since then, Kingfisher has sent her [h2b] a catalog. [h3] So on March 3, she writes them an email. It says, [h3b] delete my data. [sf] Now look at it from Kingfisher's side. Nobody [ti3] stole her address. [s1] Nobody [s1b] leaked it. [s2] It's in [s2b] an encrypted database, [s3] and only [s3b] the right people can open it. So what did they do wrong? Maybe nothing. [s4] But she lives in Denmark, and she's [s4b] allowed to ask. [title] In this video, [circles] we'll see why safe isn't enough, [steps] and go through the five steps that Kingfisher has to take. [calendar] We'll follow Maren's request for three weeks, [jonas] and then one that went badly. [which] We'll ask whose fault that was, [show] what changes if she asks for something else, [no] and when a company can say no.

## Two circles (circles)

```screen
# Safe is one question, and __@ti1 allowed is another__
svg h=500
<g data-at="t1" data-fx="fade"><circle cx="600" cy="250" r="246" fill="var(--track)" fill-opacity="0.6" stroke="var(--quiet)" stroke-width="4" /></g>
<g data-at="p0" data-fx="fade"><circle cx="910" cy="250" r="246" fill="var(--tint)" fill-opacity="0.45" stroke="var(--green)" stroke-width="4" /></g>
<text data-at="t1" data-fx="fade" x="320" y="60" text-anchor="end" font-weight="500" hl="t1a">Confidentiality</text>
<text class="ax" data-at="t1b" data-fx="fade" x="320" y="108" text-anchor="end" hl="t1c">Who can see it?</text>
<text data-at="p0" data-fx="fade" x="1190" y="60" font-weight="500" hl="p0a">Privacy</text>
<text class="ax" data-at="p0b" data-fx="fade" x="1190" y="108" hl="p0c">What may you</text>
<text class="ax" data-at="p0b" data-fx="fade" x="1190" y="154" hl="p0c">do with it?</text>
<text data-at="v1" data-fx="fade" x="495" y="242" text-anchor="middle">The design of</text>
<text data-at="v1" data-fx="fade" x="495" y="288" text-anchor="middle" hl="v1b">a new kettle</text>
<text data-at="v2" data-fx="fade" x="755" y="242" text-anchor="middle">Maren's</text>
<text data-at="v2" data-fx="fade" x="755" y="288" text-anchor="middle" hl="v2b">address</text>
<text data-at="v3" data-fx="fade" x="1015" y="242" text-anchor="middle">A review with</text>
<text data-at="v3" data-fx="fade" x="1015" y="288" text-anchor="middle" hl="v3b">her name on it</text>
<text class="ax" data-at="v3c" data-fx="fade" x="1190" y="430">Not a secret,</text>
<text class="ax" data-at="v3c" data-fx="fade" x="1190" y="476" hl="v3d">but still hers</text>
--- @v4
# In a SOC 2 report, they're __@ti2 two categories__
buckets h=230
- @w1 ![padlock] Confidentiality ;; __@w1b* C1__
  - @w1c __@w1d Who can see it__
- @w2 ![privacy-curtain] Privacy ;; __@w2b* P1 to P8__
  - @w2c __@w2d Notice__ and __@w2e consent__
  - @w2f And __@w2g what Maren is asking for__
--- @pn
# Three of them __@ti3 matter today__
cards h=230
- @n1 ![privacy-shredder-vault] P4 ;; __@n1b Get rid of__ what you don't need
- @n2 ![show-me-my-data] P5 ;; Let her __@n2b see it and fix it__
- @n3 ![mailbox] P6 ;; __@n3b Who else__ did you give it to?
```

First, there are two words that sound the same, and they aren't. [t1] [t1a] Confidentiality [t1b] asks [t1c] who can see it. You keep it away from everybody who shouldn't. [p0] [p0a] Privacy asks something else. This is about a person, [p0b] so [p0c] what may you do with it? Did you tell her? Did she agree? Can she look at it, fix it, or take it back? [v1] So here's Kingfisher's design for [v1b] a new kettle. It's a secret, and it isn't about anybody. That's only confidential. [v2] Maren's [v2b] address is both. [v3] And here's a review that she wrote on the website, with [v3b] her name on it. The whole world can read it, so it's no secret. [v3c] But it's [v3d] still hers. So you can lock something up perfectly, and [ti1] still have a privacy problem. [v4] In a SOC 2 report, they're [ti2] two separate categories. [w1] Confidentiality has its own criteria, [w1c] [w1d] and they're numbered [w1b] C1. [w2] Privacy's go [w2b] from P1 to P8, [w2c] and they cover things like [w2d] notice, [w2e] consent, [w2f] and [w2g] what Maren's asking for. [pause 0.8] [pn] Three of them [ti3] matter today. [n1] P4 says to [n1b] get rid of what you don't need anymore. [n2] P5 lets her [n2b] see what you have, and fix it. [n3] And P6 is about [n3b] everybody that you gave it to.

## The five steps (steps)

```screen
# Kingfisher __@ti1 has a procedure__ for this
buckets h=230
- @s1 ![clock] 1. Log it the day it arrives
  - @s1b That's when __@s1c the clock starts__
- @s2 ![passport] 2. Make sure that it's her
  - @s2a Only if there's __@s2b real doubt__
  - @s2c Or __@s2d=yellow a stranger__ // __@s2e=yellow gets her file__
--- @s3
# Then get rid of __@ti2 every copy__
buckets h=230
- @s3a ![servers] 3. Delete it from every system
  - @s3b There's __@s3c always more than one__
- @s4 ![mailbox] 4. Tell everybody you gave it to
  - @s4b __@s4c They've got a copy__
  - @s4d Unless it's impossible, // or __@s4e far too much work__
--- @s5
# 5. Answer her __@ti3 within one month__
timeline 0..3 pad=150 h=420
- 0 March 3 ;; It arrives
- @s5b 1 April 3 ;; __@s5c Answer her__
- @s6 span green 0..1 One month
- @s6b span 1..3 Two more
text @s7 Tell her __@s7b before the first month is up__, and __@s7c say why__
```

Kingfisher has customers in Europe, so the GDPR applies, and it's got [ti1] a procedure for this. [s1] First, log the request on the day it arrives, [s1b] because that's when [s1c] the clock starts. [s2] Second, [s2a] if there's [s2b] any real doubt, make sure that it's her. [s2c] If [s2d] a stranger writes in and says he's Maren, and [s2e] you send him her file, then you've just had a breach. [s3] [s3a] Third, delete it, from [ti2] every system that has it. [s3b] There's [s3c] always more than one. [s4] Fourth, tell everybody that you gave it to, [s4b] because [s4c] they've got a copy. [s4d] The law only lets you skip that if it's impossible, or [s4e] far too much work. [s5] And fifth, answer her, without undue delay, [s5b] [s5c] and [ti3] within one month. [s6] That's in the law. What if it's a hard one? [s6b] You can take two more months. [s7] But you have to tell her that, [s7c] and why, [s7b] before the first month is up.

## Three weeks in March (calendar)

```screen
# Follow one request, __@ti1 start to finish__
[left 50]
svg h=490 w=720
<text x="51.4" y="60" text-anchor="middle">1</text>
<text x="154.3" y="60" text-anchor="middle">2</text>
<g data-at="c1" data-fx="fade" data-hide="1"><circle cx="257.1" cy="47" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g>
<text x="257.1" y="60" text-anchor="middle" font-weight="500">3</text>
<g data-at="c2" data-fx="fade" data-hide="1"><circle cx="360.0" cy="47" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g>
<text x="360.0" y="60" text-anchor="middle" font-weight="500">4</text>
<text x="462.9" y="60" text-anchor="middle">5</text>
<text x="565.7" y="60" text-anchor="middle">6</text>
<text x="668.6" y="60" text-anchor="middle">7</text>
<text x="51.4" y="152" text-anchor="middle">8</text>
<text x="154.3" y="152" text-anchor="middle">9</text>
<g data-at="c3" data-fx="fade" data-hide="1"><circle cx="257.1" cy="139" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g>
<text x="257.1" y="152" text-anchor="middle" font-weight="500">10</text>
<text x="360.0" y="152" text-anchor="middle">11</text>
<text x="462.9" y="152" text-anchor="middle">12</text>
<text x="565.7" y="152" text-anchor="middle">13</text>
<text x="668.6" y="152" text-anchor="middle">14</text>
<text x="51.4" y="244" text-anchor="middle">15</text>
<text x="154.3" y="244" text-anchor="middle">16</text>
<text x="257.1" y="244" text-anchor="middle">17</text>
<text x="360.0" y="244" text-anchor="middle">18</text>
<text x="462.9" y="244" text-anchor="middle">19</text>
<text x="565.7" y="244" text-anchor="middle">20</text>
<text x="668.6" y="244" text-anchor="middle">21</text>
<text x="51.4" y="336" text-anchor="middle">22</text>
<text x="154.3" y="336" text-anchor="middle">23</text>
<text x="257.1" y="336" text-anchor="middle">24</text>
<text x="360.0" y="336" text-anchor="middle">25</text>
<text x="462.9" y="336" text-anchor="middle">26</text>
<text x="565.7" y="336" text-anchor="middle">27</text>
<text x="668.6" y="336" text-anchor="middle">28</text>
<text x="51.4" y="428" text-anchor="middle">29</text>
<text x="154.3" y="428" text-anchor="middle">30</text>
<text x="257.1" y="428" text-anchor="middle">31</text>
<text class="ax" x="360.0" y="428" text-anchor="middle">1</text>
<text class="ax" x="462.9" y="428" text-anchor="middle">2</text>
<text class="ax" x="565.7" y="428" text-anchor="middle">3</text>
<text class="ax" x="668.6" y="428" text-anchor="middle">4</text>
[right]
list plain
- @c0 The exam's word: __@c0b* a walkthrough__
- @c1 March 3 ;; It came in, and __@c1b it was logged__
- @c2 March 4 ;; She __@c2b signed in to her account__
- @c3 March 10 ;; Deleted from ((@c3b two systems))
- @c3d How do they know // __@c3e there isn't a third__?
--- @c4
# March 17: __@ti2 they told the printer__
[left 42]
image catalog 1:1 w=480
[right]
list plain
- @k1 Another company // __@k1b prints and mails__ the catalogs
- @k2 This is the step that // __@k2b=yellow people forget__
- @k3 Then she'd be deleted, and // __@k3b=yellow still get a catalog__ in April
--- @c5a
# This one is __@ti3 fine__
[left 50]
svg h=490 w=720
<text x="51.4" y="60" text-anchor="middle">1</text>
<text x="154.3" y="60" text-anchor="middle">2</text>
<circle cx="257.1" cy="47" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="257.1" y="60" text-anchor="middle" font-weight="500">3</text>
<circle cx="360.0" cy="47" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="360.0" y="60" text-anchor="middle" font-weight="500">4</text>
<text x="462.9" y="60" text-anchor="middle">5</text>
<text x="565.7" y="60" text-anchor="middle">6</text>
<text x="668.6" y="60" text-anchor="middle">7</text>
<text x="51.4" y="152" text-anchor="middle">8</text>
<text x="154.3" y="152" text-anchor="middle">9</text>
<circle cx="257.1" cy="139" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="257.1" y="152" text-anchor="middle" font-weight="500">10</text>
<text x="360.0" y="152" text-anchor="middle">11</text>
<text x="462.9" y="152" text-anchor="middle">12</text>
<text x="565.7" y="152" text-anchor="middle">13</text>
<text x="668.6" y="152" text-anchor="middle">14</text>
<text x="51.4" y="244" text-anchor="middle">15</text>
<text x="154.3" y="244" text-anchor="middle">16</text>
<circle cx="257.1" cy="231" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="257.1" y="244" text-anchor="middle" font-weight="500">17</text>
<text x="360.0" y="244" text-anchor="middle">18</text>
<text x="462.9" y="244" text-anchor="middle">19</text>
<text x="565.7" y="244" text-anchor="middle">20</text>
<text x="668.6" y="244" text-anchor="middle">21</text>
<text x="51.4" y="336" text-anchor="middle">22</text>
<text x="154.3" y="336" text-anchor="middle">23</text>
<g data-at="c5" data-fx="fade" data-hide="1"><circle cx="257.1" cy="323" r="38" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /></g>
<text x="257.1" y="336" text-anchor="middle" font-weight="500">24</text>
<text x="360.0" y="336" text-anchor="middle">25</text>
<text x="462.9" y="336" text-anchor="middle">26</text>
<text x="565.7" y="336" text-anchor="middle">27</text>
<text x="668.6" y="336" text-anchor="middle">28</text>
<text x="51.4" y="428" text-anchor="middle">29</text>
<text x="154.3" y="428" text-anchor="middle">30</text>
<text x="257.1" y="428" text-anchor="middle">31</text>
<text class="ax" x="360.0" y="428" text-anchor="middle">1</text>
<text class="ax" x="462.9" y="428" text-anchor="middle">2</text>
<g data-at="c6" data-fx="fade" data-hide="1"><circle cx="565.7" cy="415" r="38" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="565.7" y="428" text-anchor="middle" font-weight="500">3</text>
<text class="ax" x="668.6" y="428" text-anchor="middle">4</text>
[right]
list plain
- @c5 March 24 ;; They __@c5b wrote back to her__: done
- @c6 April 3 ;; __@c6b It was due__ by then
--- @bk
# What about __@ti4 the backups__?
[left 42]
image backup-ages-out 1:1 w=520
[right]
list plain
- @b1 You usually can't cut // __@b1b one customer out__ of a backup
- @b2 Old backups get __@b2b written over__
- @b3 Need one before then? // __@b3b Delete her again__
```

Now you're the auditor. You pick one request, and you follow it [ti1] from start to finish. [c0] That's [c0b] a walkthrough. And you've picked Maren's. [c1] Her email came in on March 3, and [c1b] it was logged on March 3. So the clock's right. [c2] On the 4th, she [c2b] signed in to her account, so they know that it's her. [c3] On the 10th, she was deleted from the customer database, and from the system that sends the emails. [c3b] That's two. [c3d] Ask how they know that [c3e] there isn't a third. [c4] On the 17th, [ti2] they told the company that [k1] [k1b] prints and mails the catalogs. [k2] That's the one that [k2b] people forget. [k3] If they'd forgotten it, she'd have been deleted, and she'd [k3b] still get a catalog in April. [c5a] [c5] On the 24th, they [c5b] wrote back to her, and said that it was done. [c6] They had [c6b] until April 3. So this one's [ti3] fine. [pause 0.8] [bk] And [ti4] the backups? [b1] You usually can't cut [b1b] one customer out of a backup. [b2] So the company lets the old ones [b2b] get written over, on a schedule. [b3] And if it ever has to use one before then, it has to [b3b] delete her again. Ask to see where that's written down.

## Now try Jonas (jonas)

```screen
# Same company, __@ti1 same procedure__
[left 70]
doc Request from Jonas ;; Kingfisher's file
- @j1 Emailed the help desk | __@j1b March 5__
- @j2 Passed on, and __@j2c logged__ | __@j2b March 10__
- @j3 Proof that it's him | __@j3b His name and address__
- @j4 Deleted from both systems | __@j4b March 18__
- @j5 Answered, __@j5c "within a month"__ | __@j5b April 8__
[right]
image follow-one-case 1:1 w=360
--- @done
# The clock started __@ti2 on March 5__
timeline 0..40 pad=150 h=440
- @a1 2 March 5 ;; __@a1b* It arrived__
- @a0 7 ^ March 10 ;; __@a0b=yellow They started counting__
- @a5 33 April 5 ;; __@a5b* It was due__
- @a6 36 ^ April 8 ;; __@a6b=yellow 3 days late__
- @a5 span green 2..33 One month
--- @a2
# Two __@ti3 more things__ are wrong
buckets h=230
- @i1 ![envelope] His name and address
  - @i2 They're on __@i2b=yellow every envelope__
  - @i3 That __@i3b=yellow doesn't show__ it was him
- @a4 ![file-that-never-came] Telling the printer
  - @a4b There's __@a4c=yellow nothing in the file__
  - @a4d He'll __@a4e=yellow still get a catalog__
```

One isn't enough, so you pick another. This is Jonas. [j1] He emailed the help desk on [j1b] March 5. [j2] The help desk passed it on, and it was logged on [j2b] March 10. [j3] He gave [j3b] his name and his address. [j4] He was deleted from both systems on [j4b] March 18, [j5] and he got his answer on [j5b] April 8. Kingfisher says that this one's fine, too. It was logged on [j2c] March 10, and [j5c] answered within a month. Is it fine? Hold it up against [ti1] the procedure, one step at a time. [pause 1.5] [done] Start with the clock. [a0] It doesn't start when [a0b] the right department opens the email. [a1] It starts when Kingfisher [a1b] gets it, and that was [ti2] March 5. [a5] So the answer [a5b] was due by April 5, [a6] and it was [a6b] three days late. [a2] [i1] Next, [ti3] his name and address. [i2] Anybody who's ever [i2b] picked up his mail knows those. [i3] That [i3b] doesn't show it was Jonas. [a4] And look for what isn't there. [a4b] [a4c] Nobody told the company that prints the catalogs. [a4d] So he's been deleted twice, and he'll [a4e] still get a catalog.

## Bad plan, or bad day? (which)

```screen
# __@ti1 Not done__ is one thing, and __@ti2 not written__ is another
svg h=400
<text data-at="f1" data-fx="fade" x="0" y="40" font-weight="500">The steps were written down</text>
<text data-at="f1b" data-fx="fade" x="0" y="92" hl="f1c*">Operating deviation</text>
<g data-at="f1" data-fx="fade"><circle cx="760" cy="46" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="760" y="59" text-anchor="middle" font-weight="500">1</text></g>
<g data-at="f1" data-fx="fade"><circle cx="945" cy="46" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="945" y="59" text-anchor="middle" font-weight="500">2</text></g>
<g data-at="f1" data-fx="fade"><circle cx="1130" cy="46" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1130" y="59" text-anchor="middle" font-weight="500">3</text></g>
<g data-at="f1" data-fx="fade"><circle cx="1315" cy="46" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1315" y="59" text-anchor="middle" font-weight="500">4</text></g>
<g data-at="f1" data-fx="fade"><circle cx="1500" cy="46" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1500" y="59" text-anchor="middle" font-weight="500">5</text></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="760" cy="128" r="22" fill="var(--quiet)" /><path d="M751.6 119.6L768.4 136.4M768.4 119.6L751.6 136.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="945" cy="128" r="22" fill="var(--quiet)" /><path d="M936.6 119.6L953.4 136.4M953.4 119.6L936.6 136.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1130" cy="128" r="22" fill="var(--green)" /><path d="M1120.8 128.9L1127.8 135.9L1139.7 121.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1315" cy="128" r="22" fill="var(--quiet)" /><path d="M1306.6 119.6L1323.4 136.4M1323.4 119.6L1306.6 136.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<g data-at="f1m" data-fx="fade" data-hide="1"><circle cx="1500" cy="128" r="22" fill="var(--quiet)" /><path d="M1491.6 119.6L1508.4 136.4M1508.4 119.6L1491.6 136.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<text data-at="f2" data-fx="fade" x="0" y="270" font-weight="500">Step 4 was never written</text>
<text data-at="f2b" data-fx="fade" x="0" y="322" hl="f2c*">Design deficiency</text>
<g data-at="f2" data-fx="fade"><circle cx="760" cy="276" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="760" y="289" text-anchor="middle" font-weight="500">1</text></g>
<g data-at="f2" data-fx="fade"><circle cx="945" cy="276" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="945" y="289" text-anchor="middle" font-weight="500">2</text></g>
<g data-at="f2" data-fx="fade"><circle cx="1130" cy="276" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1130" y="289" text-anchor="middle" font-weight="500">3</text></g>
<g data-at="f2" data-fx="fade"><circle cx="1500" cy="276" r="42" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1500" y="289" text-anchor="middle" font-weight="500">5</text></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="760" cy="358" r="22" fill="var(--green)" /><path d="M750.8 358.9L757.8 365.9L769.7 351.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="945" cy="358" r="22" fill="var(--green)" /><path d="M935.8 358.9L942.8 365.9L954.7 351.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="1130" cy="358" r="22" fill="var(--green)" /><path d="M1120.8 358.9L1127.8 365.9L1139.7 351.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<g data-at="f2m" data-fx="fade" data-hide="1"><circle cx="1500" cy="358" r="22" fill="var(--green)" /><path d="M1490.8 358.9L1497.8 365.9L1509.7 351.4" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /></g>
<text data-at="f2n" data-fx="fade" x="1315" y="290" text-anchor="middle" font-weight="500">?</text>
<text class="ax" data-at="f2n" data-fx="fade" x="1315" y="370" text-anchor="middle" hl="f2o=yellow*">Missing</text>
--- @fx
# It matters, because __@ti3 the fix is different__
cards h=270
- @x1 ![staff-class] Operating deviation ;; __@x1b Train the people__
- @x2 ![bike-design] Design deficiency ;; __@x2b Change the procedure__
--- @lg
# And __@ti4 how many more__ are there?
[left 42]
image brown-admin 1:1 w=480
[right]
list plain
- @z1 The log only has // __@z1b what somebody logged__
- @z2 So start with // __@z2b the help desk's emails__
- @z3 Look for __@z3b each one in the log__
```

So what do you write down? [f1] The procedure had the right steps in it, [f1m] and for Jonas, people [ti1] didn't do them. [f1b] That's [f1c] an operating deviation. [f2] Now say that step 4 had [ti2] never been written. [f2m] Everybody does all that the procedure says, [f2n] and [f2o] nobody ever calls the printer, for anybody. [f2b] That's [f2c] a design deficiency. [fx] It matters, because [ti3] the fix is different. [x1] You'd [x1b] train people for the first one, [x2] and for the second one, you'd have to [x2b] change the procedure. [pause 0.8] [lg] And [ti4] how many more are there like Jonas? [z1] The log can't tell you, because it only has [z1b] what somebody logged. [z2] So start at the other end, with [z2b] the help desk's emails, [z3] and look for [z3b] each request in the log. If one isn't there, its clock is running, and nobody knows.

## If she'd asked for something else (show)

```screen
# "Show me my data" has __@ti1 the same five steps__
[left 42]
image show-me-my-data 1:1 w=480
[right]
list plain
- @v1 The same __@v1b clock__
- @v2 The same __@v2b check that it's her__ ;; You are about to __@v2c=yellow send out everything__
- @v3 Find it __@v3b in every system__
- @v4 Send her a copy, __@v4b for free__
--- @v5
# "That's wrong, __@ti2 fix it__"
buckets h=230
- @v6 ![refile] Fix it
  - @v6b In __@v6c every system__
- @v7 ![mailbox] Tell the printer, too
  - @v7b __@v7c=yellow The old address__ is on its list
```

Delete isn't the only thing that she can ask for. Say that she'd written, show me my data. It's [ti1] the same five steps, more or less. [v1] It's the same [v1b] clock. [v2] It's the same check [v2b] that it's her, and it matters even more, because you're about to [v2c] send out everything that you've got on her. [v3] Then you find it [v3b] in every system, [v4] and you send her a copy, and you usually can't [v4b] charge her for it. [v5] Or say that she'd moved, and she wrote, that's the wrong address, [ti2] fix it. [v6] [v6b] Then you fix it in [v6c] every system, [v7] and you tell the printer, too, [v7b] because [v7c] the old one's still on its list.

## When the answer is yes, and when it's no (no)

```screen
# When does she __@ti0 have the right__?
cards h=230
- @m1 ![dusty-files] Not needed ;; __@m1b No more use__ for it
- @m2 ![letter] Not agreed ;; She __@m2b takes back__ her yes
- @m3 ![catalog] Not wanted ;; __@m3b She says stop__ to selling
--- @nl
# The right __@ti1 has a limit__
[left 42]
image courthouse 1:1 w=480
[right]
list plain
- @u1 Say that Maren __@u1b never paid__ for the kettle
- @u2 Kingfisher is // __@u2b taking her to court__
--- @n0
# She can't delete __@ti2 her side of a lawsuit__
buckets h=230
- @n1 ![erase-one-customer] __@n1a Goes now__
  - @n1b Her name on __@n1c the catalog list__
- @n2 ![locked-files] __@n2a Stays for now__
  - @n2b __@n2c The unpaid bill__
  - @n2d __@n2e The letters__ about it
text @n3 Keep what the claim needs, and __@n3b not the rest__
--- @tx
# Or __@ti4 another law__ says to keep it
[left 42]
image bills 1:1 w=480
[right]
list plain
- @tx1 __@tx1b The invoice__, for its taxes
- @tx2 It stays for as long as // __@tx2b that law says__
--- @an
# She still __@ti3 gets an answer__
[left 42]
image letter 1:1 w=480
[right]
list plain
- @y1 Within __@y1b the same month__
- @y2 __@y2b What you kept__, and why
- @y3 That she __@y3b can complain__
```

[ti0] When does she have this right? Mostly in three cases. [m1] One, the company doesn't [m1b] need the data anymore. [m2] Two, she agreed to it, and now she [m2b] takes that back. [m3] Or three, it's using the data to sell her things, and [m3b] she says stop. That's the catalog. [pause 0.8] [nl] Does Maren get everything deleted, whatever it is? [ti1] No. [u1] Say that she [u1b] never paid for the kettle, [u2] and Kingfisher's [u2b] taking her to court. [n0] [n1b] Her name on [n1c] the catalog list has nothing to do with that. [n1] So it [n1a] goes. [n2b] But [n2c] the bill, [n2d] and [n2e] the letters about it, are what the case is about. [n2] [n2a] The law lets you keep what you need for [ti2] a legal claim. [n3] It doesn't let you keep [n3b] the rest of it, just because there's a claim. [pause 0.8] [tx] It's the same if [ti4] another law makes you keep something. [tx1] Kingfisher may need [tx1b] the invoice for its taxes. [tx2] So the invoice stays, for as long as [tx2b] that law says, and the rest goes. [an] And she still [ti3] gets an answer, [y1] within [y1b] the same month. [y2] Tell her [y2b] what you kept, and why, [y3] and that she [y3b] can complain about it.

## What to look for (recap)

```screen
# Follow __@ti1 one request__ to the end
recap
- @r1 :lock: Confidentiality | @r1b __@r1c* Who can see it__
- @r2 :user-round: Privacy | @r2b __@r2c* What you may do__ with it
- @r3 :calendar: The clock | @r3b __@r3c* One month__, from the day it arrives
- @r4 :copy: The copies | @r4b __@r4c* Tell everybody__ you gave it to
- @r5 :gavel: A legal claim | @r5b Keep __@r5c* what it needs__, and nothing more
```

So here's [ti1] what to look for. [r1] Confidentiality is about [r1b] [r1c] who can see it, [r2] and privacy is about [r2b] [r2c] what you may do with it. [r3] The clock is [r3b] [r3c] one month, and it starts on the day that the request arrives. [r4] Don't forget the copies [r4b] that you [r4c] gave to somebody else. [r5] And if there's a legal claim, [r5b] keep [r5c] what it needs, and nothing more.

## Where to go next (outro)

[links] So when somebody says, delete my data, ask who else has a copy. [next] In the next video, somebody does steal the data. We'll put a price on that before it happens, and after it does, we'll see which bills the insurance company won't pay.
