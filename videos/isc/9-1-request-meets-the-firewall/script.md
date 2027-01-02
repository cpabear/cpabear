---
number: 9.1
title: One request meets the firewall
subtitle: Three envelopes, four rules, and one that got through
bear: star
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## Three at the door (hook)

```screen
# A __@ti1* firewall__ is a gatekeeper for a network
[left 42]
image firewall 1:1 w=500
[right]
list plain
- @g1 It reads __@g1b every request__
- @g2 It __@g2b lets it through__, // or __@g2c=yellow turns it away__
- @g3 It goes by __@g3b a list of rules__
--- @ko
# Monday at noon: __@ti2 three requests__ reach Koala Inc.
cards h=250
- @e1 ![database] Request 1 ;; Wants the __@e1b customer database__
- @e2 ![store] Request 2 ;; Wants __@e2b the store__
- @e3 ![store] Request 3 ;; Wants __@e3b the store__
text @aft One of them is after __@aft2=yellow other people's orders__
--- @mp
# The obvious one is __@no2 not the one__ that gets in
[left 42]
image closed-door 1:1 w=440
[right]
big @mp1 Most people pick __@mp2 Request 1__
list plain
- @no The firewall __@no3 stops that one__
- @no4 Another one __@no5=yellow gets the orders__
```

[ti1] A firewall is a gatekeeper for a network. [g1] It reads [g1b] every request that wants to come in or go out. [g2] Then it [g2b] lets the request through, or it [g2c] turns it away. [g3] And it goes by [g3b] a list of rules. So let's watch one work. [ko] Koala Inc. sells hiking boots online. At noon on a Monday, [ti2] three requests get to its firewall. [e1] The first one wants to talk to [e1b] the customer database. [e2] The second one wants [e2b] the store, [e3] and so does [e3b] the third. [aft] One of these three is after [aft2] other people's orders. Which one is it? [pause 1.5] [mp] [mp1] Most people pick [mp2] the first. [no] And the firewall [no3] does stop that one. [no2] But it isn't the one [no4] that [no5] gets the orders. [title] In this video, we'll send all three [rules] down the firewall's list of rules, see [inside] which one gets by, and find [waf] the control that would've caught it.

## The outside of the envelope (header)

```screen
# A request travels in __@ti1* packets__
[left 42]
image envelope 1:1 w=500
[right]
big @img Each packet is a __@img2 sealed envelope__
list plain
- @msg Inside: __@msg2 the message__
--- @wri
# On the front is __@wri2* the header__
[left 38]
image envelope 1:1 w=420
[right]
doc The header ;; The front of the envelope
- @frm From | __@frm2 An internet address__
- @to To | __@to2 The store__
- @prt Port | ((@prt2 443))
--- @prt3
# A port is a number for __@ti3* the kind of service__
cards h=250
- @p4 ![bike-website] ((@p4b 443)) ;; Secure web pages
- @p5 ![database] ((@p5b 1433)) ;; The kind of database at Koala Inc.
text @srt A simple firewall __@srt2 reads the front__, and __@srt3=yellow never opens anything__
```

First, what does a firewall look at? When you ask a web site for something, your request travels in small pieces, called [ti1] packets. [img] Think of each one as [img2] a sealed envelope. [msg] There's [msg2] a message inside, [wri] and there's some writing on the front. The writing is called [wri2] the header. It says [frm] where the packet [frm2] came from, [to] and where it's [to2] going. [prt] And it gives [prt2] a port, [prt3] which is a number for [ti3] the kind of service you want. [p4] [p4b] {443|Four forty-three} is for secure web pages. [p5] [p5b] {1433|Fourteen thirty-three} is for the kind of database that Koala uses. [srt] A simple firewall sorts the mail. [srt2] It reads the front, and it [srt3] never opens anything.

## Down the list (rules)

