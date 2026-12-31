---
number: 7.3
title: Follow the card: // PCI DSS
subtitle: One card number, and everything it can touch
bear: coffee
question: MCQ-ISC-00364
---

## Why is she looking at the music? (hook)

```screen
# What does the music have to do with it?
[left 52]
image @img shopkeeper 1:1 w=430
[right]
note @h1 The card terminal ;; Reads 600 cards a day
note @h2 The music tablet ;; Has never seen a card
note @h3! On her list today ;; Both of them
```

You tap your card, you get your coffee, and you don't think about it again. Somebody else does. [img] This morning, there's an assessor behind the counter at Koala Coffee, and she's here to check how the shop looks after your card number. [h1] So you'd expect her to go to the card terminal. [h2] But first, she's looking at the tablet that plays the music. It's never seen a card in its life, [h3] and it's on her list all the same. Why? [title] In this video, we'll follow one card number out of the shop, see what each stop has to do to keep it safe, and find out what's wrong with the music.

## Where the number goes (path)

```screen
# One tap, and four stops
svg h=250
<trail y="130" stops="s1 170, s2 610, s3 1060, s4 1500" /><g data-at="s1" data-fx="fade"><icon name="nfc" x="170" y="16" size="80" /><text x="170" y="204" text-anchor="middle" font-weight="500">Card terminal</text><text x="170" y="248" text-anchor="middle" class="ax">Reads it</text></g><g data-at="s2" data-fx="fade"><icon name="server" x="610" y="16" size="80" /><text x="610" y="204" text-anchor="middle" font-weight="500">The shop's server</text><text x="610" y="248" text-anchor="middle" class="ax">Keeps it</text></g><g data-at="s3" data-fx="fade"><icon name="globe" x="1060" y="16" size="80" /><text x="1060" y="204" text-anchor="middle" font-weight="500">The internet</text><text x="1060" y="248" text-anchor="middle" class="ax">Carries it</text></g><g data-at="s4" data-fx="fade"><icon name="landmark" x="1500" y="16" size="80" /><text x="1500" y="204" text-anchor="middle" font-weight="500">Payment processor</text><text x="1500" y="248" text-anchor="middle" class="ax">Gets it approved</text></g>
note @n1 Store it, process it, or send it ;; @n2 Any one of them, and the rules apply
```

So start with the tap. [s1] The terminal reads your card. [s2] It passes the number to a server in the back room, and Koala keeps it there, because you've got the app and you like to reorder. [s3] Then it goes out over the internet, [s4] to the company that processes the payment, which gets it approved. [n1] And every place that stores the number, processes it, or sends it has to follow the same rules. [n2] That's Koala, and it's the payment processor, too. The rules are called the Payment Card Industry Data Security Standard, or PCI DSS.

## Who says so (contract)

```screen
# It isn't a law, and you still can't skip it
[left 50]
doc Merchant agreement ;; Koala Coffee and its bank
- @m1 Koala may | Take cards
- @m2 (hl@m2+0.8) If it meets | PCI DSS
[right]
note @m3 Not a law ;; The card brands and the banks enforce it, by contract
note @m4 Version 4.0.1 ;; The exam's references call it v4.x
image card 1:1 w=280
```

Now, HIPAA is a law, and so is the GDPR. This one isn't. It's published by the PCI Security Standards Council, which the big card brands started. [m1] To take cards, you sign a contract with a bank. [m2] And it says that you'll meet PCI DSS. [m3] So nobody from the government is coming. But if you want to take cards, you don't get to say no. [m4] The version in force is {4.0.1|four point oh point one}. The exam's references call it version {4.x|four point x}.

## What you can keep (card)

