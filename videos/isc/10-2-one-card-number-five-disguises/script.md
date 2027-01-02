---
number: 10.2
title: One card number, // five disguises
subtitle: Who can turn it back into the number?
bear: member
spoken: shine
---

## The peanuts (hook)

```screen
# Keep a number __@ti1* safe, and still use it__
[left 38]
image @h0+0.5 card 1:1 w=440
[right]
list plain
- @h1 Sunday ;; You check out
- @h2 Tuesday ;; ((@h2b $9)) for peanuts
- @h3 Nobody asked for the card again
- @h4 So they __@h4b=yellow still have your number__
--- @dep
# It depends on __@dep2 how they wrote it down__
cards h=270
- @u1 ![beach-hotel] The hotel ;; __@u1b Can use__ the number
- @u2 ![laptop-thief] A thief ;; __@u2b=yellow Cannot__
```

How do you [ti1] keep confidential data safe, when people still have to use it? [h0] Let's try it with a card number. [h1] You check out of a hotel on Sunday, and you go home. [h2] On Tuesday, there's [h2b] a $9 charge on your card, for peanuts. All right, you did eat the peanuts. [h3] But nobody asked you for the card again. [h4] So they've [h4b] still got your number, somewhere. Should that bother you? [dep] It depends on [dep2] how they wrote it down. [u1] There are ways to keep a number so that [u1b] you can use it, [u2] and so that [u2b] a thief can't. [title] In this video, [jobs] we'll meet five people who want one card number. Then we'll write it five ways: [mask] we'll cover it, [oneway] mix it up or grind it up, [token] swap it for a ticket, [lock] and lock it. Each time, we'll ask who could turn it back. [theft] Then a thief takes all five, [scope] and we'll see what the card rules say, [names] what to do with a name, [build] when you decide all this, [check] and what you'd check.

## Five people want it (jobs)

```screen
# Five places in one hotel __@ti1 want this number__
svg h=500
<text data-at="num" data-fx="fade" x="790" y="50" text-anchor="middle" hl="num2" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:64px">4000 1234 5678 9010</text>
<g data-at="d1" data-fx="fade"><picture name="piano-hotel" x="140" y="330" width="200" height="200" /></g>
<text data-at="d1" data-fx="fade" x="140" y="400" text-anchor="middle" font-weight="500">Front desk</text>
<text class="ax sm" data-at="d1" data-fx="fade" x="140" y="448" text-anchor="middle" hl="d1b">Is this the card?</text>
<g data-at="d2" data-fx="fade"><picture name="cookie-tin" x="465" y="330" width="200" height="200" /></g>
<text data-at="d2" data-fx="fade" x="465" y="400" text-anchor="middle" font-weight="500">Room snacks</text>
<text class="ax sm" data-at="d2" data-fx="fade" x="465" y="448" text-anchor="middle" hl="d2b">Charge it later</text>
<g data-at="d3" data-fx="fade"><picture name="servers" x="790" y="330" width="200" height="200" /></g>
<text data-at="d3" data-fx="fade" x="790" y="400" text-anchor="middle" font-weight="500">Nightly copy</text>
<text class="ax sm" data-at="d3" data-fx="fade" x="790" y="448" text-anchor="middle" hl="d3b">Keep one off-site</text>
<g data-at="d4" data-fx="fade"><picture name="checklist" x="1115" y="330" width="200" height="200" /></g>
<text data-at="d4" data-fx="fade" x="1115" y="400" text-anchor="middle" font-weight="500">Unpaid bills</text>
<text class="ax sm" data-at="d4" data-fx="fade" x="1115" y="448" text-anchor="middle" hl="d4b">Is it on the list?</text>
<g data-at="d5" data-fx="fade"><picture name="code-screen" x="1440" y="330" width="200" height="200" /></g>
<text data-at="d5" data-fx="fade" x="1440" y="400" text-anchor="middle" font-weight="500">New website</text>
<text class="ax sm" data-at="d5" data-fx="fade" x="1440" y="448" text-anchor="middle" hl="d5b">Test with something</text>
--- @ask0
# Give it to all five, and there are __@ask1=yellow five places to steal it from__
svg h=420
<picture name="piano-hotel" x="140" y="190" width="190" height="190" />
<text x="140" y="256" text-anchor="middle" font-weight="500">Front desk</text>
<picture name="cookie-tin" x="465" y="190" width="190" height="190" />
<text x="465" y="256" text-anchor="middle" font-weight="500">Room snacks</text>
<picture name="servers" x="790" y="190" width="190" height="190" />
<text x="790" y="256" text-anchor="middle" font-weight="500">Nightly copy</text>
<picture name="checklist" x="1115" y="190" width="190" height="190" />
<text x="1115" y="256" text-anchor="middle" font-weight="500">Unpaid bills</text>
<picture name="code-screen" x="1440" y="190" width="190" height="190" />
<text x="1440" y="256" text-anchor="middle" font-weight="500">New website</text>
<text data-at="ask2" data-fx="fade" x="790" y="360" text-anchor="middle" font-weight="500" hl="ask3*">The whole number, or will something else do?</text>
```

