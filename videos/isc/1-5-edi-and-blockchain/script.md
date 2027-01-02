---
number: 1.5
title: Two companies, no paper: // EDI and blockchain
subtitle: How to trust a record that nobody signed
bear: high-five
spoken: shine
links: Enterprise and Accounting Information Systems: the chapter, its practice questions, and a simulation
---

## Nobody was there (hook)

```screen
# Two ways to do business __@ti1 without any paper__
buckets h=230
- @e1 ![envelope] __@e1b* Electronic data // interchange__ (EDI) ;; Their computers __@e2 send each // other messages__
- @b1 ![ledger] __@b1b* Blockchain__ ;; They all __@b2 share one ledger__
text @q Nobody signs anything, so __@q2=yellow how do you trust the record?__
--- @night
# An order came in, and __@ti2 nobody was there__
svg h=520
<building x="0" y="40" width="400" height="360" /><building x="1180" y="40" width="400" height="360" />
<rect x="62" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="164" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="266" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="62" y="260" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="164" y="260" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="266" y="260" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1242" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1344" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1446" y="150" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1242" y="260" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1344" y="260" width="72" height="68" rx="4" fill="var(--ahead)" /><rect x="1446" y="260" width="72" height="68" rx="4" fill="var(--ahead)" />
<g data-at="inn" data-fx="fade" data-hide="1"><rect x="1344" y="150" width="72" height="68" rx="4" style="fill:var(--marker)" /></g>
<text x="200" y="466" text-anchor="middle" font-weight="500" data-at="off1" hl="off1">Polar Inc.</text><text x="1380" y="466" text-anchor="middle" font-weight="500" data-at="off2" hl="off2">Grizzly Inc.</text>
<picture name="moon" x="790" y="130" width="130" height="130" /><text x="790" y="184" text-anchor="middle" data-at="night" hl="night">2:14 a.m.</text>
<road y="290" from="430" to="1150" around="790" class="green" data-at="go" /><g data-at="go" data-fx="fade"><icon name="file-text" x="790" y="252" size="76" class="green" /></g><text x="790" y="384" text-anchor="middle" data-at="go" hl="go2">An order for 40 tents</text>
<text x="790" y="466" text-anchor="middle" data-at="done!" hl="done">2:15 a.m. Checked and answered</text>
--- @aud
# The auditor asks for the paper, and __@none=yellow there is none__
[left 38]
image audit 1:1 w=440
[right]
text @ask The auditor asks for __@ask2 the customer's purchase order__
list numbers
- @a1 Was the order __@a1b real?__
- @a2 Did it come __@a2b only once?__
- @a3 Did one __@a3b never come at all?__
```

Two companies can do business all day long [ti1] without any paper. There are two ways to do it. One is [e1] [e1b] electronic data interchange, or {EDI|E D I}, where [e2] their computers send each other messages. The other is [b1] [b1b] a blockchain, where [b2] they all share one ledger. [q] Nobody signs anything in either one. So [q2] how do you trust the record? [pause 0.8] [night] It's 2:14 in the morning. The lights are off [off1] at Polar Inc., and they're off [off2] at Grizzly Inc. too. [go] And an order for [go2] 40 tents goes from one to the other. By [done] 2:15, it's been checked, it's been answered, and [inn] it's in Grizzly's system as a sales order. Nobody typed it. Nobody signed it. [ti2] Nobody was awake. [aud] A few months later, [ask] an auditor asks Grizzly for [ask2] the customer's purchase order. [none] There isn't one, at least not on paper. So [a1] how do you know that the order was [a1b] real? [a2] How do you know that it [a2b] only came once? [a3] And how would you ever notice one that [a3b] didn't come at all? [title] In this video, we'll look at [edi] two ways for companies to [chain] share records without paper, and [limits] what has to be checked in each.

## Computer to computer (edi)

```screen
# __@ti1* Electronic data interchange__ (EDI)
[left 42]
image handshake 1:1 w=520
[right]
list plain
- @f1 Two companies __@f1b agree on a standard format__
- @f2 So one's computer __@f2b can read what the other's sends__
--- @d1
# One sale, and __@ti2 nobody types it twice__
svg h=560
<building x="0" y="0" width="250" height="540" /><building x="1330" y="0" width="250" height="540" /><text x="125" y="290" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="125" y="340" text-anchor="middle" class="ax">Buys</text><text x="1455" y="290" text-anchor="middle" font-weight="500">Grizzly Inc.</text><text x="1455" y="340" text-anchor="middle" class="ax">Sells</text>
<text x="790" y="56" text-anchor="middle" data-at="d1" hl="d1b">Purchase order</text><road y="84" from="300" to="1280" class="green" data-at="d1" />
<text x="790" y="162" text-anchor="middle" data-at="d2" hl="d2b">Acknowledgment: we got it</text><road y="190" from="1280" to="300" class="green" data-at="d2" />
<text x="790" y="268" text-anchor="middle" data-at="d3" hl="d3b">Shipping notice</text><road y="296" from="1280" to="300" class="green" data-at="d3" />
<text x="790" y="374" text-anchor="middle" data-at="d4" hl="d4b">Invoice</text><road y="402" from="1280" to="300" class="green" data-at="d4" />
<text x="790" y="480" text-anchor="middle" data-at="d5" hl="d5b">Payment details</text><road y="508" from="300" to="1280" class="green" data-at="d5" />
--- @van
# How does __@van the message get there?__
buckets h=250
- @v1 ![network] __@v1b Over the internet__ ;; Straight to the other company
- @v2 ![postbox] __@v2b* Value-added network__ (VAN) ;; @v3 Takes it, __@v4 holds it, and // passes it along__
--- @gain
# Both companies __@gn save time__
buckets h=250
- @g1 ![invoice] Grizzly Inc. sells ;; It __@g1b gets paid sooner__
  - @g1c The __@g1d* order-to-cash__ cycle
- @g2 ![camp-gear] Polar Inc. buys ;; Its tents __@g2b come sooner__
  - @g2c The __@g2d* purchase-to-pay__ cycle
--- @man
# But a person __@ti3 used to look at every order__
[left 42]
image signing-no 1:1 w=500
[right]
list plain
- @m1 Somebody __@m1b read it__, and somebody __@m1c signed it__
- @m2 Take that away, and __@m2b=yellow a mistake goes straight through__
- @m3 So __@m3b the system has to do the checking__
```

