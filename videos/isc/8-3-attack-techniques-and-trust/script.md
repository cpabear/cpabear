---
number: 8.3
title: What the program took on trust: // attack techniques
subtitle: The ways that a shop's program gets fooled
bear: piggy
spoken: shine
---

## Five boxes, one gift card (hook)

```screen
# The program __@ti1 does what it was told__
[left 42]
image online-store-profile 1:1 w=480
[right]
big @i0 __@i0b Attack techniques__
list plain
- @i1 Nobody has to steal a password
- @i2 Somebody sends the program // __@i2b something it wasn't built for__
--- @h0
# Five boxes are __@ti2 waiting to go out__
svg h=290
<g data-at="h1+0.0" data-fx="fade"><icon name="package" x="100" y="0" size="150" /></g>
<g data-at="h1+0.25" data-fx="fade"><icon name="package" x="290" y="0" size="150" /></g>
<g data-at="h1+0.5" data-fx="fade"><icon name="package" x="480" y="0" size="150" /></g>
<g data-at="h1+0.75" data-fx="fade"><icon name="package" x="670" y="0" size="150" /></g>
<g data-at="h1+1.0" data-fx="fade"><icon name="package" x="860" y="0" size="150" /></g>
<text data-at="h1b!" data-fx="fade" x="480" y="222" text-anchor="middle" font-weight="500" style="font-size:44px">Five orders, $100 each</text><text data-at="h1c!" data-fx="fade" x="480" y="276" text-anchor="middle" class="ax">All to one address</text>
<g data-at="h2" data-fx="fade"><icon name="gift" x="1320" y="0" size="150" /><text x="1320" y="222" text-anchor="middle" font-weight="500" style="font-size:44px" hl="h2b">One $100 gift card</text></g>
--- @h2c
# So did somebody __@ti3 break in__?
cards h=230
- @h3 ![green-key] No password ;; was stolen
- @h4 ![plan] Every order ;; was filled in __@h4b correctly__
- @h5 ![approval-seal] The shop ;; __@h5b=yellow said yes__ to all five
```

This video is about [i0] [i0b] attack techniques, the ways that a program gets fooled. [i1] Nobody has to steal a password. [i2] They send the program [i2b] something it wasn't built for, and [ti1] it does what it's told. [pause 0.8] [h0] There are five boxes [ti2] waiting to go out at Panda Industries. [h1] They're [h1b] five orders, for $100 each, and [h1c] they're all going to the same address. [h2] And all five were paid for with [h2b] the same gift card, which had $100 on it. [h2c] So did somebody [ti3] break in? [h3] No. Nobody stole a password. [h4] Every order was filled in [h4b] correctly. [h5] And the shop's own program looked at each one, and [h5b] said yes. [title] In this video, we'll look at one online shop, and five times that it believed something it shouldn't have. We'll get back to those boxes.

## It believes what you type (text)