This is the Sun Bear Hotel, [num] and this is [num2] your card number. Look at [ti1] who wants it. [d1] The clerk at the front desk wants to know that he's looking at [d1b] the right card. [d2] The snack tray wants to [d2b] charge you after you've left. [d3] Every night, the hotel makes a copy of everything, and [d3b] sends it off-site, in case of a fire. [d4] The hotel keeps a list of cards that left without paying, and it wants to know [d4b] if yours is on it. [d5] And there's a new website coming, so the programmers want [d5b] something to test it with. [ask0] You could give the real number to all five of them. But then there are [ask1] five places to steal it from. So ask each one, [ask2] do you need the whole number, or will [ask3] something else do?

## Cover it (mask)

```screen
# The clerk needs only __@ti1 the last 4 digits__
[left 42]
image piano-hotel 1:1 w=480
[right]
list plain
- @m1 He looks at your card, // and at his screen
- @m2 Four digits are enough // to __@m2b match them__
- @m3 Cover the rest: __@m3b* masking__
--- @q
# Is the number gone, or __@q2 only covered__?
svg h=500
<g data-at="scr" data-fx="fade"><picture name="laptop" x="370" y="220" width="230" height="230" /></g>
<text data-at="scr" data-fx="fade" x="370" y="290" text-anchor="middle" font-weight="500">On the clerk's screen</text>
<text data-at="scr" data-fx="fade" x="370" y="356" text-anchor="middle" hl="four" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">XXXX XXXX XXXX 9010</text>
<g data-at="rec" data-fx="fade"><picture name="receipts" x="1170" y="220" width="230" height="230" /></g>
<text data-at="rec" data-fx="fade" x="1170" y="290" text-anchor="middle" font-weight="500">On the printed receipt</text>
<text data-at="rec" data-fx="fade" x="1170" y="356" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">XXXX XXXX XXXX 9010</text>
<text class="sm" data-at="db" data-fx="fade" x="370" y="430" text-anchor="middle" hl="db2=yellow">Behind it: 4000 1234 5678 9010</text>
<text class="sm" data-at="no" data-fx="fade" x="1170" y="430" text-anchor="middle" hl="no2">Behind it: nothing</text>
<text data-at="dyn" data-fx="fade" x="370" y="490" text-anchor="middle" font-weight="500" hl="dyn2*">Dynamic masking</text>
<text data-at="stat" data-fx="fade" x="1170" y="490" text-anchor="middle" font-weight="500" hl="stat2*">Static masking</text>
```