The first way is [ti1] electronic data interchange, or {EDI|E D I}. Two companies [f1] [f1b] agree on a standard format, so that [f2] one's computer can [f2b] read what the other one's computer sends. [d1] Polar's system sends [d1b] a purchase order. [d2] Grizzly's sends back [d2b] an acknowledgment, which says, we got it. [d3] Then [d3b] a notice when the tents ship. [d4] Then [d4b] the invoice. [d5] And Polar's system sends [d5b] the details of the payment. [ti2] Nobody types any of it again, so it's fast, and nobody gets a digit wrong. [van] Some companies send it [v1] straight [v1b] over the internet. [v2] Others use a [v2b] value-added network, which works a bit like a post office. [v3] It takes the message, [v4] holds it, and passes it along when the other side's ready. [pause 0.8] [gain] So both sides [gn] save time. [g1] Grizzly can ship and bill sooner, so it [g1b] gets paid sooner. From the order to the money in the bank, that's called [g1c] [g1d] the order-to-cash cycle. [g2] And for Polar, the tents [g2b] come sooner. Its side, from the order to the payment, is [g2c] [g2d] the purchase-to-pay cycle. [man] But the old way had one good thing about it. [ti3] A person looked at every order. [m1] Somebody [m1b] read it, and somebody [m1c] signed it. [m2] Take that person away, and [m2b] a mistake goes straight through. [m3] So now [m3b] the system has to do the checking.

## Three things that can go wrong (three)

