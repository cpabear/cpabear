---
number: 6.5
title: When a general // IT control fails
subtitle: One weak control, and everything that stands on it
bear: lantern
voice: Wren
spoken: shine
links: Information Technology Controls: the chapter, practice questions, and simulations
---

## When the base is weak (hook)

```screen
# If one fails, __@ti1=yellow what can you still trust__?
[left 38]
image cracked-base 1:1 w=490
[right]
big General IT controls
list plain
- @g1 Who can __@g1+0.4 get in__
- @g2 Who can __@g2+0.4 change the programs__
text @und Every program __@und+0.5* stands on them__
--- @wss
# At one company, __@ti2=yellow two kinds failed__
logo foot-locker
[left 38]
image shoe-store 1:1 w=490
[right]
big @chn In 2021, it bought WSS, // a chain of shoe stores
list
- (x@w1) @w1 Who can __@w1+0.4=yellow get into the systems__
- (x@w2) @w2 How __@w2+0.4=yellow the programs change__
small Foot Locker, Inc., 2022 annual report on // Form 10-K, March 2023
--- @spr
# It __@ti3=yellow did not stop__ with those two
logo foot-locker
buckets h=210
- @s1 ![servers] Automated controls
  - @s1 Done by __@s1+0.5 the affected systems__
- @s2 ![signs-report] Manual controls
  - @s2 Done by a person, with // __@s2+1.2 what those systems print__
text @s3 They "__@s3+0.3=line were also ineffective__"
--- @adv
# No errors, and still __@ti4=yellow a bad result__
logo foot-locker | kpmg
buckets h=210
- @a1 ![report] The statements
  - @a1b __@a1b+0.1* A clean opinion__
- @a2 ![cracked-base] The controls
  - @a2b __@a2b+0.1=yellow* Not effective__
text @a3 Foot Locker, Inc. said that the problems // "__@a4=line did not result in any errors__"
```

General {IT|I T} controls decide [g1] who can get into a company's systems, [g2] and who can change its programs. [und] Every program the company has stands on them. So when one of them fails, the auditor has to work out [ti1] what can still be trusted. [wss] In 2021, Foot Locker bought [chn] a chain of shoe stores called {WSS|W S S}. And in its annual report for fiscal 2022, it said that [ti2] two kinds of general {IT|I T} controls there didn't work: [w1] the ones over who can get into the systems, [w2] and the ones over changes to the programs. [spr] But the trouble [ti3] didn't stop there. [s1] The automated controls in those systems couldn't be relied on, either. [s2] And neither could the manual ones, where a person works from what the system prints. [s3] They were ineffective, too. [adv] Its auditor, {KPMG|K P M G}, gave [a1] the statements [a1b] a clean opinion. [a2] But it said that the company's controls [a2b] weren't effective. [a3] And yet the company said that the problems [a4] hadn't led to any errors. So why [ti4] the bad result? Because so much stood on those controls. [title] In this video, we follow one weak control through an audit. [hotels reach] What does it touch? [log halves] Did it do any harm? [other numbers] What else can you test? [serious] And how bad is it?

## One program, eight hotels (hotels)

```screen
# Eight hotels run on __@ti1 one program__
[left 38]
image beach-hotel 1:1 w=500
[right]
big Cave Bear Hotels
list plain
- @h1 Every room is __@h1+0.6 $120 a night__
- @h2 Leave after 6 p.m., and you // __@h2+1.0* pay for one more night__
- @h3 A private company: the AICPA's rules
--- @job
# The booking system does __@ti2 three jobs__
cards h=220
- @j1 ![hotel-check] Works out // __@j1+0.5 each bill__
- @j2 ![scissors] Stops // __@j2+0.5 a big discount__ ;; Over 15%, a manager // enters a code
- @j3 ![bills] Lists // __@j3+0.5 the unpaid bills__
--- @pln
# We planned to test each one __@ti3* once__
[left 38]
image magnifier 1:1 w=450
[right]
big One test, for the whole year
list plain
- @p1 A program does the same thing // __@p1+0.8 every time__
- @p2 __@p2+0.2=yellow* Until somebody changes it__
--- @nat
# Then we meet __@ti4 the programmer__
[left 38]
image nat-changes 1:1 w=500 | @nam Nat
[right]
list plain
- @n1 Nat __@n1+0.3 writes__ the changes
- @n2 Nat puts them __@n2+0.5 into the live system__
- @n3 __@n3+0.2=yellow* Nobody approves them__
```

