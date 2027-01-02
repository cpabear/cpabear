---
number: 10.1
title: Two keys: // seal it or sign it
subtitle: Which key locks it, and which key opens it
bear: aud
spoken: shine
---

## A bid for a boat (hook)

```screen
# __@ti1* Encryption__ is how a computer locks a message
cards h=270
- @j1 ![padlock] __@j1b* Seal it__ ;; Nobody else can read it
- @j2 ![approval-seal] __@j2b* Sign it__ ;; Everybody knows who sent it
--- @mo
# Here is __@ti2 a bid that needs both__
[left 46]
image ferry 1:1 w=560
[right]
big Moss is selling a ferry
list plain
- @mo2 Everybody sends __@mo2b one sealed bid__
- @mo3 __@mo3b The highest__ one wins
- @wr Wren will pay ((@wr2 $84,000))
--- @pa
# On paper, she would __@pa1 know what to do__
cards h=250
- @pa2 ![letter] She signs the bid ;; Moss knows __@pa2b it's hers__
- @pa3 ![envelope] She seals the envelope ;; __@pa3b Nobody reads it__
--- @em
# But this one __@em1=yellow goes by email__
[left 38]
image laptop-thief 1:1 w=440
[right]
big A rival could
list plain
- @r1 __@r1b Read it__, and bid $100 more
- @r2 __@r2b Fake one__, in her name
```

[ti1] Encryption is how a computer locks a message. It can do two jobs. [j1] It can [j1b] seal a message, so that nobody else can read it. [j2] And it can [j2b] sign one, so that everybody knows who sent it. [mo] Here's [ti2] a bid that needs both. Moss is selling an old ferry. [mo2] Everybody sends him [mo2b] one sealed bid, [mo3] and [mo3b] the highest one wins. [wr] Wren wants that boat, and she'll pay [wr2] $84,000 for it. [pa] On paper, she'd [pa1] know what to do. [pa2] She'd sign the bid, so that Moss knows [pa2b] it's hers. [pa3] And she'd seal the envelope, so that [pa3b] nobody reads it on the way. [em] But this one has to [em1] go by email. [r1] So a rival could [r1b] read it, and bid $100 more. [r2] Or a rival could [r2b] send a bid in her name. So how do you seal an email? And how do you sign one? [title] It takes two keys, and the exam likes to ask which one. In this video, we'll see [one] why one key isn't enough, [pair] how two keys work, [seal] how you seal a message, [sign] how you sign one, [hash] and how you can tell if it was changed. [try] Then Moss writes back, [fast] and we'll see what real systems do, [check] what you'd check, [keys] and how to look after a key.

## One key (one)

