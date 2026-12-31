---
number: 10.1
title: Two keys: // seal it or sign it
subtitle: Which key locks it, and which key opens it
bear: aud
question: MCQ-ISC-00537
---

## A bid for a boat (hook)

```screen
# The bid has to go by email
[left 52]
image @img two-key-encryption 1:1 w=430
[right]
note @r1 A rival could read it ;; And bid $100 more
note @r2 A rival could fake it ;; And bid in her name
```

Moss is selling an old ferry, by sealed bid. Everybody sends one bid, and the highest one wins. [img] Wren wants that boat, and she'll pay $84,000 for it. On paper, she'd know what to do. She'd sign the bid, so that Moss knows it's hers. And she'd seal the envelope, so that nobody reads it on the way. But this one has to go by email. [r1] So a rival could read it, and bid $100 more. [r2] Or a rival could send a bid in her name. How do you seal an email? And how do you sign one? [title] It takes two keys, and the exam likes to ask which one. In this video, you'll see both, and a way to keep them apart.

## One key (one)

```screen
# With one key, the key has to travel, too
svg h=400
<g data-at="start" data-fx="fade"><icon name="user-round" x="165" y="120" size="84" /><text x="165" y="252" text-anchor="middle" font-weight="500">Wren</text></g>
<g data-at="start" data-fx="fade"><icon name="ship" x="1515" y="120" size="84" /><text x="1515" y="252" text-anchor="middle" font-weight="500">Moss</text></g>
<road y="82" from="330" to="1350" around="840" data-at="lock" />
<g data-at="lock" data-fx="fade"><icon name="lock" x="840" y="40" size="84" /><text x="840" y="172" text-anchor="middle">The bid, locked</text></g>
<road y="302" from="330" to="1350" around="840" data-at="key" />
<g data-at="key" data-fx="fade"><icon name="key-round" x="840" y="262" size="80" /><text x="840" y="390" text-anchor="middle">The key that opens it</text></g>
note @sym Symmetric encryption ;; One shared key locks it and opens it
```

Start with the simple way. [lock] Wren locks the bid with a secret key, and Moss opens it with the same key. The locking is called encryption. It turns words you can read into nonsense, and you need the key to turn them back. [sym] With one key that they both share, it's called symmetric encryption. It's fast, so it's what you'd use for a whole database. The standard today is {AES|A E S}. But there's a problem. Moss doesn't have the key yet. [key] So Wren has to send that to him, too. How? By email? If the rival's reading her email, the rival gets the key as well, and then the lock's worth nothing. She'd have to get one thing to him safely, before she could send anything safely.

## Two keys (pair)

```screen
# What one key locks, only its partner opens
svg h=330
<g data-at="pub" data-fx="fade"><text x="0" y="34" font-weight="500">Moss</text></g><g data-at="pub" data-fx="fade"><icon name="key-round" x="42" y="84" size="76" /><text x="124" y="114">Public key</text><text x="124" y="160" class="ax">On his website, for anybody</text></g><g data-at="priv" data-fx="fade"><icon name="key-square" x="42" y="234" size="76" /><text x="124" y="264">Private key</text><text x="124" y="310" class="ax">Never leaves him</text></g>
<g data-at="wpub" data-fx="fade"><text x="880" y="34" font-weight="500">Wren</text></g><g data-at="wpub" data-fx="fade"><icon name="key-round" x="922" y="84" size="76" /><text x="1004" y="114">Public key</text><text x="1004" y="160" class="ax">Anybody can have hers, too</text></g><g data-at="wpriv" data-fx="fade"><icon name="key-square" x="922" y="234" size="76" /><text x="1004" y="264">Private key</text><text x="1004" y="310" class="ax">Never leaves her</text></g>
note @asy Asymmetric encryption ;; @ask What do you want to happen at the other end?
```

So here's the clever part. Everybody gets two keys, and they only work as a pair. What one of them locks, only the other one opens. Even the key that locked it can't open it again. [asy] That's asymmetric encryption. [pub] One of them is the public key. Moss puts his on his website. Anybody can have it, even the rival, and that's fine. [priv] The other one is his private key, and it never leaves him. He doesn't lend it, and he doesn't email it. [wpub] Wren has a pair of her own, [wpriv] so that makes four keys. Which one should she use? [ask] Don't start with the keys. Start at the other end, and ask what you want to happen there.

## The seal (seal)