```screen
# The list at Koala Inc. has __@ti1 four rules__
table Rule | <Action | <From | <To | Port
- @l1 1 | Permit | Anyone on the internet | __@l1b The store__ | __@l1c 443__
- @l2 2 | Permit | Staff | __@l2b The internet__ | 443
- @l3 3 | Permit | The store | __@l3b The database__ | 1433
- @l4 4 | __@l4b=yellow Deny__ | Anyone | Anything | Any
--- @r1
# Request 1 __@ti2 falls to the last rule__
[left 34]
image closed-door 1:1 w=400
[right]
table Rule | <Internet to database
- @r1a 1 Internet to store | __@r1a2=yellow No__
- @r1b 2 Staff to internet | __@r1b2=yellow No__
- @r1c 3 Store to database | __@r1c2=yellow No__
- @r1d 4 Deny anything else | __@r1d2* Denied__
--- @dd
# That last rule is __@ti3* a default deny__
[left 42]
image guest-list-rope 1:1 w=500
[right]
big @dd1 No rule says yes? __@dd2 The answer is no__
text @dd3 Nobody had to think of this // request __@dd4 ahead of time__
--- @q2
# Requests 2 and 3 __@ti4 both fit rule 1__
[left 34]
image open-door 1:1 w=400
[right]
table Header | <Request 2 | <Request 3
- @q2a From | __@q2b Internet__ | @q3b __@q3a Internet__
- @q2c To | __@q2d Store__ | @q3c __@q3d Store__
- @q2e Port | __@q2f 443__ | @q3e __@q3f 443__
- @p2 Rule 1 | __@p2b* Permitted__ | @p3 __@p3b* Permitted__
--- @ord
# The __@ti5 first rule that fits__ decides
[left 52]
table The list now | <Request 2 or 3
- @od1 1 Permit: the store | __@od2* Permitted__
- @od3 2, 3, and 4 | __@od4 Never read__
[right]
table @od0 Turned over | <Request 2 or 3
- @od5 1 Deny anything | __@od6=yellow* Denied__
- @od7 2, 3, and 4 | __@od8 Never read__
[full]
text @od9 The order of the rules __@od10 matters__
```

Here's [ti1] Koala's list, and it's short. [l1] Anybody on the internet can reach [l1b] the store, on port [l1c] {443|four forty-three}. [l2] Koala's staff can go out to [l2b] the web. [l3] The store can talk to [l3b] the database. [l4] And anything else is [l4b] denied. [r1] Now send in the first request. [ti2] It's from the internet, to the database. [r1a] Rule 1 is for the store, [r1a2] so no. [r1b] It isn't staff, [r1b2] [r1c] and it isn't the store. [r1c2] [r1d] So it falls all the way to rule 4, and it's [r1d2] denied. [dd] That last rule is called [ti3] a default deny. [dd3] Nobody had to think of this request [dd4] ahead of time. [dd1] If no rule says yes, [dd2] the answer's no. [q2] Now the second one. [q2a] [q2b] Internet, [q2c] [q2d] store, [q2e] [q2f] {443|four forty-three}. [p2] Rule 1 fits, so [p2b] it's in. And the third? [pause 0.8] [q3b] [ti4] [q3a] Internet, [q3c] [q3d] store, [q3e] [q3f] {443|four forty-three}. [p3] It's in, [p3b] as well. [pause 0.8] [ord] One more thing about a list like this. The firewall stops at [ti5] the first rule that fits. [od1] For these two, that's [od2] rule 1, [od3] so it [od4] never reads the rest. Now say that somebody [od0] turns the list over, and the deny rule goes to the top. [od5] It fits every request there is, so [od6] everything's denied, [od7] and the rules below it [od8] never get a turn. Nobody can buy boots. [od9] It's the same four rules, so the order [od10] matters.

## Open the envelopes (inside)

