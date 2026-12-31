---
number: 8.3
title: What the program took on trust: // attack techniques
subtitle: Five attacks on one online shop
bear: piggy
question: MCQ-ISC-00443
---

## Five boxes, one gift card (hook)

```screen
# Nobody broke in
svg h=236
<g data-at="h1+0" data-fx="fade"><icon name="package" x="170" y="0" size="150" /></g>
<g data-at="h1+0.25" data-fx="fade"><icon name="package" x="370" y="0" size="150" /></g>
<g data-at="h1+0.5" data-fx="fade"><icon name="package" x="570" y="0" size="150" /></g>
<g data-at="h1+0.75" data-fx="fade"><icon name="package" x="770" y="0" size="150" /></g>
<g data-at="h1+1" data-fx="fade"><icon name="package" x="970" y="0" size="150" /></g>
<g data-at="h1" data-fx="fade"><text x="570" y="218" text-anchor="middle" font-weight="500" style="font-size:44px">Five orders, $100 each</text></g>
<g data-at="h2" data-fx="fade"><icon name="gift" x="1430" y="0" size="150" /><text x="1430" y="218" text-anchor="middle" font-weight="500" style="font-size:44px">One $100 gift card</text></g>
list
- @h3 No password was stolen
- @h4 Every order was filled in correctly
- @h5 The shop said yes to all five
```

There are five boxes waiting to go out at Panda Industries. [h1] They're five orders, for $100 each, and they're all going to the same address. [h2] And all five were paid for with the same gift card, which had $100 on it. So did somebody break in? [h3] No. Nobody stole a password. [h4] Every order was filled in correctly. [h5] And the shop's own program looked at each one, and said yes. [title] In this video, we'll look at one online shop, and five times that it believed something it shouldn't have. We'll get back to those boxes.

## It believes what you type (text)

```screen
# It believes that this is an order number
[left 48]
svg h=404
<rect x="0" y="0" width="740" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="84" font-weight="500" style="font-size:44px">Where's my order?</text><text x="44" y="150" class="ax">Type your order number</text><rect x="44" y="190" width="652" height="92" rx="8" fill="none" stroke="var(--road)" stroke-width="3" /><g data-at="b1" data-fx="fade" data-hide="1"><text x="72" y="248" style="font-family:'JetBrains Mono',monospace">10482</text></g><text x="44" y="348" class="ax">Panda Industries</text>
[right]
code @g0 Orders sent back
- @g1 9:02    1
- @g2 9:05    1
- @g3 (hl@g6) 9:17    4,218
- @g4 9:21    1
[full]
note @i1! SQL injection ;; A command went in ==@i2 where a number should==
--- @f0
# Let them fill in the blank, and nothing more
svg h=450
<rect x="0" y="0" width="900" height="190" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="48" y="110" style="font-size:44px">Find order number</text><path class="gr" d="M470 122H852" />
<g data-at="f1" data-fx="fade" data-hide="1"><text x="661" y="108" text-anchor="middle" font-weight="500" style="font-size:44px">10482</text></g>
<road y="95" from="960" to="1180" data-at="f2" /><g data-at="f2" data-fx="fade" data-hide="1"><text x="1240" y="90" font-weight="500" style="font-size:44px">One order</text><text x="1240" y="142" class="ax">The customer's own</text></g>
<rect x="0" y="250" width="900" height="190" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="48" y="360" style="font-size:44px">Find order number</text><path class="gr" d="M470 372H852" />
<g data-at="f3" data-fx="fade" data-hide="1"><text x="661" y="358" text-anchor="middle" font-weight="500" style="font-size:44px">Anything else</text></g>
<road y="345" from="960" to="1180" data-at="f4" /><g data-at="f4" data-fx="fade" data-hide="1"><text x="1240" y="340" font-weight="500" style="font-size:44px">No such order</text><text x="1240" y="392" class="ax">So nothing goes back</text></g>
```

Start with something small. You bought a kettle, and you want to know where it is. [b1] So you type in your order number, and the shop asks its database, and sends back one order. Yours. Here's the log from this morning. [g0] [g1] [g2] [g3] [g4] What bothers you? [pause 3] [g6] At 9:17, one customer asked about one order, and got back 4,218. That customer didn't type a number. They typed a command, and the shop passed it along to the database as if it were part of the question. [i1] That's called SQL injection, because SQL is the language that the database speaks. [i2] The shop trusted the text. So how do you fix it? [f0] You write the question ahead of time, with a blank in it. Find order number, blank. [f1] If I type my number, [f2] I get my order. [f3] And if I type anything else, [f4] it looks for an order with that name, and there isn't one. Whatever I type can only fill the blank. It can't change the question. That's called a parameterized query.