```screen
# With __@ti1 one key__, both sides need the same one
svg h=420
<picture name="laptop" x="170" y="230" width="230" height="230" />
<picture name="boat" x="1400" y="230" width="250" height="250" />
<text x="170" y="282" text-anchor="middle" font-weight="500">Wren</text>
<text x="1400" y="282" text-anchor="middle" font-weight="500">Moss</text>
<road y="140" from="330" to="1230" around="785" data-at="lock" />
<g data-at="lock" data-fx="fade"><icon name="mail" x="785" y="102" size="76" /></g>
<text data-at="lock" data-fx="fade" x="785" y="232" text-anchor="middle">The bid, locked</text>
<g data-at="lock" data-fx="fade"><icon name="key-round" x="170" y="314" size="64" /></g>
<text class="sm" data-at="lock" data-fx="fade" x="170" y="412" text-anchor="middle">One secret key</text>
<g data-at="lock2" data-fx="fade"><icon name="key-round" x="1400" y="314" size="64" /></g>
<text class="sm" data-at="lock2" data-fx="fade" x="1400" y="412" text-anchor="middle" hl="lock3*">The same key</text>
--- @enc
# __@enc0* Encryption__ turns words into nonsense
table |
- @enc1 Before | Wren bids $84,000
- @enc2 After | 8Qz4 vL1x Tn7e 0pWk
text @enc3 You need __@enc4 the key__ to turn it back
--- @sym
# One shared key: __@sym1* symmetric encryption__
[left 38]
image keys 1:1 w=440
[right]
list plain
- Both sides __@sym2 share one key__
- @fst It is __@fst1* fast__ ;; Good for a whole database
- @aes __@aes1* AES__ is the standard today ;; Advanced Encryption Standard
--- @prob
# But now __@prob1=yellow the key has to travel__, too
svg h=530
<picture name="laptop" x="170" y="230" width="230" height="230" />
<picture name="boat" x="1400" y="230" width="250" height="250" />
<text x="170" y="282" text-anchor="middle" font-weight="500">Wren</text>
<text x="1400" y="282" text-anchor="middle" font-weight="500">Moss</text>
<road y="140" from="330" to="1230" around="785" data-at="key" />
<g data-at="key" data-fx="fade"><icon name="key-round" x="785" y="100" size="80" /></g>
<text data-at="key" data-fx="fade" x="785" y="232" text-anchor="middle" hl="key2">The key itself</text>
<g data-at="riv" data-fx="fade"><picture name="laptop-thief" x="785" y="410" width="170" height="170" /></g>
<text data-at="riv" data-fx="fade" x="900" y="330">The rival reads her email</text>
<text data-at="riv2" data-fx="fade" x="900" y="378" hl="riv3=yellow*">and gets the key, too</text>
<text data-at="saf" data-fx="fade" x="785" y="500" text-anchor="middle" hl="saf2">One thing would have to get there safely first</text>
--- @wds
# __@wds1 Two words__ that the exam uses
[left 38]
image locked-files 1:1 w=440
[right]
list plain
- @pl __@pl1* Plaintext__ ;; The bid that you can read
- @ci __@ci1* Ciphertext__ ;; The same bid, after the lock
```

Start with [ti1] the simple way. [lock] Wren locks the bid with a secret key, [lock2] and Moss opens it with [lock3] the same key. [enc] The locking is called [enc0] encryption. It turns [enc1] words you can read [enc2] into nonsense, [enc3] and you need [enc4] the key to turn them back. [sym] With [sym2] one key that they both share, it's called [sym1] symmetric encryption. [fst] It's [fst1] fast, so it's what you'd use for a whole database. [aes] The standard today is [aes1] {AES|A E S}. [prob] But there's a problem. [prob1] Moss doesn't have the key yet. [key] So Wren has to send [key2] that to him, too. How? By email? [riv] If the rival's reading her email, [riv2] the rival gets [riv3] the key as well, and then the lock's worth nothing. [saf] She'd have to [saf2] get one thing to him safely, before she could send anything safely. [pause 0.8] [wds] The exam has [wds1] two words for this. [pl] The bid that you can read is the [pl1] plaintext. [ci] After the lock, it's the [ci1] ciphertext.

## Two keys (pair)

```screen
# What one key locks, __@ti1 only its partner opens__
[left 46]
image two-key-encryption 1:1 w=560
[right]
list plain
- @two Everybody gets __@two2 two keys__
- @prs They work only __@prs2 as a pair__
- @self The key that locked it // __@self2=yellow can't open it again__
- @asy That is // __@asy2* asymmetric encryption__
--- @pub
# One key for everybody, and __@ti2 one that never leaves you__
svg h=540
<picture name="boat" x="110" y="190" width="190" height="190" />
<text x="240" y="110" font-weight="500">Moss</text>
<g data-at="pub" data-fx="fade"><icon name="key-round" x="38" y="270" size="72" /></g>
<text data-at="pub" data-fx="fade" x="110" y="296" hl="pub2*">Public key</text>
<text class="ax" data-at="pub" data-fx="fade" x="110" y="344">On his website</text>
<g data-at="priv" data-fx="fade"><icon name="key-square" x="38" y="420" size="72" class="green" /></g>
<text data-at="priv" data-fx="fade" x="110" y="446" hl="priv2*">Private key</text>
<text class="ax" data-at="priv" data-fx="fade" x="110" y="494" hl="nev">Never leaves him</text>
<picture name="laptop" x="930" y="190" width="175" height="175" />
<text x="1050" y="110" font-weight="500">Wren</text>
<g data-at="wpub" data-fx="fade"><icon name="key-round" x="858" y="270" size="72" /></g>
<text data-at="wpub" data-fx="fade" x="930" y="296" hl="wpub2">Public key</text>
<text class="ax" data-at="wpub" data-fx="fade" x="930" y="344">For anybody</text>
<g data-at="wpriv" data-fx="fade"><icon name="key-square" x="858" y="420" size="72" class="green" /></g>
<text data-at="wpriv" data-fx="fade" x="930" y="446" hl="wpriv2">Private key</text>
<text class="ax" data-at="wpriv" data-fx="fade" x="930" y="494">Never leaves her</text>
--- @ask
# Which key? __@ti3* Start at the other end__
[left 38]
image mailbox 1:1 w=440
[right]
list plain
- @ask2 Not with the keys
- @fin What do you __@end2 want to happen there__?
```