```screen
# __@ti1 Where is my kettle__?
svg h=370
<picture name="laptop" x="190" y="230" width="250" height="230" /><text x="190" y="300" text-anchor="middle" font-weight="500">You</text><text data-at="b1" x="190" y="352" text-anchor="middle" class="ax">"Order 10482?"</text>
<road y="120" from="350" to="610" data-at="b1" /><picture name="store" x="760" y="230" width="260" height="230" /><text x="760" y="300" text-anchor="middle" font-weight="500">The shop</text>
<road y="120" from="910" to="1170" data-at="b2" /><picture name="database" x="1330" y="230" width="250" height="230" /><text x="1330" y="300" text-anchor="middle" font-weight="500">Its database</text><text data-at="b3!" x="1330" y="352" text-anchor="middle" class="ax" hl="b3b">One order: yours</text>
--- @g0
# This morning, somebody typed __@ti2=yellow something else__
[left 52]
code Orders sent back
- @g0+0.4 9:02       1
- @g0+1.0 9:05       1
- @g0+1.6 (hl@g6) 9:17   4,218
- @g0+2.2 9:21       1
[right]
image magnifier 1:1 w=400
[full]
text @g7 One customer, one question, and __@g7b=yellow 4,218 orders__
--- @i3
# __@ti3* SQL injection__ changes the question
[left 38]
image code-screen 1:1 w=450
[right]
list plain
- @i3b They typed __@i3c=yellow a command__, // not a number
- @i3d The shop __@i3e passed it along__ // to the database
- @i1 SQL is __@i1b the language__ // that the database speaks
- @i2 The shop __@i2b=yellow trusted the text__
--- @f0
# The fix: __@ti4 a question with a blank in it__
svg h=360
<rect x="0" y="0" width="860" height="150" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="88" class="ax">Find order number</text><path d="M400 104H800" stroke="var(--road)" stroke-width="3" /><text data-at="f1!" data-fx="fade" x="600" y="88" text-anchor="middle" font-weight="500">10482</text>
<road y="76" from="920" to="1120" data-at="f2" /><text data-at="f2!" data-fx="fade" x="1170" y="66" font-weight="500" hl="f2+0.4">One order</text><text data-at="f2!" data-fx="fade" x="1170" y="118" class="ax">The customer's own</text>
<rect x="0" y="200" width="860" height="150" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="288" class="ax">Find order number</text><path d="M400 304H800" stroke="var(--road)" stroke-width="3" /><text data-at="f3!" data-fx="fade" x="600" y="288" text-anchor="middle" font-weight="500">Anything else</text>
<road y="276" from="920" to="1120" data-at="f4" /><text data-at="f4!" data-fx="fade" x="1170" y="266" font-weight="500" hl="f4+0.4">No such order</text><text data-at="f4!" data-fx="fade" x="1170" y="318" class="ax">So nothing comes back</text>
text @f5 It can only fill the blank. That's __@f5b* a parameterized query__.
```

Start with something small. You bought a kettle, and [ti1] you want to know where it is. [b1] So you type in your order number, [b2] and the shop asks its database, [b3] and sends back one order. [b3b] Yours. [g0] Here's the log from this morning. What [ti2] bothers you? [pause 0.8] [g6] At 9:17, one customer asked about one order, [g7] and got back [g7b] 4,218. [i3] [i3b] That customer didn't type a number. They typed [i3c] a command, [i3d] and the shop [i3e] passed it along to the database as if it were part of the question. [ti3] That's called SQL injection, [i1] because SQL is [i1b] the language that the database speaks. [i2] The shop [i2b] trusted the text. [f0] So how do you fix it? You write [ti4] the question ahead of time, with a blank in it. Find order number, blank. [f1] If I type my number, [f2] I get my order. [f3] And if I type anything else, [f4] it looks for an order with that name, and there isn't one. [f5] Whatever I type can only fill the blank. It can't change the question. That's called [f5b] a parameterized query.

## A real one: 16 companies (case)

```screen
# __@ti1 SQL injection__ was the way in
[left 36]
image cash 1:1 w=420
[right]
list plain
- @y1 __@y1b 16 companies__ were attacked ;; One was Heartland, which handles // card payments for stores
- @y2 __@y2b Most of the time__, // that's how they first got in
- @y2c Then they copied // __@y2d=yellow the card numbers__, to sell
big @y3 Losses: __@y3b=yellow more than $300 million__
small Source: United States Secret Service, 2018
```

And this isn't only about kettles. In 2018, two people were sentenced in a case about attacks on [y1] [y1b] 16 companies, like 7-Eleven, JetBlue, and Heartland, which handles card payments for stores. [y2] [y2b] Most of the time, the Secret Service said, [ti1] they first got in with SQL injection. [y2c] Then they put in malware, and copied [y2d] the card numbers, to sell. [y3] The losses came to [y3b] more than $300 million.

## And it shows it to everybody else (review)

