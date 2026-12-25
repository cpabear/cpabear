---
number: 1.5
title: Two companies, no paper: // EDI and blockchain
subtitle: How to trust a record that nobody signed
bear: high-five
question: MCQ-ISC-00035
links: Enterprise and Accounting Information Systems: the chapter, its practice questions, and a simulation
---

## Nobody was there (hook)

```screen
# An order came in, and nobody was there
svg h=650
<g data-at="a1" data-fx="fade"><text x="210" y="636" text-anchor="middle">Was it real?</text></g><g data-at="a2" data-fx="fade"><text x="840" y="636" text-anchor="middle">Did it come only once?</text></g><g data-at="a3" data-fx="fade"><text x="1470" y="636" text-anchor="middle">Did one go missing?</text></g>
<building x="0" y="60" width="420" height="400" /><building x="1260" y="60" width="420" height="400" /><icon name="moon" x="840" y="0" size="96" class="gray" /><text x="840" y="150" text-anchor="middle">2:14 a.m.</text>
<rect x="66" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="170" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="274" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="66" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="170" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="274" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1326" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1430" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1534" y="190" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1326" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1430" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><rect x="1534" y="310" width="80" height="76" rx="4" fill="var(--ahead)" /><g data-at="inn" data-fx="fade" data-hide="1"><rect x="1430" y="190" width="80" height="76" rx="4" style="fill:var(--marker)" /></g>
<text x="210" y="526" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="1470" y="526" text-anchor="middle" font-weight="500">Grizzly Inc.</text>
<road y="330" from="450" to="1230" around="840" class="green" data-at="go" /><g data-at="go" data-fx="fade"><icon name="file-text" x="840" y="292" size="76" class="green" /><text x="840" y="420" text-anchor="middle">40 tents</text></g>
```

It's 2:14 in the morning. The lights are off at Polar Inc., and they're off at Grizzly Inc. too. [go] And an order for 40 tents goes from one to the other. By 2:15, it's been checked, it's been answered, and [inn] it's in Grizzly's system as a sales order. Nobody typed it. Nobody signed it. Nobody was awake. A few months later, an auditor asks Grizzly for the customer's purchase order. There isn't one, at least not on paper. So [a1] how do you know that the order was real? [a2] How do you know that it only came once? [a3] And how would you ever notice one that didn't come at all? [title] In this video, we'll look at two ways for companies to share records without paper, and what has to be checked in each.

## Computer to computer (edi)

```screen
# The two systems write to each other
svg h=650
<building x="0" y="0" width="240" height="540" /><building x="1440" y="0" width="240" height="540" /><text x="120" y="330" text-anchor="middle" font-weight="500">Polar</text><text x="1560" y="330" text-anchor="middle" font-weight="500">Grizzly</text>
<g data-at="d1" data-fx="fade"><text x="840" y="66" text-anchor="middle">Purchase order</text></g><road y="92" from="290" to="1390" class="green" data-at="d1" />
<g data-at="d2" data-fx="fade"><text x="840" y="172" text-anchor="middle">Acknowledgment</text></g><road y="198" from="1390" to="290" class="green" data-at="d2" />
<g data-at="d3" data-fx="fade"><text x="840" y="278" text-anchor="middle">Shipping notice</text></g><road y="304" from="1390" to="290" class="green" data-at="d3" />
<g data-at="d4" data-fx="fade"><text x="840" y="384" text-anchor="middle">Invoice</text></g><road y="410" from="1390" to="290" class="green" data-at="d4" />
<g data-at="d5" data-fx="fade"><text x="840" y="490" text-anchor="middle">Payment details</text></g><road y="516" from="290" to="1390" class="green" data-at="d5" />
<g data-at="van" data-fx="fade"><text x="693" y="626" text-anchor="end">Over the internet,</text></g><g data-at="van2" data-fx="fade"><text x="705" y="626">or through a value-added network</text></g>
```

The first way is electronic data interchange, or {EDI|E D I}. Two companies agree on a standard format, so that one's computer can read what the other one's computer sends. [d1] Polar's system sends a purchase order. [d2] Grizzly's sends back an acknowledgment, which says, we got it. [d3] Then a notice when the tents ship. [d4] Then the invoice. [d5] And Polar's system sends the details of the payment. Nobody types any of it again, so it's fast, and nobody gets a digit wrong. [van] Some companies send it straight over the internet. [van2] Others use a value-added network, which works a bit like a post office. It takes the message, holds it, and passes it along when the other side's ready.

