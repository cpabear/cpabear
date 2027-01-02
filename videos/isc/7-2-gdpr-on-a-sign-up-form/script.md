---
number: 7.2
title: GDPR on a sign-up form
subtitle: Who it reaches, and six principles, one line at a time
bear: journal
spoken: shine
---

## Cub says it's not their law (hook)

```screen
# __@g0* The GDPR__ is Europe's privacy law
[left 40]
image law-and-lock 1:1 w=440
[right]
list plain
- @g1 What can a company __@g1b ask you for__?
- @g2 What can it __@g2b do with the answers__?
- @g3 What can you __@g3b make it do__?
small General Data Protection Regulation
--- @cu
# Cub Entertainment __@cu1 streams movies__
[left 42]
image television 1:1 w=460
[right]
list plain
- @cu2 Its people are __@cu2b in the United States__
- @cu3 So are __@cu3b its servers__
--- @fr
# __@fr2 The sign-up form__
doc Create your account ;; Cub Entertainment
- @f1 (hl@f1) Email |
- @f2 (hl@f2) Passport number | Required
- @f3 (hl@f3) Phone, for signing in | Required
- @f4 (hl@f4) I agree to everything | Ticked
--- @img
# "__@el5=yellow European law doesn't apply__"
[left 42]
image phonecall 1:1 w=500 | @img Elena
[right]
list plain
- @img She signed up last month, __@el1 in Madrid__
- @el2 Now __@el2b=yellow an advertiser__ keeps calling
- @el3 She asked __@el3b what it does with her data__
- @el4 The answer: __@el4b=line "We're a U.S. company"__
```

[g0] The GDPR is Europe's privacy law. [g1] It says what a company can [g1b] ask you for, [g2] what it can [g2b] do with the answers, [g3] and what you can [g3b] make it do. [pause 0.8] [cu] Cub Entertainment [cu1] streams movies. [cu2] Everybody who works there is [cu2b] in the United States, [cu3] and so are [cu3b] its servers. [fr] This is what you [fr2] fill in to sign up. [f1] Your email address. [f2] Your passport number, for some reason. [f3] Your phone number. [f4] And a box that's been ticked for you. [img] Elena filled it in last month, [el1] in Madrid. [el2] Now [el2b] an advertiser keeps calling her phone, [el3] and she's asked Cub [el3b] what it's doing with her data. [el4] Cub says that it's [el4b] a U.S. company, so [el5] European law doesn't apply. Is that right? [title] In this video, we'll find out [reach] who the GDPR reaches, and then we'll mark up [form small] that form, one line at a time.

## Draw a line around Europe (reach)