Here's a small company to work with. [ti1] Cave Bear Hotels runs eight hotels on one booking system. [h1] Every room is $120 a night. [h2] And if you leave after 6 p.m., you pay for one more night. [h3] It's a private company, so we follow the AICPA's rules. [job] The booking system does [ti2] three jobs that matter to us. [j1] It works out each guest's bill. [j2] It stops a discount of more than 15%, unless a manager enters a code. [j3] And it prints the list of unpaid bills. [pln] We planned to test each of those [ti3] once, and rely on it for the whole year. We can do that because [p1] a program does the same thing every time. [p2] At least, until somebody changes it. [nat] And then we meet [ti4] the programmer, [nam] Nat. [n1] Nat writes the changes to the system. [n2] Nat also puts them into the live system, the one that the hotels use. [n3] And nobody has to approve them. So our plan doesn't work anymore.

## How far does it reach? (reach)

```screen
# Booking is in doubt. __@ti1 Payroll is not.__
svg h=560
<g data-at="b1"><rect x="0" y="0" width="290" height="300" fill="var(--track)" /><icon name="receipt-text" x="145" y="74" size="74" /><text x="145" y="190" text-anchor="middle" hl="wk2=yellow*">Guests'</text><text x="145" y="242" text-anchor="middle">bills</text></g>
<g data-at="b2"><rect x="310" y="0" width="290" height="300" fill="var(--track)" /><icon name="badge-percent" x="455" y="74" size="74" /><text x="455" y="190" text-anchor="middle" hl="wk2+0.4=yellow*">Discount</text><text x="455" y="242" text-anchor="middle">limit</text></g>
<g data-at="b3"><rect x="620" y="0" width="290" height="300" fill="var(--track)" /><icon name="printer" x="765" y="74" size="74" /><text x="765" y="190" text-anchor="middle" hl="wk2+0.8=yellow*">List of</text><text x="765" y="242" text-anchor="middle">unpaid bills</text></g>
<rect data-at="wk" x="0" y="314" width="910" height="200" fill="var(--track)" />
<g data-at="wk"><text x="455" y="384" text-anchor="middle" font-weight="500">The booking system</text><text x="455" y="456" text-anchor="middle" hl="wk+1.2=yellow*">Nobody approves changes</text></g>
<g data-at="py"><rect x="1060" y="0" width="480" height="300" fill="var(--track)" /><icon name="clock" x="1300" y="74" size="74" /><text x="1300" y="190" text-anchor="middle">Workers'</text><text x="1300" y="242" text-anchor="middle">overtime</text></g>
<rect data-at="py2" data-fx="sweep" x="1060" y="314" width="480" height="200" fill="var(--tint)" />
<g data-at="py"><text x="1300" y="384" text-anchor="middle" font-weight="500">The payroll system</text></g><g data-at="py2"><text x="1300" y="456" text-anchor="middle" hl="py2+0.8*">Every change is approved</text></g>
--- @lst
# A person does it, but __@ti2=yellow with that list__
[left 40]
image bookkeeper 1:1 w=500
[right]
big A manual control
list plain
- @l1 Each month, the credit manager calls // __@l1+1.0 everyone on the list__
- @l2 What if a bill __@l2+0.4=yellow is not on it__?
- @l3 Then __@l3+0.2=yellow* nobody calls__
--- @not
# Weak doesn't mean __@ti3=yellow wrong__
buckets h=200
- (no) @c1 ![bills] What we don't know
  - @c1 If __@c1+0.6 any bill is wrong__
- (yes) @c2 ![magnifier] What we do know
  - @c2 __@c2+0.4 One test__ is not enough now
text @c3 So, first: __@c3+0.9* did anybody use it__?
```

