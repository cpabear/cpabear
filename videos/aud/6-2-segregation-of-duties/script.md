---
number: 6.2
title: Segregation of duties: spot the person with too much power
subtitle: Four people, eight jobs, and one check for $900
bear: camera
voice: Brendon
spoken: shine
links: COSO Framework: the chapter and practice questions
---

## One person, and a city's money (hook)

```screen
# No one person should be able to __@ti1 take and hide__
[left 38]
image pass-file 1:1 w=490
[right]
big Segregation of duties
list plain
- @one One person __@one+0.4 does part of a job__
- @two Another person __@two+0.4 does the rest__
--- @dx
# A small city trusted __@ti2 one person__
[left 38]
image government 1:1 w=500
[right]
big Dixon, Illinois
text @cmp Its comptroller ran __@cmp+0.6 the city's money__
text @quo A city commissioner said that the // comptroller "looks after __@quo2=line every tax dollar__"
small Said in 2011, and quoted by // the U.S. Court of Appeals, Seventh Circuit
--- @acc
# About __@ti3=yellow $53 million__ was stolen from Dixon
svg h=520
<trail y="330" stops="d1 230, d2 790, d3 1350" />
<g data-at="d1"><picture name="government" x="230" y="290" width="300" height="270" /><text x="230" y="410" text-anchor="middle">The city's money</text><text class="ax" x="230" y="464" text-anchor="middle" hl="d1y">Since 1990, on false bills</text></g>
<g data-at="d2"><picture name="bank" x="790" y="290" width="300" height="270" /><text x="790" y="410" text-anchor="middle" hl="d2b">A hidden account</text><text class="ax" x="790" y="464" text-anchor="middle">In the city's name</text></g>
<g data-at="d3"><picture name="horses" x="1350" y="290" width="300" height="270" /><text x="1350" y="410" text-anchor="middle" hl="d3b">More than 400 horses</text><text class="ax" x="1350" y="464" text-anchor="middle">And one person's own life</text></g>
--- @end1
# It ended when __@ti4 someone else did the job__
[left 38]
image wrong-statement 1:1 w=480
[right]
big __@yrs About 21 years later__
list plain
- @vac The comptroller took // __@vac+0.8 a long vacation__
- @may The mayor got to see // __@may2 a statement for that account__
text @sop "The scheme was not particularly // __@sop2=line sophisticated__."
small The vacation: CBS News Chicago, 2012. The quotation: // U.S. Court of Appeals, Seventh Circuit, 2013
```

Segregation of duties means that you split a job between people, [one] so that one person does part of it, [two] and somebody else does the rest. That way, no one person can [ti1] take something and hide it, too. [dx] Here's what happens without it. Dixon is a small city in Illinois, and it trusted [ti2] one person, [cmp] its {comptroller|controller}, with the city's money. In 2011, a city commissioner said that the {comptroller|controller} [quo] "looks after [quo2] every tax dollar," the way that you'd look after your own. [acc] But nobody else was looking at what really happened to them. [d1] Since [d1y] 1990, the city's money had been going, on false bills, [d2] into an account in the city's name that [d2b] only the {comptroller|controller} controlled. [d3] It paid for that person's own life, and for [d3b] more than 400 horses. In all, about [ti3] $53 million was stolen. [end1] Then, [yrs] about 21 years later, it came out by accident. [vac] The {comptroller|controller} went on a long vacation, [ti4] somebody else did the job, [may] and a [may2] bank statement for that account reached the mayor. A court said later that the scheme [sop] was [sop2] "not particularly sophisticated." [title] In this video, we'll look at [arc] the three jobs to keep apart. Then we'll go into [office] a small office, find who has too much power, [take] see what that person could do, [move] and fix it without hiring anybody. We'll do the same for [buy] what the company buys. And at the end, we'll look at [small] very small companies, [timing] at controls that work before or after, [kinds] and at the other kinds of controls.

## Three jobs to keep apart (arc)