## Three things that can go wrong (three)

```screen
# Eight went out. What happened to them?
svg h=640
<text x="0" y="56" font-weight="500">Polar sent</text><icon name="file-text" x="346" y="0" size="84" /><text x="346" y="124" text-anchor="middle" class="sm">7731</text><icon name="file-text" x="498" y="0" size="84" /><text x="498" y="124" text-anchor="middle" class="sm">7732</text><icon name="file-text" x="650" y="0" size="84" /><text x="650" y="124" text-anchor="middle" class="sm">7733</text><icon name="file-text" x="802" y="0" size="84" /><text x="802" y="124" text-anchor="middle" class="sm">7734</text><icon name="file-text" x="954" y="0" size="84" /><text x="954" y="124" text-anchor="middle" class="sm">7735</text><icon name="file-text" x="1106" y="0" size="84" /><text x="1106" y="124" text-anchor="middle" class="sm">7736</text><icon name="file-text" x="1258" y="0" size="84" /><text x="1258" y="124" text-anchor="middle" class="sm">7737</text><icon name="file-text" x="1410" y="0" size="84" /><text x="1410" y="124" text-anchor="middle" class="sm">7738</text>
<text x="0" y="266" font-weight="500">Grizzly got</text><g data-at="got" data-fx="fade"><icon name="file-text" x="346" y="210" size="84" /><text x="346" y="334" text-anchor="middle" class="sm">7731</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="498" y="210" size="84" /><text x="498" y="334" text-anchor="middle" class="sm">7732</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="650" y="210" size="84" /><text x="650" y="334" text-anchor="middle" class="sm">7733</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="954" y="210" size="84" /><text x="954" y="334" text-anchor="middle" class="sm">7735</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="1064" y="210" size="84" /><text x="1102" y="334" text-anchor="middle" class="sm">7736</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="1258" y="210" size="84" /><text x="1258" y="334" text-anchor="middle" class="sm">7737</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="1410" y="210" size="84" /><text x="1410" y="334" text-anchor="middle" class="sm">7738</text></g><g data-at="got" data-fx="fade"><icon name="file-text" x="1140" y="210" size="84" /></g><g data-at="got" data-fx="fade"><icon name="file-text" x="1562" y="210" size="84" /><text x="1562" y="334" text-anchor="middle" class="sm">4410</text></g>
<g data-at="s1" data-fx="fade" data-hide="1"><circle cx="1606" cy="214" r="24" fill="var(--quiet)" /><path d="M1596.9 204.9L1615.1 223.1M1615.1 204.9L1596.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g><g data-at="s2" data-fx="fade" data-hide="1"><circle cx="1182" cy="214" r="24" fill="var(--quiet)" /><path d="M1172.9 204.9L1191.1 223.1M1191.1 204.9L1172.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="s3" data-fx="fade" data-hide="1"><icon name="file-text" x="802" y="210" size="84" class="gray" /><rect x="755" y="325" width="94" height="16" fill="var(--marker)" /><text x="802" y="334" text-anchor="middle" class="sm">7734</text></g>
<g data-at="s1" data-fx="fade" data-hide="1"><text x="0" y="530" font-weight="500">From a stranger</text></g><g data-at="s1b" data-fx="fade" data-hide="1"><text x="0" y="582">Check who sent it</text></g>
<g data-at="s2" data-fx="fade" data-hide="1"><text x="590" y="530" font-weight="500">Sent twice</text></g><g data-at="s2b" data-fx="fade" data-hide="1"><text x="590" y="582">Reject a number you have</text></g>
<g data-at="s3" data-fx="fade" data-hide="1"><text x="1180" y="530" font-weight="500">Never arrived</text></g><g data-at="s3b" data-fx="fade" data-hide="1"><text x="1180" y="582">Compare 8 sent with 7</text></g>
```

Here's one night. Polar sent eight orders, numbered 7731 to 7738. [got] And here's what Grizzly's system got. Three things are wrong. See if you can find them. [pause 3] [s1] First, the last one isn't Polar's. It came from somebody that Grizzly's never heard of. [s1b] So the system has to check who's sending, and compare every order with the customer list and the price list. [s2] Second, 7736 is there twice. If Grizzly ships both, Polar gets 80 tents. [s2b] So the system turns away a number that it already has. [s3] And third, 7734 isn't there. That's the hard one, because there's nothing to look at. You can check every order that came in, and they'd all be fine. [s3b] You find it by comparing what was sent with what arrived. Polar says eight. Grizzly's got seven good ones. So one's missing. And Polar never got an acknowledgment for it, either.