```screen
# To seal it, use the key of whoever gets it
svg h=420
<g data-at="start" data-fx="fade"><icon name="user-round" x="165" y="0" size="84" /><text x="165" y="132" text-anchor="middle" font-weight="500">Wren</text></g>
<g data-at="start" data-fx="fade"><icon name="ship" x="1515" y="0" size="84" /><text x="1515" y="132" text-anchor="middle" font-weight="500">Moss</text></g>
<road y="42" from="330" to="1350" around="840" data-at="road" />
<g data-at="road" data-fx="fade"><icon name="lock" x="840" y="0" size="84" /></g>
<g data-at="lock" data-fx="fade"><icon name="key-round" x="165" y="220" size="76" class="green" /><text x="165" y="350" text-anchor="middle">Locked with</text><text x="165" y="396" text-anchor="middle" style="fill:var(--green-text)">Moss's public key</text></g>
<g data-at="open" data-fx="fade"><icon name="key-square" x="1515" y="220" size="76" /><text x="1515" y="350" text-anchor="middle">Opened with</text><text x="1515" y="396" text-anchor="middle">Moss's private key</text></g>
<g data-at="riv" data-fx="fade"><text x="840" y="172" text-anchor="middle" class="ax">What the rival sees</text><text x="840" y="262" text-anchor="middle" style="font-family:'JetBrains Mono',monospace">8Qz4 vL1x Tn7e 0pWk</text></g>
```

First, the seal. Wren wants Moss to be able to read the bid, and nobody else. So what does Moss have that nobody else has? [open] His private key. That's what should open it. And if his private key opens it, [lock] then his public key has to lock it. That one's on his website, so Wren can get it. [road] Now she sends the bid. [riv] If the rival gets a copy, this is all there is to see. The rival has Moss's public key, too, but it can't open what it locked. Then Moss gets it, he uses his private key, and he reads, $84,000.

## The signature (sign)

```screen
# To sign it, use your own private key
svg h=420
<g data-at="start" data-fx="fade"><icon name="user-round" x="165" y="0" size="84" /><text x="165" y="132" text-anchor="middle" font-weight="500">Wren</text></g>
<g data-at="start" data-fx="fade"><icon name="ship" x="1515" y="0" size="84" /><text x="1515" y="132" text-anchor="middle" font-weight="500">Moss</text></g>
<road y="42" from="330" to="1350" around="840" data-at="open" />
<g data-at="lock" data-fx="fade"><icon name="signature" x="840" y="0" size="84" /></g>
<g data-at="lock" data-fx="fade"><icon name="key-square" x="165" y="220" size="76" class="green" /><text x="165" y="350" text-anchor="middle">Locked with</text><text x="165" y="396" text-anchor="middle" style="fill:var(--green-text)">Wren's private key</text></g>
<g data-at="open" data-fx="fade"><icon name="key-round" x="1515" y="220" size="76" /><text x="1515" y="350" text-anchor="middle">Opened with</text><text x="1515" y="396" text-anchor="middle">Wren's public key</text></g>
<g data-at="riv" data-fx="fade"><text x="840" y="172" text-anchor="middle" class="ax">What the rival sees</text></g>
<g data-at="riv2" data-fx="fade" data-hide="1"><text x="840" y="262" text-anchor="middle">Wren bids $84,000</text></g>
```

Now the signature. This time, Moss wants to be sure that the bid came from Wren. So which key could nobody but Wren have used? [lock] Her own private key. She locks the bid with that one, [open] and Moss opens it with her public key. If it opens, it was locked with her private key, and nobody else has that. It's called a digital signature. It also tells Moss that nobody changed the number on the way. [riv] But what does the rival see now? [pause 1.5] [riv2] Everything. Anybody can have Wren's public key, so anybody can open this. A signature proves who sent it, but it doesn't hide anything. So Wren does both. She signs the bid with her own private key, and she seals it with Moss's public key.

## Moss writes back (try)

```screen
# Now Moss has two things to send
[left 60]
list numbers
- @t1 Who won the ferry ;; Anybody can read it, and nobody can fake it
- @t2 His bank account number ;; Only Wren can read it
[right]
countdown Pick a key for each
image sql-table-join 1:1 w=280
--- @done
# Start with who should be able to open it
table What Moss sends | <He locks it with | <It opens with
- @a1 Who won the ferry | <@a2 His private key | <@a3 His public key
- @b1 His bank account number | <@b2 Wren's public key | <@b3 Wren's private key
```

Your turn. Wren's bid wins, and now Moss has two things to send. [t1] He wants to post the result on his website, so that anybody can read it, and nobody can fake it. [t2] And he wants to send Wren his bank account number, so that only she can read it. Which key does he use for each one? [stop] Stop the video here, and pick two keys. [pause 8] [done] [a1] The result is for everybody. [a3] So it should open with a key that everybody can get, his public key. [a2] That means he locks it with his private key. It's a signature. [b1] The account number is only for Wren. [b3] So it should open with her private key, [b2] and he locks it with her public key. Notice that it isn't his own key this time. The seal always uses the key of the person who gets it.

## Why keep the one key? (fast)