```screen
# On the outside, __@ti1 they are the same__
table What is in it | <Request 2 | <Request 3
- @o1 On the outside | __@o1b Internet, store, 443__ | __@o1c Internet, store, 443__
- @o2 Typed in as the order number | <@o2b __@o2c* Just a number: 4417__ | @o3 __@o3b=yellow* A command for the database__
--- @o5z
# The store __@ti2=yellow passes it along__
svg h=470
<trail y="310" stops="h1 260, h2 840, h3 1420" />
<g data-at="h1"><picture name="code-screen" x="260" y="270" width="240" height="240" /><text x="260" y="390" text-anchor="middle" font-weight="500">Request 3</text><text x="260" y="436" text-anchor="middle" class="sm ax" hl="h1b=yellow">A database command</text></g>
<g data-at="h2"><picture name="store" x="840" y="270" width="240" height="240" /><text x="840" y="390" text-anchor="middle" font-weight="500">The store</text><text x="840" y="436" text-anchor="middle" class="sm ax" hl="h2b">Takes it for a number</text></g>
<g data-at="h3"><picture name="database" x="1420" y="270" width="240" height="240" /><text x="1420" y="390" text-anchor="middle" font-weight="500">The database</text><text x="1420" y="436" text-anchor="middle" class="sm ax" hl="h3b">Rule 3 permits it</text></g>
--- @o4
# One gets an order, and one __@ti3=yellow gets them all__
buckets h=230
- @o4a ![ticket] Request 2
  - @o4b It got back __@o4c that one order__
- @o5 ![customer-cards] Request 3
  - @o5b It got back __@o5c=yellow every customer's orders__
text @sq This is __@sq2* SQL injection__: a command goes in // where __@sq3 a number should__
--- @cl0
# Which rule would __@ti4 stop it__?
[left 38]
image covered-eyes 1:1 w=440
[right]
list plain
- @cl1 Deny port 443? ;; @cl2 Then __@cl3=yellow nobody can shop__
- @cl The rules __@cl4 are not wrong__
- @cl5 They just __@cl6=yellow can't see it__
```

So let's do what the firewall can't, and open them. [ti1] On the outside, they're the same. [o1] [o1b] Same kind of sender, [o1c] same address, same port. [o2] Inside the second one is what a customer typed to look up an order. [o2b] [o2c] Just the number. [o3] Inside the third, they didn't type a number. They typed [o3b] a command for the database. [o5z] Here's what the store did with it. [h1] The command came in [h1b] as an order number. [h2] The store took it for one, [h2b] and [ti2] passed it along. [h3] And rule 3 says [h3b] that's fine, because the store's allowed to talk to the database. [o4] [o4a] The first customer [o4b] got back [o4c] that one order. [o5] [ti3] And this one [o5b] got back [o5c] everybody's. [sq] {SQL|Sequel} is the language that databases read, so this is called [sq2] {SQL|sequel} injection. A command goes in where [sq3] a number should. [cl0] So which of the four rules would you change, [ti4] to stop it? [pause 0.8] [cl1] You can't deny port {443|four forty-three}, [cl2] because that's how [cl3] everybody shops. [cl] The rules [cl4] aren't wrong. [cl5] They just [cl6] can't see it.

## A reply that nobody asked for (stateful)

```screen
# __@ti1* Packet-filtering__: the simplest kind
[left 42]
image sorter 1:1 w=500
[right]
list numbers
- @pf1 Take __@pf1b one packet__
- @pf2 Read __@pf2b the header__
- @pf3 __@pf3b=yellow Forget it__
--- @st
# __@ti2* Stateful inspection__ keeps a list
[left 42]
image guest-list-rope 1:1 w=500
[right]
doc @bk Open conversations ;; The firewall's own list
- @bk1 Started | __@bk1b 12:04__
- @bk2 From | __@bk2b Ana's laptop__
- @bk3 With | __@bk3b A supplier's site__
--- @s1
# A reply __@ti3 that nobody asked for__
table A packet says it is a reply | <Packet-filtering | <Stateful
- @s1z ...to Ana, who asked | @s1a __@s1a2 Lets it in__ | @s1b __@s1b2 Lets it in__
- @s2 ...to somebody who never asked | @s2a __@s2a2=yellow* May let it in__ | @s2b __@s2b2* Refuses it__
--- @imp
# Would it stop Request 3? __@ti4=yellow No__
[left 42]
image envelope 1:1 w=480
[right]
list plain
- @s3 It knows __@s3b who is talking__
- @s4 It does not know __@s4b=yellow what they say__
```