So here's the clever part. [two] Everybody gets [two2] two keys, and [prs] they only work [prs2] as a pair. What one of them locks, [ti1] only the other one opens. [self] Even the key that locked it [self2] can't open it again. [asy] That's [asy2] asymmetric encryption. [pub] One of them is [pub2] the public key. Moss puts his on his website. Anybody can have it, even the rival, and that's fine. [priv] The other one is [priv2] his private key, and [ti2] it [nev] never leaves him. He doesn't lend it, and he doesn't email it. [wpub] Wren has [wpub2] a pair of her own, [wpriv] so that makes [wpriv2] four keys. [ask] Which one should she use? [ask2] Don't start with the keys. [fin] [ti3] Start at the other end, and ask [end2] what you want to happen there.

## The seal (seal)

```screen
# The seal: __@ti1 only Moss may read it__
cards h=270
- @w1 ![boat] Moss ;; __@w1b Can read__ the bid
- @w2 ![laptop-thief] The rival ;; __@w2b=yellow Cannot__
- @w3 ![green-key] What does only Moss have? ;; __@w3b* His private key__
--- @open
# To seal it, use __@ti2* the key of whoever gets it__
svg h=520
<picture name="laptop" x="170" y="230" width="230" height="230" />
<picture name="boat" x="1400" y="230" width="250" height="250" />
<text x="170" y="282" text-anchor="middle" font-weight="500">Wren</text>
<text x="1400" y="282" text-anchor="middle" font-weight="500">Moss</text>
<g data-at="open" data-fx="fade"><icon name="key-square" x="1400" y="314" size="72" class="green" /></g>
<text class="ax" data-at="open" data-fx="fade" x="1400" y="440" text-anchor="middle">Opened with</text>
<text data-at="open" data-fx="fade" x="1400" y="490" text-anchor="middle" hl="open2*">Moss's private key</text>
<g data-at="lock" data-fx="fade"><icon name="key-round" x="170" y="314" size="72" /></g>
<text class="ax" data-at="lock" data-fx="fade" x="170" y="440" text-anchor="middle">Locked with</text>
<text data-at="lock" data-fx="fade" x="170" y="490" text-anchor="middle" hl="lock2*">Moss's public key</text>
<road y="140" from="330" to="1230" around="785" data-at="road" />
<g data-at="road" data-fx="fade"><icon name="lock" x="785" y="102" size="76" /></g>
--- @riv
# If __@ti3 the rival gets a copy__, it's no use
svg h=470
<picture name="laptop" x="170" y="230" width="230" height="230" />
<picture name="boat" x="1400" y="230" width="250" height="250" />
<text x="170" y="282" text-anchor="middle" font-weight="500">Wren</text>
<text x="1400" y="282" text-anchor="middle" font-weight="500">Moss</text>
<road y="140" from="330" to="1230" around="785" data-at="start" />
<icon name="lock" x="785" y="102" size="76" />
<text class="ax" data-at="riv" data-fx="fade" x="785" y="250" text-anchor="middle">What the rival sees</text>
<text data-at="riv" data-fx="fade" x="785" y="310" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;letter-spacing:0">8Qz4 vL1x Tn7e 0pWk</text>
<text data-at="riv2" data-fx="fade" x="785" y="390" text-anchor="middle" hl="riv3=yellow*">Moss's public key can't open it</text>
<text class="ax" data-at="get" data-fx="fade" x="1400" y="350" text-anchor="middle">What Moss reads</text>
<text data-at="get" data-fx="fade" x="1400" y="410" text-anchor="middle" font-weight="500" ring="num">$84,000</text>
```