## And it shows it to everybody else (review)

```screen
# It believes that this is a review
svg h=480
<rect x="0" y="0" width="700" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="44" y="76" font-weight="500">Reviews of the blue kettle</text><path class="gr" d="M44 108H656" /><text x="44" y="178">Boils fast. We love it.</text><text x="44" y="262">Good color, a little loud.</text><text x="44" y="430">Second one we've bought.</text></g>
<rect data-at="x1" data-fx="sweep" data-hide="1" x="39" y="333.4" width="199.8" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><text x="44" y="346">Nice kettle.</text></g>
<g data-at="x1" data-fx="fade" data-hide="1"><icon name="file-code" x="330" y="300" size="60" /></g>
<road y="66" from="760" to="980" data-at="x2+0" /><g data-at="x2+0" data-fx="fade"><icon name="monitor" x="1090" y="0" size="140" /><text x="1200" y="62" font-weight="500" style="font-size:44px">A customer</text><text x="1200" y="114" class="ax">"Please sign in again"</text></g>
<road y="226" from="760" to="980" data-at="x2+0.4" /><g data-at="x2+0.4" data-fx="fade"><icon name="monitor" x="1090" y="160" size="140" /><text x="1200" y="222" font-weight="500" style="font-size:44px">Another one</text><text x="1200" y="274" class="ax">"Please sign in again"</text></g>
<road y="386" from="760" to="980" data-at="x2+0.8" /><g data-at="x2+0.8" data-fx="fade"><icon name="monitor" x="1090" y="320" size="140" /><text x="1200" y="382" font-weight="500" style="font-size:44px">And another</text><text x="1200" y="434" class="ax">"Please sign in again"</text></g>
note @x3! Cross-site scripting (XSS) ;; It runs in ==@x4 other customers' browsers==
```

Here's a different place to type. People can leave a review, and there are four of them. They look fine, don't they? [pause 1.5] [x1] But the third one has something in it that you can't see. It's a small program, and the shop put it on the page along with the words. [x2] So when the next customer opens that page, it runs in their browser. And they see a box that says, please sign in again. It isn't from Panda. But it's on Panda's page, so why wouldn't they? [x3] This is cross-site scripting, or {XSS|X S S}. The shop trusted the text again, but look at who gets hurt. SQL injection goes after the database. [x4] This one goes after the other customers. So check what comes in, and when you show it to people, show it as plain text, so that a browser never runs it.

## It believes that it will fit (length)

```screen
# It believes that nobody will type more than 12 letters
svg h=316
<text x="183" y="44" font-weight="500">Room for 12 letters</text><text x="1083" y="44" font-weight="500">The program's own notes</text>
<rect data-at="o3" data-fx="sweep" data-hide="1" x="1084" y="216" width="444" height="90" fill="var(--marker)" />
<text x="0" y="136" class="ax">Before</text>
<rect x="183" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="258" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="333" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="408" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="483" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="558" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="633" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="708" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="783" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="858" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="933" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="1008" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="1083" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1158" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1233" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1308" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1383" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1458" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1533" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1608" y="78" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="0" y="274" class="ax">After</text>
<rect x="183" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="258" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="333" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="408" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="483" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="558" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="633" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="708" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="783" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="858" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="933" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="1008" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--road)" stroke-width="3" />
<rect x="1083" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1158" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1233" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1308" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1383" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1458" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1533" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1608" y="216" width="69" height="90" rx="6" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="o1" data-fx="fade"><text x="1117.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">N</text><text x="1192.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">E</text><text x="1267.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">X</text><text x="1342.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">T</text><text x="1417.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">:</text><text x="1492.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">P</text><text x="1567.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">A</text><text x="1642.5" y="142" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">Y</text></g>
<g data-at="o2" data-fx="fade" data-hide="1"><text x="1567.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">A</text><text x="1642.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">Y</text></g>
<g data-at="o2+0.00" data-fx="fade" data-hide="1"><text x="217.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">H</text></g>
<g data-at="o2+0.09" data-fx="fade" data-hide="1"><text x="292.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">A</text></g>
<g data-at="o2+0.18" data-fx="fade" data-hide="1"><text x="367.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">P</text></g>
<g data-at="o2+0.27" data-fx="fade" data-hide="1"><text x="442.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">P</text></g>
<g data-at="o2+0.36" data-fx="fade" data-hide="1"><text x="517.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">Y</text></g>
<g data-at="o2+0.54" data-fx="fade" data-hide="1"><text x="667.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">B</text></g>
<g data-at="o2+0.63" data-fx="fade" data-hide="1"><text x="742.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">I</text></g>
<g data-at="o2+0.72" data-fx="fade" data-hide="1"><text x="817.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">R</text></g>
<g data-at="o2+0.81" data-fx="fade" data-hide="1"><text x="892.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">T</text></g>
<g data-at="o2+0.90" data-fx="fade" data-hide="1"><text x="967.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">H</text></g>
<g data-at="o2+0.99" data-fx="fade" data-hide="1"><text x="1042.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">D</text></g>
<g data-at="o3+0.00" data-fx="fade" data-hide="1"><text x="1117.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">A</text></g>
<g data-at="o3+0.12" data-fx="fade" data-hide="1"><text x="1192.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">Y</text></g>
<g data-at="o3+0.36" data-fx="fade" data-hide="1"><text x="1342.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">M</text></g>
<g data-at="o3+0.48" data-fx="fade" data-hide="1"><text x="1417.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">O</text></g>
<g data-at="o3+0.60" data-fx="fade" data-hide="1"><text x="1492.5" y="280" text-anchor="middle" style="font-family:'JetBrains Mono',monospace;font-size:48px">M</text></g>
note @o4 Buffer overflow ;; Too much goes in, and it writes over ==@o5 what was next to it==
```

