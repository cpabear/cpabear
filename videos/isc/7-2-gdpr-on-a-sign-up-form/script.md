---
number: 7.2
title: GDPR on a sign-up form
subtitle: Who it reaches, and six principles, one line at a time
bear: journal
question: MCQ-ISC-00352
---

## Cub says it's not their law (hook)

```screen
# "We're a U.S. company. It doesn't apply to us."
[left 50]
doc Create your account ;; Cub Entertainment
- @f1 Email |
- @f2 Passport number | Required
- @f3 Phone, for signing in | Required
- @f4 I agree to everything | Ticked
[right]
image @img globe 1:1 w=430
```

Cub Entertainment streams movies. Everybody who works there is in the United States, and so are its servers. This is what you fill in to sign up. [f1] Your email address. [f2] Your passport number, for some reason. [f3] Your phone number. [f4] And a box that's been ticked for you. [img] Elena filled it in last month, in Madrid. Now an advertiser keeps calling her phone, and she's asked Cub what it's doing with her data. Cub says that it's a U.S. company, so European law doesn't apply. Is that right? [title] In this video, we'll find out who the GDPR reaches, and then we'll mark up that form, one line at a time.

## Draw a line around Europe (reach)

```screen
# Is the company in the EU, or are the people?
svg h=680
<text x="0" y="36" class="ax">Outside the EU</text><text x="890" y="36" class="ax">In the EU</text><text x="1680" y="36" text-anchor="end" class="ax">Under the GDPR?</text><path data-at="line" data-fx="draw" data-d="1" d="M840 0V680" stroke="var(--green)" stroke-width="6" fill="none" pathLength="1000" stroke-dasharray="1000" /><g data-at="cub" data-fx="fade"><icon name="building-2" x="160" y="80" size="64" /><text x="160" y="184" text-anchor="middle" font-weight="500">Cub</text></g><road y="112" from="230" to="1090" around="840" data-at="cub2" /><g data-at="cub2" data-fx="fade"><icon name="users" x="1160" y="80" size="64" /><text x="1160" y="184" text-anchor="middle">Spain</text></g><g data-at="cub3!" data-fx="fade"><text x="1680" y="124" text-anchor="end" font-weight="500">Yes</text></g><g data-at="bank" data-fx="fade"><icon name="landmark" x="160" y="236" size="64" /><text x="160" y="340" text-anchor="middle" font-weight="500">A U.S. bank</text></g><road y="268" from="230" to="490" data-at="bank2" /><g data-at="bank2" data-fx="fade"><icon name="users" x="560" y="236" size="64" /><text x="560" y="340" text-anchor="middle">French, in Chicago</text></g><g data-at="bank3!" data-fx="fade"><text x="1680" y="280" text-anchor="end" font-weight="500">No</text></g><g data-at="app" data-fx="fade"><icon name="smartphone" x="160" y="392" size="64" /><text x="160" y="496" text-anchor="middle" font-weight="500">A U.S. app</text></g><road y="424" from="230" to="1090" around="840" data-at="app2" /><g data-at="app2" data-fx="fade"><icon name="users" x="1160" y="392" size="64" /><text x="1160" y="496" text-anchor="middle">Italy</text></g><g data-at="app3!" data-fx="fade"><text x="1680" y="436" text-anchor="end" font-weight="500">Yes</text></g><g data-at="toy" data-fx="fade"><icon name="factory" x="1160" y="548" size="64" /><text x="1160" y="652" text-anchor="middle" font-weight="500">A Munich toy maker</text></g><road y="580" from="1090" to="630" around="840" data-at="toy2" /><g data-at="toy2" data-fx="fade"><icon name="users" x="560" y="548" size="64" /><text x="560" y="652" text-anchor="middle">Canada</text></g><g data-at="toy3!" data-fx="fade"><text x="1680" y="592" text-anchor="end" font-weight="500">Yes</text></g>
```

The GDPR is the European Union's law on personal data. [line] So draw a line at the edge of the EU, and see what's on each side. [cub] Cub's on the outside. [cub2] But it sells subscriptions, in euros, to people in Spain. It's offering a service to people who are in the EU. [cub3] That's enough, so Cub's wrong. [bank] Now a U.S. bank. [bank2] It has customers who are French, and they live in Chicago. Is the bank covered? [pause 1.5] [bank3] No. It isn't about the passport. It's about where the people are. [app] Next, a U.S. app. It doesn't sell anything. [app2] It just tracks what people do while they're in Italy. [app3] That's monitoring their behavior, and that counts, too. [toy] And the last one's the other way around. The company's in Munich, [toy2] and all of its customers are in Canada. [toy3] It's covered, because the company itself is established in the EU. It doesn't matter where the customers are, or where the servers are.