```screen
# Outside the EU, but __@ct its viewers are inside__
svg h=440
<rect x="0" y="0" width="745" height="440" fill="var(--track)" /><rect x="805" y="0" width="775" height="440" fill="var(--tint)" opacity="0.5" />
<text x="36" y="54" class="ax">Outside the EU</text><text x="841" y="54" class="ax">In the EU</text>
<path data-at="line" data-fx="draw" data-d="1" d="M775 0V440" stroke="var(--green)" stroke-width="6" fill="none" pathLength="1000" stroke-dasharray="1000" />
<g data-at="cub"><picture name="television" x="370" y="320" width="230" height="230" /><text x="370" y="380" text-anchor="middle" font-weight="500">Cub Entertainment</text><text x="370" y="424" text-anchor="middle" class="ax">A U.S. company</text></g>
<road y="210" from="540" to="1030" around="775" data-at="cub2" />
<g data-at="cub2"><picture name="movie-night" x="1200" y="320" width="230" height="230" /><text x="1200" y="380" text-anchor="middle" font-weight="500">Viewers in Spain</text><text x="1200" y="424" text-anchor="middle" class="ax">Pay in euros</text></g>
big @cub3! Offers a service to people in the EU: __@cub3b* covered__
--- @bank
# What about __@bk a U.S. bank__ with French customers?
svg h=440
<rect x="0" y="0" width="745" height="440" fill="var(--track)" /><rect x="805" y="0" width="775" height="440" fill="var(--tint)" opacity="0.5" />
<text x="36" y="54" class="ax">Outside the EU</text><text x="841" y="54" class="ax">In the EU</text>
<path d="M775 0V440" stroke="var(--green)" stroke-width="6" fill="none" />
<g><picture name="bank" x="180" y="320" width="230" height="230" /><text x="180" y="380" text-anchor="middle" font-weight="500">A U.S. bank</text></g>
<road y="210" from="310" to="430" data-at="bank2" />
<g data-at="bank2"><picture name="waiting-line" x="560" y="320" width="230" height="230" /><text x="560" y="380" text-anchor="middle" font-weight="500">French customers</text><text x="560" y="424" text-anchor="middle" class="ax">Live in Chicago</text></g>
big @bank3! It isn't about the passport: __@bank4=yellow* not covered__
--- @app
# What about __@ap a U.S. app__?
svg h=440
<rect x="0" y="0" width="745" height="440" fill="var(--track)" /><rect x="805" y="0" width="775" height="440" fill="var(--tint)" opacity="0.5" />
<text x="36" y="54" class="ax">Outside the EU</text><text x="841" y="54" class="ax">In the EU</text>
<path d="M775 0V440" stroke="var(--green)" stroke-width="6" fill="none" />
<g><picture name="smartphone" x="370" y="320" width="230" height="230" /><text x="370" y="380" text-anchor="middle" font-weight="500">A U.S. app</text></g>
<road y="210" from="540" to="1030" around="775" data-at="app2" />
<g data-at="app2"><picture name="map-and-footprints" x="1200" y="320" width="230" height="230" /><text x="1200" y="380" text-anchor="middle" font-weight="500">People in Italy</text><text x="1200" y="424" text-anchor="middle" class="ax">Tracked by the app</text></g>
big @app3! Monitors people in the EU: __@app4* covered__
--- @toy
# And __@ty the other way around__?
svg h=440
<rect x="0" y="0" width="745" height="440" fill="var(--track)" /><rect x="805" y="0" width="775" height="440" fill="var(--tint)" opacity="0.5" />
<text x="36" y="54" class="ax">Outside the EU</text><text x="841" y="54" class="ax">In the EU</text>
<path d="M775 0V440" stroke="var(--green)" stroke-width="6" fill="none" />
<g data-at="toy"><picture name="toys" x="1200" y="320" width="230" height="230" /><text x="1200" y="380" text-anchor="middle" font-weight="500">A toy maker</text><text x="1200" y="424" text-anchor="middle" class="ax">In Munich</text></g>
<road y="210" from="1030" to="540" around="775" data-at="toy2" />
<g data-at="toy2"><picture name="family" x="370" y="320" width="230" height="230" /><text x="370" y="380" text-anchor="middle" font-weight="500">Its customers</text><text x="370" y="424" text-anchor="middle" class="ax">In Canada</text></g>
big @toy3! Established in the EU: __@toy4* covered__
text @toy5! Wherever __@toy6 the customers are__, or __@toy7 the servers__
```

The GDPR is the European Union's law on personal data. [line] So draw a line at the edge of the EU, and see what's on each side. [cub] Cub's on the outside. [cub2] But it sells subscriptions, in euros, to people in Spain. It's offering a service to [ct] people who are in the EU. [cub3] That's [cub3b] enough, so Cub's wrong. [bank] Now [bk] a U.S. bank. [bank2] It has customers who are French, and they live in Chicago. Is the bank covered? [pause 1.5] [bank3] No. [bank4] It isn't about the passport. It's about where the people are. [app] Next, [ap] a U.S. app. It doesn't sell anything. [app2] It just tracks what people do while they're in Italy. [app3] That's monitoring their behavior, [app4] and that counts, too. [toy] And the last one's [ty] the other way around. The company's in Munich, [toy2] and all of its customers are in Canada. [toy3] It's [toy4] covered, because the company itself is established in the EU. [toy5] It doesn't matter [toy6] where the customers are, or [toy7] where the servers are.