The clerk's easy. [m1] He looks at your card, and he looks at his screen. [m2] [ti1] Four digits are [m2b] enough for that, [m3] so cover the rest. That's called [m3b] masking. [q] But here's the thing to ask. Is the number gone, or is it [q2] only covered? [scr] On the screen, [four] it's only covered. [db] The hotel's database [db2] still has all of it, and somebody with more rights could see it. [dyn] That's [dyn2] dynamic masking. [rec] Now look at the receipt from the printer. [no] There's [no2] nothing behind those X's. The other digits were never on the paper. [stat] That's [stat2] static masking, and nobody can turn it back.

## Mix it up, or grind it up (oneway)

```screen
# The programmers need __@ti1 only a stand-in__
svg h=330
<text class="ax" data-at="s1" data-fx="fade" x="0" y="40">The real number</text>
<text data-at="s1" data-fx="fade" x="0" y="110" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:48px">4000 1234 5678 9010</text>
<text class="ax" data-at="s2" data-fx="fade" x="0" y="230">In the test system</text>
<text data-at="s2" data-fx="fade" x="0" y="300" hl="s2b" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:48px">0741 0803 0952 4160</text>
<text data-at="s2" data-fx="fade" x="860" y="110">Same digits</text>
<text data-at="s2" data-fx="fade" x="860" y="300" hl="s2c">In a new order</text>
--- @sc
# That is __@sc1* scrambling__
[left 38]
image test-the-lock 1:1 w=440
[right]
big @sc2! You generally __@sc2b can't undo it__
list plain
- @au1 Ask for a few rows // from __@au1b the test system__
- @au2 Do they match __@au2b=yellow real guests__?
--- @h0
# The unpaid list needs __@ti2 only a yes or a no__
svg h=470
<g data-at="h1" data-fx="fade"><picture name="checklist" x="170" y="210" width="200" height="200" /></g>
<text data-at="h1" data-fx="fade" x="170" y="290" text-anchor="middle" font-weight="500">The list</text>
<text class="ax" data-at="h1" data-fx="fade" x="170" y="340" text-anchor="middle">of unpaid cards</text>
<text data-at="ck" data-fx="fade" x="170" y="410" text-anchor="middle" hl="ck2">A match?</text>
<g data-at="h2" data-fx="fade"><picture name="salted-hash" x="710" y="210" width="210" height="210" /></g>
<text data-at="h2" data-fx="fade" x="710" y="290" text-anchor="middle" font-weight="500">A formula</text>
<text class="ax" data-at="h3b" data-fx="fade" x="710" y="340" text-anchor="middle" hl="h3c*">Goes only one way</text>
<text data-at="h2" data-fx="fade" x="1290" y="140" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:42px">13dd800ef19cc187...</text>
<text data-at="h3" data-fx="fade" x="1290" y="290" text-anchor="middle" font-weight="500" hl="h3d*">The hash</text>
<text class="ax" data-at="h4" data-fx="fade" x="1290" y="340" text-anchor="middle" hl="h4b">Same number, same hash</text>
<road y="120" from="300" to="590" data-at="h2" />
<road y="120" from="830" to="1020" data-at="h2" />
--- @gs
# A thief could still __@gs1=yellow guess__
[left 38]
image salted-hash 1:1 w=440
[right]
list plain
- @gs2 Hash __@gs2b one guess after another__, // and look for a match
- @sa So mix in something random first: // __@sa1* a salt__
- @sl It doesn't stop the guessing. // It makes it __@sl1 a lot slower__
--- @ob
# The exam's word is __@ob1* data obfuscation__
cards h=270
- @ob2 ![covered-eyes] Masking ;; Cover it
- @ob3 ![puzzles] Scrambling ;; Mix it up
- @ob4 ![laptop-thief] The wrong person ;; __@ob5 Can't use it__
```