```screen
# The shop puts your words __@ti1 on its own page__
doc Reviews of the blue kettle ;; Panda Industries
- @x0 Boils fast. We love it. | Mia
- @x0+0.5 Good color, a little loud. | Omar
- @x0+1.0 (hl@x1) Nice kettle. | Guest
- @x0+1.5 Second one we've bought. | Lena
text @x1b It comes with __@x1c=yellow a small program that you can't see__
--- @x2
# It runs __@ti2=yellow in the next customer's browser__
svg h=420
<rect x="0" y="20" width="640" height="370" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="40" y="90" font-weight="500">Panda Industries</text><text x="40" y="146" class="ax">Reviews of the blue kettle</text><path d="M40 176H600" stroke="var(--road)" stroke-width="3" /><text x="40" y="250" hl="x2=yellow" font-weight="500">Nice kettle.</text><text x="40" y="310" class="ax">and a small program,</text><text x="40" y="356" class="ax">which nobody can see</text>
<road y="56" from="690" to="920" data-at="x2" /><icon name="monitor" x="1010" y="0" size="110" /><text x="1110" y="46" font-weight="500">A customer</text><text data-at="x2!" data-fx="fade" x="1110" y="96" class="ax">"Please sign in again"</text>
<road y="206" from="690" to="920" data-at="x2b" /><icon name="monitor" x="1010" y="150" size="110" /><text x="1110" y="196" font-weight="500">Another one</text><text data-at="x2b!" data-fx="fade" x="1110" y="246" class="ax">"Please sign in again"</text>
<road y="356" from="690" to="920" data-at="x2c" /><icon name="monitor" x="1010" y="300" size="110" /><text x="1110" y="346" font-weight="500">And another</text><text data-at="x2c!" data-fx="fade" x="1110" y="396" class="ax">"Please sign in again"</text>
--- @x3
# __@ti3* Cross-site scripting__, or XSS
buckets h=230
- @x3b ![database] SQL injection
  - @x3b Goes after __@x3c the database__
- @x4 ![laptops] Cross-site scripting
  - @x4 Goes after // __@x4b the other customers__
--- @x5
# Check it __@ti4 coming in and going out__
list numbers
- @x5b __@x5c Check__ what comes in
- @x6 Show it __@x6b as plain text__, // so a browser never runs it
```

Here's a different place to type. People can [ti1] leave a review, [x0] and there are four of them. They look fine, don't they? [pause 1.5] [x1] But the third one has something in it that you can't see. [x1b] It's [x1c] a small program, and the shop put it on the page along with the words. [x2] So when the next customer opens that page, [ti2] it runs in their browser. [x2b] And they see a box that says, please sign in again. [x2c] It isn't from Panda. But it's on Panda's page, so why wouldn't they? [x3] This is [ti3] cross-site scripting, or {XSS|X S S}. The shop trusted the text again, but look at who gets hurt. [x3b] SQL injection goes after [x3c] the database. [x4] This one goes after [x4b] the other customers. [x5] So [x5b] [x5c] check what comes in, [ti4] and when you show it to people, [x6] show it [x6b] as plain text, so that a browser never runs it.

## It believes that it will fit (length)