Could a better firewall see it? The simplest kind is called [ti1] packet-filtering. [pf1] It takes [pf1b] one packet at a time, [pf2] reads [pf2b] the header, [pf3] and [pf3b] forgets it. [st] The next kind up is [ti2] stateful inspection. [bk] It keeps a list of the conversations going on right now. [bk1] So at [bk1b] 12:04, [bk2] [bk2b] Ana in purchasing [bk3] opens [bk3b] a supplier's web site, and the firewall writes that down. [s1] A reply comes back [s1z] for Ana, [s1a] [s1a2] and both kinds [s1b] [s1b2] let it in. [s2] Then another packet turns up, and it says it's a reply, too. [ti3] But nobody at Koala ever asked for anything. [s2a] A packet filter can't check, so if the header fits a rule, [s2a2] it's in. [s2b] The stateful one looks at its list, and [s2b2] refuses it. That's a real improvement. [imp] But does it stop our third request? [ti4] No. [s3] It knows [s3b] who's talking. [s4] It still doesn't know [s4b] what they say.

## Put a reader in front of the store (waf)

```screen
# Put one that reads __@ti1 in front of the store__
svg h=600
<g data-at="w0"><picture name="globe" x="125" y="150" width="170" height="150" /><text x="125" y="200" text-anchor="middle" class="sm">Internet</text></g>
<g data-at="w1"><picture name="firewall" x="530" y="150" width="170" height="150" /><text x="530" y="200" text-anchor="middle" class="sm">Network firewall</text><text x="530" y="244" text-anchor="middle" class="sm ax" hl="w1b">Reads the outside</text></g>
<g data-at="w2"><picture name="magnifier" x="980" y="150" width="170" height="150" /><text x="980" y="200" text-anchor="middle" class="sm" hl="w2b*">Web application firewall (WAF)</text><text x="980" y="244" text-anchor="middle" class="sm ax" hl="w2c">Reads the whole request</text></g>
<g data-at="w0"><picture name="store" x="1480" y="150" width="170" height="150" /><text x="1480" y="200" text-anchor="middle" class="sm">The store</text></g>
<text x="0" y="330" class="sm" data-at="b1" hl="b1b">Request 2: order 4417</text>
<trail y="386" stops="b1 125, b1+1 530, b1+2 980, b1+3 1480" />
<text x="0" y="476" class="sm" data-at="c1" hl="c1b=yellow">Request 3: a database command</text>
<trail y="532" stops="c1 125, c1+1 530, c2 980" />
<text x="1030" y="546" class="sm" font-weight="500" data-at="c2+0.6" data-fx="fade" data-hide="1" hl="c2b=yellow">Blocked</text>
--- @fix
# Blocked, but the store is __@ti2=yellow not fixed__
[left 42]
image compensating-control-bridge 4:3 w=540
[right]
list plain
- @iv The store's own program ;; __@iv2* Input validation__: check what people type
- @iv3 The web application firewall ;; __@iv4 A second layer__
text @iv5 Keep __@iv6 both__
```

So Koala needs something that opens the envelope. [w0] Here's the way from the internet to the store. [w1] The network firewall stays where it is. It still [w1b] keeps strangers away from the database. [w2] And [ti1] in front of the store goes a [w2b] web application firewall, or {WAF|waff}. It reads [w2c] the whole web request, and it looks for the marks of an attack. [b1] [b1b] The order number goes through both, and on to the store. [c1] The third one [c1b] gets past the first firewall, the same as before. [c2] And the {WAF|waff} sees a database command where a number should be, and [c2b] blocks it. [fix] Does that fix the store? [ti2] Not really. [iv] The store's own program should check what people type, and that's called [iv2] input validation. [iv3] The {WAF|waff} is [iv4] a second layer. [iv5] You want [iv6] both, and you don't take one away because you have the other.