```screen
# Keep these __@ti1 three jobs__ apart
cards h=250
- @c1 ![stamp] __@c1+0.4* A__uthorization ;; Says __@c1b yes__ to it
- @c2 ![ledger] __@c2+0.4* R__ecordkeeping ;; __@c2b Writes it down__
- @c3 ![safe] __@c3+0.4* C__ustody ;; __@c3b Holds__ the money // or the goods
--- @dx2
# In Dixon, __@ti2=yellow one person__ had all three
table The job | What it was in Dixon
- @a1 Authorization | @a1 __@a1+0.8 Moving the money__
- @a2 Recordkeeping | @a2 __@a2+0.5 The bills and the reports__
- @a3 Custody | @a3 __@a3+0.5 The hidden account__
note @inc __@inc1* Incompatible duties__ ;; Two jobs that let one person __@inc3 take something__, and __@inc2* hide it, too__
```

There are [ti1] three jobs to keep apart, and their first letters spell arc. [c1] A is for authorization. That's the person who [c1b] says yes. [c2] R is for recordkeeping. That's the person who [c2b] writes it down. [c3] And C is for custody. That's whoever [c3b] holds the money, or the goods, or can get to them. [dx2] In Dixon, [ti2] one person had all three. [a1] The {comptroller|controller} could move the money, [a2] make up the bills and the reports, [a3] and use the account. The exam calls jobs like these [inc] [inc1] incompatible duties. If one person has two of them, that person can take something, and [inc2] hide it, too. So ask both questions, every time. [inc3] Could they take it? And could they hide it?

## Four people in a small office (office)

```screen
# A small company that sells __@ti1 on credit__
[left 38]
image canoe-shop 1:1 w=490
[right]
big Kodiak Canoe Co.
list plain
- @mk It makes __@mk+0.6 canoes__
- @kc __@kc2 Camps and lodges__ buy them
- @ml They pay later, // by __@ml2 a check in the mail__
--- @grid
# Who has __@ti2 too much power__?
svg h=606
<g><picture name="ruby" x="800" y="176" width="190" height="176" /><text x="800" y="226" text-anchor="middle" font-weight="500">Ruby</text></g>
<g><picture name="fern" x="1010" y="176" width="190" height="176" /><text x="1010" y="226" text-anchor="middle" font-weight="500" hl="who=yellow*">Fern</text></g>
<g><picture name="otis" x="1220" y="176" width="190" height="176" /><text x="1220" y="226" text-anchor="middle" font-weight="500">Otis</text></g>
<g><picture name="walt" x="1430" y="176" width="190" height="176" /><text x="1430" y="226" text-anchor="middle" font-weight="500">Walt</text></g>
<g data-at="hd"><text class="ax sm" x="0" y="226">The job</text><text class="ax sm" x="440" y="226">Its kind</text></g>
<path class="gr" d="M0 254H1530" />
<g data-at="j1"><text x="0" y="312">Approve write-offs</text><text class="ax sm" x="440" y="312">Authorization</text></g>
<path class="gr" d="M0 340H1530" />
<circle data-at="j1" cx="800" cy="297" r="19" fill="var(--text)" />
<g data-at="j2"><text x="0" y="396">Take in the checks</text><text class="ax sm" x="440" y="396">Custody</text></g>
<path class="gr" d="M0 424H1530" />
<circle data-at="j2" cx="1010" cy="381" r="19" fill="var(--text)" />
<g data-at="j3"><text x="0" y="480">Record payments</text><text class="ax sm" x="440" y="480">Records</text></g>
<path class="gr" d="M0 508H1530" />
<circle data-at="j3" cx="1010" cy="465" r="19" fill="var(--text)" />
<g data-at="j4"><text x="0" y="564" hl="j4b">Reconcile the bank</text><text class="ax sm" x="440" y="564">Review</text></g>
<circle data-at="j4" cx="1010" cy="549" r="19" fill="var(--text)" />
```

Now let's try that on a small company, called Kodiak. [mk] It makes canoes by hand. [kc] [kc2] Camps and lodges buy them, [ti1] on credit, [ml] and pay later, with [ml2] a check in the mail. [grid] When you audit a company like this, draw a grid, with the people across the top, [hd] and the jobs down the side. Here are the four people in Kodiak's office. [j1] Ruby, the owner, approves write-offs, when a customer isn't ever going to pay. [j2] Fern opens the mail, and takes in the checks. [j3] Fern also records the payments, in each customer's account. [j4] And at the end of the month, Fern compares the books with the bank. [j4b] That's the bank reconciliation. So [ti2] who has too much power? Look down each column for a person with more than one mark. [who] It's Fern, with three. That doesn't mean that Fern would steal. It means that nobody would know.