You can also add a gift tag to your kettle. [o1] The program set aside room for 12 letters, counting the spaces, and right next to that, it keeps notes for itself, like what it should do next. So let's write something nice. Happy birthday, Mom. [o2] The first 12 fit. But nobody checked, so it keeps going, [o3] right over the program's notes. [pause 1] So now the program looks up what to do next, and it says, ay mom. That's sweet, but it isn't an instruction, so the program crashes. [o4] That's a buffer overflow. A buffer is just the room that you set aside. [o5] The crash is the lucky version. If what spills over happens to be instructions, the program might follow them. The fix sounds almost too simple. Count the letters before you put them away.

## Back to the five boxes (race)

```screen
# It believes that nothing happens between two steps
svg h=450
<text x="0" y="40"></text>
<g data-at="r1" data-fx="fade"><text x="560" y="40" text-anchor="middle" font-weight="500">1. Reads the balance</text></g>
<g data-at="r2" data-fx="fade"><text x="1240" y="40" text-anchor="middle" font-weight="500">2. Saves the new one</text></g>
<text x="0" y="128">Order 1</text>
<g data-at="r3+0" data-fx="fade" data-hide="1"><circle cx="500" cy="116" r="12" fill="var(--text)" /><text x="530" y="128" font-weight="500">$100</text></g>
<path data-at="r4+0" data-fx="draw" data-d="1.2" d="M660 116H1150" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="r5+0" data-fx="fade" data-hide="1"><circle cx="1180" cy="116" r="12" fill="var(--text)" /><text x="1210" y="128" font-weight="500">$0</text><text x="1680" y="128" text-anchor="end">Shipped</text></g>
<text x="0" y="204">Order 2</text>
<g data-at="r3+0.18" data-fx="fade" data-hide="1"><circle cx="500" cy="192" r="12" fill="var(--text)" /><text x="530" y="204" font-weight="500">$100</text></g>
<path data-at="r4+0.1" data-fx="draw" data-d="1.2" d="M660 192H1150" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="r5+0.18" data-fx="fade" data-hide="1"><circle cx="1180" cy="192" r="12" fill="var(--text)" /><text x="1210" y="204" font-weight="500">$0</text><text x="1680" y="204" text-anchor="end">Shipped</text></g>
<text x="0" y="280">Order 3</text>
<g data-at="r3+0.36" data-fx="fade" data-hide="1"><circle cx="500" cy="268" r="12" fill="var(--text)" /><text x="530" y="280" font-weight="500">$100</text></g>
<path data-at="r4+0.2" data-fx="draw" data-d="1.2" d="M660 268H1150" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="r5+0.36" data-fx="fade" data-hide="1"><circle cx="1180" cy="268" r="12" fill="var(--text)" /><text x="1210" y="280" font-weight="500">$0</text><text x="1680" y="280" text-anchor="end">Shipped</text></g>
<text x="0" y="356">Order 4</text>
<g data-at="r3+0.54" data-fx="fade" data-hide="1"><circle cx="500" cy="344" r="12" fill="var(--text)" /><text x="530" y="356" font-weight="500">$100</text></g>
<path data-at="r4+0.3" data-fx="draw" data-d="1.2" d="M660 344H1150" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="r5+0.54" data-fx="fade" data-hide="1"><circle cx="1180" cy="344" r="12" fill="var(--text)" /><text x="1210" y="356" font-weight="500">$0</text><text x="1680" y="356" text-anchor="end">Shipped</text></g>
<text x="0" y="432">Order 5</text>
<g data-at="r3+0.72" data-fx="fade" data-hide="1"><circle cx="500" cy="420" r="12" fill="var(--text)" /><text x="530" y="432" font-weight="500">$100</text></g>
<path data-at="r4+0.4" data-fx="draw" data-d="1.2" d="M660 420H1150" fill="none" stroke="var(--road)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="r5+0.72" data-fx="fade" data-hide="1"><circle cx="1180" cy="420" r="12" fill="var(--text)" /><text x="1210" y="432" font-weight="500">$0</text><text x="1680" y="432" text-anchor="end">Shipped</text></g>
note @r6 Race condition ;; Five orders ran through ==@r7 the gap between the check and the save==
```