So how far does this reach? [b1] The bills, [b2] the discount limit, [b3] and the list all come out of the booking system. [wk] And under that system, nobody approves the changes. [wk2] So all three are in doubt. [py] But Cave Bear works out overtime in a different system, for payroll. [py2] There, every change is approved. So [ti1] payroll isn't in doubt, and that part of our plan stays as it was. [lst] Now, what about a control that a person does? [l1] Each month, the credit manager calls everyone who's on the list of unpaid bills. The person is careful, but [ti2] the list comes from the booking system. [l2] If a bill isn't on that list, [l3] nobody calls. So this one is in doubt, too. [not] One warning. A weak control doesn't mean that [ti3] the numbers are wrong. [c1] We don't know that yet. [c2] All we know is that one test isn't enough anymore. [c3] So we have to find out more, starting with a simple question. Did anybody use it?

## Did anybody use it? (log)

```screen
# Look for __@ti1 a log that Nat can't change__
[left 40]
image glass-log 1:1 w=520
[right]
list plain
- @o1 Another company hosts the system, // and __@o1+1.2 it keeps the log__
- @o2 Nat can __@o2+0.4 read__ it
- @o3 Nat __@o3+0.3* can't change__ it
--- @cnt
# 14 changes, and __@ti2=yellow two with no request__
table In the log | Signed request? | What changed
- @t1 12 changes | @t1b __@t1b+0.2 Yes__ | @t1b What was asked for
- @t2 April 12 | @t2 __@t2+0.6=yellow No__ | @t2b A color on the booking page
- @t3 July 1 | @t3 __@t3+0.5=yellow No__ | @t3b __@t3b+0.6=yellow* How a bill is worked out__
--- @edt
# What if Nat __@ti3=yellow could change the log__?
[left 48]
code The log
- March 3: new report
- April 12: page color
- @er ~~July 1: total of a bill~~
- September 9: room types
[right]
list
- (x@e1) @e1 __@e1+0.2=yellow Which__ programs changed?
- (x@e2) @e2 __@e2+0.2=yellow When__ did they change?
text @e3 Then the log __@e3+0.4=yellow* proves nothing__
```

To find out, look for a record of every change. [o1] At Cave Bear, another company hosts the booking system, and it keeps a log. [o2] Nat can read that log, [o3] [ti1] but can't change it. That's what makes it good evidence. [cnt] The log shows 14 changes this year. [t1] For 12 of them, [t1b] somebody signed a request. [t2] That leaves [ti2] two with no request. [t2b] The one in April changed a color on the booking page, and a color can't change anybody's bill. [t3] But the other one, on July 1, [t3b] changed how the system works out a bill. [edt] What if Nat [ti3] could change the log? [er] Then Nat could take a line out, and we'd never know. [e1] We couldn't say which programs changed, [e2] or when. [e3] So the log would prove nothing, and what we do next wouldn't be possible.

## One year, two programs (halves)

```screen
# On July 1, it became __@ti1* a second control__
timeline 0..12 pad=0
- @yr year gray 0..12 The year under audit
- @j1 6 July 1 ;; Nat's change
- @v1 span green 0..6 The first version
- @v2 span gray 6..12 Nat's version
text @tst So we __@tst+0.3 test each one__
--- @cmp
# The same stay, and __@ti2=yellow a different bill__
table Two guests | May | August
- @c1 Nights in the room | 3 | 3
- @c2 Left at | 1 p.m. | 1 p.m.
- @c3 Nights on the bill | 3 | @c5 __@c5+0.6=yellow 4__
- (total) @c4 The bill, at $120 a night | ((@c4 $360)) | @c6 ((@c6=yellow $480))
--- @lat
# It charges the extra night __@ti3=yellow from noon__
[left 42]
image late-checkout 1:1 w=540
[right]
table | Extra night after
- @r1 The hotels' rule | ((@r1+0.8 6 p.m.))
- @r2 Nat's version | ((@r2+0.6=yellow noon))
text @r3 For everybody who left __@r3+0.4 in between__, // the bill is __@r4=yellow $120 too high__
--- @fin
# So one half of the year __@ti4 is fine__
timeline 0..12 pad=0
- @fin year gray 0..12 The year under audit
- @fin 6 July 1 ;; Nat's change
- @n1 span green 0..6 One test is enough
- @n2 span gray 6..12 Did not work
text @n1 __@n1+2.6* The log__ shows no change to how a bill is worked out
```