## What takes the place of the paper (log)

```screen
# The log takes the place of the paper
[left 50]
doc Grizzly's log ;; Order 7733
- @g1 2:14 Order received | Polar
- @g2 2:14 Customer and price | OK
- @g3 2:15 Acknowledgment | Sent
- @g4 2:15 Sales order | Created
[right]
list plain
- @h1 Before the first order ;; Both sides sign an agreement
- @h2 Every message ;; Each side proves who it is
- @h3 On the way ;; Encrypted, so it stays private
```

So what do you show the auditor? You show the log. [g1] It says when the order came in, and who it came from. [g2] It says that the customer and the price were checked. [g3] It says that the answer went back, [g4] and that a sales order was made. It has to log both directions, what came in and what went out. And some of the protection comes earlier than that. [h1] Before the first order, the two companies sign a trading partner agreement, which says who's responsible for what. [h2] Each side proves who it is. [h3] And the messages are encrypted, so that nobody can read them or quietly change them on the way.

## A chain of fingerprints (chain)

```screen
# Change one block, and the next one gives you away
svg h=600
<rect x="0" y="0" width="340" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="bk" data-fx="fade"><text x="36" y="68" font-weight="500">Block 1</text><text x="36" y="126">40 tents</text></g><g data-at="pre" data-fx="fade"><text x="36" y="208" class="ax sm">Block before</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="36" y="256">0000</text></g></g><g data-at="own" data-fx="fade"><text x="36" y="332" class="ax sm">Fingerprint</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="36" y="380">c8fc</text></g></g>
<rect x="447" y="0" width="340" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="bk" data-fx="fade"><text x="483" y="68" font-weight="500">Block 2</text><text x="483" y="126">$250</text></g><g data-at="pre" data-fx="fade"><text x="483" y="208" class="ax sm">Block before</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="483" y="256">c8fc</text></g></g><g data-at="own" data-fx="fade"><text x="483" y="332" class="ax sm">Fingerprint</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="483" y="380">ce13</text></g></g>
<g data-at="pre" data-fx="fade"><icon name="link" x="394" y="190" size="60" /></g>
<rect x="893" y="0" width="340" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="bk" data-fx="fade"><text x="929" y="68" font-weight="500">Block 3</text><text x="929" y="126">Shipped</text></g><g data-at="pre" data-fx="fade"><text x="929" y="208" class="ax sm">Block before</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="929" y="256">ce13</text></g></g><g data-at="own" data-fx="fade"><text x="929" y="332" class="ax sm">Fingerprint</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="929" y="380">1050</text></g></g>
<g data-at="pre" data-fx="fade"><icon name="link" x="840" y="190" size="60" /></g>
<rect x="1340" y="0" width="340" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="bk" data-fx="fade"><text x="1376" y="68" font-weight="500">Block 4</text><text x="1376" y="126">Delivered</text></g><g data-at="pre" data-fx="fade"><text x="1376" y="208" class="ax sm">Block before</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1376" y="256">1050</text></g></g><g data-at="own" data-fx="fade"><text x="1376" y="332" class="ax sm">Fingerprint</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1376" y="380">536d</text></g></g>
<g data-at="pre" data-fx="fade"><icon name="link" x="1287" y="190" size="60" /></g>
<g data-at="chg" data-fx="fade" data-hide="1"><path d="M479 114H567" stroke="var(--quiet)" stroke-width="4" /><rect x="576" y="117" width="90" height="16" style="fill:var(--marker)" /><text x="581" y="126">$205</text></g>
<g data-at="chg2" data-fx="fade" data-hide="1"><path d="M479 368H573" stroke="var(--quiet)" stroke-width="4" /><rect x="586" y="371" width="96" height="16" style="fill:var(--marker)" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="591" y="380">86b0</text></g></g>
<g data-at="brk" data-fx="fade" data-hide="1"><circle cx="840" cy="220" r="34" fill="var(--quiet)" /><path d="M827.1 207.1L852.9 232.9M852.9 207.1L827.1 232.9" stroke="#ffffff" stroke-width="6.8" stroke-linecap="round" /></g>
<g data-at="redo" data-fx="fade" data-hide="1"><path d="M925 244H1019" stroke="var(--quiet)" stroke-width="4" /><rect x="1032" y="247" width="96" height="16" style="fill:var(--marker)" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1037" y="256">86b0</text></g></g>
<g data-at="redo+0.5" data-fx="fade" data-hide="1"><path d="M925 368H1019" stroke="var(--quiet)" stroke-width="4" /><rect x="1032" y="371" width="96" height="16" style="fill:var(--marker)" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1037" y="380">1127</text></g></g>
<g data-at="redo+0.3" data-fx="fade" data-hide="1"><rect x="801" y="180" width="80" height="80" fill="#ffffff" /><icon name="link" x="840" y="190" size="60" /></g><g data-at="redo+1" data-fx="fade" data-hide="1"><circle cx="1287" cy="220" r="34" fill="var(--quiet)" /><path d="M1274.1 207.1L1299.9 232.9M1299.9 207.1L1274.1 232.9" stroke="#ffffff" stroke-width="6.8" stroke-linecap="round" /></g>
<g data-at="end4" data-fx="fade"><text x="0" y="540" font-weight="500">Every fix breaks the next one</text></g>
```

