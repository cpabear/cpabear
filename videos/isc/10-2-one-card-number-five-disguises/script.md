---
number: 10.2
title: One card number, // five disguises
subtitle: Who can turn it back into the number?
bear: member
question: MCQ-ISC-00539
---

## The peanuts (hook)

```screen
# They still have your number
[left 52]
image @img room-snacks 4:3 ;; A small hotel room with an open snack tray on the desk, one empty peanut packet on it, and through the window a taxi driving off with a suitcase on the roof
[right]
note @h1 Sunday ;; You check out
note @h2 Tuesday ;; $9 for peanuts
```

[h1] You check out of a hotel on Sunday, and you go home. [img] [h2] On Tuesday, there's a $9 charge on your card, for peanuts. All right, you did eat the peanuts. But nobody asked you for the card again. So they've still got your number, somewhere. Should that bother you? It depends on how they wrote it down. [title] There are ways to keep a number so that you can use it, and so that a thief can't. In this video, we'll write one card number five ways, and each time, we'll ask who could turn it back.

## Five people want it (jobs)

```screen
# Five places in one hotel want this number
svg h=480
<text x="840" y="60" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:72px">4000 1234 5678 9010</text>
<g data-at="d1" data-fx="fade"><icon name="concierge-bell" x="150" y="190" size="80" /><text x="150" y="326" text-anchor="middle" font-weight="500">Front desk</text><text x="150" y="372" text-anchor="middle" class="ax sm">Is this the card?</text></g>
<g data-at="d2" data-fx="fade"><icon name="banana" x="495" y="190" size="80" /><text x="495" y="326" text-anchor="middle" font-weight="500">Room snacks</text><text x="495" y="372" text-anchor="middle" class="ax sm">Charge it later</text></g>
<g data-at="d3" data-fx="fade"><icon name="moon" x="840" y="190" size="80" /><text x="840" y="326" text-anchor="middle" font-weight="500">Nightly copy</text><text x="840" y="372" text-anchor="middle" class="ax sm">Keep one off-site</text></g>
<g data-at="d4" data-fx="fade"><icon name="list-x" x="1185" y="190" size="80" /><text x="1185" y="326" text-anchor="middle" font-weight="500">Unpaid bills</text><text x="1185" y="372" text-anchor="middle" class="ax sm">Has it been used?</text></g>
<g data-at="d5" data-fx="fade"><icon name="code" x="1530" y="190" size="80" /><text x="1530" y="326" text-anchor="middle" font-weight="500">New website</text><text x="1530" y="372" text-anchor="middle" class="ax sm">Test with something</text></g>
text @ask Who needs all of it, and who needs only a piece?
```

This is the Sun Bear Hotel, and this is your card number. Look at who wants it. [d1] The clerk at the front desk wants to know that he's looking at the right card. [d2] The snack tray wants to charge you after you've left. [d3] Every night, the hotel makes a copy of everything, and sends it off-site, in case of a fire. [d4] The hotel keeps a list of cards that left without paying, and it wants to know if yours is on it. [d5] And there's a new website coming, so the programmers want something to test it with. You could give the real number to all five of them. But then there are five places to steal it from. [ask] So ask each one, do you need the whole number, or will something else do?

## Cover it (mask)

```screen
# The clerk needs only the last 4 digits
svg h=440
<g data-at="scr" data-fx="fade"><icon name="monitor" x="400" y="0" size="80" /><text x="400" y="136" text-anchor="middle" font-weight="500">On the clerk's screen</text><text x="400" y="214" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:44px">XXXX XXXX XXXX 9010</text></g>
<g data-at="rec" data-fx="fade"><icon name="receipt-text" x="1280" y="0" size="80" /><text x="1280" y="136" text-anchor="middle" font-weight="500">On the printed receipt</text><text x="1280" y="214" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:44px">XXXX XXXX XXXX 9010</text></g>
<g data-at="db" data-fx="fade"><text x="400" y="318" text-anchor="middle" class="ax">Behind it</text></g>
<g data-at="db" data-fx="fade"><text x="400" y="376" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:44px">4000 1234 5678 9010</text></g>
<g data-at="no" data-fx="fade"><text x="1280" y="318" text-anchor="middle" class="ax">Behind it</text><text x="1280" y="376" text-anchor="middle">Nothing</text></g>
<g data-at="dyn" data-fx="fade"><text x="400" y="432" text-anchor="middle" style="fill:var(--green-text)">Dynamic masking</text></g>
<g data-at="stat" data-fx="fade"><text x="1280" y="432" text-anchor="middle" style="fill:var(--green-text)">Static masking</text></g>
```

The clerk's easy. He looks at your card, and he looks at his screen. [scr] Four digits are enough for that, so cover the rest. That's called masking. But here's the thing to ask. Is the number gone, or is it only covered? [db] On the screen, it's only covered. The hotel's database still has all of it, and somebody with more rights could see it. [dyn] That's dynamic masking. [rec] Now look at the receipt from the printer. [no] There's nothing behind those X's. The other digits were never on the paper. [stat] That's static masking, and nobody can turn it back.

