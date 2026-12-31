---
number: 9.1
title: One request meets the firewall
subtitle: Three envelopes, four rules, and one that got through
bear: star
question: MCQ-ISC-00473
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## Three at the door (hook)

```screen
# Which of these three would you stop?
svg h=400
<g data-at="e1" data-fx="fade"><rect x="0" y="60" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path class="gr" d="M390 92H466V168H390Z" fill="none" /><icon name="globe" x="428" y="104" size="52" class="gray" /><g style="font-family:'Source Serif 4',serif"><text x="36" y="226" class="ax">From</text><text x="150" y="226" font-weight="500">Internet</text><text x="36" y="288" class="ax">To</text><text x="150" y="288" font-weight="500">Database</text><text x="36" y="350" class="ax">Port</text><text x="150" y="350" font-weight="500">1433</text></g><text x="36" y="128" font-weight="500">Request 1</text></g>
<g data-at="e2" data-fx="fade"><rect x="590" y="60" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path class="gr" d="M980 92H1056V168H980Z" fill="none" /><icon name="globe" x="1018" y="104" size="52" class="gray" /><g style="font-family:'Source Serif 4',serif"><text x="626" y="226" class="ax">From</text><text x="740" y="226" font-weight="500">Internet</text><text x="626" y="288" class="ax">To</text><text x="740" y="288" font-weight="500">Store</text><text x="626" y="350" class="ax">Port</text><text x="740" y="350" font-weight="500">443</text></g><text x="626" y="128" font-weight="500">Request 2</text></g>
<g data-at="e3" data-fx="fade"><rect x="1180" y="60" width="500" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path class="gr" d="M1570 92H1646V168H1570Z" fill="none" /><icon name="globe" x="1608" y="104" size="52" class="gray" /><g style="font-family:'Source Serif 4',serif"><text x="1216" y="226" class="ax">From</text><text x="1330" y="226" font-weight="500">Internet</text><text x="1216" y="288" class="ax">To</text><text x="1330" y="288" font-weight="500">Store</text><text x="1216" y="350" class="ax">Port</text><text x="1330" y="350" font-weight="500">443</text></g><text x="1216" y="128" font-weight="500">Request 3</text></g>
note @no The firewall stops request 1 ;; @no2 The trouble is one of the other two
```

Koala Inc. sells hiking boots online. At noon on a Monday, three requests get to its firewall. [e1] The first one wants to talk to the customer database. [e2] The second one wants the store, [e3] and so does the third. One of these three is after other people's orders. Which one would you stop? [pause 1.5] Most people pick the first. [no] And the firewall does stop that one. [no2] But it isn't the one that gets the orders. [title] In this video, we'll send all three down the firewall's list of rules, see which one gets by, and find the control that would've caught it.

## The outside of the envelope (header)

```screen
# A firewall reads the outside of the envelope
[left 53]
svg h=580
<rect x="0" y="20" width="860" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<path class="gr" d="M700 60H820V180H700Z" fill="none" />
<icon name="globe" x="760" y="84" size="72" class="gray" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="frm" data-fx="fade"><text x="56" y="190" class="ax">From</text><text x="220" y="190" font-weight="500">An internet address</text></g>
<g data-at="to" data-fx="fade"><text x="56" y="280" class="ax">To</text><text x="220" y="280" font-weight="500">The store</text></g>
<g data-at="prt" data-fx="fade"><text x="56" y="370" class="ax">Port</text><text x="220" y="370" font-weight="500">443</text></g>
</g>
<g data-at="p4" data-fx="fade"><text x="0" y="520" font-weight="500">443</text><text x="130" y="520">Secure web pages</text></g>
<g data-at="p5" data-fx="fade"><text x="0" y="578" font-weight="500">1433</text><text x="130" y="578">Koala's customer database</text></g>
[right]
image @img firewall-shield-wall 1:1 w=430
```

First, what does a firewall look at? When you ask a web site for something, your request travels in small pieces, called packets. [img] Think of each one as a sealed envelope. There's a message inside, and there's some writing on the front. The writing is called the header. [frm] It says where the packet came from, [to] and where it's going. [prt] And it gives a port, which is a number for the kind of service you want. [p4] {443|Four forty-three} is for secure web pages. [p5] {1433|Fourteen thirty-three} is for the kind of database that Koala uses. A simple firewall sorts the mail. It reads the front, and it never opens anything.

## Down the list (rules)