```screen
# Eight went out. __@ti1 What came in?__
svg h=360
<text x="0" y="56" font-weight="500" hl="sent">Polar Inc. sent</text>
<icon name="file-text" x="330" y="0" size="84" /><text x="330" y="124" text-anchor="middle" class="sm" hl="num">7731</text>
<icon name="file-text" x="472" y="0" size="84" /><text x="472" y="124" text-anchor="middle" class="sm">7732</text>
<icon name="file-text" x="614" y="0" size="84" /><text x="614" y="124" text-anchor="middle" class="sm">7733</text>
<icon name="file-text" x="756" y="0" size="84" /><text x="756" y="124" text-anchor="middle" class="sm">7734</text>
<icon name="file-text" x="898" y="0" size="84" /><text x="898" y="124" text-anchor="middle" class="sm">7735</text>
<icon name="file-text" x="1040" y="0" size="84" /><text x="1040" y="124" text-anchor="middle" class="sm">7736</text>
<icon name="file-text" x="1182" y="0" size="84" /><text x="1182" y="124" text-anchor="middle" class="sm">7737</text>
<icon name="file-text" x="1324" y="0" size="84" /><text x="1324" y="124" text-anchor="middle" class="sm" hl="num">7738</text>
<text x="0" y="266" font-weight="500" data-at="got" data-fx="fade">Grizzly Inc. got</text>
<g data-at="got" data-fx="fade"><icon name="file-text" x="330" y="210" size="84" /><text x="330" y="334" text-anchor="middle" class="sm">7731</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="472" y="210" size="84" /><text x="472" y="334" text-anchor="middle" class="sm">7732</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="614" y="210" size="84" /><text x="614" y="334" text-anchor="middle" class="sm">7733</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="898" y="210" size="84" /><text x="898" y="334" text-anchor="middle" class="sm">7735</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="1000" y="210" size="84" /><icon name="file-text" x="1080" y="210" size="84" /><text x="1040" y="334" text-anchor="middle" class="sm">7736</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="1182" y="210" size="84" /><text x="1182" y="334" text-anchor="middle" class="sm">7737</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="1324" y="210" size="84" /><text x="1324" y="334" text-anchor="middle" class="sm">7738</text></g>
<g data-at="got" data-fx="fade"><icon name="file-text" x="1490" y="210" size="84" /><text x="1490" y="334" text-anchor="middle" class="sm">4410</text></g>
--- @s1
# First, __@ti2=yellow an order from a stranger__
svg h=560
<text x="0" y="56" font-weight="500">Polar Inc. sent</text>
<icon name="file-text" x="330" y="0" size="84" /><text x="330" y="124" text-anchor="middle" class="sm">7731</text>
<icon name="file-text" x="472" y="0" size="84" /><text x="472" y="124" text-anchor="middle" class="sm">7732</text>
<icon name="file-text" x="614" y="0" size="84" /><text x="614" y="124" text-anchor="middle" class="sm">7733</text>
<icon name="file-text" x="756" y="0" size="84" /><text x="756" y="124" text-anchor="middle" class="sm">7734</text>
<icon name="file-text" x="898" y="0" size="84" /><text x="898" y="124" text-anchor="middle" class="sm">7735</text>
<icon name="file-text" x="1040" y="0" size="84" /><text x="1040" y="124" text-anchor="middle" class="sm">7736</text>
<icon name="file-text" x="1182" y="0" size="84" /><text x="1182" y="124" text-anchor="middle" class="sm">7737</text>
<icon name="file-text" x="1324" y="0" size="84" /><text x="1324" y="124" text-anchor="middle" class="sm">7738</text>
<text x="0" y="266" font-weight="500">Grizzly Inc. got</text>
<g><icon name="file-text" x="330" y="210" size="84" /><text x="330" y="334" text-anchor="middle" class="sm">7731</text></g>
<g><icon name="file-text" x="472" y="210" size="84" /><text x="472" y="334" text-anchor="middle" class="sm">7732</text></g>
<g><icon name="file-text" x="614" y="210" size="84" /><text x="614" y="334" text-anchor="middle" class="sm">7733</text></g>
<g><icon name="file-text" x="898" y="210" size="84" /><text x="898" y="334" text-anchor="middle" class="sm">7735</text></g>
<g><icon name="file-text" x="1000" y="210" size="84" /><icon name="file-text" x="1080" y="210" size="84" /><text x="1040" y="334" text-anchor="middle" class="sm">7736</text></g>
<g><icon name="file-text" x="1182" y="210" size="84" /><text x="1182" y="334" text-anchor="middle" class="sm">7737</text></g>
<g><icon name="file-text" x="1324" y="210" size="84" /><text x="1324" y="334" text-anchor="middle" class="sm">7738</text></g>
<g><icon name="file-text" x="1490" y="210" size="84" /><text x="1490" y="334" text-anchor="middle" class="sm" hl="str=yellow">4410</text></g>
<g data-at="str" data-fx="fade" data-hide="1"><circle cx="1534" cy="214" r="24" fill="var(--quiet)" /><path d="M1524.9 204.9L1543.1 223.1M1543.1 204.9L1524.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<text x="0" y="450" font-weight="500" data-at="s1b">Stop it</text><text x="430" y="450" data-at="s1b" hl="s1c">Check who is sending it</text>
<text x="430" y="520" data-at="s1d" hl="s1d">Compare it with the customer list and the price list</text>
--- @s2
# Second, __@ti3=yellow the same order twice__
svg h=560
<text x="0" y="56" font-weight="500">Polar Inc. sent</text>
<icon name="file-text" x="330" y="0" size="84" /><text x="330" y="124" text-anchor="middle" class="sm">7731</text>
<icon name="file-text" x="472" y="0" size="84" /><text x="472" y="124" text-anchor="middle" class="sm">7732</text>
<icon name="file-text" x="614" y="0" size="84" /><text x="614" y="124" text-anchor="middle" class="sm">7733</text>
<icon name="file-text" x="756" y="0" size="84" /><text x="756" y="124" text-anchor="middle" class="sm">7734</text>
<icon name="file-text" x="898" y="0" size="84" /><text x="898" y="124" text-anchor="middle" class="sm">7735</text>
<icon name="file-text" x="1040" y="0" size="84" /><text x="1040" y="124" text-anchor="middle" class="sm">7736</text>
<icon name="file-text" x="1182" y="0" size="84" /><text x="1182" y="124" text-anchor="middle" class="sm">7737</text>
<icon name="file-text" x="1324" y="0" size="84" /><text x="1324" y="124" text-anchor="middle" class="sm">7738</text>
<text x="0" y="266" font-weight="500">Grizzly Inc. got</text>
<g><icon name="file-text" x="330" y="210" size="84" /><text x="330" y="334" text-anchor="middle" class="sm">7731</text></g>
<g><icon name="file-text" x="472" y="210" size="84" /><text x="472" y="334" text-anchor="middle" class="sm">7732</text></g>
<g><icon name="file-text" x="614" y="210" size="84" /><text x="614" y="334" text-anchor="middle" class="sm">7733</text></g>
<g><icon name="file-text" x="898" y="210" size="84" /><text x="898" y="334" text-anchor="middle" class="sm">7735</text></g>
<g><icon name="file-text" x="1000" y="210" size="84" /><icon name="file-text" x="1080" y="210" size="84" /><text x="1040" y="334" text-anchor="middle" class="sm" hl="dup=yellow">7736</text></g>
<g><icon name="file-text" x="1182" y="210" size="84" /><text x="1182" y="334" text-anchor="middle" class="sm">7737</text></g>
<g><icon name="file-text" x="1324" y="210" size="84" /><text x="1324" y="334" text-anchor="middle" class="sm">7738</text></g>
<g><icon name="file-text" x="1490" y="210" size="84" /><text x="1490" y="334" text-anchor="middle" class="sm">4410</text></g>
<g><circle cx="1534" cy="214" r="24" fill="var(--quiet)" /><path d="M1524.9 204.9L1543.1 223.1M1543.1 204.9L1524.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="dup" data-fx="fade" data-hide="1"><circle cx="1124" cy="214" r="24" fill="var(--quiet)" /><path d="M1114.9 204.9L1133.1 223.1M1133.1 204.9L1114.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<text x="0" y="450" font-weight="500" data-at="ten">If both ship</text><text x="430" y="450" data-at="ten" hl="ten=yellow">Polar Inc. gets 80 tents, and it wanted 40</text>
<text x="0" y="520" font-weight="500" data-at="s2b">Stop it</text><text x="430" y="520" data-at="s2b" hl="s2c">Turn away a number you already have</text>
--- @s3
# Third, __@ti4=yellow one that never arrived__
svg h=560
<text x="0" y="56" font-weight="500">Polar Inc. sent</text>
<icon name="file-text" x="330" y="0" size="84" /><text x="330" y="124" text-anchor="middle" class="sm">7731</text>
<icon name="file-text" x="472" y="0" size="84" /><text x="472" y="124" text-anchor="middle" class="sm">7732</text>
<icon name="file-text" x="614" y="0" size="84" /><text x="614" y="124" text-anchor="middle" class="sm">7733</text>
<icon name="file-text" x="756" y="0" size="84" /><text x="756" y="124" text-anchor="middle" class="sm">7734</text>
<icon name="file-text" x="898" y="0" size="84" /><text x="898" y="124" text-anchor="middle" class="sm">7735</text>
<icon name="file-text" x="1040" y="0" size="84" /><text x="1040" y="124" text-anchor="middle" class="sm">7736</text>
<icon name="file-text" x="1182" y="0" size="84" /><text x="1182" y="124" text-anchor="middle" class="sm">7737</text>
<icon name="file-text" x="1324" y="0" size="84" /><text x="1324" y="124" text-anchor="middle" class="sm">7738</text>
<text x="0" y="266" font-weight="500">Grizzly Inc. got</text>
<g><icon name="file-text" x="330" y="210" size="84" /><text x="330" y="334" text-anchor="middle" class="sm">7731</text></g>
<g><icon name="file-text" x="472" y="210" size="84" /><text x="472" y="334" text-anchor="middle" class="sm">7732</text></g>
<g><icon name="file-text" x="614" y="210" size="84" /><text x="614" y="334" text-anchor="middle" class="sm">7733</text></g>
<g><icon name="file-text" x="898" y="210" size="84" /><text x="898" y="334" text-anchor="middle" class="sm">7735</text></g>
<g><icon name="file-text" x="1000" y="210" size="84" /><icon name="file-text" x="1080" y="210" size="84" /><text x="1040" y="334" text-anchor="middle" class="sm">7736</text></g>
<g><icon name="file-text" x="1182" y="210" size="84" /><text x="1182" y="334" text-anchor="middle" class="sm">7737</text></g>
<g><icon name="file-text" x="1324" y="210" size="84" /><text x="1324" y="334" text-anchor="middle" class="sm">7738</text></g>
<g><icon name="file-text" x="1490" y="210" size="84" /><text x="1490" y="334" text-anchor="middle" class="sm">4410</text></g>
<g><circle cx="1534" cy="214" r="24" fill="var(--quiet)" /><path d="M1524.9 204.9L1543.1 223.1M1543.1 204.9L1524.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g><circle cx="1124" cy="214" r="24" fill="var(--quiet)" /><path d="M1114.9 204.9L1133.1 223.1M1133.1 204.9L1114.9 223.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="gap" data-fx="fade" data-hide="1"><icon name="file-text" x="756" y="210" size="84" class="gray" /><text x="756" y="334" text-anchor="middle" class="sm" hl="gap=yellow">7734</text></g>
<text x="0" y="450" font-weight="500" data-at="hard">Hard to see</text><text x="430" y="450" data-at="hard" hl="hard2">Every order that did come in is fine</text>
--- @s3b
# Compare __@ti5 what was sent with what arrived__
[left 36]
image file-that-never-came 1:1 w=420
[right]
table Orders that night | Count
- @c1 Polar Inc. sent | __@c1b 8__
- @c2 Grizzly Inc. got, good ones | __@c2b 7__
- @c3 (total) Missing | ((@c3b 1))
text @c4 And no __@c4b acknowledgment__ ever went back for 7734
```