## What each log says (logs)

```screen
# The firewall's own record is __@ti1 its log__
[left 34]
image log-lumber-reader 1:1 w=400
[right]
code @f0 Network firewall
- @f1 12:00:07  request 1  rule 4  __@f1b DENY__
- @f2 12:00:07  request 2  rule 1  __@f2b PERMIT__
- @f3 12:00:07  request 3  rule 1  __@f3b PERMIT__
text @f4 Every line __@f5 follows the rules__
--- @t1
# Look at the second log, __@ti2 or you miss it__
[left 50]
table @t1z If you test | <You write down
- @t2 Only the first one | __@t2b=yellow "The firewall works"__
[right]
code @g0 Web application firewall
- @g1 12:00:07  request 2  __@g1b PASS__
- @g2 12:00:07  request 3  __@g2b* BLOCK__
--- @t3
# Ask what the second one __@ti3 sits in front of__
buckets h=250
- @t4 ![online-store-profile] The store
  - @t4a __@t4b The WAF reads__ its requests
- @t5 ![bike-website] A site for the dealers
  - @t5a Who reads __@t5b=yellow this one__?
```

Now say you're testing this. What would you see? [f0] In the network firewall's [ti1] log, [f1] the first request was [f1b] denied. [f2] The second was [f2b] permitted, [f3] and so was [f3b] the third. [f4] And every one of those is right. [f5] It did just what its rules say. [t1] So if [t1z] that's all you test, [t2] you'll write down that [t2b] the firewall works, and the orders can still walk out. [g0] The other log is [ti2] where you'd see it. [g1] One [g1b] passed, [g2] and one [g2b] blocked. [t3] And ask one more thing. What does this second firewall [ti3] sit in front of? [t4] [t4a] It only protects [t4b] the application behind it. [t5] If Koala has another site for its dealers, [t5a] you need to know [t5b] who's reading the mail for that one.

## Which firewall is it? (kinds)

```screen
# Name a firewall by __@ti1 what it looks at__
[left 34]
image magnifier 1:1 w=400
[right]
table Firewall | <What it looks at
- @k1 Packet-filtering | __@k1b Each header__, on its own
- @k2 Stateful inspection | The header, and __@k2b the conversation__
--- @k3
# A __@ti2* proxy__ makes the call for you
svg h=440
<trail y="300" stops="k3b 260, k3c 840, k3d 1420" />
<g data-at="k3b"><picture name="laptop" x="260" y="250" width="230" height="230" /><text x="260" y="380" text-anchor="middle" font-weight="500">Ana</text></g>
<g data-at="k3c"><picture name="phonecall" x="840" y="250" width="230" height="230" /><text x="840" y="380" text-anchor="middle" font-weight="500">Application-level firewall</text><text x="840" y="430" text-anchor="middle" class="sm ax" hl="k3f">Reads the content</text></g>
<g data-at="k3d"><picture name="globe" x="1420" y="250" width="230" height="230" /><text x="1420" y="380" text-anchor="middle" font-weight="500">The supplier's site</text></g>
text @k3e The two sides __@k3g never talk directly__, and it is __@k3h=yellow slower__
--- @k4
# A __@ti3* next-generation firewall__ knows more
[left 42]
image zero-trust-keycard 1:1 w=480
[right]
big @k4z A stateful firewall that also knows
list ticks
- @k4a (v@k4b) Which __@k4b application__ this is
- @k4c (v@k4d) Which __@k4d user__ this is
- @k4e (v@k4f) How to block attacks: ;; An intrusion __@k4f prevention system__, built in
[full]
text @k5 The __@k5b web application firewall__ (WAF) reads requests to __@k5d one application__
--- @nx
# One port, __@ti5 two very different things__
table Ana's laptop, going out | <Port | <Stateful | <Next-generation
- @n1 The supplier's web site | __@n1b 443__ | @n3 Lets it out | @n4 __@n4b* Lets it out__
- @n2 A file-sharing app | __@n2b 443__ | @n3 __@n3b=yellow Lets it out__ | @n5 __@n5b* Blocks it__
text @n6 Koala Inc.'s rule: purchasing __@n6b may not use file-sharing apps__
--- @ex
# Read the description, __@ti6 then name it__
table What it does | <The firewall
- @x1 Checks each header alone, and remembers nothing | @x1b __@x1c Packet-filtering__
- @x2 Refuses a reply that no one inside asked for | @x2b __@x2c Stateful inspection__
- @x3 Opens its own connection to the site, for the user | @x3b __@x3c Proxy__
- @x4 Lets sales use one app, and blocks another | @x4b __@x4c Next-generation__
- @x5 Reads what customers type into one web site | @x5b __@x5c Web application__
```