## A website isn't enough (site)

```screen
# A page that anybody can open isn't enough
[left 50]
doc Cub's web page
- @w1 Movies, new every week |
- @w2 (hl@w2+0.6) Price | 9 euros a month
- @w3 (hl@w3+0.6) Sign up in | Spanish
[right]
note @n1 It opens in Madrid ;; That proves nothing
note @n2 It's built to sell there ;; That puts Cub under the GDPR
image two-key-encryption 1:1 w=280
```

Be careful with one thing. [w1] Cub's website opens in Madrid. [n1] But so does nearly every website in the world, and that doesn't mean that they all have to follow the GDPR. You're looking for signs that the company means to do business there. [w2] The price is in euros. [w3] You can sign up in Spanish. A store might deliver to addresses in the EU. [n2] Put those together, and Cub isn't just visible in Spain. It's selling there.

## Before you press the button (form)

```screen
# Three things are wrong before she signs up
[left 50]
doc Create your account ;; Cub Entertainment
- Email |
- (hl@p1) Passport number | Required
- (hl@p2) Phone, for signing in | Required
- (hl@p3) I agree to everything | Ticked
[right]
note @q1! Data minimization ;; Ask for only what you need
note @q2! Purpose limitation ;; No new use that doesn't fit the first
note @q3! Lawfulness, fairness, and transparency ;; Let her choose, and tell her the truth
image staff-class 1:1 w=280
```

So now the form. The GDPR has six principles, and Cub manages to break all of them. Three are on this page. See if you can find them. [pause 3] [p1] Start with the passport number. Cub streams movies. It doesn't need your passport for that. [q1] That's data minimization. It doesn't mean that you collect nothing. It means that you collect what the purpose needs, and stop. [p2] The phone number sounds reasonable. It's for signing in. But then Cub gave it to an advertiser. [q2] That's purpose limitation. You can't collect something for one reason, and then use it for another one that doesn't fit with it. [p3] And then the box. [q3] Everything you do with somebody's data has to be lawful, fair, and out in the open. Consent is one way to make it lawful, but it has to be freely given, specific, informed, and unambiguous. If the box was ticked for her, and it says everything, what exactly did she agree to? Consent isn't the only way, though. There are six lawful bases. Cub uses her email address to give her the service that she's paying for, and that's a contract. It doesn't need a box.

## The small print (small)

```screen
# Three more are in the small print
[left 50]
doc At the bottom of the page
- (hl@p4) Your details can't be changed |
- (hl@p5) We keep your account forever |
- (hl@p6) Our staff can see your password |
[right]
note @q4! Accuracy ;; Keep it right, and fix it quickly
note @q5! Storage limitation ;; Keep it no longer than you need
note @q6! Integrity and confidentiality ;; Keep it safe
image zero-trust-keycard 1:1 w=280
```

Most people never read the bottom of the page. The other three are down there. Take a look. [pause 3] [p4] Her details can't be changed. So if she moves, or somebody typed it wrong, it stays wrong. [q4] That breaks accuracy. Cub has to keep the data right, and correct it without delay. [p5] It keeps her account forever. [q5] That's storage limitation. When you don't need it anymore, you can't keep it in a form that says whose it is. Encrypting it doesn't help, because the problem isn't who can read it. The problem is that it's still there. [p6] And the staff can see her password. [q6] That's integrity and confidentiality, which means security. Notice that only one of the six is about security. You can lock data up perfectly, and still break the other five.

## The new form (after)

```screen
# The same service, with less to answer for
[left 50]
doc Before
- Passport number | Required
- Phone | Required
- I agree to everything | Ticked
- Your details | Locked
- Your account | Kept forever
[right]
doc After
- @a1 Passport number | Gone
- @a2 Phone | If you like
- @a3 Send me offers | Not ticked
- @a4 Your details | Edit, any time
- @a5 After you leave | Deleted
```

Here's how Cub might fix it. [a1] The passport number's gone. [a2] The phone number's up to her, and it's only for signing in. [a3] There's one box, for one thing, and nobody's ticked it for her. She can take it back just as easily. [a4] She can change her details whenever she wants. [a5] And when she leaves, her account's deleted, once nothing needs it. It also stores the passwords so that its staff can't read them. Did Cub lose anything? It can still stream movies, and still get paid. And a passport number that it never collected can't be stolen.

## A code instead of a name (code)