First, [ti1] the seal. [w1] Wren wants Moss to be able [w1b] to read the bid, [w2] and [w2b] nobody else. [w3] So what does Moss have that nobody else has? [w3b] His private key. That's [open] [open2] what should open it. And if his private key opens it, [lock] then [lock2] his public key has to lock it. That one's on his website, [ti2] so Wren can get it. [road] Now she sends the bid. [riv] If [ti3] the rival gets a copy, this is all there is to see. [riv2] The rival has Moss's public key, too, but [riv3] it can't open what it locked. [get] Then Moss gets it, he uses his private key, and he reads, [num] $84,000.

## The signature (sign)

```screen
# To sign it, use __@ti1* your own private key__
svg h=520
<picture name="laptop" x="170" y="230" width="230" height="230" />
<picture name="boat" x="1400" y="230" width="250" height="250" />
<text x="170" y="282" text-anchor="middle" font-weight="500">Wren</text>
<text x="1400" y="282" text-anchor="middle" font-weight="500">Moss</text>
<text data-at="sq" data-fx="fade" x="785" y="250" text-anchor="middle" hl="sq2">Is it from Wren?</text>
<g data-at="lock" data-fx="fade"><icon name="signature" x="785" y="100" size="80" /></g>
<road y="140" from="330" to="1230" around="785" data-at="open" />
<g data-at="lock" data-fx="fade"><icon name="key-square" x="170" y="314" size="72" class="green" /></g>
<text class="ax" data-at="lock" data-fx="fade" x="170" y="440" text-anchor="middle">Locked with</text>
<text data-at="lock" data-fx="fade" x="170" y="490" text-anchor="middle" hl="lk2*">Wren's private key</text>
<g data-at="open" data-fx="fade"><icon name="key-round" x="1400" y="314" size="72" /></g>
<text class="ax" data-at="open" data-fx="fade" x="1400" y="440" text-anchor="middle">Opened with</text>
<text data-at="open" data-fx="fade" x="1400" y="490" text-anchor="middle" hl="op2*">Wren's public key</text>
<text data-at="if" data-fx="fade" x="785" y="330" text-anchor="middle">So only Wren locked it</text>
<text data-at="ds" data-fx="fade" x="785" y="400" text-anchor="middle" font-weight="500" hl="ds2*">A digital signature</text>
--- @riv
# What does __@ti2 the rival__ see now?
[left 38]
image laptop-thief 1:1 w=440
[right]
big @riv2! __@riv3=yellow Everything__: Wren bids $84,000
list plain
- @any Anybody can have __@any2 Wren's public key__
- @pro A signature proves __@pro2* who sent it__
- @hid It __@hid2=yellow* doesn't hide__ anything
--- @both
# So Wren __@both2 does both__
cards h=270 join=+
- @b1 ![approval-seal] She signs it ;; With __@b1b* her own private key__
- @b2 ![padlock] She seals it ;; With __@b2b* Moss's public key__
```

Now the signature. This time, Moss wants to be sure [sq] that the bid [sq2] came from Wren. So which key could nobody but Wren have used? [lock] [ti1] Her own private key. [lk2] She locks the bid with that one, [open] and Moss opens it with [op2] her public key. [if] If it opens, it was locked with her private key, and nobody else has that. [ds] It's called [ds2] a digital signature. It also tells Moss that nobody changed the number on the way. [riv] But what does [ti2] the rival see now? [pause 1.5] [riv2] [riv3] Everything. [any] Anybody can have [any2] Wren's public key, so anybody can open this. [pro] A signature proves [pro2] who sent it, [hid] but it [hid2] doesn't hide anything. [both] So Wren [both2] does both. [b1] She signs the bid with [b1b] her own private key, [b2] and she seals it with [b2b] Moss's public key.