Next, the programmers. [s1] They don't care whose card it is. They only need [ti1] something that looks like a card number. [s2] So the hotel mixes up [s2b] the digits. [s2c] [sc] That's [sc1] scrambling, and you generally [sc2] [sc2b] can't undo it. If you're the auditor, this is a good place to look. [au1] Ask for a few rows from [au1b] the test system, [au2] and see if they match [au2b] real guests. [h0] Then there's the list of cards that didn't pay. [h1] The hotel only has to know [ti2] if your card's on it. It doesn't have to read the list. [h2] So it puts each number through a formula that gives back a long string of letters and digits. [h3] That's [h3d] a hash. [h4] The same number always gives [h4b] the same hash, [h3b] and you [h3c] can't go from the hash back to the number. So when you check in, the hotel hashes your card, [ck] and looks for [ck2] a match. [gs] But there are only so many card numbers, so a thief [gs1] could hash [gs2] [gs2b] one guess after another, and look for a match, too. [sa] That's why a good system mixes something random into each number first, called [sa1] a salt. [sl] It doesn't stop the guessing. It makes it [sl1] a lot slower. [pause 0.8] [ob] When you disguise data like this, the exam calls it [ob1] data obfuscation. [ob2] You mask it, [ob3] or you scramble it, [ob4] so that it's [ob5] no use to the wrong person.

## A ticket for your coat (token)

```screen
# Does __@ti1 the hotel__ have to charge the card?
[left 46]
image twin-claim-tickets 1:1 w=560
[right]
big @c0! Think about a coat check
list plain
- @c1 You hand over __@c1b your coat__
- @c2 You get __@c2b* a ticket with a number__
--- @k1
# The hotel keeps __@ti2* a token__
svg h=470
<picture name="beach-hotel" x="245" y="230" width="230" height="230" />
<text x="245" y="300" text-anchor="middle" font-weight="500">The hotel</text>
<text data-at="k2" data-fx="fade" x="245" y="360" text-anchor="middle" hl="k2b" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">8826 4410 7395 1127</text>
<text class="ax sm" data-at="k2" data-fx="fade" x="245" y="412" text-anchor="middle" hl="k5">A token, made at random</text>
<road y="120" from="420" to="1160" around="790" data-at="k3" />
<g data-at="k3" data-fx="fade"><picture name="ticket" x="790" y="190" width="130" height="130" /></g>
<text data-at="k3" data-fx="fade" x="790" y="250" text-anchor="middle" hl="k3b">The token, and $9</text>
<g data-at="v1" data-fx="fade"><picture name="safe" x="1330" y="230" width="220" height="220" /></g>
<text data-at="v1" data-fx="fade" x="1330" y="300" text-anchor="middle" font-weight="500">The payment company</text>
<text data-at="v1" data-fx="fade" x="1330" y="360" text-anchor="middle" hl="v1b" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">4000 1234 5678 9010</text>
<text class="ax sm" data-at="v1" data-fx="fade" x="1330" y="412" text-anchor="middle">The number, in its vault</text>
<text data-at="k4" data-fx="fade" x="790" y="412" text-anchor="middle" hl="k4b*">Only the vault can match them</text>
```

Now the peanuts. This one's harder, because somebody does have to charge the real card. But does it have to be [ti1] the hotel? [c0] Think about a coat check. [c1] You hand over [c1b] your coat, [c2] and you get [c2b] a ticket with a number on it. [k1] The hotel does the same with your card. It keeps [ti2] a token. [k2] It's [k2b] a random number, [k5] so it isn't your card number in code, and there's nothing to work out. [v1] The real one's [v1b] in a vault at the payment company. [k3] When you eat the peanuts, the hotel sends the token, [k3b] with $9. The payment company finds your card, and charges it. [k4] So who can turn it back? [k4b] Only the vault. Somebody who steals the ticket still doesn't have your coat.

## Lock it (lock)