Here's one night. [sent] Polar sent eight orders, [num] numbered 7731 to 7738. [got] And here's [ti1] what Grizzly's system got. Three things are wrong with it. [pause 1.5] [s1] First, [str] the last one isn't Polar's. It came from [ti2] somebody that Grizzly's never heard of. [s1b] So the system has to [s1c] check who's sending, and [s1d] compare every order with the customer list and the price list. [s2] Second, [dup] 7736 is [ti3] there twice. [ten] If Grizzly ships both, Polar gets 80 tents. [s2b] So the system [s2c] turns away a number that it already has. [s3] And third, [gap] 7734 [ti4] isn't there. [hard] That's the hard one, because there's nothing to look at. You can check every order that came in, and [hard2] they'd all be fine. [s3b] You find it by [ti5] comparing what was sent with what arrived. [c1] Polar says [c1b] eight. [c2] Grizzly's got [c2b] seven good ones. [c3] So [c3b] one's missing. [c4] And Polar never got [c4b] an acknowledgment for it, either.

## What takes the place of the paper (log)

```screen
# The log __@ti1 takes the place of the paper__
doc Grizzly Inc.'s log ;; Order 7733
- @g1 2:14 a.m. __@g1b Order received__ | __@g1c Polar Inc.__
- @g2 2:14 a.m. __@g2b Customer and price checked__ | OK
- @g3 2:15 a.m. __@g3b Acknowledgment__ | Sent
- @g4 2:15 a.m. __@g4b Sales order__ | Created
text @both It logs __@both2 both directions__: what came in, and what went out
--- @early
# Some of the protection __@ti2 comes earlier__
buckets h=230
- @h1 ![contract] __@h1b* Trading partner // agreement__ ;; @h1c __@h1d Who is responsible // for what__
- @h2 ![id-badge] __@h2c* Authentication__ ;; Each side __@h2b proves who it is__
- @h3 ![locked-files] __@h3c* Encryption__ ;; Nobody can __@h3b read it, or // quietly change it__
```