## Did anybody change it? (hash)

```screen
# __@ti1* A hash__ is a short code made from a message
table The message | The start of its hash
- @m1 Wren bids $84,000 | @m1b 9dc3d1a4498b...
- @m2 Wren bids __@m2b $34,000__ | @m3 0fbe2a33a823...
list
- @h1 Always __@h1b the same length__
- @m4 Change one digit, and __@m4b the whole hash changes__
- @ow It goes only one way: __@ow2=yellow no going back__ to the message
--- @t0
# So that is __@ti2 what gets signed__
svg h=480
<trail y="210" stops="t1 200, t2 770, t3 1340" />
<picture name="laptop" x="200" y="170" width="170" height="170" />
<text data-at="t1" data-fx="fade" x="200" y="290" text-anchor="middle" font-weight="500">Wren</text>
<text class="ax" data-at="t1" data-fx="fade" x="200" y="340" text-anchor="middle">Hashes the bid,</text>
<text class="ax" data-at="t1" data-fx="fade" x="200" y="386" text-anchor="middle" hl="t1b">and signs the hash</text>
<picture name="boat" x="770" y="170" width="180" height="180" />
<text data-at="t2" data-fx="fade" x="770" y="290" text-anchor="middle" font-weight="500">Moss</text>
<text class="ax" data-at="t2" data-fx="fade" x="770" y="340" text-anchor="middle">Hashes the bid</text>
<text class="ax" data-at="t2" data-fx="fade" x="770" y="386" text-anchor="middle" hl="t2b">that arrives</text>
<g data-at="t3" data-fx="fade"><icon name="equal" x="1340" y="45" size="90" class="green" /></g>
<text data-at="t3" data-fx="fade" x="1340" y="290" text-anchor="middle" font-weight="500">Compare them</text>
<text class="ax" data-at="t3" data-fx="fade" x="1340" y="340" text-anchor="middle" hl="t3b*">Same: nobody touched it</text>
<text class="ax" data-at="t4" data-fx="fade" x="1340" y="392" text-anchor="middle" hl="t4b=yellow*">Different: somebody did</text>
--- @int
# A hash protects __@ti3* integrity__
[left 38]
image puzzle-fit 1:1 w=440
[right]
list plain
- @i1 It shows that __@i1b nothing changed__
- @i2 It __@i2b=yellow doesn't hide__ anything
--- @alg
# Ask __@ti4 which formula__ it is
table Formula | Can you trust it?
- @a1 __@a1b MD5__ | @a1c __@a1d=yellow No__
- @a2 __@a2b SHA-1__ | @a2c __@a2d=yellow No__
- @a3 __@a3b* SHA-256__ | @a3c Yes
- @a4 __@a4b SHA-3__ | @a4c Yes
```

How does a signature show that nobody changed the number? It uses [ti1] a hash. That's a formula that turns any message into a short code. [h1] However long the message is, the code is always [h1b] the same length. [m1] [m1b] Here's the start of the code for Wren's bid. [m2] Now change one digit, and make it [m2b] $34,000. [m3] [m4] Look at that. [m4b] The whole code is different. [ow] And it only goes one way. You [ow2] can't turn the code back into the message. [t0] So that's [ti2] what gets signed. [t1] Wren's computer hashes the bid, [t1b] and it signs the hash. [t2] Moss's computer takes the bid that arrives, [t2b] and hashes it again. [t3] If the two codes are the same, [t3b] nobody touched it. [t4] If they're different, [t4b] somebody did. [int] The exam's word for that is [ti3] integrity. [i1] A hash shows that [i1b] nothing changed. [i2] It [i2b] doesn't hide anything. [alg] And ask [ti4] which formula it is. [a1] [a1b] {MD5|M D five} [a2] and [a2b] {SHA-1|shah one} are broken. [a1c] [a1d] An attacker can make two different files with the same hash, [a2c] [a2d] so you can't trust them. [a3] The standard today is [a3b] {SHA-256|shah two fifty-six}, [a3c] [a4] and there's a newer one, [a4b] {SHA-3|shah three}. [a4c]