```screen
# It believes that nobody types __@ti1 more than 12 letters__
svg h=410
<text x="170" y="40" data-at="o1" class="ax">Room for 12 letters</text><text x="986" y="40" data-at="o1b" class="ax">The program's own notes</text>
<text x="0" y="126" class="ax">Before</text><rect x="170" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="238" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="306" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="374" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="442" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="510" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="578" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="646" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="714" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="782" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="850" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="918" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="986" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1017" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">N</text><rect x="1054" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1085" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">E</text><rect x="1122" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1153" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">X</text><rect x="1190" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1221" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">T</text><rect x="1258" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1289" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">:</text><rect x="1326" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1357" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">P</text><rect x="1394" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1425" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">A</text><rect x="1462" y="70" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1493" y="127" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">Y</text>
<text x="0" y="246" class="ax">After</text><rect x="170" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.0" data-fx="fade" x="201" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">H</text><rect x="238" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.1" data-fx="fade" x="269" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">A</text><rect x="306" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.2" data-fx="fade" x="337" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">P</text><rect x="374" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.3" data-fx="fade" x="405" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">P</text><rect x="442" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.4" data-fx="fade" x="473" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">Y</text><rect x="510" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><rect x="578" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.6" data-fx="fade" x="609" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">B</text><rect x="646" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.7" data-fx="fade" x="677" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">I</text><rect x="714" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.8" data-fx="fade" x="745" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">R</text><rect x="782" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+0.9" data-fx="fade" x="813" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">T</text><rect x="850" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+1.0" data-fx="fade" x="881" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">H</text><rect x="918" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--road)" stroke-width="3" /><text data-at="o2!+1.1" data-fx="fade" x="949" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">D</text><rect data-at="o3" data-fx="fade" data-hide="1" x="986" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="986" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text data-at="o3!+0.0" data-fx="fade" x="1017" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">A</text><rect data-at="o3" data-fx="fade" data-hide="1" x="1054" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="1054" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text data-at="o3!+0.1" data-fx="fade" x="1085" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">Y</text><rect data-at="o3" data-fx="fade" data-hide="1" x="1122" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="1122" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><rect data-at="o3" data-fx="fade" data-hide="1" x="1190" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="1190" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text data-at="o3!+0.3" data-fx="fade" x="1221" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">M</text><rect data-at="o3" data-fx="fade" data-hide="1" x="1258" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="1258" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text data-at="o3!+0.4" data-fx="fade" x="1289" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">O</text><rect data-at="o3" data-fx="fade" data-hide="1" x="1326" y="190" width="62" height="84" rx="6" fill="var(--marker)" /><rect x="1326" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text data-at="o3!+0.5" data-fx="fade" x="1357" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">M</text><rect x="1394" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1425" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">A</text><rect x="1462" y="190" width="62" height="84" rx="6" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1493" y="247" text-anchor="middle" font-weight="500" style="font-family:var(--mono, monospace)">Y</text>
<text data-at="o3b!" data-fx="fade" x="986" y="342" font-weight="500" hl="o3b+0.3=yellow">What does it do next?</text><text data-at="o3c!" data-fx="fade" x="986" y="396" class="ax">That's no instruction: it crashes</text>
--- @o4
# __@ti2* A buffer overflow__ writes over its neighbor
[left 42]
image full-lot 1:1 w=480
[right]
list plain
- @o4b A buffer is __@o4c the room you set aside__
- @o5 If you're lucky, // __@o5b the program crashes__
- @o6 If you aren't, it follows // __@o6b=yellow the attacker's instructions__
- @o7 The fix: __@o7b check the length first__
```

You can also add a gift tag to your kettle. [o1] The program set aside [ti1] room for 12 letters, counting the spaces, and right next to that, [o1b] it keeps notes for itself, like what it should do next. So let's write something nice. Happy birthday, Mom. [o2] The first 12 fit. But nobody checked, so it keeps going, [o3] right over the program's notes. [pause 1] [o3b] So now the program looks up what to do next, and it says, ay mom. [o3c] That's sweet, but it isn't an instruction, so the program crashes. [o4] That's [ti2] a buffer overflow. [o4b] A buffer is just [o4c] the room that you set aside. [o5] [o5b] The crash is the lucky version. [o6] If what spills over happens to be instructions, [o6b] the program might follow them. [o7] The fix sounds almost too simple. [o7b] Count the letters before you put them away.

## Back to the five boxes (race)