## What Fern could take, and hide (take)

```screen
# Fern could keep __@ti1 one check__
[left 38]
image check 1:1 w=470
[right]
big Otter Camps mails $900
list plain
- @kp Fern __@kp+0.4=yellow keeps the check__
- @ow The records still say that // __@ow2 Otter Camps owes $900__
- @cl So Otter Camps __@cl2 will complain__
--- @lap
# Hide it with __@ti2 the next customer's check__
table A check comes in | Fern records it for
- @l1 $900 from Otter Camps, Monday | @l1b __@l1b+0.2=yellow Nobody__
- @l2 $900 from Sloth Lodge, Thursday | @l2b __@l2b+0.5 Otter Camps__
- @l3 A third customer's, next week | @l3b __@l3b+0.6 Sloth Lodge__
note @lp __@lp1* Lapping__ ;; Each new check __@lp2 covers for the one before it__
--- @rec
# Or hide it in __@ti3 the bank reconciliation__
[left 54]
doc Bank reconciliation ;; Kodiak Canoe Co., March 31
- @r1 Balance at the bank | $41,100
- @r2 Deposit in transit | ((@r2b=yellow $900))
- @r3 Balance in the books | $42,000
[right]
image fern 1:1 w=330
text @fr __@fr+0.4 Fern added that deposit__, // and it __@nv+0.4=yellow never arrives__
--- @wo
# Or call it __@ti4 a bad debt__?
[left 38]
image ruby 1:1 w=470
[right]
big Only Ruby can approve that
list plain
- @ask Fern has to __@ask+0.3 ask__
- @rc And Ruby can __@rc+0.3 call Otter Camps__
text @one1 One job in other hands, and // __@one2* one way to hide is gone__
```

Say that Otter Camps mails in a check for $900, [ti1] and [kp] Fern keeps it. Taking it was easy. But [ow] in the records, [ow2] Otter Camps still owes the money. It'll get another bill, [cl] and [cl2] it'll complain. So Fern has to hide it, and there are three ways to try. [lap] One is [ti2] the next customer's check. [l1] The check from Otter Camps [l1b] is never recorded. [l2] On Thursday, Sloth Lodge pays $900, [l2b] and Fern records that one for Otter Camps. [l3] Next week, a third customer's check [l3b] is recorded for Sloth Lodge. That's called [lp] [lp1] lapping. Each new check [lp2] covers for the one before it, so Fern can never stop. [rec] A second way is [ti3] the bank reconciliation. This time, Fern records the payment, so Otter Camps is happy. [r1] But the bank has $41,100, [r3] and the books say $42,000. [r2] So Fern adds a deposit in transit, as if [r2b] $900 were on its way to the bank. [fr] Nobody else reads this page, [nv] so nobody sees that it never arrives. [wo] And the third way is to say that Otter Camps [ti4] won't ever pay. But for that, [ask] Fern has to ask Ruby, [rc] and Ruby can pick up the phone. [one1] So look at that. One job was in other hands, and [one2] one way to hide it was gone.

## Move two jobs, and hire nobody (move)