```screen
# The nightly copy has to __@ti1 come back whole__
[left 42]
image servers 1:1 w=480
[right]
list plain
- @w1 After a fire, the hotel needs // __@w1b everything back__
- @w2 So it __@w2b=yellow can't use X's__
- @w3 And it __@w3b=yellow can't use a hash__
--- @e0
# So it uses __@e4* encryption__
svg h=430
<g data-at="e1" data-fx="fade"><picture name="locked-files" x="245" y="220" width="220" height="220" /></g>
<text data-at="e1" data-fx="fade" x="245" y="290" text-anchor="middle" font-weight="500">The nightly copy</text>
<text data-at="e1" data-fx="fade" x="245" y="350" text-anchor="middle" hl="e1b" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">x7Kd02QmVw9sLzE4</text>
<road y="120" from="420" to="1160" around="790" data-at="e2" />
<g data-at="e2" data-fx="fade"><picture name="green-key" x="790" y="200" width="150" height="150" /></g>
<text data-at="e2" data-fx="fade" x="790" y="290" text-anchor="middle" font-weight="500">The key</text>
<g data-at="e3" data-fx="fade"><picture name="card" x="1330" y="220" width="210" height="210" /></g>
<text data-at="e3" data-fx="fade" x="1330" y="290" text-anchor="middle" font-weight="500">The number again</text>
<text data-at="e3" data-fx="fade" x="1330" y="350" text-anchor="middle" hl="e3b" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0;font-size:40px">4000 1234 5678 9010</text>
<text data-at="e5" data-fx="fade" x="790" y="420" text-anchor="middle" hl="e5b=yellow*">True for anybody who has the key</text>
```

And the last one is the nightly copy. [w1] If there's a fire, the hotel needs [w1b] everything back, [ti1] just as it was. [w2] So it [w2b] can't use X's, [w3] and it [w3b] can't use a hash. [e0] [e1] It [e4] encrypts the copy. The number's still in there, [e1b] but it's locked. [e2] With the key, [e3] you get [e3b] it back. [e5] And that's true for [e5b] anybody who has the key.

## Then somebody takes all five (theft)

```screen
# One night, a thief __@ti1=yellow copies all five__
[left 42]
image hired-burglar 1:1 w=480
[right]
list numbers
- @t1 The clerk's receipts
- @t2 The test system
- @t3 The unpaid list
- @t4 The snack tray's tokens
- @t5 The nightly copy
text @t6 The key was __@t6b=yellow in the same folder__
--- @done
# Ask __@ti2 who can turn it back__
table What the thief took | How it's written | Who can turn it back
- @a1 Receipts | @a1b! __@a1d Masked__ | @a1c! Nobody
- @a2 Test system | @a2b! __@a2d Scrambled__ | @a2c! Nobody
- @a3 Unpaid list | @a3b! __@a3d Hashed__ | @a3c! Nobody, but __@a3e=yellow it can be guessed__
- @a4 Tokens | @a4b! __@a4d Tokenized__ | @a4c! Only the vault
- @a5 Nightly copy | @a5b! __@a5d Encrypted__ | @a6! __@a6b=yellow* Whoever has the key__
text @fl It wasn't __@fl2 the lock__ that failed
```

So let's test it. One night, somebody gets into the hotel's computers, and [ti1] copies five things. [t1] The receipts, [t2] the test system, [t3] the list, [t4] the tokens, [t5] and the nightly copy. [t6] And whoever set up that copy left the key [t6b] in the same folder. Which of the five gives the thief a card number? [pause 1.5] [done] [a1] [ti2] The receipts are [a1b] [a1d] masked, [a1c] and nobody can turn those back. [a2] The test numbers are [a2b] [a2d] scrambled. [a2c] Nobody. [a3] The list is [a3b] [a3d] hashed. [a3c] Nobody can work backward from that, but [a3e] a thief can guess, and compare. It's slow, if there's a salt. [a4] The tokens can be turned back, [a4b] [a4d] [a4c] but only by the vault, and the vault isn't at the hotel. [a5] And the nightly copy's [a5b] [a5d] encrypted. That sounds like the strongest one on the list. [a6] But [a6b] the key was right beside it. So that's how the thief gets every number at once, [fl] and it wasn't [fl2] the lock that failed.