## Moss writes back (try)

```screen
# Now __@ti1 Moss has two things to send__
cards h=270
- @t1 ![megaphone] Who won the ferry ;; Anybody can read it, and __@t1b nobody can fake it__
- @t2 ![envelope] His bank account number ;; __@t2b Only Wren__ can read it
--- @done
# Start with __@ti2 who should be able to open it__
table What Moss sends | He locks it with | It opens with
- @a1 Who won the ferry | @a2! __@a2b* His private key__ | @a3! __@a3b His public key__
- @b1 His bank account number | @b2! __@b2b* Wren's public key__ | @b3! __@b3b Wren's private key__
text @nt The seal uses the key of __@nt2 the person who gets it__
```

Now turn it around. Wren's bid wins, and now [ti1] Moss has two things to send. [t1] He wants to post the result on his website, so that anybody can read it, and [t1b] nobody can fake it. [t2] And he wants to send Wren his bank account number, so that [t2b] only she can read it. Which key does he use for each one? [pause 1.5] [done] [ti2] [a1] The result is for everybody. [a3] So it should open with a key that everybody can get, [a3b] his public key. [a2] That means he locks it with [a2b] his private key. It's a signature. [b1] The account number is only for Wren. [b3] So it should open with [b3b] her private key, [b2] and he locks it with [b2b] her public key. Notice that it isn't his own key this time. [nt] The seal always uses the key of [nt2] the person who gets it.

## Why keep the one key? (fast)

```screen
# A pair is safer to share, and slower to use
table | One shared key | A pair of keys
- @f1 Speed | @f1a __@f1c Fast__ | @f1b __@f1d=yellow Slower__
- @f2 Good for | @f2a __@f2c A lot of data__ | @f2b __@f2d Keys and signatures__
- @f3 The hard part | @f3a __@f3c Getting the key there__ | @f3b __@f3d Knowing whose key it is__
--- @mix
# So real systems __@mix2 use both__
svg h=440
<trail y="230" stops="m 240, s 770, u 1300" />
<picture name="green-key" x="240" y="190" width="160" height="160" />
<text data-at="m" data-fx="fade" x="240" y="312" text-anchor="middle" font-weight="500">Make a new key</text>
<text class="ax" data-at="m" data-fx="fade" x="240" y="362" text-anchor="middle">One, to share</text>
<picture name="padlock" x="770" y="190" width="160" height="160" />
<text data-at="s" data-fx="fade" x="770" y="312" text-anchor="middle" font-weight="500">Seal the key, and send it</text>
<text class="ax" data-at="s" data-fx="fade" x="770" y="362" text-anchor="middle" hl="s2">With the other side's public key</text>
<picture name="filing-cabinet" x="1300" y="190" width="170" height="170" />
<text data-at="u" data-fx="fade" x="1300" y="312" text-anchor="middle" font-weight="500">Use it for the rest</text>
<text class="ax" data-at="u" data-fx="fade" x="1300" y="362" text-anchor="middle" hl="u2">It is fast</text>
--- @tls
# You use both __@tls1 every day__
[left 42]
image laptop 1:1 w=480
[right]
big @tls1b! A web address that starts with https
list plain
- @tls2 Your browser and the website // have __@tls3 agreed on a key__
- @tls4 The rule is called __@tls5* TLS__ ;; Transport Layer Security
--- @nm
# The __@nm1 names__ to know
table | One shared key | A pair of keys
- The exam's word | @nm2 __@nm2b Symmetric__ | @nm3 __@nm3b Asymmetric__
- Examples | @nm4 __@nm4b* AES__ | @nm5 __@nm5b* RSA, ECC__
- Too old | @old __@old1=yellow DES, Triple DES__ | 
--- @tr
# TLS protects __@tr1=yellow only the trip__
buckets h=230
- @tr2 ![mailbox] __@tr2b* Data in transit__ ;; On its way
  - @tr3 __@tr3b TLS__ protects it
- @re ![locked-files] __@re2* Data at rest__ ;; Saved on a disk
  - @re3 TLS does __@re3b=yellow nothing__ for it
  - @re4 So __@re4b encrypt the disk__, the database, and the backups
```