```screen
# Paying with a gift card takes __@ti1 two steps__
[left 38]
image gift-card 1:1 w=440
[right]
list numbers
- @r1 It __@r1b reads__ the balance
- @r2 It __@r2b saves__ the new one
[full]
text @r2c There's __@r2d=yellow a tiny gap__ between them
--- @r2e
# Five orders come in __@ti2 at the same moment__
svg h=420
<text x="560" y="36" text-anchor="middle" class="ax">Reads the balance</text><text x="1060" y="36" text-anchor="middle" class="ax">Saves the new one</text><text x="0" y="124" font-weight="500">Order 1</text><path d="M470 112H960" stroke="var(--road)" stroke-width="3" /><circle data-at="r3+0.00" cx="470" cy="112" r="11" fill="var(--text)" /><text data-at="r3!+0.00" data-fx="fade" x="500" y="100" font-weight="500">$100</text><text data-at="r4!+0.00" data-fx="fade" x="700" y="100" class="ax">Enough</text><circle data-at="r5+0.00" cx="960" cy="112" r="11" fill="var(--text)" /><text data-at="r5!+0.00" data-fx="fade" x="990" y="124" font-weight="500">$0</text><text data-at="r5s!+0.00" data-fx="fade" x="1290" y="124" font-weight="500">Shipped</text>
<text x="0" y="196" font-weight="500">Order 2</text><path d="M470 184H960" stroke="var(--road)" stroke-width="3" /><circle data-at="r3b+0.35" cx="470" cy="184" r="11" fill="var(--text)" /><text data-at="r3b!+0.35" data-fx="fade" x="500" y="172" font-weight="500">$100</text><text data-at="r4!+0.12" data-fx="fade" x="700" y="172" class="ax">Enough</text><circle data-at="r5+0.15" cx="960" cy="184" r="11" fill="var(--text)" /><text data-at="r5!+0.15" data-fx="fade" x="990" y="196" font-weight="500">$0</text><text data-at="r5s!+0.15" data-fx="fade" x="1290" y="196" font-weight="500">Shipped</text>
<text x="0" y="268" font-weight="500">Order 3</text><path d="M470 256H960" stroke="var(--road)" stroke-width="3" /><circle data-at="r3b+0.70" cx="470" cy="256" r="11" fill="var(--text)" /><text data-at="r3b!+0.70" data-fx="fade" x="500" y="244" font-weight="500">$100</text><text data-at="r4!+0.24" data-fx="fade" x="700" y="244" class="ax">Enough</text><circle data-at="r5+0.30" cx="960" cy="256" r="11" fill="var(--text)" /><text data-at="r5!+0.30" data-fx="fade" x="990" y="268" font-weight="500">$0</text><text data-at="r5s!+0.30" data-fx="fade" x="1290" y="268" font-weight="500">Shipped</text>
<text x="0" y="340" font-weight="500">Order 4</text><path d="M470 328H960" stroke="var(--road)" stroke-width="3" /><circle data-at="r3b+1.05" cx="470" cy="328" r="11" fill="var(--text)" /><text data-at="r3b!+1.05" data-fx="fade" x="500" y="316" font-weight="500">$100</text><text data-at="r4!+0.36" data-fx="fade" x="700" y="316" class="ax">Enough</text><circle data-at="r5+0.45" cx="960" cy="328" r="11" fill="var(--text)" /><text data-at="r5!+0.45" data-fx="fade" x="990" y="340" font-weight="500">$0</text><text data-at="r5s!+0.45" data-fx="fade" x="1290" y="340" font-weight="500">Shipped</text>
<text x="0" y="412" font-weight="500">Order 5</text><path d="M470 400H960" stroke="var(--road)" stroke-width="3" /><circle data-at="r3b+1.40" cx="470" cy="400" r="11" fill="var(--text)" /><text data-at="r3b!+1.40" data-fx="fade" x="500" y="388" font-weight="500">$100</text><text data-at="r4!+0.48" data-fx="fade" x="700" y="388" class="ax">Enough</text><circle data-at="r5+0.60" cx="960" cy="400" r="11" fill="var(--text)" /><text data-at="r5!+0.60" data-fx="fade" x="990" y="412" font-weight="500">$0</text><text data-at="r5s!+0.60" data-fx="fade" x="1290" y="412" font-weight="500">Shipped</text>
--- @r6a
# Panda Industries is __@ti3=yellow out $400__
stack max=500 What it shipped
- @r6b gray 500 $500 ;; Five kettles
stack max=500 What it was paid
- @r6c green 100 $100 ;; The gift card
- @r6d (hatch) 400 ((@r6d+0.4 $400)) ;; Nobody paid
--- @r6
# __@ti4* A race condition__ runs through the gap
[left 38]
image race-winner 1:1 w=440
[right]
big @r7 Five orders raced through // __@r7b the gap between // the check and the save__
```