The other way to share records is a blockchain. Instead of sending messages back and forth, the companies share one ledger. [bk] The entries go into blocks. Here are four, for one shipment. [own] Each block gets a fingerprint, which is made from what's in it. The real name for it is a hash. [pre] And each block also carries the fingerprint of the block before. That's what makes it a chain. [chg] So say that somebody goes back to block 2, and changes $250 to $205. [chg2] The contents are different, so the fingerprint's different. [brk] But block 3 still has the old one written in it. They don't match. [redo] What if they fix block 3 as well? Then block 3's own fingerprint changes, and now block 4 doesn't match. [end4] Every fix breaks the next one.

## Everybody has a copy (copies)

```screen
# You can't quietly change your own copy
svg h=600
<g data-at="n1" data-fx="fade"><icon name="store" x="44" y="10" size="84" /><text x="130" y="67">Polar</text></g><g data-at="n1" data-fx="fade"><rect x="460" y="10" width="72" height="88" rx="6" fill="var(--building)" /><path d="M532 54h32" stroke="var(--ahead)" stroke-width="8" /><rect x="564" y="10" width="72" height="88" rx="6" fill="var(--building)" /><path d="M636 54h32" stroke="var(--ahead)" stroke-width="8" /><rect x="668" y="10" width="72" height="88" rx="6" fill="var(--building)" /><path d="M740 54h32" stroke="var(--ahead)" stroke-width="8" /><rect x="772" y="10" width="72" height="88" rx="6" fill="var(--building)" /></g>
<g data-at="n2" data-fx="fade"><icon name="tent-tree" x="44" y="170" size="84" /><text x="130" y="227">Grizzly</text></g><g data-at="n2" data-fx="fade"><rect x="460" y="170" width="72" height="88" rx="6" fill="var(--building)" /><path d="M532 214h32" stroke="var(--ahead)" stroke-width="8" /><rect x="564" y="170" width="72" height="88" rx="6" fill="var(--building)" /><path d="M636 214h32" stroke="var(--ahead)" stroke-width="8" /><rect x="668" y="170" width="72" height="88" rx="6" fill="var(--building)" /><path d="M740 214h32" stroke="var(--ahead)" stroke-width="8" /><rect x="772" y="170" width="72" height="88" rx="6" fill="var(--building)" /></g>
<g data-at="n3" data-fx="fade"><icon name="truck" x="44" y="330" size="84" /><text x="130" y="387">The shipper</text></g><g data-at="n3" data-fx="fade"><rect x="460" y="330" width="72" height="88" rx="6" fill="var(--building)" /><path d="M532 374h32" stroke="var(--ahead)" stroke-width="8" /><rect x="564" y="330" width="72" height="88" rx="6" fill="var(--building)" /><path d="M636 374h32" stroke="var(--ahead)" stroke-width="8" /><rect x="668" y="330" width="72" height="88" rx="6" fill="var(--building)" /><path d="M740 374h32" stroke="var(--ahead)" stroke-width="8" /><rect x="772" y="330" width="72" height="88" rx="6" fill="var(--building)" /></g>
<g data-at="odd" data-fx="fade" data-hide="1"><rect x="564" y="170" width="72" height="88" rx="6" style="fill:var(--marker)" /><circle cx="636" cy="176" r="24" fill="var(--quiet)" /><path d="M626.9 166.9L645.1 185.1M645.1 166.9L626.9 185.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="con" data-fx="fade"><text x="1010" y="66" font-weight="500">Consensus mechanism</text><text x="1010" y="118">Rules for agreeing on a block</text></g><g data-at="pub" data-fx="fade"><text x="1010" y="226" font-weight="500">Public</text><text x="1010" y="278">Anybody can join</text></g><g data-at="prv" data-fx="fade"><text x="1010" y="386" font-weight="500">Private, or permissioned</text><text x="1010" y="438">Only approved members</text></g>
<g data-at="smart" data-fx="fade"><text x="0" y="566" font-weight="500">Smart contract</text><text x="290" y="566">Pays by itself when the shipment is recorded</text></g>
```