## Is it still a card number? (scope)

```screen
# The card rules are called __@ti1* PCI DSS__
buckets h=230
- @s1 ![ticket] The hotel has only tokens
  - @s1b It __@s1c can't trade them__ for card numbers
  - @s1d So it holds __@s1e no card data__
  - @s1f Walled off, it can __@s1g* fall outside__ the rules
- @s2 ![locked-files] It has locked numbers, and the key
  - @s2b It __@s2c=yellow can unlock them__
  - @s2d So it is __@s2e still card data__
  - @s2f The rules __@s2g=yellow* still apply__
```

This matters for the rules, too. If you take cards, you follow [ti1] PCI DSS, and it covers every system that has card data. [s1] A system that has only tokens, [s1b] and [s1c] can't trade them in for card numbers, [s1d] [s1e] doesn't have any. [s1f] Wall it off from the ones that do, and it can [s1g] fall outside the rules. [s2] But an encrypted number [s2d] is [s2e] still a card number [s2b] to anybody who [s2c] can decrypt it. [s2f] So locking it up is a good idea, and [s2g] it doesn't get the hotel out of anything.

## What about your name? (names)

```screen
# The hotel also wants to study __@ti1 how people book__
table | The guest list says | Can they find you again?
- @n1 Today | __@n1b Maya Reed__, 3 nights | @n1c Yes
- @n2 With a code | @n2b! __@n2c Guest 4471__, 3 nights | @n2d! Yes, with __@n2e=yellow the list of codes__
- @n3 With no way back | @n3b! __@n3c A guest__, 3 nights | @n3d! __@n3e* No, never__
--- @nm
# The exam has __@ti2 a word for each__
buckets h=230
- @p1 ![id-badge] __@p1b* Pseudonymized__ ;; A code stands in for the name
  - @p2 Somebody can __@p2b link it back__
  - @p3 Under the GDPR, it is // __@p3b=yellow still personal data__
- @p4 ![wiped-footprints] __@p4b* Anonymized__ ;; Nobody can link it back
  - @p5 It is __@p5b not personal data__ anymore
```

The same question works for a name. The hotel wants to study [ti1] how people book, [n1] and its list says [n1b] Maya Reed, 3 nights. [n1c] [n2] So it changes her name to a code, [n2b] [n2c] Guest 4471. [n2d] But if it keeps [n2e] a list that says who 4471 is, somebody can still find her. [n3] Or it takes out everything that points to her, [n3b] so the row just says [n3c] a guest, 3 nights. [n3d] Now [n3e] nobody can find her, ever. [nm] The exam has [ti2] a word for each. [p1] With the code, the data's [p1b] pseudonymized. [p2] Somebody can [p2b] link it back, [p3] so Europe's privacy law, the GDPR, says it's [p3b] still personal data. [p4] If nobody can link it back, it's [p4b] anonymized, [p5] and it's [p5b] not personal data anymore.

## When do you decide? (build)