```screen
# Each request goes down the list until a rule fits
svg h=520
<rect data-at="dd" data-fx="sweep" x="54" y="469" width="760" height="15" fill="var(--marker)" />
<text x="60" y="120" class="ax" style="font-size:36px">Action</text>
<text x="250" y="120" class="ax" style="font-size:36px">From</text>
<text x="480" y="120" class="ax" style="font-size:36px">To</text>
<text x="720" y="120" class="ax" style="font-size:36px">Port</text>
<g data-at="l1" data-fx="fade"><text x="0" y="210" class="ax" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">1</text><text x="60" y="210" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Permit</text><text x="250" y="210" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Internet</text><text x="480" y="210" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Store</text><text x="720" y="210" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">443</text></g>
<path class="gr" d="M0 242H1680" />
<g data-at="l2" data-fx="fade"><text x="0" y="300" class="ax" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">2</text><text x="60" y="300" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Permit</text><text x="250" y="300" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Staff</text><text x="480" y="300" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Internet</text><text x="720" y="300" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">443</text></g>
<path class="gr" d="M0 332H1680" />
<g data-at="l3" data-fx="fade"><text x="0" y="390" class="ax" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">3</text><text x="60" y="390" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Permit</text><text x="250" y="390" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Store</text><text x="480" y="390" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Database</text><text x="720" y="390" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">1433</text></g>
<path class="gr" d="M0 422H1680" />
<g data-at="l4" data-fx="fade"><text x="0" y="480" class="ax" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">4</text><text x="60" y="480" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Deny</text><text x="250" y="480" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Any</text><text x="480" y="480" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Any</text><text x="720" y="480" style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none;font-size:36px">Any</text></g>

<g data-at="r1" data-fx="fade"><icon name="mail" x="1010" y="0" size="72" /><text x="1010" y="120" text-anchor="middle" style="font-size:36px">Request 1</text></g>
<g data-at="q2" data-fx="fade"><icon name="mail" x="1290" y="0" size="72" /><text x="1290" y="120" text-anchor="middle" style="font-size:36px">Request 2</text></g>
<g data-at="q3" data-fx="fade"><icon name="mail" x="1570" y="0" size="72" /><text x="1570" y="120" text-anchor="middle" style="font-size:36px">Request 3</text></g>
<text x="1010" y="210" text-anchor="middle" class="ax" style="font-size:36px" data-at="r1a" data-fx="fade">No</text>
<text x="1010" y="300" text-anchor="middle" class="ax" style="font-size:36px" data-at="r1b" data-fx="fade">No</text>
<text x="1010" y="390" text-anchor="middle" class="ax" style="font-size:36px" data-at="r1c" data-fx="fade">No</text>
<g data-at="r1d" data-fx="fade" data-hide="1"><circle cx="936" cy="467" r="24" fill="var(--quiet)" /><path d="M926.9 457.9L945.1 476.1M945.1 457.9L926.9 476.1" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<text x="974" y="480" style="font-size:36px" data-at="r1d" data-fx="fade" data-hide="1">Denied</text>
<g data-at="p2" data-fx="fade" data-hide="1"><circle cx="1192" cy="197" r="24" fill="var(--green)" /><path d="M1182.4 197.8L1189.2 205.0L1202.4 189.8" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" /></g>
<text x="1230" y="210" style="font-size:36px" data-at="p2" data-fx="fade" data-hide="1">Permitted</text>
<g data-at="p3" data-fx="fade" data-hide="1"><circle cx="1472" cy="197" r="24" fill="var(--green)" /><path d="M1462.4 197.8L1469.2 205.0L1482.4 189.8" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" /></g>
<text x="1510" y="210" style="font-size:36px" data-at="p3" data-fx="fade" data-hide="1">Permitted</text>
```

Here's Koala's list, and it's short. [l1] Anybody on the internet can reach the store, on port {443|four forty-three}. [l2] Koala's staff can go out to the web. [l3] The store can talk to the database. [l4] And anything else is denied. Now send in the first request. [r1] It's from the internet, to the database. [r1a] Rule 1 is for the store, so no. [r1b] It isn't staff, [r1c] and it isn't the store. [r1d] So it falls all the way to rule 4, and it's denied. [dd] That last rule is called a default deny. Nobody had to think of this request ahead of time. If no rule says yes, the answer's no. [q2] Now the second one. Internet, store, {443|four forty-three}. [p2] Rule 1 fits, so it's in. [q3] And the third? [pause 1.5] Internet, store, {443|four forty-three}. [p3] It's in, as well.

## Open the envelopes (inside)

```screen
# They look the same until you open them
table | <Request 2 | <Request 3
- @o1 From, to, and port | <Internet, store, 443 | <Internet, store, 443
- @o2 Typed as the order number | <4417 | <@o3 A command for the database
- @o4 What the store sent back | <That one order | <==@o5 Every customer's orders==
note @sq SQL injection ;; @cl No rule here can stop it and keep the store open
```