## A website isn't enough (site)

```screen
# Is __@w0 a website__ enough?
[left 42]
image laptop 1:1 w=480
[right]
list plain
- @w1 The website __@w1b opens in Madrid__
- @w2 So does __@w2b nearly every website__
- @w3 That alone __@w3b=yellow* proves nothing__
--- @sg
# Look for signs that it __@sg2* means to do business there__
cards h=240
- @s1 ![coins] __@s1b Prices in euros__
- @s2 ![form] __@s2b Sign-up in Spanish__
- @s3 ![van] __@s3b Delivery in the EU__
text @s4 Not just visible in Spain: __@s5* it is selling there__
--- @rp
# It needs __@rp2* a representative__ in the EU
[left 42]
image region 1:1 w=460
[right]
list plain
- @rp0 It has __@rp1 no office there__
- @rp3 So it names somebody, __@rp3b in writing__
- @rp4 Elena and the authorities __@rp4b can write to them__
- @rp5 __@rp5b The company still answers__ for itself
```

Be careful with [w0] one thing. [w1] Cub's website [w1b] opens in Madrid. [w2] But so does [w2b] nearly every website in the world, [w3] and that doesn't mean that [w3b] they all have to follow the GDPR. [sg] You're looking for signs that the company [sg2] means to do business there. [s1] The price is [s1b] in euros. [s2] You can sign up [s2b] in Spanish. [s3] A store might [s3b] deliver to addresses in the EU. Put those together, and [s4] Cub isn't just visible in Spain. [s5] It's selling there. [pause 0.8] [rp] And there's one more thing that follows. [rp0] Cub has [rp1] no office in the EU. [rp3] So it has to name [rp2] a representative there, [rp3b] in writing. [rp4] That gives Elena, and the authorities, [rp4b] an address in Europe to write to. [rp5] But [rp5b] Cub still answers for everything that it does.

## Before you press the button (form)

```screen
# The GDPR has __@fm0* six principles__
[left 42]
image form 1:1 w=460
[right]
list plain
- @fm3 This form __@fm3b=yellow breaks them all__
- @fm1 __@fm2 Three__ are on this page
--- @p1
# Movies don't need __@p1b=yellow your passport__
[left 42]
image passport 1:1 w=440
[right]
big @q1 __@q1b* Data minimization__
list plain
- @q1c It does not mean __@q1d=yellow collect nothing__
- @q1e Collect __@q1f what the purpose needs__, // and stop
--- @p2
# Her phone number was __@p2b for signing in__
[left 42]
image megaphone 1:1 w=440
[right]
text @p2c Then it went to __@p2d=yellow an advertiser__
big @q2 __@q2b* Purpose limitation__
list plain
- @q2c Collected for __@q2d one reason__
- @q2e Not used for another __@q2f that doesn't fit__
--- @p3
# The box was __@p3b=yellow ticked for her__
doc
- (hl@p3) I agree to everything | Ticked
big @q3 __@q3b* Lawfulness, fairness, // and transparency__
list plain
- @q3c __@q3d A lawful reason__
- @q3e __@q3f Fair to her__
- @q3g __@q3h In the open__
--- @cs
# Real consent is __@cs0 four things__
[left 40]
image signing 1:1 w=440
[right]
list
- (v@cs1) __@cs1b Freely given__
- (v@cs2) __@cs2b Specific__
- (v@cs3) __@cs3b Informed__
- (v@cs4) __@cs4b Unambiguous__
text @cs5 Ticked for her, and it says everything: // __@cs6=yellow what did she agree to__?
--- @lb
# Consent is one of __@lb0* six lawful bases__
cards h=150
- @lb1 ![signing] __@lb1b Consent__
- @lb2 ![contract] __@lb2b A contract__
- @lb3 ![statehouse] __@lb3b A legal obligation__
- @lb4 ![siren] __@lb4b Saving a life__
- @lb5 ![public-school] __@lb5b The public interest__
- @lb6 ![scale] __@lb6b Legitimate interests__
```