And there's more in the way. [n1] Polar has a copy of the whole chain, [n2] Grizzly has one, [n3] and so does the shipping company. [odd] So if Grizzly's doesn't match the other two, everybody can see which one is odd. [con] And how does a new block get in? The network has rules for agreeing that it's good, and that's called the consensus mechanism. [pub] On a public blockchain, anybody can join in. [prv] On a private one, which is also called permissioned, only approved members can. That would suit these three companies. [smart] And some of them can run a smart contract, which does something by itself when a condition is met. The shipment's recorded, so the payment goes out.

## What it can't tell you (limits)

```screen
# It shows that nobody changed it, not that it was true
[left 46]
image counting-the-truck 4:3 ;; A warehouse worker with a clipboard counts boxes of tents in the back of an open truck
[right]
table tight Tents | Count
- @m1 On the chain | 40
- @m2 (hl@m2+0.6) In the truck | 38
list
- @q1 Is it complete and accurate?
- @q2 Does it agree with the ledger?
- @q3 Who holds the keys?
```

So is a blockchain always right? No. It's good at one thing. It shows that nobody changed an entry after it went in. [m1] If somebody records 40 tents, [m2] and there are 38 in the truck, then the chain says 40 forever, in every copy. And Grizzly still has to keep books of its own. So for the exam, treat it like any other system that's connected to the ledger. [q1] Is what comes from it complete and accurate? [q2] Does somebody compare it with the ledger? [q3] And who holds the private keys? A private key is what lets you approve a transaction. Whoever has the key can sign as you.

## Which control finds what (recap)

```screen
# Match the control to the problem
recap
- @r1 A stranger's order | Check who sent it
- @r2 The same order twice | Reject a repeated number
- @r3 An order that never came | Compare the counts
- @r4 A changed block | The fingerprints don't match
- @r5 A block that was never true | Compare it with the real thing
```

Let's match them up. [r1] A stranger's order gets stopped by checking who sent it. [r2] The same order twice gets stopped by its number. [r3] An order that never came shows up when you compare the counts. [r4] A block that somebody changed doesn't match the next one. [r5] And a block that was never true in the first place? You have to go and look at the real thing.

## One from the book (question)

Here's one from the chapter. Bear Co. gets its orders by {EDI|E D I}, and the controller has one worry. An order could get lost on the way, and nobody would know. Four controls are listed, and all four are good ones. Only one of them finds a lost order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# All four are good, and one finds a lost order
[left 46]
table tight Control | <What it's for
- @c1 Encrypt | <Keeps it private
- @c2 Check the order | <Finds a bad one
- @c3 Sign an agreement | <Says who does what
- @c4 (hl@c4+0.6) Compare the counts | <Finds a lost one
[right]
answers
- @x1 Encrypting each transmission between Bear and its trading partners ;; Private, but still lost
- @ok Comparing the daily count of orders received with the count customers sent
- @x2 Checking each incoming order against the customer master file and approved price list ;; It has to arrive first
- @x3 Signing a trading partner agreement that sets out each party's duties ;; It doesn't look for anything
```

Ask what each one is for. [c1] Encryption keeps people from reading the order or changing it on the way. [x1] A lost order could be perfectly encrypted. [c2] Checking each order against the customer list and the price list finds bad orders. [x2] But it only works on orders that arrive. [c3] The agreement says who's responsible for what. [x3] It's a good thing to have, but it doesn't find a particular order. [c4] And the last one compares two numbers. The customers say how many they sent, and Bear says how many it got. [ok] If one's missing, Bear's number is lower. It's the only one of the four that would notice something that isn't there.

## Where to go next (outro)

So when there's no paper, look for the count, the log, and the keys. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we'll stay inside one company. A bad record's about to go in, and we'll see which check stops it, and then how to notice when one goes missing between two steps. [date] See you there.