```screen
# Fern gives away __@ti1 two jobs__
svg h=606
<g><picture name="ruby" x="800" y="176" width="190" height="176" /><text x="800" y="226" text-anchor="middle" font-weight="500">Ruby</text></g>
<g><picture name="fern" x="1010" y="176" width="190" height="176" /><text x="1010" y="226" text-anchor="middle" font-weight="500" hl="left">Fern</text></g>
<g><picture name="otis" x="1220" y="176" width="190" height="176" /><text x="1220" y="226" text-anchor="middle" font-weight="500">Otis</text></g>
<g><picture name="walt" x="1430" y="176" width="190" height="176" /><text x="1430" y="226" text-anchor="middle" font-weight="500">Walt</text></g>
<g><text class="ax sm" x="0" y="226">The job</text><text class="ax sm" x="440" y="226">Its kind</text></g>
<path class="gr" d="M0 254H1530" />
<g><text x="0" y="312">Approve write-offs</text><text class="ax sm" x="440" y="312">Authorization</text></g>
<path class="gr" d="M0 340H1530" />
<circle cx="800" cy="297" r="19" fill="var(--text)" />
<g><text x="0" y="396">Take in the checks</text><text class="ax sm" x="440" y="396">Custody</text></g>
<path class="gr" d="M0 424H1530" />
<circle cx="1010" cy="381" r="19" fill="var(--text)" />
<g><text x="0" y="480">Record payments</text><text class="ax sm" x="440" y="480">Records</text></g>
<path class="gr" d="M0 508H1530" />
<circle cx="1010" cy="465" r="17" fill="none" stroke="var(--ahead)" stroke-width="4" />
<circle data-at="m1+0.7" cx="1220" cy="465" r="21" fill="var(--green)" />
<pointer from="1040 458" to="1184 458" class="green" data-at="m1" bend="-0.16" />
<g><text x="0" y="564">Reconcile the bank</text><text class="ax sm" x="440" y="564">Review</text></g>
<circle cx="1010" cy="549" r="17" fill="none" stroke="var(--ahead)" stroke-width="4" />
<circle data-at="m2+0.7" cx="1430" cy="549" r="21" fill="var(--green)" />
<pointer from="1040 542" to="1394 542" class="green" data-at="m2" bend="-0.16" />
--- @now
# Fern can still take it, but __@ti2 cannot hide it__
table If Fern keeps the $900 check | Can Fern?
- @q1 Record another check in its place | @q1b __@q1b+0.2* No__, Otis does that
- @q2 Make up a deposit in transit | @q2b __@q2b+0.2* No__, Walt does that
- @q3 Call it a bad debt | @q3b __@q3b+0.2* No__, Ruby does that
text @cal And Otter Camps still gets a bill, so __@cal2 it calls__
--- @coll
# Now it takes __@ti3=yellow two people__
cards h=300
- @f1 ![fern] Fern ;; Takes the check
- @f2 ![otis] Otis ;; Records __@f2+0.8 the next check in its place__
text @cw That is __@cw2* collusion__, and __@cw3=yellow no split can stop it__ for sure
--- @vacs
# So __@ti4 a vacation__ is a control, too
[left 38]
image hammock 1:1 w=480
[right]
list plain
- @va Someone else __@va2 does the job__ // for two weeks
- @vb And sees what was __@vb2* hidden__
text @vc In Dixon, that is __@vc+0.5 how it came out__
```

So let's move [ti1] two of Fern's jobs. [m1] Otis will record the payments, [m2] and Walt will reconcile the bank. Nobody new was hired, and Fern [left] still takes in the checks. [now] Now try it again. Fern keeps the check from Otter Camps. That can still happen. But can Fern [ti2] hide it? [q1] Record another check in its place? [q1b] No, Otis does that. [q2] Make up a deposit in transit? [q2b] No, Walt does that. [q3] Call it a bad debt? [q3b] No. That was always Ruby's job. [cal] So Otter Camps gets another bill, and [cal2] it calls. [coll] To get away with it now, it takes [ti3] two people. [f1] Fern would take the check, [f2] and Otis would have to record the next customer's check in its place. [cw] When people work together like that, it's called [cw2] collusion. Segregation of duties makes it much harder, but [cw3] it can't rule it out. [vacs] That's one reason why many companies make everybody take [ti4] a vacation. [va] For two weeks, [va2] somebody else does the job, [vb] and gets to see anything that was [vb2] hidden. [vc] In Dixon, that's how it all came out.

## What the company buys (buy)