```screen
# Some of the card you can never keep
svg h=560
<g data-at="front" data-fx="fade"><rect x="0" y="0" width="740" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="48" y="76" font-weight="500">Den Bank</text><icon name="cpu" x="86" y="124" size="76" /></g><rect data-at="k1" data-fx="sweep" x="42" y="274" width="606" height="22" fill="var(--marker)" /><rect data-at="k2" data-fx="sweep" x="44" y="344" width="190" height="22" fill="var(--marker)" /><rect data-at="k3" data-fx="sweep" x="462" y="344" width="234" height="22" fill="var(--marker)" /><g data-at="front" data-fx="fade"><text x="48" y="290" style="font-size:52px;font-family:'JetBrains Mono',monospace">4000 1234 5678 9010</text><text x="48" y="360">Kim Parker</text><text x="692" y="360" text-anchor="end">Expires 08/31</text></g><g data-at="back" data-fx="fade"><rect x="940" y="0" width="740" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect x="940" y="54" width="740" height="84" fill="var(--text)" /><rect x="988" y="206" width="470" height="70" fill="var(--track)" /><text x="1500" y="254">123</text></g><g data-at="x1" data-fx="fade" data-hide="1"><circle cx="164" cy="162" r="24" fill="var(--quiet)" /><path d="M154.9 152.9L173.1 171.1M173.1 152.9L154.9 171.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g><g data-at="x2" data-fx="fade" data-hide="1"><circle cx="1310" cy="96" r="30" fill="var(--quiet)" /><path d="M1298.6 84.6L1321.4 107.4M1321.4 84.6L1298.6 107.4" stroke="#ffffff" stroke-width="6.0" stroke-linecap="round" /></g><g data-at="x3" data-fx="fade" data-hide="1"><circle cx="1610" cy="242" r="24" fill="var(--quiet)" /><path d="M1600.9 232.9L1619.1 251.1M1619.1 232.9L1600.9 251.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g><g data-at="keep" data-fx="fade"><text x="0" y="500" font-weight="500">Cardholder data</text><text x="0" y="548" class="ax">Protect it if you keep it</text></g><g data-at="never" data-fx="fade"><text x="940" y="500" font-weight="500">Sensitive authentication data</text><text x="940" y="548" class="ax">Never keep it after authorization</text></g>
```

So what's on the card? [front] On the front, there's [k1] the number, [k2] the name, [k3] and the expiration date. There's also a service code, which you don't see printed. [keep] That's cardholder data. A business can keep it if it has a reason to, as long as it's protected. [back] Now there's the other kind. [x1] What's in the chip, [x2] what's on the magnetic stripe, [x3] and the card verification code, which is the three digits on the back. The PIN is one of these, too. [never] That's sensitive authentication data, and once the sale's authorized, you can't keep any of it. What if it's encrypted? [pause 1.5] Still no. For these, encryption doesn't help.

## So why the tablet? (scope)

```screen
# With no walls, everything is in scope
svg h=520
<building x="0" y="0" width="1680" height="440" green="all" /><g data-at="d1" data-fx="fade"><icon name="nfc" x="240" y="180" size="96" /><text x="240" y="330" text-anchor="middle">Card terminal</text></g><g data-at="d2" data-fx="fade"><icon name="server" x="640" y="180" size="96" /><text x="640" y="330" text-anchor="middle">Server</text></g><g data-at="d3" data-fx="fade"><icon name="monitor" x="1040" y="180" size="96" /><text x="1040" y="330" text-anchor="middle">Office computer</text></g><g data-at="d4" data-fx="fade"><icon name="music" x="1440" y="180" size="96" /><text x="1440" y="330" text-anchor="middle">Music tablet</text></g><g data-at="all" data-fx="fade"><text x="0" y="506" font-weight="500">In scope: all four</text></g>

--- @w0
# Put up a wall, and there's less to check
svg h=520
<building x="0" y="0" width="740" height="440" green="w3" /><building x="940" y="0" width="740" height="440" /><g data-at="w0" data-fx="fade"><icon name="nfc" x="210" y="180" size="96" /><text x="210" y="330" text-anchor="middle">Card terminal</text></g><g data-at="w0" data-fx="fade"><icon name="server" x="530" y="180" size="96" /><text x="530" y="330" text-anchor="middle">Server</text></g><g data-at="w0" data-fx="fade"><icon name="monitor" x="1130" y="180" size="96" /><text x="1130" y="330" text-anchor="middle">Office computer</text></g><g data-at="w0" data-fx="fade"><icon name="music" x="1480" y="180" size="96" /><text x="1480" y="330" text-anchor="middle">Music tablet</text></g><g data-at="w1" data-fx="fade" data-hide="1"><icon name="brick-wall" x="840" y="180" size="96" /></g><g data-at="w3" data-fx="fade"><text x="0" y="506" font-weight="500">In scope</text></g><g data-at="w4" data-fx="fade"><text x="940" y="506" font-weight="500">Out of scope</text></g>
```

Now we can go back to the music. Here's what's in the shop. [d1] The card terminal. [d2] The server. [d3] The computer in the office. [d4] And the tablet. Two of them handle cards, and two of them don't. But they're all on the same network, with nothing between them. So if somebody breaks into the tablet, they're one step away from the server. The systems that handle cards are called the cardholder data environment, and the rules cover whatever's connected to it, too. [all] Here, that's everything. It's all in scope. [w0] What could Koala do? [w1] It can put a firewall in the middle, so that the music can't reach the cards. That's called segmentation. [w3] Now the terminal and the server are in scope, [w4] and the other two are out. PCI DSS doesn't make you do this. But somebody has to check everything that's in scope, so a wall can pay for itself.

## Four along the path (four)