Now we can go back to the five boxes. When you pay with a gift card, the program does two things. [r1] It reads the balance, to see if there's enough. [r2] Then it saves the new one. That takes a tiny part of a second. So what if five orders come in at the same moment? [r3] The first one reads $100. So does the second, and the third, and all of them, because nobody has saved anything yet. [r4] They all pass. [r5] And then they all save a balance of zero. Panda ships $500 worth of kettles for a $100 card, so it's out $400. [r6] This is a race condition. [r7] Five orders raced through the gap between the check and the save.

## One at a time (lock)

```screen
# Lock the card until the first order is finished
svg h=330
<text x="0" y="72">Order 1</text>
<g data-at="k1" data-fx="fade" data-hide="1"><circle cx="420" cy="60" r="12" fill="var(--text)" /><text x="450" y="72" font-weight="500">Reads $100</text></g>
<path data-at="k1+0.6" data-fx="draw" data-d="0.4" d="M690 60H790" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="k1+1" data-fx="fade" data-hide="1"><circle cx="820" cy="60" r="12" fill="var(--text)" /><text x="850" y="72" font-weight="500">Saves $0</text></g>
<g data-at="k1+1" data-fx="fade" data-hide="1"><text x="1680" y="72" text-anchor="end" font-weight="500">Shipped</text></g>
<text x="0" y="182">Order 2</text>
<path data-at="k0" data-fx="draw" data-d="0.8" d="M330 170H900" fill="none" stroke="var(--ahead)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="k2" data-fx="fade" data-hide="1"><circle cx="940" cy="170" r="12" fill="var(--text)" /><text x="970" y="182" font-weight="500">Reads $0</text></g>
<g data-at="k2+1" data-fx="fade" data-hide="1"><text x="1680" y="182" text-anchor="end" font-weight="500">Refused</text></g>
<text x="0" y="292">Orders 3 to 5</text>
<path data-at="k0" data-fx="draw" data-d="0.8" d="M330 280H1200" fill="none" stroke="var(--ahead)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="k3" data-fx="fade" data-hide="1"><circle cx="1240" cy="280" r="12" fill="var(--text)" /><text x="1270" y="292" font-weight="500">Reads $0</text></g>
<g data-at="k3+1" data-fx="fade" data-hide="1"><text x="1680" y="292" text-anchor="end" font-weight="500">Refused</text></g>
note @k4 What would checking the input find? ;; ==@k5 Nothing==, because every order was fine
```

Would it help to check what they typed? No. A real card, a real amount, a real address. So the fix has to be somewhere else. [k0] When the first order comes in, lock the card. Everybody else waits. [k1] It reads $100, and it saves zero, and then it lets go. [k2] Now the second order reads the card, and there's nothing on it. [k3] And it's the same for the rest. The check and the save have become one step. [k4] The exam likes this one, because checking the input sounds like a good answer to everything. [k5] Here, it finds nothing. If Panda matches its gift card sales to the card balances at the end of the month, it'll find the $400. But the boxes will be gone.