So now the form. The GDPR has [fm0] six principles, and [fm3] Cub manages to [fm3b] break all of them. [fm1] [fm2] Three are on this page. [pause 1.5] [p1] Start with the passport number. Cub streams movies. It doesn't need [p1b] your passport for that. [q1] That's [q1b] data minimization. [q1c] It doesn't mean that you [q1d] collect nothing. [q1e] It means that you collect [q1f] what the purpose needs, and stop. [p2] The phone number sounds reasonable. It's [p2b] for signing in. [p2c] But then Cub gave it to [p2d] an advertiser. [q2] That's [q2b] purpose limitation. [q2c] You can't collect something for [q2d] one reason, [q2e] and then use it for another one [q2f] that doesn't fit with it. [p3] And then [p3b] the box. [q3] [q3b] Everything you do with somebody's data has to be [q3c] [q3d] lawful, [q3e] [q3f] fair, [q3g] and [q3h] out in the open. [cs] Consent is one way to make it lawful, but it has to be [cs0] [cs1] [cs1b] freely given, [cs2] [cs2b] specific, [cs3] [cs3b] informed, [cs4] and [cs4b] unambiguous. [cs5] If the box was ticked for her, and it says everything, [cs6] what exactly did she agree to? [lb] [lb1] Consent isn't the [lb1b] only way, though. There are [lb0] six lawful bases. [lb2] Cub uses her email address to give her the service that she's paying for, and that's [lb2b] a contract. It doesn't need a box. [pause 0.8] [lb3] The next one is [lb3b] a legal obligation, like a tax law. [lb4] Then there's [lb4b] saving somebody's life, [lb5] and a job done in [lb5b] the public interest, like running a public school. [lb6] And the last one is the company's own [lb6b] legitimate interests, like keeping its website safe, as long as they don't outweigh her rights.

## The small print (small)

```screen
# __@sm1 Three more__ are in the small print
doc The small print
- Your details can't be changed |
- We keep your account forever |
- Our staff can see your password |
--- @p4
# "Your details __@p4b=yellow can't be changed__"
[left 42]
image eraser 1:1 w=460
[right]
text @p4c If she moves, __@p4d=yellow it stays wrong__
big @q4 __@q4b* Accuracy__
list plain
- @q4c Keep it __@q4d right__
- @q4e Correct it __@q4f without delay__
--- @p5
# "We keep your account __@p5b=yellow forever__"
[left 42]
image dusty-files 1:1 w=460
[right]
big @q5 __@q5b* Storage limitation__
list plain
- @q5c No longer needed? Then it can't __@q5d say whose it is__
- @q5e Encrypting it __@q5f=yellow doesn't help__
- @q5g The problem is that __@q5h it is still there__
--- @p6
# "Our staff __@p6b=yellow can see your password__"
[left 42]
image typing 1:1 w=480
[right]
big @q6 __@q6b* Integrity and confidentiality__
list plain
- @q6c That means __@q6d security__
- @q6e Only __@q6f one of the six__ is about security
- @q6g Lock it up, and you can still __@q6h=yellow break the other five__
```

Most people never read the bottom of the page. [sm1] The other three are down there. [pause 2] [p4] Her details [p4b] can't be changed. [p4c] So if she moves, or somebody typed it wrong, [p4d] it stays wrong. [q4] That breaks [q4b] accuracy. [q4c] Cub has to keep the data [q4d] right, [q4e] and correct it [q4f] without delay. [p5] It keeps her account [p5b] forever. [q5] That's [q5b] storage limitation. [q5c] When you don't need it anymore, you can't keep it in a form that [q5d] says whose it is. [q5e] Encrypting it [q5f] doesn't help, because the problem isn't who can read it. [q5g] The problem is that [q5h] it's still there. [p6] And the staff [p6b] can see her password. [q6] That's [q6b] integrity and confidentiality, [q6c] which means [q6d] security. [q6e] Notice that only [q6f] one of the six is about security. [q6g] You can lock data up perfectly, and still [q6h] break the other five.