```screen
# The first four rules follow the number
svg h=400
<trail y="130" stops="t0 150, t0+0.1 520, t0+0.2 860, t0+0.3 1200, t0+0.4 1540" /><icon name="nfc" x="150" y="16" size="80" /><g data-at="q2" data-fx="fade"><text x="150" y="268" text-anchor="middle" font-weight="500" style="font-size:84px" fill="var(--text)">2</text><text x="150" y="336" text-anchor="middle">Change the</text><text x="150" y="382" text-anchor="middle">settings it came with</text></g><icon name="server" x="520" y="16" size="80" /><g data-at="q3" data-fx="fade"><text x="520" y="268" text-anchor="middle" font-weight="500" style="font-size:84px" fill="var(--text)">3</text><text x="520" y="336" text-anchor="middle">Protect what</text><text x="520" y="382" text-anchor="middle">you store</text></g><icon name="brick-wall" x="860" y="16" size="80" /><g data-at="q1" data-fx="fade"><text x="860" y="268" text-anchor="middle" font-weight="500" style="font-size:84px" fill="var(--text)">1</text><text x="860" y="336" text-anchor="middle">Control what</text><text x="860" y="382" text-anchor="middle">gets through</text></g><icon name="globe" x="1200" y="16" size="80" /><g data-at="q4" data-fx="fade"><text x="1200" y="268" text-anchor="middle" font-weight="500" style="font-size:84px" fill="var(--text)">4</text><text x="1200" y="336" text-anchor="middle">Encrypt what</text><text x="1200" y="382" text-anchor="middle">you send</text></g><icon name="landmark" x="1540" y="16" size="80" />
```

There are 12 requirements, in six goals. You'll have to know which one's broken when you see it, so let's put them where they belong. [t0] The first goal is to build a secure network. [q1] Requirement 1 is that firewall. It controls what gets through. [q2] Requirement 2 is about settings. A new terminal comes with a password that everybody knows, so change it. The second goal is to protect the data itself, and there's a pair here that's easy to mix up. [q3] Requirement 3 is about the number while it's sitting still. If you store it, make it unreadable. [q4] Requirement 4 is about the number while it's moving. If it goes over the internet, encrypt it. Say that Koala encrypts everything it sends, and then saves it on the server as plain text. Requirement 4 is fine, and requirement 3 isn't.

## Eight around it (rest)

```screen
# The other eight protect everything around it
svg h=560
<g data-at="g1" data-fx="fade"><text x="0" y="36" font-weight="500">Vulnerability management</text></g><g data-at="g1" data-fx="fade"><icon name="bug" x="36" y="84" size="72" /><text x="92" y="134" font-weight="500" style="font-size:48px">5</text><text x="0" y="212">Malware</text></g><g data-at="g1+0.8" data-fx="fade"><icon name="wrench" x="306" y="84" size="72" /><text x="362" y="134" font-weight="500" style="font-size:48px">6</text><text x="270" y="212">Secure software</text></g><g data-at="g2" data-fx="fade"><text x="840" y="36" font-weight="500">Access control</text></g><g data-at="g2a" data-fx="fade"><icon name="key-round" x="876" y="84" size="72" /><text x="932" y="134" font-weight="500" style="font-size:48px">7</text><text x="840" y="212">Need to know</text></g><g data-at="g2b" data-fx="fade"><icon name="user" x="1171" y="84" size="72" /><text x="1227" y="134" font-weight="500" style="font-size:48px">8</text><text x="1135" y="212">Own sign-in</text></g><g data-at="g2c" data-fx="fade"><icon name="door-closed-locked" x="1466" y="84" size="72" /><text x="1522" y="134" font-weight="500" style="font-size:48px">9</text><text x="1430" y="212">Locked doors</text></g><g data-at="g3" data-fx="fade"><text x="0" y="376" font-weight="500">Monitoring and testing</text></g><g data-at="g3" data-fx="fade"><icon name="scroll-text" x="36" y="424" size="72" /><text x="92" y="474" font-weight="500" style="font-size:48px">10</text><text x="0" y="552">Logs</text></g><g data-at="g3+0.8" data-fx="fade"><icon name="search" x="306" y="424" size="72" /><text x="362" y="474" font-weight="500" style="font-size:48px">11</text><text x="270" y="552">Tests</text></g><g data-at="g4" data-fx="fade"><text x="840" y="376" font-weight="500">Security policy</text></g><g data-at="g4" data-fx="fade"><icon name="file-text" x="876" y="424" size="72" /><text x="932" y="474" font-weight="500" style="font-size:48px">12</text><text x="840" y="552">Written rules</text></g>
```

The other eight aren't about the number. They're about everything around it. [g1] Goal three is about weaknesses. Protect against malware, that's 5, and keep the software safe and up to date, that's 6. [g2] Goal four is about people. [g2a] They see card data only if their job needs it. [g2b] Everybody has their own sign-in. [g2c] And the server's behind a door that locks. [g3] Goal five is to keep watching. Keep logs, read them, and test the whole thing regularly. [g4] And goal six is number 12, the policy that tells everybody what to do.