## It believes that it's new (replay)

```screen
# It believes that this message is new
svg h=366
<g data-at="e1" data-fx="fade"><rect x="0" y="0" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="66" font-weight="500">From the warehouse</text><path class="gr" d="M40 96H460" /><text x="40" y="162">Order 10482 came back.</text><text x="40" y="226">Refund $60.</text></g><icon name="lock" x="440" y="208" size="52" /><text x="250" y="352" text-anchor="middle" class="ax">Monday</text></g>
<g data-at="e2" data-fx="fade" data-hide="1"><rect x="590" y="0" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="66" font-weight="500">From the warehouse</text><path class="gr" d="M630 96H1050" /><text x="630" y="162">Order 10482 came back.</text><text x="630" y="226">Refund $60.</text></g><icon name="lock" x="1030" y="208" size="52" /><text x="840" y="352" text-anchor="middle" class="ax">Tuesday</text></g>
<g data-at="e3" data-fx="fade" data-hide="1"><rect x="1180" y="0" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1220" y="66" font-weight="500">From the warehouse</text><path class="gr" d="M1220 96H1640" /><text x="1220" y="162">Order 10482 came back.</text><text x="1220" y="226">Refund $60.</text></g><icon name="lock" x="1620" y="208" size="52" /><text x="1430" y="352" text-anchor="middle" class="ax">Wednesday</text></g>
note @e4! Replay attack ;; ==@e5 Encryption doesn't help==
note @e6! The fix ;; Each message works once
```

One more. When a kettle comes back, the warehouse sends the shop a message. [e1] On Monday, it says that order 10482 came back, so refund $60. It's locked. Nobody can read it, and nobody can change it. [e2] On Tuesday, there's another one. [e3] And on Wednesday, another. How many kettles came back? [pause 2] One. Somebody recorded Monday's message, and sent it again. [e4] That's a replay attack. [e5] And notice that they never had to open it. They don't know what it says, and they don't care, so better encryption won't stop this. [e6] What stops it is a time on each message, or a code that only works once. It's like a movie ticket. Once it's been torn, it doesn't matter how real it is.

## Three more names (more)

```screen
# Three more names from the list
[left 68]
table Technique | <How to recognize it
- @m1 Mobile code | <Comes from elsewhere, runs on your device
- @m2 Covert channel | <Leaves by a path not meant for messages
- @m3 Return-oriented programming | <Reuses code that's already in memory
[right]
image sql-table-join 1:1 w=350
--- @m4
# You don't have to read the code to ask
svg h=294
<g data-at="m5" data-fx="fade"><icon name="user-search" x="224" y="0" size="150" /><text x="224" y="222" text-anchor="middle" font-weight="500" style="font-size:44px">The review</text><text x="224" y="278" text-anchor="middle" class="ax">Who reads new code first?</text></g>
<g data-at="m6" data-fx="fade"><icon name="keyboard" x="840" y="0" size="150" /><text x="840" y="222" text-anchor="middle" font-weight="500" style="font-size:44px">The test</text><text x="840" y="278" text-anchor="middle" class="ax">Who types the wrong thing?</text></g>
<g data-at="m7" data-fx="fade"><icon name="clock-alert" x="1456" y="0" size="150" /><text x="1456" y="222" text-anchor="middle" font-weight="500" style="font-size:44px">The log</text><text x="1456" y="278" text-anchor="middle" class="ax">Who noticed 9:17?</text></g>
```

There are three more names that you should recognize. [m1] Mobile code is code that comes from somewhere else, and runs on your device, like a script in a web page. [m2] A covert channel gets information out by a path that was never meant to carry a message. [m3] And return-oriented programming doesn't bring in any code of its own. It strings together pieces that are already in memory. You don't have to know how to do any of this. [m4] And if you're the auditor, you don't even have to read the code. [m5] You can ask who reviews it before it goes live. [m6] You can ask whether anybody has tested it, by typing in the wrong thing on purpose. [m7] And you can go back to 9:17 this morning, and ask who noticed.

## What did it believe? (recap)