So let's split the year. [yr] From January through June, [v1] the first version of the program worked out the bills. [j1] On July 1, Nat changed it. [v2] After that, it was Nat's version. For us, that's [ti1] a second control, [tst] so we test each one. [cmp] We take a guest from May and one from August. [c1] They both stayed three nights, [c2] and they both left at 1 p.m. [c3] In May, the system charged three nights, [c4] for $360. That's right. [c5] In August, it charged four, [c6] for $480. [ti2] The same stay, and $120 more. [lat] Here's why. [r1] The hotels' rule is to charge one more night after 6 p.m. [r2] In Nat's version, it starts [ti3] at noon. [r3] So for everybody who left in between, [r4] the bill is $120 too high. [fin] So now we know what our tests can cover. [n1] For January through June, [ti4] one test is enough, because the log shows no change to how a bill is worked out. [n2] Since July 1, the control hasn't worked. So for those months, we need something else.

## Is there another control? (other)

```screen
# Two questions about __@ti1 any other control__
stairs
- @q1 Are its facts // from elsewhere? | @q1n No > In doubt, too
- @q2 Does it cover // the same risk? | @q2n No > Not enough
- @q3 (end) Test it, // and rely on it
--- @dis
# A list of discounts, __@ti2=yellow from the same system__
[left 38]
image checklist 1:1 w=450
[right]
big Each hotel's manager
list plain
- @d1 Reads a list of large discounts // __@d1+1.0 every day__
- @d2 The booking system __@d2+0.4=yellow prints it__
text @d3 So it is __@d3+0.4=yellow* in doubt, too__
--- @crd
# The card company's paper __@ti3 is from outside__
[left 34]
image card 1:1 w=420
[right]
table The guest in August | Amount
- @k1 Billed, says the booking system | ((@k1+0.8=black $480))
- @k2 Paid, says the card company | ((@k2+0.8 $480))
- @k3 What it should have been | @k3b ((@k3b=yellow $360))
list
- (v@k4) @k4 It shows that __@k4+0.9 the money came in__
- (x@k5) @k5 Not that __@k5+0.4=yellow the bill was right__
--- @itm
# What __@ti4 would have caught it__?
[left 38]
image system-setup 1:1 w=490
[right]
big A second person in IT
list numbers
- @m1 Takes __@m1+0.3 the log__, every month
- @m2 Looks for __@m2+0.4 the signed request__
- @m3 Asks about __@m3+0.3* what has none__
text @m4 At Cave Bear Hotels, __@m4+0.4=yellow nobody does this__
```

The next thing to ask is if another control covers the same risk. [q1] There are [ti1] two questions to ask about it. First, do its facts come from somewhere else? [q1n] If they don't, it's in doubt, too. [q2] And second, does it cover the same risk? [q2n] If it doesn't, it isn't enough. [q3] If it passes both, you test it, and you can rely on it. Let's try two. [dis] Each hotel's manager [d1] reads a list of large discounts, every day. That sounds good. But [d2] [ti2] the booking system prints that list. [d3] So it fails the first question. [crd] The head office also compares card payments with the card company's statement. That paper [ti3] comes from outside. But look at our guest in August. [k1] The system billed $480, [k2] and the guest paid $480. They agree. [k3] And the right bill was [k3b] $360. [k4] So this control shows that the money came in, [k5] and not that the bill was right. It fails the second question. [itm] What [ti4] would've caught it? [m1] Somebody else in {IT|I T} who takes the log every month, [m2] looks for the signed request behind each change, [m3] and asks about the ones that have none. [m4] But nobody at Cave Bear does that.