Now we can go back to the five boxes. When you pay with a gift card, the program does [ti1] two things. [r1] It [r1b] reads the balance, to see if there's enough. [r2] Then it [r2b] saves the new one. [r2c] That takes [r2d] a tiny part of a second. [r2e] So what if five orders come in [ti2] at the same moment? [r3] The first one reads $100. [r3b] So does the second, and the third, and all of them, because nobody has saved anything yet. [r4] They all pass. [r5] And then they all save a balance of zero. [r5s] [r6a] Panda ships [r6b] $500 worth of kettles [r6c] for a $100 card, [r6d] so it's [ti3] out $400. [r6] This is [ti4] a race condition. [r7] Five orders raced through [r7b] the gap between the check and the save.

## One at a time (lock)

```screen
# Would it help to __@ti1 check what they typed__?
[left 38]
image card 1:1 w=440
[right]
list ticks
- @j1 A real card
- @j2 A real amount
- @j3 A real address
big @j4 So the fix is __@j4b somewhere else__
--- @k0
# __@ti2 Lock the card__ until the first order is done
svg h=350
<text x="0" y="62" font-weight="500">Order 1</text><text x="0" y="192" font-weight="500">Order 2</text><text x="0" y="322" font-weight="500">Orders 3 to 5</text>
<g data-at="k1" data-fx="fade"><circle cx="400" cy="50" r="11" fill="var(--text)" /><text x="430" y="62" class="ax">Reads $100</text><path d="M640 50H700" stroke="var(--text)" stroke-width="4" /><circle cx="730" cy="50" r="11" fill="var(--text)" /><text x="760" y="62" class="ax">Saves $0</text><text x="1290" y="62" font-weight="500">Shipped</text></g>
<path d="M330 180H770" stroke="var(--road)" stroke-width="4" /><g data-at="k2" data-fx="fade"><circle cx="800" cy="180" r="11" fill="var(--text)" /><text x="830" y="192" class="ax">Reads $0</text><text x="1290" y="192" font-weight="500" hl="k2+1.2">Refused</text></g>
<path d="M330 310H930" stroke="var(--road)" stroke-width="4" /><g data-at="k3" data-fx="fade"><circle cx="960" cy="310" r="11" fill="var(--text)" /><text x="990" y="322" class="ax">Reads $0</text><text x="1290" y="322" font-weight="500" hl="k3+0.8">Refused</text></g>
text @k3b The check and the save are now __@k3c one step__
--- @k4
# Don't pick input checks __@ti3=yellow for everything__
buckets h=230
- @k5 ![magnifier] Check the input
  - @k5 Finds __@k5b=yellow nothing__: every order was fine
- @k6 ![calendar] Compare at the month-end
  - @k6 Gift card sales to card balances
  - @k7 Finds __@k7b the $400__, after it's gone
```

Would it help to [ti1] check what they typed? No. [j1] A real card, [j2] a real amount, [j3] a real address. [j4] So the fix has to be [j4b] somewhere else. [k0] When the first order comes in, [ti2] lock the card. Everybody else waits. [k1] It reads $100, and it saves zero, and then it lets go. [k2] Now the second order reads the card, and there's nothing on it. [k3] And it's the same for the rest. [k3b] The check and the save have become [k3c] one step. [k4] The exam likes this one, because checking the input sounds like [ti3] a good answer to everything. [k5] Here, it finds [k5b] nothing. [k6] If Panda matches its gift card sales to the card balances at the end of the month, [k7] it'll find [k7b] the $400. But the boxes will be gone.

## It believes that it's new (replay)