```screen
# Decide it __@ti1 before you build it__
svg h=470
<trail y="250" stops="g1 160, g2 570, g3 980, g4 1380" />
<picture name="budget-blueprint-desk" x="160" y="215" width="200" height="200" />
<text data-at="g1" data-fx="fade" x="160" y="330" text-anchor="middle" font-weight="500">Design</text>
<text class="ax sm" data-at="g1b" data-fx="fade" x="160" y="382" text-anchor="middle">How secret is it?</text>
<text class="ax sm" data-at="g1c" data-fx="fade" x="160" y="428" text-anchor="middle" hl="g1d">How do we protect it?</text>
<picture name="code-screen" x="570" y="215" width="200" height="200" />
<text data-at="g2" data-fx="fade" x="570" y="330" text-anchor="middle" font-weight="500">Development</text>
<text class="ax sm" data-at="g2b" data-fx="fade" x="570" y="382" text-anchor="middle">Build it in:</text>
<text class="ax sm" data-at="g2c" data-fx="fade" x="570" y="428" text-anchor="middle" hl="g2d">masks, tokens, locks</text>
<picture name="product-test" x="980" y="215" width="200" height="200" />
<text data-at="g3" data-fx="fade" x="980" y="330" text-anchor="middle" font-weight="500">Testing</text>
<text class="ax sm" data-at="g3b" data-fx="fade" x="980" y="382" text-anchor="middle">No real numbers,</text>
<text class="ax sm" data-at="g3c" data-fx="fade" x="980" y="428" text-anchor="middle" hl="g3d">only stand-ins</text>
<picture name="openday" x="1380" y="215" width="200" height="200" />
<text data-at="g4" data-fx="fade" x="1380" y="330" text-anchor="middle" font-weight="500">Implementation</text>
<text class="ax sm" data-at="g4b" data-fx="fade" x="1380" y="382" text-anchor="middle">Turn the masks on,</text>
<text class="ax sm" data-at="g4c" data-fx="fade" x="1380" y="428" text-anchor="middle" hl="g4d">and set who sees what</text>
```

So when does the hotel decide all this? [ti1] Before it builds the new website, and then at every step. [g1] In the design, [g1b] it asks how secret each piece of data is, [g1c] and [g1d] how to protect it. [g2] In development, [g2b] the programmers build that in: [g2c] [g2d] the masks, the tokens, and the locks. [g3] In testing, [g3b] nobody uses real numbers. [g3c] They use [g3d] stand-ins that are scrambled, or made up. [g4] And when the site goes live, which the exam calls implementation, [g4b] the masks go on, [g4c] and the hotel sets [g4d] who can see what.

## What you would check (check)

```screen
# The auditor looks for __@ti1 the way back__
[left 42]
image magnifier 1:1 w=480
[right]
list plain
- @q1 On the screen ;; Who can __@q1b see the whole number__?
- @q2 At the vault ;; Who can __@q2b trade a token__ for a number?
- @q3 In the copy ;; Is __@q3b the key kept apart__?
- @q4 In the test system ;; Are there __@q4b=yellow any real numbers__?
```

And what would an auditor check? [ti1] The way back, every time. [q1] On the clerk's screen, who has the right to [q1b] see the whole number? [q2] At the vault, who's allowed to [q2b] trade a token for a number? [q3] With the nightly copy, [q3b] is the key kept somewhere else? [q4] And in the test system, are there [q4b] any real numbers at all?

## One question (recap)

```screen
# __@r0 Who needs it back?__
recap
- @r1 :eye-off: Nobody | @r1b Mask it, scramble it, or hash it: __@r1c* no way back__
- @r3 :key-round: Somebody | @r3b Then ask __@r3c* who holds the way back__
- @r4 :ticket: A token | @r4b __@r4c* The vault__ holds it
- @r5 :lock: Encryption | @r5b __@r5c* The key__ opens it
- @r6 :user-x: A name | @r6b Coded is still personal. __@r6c* Anonymized__ is not
```

So [r0] start with one question. Does anybody need the number back? [r1] If nobody does, [r1b] mask it, or scramble it, or hash it, and then [r1c] there's no key or vault for a thief to find. [r3] If somebody does, [r3b] then there's a way back, and your next question is [r3c] who holds it. [r4] For a token, [r4b] it's [r4c] the vault. [r5] For encryption, [r5b] it's [r5c] the key. That's the thing to check, because that's what the thief needs. [pause 0.8] [r6] And a name with a code [r6b] is still personal data, until [r6c] nobody can link it back.

## Where to go next (outro)

[links] So the next time a hotel charges you for peanuts, that's probably a ticket, and not your number. [next] In the next video, somebody's leaving for a new job, and they'd like to take the customer list with them. There are five ways out of the office. We'll see which ones a data loss tool can watch.