```screen
# A pair is safer to share, and slower to use
table  | One shared key | A pair of keys
- @f1 Speed | @f1a Fast | @f1b Slower
- @f2 Good for | @f2a A lot of data | @f2b Keys and signatures
- @f3 The hard part | @f3a Getting the key there | @f3b Knowing whose key it is
--- @mix
# So real systems use both
svg h=290
<trail y="124" stops="m 280, s 840, u 1400" />
<g data-at="m" data-fx="fade"><icon name="key-round" x="280" y="36" size="52" /><text x="280" y="192" text-anchor="middle" class="sm">Make a new key</text><text x="280" y="234" text-anchor="middle" class="ax sm">One, to share</text></g>
<g data-at="s" data-fx="fade"><icon name="mail" x="840" y="36" size="52" /><text x="840" y="192" text-anchor="middle" class="sm">Seal the key, and send it</text><text x="840" y="234" text-anchor="middle" class="ax sm">With Moss's public key</text></g>
<g data-at="u" data-fx="fade"><icon name="files" x="1400" y="36" size="52" /><text x="1400" y="192" text-anchor="middle" class="sm">Use it for everything else</text><text x="1400" y="234" text-anchor="middle" class="ax sm">It's fast</text></g>
text @tls Every page that starts with https uses both
```

If two keys are so clever, why does anybody still use one? [f1] Because of the speed. [f1a] One shared key is fast, [f1b] and a pair of keys is a lot more work for the computer. [f2] [f2a] So a shared key is for a lot of data, [f2b] and a pair is for small things, like a signature, [f3] or another key. Remember the problem with one key? [f3a] You had to get it to the other person. [f3b] A pair doesn't have that problem, but it's got another one, and we'll come to it. [mix] So real systems use both. [m] The computer makes a new shared key. [s] It seals that key with the other side's public key, and sends it. That's a tiny message, so the slow way is fine. [u] And from then on, they use the shared key, because it's fast. [tls] When a web address starts with https, your browser and the website have agreed on a key like this. The rule that they follow is called TLS.

## What you would check (check)

```screen
# The lock is only as good as the key
[left 68]
table Ask this | <Because
- @k1 Whose public key is it? | <@c1 A certificate ties a key to a name
- @k2 Who can use the private key? | <@c2 A signature should point to one owner
- @k3 Where is the key kept? | <@c3 Beside the data, it goes with the data
[right]
image tracker 1:1 w=350
```

Now suppose you're the one who's checking all this. They'll tell you that everything's encrypted. What do you ask? [k1] First, whose public key is it? If the rival puts up a key and says that it's Moss's, Wren will seal her bid for the rival. [c1] That's why there are certificates. A certificate authority checks who somebody is, and then it signs a certificate that ties the key to the name. [k2] Next, who can use the private key? [c2] If three people in the office share it, a signature can't tell you which of them signed. [k3] And where's the key kept? [c3] If it's stored beside the data, then whoever steals the data gets the key, too.

## Two questions (recap)

```screen
# Start at the other end
[left 66]
recap
- @r1 Seal: only one person can read it | Lock with that person's public key
- @r2 Sign: everybody knows who sent it | Lock with your own private key
- @r3 One shared key | Fast, for a lot of data
- @r4 A pair of keys | Slower, for keys and signatures
[right]
image data-center 1:1 w=360
```

So here's how to keep them apart. [r1] If only one person should be able to read it, that person's private key has to open it, so you lock it with their public key. [r2] If everybody should know that it came from you, you lock it with your own private key. [r3] One shared key is fast, but you've got to get it there. [r4] And a pair of keys is slower, so it's for sending keys, and for signing.

## One from the book (question)

Here's one from the chapter. This time, it's Bear, with a price list for Polar. There are four keys again. Before you look at them, ask who should be able to open it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only Polar should be able to open it
[left 42]
note @w1 Who should read it? ;; Only Polar
note @w2 What opens it? ;; @w2b Polar's private key
note @w3 What locks it? ;; @w3b ==Polar's public key==
image three-folders 1:1 w=260
[right]
answers
- @x1 Bear's private key ;; That signs it, and anybody could read it
- @x2 Bear's public key ;; Then only Bear could open it
- @x3 Polar's private key ;; Bear should never have this one
- @ok Polar's public key
```

[w1] Bear wants only Polar to read it. [w2] What does only Polar have? [w2b] Its own private key. That has to open it. [w3] So the key that locks it is its partner, [w3b] [ok] Polar's public key, and Bear already has that. [x1] Bear's private key is the signature. It would prove that the list came from Bear, but anybody with Bear's public key could read the prices. [x2] With Bear's public key, only Bear could open it, so Polar would get a file it can't read. [x3] And Polar's private key would never leave Polar, so Bear doesn't have it.

## Where to go next (outro)

So when you see four keys, don't look at the keys. Look at who should be able to open it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, a hotel writes the same card number five different ways, and we'll see which of them can be turned back into the number, and by whom. [date] See you there.