So what do you show the auditor? [ti1] You show the log. [g1] It says [g1b] when the order came in, and [g1c] who it came from. [g2] It says that [g2b] the customer and the price were checked. [g3] It says that [g3b] the answer went back, [g4] and that [g4b] a sales order was made. [both] It has to log [both2] both directions, what came in and what went out. [early] And some of the protection [ti2] comes earlier than that. [h1] Before the first order, the two companies sign [h1b] a trading partner agreement, [h1c] which says [h1d] who's responsible for what. [h2] Each side [h2b] proves who it is. [h3] And the messages are encrypted, so that [h3b] nobody can read them or quietly change them on the way. [pause 0.8] Two of those have names that you should know. [h2c] Proving who you are is called authentication. [h3c] And scrambling a message, so that only the right person can read it, is encryption.

## Anything that plugs in (interface)

```screen
# Other systems __@ti1 plug into the books too__
[left 44]
image connected-shop-plugs 1:1 w=540
[right]
list
- @p1 __@p1b The online store__
- @p2 __@p2b The bank__
- @p3 __@p3b The payroll company__
- @p4 __@p4b The data warehouse__, // where old data is kept for reports
--- @itf
# Where two systems meet is __@itf2* an interface__
table Online store to Grizzly Inc.'s books | Orders | Total
- @n1 The store sent | __@n1b 52__ | __@n1c $9,300__
- @n2 The books received | __@n2b 51__ | __@n2c $9,050__
- @n3 (total) Lost on the way | __@n3b 1__ | ((@n3c $250))
text @n4 The price of __@n4b one tent__
--- @four
# The same __@ti3 four checks__ at every interface
list numbers
- @k1 __@k1b Compare the counts and totals__ ;; On both sides
- @k2 __@k2b Edit checks__ ;; Is each record a real customer, // and a quantity that makes sense?
- @k3 __@k3b An error queue__ ;; Where the bad records wait // __@k3c until somebody fixes them__
- @k4 __@k4b Reconcile the two systems__ ;; Explain every difference
```

And that's not the only thing that [ti1] plugs into a company's books. There's [p1] [p1b] the online store, [p2] [p2b] the bank, [p3] [p3b] the payroll company, and [p4] [p4b] a data warehouse, where old data is kept for reports. [itf] The place where two systems meet is called [itf2] an interface. And data can get lost at any of them. [n1] Say that Grizzly's online store sent [n1b] 52 orders today, for [n1c] $9,300. [n2] The books received [n2b] 51, for [n2c] $9,050. [n3] So [n3b] one order's missing, and it's worth [n3c] $250. [n4] That's [n4b] one tent. [four] The good news is that [ti3] four checks work at every interface. [k1] You [k1b] compare the counts and the totals on both sides, like we just did. [k2] You check each record as it comes in, and that's called [k2b] an edit check. Is it a real customer? Does the quantity make sense? [k3] The records that fail go to [k3b] an error queue, which is a waiting line. But it only works if [k3c] somebody looks at it and fixes them. [k4] And from time to time, you [k4b] reconcile the two systems, which means that you explain every difference between them.

## A chain of fingerprints (chain)