```screen
# The warehouse says that __@ti1 a kettle came back__
svg h=390
<text data-at="e1b!" data-fx="fade" x="0" y="372" class="ax" hl="e1b+0.5">Each one is locked, so nobody can read it or change it</text><g data-at="e1" data-fx="fade"><rect x="0" y="0" width="470" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="36" y="62" class="ax">From the warehouse</text><path d="M36 86H434" stroke="var(--road)" stroke-width="3" /><text x="36" y="144" font-weight="500">Order 10482 is back</text><text x="36" y="196" font-weight="500">Refund $60</text><icon name="lock" x="405" y="152" size="48" /></g><text data-at="e1" x="235" y="294" text-anchor="middle" class="ax">Monday</text>
<g data-at="e2" data-fx="fade"><rect x="540" y="0" width="470" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="576" y="62" class="ax">From the warehouse</text><path d="M576 86H974" stroke="var(--road)" stroke-width="3" /><text x="576" y="144" font-weight="500">Order 10482 is back</text><text x="576" y="196" font-weight="500">Refund $60</text><icon name="lock" x="945" y="152" size="48" /></g><text data-at="e2" x="775" y="294" text-anchor="middle" class="ax">Tuesday</text>
<g data-at="e3" data-fx="fade"><rect x="1080" y="0" width="470" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1116" y="62" class="ax">From the warehouse</text><path d="M1116 86H1514" stroke="var(--road)" stroke-width="3" /><text x="1116" y="144" font-weight="500">Order 10482 is back</text><text x="1116" y="196" font-weight="500">Refund $60</text><icon name="lock" x="1485" y="152" size="48" /></g><text data-at="e3" x="1315" y="294" text-anchor="middle" class="ax">Wednesday</text>
big @e3b How many kettles came back? __@e3c=yellow One__
--- @e4
# __@ti2* A replay attack__ sends a real message again
[left 38]
image mailbox 1:1 w=440
[right]
list plain
- @e4b Somebody __@e4c recorded__ Monday's message
- @e5 They never __@e5b opened it__
- @e5c So __@e5d=yellow better encryption // won't stop this__
--- @e6
# The fix: each message __@ti3 works once__
[left 38]
image ticket 1:1 w=440
[right]
list plain
- @e6b __@e6c A time__ on each message
- @e7 Or __@e7b a code that only works once__
- @e8 Like a movie ticket, // __@e8b once it's been torn__
```

One more. When [ti1] a kettle comes back, the warehouse sends the shop a message. [e1] On Monday, it says that order 10482 came back, so refund $60. [e1b] It's locked. Nobody can read it, and nobody can change it. [e2] On Tuesday, there's another one. [e3] And on Wednesday, another. [e3b] How many kettles came back? [pause 0.8] [e3c] One. [e4] [e4b] Somebody [e4c] recorded Monday's message, and sent it again. That's [ti2] a replay attack. [e5] And notice that they never had to [e5b] open it. They don't know what it says, and they don't care, [e5c] so [e5d] better encryption won't stop this. [e6] What stops it is [e6b] [e6c] a time on each message, [e7] or [e7b] a code that [ti3] only works once. [e8] It's like a movie ticket. [e8b] Once it's been torn, it doesn't matter how real it is.

## It believes that it's still you (session)

```screen
# You sign in once, and get __@ti1 a badge__
[left 38]
image id-badge 1:1 w=440
[right]
list plain
- @p1 The shop gives your browser // __@p1b* a session token__
- @p2 It works like a visitor's badge
- @p3 So you don't type your password // __@p3b on every page__
--- @p4
# __@ti2* Session hijacking__: the badge is copied
[left 38]
image stolen-badge 1:1 w=440
[right]
list plain
- @p5 Somebody else __@p5b shows your badge__
- @p6 The shop believes that __@p6b=yellow it's you__
- @p7 They never needed __@p7b your password__
--- @p8
# __@ti3* Cross-site request forgery__: your own browser asks
cards h=230
- @p9 ![bike-website] You're signed in ;; to the shop
- @p10 ![open-door] You open ;; a page somewhere else
- @p11 ![truck] It has your browser ;; ask the shop to // __@p11b=yellow change your address__
text @p11c Your browser shows your badge, so __@p11d=yellow the shop says yes__
--- @p12
# What stops each one
table Attack | <What stops it
- @p13 Session hijacking | <__@p13b Encrypt the whole visit__, and end it // after a short time
- @p14 Cross-site request forgery | <__@p14b A one-time code in every form__, // which the other page doesn't have
```