## Mix it up, or grind it up (oneway)

```screen
# Two more that aren't made to come back
svg h=380
<g data-at="s1" data-fx="fade"><text x="0" y="40" font-weight="500">Scrambled</text></g><g data-at="s1" data-fx="fade"><text x="330" y="40" style="font-family:'JetBrains Mono',monospace;font-size:40px">4000 1234 5678 9010</text></g><g data-at="s2" data-fx="fade"><path d="M842 27h44m-14 -14l14 14l-14 14" fill="none" stroke="var(--quiet)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /></g><g data-at="s2" data-fx="fade"><text x="940" y="40" style="font-family:'JetBrains Mono',monospace;font-size:40px">0741 0803 0952 4160</text></g><g data-at="s3" data-fx="fade"><text x="940" y="92" class="ax">Same digits, in a new order</text></g>
<g data-at="h1" data-fx="fade"><text x="0" y="230" font-weight="500">Hashed</text></g><g data-at="h1" data-fx="fade"><text x="330" y="230" style="font-family:'JetBrains Mono',monospace;font-size:40px">4000 1234 5678 9010</text></g><g data-at="h2" data-fx="fade"><path d="M842 217h44m-14 -14l14 14l-14 14" fill="none" stroke="var(--quiet)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /></g><g data-at="h2" data-fx="fade"><text x="940" y="230" style="font-family:'JetBrains Mono',monospace;font-size:40px">13dd800ef19cc187feb8...</text></g><g data-at="h3" data-fx="fade"><text x="940" y="282" class="ax">Always the same length, and only one way</text></g>
```

Next, the programmers. [s1] They don't care whose card it is. They only need something that looks like a card number. [s2] So the hotel mixes up the digits. [s3] That's scrambling, and you generally can't undo it. If you're the auditor, this is a good place to look. Ask for a few rows from the test system, and see if they match real guests. Then there's the list of cards that didn't pay. [h1] The hotel only has to know if your card's on it. It doesn't have to read the list. [h2] So it puts each number through a formula that gives back a long string of letters and digits. [h3] That's a hash. The same number always gives the same hash, and you can't go from the hash back to the number. So when you check in, the hotel hashes your card, and looks for a match. But there are only so many card numbers, so a thief could hash one guess after another, and look for a match, too. That's why a good system mixes something random into each number first, called a salt. It doesn't stop the guessing. It makes it a lot slower.

## A ticket for your coat (token)

```screen
# The snack tray gets a ticket for the number
svg h=262
<g data-at="k1" data-fx="fade"><icon name="hotel" x="210" y="0" size="88" /><text x="210" y="142" text-anchor="middle" font-weight="500">The hotel</text></g>
<g data-at="k1" data-fx="fade"><text x="210" y="206" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:36px">8826 4410 7395 1127</text></g>
<g data-at="k2" data-fx="fade"><text x="210" y="256" text-anchor="middle" class="ax sm">A token, made at random</text></g>
<road y="46" from="430" to="1220" around="840" data-at="k3" />
<g data-at="k3" data-fx="fade"><icon name="ticket" x="840" y="4" size="80" /></g>
<g data-at="v1" data-fx="fade"><icon name="vault" x="1440" y="0" size="88" class="green" /><text x="1440" y="142" text-anchor="middle" font-weight="500">The payment company</text></g>
<g data-at="v1" data-fx="fade"><text x="1440" y="206" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:36px">4000 1234 5678 9010</text></g>
<g data-at="v1" data-fx="fade"><text x="1440" y="256" text-anchor="middle" class="ax sm">The number, in its vault</text></g>
<g data-at="k4" data-fx="fade"><text x="840" y="150" text-anchor="middle">Only the vault can match them</text></g>
note @k5 Tokenization ;; Random, so there is nothing to work out
```

Now the peanuts. This one's harder, because somebody does have to charge the real card. But does it have to be the hotel? Think about a coat check. You hand over your coat, and you get a ticket with a number on it. [k1] The hotel does the same with your card. It keeps a token. [k2] It's a random number, [k5] so it isn't your card number in code, and there's nothing to work out. [v1] The real one's in a vault at the payment company. [k3] When you eat the peanuts, the hotel sends the token, with $9. The payment company finds your card, and charges it. [k4] So who can turn it back? Only the vault. Somebody who steals the ticket still doesn't have your coat.

## Lock it (lock)

```screen
# The nightly copy has to come back whole
svg h=300
<g data-at="e1" data-fx="fade"><icon name="database-backup" x="250" y="0" size="88" /><text x="250" y="142" text-anchor="middle" font-weight="500">The nightly copy</text></g>
<g data-at="e1" data-fx="fade"><text x="250" y="206" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:40px">x7Kd02QmVw9sLzE4</text></g>
<road y="46" from="470" to="1210" around="840" data-at="e2" />
<g data-at="e2" data-fx="fade"><icon name="key-round" x="840" y="4" size="80" /><text x="840" y="142" text-anchor="middle">The key</text></g>
<g data-at="e3" data-fx="fade"><icon name="credit-card" x="1430" y="0" size="88" /><text x="1430" y="142" text-anchor="middle" font-weight="500">The number again</text></g>
<g data-at="e3" data-fx="fade"><text x="1430" y="206" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:40px">4000 1234 5678 9010</text></g>
note @e4 Encryption ;; @e5 Anybody with the key can turn it back
```