So let's do what the firewall can't, and open them. [o1] On the outside, they're the same. Same kind of sender, same address, same port. [o2] Inside the second one is what a customer typed to look up an order. Just the number. [o3] Inside the third, they didn't type a number. They typed a command for the database. The store took it for an order number, and passed it along, and rule 3 says that's fine, because the store's allowed to talk to the database. [o4] The customer got back that one order. [o5] And this one got back everybody's. [sq] That's called SQL injection: a command goes in where a number should. Now, which of the four rules would you change? [pause 1.5] You can't deny port {443|four forty-three}, because that's how everybody shops. [cl] The rules aren't wrong. They just can't see it.

## A reply that nobody asked for (stateful)

```screen
# A stateful firewall remembers who called first
[left 38]
doc @bk Open conversations ;; Kept by the firewall
- @bk1 12:04 | Ana's laptop
- @bk1 With | A supplier's site
[right]
table Header says | <Packet filter | <Stateful
- @s1 Reply, to Ana | <@s1a Lets it in | <@s1b Lets it in
- @s2 Reply, to nobody | <@s2a! May let it in | <@s2b! Refuses it
[full]
note @s3 Neither one reads what is inside
```

Could a better firewall see it? The simplest kind is called packet-filtering. It takes one packet at a time, reads the header, and forgets it. The next kind up is stateful inspection. [bk] It keeps a list of the conversations going on right now. [bk1] So at 12:04, Ana in purchasing opens a supplier's web site, and the firewall writes that down. [s1] A reply comes back for Ana, [s1a] [s1b] and both kinds let it in. [s2] Then another packet turns up, and it says it's a reply, too. But nobody at Koala ever asked for anything. [s2a] A packet filter can't check, so if the header fits a rule, it's in. [s2b] The stateful one looks at its list, and refuses it. That's a real improvement. But does it stop our third request? No. [s3] It knows who's talking. It still doesn't know what they say.

## Put a reader in front of the store (waf)

```screen
# This firewall opens the envelope
svg h=530
<g data-at="w0" data-fx="fade"><icon name="globe" x="120" y="10" size="84" /><text x="120" y="142" text-anchor="middle" style="font-size:38px">Internet</text></g>
<g data-at="w1" data-fx="fade"><icon name="brick-wall" x="520" y="10" size="84" /><text x="520" y="142" text-anchor="middle" style="font-size:38px">Network</text><text x="520" y="190" text-anchor="middle" style="font-size:38px">firewall</text></g>
<g data-at="w2" data-fx="fade"><icon name="scan-text" x="920" y="10" size="84" /><text x="920" y="142" text-anchor="middle" style="font-size:38px">Web application</text><text x="920" y="190" text-anchor="middle" style="font-size:38px">firewall (WAF)</text></g>
<g data-at="w0" data-fx="fade"><icon name="store" x="1300" y="10" size="84" /><text x="1300" y="142" text-anchor="middle" style="font-size:38px">Store</text></g>
<g data-at="w0" data-fx="fade"><icon name="database" x="1590" y="10" size="84" /><text x="1590" y="142" text-anchor="middle" style="font-size:38px">Database</text></g>
<g data-at="w1" data-fx="fade"><text x="520" y="246" text-anchor="middle" class="ax" style="font-size:36px">Reads the outside</text></g>
<g data-at="w2" data-fx="fade"><text x="920" y="246" text-anchor="middle" class="ax" style="font-size:36px">Reads the request</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="336" font-weight="500">2</text></g>
<trail y="322" stops="b1 120, b1+0.8 520, b1+1.6 920, b1+2.4 1300, b1+3.2 1590" />
<text x="110" y="384" class="ax" style="font-size:36px" data-at="b1" data-fx="fade">Order 4417</text>
<g data-at="c1" data-fx="fade"><text x="0" y="466" font-weight="500">3</text></g>
<trail y="452" stops="c1 120, c1+0.8 520, c2 860" />
<text x="110" y="514" class="ax" style="font-size:36px" data-at="c1" data-fx="fade">A database command</text>
<g data-at="c2+0.3" data-fx="fade" data-hide="1"><circle cx="920" cy="452" r="30" fill="var(--quiet)" /><path d="M908.6 440.6L931.4 463.4M931.4 440.6L908.6 463.4" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="6.0" stroke-linecap="round" /></g>
<text x="972" y="466" font-weight="500" data-at="c2+0.3" data-fx="fade" data-hide="1">Blocked</text>
text @iv The store's program still has to check what people type
```