```screen
# The other way: __@ti1 a blockchain__
[left 42]
image ledger 1:1 w=520
[right]
list plain
- @w1 With EDI, __@w1b messages go back and forth__
- @w2 With a blockchain, __@w2b everybody shares one ledger__
--- @bk
# Each block carries __@pre3 the hash of the one before__
svg h=480
<rect x="0" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" data-at="bk" data-fx="fade" />
<g data-at="bk" data-fx="fade"><text x="30" y="66" font-weight="500">Block 1</text>
<text x="30" y="122">40 tents</text>
</g>
<g data-at="pre" data-fx="fade"><text x="30" y="200" class="ax sm">No block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="250">0000</text></g>
</g>
<g data-at="own" data-fx="fade"><text x="30" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="380" hl="hsh">c8fc</text></g>
</g>
<rect x="420" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" data-at="bk" data-fx="fade" />
<g data-at="bk" data-fx="fade"><text x="450" y="66" font-weight="500">Block 2</text>
<text x="450" y="122">$250 each</text>
</g>
<g data-at="pre" data-fx="fade"><text x="450" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="250" hl="pre2">c8fc</text></g>
</g>
<g data-at="own" data-fx="fade"><text x="450" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="380" hl="hsh">ce13</text></g>
</g>
<g data-at="pre" data-fx="fade"><icon name="link" x="370" y="186" size="56" /></g>
<rect x="840" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" data-at="bk" data-fx="fade" />
<g data-at="bk" data-fx="fade"><text x="870" y="66" font-weight="500">Block 3</text>
<text x="870" y="122">Shipped</text>
</g>
<g data-at="pre" data-fx="fade"><text x="870" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="250" hl="pre2">ce13</text></g>
</g>
<g data-at="own" data-fx="fade"><text x="870" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="380" hl="hsh">1050</text></g>
</g>
<g data-at="pre" data-fx="fade"><icon name="link" x="790" y="186" size="56" /></g>
<rect x="1260" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" data-at="bk" data-fx="fade" />
<g data-at="bk" data-fx="fade"><text x="1290" y="66" font-weight="500">Block 4</text>
<text x="1290" y="122">Delivered</text>
</g>
<g data-at="pre" data-fx="fade"><text x="1290" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="250" hl="pre2">1050</text></g>
</g>
<g data-at="own" data-fx="fade"><text x="1290" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="380" hl="hsh">536d</text></g>
</g>
<g data-at="pre" data-fx="fade"><icon name="link" x="1210" y="186" size="56" /></g>
--- @alt
# Change one block, and __@ti2=yellow the next one gives you away__
svg h=540
<rect x="0" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="30" y="66" font-weight="500">Block 1</text>
<text x="30" y="122">40 tents</text>
</g>
<g><text x="30" y="200" class="ax sm">No block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="250">0000</text></g>
</g>
<g><text x="30" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="380">c8fc</text></g>
</g>
<rect x="420" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="450" y="66" font-weight="500">Block 2</text>
</g>
<g><text x="450" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="250">c8fc</text></g>
</g>
<g><text x="450" y="330" class="ax sm">Its own hash</text>
</g>
<g><icon name="link" x="370" y="186" size="56" /></g>
<rect x="840" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="870" y="66" font-weight="500">Block 3</text>
<text x="870" y="122">Shipped</text>
</g>
<g><text x="870" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="250">ce13</text></g>
</g>
<g><text x="870" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="380">1050</text></g>
</g>
<rect x="1260" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="1290" y="66" font-weight="500">Block 4</text>
<text x="1290" y="122">Delivered</text>
</g>
<g><text x="1290" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="250">1050</text></g>
</g>
<g><text x="1290" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="380">536d</text></g>
</g>
<g><icon name="link" x="1210" y="186" size="56" /></g>
<g ><text x="450" y="122">$250</text></g><path d="M446 110h88" stroke="var(--quiet)" stroke-width="4" data-at="chg" data-fx="fade" data-hide="1" /><g  data-at="chg" data-fx="fade" data-hide="1"><text x="556" y="122" hl="chg=yellow">$205</text></g>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="380">ce13</text></g><path d="M446 368h102" stroke="var(--quiet)" stroke-width="4" data-at="chg2" data-fx="fade" data-hide="1" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none" data-at="chg2" data-fx="fade" data-hide="1"><text x="570" y="380" hl="chg2=yellow">86b0</text></g>
<icon name="link" x="790" y="186" size="56" /><g data-at="brk" data-fx="fade" data-hide="1"><circle cx="790" cy="214" r="36" fill="var(--quiet)" /><path d="M776.3 200.3L803.7 227.7M803.7 200.3L776.3 227.7" stroke="#ffffff" stroke-width="7.2" stroke-linecap="round" /></g>
<text x="790" y="516" text-anchor="middle" font-weight="500" data-at="brk!" hl="brk2=yellow">Block 3 still has ce13, and block 2 is now 86b0</text>
--- @redo
# Every fix __@ti3=yellow breaks the next one__
svg h=540
<rect x="0" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="30" y="66" font-weight="500">Block 1</text>
<text x="30" y="122">40 tents</text>
</g>
<g><text x="30" y="200" class="ax sm">No block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="250">0000</text></g>
</g>
<g><text x="30" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="30" y="380">c8fc</text></g>
</g>
<rect x="420" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="450" y="66" font-weight="500">Block 2</text>
</g>
<g><text x="450" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="250">c8fc</text></g>
</g>
<g><text x="450" y="330" class="ax sm">Its own hash</text>
</g>
<g><icon name="link" x="370" y="186" size="56" /></g>
<rect x="840" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="870" y="66" font-weight="500">Block 3</text>
<text x="870" y="122">Shipped</text>
</g>
<g><text x="870" y="200" class="ax sm">Hash of block before</text>
</g>
<g><text x="870" y="330" class="ax sm">Its own hash</text>
</g>
<g><icon name="link" x="790" y="186" size="56" /></g>
<rect x="1260" y="0" width="320" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="1290" y="66" font-weight="500">Block 4</text>
<text x="1290" y="122">Delivered</text>
</g>
<g><text x="1290" y="200" class="ax sm">Hash of block before</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="250">1050</text></g>
</g>
<g><text x="1290" y="330" class="ax sm">Its own hash</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="1290" y="380">536d</text></g>
</g>
<text x="450" y="122">$205</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="450" y="380">86b0</text></g>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="250">ce13</text></g><path d="M866 238h102" stroke="var(--quiet)" stroke-width="4" data-at="fix" data-fx="fade" data-hide="1" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none" data-at="fix" data-fx="fade" data-hide="1"><text x="990" y="250" hl="fix=yellow">86b0</text></g>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="870" y="380">1050</text></g><path d="M866 368h102" stroke="var(--quiet)" stroke-width="4" data-at="fix2" data-fx="fade" data-hide="1" /><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none" data-at="fix2" data-fx="fade" data-hide="1"><text x="990" y="380" hl="fix2=yellow">1127</text></g>
<icon name="link" x="1210" y="186" size="56" /><g data-at="brk4" data-fx="fade" data-hide="1"><circle cx="1210" cy="214" r="36" fill="var(--quiet)" /><path d="M1196.3 200.3L1223.7 227.7M1223.7 200.3L1196.3 227.7" stroke="#ffffff" stroke-width="7.2" stroke-linecap="round" /></g>
<text x="1210" y="516" text-anchor="middle" font-weight="500" data-at="brk4!" hl="brk4=yellow">Block 4 still has 1050</text>
```