If two keys are so clever, why does anybody still use one? [f1] Because of the speed. [f1a] One shared key is [f1c] fast, [f1b] and a pair of keys is [f1d] a lot more work for the computer. [f2] [f2a] So a shared key is for [f2c] a lot of data, [f2b] and a pair is for [f2d] small things, like a signature, or another key. [f3] Remember the problem with one key? [f3a] [f3c] You had to get it to the other person. [f3b] A pair doesn't have that problem, but [f3d] it's got another one, and we'll come to it. [mix] So real systems [mix2] use both. [m] The computer makes a new shared key. [s] It seals that key with [s2] the other side's public key, and sends it. That's a tiny message, so the slow way is fine. [u] And from then on, they use the shared key, [u2] because it's fast. [tls] When [tls1] a web address [tls1b] starts with https, [tls2] your browser and the website have [tls3] agreed on a key like this. [tls4] The rule that they follow is called [tls5] TLS. [pause 0.8] [nm] You should know [nm1] the names, too. [nm2] One shared key is [nm2b] symmetric, [nm4] and the example is [nm4b] {AES|A E S}. [nm3] A pair is [nm3b] asymmetric, [nm5] and the examples are [nm5b] {RSA|R S A} and {ECC|E C C}. [old] An old lock, like [old1] {DES|D E S} or Triple {DES|D E S}, isn't safe anymore. [tr] One more thing about TLS. It protects [tr1] only the trip. [tr2] While the bid's on its way, it's [tr2b] data in transit, [tr3] and [tr3b] TLS protects it. [re] Then Moss saves it on his laptop. Now it's [re2] data at rest, [re3] and TLS does [re3b] nothing for it there. [re4] So his disk [re4b] has to be encrypted, too, and so does any database or backup that keeps a copy.

## What you would check (check)

```screen
# They say that __@ck1 everything is encrypted__
[left 42]
image it-auditor-at-rack 1:1 w=480
[right]
big What do you ask?
list plain
- @k0 Whose key is it?
- Who can use it?
- Where is it kept?
--- @k1
# First, __@k1b whose public key__ is it?
[left 36]
image passport 1:1 w=420
[right]
list plain
- @rv A rival posts a key: // "This is __@rv2=yellow Moss's key__"
- @c1 So there are __@c1b* certificates__
- @ca A __@ca2* certificate authority__ // checks who somebody is
- @tie Then it signs a certificate that // ties __@tie2 the key to the name__
--- @k2
# Next, __@k2b who can use__ the private key?
[left 42]
image three-signers 1:1 w=480
[right]
list plain
- @c2 __@c2b=yellow Three people__ share one key
- @c3 The signature can't tell you // __@c3b which of them__ signed
--- @k3
# And __@k3b where is the key kept__?
[left 42]
image stolen-but-scrambled 1:1 w=480
[right]
list plain
- @c5 Kept __@c5b=yellow beside the data__?
- @c6 The thief gets __@c6b=yellow both__
```

Now suppose you're the one who's checking all this. They'll tell you that [ck1] everything's encrypted. [k0] What do you ask? [k1] First, [k1b] whose public key is it? [rv] If the rival puts up a key and says that [rv2] it's Moss's, Wren will seal her bid for the rival. [c1] That's why there are [c1b] certificates. [ca] A [ca2] certificate authority checks who somebody is, [tie] and then it signs a certificate that [tie2] ties the key to the name. [k2] Next, [k2b] who can use the private key? [c2] If [c2b] three people in the office share it, [c3] a signature can't tell you [c3b] which of them signed. [k3] And [k3b] where's the key kept? [c5] If it's stored [c5b] beside the data, then whoever steals the data [c6] gets [c6b] the key, too.

## Look after the key (keys)