## Test the numbers themselves (numbers)

```screen
# So we get facts __@ti1 from somewhere else__
[left 40]
image door-lock 1:1 w=520
[right]
list plain
- @x1 Control risk __@x1+0.4=yellow goes up__
- @x2 So we __@x2+0.3 test more__
- @x3 The locks on the doors record // __@x3+1.0* when each guest leaves__
- @x4 They are __@x4+0.4 a system of their own__
- @x5 We work out __@x5+0.8* every bill since July 1__
--- @sum
# 400 bills are __@ti2=yellow one night too high__
[left 38]
image receipts 1:1 w=470
[right]
eq @m1 400 | @m2 × $120 | @m3 **= $48,000**
list plain
- @m4 Revenue is __@m4+0.4=yellow overstated__ by $48,000
- @m5 We ask the company __@m5+0.4* to correct it__
--- @rep
# Test the list __@ti3* in both directions__
buckets h=200
- @y1 ![checklist] From the list
  - @y1 to the guests' files: // is each bill __@y1+1.6 real, and right__?
- @y2 ![filing-cabinet] From the files
  - @y2 to the list: // is any bill __@y2+1.4* missing__?
text @y0 First, does it add up to __@y0+0.8 the $310,000 in the ledger__?
--- @out
# Sometimes there is __@ti4=yellow no way around__
[left 38]
image servers 1:1 w=480
[right]
big If it all happens inside one system
list
- (x@z1) @z1 No __@z1+0.4=yellow other source__ for the facts
- (x@z2) @z2 No __@z2+0.4=yellow other control__ that works
text @z3 What does that mean // for __@z3+0.8* our opinion__?
```

With no control to rely on, [x1] our control risk goes up, [x2] and we test the numbers themselves. But we need facts that [ti1] didn't come from the booking system. [x3] The locks on the doors of the rooms record when each guest leaves, [x4] and they run on a system of their own. [x5] So we use those times, and work out every bill since July 1 again. [sum] [m1] 400 bills were [ti2] one night too high. [m2] That's $120 each, [m3] or $48,000 in all. [m4] Revenue is overstated by that much, [m5] and we ask Cave Bear to correct it. [rep] The list of unpaid bills needs work, too. [y0] First, we add it up, and see if it agrees with the $310,000 in the ledger. Then we go [ti3] in both directions. [y1] From the list to the guests' files, to see if each bill is real, and right. [y2] And from the files to the list, to see if any bill is missing. [out] That worked because we had the locks. But what if everything happens inside one system? [z1] There's no other source to test directly. Then you need a control that works. [z2] And if there isn't one, more testing [ti4] won't help. [z3] You have to think about what that means for your opinion.

## How serious is it? (serious)