The other way to share records is [ti1] a blockchain. Instead of [w1] [w1b] sending messages back and forth, [w2] the companies [w2b] share one ledger. [bk] The entries go into blocks. Here are four, for one shipment. [own] Each block gets a fingerprint, which is made from what's in it. The real name for it is [hsh] a hash. [pre] And each block also carries [pre2] the fingerprint of [pre3] the block before. That's what makes it a chain. [alt] So say that somebody goes back to block 2, and [chg] changes $250 to $205. [chg2] The contents are different, so the fingerprint's different. [brk] But block 3 still has [brk2] the old one written in it. [ti2] They don't match. [redo] What if they [fix] fix block 3 as well? Then [fix2] block 3's own fingerprint changes, and now [brk4] block 4 doesn't match. [ti3] Every fix breaks the next one.

## Everybody has a copy (copies)

```screen
# Each company has __@ti1 a copy of the whole chain__
svg h=540
<g data-at="n1" data-fx="fade"><picture name="shop" x="90" y="118" width="150" height="130" /><text x="200" y="70" font-weight="500">Polar Inc.</text><rect x="700" y="0" width="130" height="110" rx="8" fill="var(--building)" /><path d="M830 55h60" stroke="var(--ahead)" stroke-width="10" /><rect x="890" y="0" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1020 55h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1080" y="0" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1210 55h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1270" y="0" width="130" height="110" rx="8" fill="var(--building)" /></g>
<g data-at="n2" data-fx="fade"><picture name="gear-shop" x="90" y="308" width="150" height="130" /><text x="200" y="260" font-weight="500">Grizzly Inc.</text><rect x="700" y="190" width="130" height="110" rx="8" fill="var(--building)" /><path d="M830 245h60" stroke="var(--ahead)" stroke-width="10" /><rect x="890" y="190" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1020 245h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1080" y="190" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1210 245h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1270" y="190" width="130" height="110" rx="8" fill="var(--building)" /></g>
<g data-at="n3" data-fx="fade"><picture name="delivery-truck" x="90" y="498" width="150" height="130" /><text x="200" y="450" font-weight="500">The shipping company</text><rect x="700" y="380" width="130" height="110" rx="8" fill="var(--building)" /><path d="M830 435h60" stroke="var(--ahead)" stroke-width="10" /><rect x="890" y="380" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1020 435h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1080" y="380" width="130" height="110" rx="8" fill="var(--building)" /><path d="M1210 435h60" stroke="var(--ahead)" stroke-width="10" /><rect x="1270" y="380" width="130" height="110" rx="8" fill="var(--building)" /></g>
<g data-at="odd" data-fx="fade" data-hide="1"><rect x="890" y="190" width="130" height="110" rx="8" style="fill:var(--marker)" /><circle cx="1020" cy="196" r="26" fill="var(--quiet)" /><path d="M1010.1 186.1L1029.9 205.9M1029.9 186.1L1010.1 205.9" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" /></g>
--- @new
# How does __@new2 a new block get in?__
[left 48]
image hands 1:1 w=560
[right]
big @con __@con2* Consensus mechanism__
text @con3 The network's __@con4 rules for agreeing__ // that a new block is good
--- @pub
# Who __@pub may join?__
buckets h=260
- @pb ![open-gate] __@pb2* Public__ ;; @pb3 __@pb4 Anybody can join__
- @pv ![guest-list-rope] __@pv2* Private__, or __@pv3* permissioned__ ;; @pv4 Only __@pv5 approved members__
--- @smart
# A __@sm1* smart contract__ acts by itself
svg h=420
<g data-at="sm2" data-fx="fade"><picture name="delivery-truck" x="330" y="300" width="300" height="290" /></g><text x="330" y="376" text-anchor="middle" data-at="sm2" hl="sm3">The shipment is recorded</text>
<arrow x="610" y="130" width="360" class="green" data-at="sm4" text="So" />
<g data-at="sm4" data-fx="fade"><picture name="cash" x="1250" y="300" width="290" height="290" /></g><text x="1250" y="376" text-anchor="middle" data-at="sm4" hl="sm4">The payment goes out</text>
--- @use
# What do companies __@use use it for?__
buckets h=240
- @u1 ![ship] __@u1b Follow goods__ ;; From the factory // to the store
- @u2 ![coins] __@u2b Settle payments__ ;; Between companies
- @u3 ![digital-coin] __@u3b Hold digital assets__ ;; Like bitcoin
```