Those were the five. Here are two more, and both of them pretend to be you. When you sign in to the shop, [p1] it gives your browser [p1b] a session token. [p2] That works like [ti1] a visitor's badge. [p3] You show the badge, so that you don't have to type your password [p3b] on every page. [p4] In [ti2] session hijacking, somebody gets a copy of that badge. [p5] Now they can [p5b] show it, too, [p6] and the shop believes that [p6b] it's you. [p7] They never needed [p7b] your password. [pause 0.8] [p8] The other one is [ti3] cross-site request forgery. Nobody takes your badge this time. [p9] You're signed in to the shop, [p10] and you open a page somewhere else. [p11] That page gets your own browser to send the shop a request, like [p11b] change my delivery address. [p11c] Your browser shows your badge, so [p11d] the shop does it. [pause 0.8] [p12] So how do you stop them? [p13] For the first one, [p13b] encrypt the whole visit, so that nobody can copy the badge on the way, and have it run out soon. [p14] For the second, put [p14b] a one-time code in every form. The other page doesn't have the code, so its request fails.

## Three more names (more)

```screen
# Three more names __@ti1 to recognize__
cards h=230
- @m1 ![smartphone] __@m1b* Mobile code__ ;; Comes from elsewhere, // runs on your device
- @m2 ![side-door-supplier] __@m2b* Covert channel__ ;; Leaves by a path not // meant for messages
- @m3 ![chip] __@m3b* Return-oriented // programming__ ;; Uses pieces of code // __@m3c already in memory__
--- @m4
# The auditor __@ti2 doesn't have to read the code__
cards h=230
- @m5 ![software-code-sprint] The review ;; Who __@m5b reads new code__ // before it goes live?
- @m6 ![robot-test] The test ;; Who types in // __@m6b the wrong thing__?
- @m7 ![siem-log-radar] The log ;; Who __@m7b noticed 9:17__?
```

There are three more names that you should [ti1] recognize. [m1] [m1b] Mobile code is code that comes from somewhere else, and runs on your device, like a script in a web page. [m2] [m2b] A covert channel gets information out by a path that was never meant to carry a message. [m3] And [m3b] return-oriented programming doesn't bring in any code of its own. It strings together pieces that are [m3c] already in memory. You don't have to know how to do any of this. [m4] And if you're the auditor, [ti2] you don't even have to read the code. [m5] You can ask who [m5b] reviews it before it goes live. [m6] You can ask whether anybody has tested it, by typing in [m6b] the wrong thing on purpose. [m7] And you can go back to 9:17 this morning, and ask [m7b] who noticed.

## What did it believe? (recap)

```screen
# What did the program believe?
recap
- @z0 :type: The text, sent to the database | @z1 __@z1+0.3* SQL injection__
- @z1b :users: The text, shown to other people | @z1b __@z1c* Cross-site scripting__
- @z2 :ruler: The length | @z2 __@z2b* Buffer overflow__
- @z3 :timer: Two steps, one after the other | @z3 __@z3b* Race condition__
- @z4 :calendar: The date | @z4 __@z4b Replay attack__
--- @z5
# Then pick __@ti2 the fix that fits__
table What it believed | <The fix
- @z5 The text, or the length | <__@z5b* Input validation__: check what comes in
- @z6 Two steps | <__@z6b* Make them one step__
- @z7 The date | <__@z7b* Each message works once__
- @z8 That it was still you | <__@z8b* Protect the session__, and use one-time codes
```

So when you get one of these, ask what the program believed. [z0] If it was the text, [z1] it's SQL injection when it goes to the database, [z1b] and [z1c] cross-site scripting when it goes to other people's browsers. [z2] If it was the length, it's [z2b] a buffer overflow. [z3] If it was two steps, one right after the other, it's [z3b] a race condition. [z4] And if it was the date, it's [z4b] a replay. [z5] For these two, you check what comes in, and the exam calls that [z5b] input validation. [z6] For a race, you [z6b] make the two steps into one. [z7] And for a replay, [z7b] each message works once. [pause 0.8] [z8] And if it believed that it was still you, [z8b] protect the session, and use one-time codes. [ti2] The exam will give you a good control for the wrong attack, so pick the one that fits.

## Where to go next (outro)

[links] So the next time that a system says yes, ask it how it knows. [next] In the next video, we'll leave the shop, and look at a real store. It's Target, in 2013. We'll follow one attack through six stages, and mark every place where somebody could've stopped it.