```screen
# Now look at __@ti1 what it buys__
svg h=606
<g><picture name="ruby" x="800" y="176" width="190" height="176" /><text x="800" y="226" text-anchor="middle" font-weight="500">Ruby</text></g>
<g><picture name="fern" x="1010" y="176" width="190" height="176" /><text x="1010" y="226" text-anchor="middle" font-weight="500">Fern</text></g>
<g><picture name="otis" x="1220" y="176" width="190" height="176" /><text x="1220" y="226" text-anchor="middle" font-weight="500" hl="bo=yellow*">Otis</text></g>
<g><picture name="walt" x="1430" y="176" width="190" height="176" /><text x="1430" y="226" text-anchor="middle" font-weight="500" hl="bw=yellow*">Walt</text></g>
<g><text class="ax sm" x="0" y="226">The job</text><text class="ax sm" x="440" y="226">Its kind</text></g>
<path class="gr" d="M0 254H1530" />
<g data-at="b1"><text x="0" y="312">Approve orders</text><text class="ax sm" x="440" y="312">Authorization</text></g>
<path class="gr" d="M0 340H1530" />
<circle data-at="b1" cx="1430" cy="297" r="19" fill="var(--text)" />
<g data-at="b2"><text x="0" y="396">Receive the goods</text><text class="ax sm" x="440" y="396">Custody</text></g>
<path class="gr" d="M0 424H1530" />
<circle data-at="b2" cx="1430" cy="381" r="19" fill="var(--text)" />
<g data-at="b3"><text x="0" y="480">Record the bills</text><text class="ax sm" x="440" y="480">Records</text></g>
<path class="gr" d="M0 508H1530" />
<circle data-at="b3" cx="1220" cy="465" r="19" fill="var(--text)" />
<g data-at="b4"><text x="0" y="564">Sign the payments</text><text class="ax sm" x="440" y="564">Custody</text></g>
<circle data-at="b4" cx="1220" cy="549" r="19" fill="var(--text)" />
--- @wm
# Walt could __@ti2=yellow take home a boat motor__
[left 38]
image walt-motor 1:1 w=490
[right]
big It costs $2,400
list plain
- @w1 Walt __@w1+0.4 approves the order__
- @w2 Walt __@w2+0.4 signs that it came__
- @w3 And the company __@w3+0.4=yellow pays for it__
--- @om
# And Otis could __@ti3=yellow pay a false bill__
[left 54]
doc Birch Paint Supply ;; Bill to Kodiak Canoe Co.
- @o1 Varnish, 12 cans | @o1 __@o1b $600__
- @o2 Ordered by | [q:Nobody]
- @o3 Recorded by | __@o3+0.4=yellow Otis__
- @o4 Paid by | __@o4+0.4=yellow Otis__
[right]
image otis 1:1 w=350
text @o5 Nobody else __@o5+0.4=yellow ever sees it__
--- @fx
# Again, __@ti4 move two jobs__
svg h=606
<g><picture name="ruby" x="800" y="176" width="190" height="176" /><text x="800" y="226" text-anchor="middle" font-weight="500">Ruby</text></g>
<g><picture name="fern" x="1010" y="176" width="190" height="176" /><text x="1010" y="226" text-anchor="middle" font-weight="500">Fern</text></g>
<g><picture name="otis" x="1220" y="176" width="190" height="176" /><text x="1220" y="226" text-anchor="middle" font-weight="500">Otis</text></g>
<g><picture name="walt" x="1430" y="176" width="190" height="176" /><text x="1430" y="226" text-anchor="middle" font-weight="500">Walt</text></g>
<g><text class="ax sm" x="0" y="226">The job</text><text class="ax sm" x="440" y="226">Its kind</text></g>
<path class="gr" d="M0 254H1530" />
<g><text x="0" y="312">Approve orders</text><text class="ax sm" x="440" y="312">Authorization</text></g>
<path class="gr" d="M0 340H1530" />
<circle cx="1430" cy="297" r="17" fill="none" stroke="var(--ahead)" stroke-width="4" />
<circle data-at="n1+0.7" cx="1010" cy="297" r="21" fill="var(--green)" />
<pointer from="1400 290" to="1046 290" class="green" data-at="n1" bend="0.16" />
<g><text x="0" y="396">Receive the goods</text><text class="ax sm" x="440" y="396">Custody</text></g>
<path class="gr" d="M0 424H1530" />
<circle cx="1430" cy="381" r="19" fill="var(--text)" />
<g><text x="0" y="480">Record the bills</text><text class="ax sm" x="440" y="480">Records</text></g>
<path class="gr" d="M0 508H1530" />
<circle cx="1220" cy="465" r="19" fill="var(--text)" />
<g><text x="0" y="564">Sign the payments</text><text class="ax sm" x="440" y="564">Custody</text></g>
<circle cx="1220" cy="549" r="17" fill="none" stroke="var(--ahead)" stroke-width="4" />
<circle data-at="n2+0.7" cx="800" cy="549" r="21" fill="var(--green)" />
<pointer from="1190 542" to="836 542" class="green" data-at="n2" bend="0.16" />
text @tri Before Ruby signs: __@tr1 an order__, __@tr2 the goods__, and __@tr3 a bill__
```