And there's more in the way. [n1] Polar has [ti1] a copy of the whole chain, [n2] Grizzly has one, [n3] and so does the shipping company. [odd] So if Grizzly's doesn't match the other two, everybody can see which one is odd. [new] And how does [new2] a new block get in? [con3] The network has [con4] rules for agreeing that it's good, and that's called [con] [con2] the consensus mechanism. [pub] On [pb] [pb2] a public blockchain, [pb3] [pb4] anybody can join in. [pv] On [pv2] a private one, which is also called [pv3] permissioned, [pv4] only [pv5] approved members can. That would suit these three companies. [smart] And some of them can run [sm1] a smart contract, which does something by itself when a condition is met. [sm2] [sm3] The shipment's recorded, [sm4] so the payment goes out. [pause 0.8] [use] So what do companies use a blockchain for? [u1] Some use one to [u1b] follow their goods, all the way from the factory to the store. [u2] Some use one to [u2b] settle payments between companies. [u3] And some [u3b] hold digital assets that are recorded on one, like bitcoin.

## What it can't tell you (limits)

```screen
# It shows that __@good nobody changed it__, __@ti1=yellow not that it was true__
[left 46]
image watched-count 1:1 w=520
[right]
table Tents | Count
- @m1 On the chain | __@m1b 40__
- @m2 In the truck | ((@m2b 38))
text @ever The chain __@ever2 says 40 forever__, in every copy
--- @own1
# Grizzly Inc. __@own2 still keeps its own books__
[left 40]
image ledger 1:1 w=470
[right]
text @like Treat it like __@like2 any other system that plugs in__
list
- @q1 Is what comes from it __@q1b complete and accurate?__
- @q2 Does somebody __@q2b compare it with the ledger?__
--- @q3
# Who holds __@q3b* the private keys?__
[left 36]
image green-key 1:1 w=400
[right]
list plain
- @y1 A private key lets you __@y1b approve a transaction__
- @y2 Whoever has it __@y2b=yellow can sign as you__
```

So is a blockchain always right? No. It's good at one thing. It shows that [good] nobody changed an entry after it went in. [m1] If somebody records [m1b] 40 tents, [m2] and there are [m2b] 38 in the truck, then [ever] the chain [ever2] says 40 forever, [ti1] in every copy. [own1] And Grizzly still has to [own2] keep books of its own. So for the exam, [like] treat it [like2] like any other system that's connected to the ledger. [q1] Is what comes from it [q1b] complete and accurate? [q2] Does somebody [q2b] compare it with the ledger? [q3] And who holds [q3b] the private keys? [y1] A private key is what lets you [y1b] approve a transaction. [y2] Whoever has the key [y2b] can sign as you.

## Which control finds what (recap)

```screen
# Match the control __@ti1 to the problem__
recap
- @r1 :user-x: A stranger's order | __@r1b* Check who sent it__
- @r2 :copy: The same order twice | __@r2b* Turn away a repeated number__
- @r3 :file-question: An order that never came | __@r3b* Compare the counts__
- @r4 :unlink: A changed block | __@r4b* It does not match the next one__
- @r5 :truck: A block that was never true | __@r5b* Look at the real thing__
```

Let's [ti1] match them up. [r1] A stranger's order gets stopped by [r1b] checking who sent it. [r2] The same order twice gets stopped by [r2b] its number. [r3] An order that never came shows up when you [r3b] compare the counts. [r4] A block that somebody changed [r4b] doesn't match the next one. [r5] And a block that was never true in the first place? You have to go and [r5b] look at the real thing.

## Where to go next (outro)

[links] So when there's no paper, look for the count, the log, and the keys. [next] In the next video, we'll stay inside one company. A bad record's about to go in, and we'll see which check stops it, and then how to notice when one goes missing between two steps.