## The new form (after)

```screen
# The same form, __@a0 fixed__
table On the form | Before | After
- Passport number | Required | @a1 __@a1b* Gone__
- Phone, for signing in | Required | @a2 __@a2b* If you like__
- The box | I agree to everything | @a3 __@a3b* Send me offers, not ticked__
- Your details | Can't be changed | @a4 __@a4b* Edit, any time__
- Your account | Kept forever | @a5 __@a5b* Deleted after you leave__
--- @ls
# Did the company __@ls2 lose anything__?
[left 42]
image television 1:1 w=460
[right]
list plain
- @ls1 Staff can't __@ls1b read the passwords__
- @ls3 It can still __@ls3b stream movies__
- @ls4 It can still __@ls4b get paid__
text @ls5 A number that it never collected // __@ls6* can't be stolen__
small @ls7 __@ls7b Data protection by design and by default__
```

Here's [a0] how Cub might fix it. [a1] The passport number's [a1b] gone. [a2] The phone number's [a2b] up to her, and it's only for signing in. [a3] There's one box, for one thing, and [a3b] nobody's ticked it for her. She can take it back just as easily. [a4] She can change her details [a4b] whenever she wants. [a5] And when she leaves, her account's [a5b] deleted, once nothing needs it. [ls] [ls1] It also stores the passwords so that its staff [ls1b] can't read them. Did Cub [ls2] lose anything? [ls3] It can still [ls3b] stream movies, [ls4] and still [ls4b] get paid. [ls5] And a passport number that it never collected [ls6] can't be stolen. [pause 0.8] [ls7] Building the form like this from the start has a name, too. It's [ls7b] data protection by design and by default.

## What Elena can ask for (ask)

```screen
# Elena has __@e0 a right to know__
[left 44]
image show-me-my-data 1:1 w=520
[right]
big @e1 __@e1b* The right of access__
list plain
- @e2 What the company __@e2b does with her data__
- @e3 And __@e3b a copy__ of it
--- @rt
# Her __@rt2 other rights__
cards h=150
- @r1 ![eraser] __@r1b Rectification__ ;; @r1c Fix a mistake
- @r2 ![erase-one-customer] __@r2b Erasure__ ;; @r2c Be forgotten
- @r3 ![locked-files] __@r3b Restriction__ ;; @r3c Keep it, but don't use it
- @r4 ![van] __@r4b Portability__ ;; @r4c Take it elsewhere
- @r5 ![megaphone] __@r5b Objection__ ;; @r5c No more calls
- @r6 ![robot] __@r6b Automated decisions__ ;; @r6c Not by a computer alone
--- @dl
# The company has __@dl2* one month__ to answer
[left 42]
image calendar 1:1 w=440
[right]
list plain
- @dl3 The answer is __@dl3b free__
- @dl4 A complex one can take __@dl4b two more months__
- @dl5 If it tells her, and why, __@dl5b in the first month__
--- @er
# Erasure __@er1=yellow has limits__
[left 42]
image bills 1:1 w=440
[right]
list plain
- @er2 A tax law says to __@er2b keep her invoices__
- @er3 The company __@er3b keeps those__, and erases the rest
- @er4 And it __@er4b tells her why__
```