Now do the same for [ti1] what the company buys. [b1] Walt approves the orders, [b2] and also receives the goods. [b3] Otis records the bills, [b4] and signs the payments. Who has too much power now? [bw] Walt does, [bo] and so does Otis. [wm] Walt could order a boat motor that nobody needs, for $2,400. [w1] Walt approves the order, [w2] signs that it came, [ti2] and takes it home. [w3] And the company pays for it. [om] And Otis could make up a bill. [o1] Say that it's [o1b] $600, for varnish. [o2] Nobody ordered any, and none ever came. [o3] But Otis records it, [o4] and Otis [ti3] pays it, [o5] and nobody else ever sees it. [fx] So we [ti4] move two jobs again. [n1] Fern approves the orders, [n2] and Ruby signs the payments. [tri] And before Ruby signs, three papers have to match: [tr1] the order from Fern, [tr2] a note from Walt that the goods came, [tr3] and the bill that Otis recorded. So now, Otis would need help to get a false bill paid.

## When there are only two people (small)

```screen
# What if there are __@ti1 only two people__?
cards h=290
- @s1 ![ruby] Ruby, the owner ;; __@s1b Reads__ every bank statement ;; __@s1c Approves__ every payment
- @s2 ![fern] Fern ;; Does the rest
text @com __@com2* Compensating controls__ make up for // __@com3 the people who are not there__
--- @lim
# But __@ti2=yellow who checks the owner__?
[left 38]
image boss 1:1 w=480
[right]
list
- (v@v1) @v1 The owner sees // __@v1+0.6 what a clerk could hide__
- (x@x1) @x1 But an owner can // __@x1+0.6=yellow ignore any control__
--- @out
# If one person still has too much, __@ti3 ask outside__
buckets h=210
- @g1 ![letter] __@g1+0.6 Ask the customers__
  - @g1b What do they __@g1c owe__?
- @g2 ![bank] __@g2+0.6 Ask the bank__
  - @g2b What is __@g2c in the account__?
text @g3 Those answers __@g3b* do not pass through Fern__
```

But what if the company has [ti1] only two people? You can't split four jobs between them. [s1] So the owner steps in. Ruby [s1b] reads every bank statement, [s1c] and approves every payment. [s2] Fern does the rest. [com] Those are called [com2] compensating controls, because they make up for [com3] the people who aren't there. A question about a very small company usually wants that answer. [lim] It works, with one weak point. [v1] The owner sees what a clerk could hide. [x1] But [ti2] nobody checks the owner, who can ignore any control in the company. [out] And what if one person still has too much power? Then we trust those records less, and we [ti3] ask outside the company. [g1] We write to the customers, [g1b] and ask what [g1c] they owe. [g2] We ask the bank [g2b] what's [g2c] in the account. [g3] Those answers [g3b] don't pass through Fern.

## Before it happens, or after (timing)

```screen
# A control works __@ti1 before__, or __@ti2 after__
svg h=490
<path d="M0 270H1560" stroke="var(--text)" stroke-width="4" /><circle cx="780" cy="270" r="13" fill="var(--text)" /><picture name="cash" x="780" y="240" width="210" height="190" /><text x="780" y="336" text-anchor="middle" font-weight="500">Money goes out</text>
<g data-at="t1"><text x="0" y="60" font-weight="500" hl="t1+0.4">Preventive</text><text class="ax" x="0" y="116">Stops it</text></g>
<g data-at="t2"><text x="1080" y="60" font-weight="500" hl="t2+0.4">Detective</text><text class="ax" x="1080" y="116">Finds it</text></g>
<g data-at="e1"><circle cx="170" cy="270" r="10" fill="var(--green)" /><text x="170" y="420" text-anchor="middle">The system blocks</text><text x="170" y="474" text-anchor="middle">an unknown supplier</text></g>
<g data-at="e1b"><circle cx="530" cy="270" r="10" fill="var(--green)" /><text x="530" y="420" text-anchor="middle">Jobs are</text><text x="530" y="474" text-anchor="middle" hl="e1b+0.3">kept apart</text></g>
<g data-at="e2"><circle cx="1020" cy="270" r="10" fill="var(--green)" /><text x="1020" y="420" text-anchor="middle">Walt reconciles</text><text x="1020" y="474" text-anchor="middle">the bank each month</text></g>
<g data-at="e3"><circle cx="1400" cy="270" r="10" fill="var(--green)" /><text x="1400" y="420" text-anchor="middle">Ruby reads each</text><text x="1400" y="474" text-anchor="middle" hl="e3b">change to the list</text></g>
--- @same
# The same review can be __@ti3 either one__
table Ruby reads the payments | Which kind?
- @u1 Before they go out | @u1b! __@u1b* Preventive__
- @u2 A month later | @u2b! __@u2b* Detective__
text @mix A company needs a __@mix2 mix of the two__
text @act And finding something helps only if __@act2 somebody fixes it__
```