## Which one is broken? (find)

```screen
# Four things she found
[left 56]
list numbers
- @f1 The server has the password it came with
- @f2 Three baristas share one sign-in
- @f3 Three-digit codes saved, encrypted
- @f4 Nobody reads the logs
[right]
countdown Which requirement is each one?
image zero-trust-keycard 1:1 w=280

--- @a0
# Four things she found, and what each one breaks
[left 68]
table What she found | Requirement
- @a1 The password it came with | 2, secure settings
- @a2 One sign-in for three people | 8, identify every user
- @a3 (hl@a3+4) Saved card codes, encrypted | 3, stored data
- @a4 Logs that nobody reads | 10, log and monitor
[right]
image sql-table-join 1:1 w=370
```

So by lunch, she's got four findings. [f1] The server still has the password that it came with. [f2] Three baristas share one sign-in. [f3] When somebody orders in the app, the server saves the three-digit code, and it's encrypted. [f4] And there are logs, but nobody ever looks at them. Which requirement does each one break? [stop] Stop the video, and see if you can place them. [pause 8] [a0] Ready? [a1] The password is requirement 2. It's a setting that nobody changed. [a2] The sign-in is requirement 8. If something goes wrong, you can't tell which of the three did it. [a3] The codes are requirement 3, and this is the one that catches people. It's stored data, and it's encrypted, so it sounds fine. But you can't keep those at all. [a4] And the logs are number 10.

## Who checks? (prove)

```screen
# How you prove it depends on who you are
buckets h=180
- @p1 ![law-books] Koala Coffee, 900 shops
  - @p2 A Qualified Security Assessor
  - @p3 A Report on Compliance, every year
- @p4 ![law-scale] The bakery next door
  - @p5 Checks itself
  - @p6 A Self-Assessment Questionnaire
note @p7 Who decides which? ;; The card brands and your bank, not PCI DSS
```

Why does Koala get a visit? [p1] Because it's big. It's got 900 shops. [p2] In general, the largest merchants need an outside assessor, called a Qualified Security Assessor, [p3] who writes a Report on Compliance every year. [p4] There's a bakery next door that takes cards, too. [p5] It'll probably check itself, [p6] and fill in a Self-Assessment Questionnaire. The rules are the same for both. It's the proof that's different. [p7] And PCI DSS doesn't decide who does which. The card brands and the banks do. And if Koala pays another company to handle its cards, it's still responsible. It needs a written agreement, and at least once every 12 months, it has to check that the company still complies.

## Back to the counter (recap)

```screen
# Follow the number, and then look around it
[left 66]
recap
- @r1 Whose rule is it? | The card brands', by contract
- @r2 What can't you keep? | Chip, stripe, code, PIN
- @r3 What's in scope? | Card systems, and what's connected
- @r4 Is it stored, or moving? | Requirement 3, or 4
- @r5 Who proves it? | An assessor, or you
[right]
image courthouse 1:1 w=360
```

So here's what to keep. [r1] It's a contract, and not a law. [r2] You can never keep what's in the chip or on the stripe, or the code, or the PIN. [r3] What's in scope is the systems with card data, and whatever's connected to them. [r4] Requirement 3 is for a number that's stored, and requirement 4 is for one that's moving. [r5] And whether you need an assessor is up to the card brands and your bank.

## One from the book (question)

Here's one from the chapter. Kodiak Outfitters does one thing right with its card numbers, and one thing wrong. Find the thing that's wrong, and ask where the number is when it happens. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The number is on its way when it goes wrong
[left 40]
table Where it is | Encrypted?
- @t1 In the database | Yes
- @t2 (hl@t2+0.8) On the internet | No
[right]
answers
- @x1 Requirement 1, install and maintain network security controls ;; That's what gets through, not whether it can be read
- @x2 Requirement 3, protect stored account data ;; It already does this one
- @ok Requirement 4, protect cardholder data in transmission
- @x3 Requirement 6, develop and maintain secure systems and software ;; That's safe code, and updates
```

[t1] In the database, the numbers are encrypted, and the keys are looked after. [x2] So requirement 3 is fine, even though it's the one with encryption written all over it. [t2] But the checkout page sends each number over the internet, and anybody on the way could read it. [ok] That's a number that's moving, so it's requirement 4. [x1] Requirement 1 is the firewall. It decides what gets through, but it doesn't make the number unreadable. [x3] And requirement 6 sounds right, because the page is software. But it's about writing safe code and keeping it up to date.

## Where to go next (outro)

So the next time you tap a card, look for the tablet that's playing the music. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, there's no law and no contract. A board of directors asks its chief information security officer one short question, are we secure? Yes would be the wrong answer, and so would no. [date] See you there.