Now go back to what Elena asked. What is Cub doing with her data? The GDPR gives her [e0] a right to know. [e1] It's called [e1b] the right of access. [e2] Cub has to tell her [e2b] what it's doing, [e3] and give her [e3b] a copy. [rt] She has [rt2] other rights, too. [r1] [r1c] She can have a mistake fixed. That's [r1b] rectification. [r2] [r2c] She can have her data erased, and people call [r2b] that the right to be forgotten. [r3] With [r3b] restriction, [r3c] Cub keeps the data, but stops using it. [r4] With [r4b] portability, [r4c] she takes it to another service. [r5] She can [r5b] object, [r5c] and that always stops advertising, so the phone goes quiet. [r6] And if a decision really matters to her, [r6b] she usually doesn't have to let [r6c] a computer make it alone. [dl] How long does Cub have? [dl2] One month from her request, [dl3] and the answer is [dl3b] free. [dl4] If the request is complex, Cub can take [dl4b] two more months. [dl5] But it has to tell her that, and say why, [dl5b] in the first month. [er] And the right to erase [er1] has limits. [er2] Say that a tax law tells Cub to [er2b] keep her invoices. [er3] Then it [er3b] keeps those, and erases the rest, [er4] and it [er4b] tells her why.

## A code instead of a name (code)

```screen
# A code instead of a name is __@vt still about Elena__
svg h=440
<g data-at="v1" data-fx="fade"><rect x="0" y="0" width="640" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g><g style="font-family:'Source Serif 4',serif"><text data-at="v1" x="40" y="68" font-weight="500">What the analysts get</text><path data-at="v1" class="gr" d="M40 98H600" /><text data-at="v1" x="40" y="172" hl="v1b">Viewer 7731</text><text data-at="v1" x="600" y="172" text-anchor="end">40 movies</text></g>
<g data-at="v2" data-fx="fade"><rect x="940" y="0" width="640" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g><g style="font-family:'Source Serif 4',serif"><text data-at="v2" x="980" y="68" font-weight="500">The key, kept apart</text><path data-at="v2" class="gr" d="M980 98H1540" /><text data-at="v2" x="980" y="172">Viewer 7731</text><text data-at="v2" x="1540" y="172" text-anchor="end" hl="v3">Elena Vega</text></g>
<path data-at="v3" data-fx="draw" data-d="1" d="M320 270V340H1260V270" stroke="var(--green)" stroke-width="6" fill="none" pathLength="1000" stroke-dasharray="1000" />
<text data-at="v3b" x="790" y="410" text-anchor="middle" font-weight="500" hl="v3c*">Still personal data</text>
--- @v4
# The word is __@v4b* pseudonymization__
[left 42]
image id-badge 1:1 w=430
[right]
list plain
- @v5 It __@v5b lowers the risk__
- @v6 The GDPR __@v6b still applies__
text @v7 Personal data is anything about a person // __@v7b who can be identified__
list plain
- @v8 By a __@v8b number__, a __@v8c location__, or an __@v8d online ID__
--- @sp
# Some data gets __@sp0 even more protection__
[left 42]
image medicine 1:1 w=430
[right]
big @sp1 __@sp1b* Special categories__
list plain
- @sp2 __@sp2b Health__
- @sp3 __@sp3b Religion__, and __@sp3c race__
- @sp4 A __@sp4b fingerprint__ that identifies her
text @sp5 Off limits, unless __@sp5b a narrow exception__ fits
```

Cub's analysts have a good question. They want to know what people watch, and they don't care who. [v1] So Cub gives them a list with codes in it. [v1b] Viewer 7731 watched 40 movies. [v2] The names are in another file, and the analysts can't open it. Is that still personal data? [pause 1.5] [v3b] [v3c] Yes. [v3] Put the two together, and [vt] it's Elena again. [v4] That's called [v4b] pseudonymization, [v5] and it [v5b] lowers the risk, [v6] but the GDPR [v6b] still applies. [v7] Personal data is anything about a person [v7b] who can be identified, [v8] even through a [v8b] number, a [v8c] location, or an [v8d] online ID. [pause 0.8] [sp] And some personal data gets [sp0] even more protection. [sp1] The GDPR calls it [sp1b] special categories. [sp2] It's things like somebody's [sp2b] health, [sp3] their [sp3b] religion, their [sp3c] race, [sp4] or [sp4b] a fingerprint that's used to identify them. [sp5] A company can't touch any of that, unless [sp5b] a narrow exception fits.