The exam also asks when a control works. [t1] A preventive control stops the mistake [ti1] before it happens. [e1] Say that the system won't pay a supplier that isn't on the company's list. [e1b] Keeping jobs apart is preventive, too. [t2] A detective control finds it [ti2] after. [e2] That's Walt, with the bank reconciliation. [e3] And every month, Ruby reads a report of [e3b] each change to that list of suppliers, and asks about any that looks wrong. [same] But be careful, because [ti3] one review can be either. [u1] If Ruby reads the payments before they go out, that's [u1b] preventive. [u2] If Ruby reads the same list a month later, it's [u2b] detective. Look at the time, and not at the name. [mix] A company needs [mix2] both, some done by people, and some by a computer. [act] And finding a mistake only helps if [act2] somebody fixes it.

## The other kinds of controls (kinds)

```screen
# Splitting jobs is __@ti1 one kind__ of control activity
cards h=150
- @k1 ![stamp] Approval
- @k2 ![invoice] Verification
- @k3 ![marked-return] Reconciliation
- @k4 ![safe] Physical
- @k5 ![laptops] Logical access
- @k6 ![teacher] Supervision
--- @lock
# A lock is no use if __@ti2=yellow anybody can log in__
[left 38]
image canoe-rack 1:1 w=490
[right]
big Kodiak Canoe Co. locks its shed
list plain
- @n1 But anybody can log in, // and __@n1b=yellow ship a canoe to a friend__
text @n2 The system is __@n2b* a door__, too
```

Keeping duties apart is [ti1] one kind of control activity, and the exam names others. [k1] Approvals. [k2] Verifications, like checking that a bill matches the order. [k3] Reconciliations. [k4] Physical controls, like a safe. [k5] Logical access, which means who can log in to what. [k6] And supervision, when a boss checks a few reconciliations that somebody else did. [lock] And the physical kind needs the logical kind. Kodiak locks its shed every night. [n1] But if [ti2] anybody can log in to the system, [n1b] somebody could ship a canoe to a friend, and the lock won't matter. [n2] So the system is [n2b] a door, too, and it needs a lock of its own.

## Who has too much power (recap)

```screen
# Could they take it, and __@ti1 could they hide it__?
recap
- @z1 :split: Three jobs to keep apart | __@z1b* Authorize, record, hold__
- @z2 :user-search: One name, two jobs | __@z2b* Too much power__
- @z3 :arrow-left-right: The way to fix it | __@z3b* Move one job__
- @z4 :users: What can still beat it | __@z4b* Collusion__
- @z5 :store: Only two people | __@z5b* The owner checks__
- @z6 :clock: Before, or after | __@z6b* Preventive, or detective__
```

So here's how to work these questions. [z1] Keep three jobs apart: [z1b] authorizing, recording, and holding. [z2] Look for one name with two of them, [z2b] because that person has too much power. [ti1] Could they take it, and could they hide it? [z3] To fix it, [z3b] move one job to somebody else. [z4] What can still beat it is [z4b] collusion. [z5] In a very small company, [z5b] the owner checks. [z6] And a control that works before is [z6b] preventive, and after is detective.

## Where to go next (outro)

[links] So it was never about whether you trust Fern. It's about what one person could do with nobody else looking. [next] In the next video, we'll go behind that login, to a program that pays the bills, and the one person who can change it. [date] Talk to you soon.