So Koala needs something that opens the envelope. [w0] Here's the way from the internet to the store. [w1] The network firewall stays where it is. It still keeps strangers away from the database. [w2] And in front of the store goes a web application firewall, or {WAF|waff}. It reads the whole web request, and it looks for the marks of an attack. [b1] The order number goes through both, and on to the store. [c1] The third one gets past the first firewall, the same as before. [c2] And the {WAF|waff} sees a database command where a number should be, and blocks it. Does that fix the store? Not really. [iv] The store's own program should check what people type, and that's called input validation. The {WAF|waff} is a second layer. You want both, and you don't take one away because you have the other.

## What each log says (logs)

```screen
# Two logs of the same second
[left 50]
code @f0 Network firewall
- @f1 12:00:07  req 1  rule 4  DENY
- @f2 12:00:07  req 2  rule 1  PERMIT
- @f3 12:00:07  req 3  rule 1  PERMIT
[right]
code @g0 Web application firewall
- @g1 12:00:07  req 2  PASS
- @g2 (hl@g2+0.5) 12:00:07  req 3  BLOCK
[full]
note @t1 Test only the first one ;; @t2 It passes, and the orders can still leave
note @t3 Then ask what the second one covers ;; @t4 Koala may have other web applications
```

Now say you're testing this. What would you see? [f0] In the network firewall's log, [f1] the first request was denied. [f2] The second was permitted, [f3] and so was the third. And every one of those is right. It did just what its rules say. [t1] So if that's all you test, [t2] you'll write down that the firewall works, and the orders can still walk out. [g0] The other log is where you'd see it. [g1] One passed, [g2] and one blocked. [t3] And ask one more thing. What does this second firewall sit in front of? [t4] It only protects the application behind it. If Koala has another site for its dealers, you need to know who's reading the mail for that one.

## Which firewall is it? (kinds)

```screen
# Name the firewall by what it looks at
[left 68]
table Firewall | <What it looks at
- @k1 Packet-filtering | <Each header, on its own
- @k2 Stateful inspection | <The header, and the conversation
- @k3 Application-level, or proxy | <The content, and it makes the call for you
- @k4 Next-generation (NGFW) | <Also which app and which user, usually with an IPS
- @k5 Web application (WAF) | <Web requests to one application
[right]
image sql-table-join 1:1 w=350
```

The exam describes a firewall, and you name it. So go by what it looks at. [k1] Each header, on its own: packet-filtering. [k2] The header, and whether there's a conversation: stateful. [k3] A proxy, or application-level firewall, reads the content, and it works as a go-between. It makes the call for you, so the two sides never talk directly. That's slower. [k4] A next-generation firewall does what the stateful one does, and it knows which application this is, and which user. It usually has an intrusion prevention system built in. [k5] And the {WAF|waff} reads web requests to one application.

## What to look for (recap)

```screen
# From the outside of the envelope to the inside
[left 66]
recap
- @r1 A header | Where from, where to, and which port
- @r2 The rules | From the top, and the last one denies
- @r3 Stateful | Did anybody ask for this reply?
- @r4 A web application firewall | What does the request say?
- @r5 The program itself | Still checks what people type
[right]
image tracker 1:1 w=360
```

So here's what to keep. [r1] The header is the outside of the envelope. [r2] The rules go from the top, and the last one says no to everything else. [r3] A stateful firewall also asks if anybody wanted this reply. [r4] And if the attack is in the words of the request, you need the one that reads them. [r5] The program should still check what people type.

## One from the book (question)

Here's one from the chapter. Polar has a customer portal behind a stateful firewall, and a security test gets other customers' records out of it. Before you pick, ask what each control would have to read. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who reads what was typed?
[left 32]
note @a1 The outside ;; Web traffic, on the port that has to stay open
note @a2 The inside ;; A database command, in a search box
image data-center 1:1 w=260
[right]
answers
- @ok A web application firewall in front of the portal
- @x1 A packet-filtering firewall in front of the existing firewall ;; It only reads headers
- @x2 Stricter port rules on the existing stateful firewall ;; The web port has to stay open
- @x3 A host-based firewall on the portal's server ;; It goes by rules, and web requests are allowed
```

[a1] From the outside, this is ordinary web traffic. [a2] The attack's in what somebody typed. [ok] So it's the web application firewall, because it's the only one here that reads the request. [x1] Another packet-filtering firewall would look at the same headers, and see nothing. [x2] Stricter port rules can't help, because the portal needs that port. [x3] And a host-based firewall protects one computer, but it goes by rules, too. It has to let web requests in, and it doesn't read them.

## Where to go next (outro)

So when a firewall's on and something still gets through, ask what it was able to read. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, somebody opens the wrong attachment, and we'll see how far one infected laptop can get in an office where everything's connected, and in one where it isn't. [date] See you there.