## Who answers for it (roles)

```screen
# So __@ro0 who is responsible__ for all of this?
buckets h=230
- @c1 ![television] Cub Entertainment
  - @c1b __@c1c* The controller__
  - @c2 Decides __@c2b why__, and __@c2c how__
- @r1 ![servers] Ursa Cloud
  - @r1b __@r1c* The processor__
  - @r2 Follows __@r2b its instructions__, under a contract
text @hb HIPAA's name for a company like this: __@hb2 business associate__
--- @r3
# Can Ursa Cloud __@r3b hire another processor__?
[left 44]
image processor-follows-orders 1:1 w=500
[right]
list plain
- @r4 Only with __@r4b* the controller's written permission__
- @r5 And it needs that __@r5b first__
--- @c3
# The controller has to __@c3b* be able to show it__
[left 42]
image audit 1:1 w=470
[right]
big @c4 __@c4b* Accountability__
list plain
- @c5 Some people count it as __@c5b a seventh__
- @c6 The exam's blueprint __@c6b counts six__
--- @br
# What if somebody __@br0 breaks in__?
[left 42]
image siren 1:1 w=430
[right]
list plain
- @br1 The processor tells the controller __@br1b without undue delay__
- @br2 The controller tells the authority __@br2b* within 72 hours__
- @br3 Unless it is __@br3b unlikely to put anybody at risk__
```

So [ro0] who's responsible for all of this? [c1] Cub is [c1b] [c1c] the controller. [c2] It decides [c2b] why it collects the data, and [c2c] how it's used. [r1] The data sits at a company called Ursa Cloud, [r1b] and that's [r1c] the processor. [r2] It works on [r2b] Cub's instructions, under a contract. [hb] HIPAA had a name for a company like this, too. That was the [hb2] business associate, in the last video. [r3] And if Ursa wants to [r3b] pass some of the work to another processor, [r4] it needs [r4b] Cub's written permission [r5] [r5b] first. [c3] The controller doesn't only have to follow the six principles. It has to [c3b] be able to show that it does. [c4] That's called [c4b] accountability. [c5] Some people count it as [c5b] a seventh, [c6] but the exam's blueprint [c6b] counts six. [pause 0.8] [br] And what if somebody [br0] breaks in? [br1] Ursa has to tell Cub [br1b] without undue delay. [br2] Cub then has to tell the authority [br2b] within 72 hours of finding out, [br3] unless the breach is [br3b] unlikely to put anybody at risk.

## Six to remember (recap)

```screen
# Read the form, and __@rc0 ask six things__
recap
- @k1 :scale: Is it allowed? | @k1b __@k1c* Lawfulness, fairness, and transparency__
- @k2 :target: Is it used for what you said? | @k2b __@k2c* Purpose limitation__
- @k3 :minimize-2: Did you need it? | @k3b __@k3c* Data minimization__
- @k4 :pencil: Is it right? | @k4b __@k4c* Accuracy__
- @k5 :hourglass: Do you still need it? | @k5b __@k5c* Storage limitation__
- @k6 :lock: Is it safe? | @k6b __@k6c* Integrity and confidentiality__
```

Here are the [rc0] six, in order. [k1] Is it allowed, and does she know about it? [k1b] That's [k1c] lawfulness, fairness, and transparency. [k2] Is it used for what you said? [k2b] [k2c] Purpose limitation. [k3] Did you need it in the first place? [k3b] [k3c] Data minimization. [k4] Is it right? [k4b] [k4c] Accuracy. [k5] Do you still need it? [k5b] [k5c] Storage limitation. [k6] And is it safe? [k6b] [k6c] Integrity and confidentiality.

## Where to go next (outro)

[links] So before you argue about whose law it is, look at where the company is, and where the people are. [next] In the next video, the rules aren't a law at all. A contract enforces them. We'll follow one card number through a coffee shop, and find out why somebody's checking the tablet that plays the music.