The exam describes a firewall, and you name it. So go by [ti1] what it looks at. [k1] [k1b] Each header, on its own: packet-filtering. [k2] The header, and [k2b] whether there's a conversation: stateful. [k3] [ti2] A proxy, or application-level firewall, [k3f] reads the content, and it works as a go-between. [k3b] It [k3c] makes the call [k3d] for you, so [k3e] the two sides [k3g] never talk directly. That's [k3h] slower. [k4] A [ti3] next-generation firewall [k4z] does what the stateful one does, [k4a] and it knows which [k4b] application this is, [k4c] and which [k4d] user. [k4e] It usually has an [k4f] intrusion prevention system built in. [k5] And the [k5b] {WAF|waff} reads web requests to [k5d] one application. [pause 0.8] [nx] Why does it help to know the application? Because these days, almost [ti5] everything goes out on the same port. [n1] When Ana opens a supplier's web site, that's port [n1b] {443|four forty-three}. [n2] When she sends files out through a file-sharing app, that's port [n2b] {443|four forty-three}, too. [n6] And say that Koala [n6b] doesn't allow those apps. [n3] A stateful firewall sees the same port twice, so [n3b] both go out. [n4] A next-generation firewall lets [n4b] the web site through, [n5] and [n5b] blocks the app. [pause 0.8] [ex] So now you can read a description, and [ti6] name the firewall. [x1] It checks each header alone, and it remembers nothing. [x1b] That's [x1c] packet-filtering. [x2] It refuses a reply that no one inside asked for. [x2b] So it remembers, and that's [x2c] stateful inspection. [x3] It opens its own connection to the site, for the user. [x3b] That's [x3c] a proxy. [x4] It lets the sales team use one app, and blocks another. [x4b] It has to know the app and the user, so it's [x4c] next-generation. [x5] And it reads what customers type into one web site. [x5b] That's [x5c] the web application firewall.

## What to look for (recap)

```screen
# From __@ti1 the outside__ of the envelope to __@ti2 the inside__
[left 70]
recap
- @r1 :mail: A header | From, to, and port: __@r1b* the outside__
- @r2 :list-ordered: The rules | From the top, and __@r2b* the last one denies__
- @r3 :phone-call: Stateful | Did __@r3b* anybody ask__ for this reply?
- @r4 :scan-text: Web application firewall | __@r4b* What does it say__?
- @r5 :store: The program itself | __@r5b* Checks__ what people type
[right]
image envelope 1:1 w=380
```

So here's what to keep. [ti1] [r1] The header is [r1b] the outside of the envelope. [r2] The rules go from the top, and [r2b] the last one says no to everything else. [r3] A stateful firewall also asks if [r3b] anybody wanted this reply. [r4] And if the attack is in the words of the request, you need [ti2] [r4b] the one that reads them. [r5] The program should still [r5b] check what people type.

## Where to go next (outro)

[links] So when a firewall's on and something still gets through, ask what it was able to read. [next] In the next video, somebody opens the wrong attachment, and we'll see how far one infected laptop can get in an office where everything's connected, and in one where it isn't.