```screen
# A code instead of a name is still about Elena
svg h=270
<g data-at="v1" data-fx="fade"><rect x="0" y="0" width="640" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">What the analysts get</text><path class="gr" d="M40 98H600" /><text x="40" y="172">Viewer 7731</text><text x="600" y="172" text-anchor="end">40 movies</text></g></g><g data-at="v2" data-fx="fade"><rect x="1040" y="0" width="640" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1080" y="68" font-weight="500">The key, kept apart</text><path class="gr" d="M1080 98H1640" /><text x="1080" y="172">Viewer 7731</text><text x="1640" y="172" text-anchor="end">Elena Vega</text></g></g><g data-at="v3" data-fx="fade" data-hide="1"><icon name="link" x="840" y="80" size="84" class="green" /></g>
note @v4 Pseudonymized ;; @v5 Safer, and still personal data
```

Cub's analysts have a good question. They want to know what people watch, and they don't care who. [v1] So Cub gives them a list with codes in it. Viewer 7731 watched 40 movies. [v2] The names are in another file, and the analysts can't open it. Is that still personal data? [pause 1.5] [v3] Yes. Put the two together, and it's Elena again. [v4] That's called pseudonymization, [v5] and it lowers the risk, but the GDPR still applies. Personal data is anything about a person who can be identified, even through a number, a location, or an online ID.

## Who answers for it (roles)

```screen
# Cub decides, so Cub answers for it
buckets h=180
- @c1 ![law-books] Cub Entertainment ;; The controller
  - @c2 Decides why, and how
  - @c3 Has to show that it follows the six
- @r1 ![cloud-shared-layers] Ursa Cloud ;; The processor
  - @r2 Does what Cub tells it
  - @r3 Asks Cub before it hires another one
```

So who's responsible for all of this? [c1] Cub is the controller. [c2] It decides why it collects the data, and how it's used. [r1] The data sits at a company called Ursa Cloud, and that's the processor. [r2] It works on Cub's instructions, under a contract. HIPAA had a name for a company like this, too. That was the business associate, in the last video. [r3] And if Ursa wants to pass some of the work to another processor, it needs Cub's written permission first. [c3] The controller doesn't only have to follow the six principles. It has to be able to show that it does. That's called accountability. Some people count it as a seventh, but the exam's blueprint counts six.

## Six to remember (recap)

```screen
# Read the form, and ask six things
[left 68]
recap
- @r1 Is it allowed, and does she know? | Lawfulness, fairness, and transparency
- @r2 Is it used for what you said? | Purpose limitation
- @r3 Do you need it? | Data minimization
- @r4 Is it right? | Accuracy
- @r5 Do you still need it? | Storage limitation
- @r6 Is it safe? | Integrity and confidentiality
[right]
image law-scale 1:1 w=340
```

Here they are in order. [r1] Did she agree, or is there some other lawful basis, and does she know what's going on? [r2] Is it used for what you said? [r3] Did you need it in the first place? [r4] Is it right? [r5] Do you still need it? [r6] And is it safe?

## One from the book (question)

Here's one from the chapter, about where the line goes. Sun Bear Analytics is in Dublin. Its customers aren't, and neither are its servers. Put each piece on its side of the line, and see what's left inside. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One thing is inside the line, and it's enough
[left 38]
table Sun Bear's | Where
- @t1 (hl@t1+0.6) Office | Dublin
- @t2 Customers | United States
- @t3 Servers | Virginia
[right]
answers
- @x1 No, because the people whose data it processes are in the United States ;; That's for companies outside the EU
- @x2 No, because the processing takes place outside the EU ;; Servers don't decide it
- @ok Yes, because Sun Bear is established in the EU
- @x3 Yes, but only for the data of people who are EU citizens ;; Citizenship doesn't decide it
```

[t1] The office is in Dublin. That's inside the line. [t2] The customers are in the United States, [t3] and so are the servers. So only one thing's inside. Is that enough? [ok] Yes. The company is established in the EU, so its processing is covered, wherever it happens. It's like the toy maker in Munich. [x1] Where the people are only matters for a company that's outside the EU, and Sun Bear isn't. [x2] Moving the servers to Virginia doesn't move the company. [x3] And nobody asks for a passport. Citizenship wouldn't bring it in, and it wouldn't keep it out.

## Where to go next (outro)

So before you argue about whose law it is, look at where the company is, and where the people are. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, the rules aren't a law at all. A contract enforces them. We'll follow one card number through a coffee shop, and find out why somebody's checking the tablet that plays the music. [date] See you there.