And the last one is the nightly copy. If there's a fire, the hotel needs everything back, just as it was. So it can't use X's, and it can't use a hash. [e1] It encrypts the copy. [e4] The number's still in there, but it's locked. [e2] With the key, [e3] you get it back. [e5] And that's true for anybody who has the key.

## Then somebody takes all five (theft)

```screen
# One night, a thief copies all five
[left 60]
list plain
- @t1 The clerk's receipts
- @t2 The test system
- @t3 The unpaid list
- @t4 The snack tray's tokens
- @t5 The nightly copy ;; @t6 With the key in the same folder
[right]
countdown Which one gives up the number?
--- @done
# Ask who can turn it back
table What the thief took | <How it's written | <Who can turn it back
- @a1 Receipts | <@a1b Masked | <@a1c Nobody
- @a2 Test system | <@a2b Scrambled | <@a2c Nobody
- @a3 Unpaid list | <@a3b Hashed | <@a3c Nobody, but it can be guessed
- @a4 Tokens | <@a4b Tokenized | <@a4c Only the vault
- @a5 Nightly copy | <@a5b Encrypted | <@a5c ==@a6 Whoever has the key==
```

So let's test it. One night, somebody gets into the hotel's computers, and copies five things. [t1] The receipts, [t2] the test system, [t3] the list, [t4] the tokens, [t5] and the nightly copy. [t6] And whoever set up that copy left the key in the same folder. Which of the five gives the thief a card number? [stop] Stop the video, and decide. [pause 8] [done] [a1] The receipts are [a1b] masked, [a1c] and nobody can turn those back. [a2] The test numbers are [a2b] scrambled. [a2c] Nobody. [a3] The list is [a3b] hashed. [a3c] Nobody can work backward from that, but a thief can guess, and compare. It's slow, if there's a salt. [a4] The tokens can be turned back, [a4b] [a4c] but only by the vault, and the vault isn't at the hotel. [a5] And the nightly copy's [a5b] encrypted. [a5c] That sounds like the strongest one on the list. [a6] But the key was right beside it. So that's how the thief gets every number at once, and it wasn't the lock that failed.

## Is it still a card number? (scope)

```screen
# A token is not card data, and a locked number is
table The hotel holds | <Still card data? | <Why
- @s1 Only tokens | <@s1b No | <@s1c It can't get the number back
- @s2 Encrypted numbers, and the key | <@s2b Yes | <@s2c It can
```

This matters for the rules, too. If you take cards, you follow PCI DSS, and it covers every system that has card data. [s1] A system that has only tokens, and can't trade them in for card numbers, [s1b] [s1c] doesn't have any. Wall it off from the ones that do, and it can fall outside the rules. [s2] But an encrypted number is still a card number to anybody who can decrypt it. [s2b] [s2c] So locking it up is a good idea, and it doesn't get the hotel out of anything.

## One question (recap)

```screen
# Who needs it back?
tree
- @r0 Does anybody need the number back?
  - @r1 No ;; Mask it, scramble it, or hash it
  - @r2 Yes ;; @r3 So somebody holds the way back
    - @r4 Token ;; The vault
    - @r5 Encryption ;; The key
```

So [r0] start with one question. Does anybody need the number back? [r1] If nobody does, mask it, or scramble it, or hash it, and then there's no key or vault for a thief to find. [r2] If somebody does, [r3] then there's a way back, and your next question is who holds it. [r4] For a token, it's the vault. [r5] For encryption, it's the key. That's the thing to check, because that's what the thief needs.

## One from the book (question)

Here's one from the chapter. Polar keeps bank account numbers, and it uses them to send refunds. So read it twice, once for the thief and once for the refund. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It has to be safe, and it has to come back
[left 32]
note @w1 The thief ;; Can't read it
note @w2 The refund ;; @w3 ==Needs the whole number==
[right]
answers
- @ok Encrypt them with AES and store the keys separately
- @x1 Hash them with MD5... ;; One way, and MD5 is broken, too
- @x2 Hash them with SHA-256... ;; A good hash, and still one way
- @x3 Mask all but the last four digits... ;; You can't send a refund to 4 digits
```

[w1] All four of these would hide the numbers from a thief. [w2] But Polar has to send money to that account, [w3] so it needs the whole number back. [x1] A hash only goes one way, so that's out. MD5 has been broken, too, [x2] but don't let that send you to {SHA-256|shah two fifty-six}. It's a better hash, and it still doesn't come back. [x3] Masking what's stored throws the other digits away. [ok] So it's encryption, and look at the second half of that choice. The keys are stored separately. The hotel didn't do that.

## Where to go next (outro)

So the next time a hotel charges you for peanuts, that's probably a ticket, and not your number. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, somebody's leaving for a new job, and they'd like to take the customer list with them. There are five ways out of the office. We'll see which ones a data loss tool can watch. [date] See you there.