```screen
# Is it small? __@ti1=yellow Not for that reason__
columns h=400 $ lines=1
- @s1 gray What went wrong | ((@s1+0.8=black 48000))
- @s2 green Our materiality | ((@s2+0.6 200000))
text @s3 Ask __@s3+0.4* what could happen__, not only what did
--- @chn
# Follow it __@ti2 to the numbers__
svg h=420
<trail y="196" stops="v1 200, v2 780, v3 1360" />
<g data-at="v1"><icon name="shield-alert" x="200" y="82" size="80" /><text x="200" y="270" text-anchor="middle" hl="v1+0.4">Nobody approves</text><text x="200" y="322" text-anchor="middle">the changes</text></g>
<g data-at="v2"><icon name="receipt-text" x="780" y="82" size="80" /><text x="780" y="270" text-anchor="middle" hl="v2+0.8">Any bill</text><text x="780" y="322" text-anchor="middle">could be wrong</text></g>
<g data-at="v3"><icon name="banknote" x="1360" y="82" size="80" /><text x="1360" y="270" text-anchor="middle" hl="v3+0.4">$9 million</text><text x="1360" y="322" text-anchor="middle">of room revenue</text></g>
text @mw A big mistake is reasonably possible, so it is // __@mw+2.2=yellow* a material weakness__
--- @tel
# What comes next depends on __@ti3 the company__
table | Cave Bear Hotels // (AICPA) | A public company // (PCAOB, integrated audit)
- @w1 We tell them | __@w1+1.2 In writing__ | In writing
- @w2 Opinion on controls | @w2 __@w2+0.4 None__ | @w2b __@w2c=yellow Adverse__
- @w3 Opinion on the statements | __@w3+1.0 Can be clean__ | @w4 __@w4+1.2* Can be clean__
--- @fix
# A fix in October __@ti4=yellow does not reach back__
timeline 0..12 pad=0
- @fix year gray 0..12 The year under audit
- @fix 6 July 1 ;; Nat's change
- @fix 9 October 1 ;; Corrected, and __@f1 approval needed__
- @fix span gray 0..6 The first version works
- @f3 span gray 6..9 Still extra work
- @f2 span green 9..12 The fix helps
text @f4 A public company's opinion on controls // is __@asof as of year-end__, here December 31
text @f6 So a fix can count, if it runs __@f5* long enough to test__
```

Last question. How serious is this? [s1] We found $48,000, [s2] and our materiality is $200,000. So is it small? [ti1] No, not for that reason. [s3] You judge a weak control by what could happen, and not only by what did. [chn] So [ti2] follow it to the numbers. [v1] Nobody approves the changes. [v2] So the program that works out every bill could be wrong. [v3] And behind those bills is $9 million of revenue. [mw] A material misstatement is reasonably possible, and that makes this a material weakness. [tel] What comes next [ti3] depends on the company. [w1] We tell Cave Bear about it, in writing. [w2] There's no opinion on its controls. [w2b] In an integrated audit of a public company, there is one. And with a material weakness at year-end, [w2c] it's adverse. [w3] The opinion on the statements can still be clean, once the mistakes are corrected, and we have enough evidence. [w4] That's how Foot Locker got one of each. [fix] And what if Cave Bear corrects the program on October 1, [f1] and from then on, every change needs approval? [f2] That helps from October on. [f3] But it [ti4] doesn't reach back. The bills from July through September still need the extra work. [f4] At a public company, the opinion on controls is [asof] as of year-end, here December 31. [f6] So a fix in October can count, if the new control runs [f5] long enough before then for the auditor to test it.

## Recap (recap)

```screen
# One weak control, __@ti1 six questions__
recap
- @r1 :layers: How far does it reach? | __@r1b* Everything in that system__
- @r2 :scroll-text: Did it happen? | __@r2b* A log that they can't change__
- @r3 :calendar-range: Did the program change? | __@r3b* Test each version__
- @r4 :git-compare: Is there another control? | __@r4b* Other facts, same risk__
- @r5 :calculator: No control left? | __@r5b* Test the numbers, and the lists__
- @r6 :triangle-alert: How serious is it? | __@r6b* What could happen__
```

So when a general {IT|I T} control fails, ask [ti1] six questions. [r1] How far does it reach? [r1b] To every control and report in that system, and to the people who use those reports. [r2] Did anything happen? [r2b] Look for a log that they can't change. [r3] Did the program change? [r3b] Then test each version, for its own months. [r4] Is there another control? [r4b] It needs facts from somewhere else, and it has to cover the same risk. [r5] If there isn't one, [r5b] test the numbers, and the lists that you use. [r6] And how serious is it? [r6b] That depends on what could happen.

## Where to go next (outro)

[links] One weak control doesn't end the audit. It tells you where to look next. [next] Next time, a company tells us how it sells its bikes, and we draw it, one shape at a time, until the problems show. [date] Watch this one again first, if any of it was shaky.