```screen
# The best place is __@ti1* a hardware security module__
[left 38]
image safe 1:1 w=440
[right]
big @hs An HSM, for short
list plain
- @h1 It __@h1b makes__ the keys
- @h2 It __@h2b keeps__ them inside
- @h3 It __@h3b does the locking__ itself
- @h4 No key ever comes out // __@h4b in a form you can read__
--- @two
# One person should __@ti2=yellow not be enough__
[left 42]
image two-person-vault 1:1 w=520
[right]
list plain
- @sk __@sk1* Split knowledge__ ;; Each one knows __@sk2 only a part__ of the key
- @dc __@dc1* Dual control__ ;; It takes __@dc2 two people__ to use it
- @sod __@sod1* Separate duties__ ;; Who runs the database // doesn't control __@sod2 its keys__
--- @rot
# A key __@ti3 has a life__, too
cards h=230
- @ro ![calendar] __@ro1* Rotate it__ ;; A new key on a schedule
- @bk ![your-half-of-the-lock] __@bk1* Back it up__ ;; Lose the key, and __@bk2=yellow you lose the data__
- @ds ![privacy-shredder-vault] __@ds1* Destroy it__ ;; Every copy, when you're done
--- @cmp
# What if somebody __@ti4=yellow has a copy__ of it?
list numbers
- @n1 __@n1b Don't wait__ for the schedule
- @n2 Change the key, and __@n2b lock the data again__
- @n3 If it is a private key, // have its __@n3b certificate canceled__
text @n4 It goes on __@n4b* a certificate revocation list__, // so nobody trusts it anymore
```

So a lot depends on how they look after the key. [ti1] The best place for it is a hardware security module, [hs] or {HSM|H S M}. [h1] That's a device that [h1b] makes the keys, [h2] [h2b] keeps them inside, [h3] and [h3b] does the locking itself. [h4] So a key never comes out [h4b] in a form that somebody could read. [two] For the keys that matter most, [ti2] one person shouldn't be enough. [sk] With [sk1] split knowledge, each person knows [sk2] only a part of the key. [dc] With [dc1] dual control, it takes [dc2] two people, together, to use it. [sod] And keep [sod1] the duties separate. The people who run the database shouldn't control [sod2] its keys. [rot] A key [ti3] has a life, too. [ro] You [ro1] change it on a schedule, and that's called rotation. [bk] You [bk1] back it up, somewhere safe and apart, because if you lose the key, [bk2] you've lost the data. [ds] And when you don't need it anymore, you [ds1] destroy every copy. [cmp] But what if you think that [ti4] somebody has a copy? [n1] Then [n1b] don't wait for the schedule. [n2] Change the key now, and [n2b] lock the data again with the new one. [n3] And if it's a private key, [n3b] have its certificate canceled. [n4] It goes on [n4b] a certificate revocation list, so that nobody trusts it anymore.

## Two questions (recap)

```screen
# How to __@ti1 keep them apart__
recap
- @r1 :lock: Seal it | @r1b Lock it with __@r1c* their public key__
- @r2 :signature: Sign it | @r2b Lock it with __@r2c* your own private key__
- @r3 :key-round: One shared key | @r3b __@r3c* Fast__, but you have to get it there
- @r4 :key-square: A pair of keys | @r4b Slower: for __@r4c* keys and signatures__
- @r5 :equal: A hash | @r5b Shows that __@r5c* nothing changed__
- @r6 :shield-check: The lock | @r6b Only as good as __@r6c* the care you take of the key__
```

So here's how [ti1] to keep them apart. [r1] If only one person should be able to read it, that person's private key has to open it, [r1b] so you lock it with [r1c] their public key. [r2] If everybody should know that it came from you, [r2b] you lock it with [r2c] your own private key. [r3] One shared key [r3b] is [r3c] fast, but you've got to get it there. [r4] And a pair of keys [r4b] is slower, so it's for [r4c] sending keys, and for signing. [pause 0.8] [r5] A hash [r5b] shows that [r5c] nothing changed. [r6] And the lock [r6b] is only as good as [r6c] the care you take of the key.

## Where to go next (outro)

[links] So when you see four keys, don't look at the keys. Look at who should be able to open it. [next] In the next video, a hotel writes the same card number five different ways, and we'll see which of them can be turned back into the number, and by whom. [date] See you there.