```screen
# Four things that the shop took on trust
svg h=430
<g data-at="z1" data-fx="fade"><rect x="60" y="28" width="260" height="80" rx="8" fill="none" stroke="var(--text)" stroke-width="4" /><text x="86" y="82" style="font-family:'JetBrains Mono',monospace">10482</text><text x="190" y="186" text-anchor="middle" font-weight="500" style="font-size:44px">The text</text><text x="190" y="242" text-anchor="middle" class="ax">SQL injection</text><text x="190" y="288" text-anchor="middle" class="ax">Cross-site scripting</text></g>
<g data-at="z2" data-fx="fade"><rect x="483" y="42" width="42" height="56" rx="5" fill="none" stroke="var(--text)" stroke-width="3" /><rect x="530" y="42" width="42" height="56" rx="5" fill="none" stroke="var(--text)" stroke-width="3" /><rect x="577" y="42" width="42" height="56" rx="5" fill="none" stroke="var(--text)" stroke-width="3" /><rect x="624" y="42" width="42" height="56" rx="5" fill="none" stroke="var(--text)" stroke-width="3" /><rect x="671" y="42" width="42" height="56" rx="5" fill="var(--marker)" stroke="var(--text)" stroke-width="3" /><rect x="718" y="42" width="42" height="56" rx="5" fill="var(--marker)" stroke="var(--text)" stroke-width="3" /><text x="623" y="186" text-anchor="middle" font-weight="500" style="font-size:44px">The length</text><text x="623" y="242" text-anchor="middle" class="ax">Buffer overflow</text></g>
<g data-at="z3" data-fx="fade"><circle cx="947" cy="70" r="15" fill="var(--text)" /><circle cx="1167" cy="70" r="15" fill="var(--text)" /><path d="M977 70H1137" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 12" aria-hidden="true" /><text x="1057" y="186" text-anchor="middle" font-weight="500" style="font-size:44px">Two steps in order</text><text x="1057" y="242" text-anchor="middle" class="ax">Race condition</text></g>
<g data-at="z4" data-fx="fade"><icon name="mail" x="1430" y="20" size="100" /><icon name="mail" x="1550" y="20" size="100" /><text x="1490" y="186" text-anchor="middle" font-weight="500" style="font-size:44px">The date</text><text x="1490" y="242" text-anchor="middle" class="ax">Replay attack</text></g>
<path data-at="z5" data-fx="draw" data-d="0.6" d="M30 356H783" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="z5" data-fx="fade" data-hide="1"><text x="406" y="416" text-anchor="middle" font-weight="500">Input validation</text></g>
<path data-at="z6" data-fx="draw" data-d="0.6" d="M897 356H1217" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="z6" data-fx="fade" data-hide="1"><text x="1057" y="416" text-anchor="middle" font-weight="500">Make them one step</text></g>
<path data-at="z7" data-fx="draw" data-d="0.6" d="M1330 356H1650" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" /><g data-at="z7" data-fx="fade" data-hide="1"><text x="1490" y="416" text-anchor="middle" font-weight="500">Use each one once</text></g>
```

So when you get one of these, ask what the program believed. [z1] If it was the text, it's SQL injection when it goes to the database, and cross-site scripting when it goes to other people's browsers. [z2] If it was the length, it's a buffer overflow. [z3] If it was two steps, one right after the other, it's a race condition. [z4] And if it was the date, it's a replay. [z5] For these two, you check what comes in, and the exam calls that input validation. [z6] For a race, you make the two steps into one. [z7] And for a replay, each message works once.

## One from the book (question)

Here's one from the chapter. As you read it, ask where the script ends up running. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Follow the script to where it runs
[left 44]
note @n1 Where it was typed ;; In a comment
note @n2 Where it runs ;; In each customer's browser
note @n3 What comes after ;; Session hijacking
image tracker 1:1 w=260
[right]
answers
- @ok Cross-site scripting
- @y1 SQL injection ;; Goes to the database
- @y2 Buffer overflow ;; Nothing was too long
- @y3 Return-oriented programming ;; Brings no code of its own
```

[n1] Somebody typed it into a comment, [n2] and it runs in the browser of every customer who opens the page. [ok] So it's cross-site scripting. [y1] If you picked SQL injection, you saw that somebody typed something they shouldn't have, and that's true. But the database was never the target. [y2] Nothing here was too long, so nothing overflowed. [y3] And return-oriented programming uses code that's already there. This attacker brought a script. Then the script copies the thing that keeps each customer signed in, and somebody else uses it to pass for them. [n3] That part has a name, too. It's session hijacking.

## Where to go next (outro)

So the next time that a system says yes, ask it how it knows. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll leave the shop, and look at a real store. It's Target, in 2013. We'll follow one attack through six stages, and mark every place where somebody could've stopped it. [date] See you there.
