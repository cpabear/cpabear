---
number: 4.3
title: Who gets the collateral: // priority and default
subtitle: Two lenders, one machine, and not enough money
bear: coins
voice: Brendon
spoken: shine
---

## Two lenders, one machine (hook)

```screen
# Two lenders, and __@one=yellow one machine__
[left 48]
image tug 3:2 w=660
[right]
list plain
- @cl Both have a claim // on __@cl+0.6 the same property__
- @ne There is __@ne+0.4=yellow not enough__ for both
- @wh Who gets paid __@wh+0.4* first__?
--- @sr
# Sears had __@ti2 two lines of lenders__
logo sears
[left 38]
image closed-store 1:1 w=500
[right]
list plain
- @s1 Bankrupt in __@s1+0.4 October 2018__
- @s2 It owed them // about __@s2+0.7* $2.7 billion__
- @s3 Collateral for both: mostly // __@s3+0.9 the goods in its stores__
--- @wo
# What was left __@ti3 for the second line__?
stack @wo max=2.15 The collateral: __@wo2 about $2.15 billion__
- @c1 gray 1.96 __@c1+0.6 $1.96 billion__ ;; The claims ahead
- @c2 green 0.19 __@c2b* $190 million__ ;; The second line
text @alr It had __@alr+0.4=yellow already gotten more__ than that, so it got no more
small In re Sears Holdings Corp., federal appeals court in New York, 2022
```

Two lenders have a claim on [one] the same machine. [cl] Both of them did the paperwork. [ne] But when it's sold, there won't be enough money for both. [wh] So who gets paid first? It's a big question. [sr] Take Sears. When it went bankrupt, it had [ti2] two lines of lenders. [s1] That was in October 2018. [s2] It owed the two of them about $2.7 billion, [s3] and for both, the collateral was mostly the goods in its stores. [wo] A judge put the value of it at [wo2] about $2.15 billion. [c1] The claims ahead took $1.96 billion of that. [c2] So for the second line, it was worth only about [c2b] $190 million. [alr] And it had already gotten more than that, so it got no more. That's what it means to be [ti3] second in line. [title] In this video, [first change] we'll put two lenders in order, and then change the facts. We'll see [seller] how a seller can jump ahead of both, [buyer] who can buy the goods free of every claim, [more] and who else may come first. Then the borrower stops paying. We'll look at [take] how the machine is taken, [money] who gets the money, [keep] and what else can happen to it.

## Kodiak Corp. or the bank? (first)

```screen
# Panda Industries __@ti1 owes two lenders__
[left 40]
image bamboo-saw 1:1 w=510
[right]
list plain
- @ma Its machine cuts bamboo // for __@ma+0.8 chairs__
- @k0 Kodiak Corp. lent it __@k0+0.7 $25,000__
- @b0 A bank lent it __@b0+0.4 $30,000__
- @bo The machine is collateral // for __@bo+0.8* both loans__
--- @dt
# Look at __@ti2 the dates__
timeline 3..58 pad=40
- @d1 10 w=250 Jan 10 ;; Kodiak Corp. lends
- @d2 32 w=220 Feb 1 ;; __@bf+0.2* The bank files__
- @d3 41 w=230 Feb 10 ;; Kodiak Corp. // files, too
- @d4 51 w=220 Feb 20 ;; The bank lends
--- @both
# Now both lenders __@ti3 are perfected__
table | Lent | Filed | Perfected
- @r0 Kodiak Corp. | __@r0+0.8 Jan 10__ | @r1 Feb 10 | @r1b __@r1b+0.6 Feb 10__
- @r2 The bank | @r2 Feb 20 | @r2b ((@r2b+0.6 Feb 1)) | @r2 Feb 20
--- @ru
# The first to __@ru2* file or perfect__ wins
[left 38]
image banker 1:1 w=500 | @g0 The bank
[right]
list plain
- @g1 The bank: __@g1+0.7* February 1__
- @g2 Kodiak Corp.: __@g2+0.5 February 10__
- @g3 It lent its money first, // but it __@g3+1.2=yellow filed later__
```

[ti1] Panda Industries has two lenders. [ma] It makes bamboo chairs, and it has a machine that cuts the bamboo. [k0] It owes $25,000 to Kodiak, [b0] and $30,000 to a bank. [bo] And the same machine is the collateral for both. [dt] Now look at [ti2] the dates. [d1] On January 10, Kodiak lends its money, and Panda signs. [d2] On February 1, Panda signs an agreement with the bank, and [bf] the bank files right away, before it has lent or promised a dollar. [d3] On February 10, Kodiak files, too. [d4] And on February 20, the bank finally pays out its loan. [both] Now both of them [ti3] are perfected. So who's first? [r0] Kodiak lent first. [r1] It filed on February 10, [r1b] and it was perfected that same day. [r2] The bank wasn't perfected until February 20, when it paid out the loan. [r2b] But it filed on February 1. [ru] When both are perfected, the first one to [ru2] file or perfect wins, whichever comes earlier. [g0] For the bank, [g1] that's February 1. [g2] For Kodiak, it's February 10. So the bank is first. [g3] Kodiak lent its money weeks before, but it left the filing for later.

## Change the facts (change)

```screen
# Did they __@ti1 both perfect__?
stairs
- @q1 Did either of them // perfect? | @q1b No > The first // to attach
- @q2 Did both // of them perfect? | @q2b No > The one // that did
- @q3 (end) The first to file // or perfect
--- @fx
# One machine, __@ti2 three answers__
table | The bank | Kodiak Corp. | Who is first?
- @t1 Both file | Feb 1 | Feb 10 | The bank
- @t2 The bank does not | __@t2+0.8=yellow Never__ | Feb 10 | @t2b __@t2b* Kodiak Corp.__
- @t3 Nobody files | Never | __@t3+0.8=yellow Never__ | @t3b __@t3b* Kodiak Corp.__
text @wy It attached first, on __@wy+0.6 January 10__
```

That was the case where [ti1] both of them perfected. The exam likes to change that, so ask two questions. [q1] Did either of them perfect? [q1b] If not, it's the first one whose claim attached. [q2] Did they both perfect? [q2b] If only one did, that one wins. Perfected beats unperfected, whatever the dates are. [q3] And if they both did, it's the first to file or perfect, as we just saw. [fx] Let's try that on [ti2] our two lenders. [t1] When both file, the bank is first. [t2] Now say that the bank forgets to file. [t2b] Then only Kodiak is perfected, so Kodiak wins. [t3] And if nobody files? [t3b] It's Kodiak again. [wy] Its claim attached on January 10, before the bank had an agreement at all.

## The seller who jumps ahead (seller)

```screen
# Panda Industries buys __@ti1 a second machine__
[left 40]
image factory-machine 1:1 w=500
[right]
list plain
- @n1 The seller __@n1+0.4 gives it credit__
- @n2 And keeps a claim on it, // a __@n2b* purchase-money security interest__
- @n3 The bank's claim __@n3+0.9=yellow covers it too__
- @n4 And the bank filed // __@n4+0.6=yellow months ago__
--- @tw
# The seller has __@ti2* 20 days__
timeline 0..30 pad=40
- @x1 5 w=300 June 3 ;; The machine arrives
- @x2 20 w=240 June 18 ;; The seller files
- @x3 25 w=240 June 23 ;; __@x3+0.8 The last day__
- @x4 span green 5..25 20 days
text @x5 The seller is first // on this machine, __@x5+0.9* ahead of the bank__
--- @iv
# Goods to sell have __@ti3=yellow a stricter rule__
buckets h=210
- @e1 ![factory-machine] A machine to use
  - @e2 File within __@e2+0.4* 20 days__ // after it arrives
- @v1 ![packages] Lamps to sell
  - @v2 Be perfected __@v2+0.3* when they arrive__
  - @v3 And tell the earlier lender // __@v3+0.8* before that__
--- @fx1
# What if it is __@fx2 attached to the building__?
[left 38]
image factory 1:1 w=480
[right]
big @fx3 A furnace is __@fx3+0.4* a fixture__
list plain
- @fx4 File with __@fx4+0.6* the real estate records__
- @fx5 Also within __@fx5+0.5 20 days__
- @fx6 Then the seller comes // __@fx6+0.8 ahead of the mortgage__
```

There's one kind of lender who can jump ahead of an earlier one. In May, Panda orders [ti1] a second machine. [n1] The seller gives it credit, [n2] and keeps a claim on that machine. That's a [n2b] purchase-money security interest. [n3] But the bank's agreement covers every machine that Panda ever gets, [n4] and the bank filed months ago. So does the bank come first here, too? [tw] It doesn't, if the seller is quick. It has [ti2] 20 days. [x1] The machine arrives on June 3. [x4] Count 20 days, [x3] and the last day is June 23. [x2] The seller files on June 18, [x5] so on this one machine, it's ahead of the bank. Without its credit, there'd be no machine. [iv] But if the goods are there [ti3] to be sold, the rule is stricter. [e1] For a machine that Panda uses, [e2] the seller has 20 days. [v1] Say that Panda's store also sells lamps, and buys them on credit. [v2] Then the lamp maker has to be perfected already when the lamps arrive. [v3] And before that, it has to give notice to the bank. [fx1] One more kind. What if the thing is [fx2] attached to the building? Panda buys a big furnace on credit, and it's built into the factory. [fx3] That's called a fixture. [fx4] The seller files with the county's real estate records this time, [fx5] and it has 20 days again. [fx6] Then, on the furnace, it comes ahead of a bank that already had a mortgage on the building.

## Who can buy the goods free (buyer)

```screen
# Molly buys a chair __@ti1 in the store__
[left 44]
image chair-shop 1:1 w=520 up=84 | @li Molly
[right]
list plain
- @c1 The bank has a claim on // __@c1+0.7 every chair__ in the store
- @c2 It even __@c2+0.4 filed__
- @c3 The chair is Molly's, // __@c3+0.4* free of the bank's claim__
--- @why
# A store's customers __@why2 do not ask about lenders__
[left 44]
image waiting-line 1:1 w=520
[right]
big @oc A buyer in // __@oc+0.2* the ordinary course of business__
list plain
- @oc2 The store __@oc2+0.3 sells such goods__
- @oc3 The buyer __@oc3+0.3* takes them free__
--- @cou
# Then she sells her couch __@ti2 to a neighbor__
[left 48]
image couch-neighbor 3:2 w=660 | @l2 Molly | @no Noah
[right]
list plain
- @u1 She bought it on credit
- @u2 The couch store __@u2+0.5 has a claim__
- @u4 Perfected __@u4b* automatically__: // the store did not file
--- @ans
# Can the store take the couch __@u3b from Noah__?
fork
- @a1 Did he buy it for his own home? | No > The store can take it
- @a2 Was he unaware of the claim? | No > The store can take it
- @a5 Was nothing filed? | @a4 No > The store can take it
- @a3 (end) The couch is Noah's, __@a3b* free of the claim__
--- @fi
# Why file, __@fi2=yellow if it is automatic__?
[left 38]
image postbox 1:1 w=480
[right]
list plain
- @fi3 The buyer might __@fi3+0.7 sell the couch__
- @fi4 A filing keeps the claim // __@fi4+0.7* good against the neighbor__
```

What about the people who buy Panda's chairs? [li] Molly walks [ti1] into its store, and buys one. [c1] The bank has a claim on everything that Panda sells, too. [c2] It's even perfected. Does Molly have to worry about that? [c3] No. The chair is hers, free of the bank's claim. [why] When you go shopping, you [why2] don't ask who lent the store its money. [oc] So the law protects a buyer in the ordinary course of business. [oc2] If a store sells that kind of thing, [oc3] its customers take it free. [cou] Now, with a new chair at home, [l2] Molly sells her old couch [ti2] to her neighbor, [no] Noah. [u1] She had bought it on credit, and still owes the store. [u2] So the store has a claim on it. [u4] And because it's consumer goods, that claim was perfected [u4b] automatically, without any filing. [ans] If she stops paying, can the store take the couch [u3b] from Noah? This time, he didn't buy from a store, so he needs three things. [a1] First, he bought it for his own home. [a2] Second, he didn't know about the claim. [a5] And third, the store never filed. [a3] So he's [a3b] free of it, too. [a4] If the store had filed, it could still take the couch. [fi] So why would a seller file, [fi2] when its claim is perfected automatically? [fi3] Because the buyer might sell the thing. [fi4] A filing keeps the claim good, even against the neighbor.

## Two more who want the property (more)

```screen
# A repair shop __@ti1* usually comes first__
[left 40]
image truck-repair 1:1 w=500
[right]
list plain
- @r1 The bank has a claim // on __@r1+0.8 Panda Industries' truck__, too
- @r2 A shop fixes the truck, // and __@r2+1.1=yellow is not paid__
- @r3 It is first // while it __@r3+0.8* keeps the truck__
- @r4 Even if the bank __@r4+0.5 has filed__
--- @j0
# Somebody __@ti2 wins a lawsuit__ against the company
[left 38]
image judge 1:1 w=480
[right]
big @j1 The winner gets // __@j1+0.4* a judicial lien__
list plain
- @j2 Perfected before that? // __@j2+1* The bank__ is first
- @j3 Not perfected yet? // __@j3+1=yellow* The winner__ is first
--- @tr
# A bankruptcy trustee __@ti3 gets the same place__
[left 48]
image scale 1:1 w=440
[right]
list plain
- @tr1 Like the winner of a lawsuit, // __@tr1+1 on the day of the bankruptcy__
- @tr2 So a lender that is not perfected // __@tr2+1.2=yellow* loses to the trustee__
```

Two more people may want the property. The first is [ti1] a repair shop. [r1] Say that the bank has a claim on Panda's truck, too. [r2] The truck breaks down, and a shop fixes it, but Panda doesn't pay the bill. [r3] As long as the shop keeps the truck, it usually comes first, [r4] even ahead of a bank that has filed. [j0] The second is somebody who [ti2] wins a lawsuit against Panda. [j1] The court can give the winner a judicial lien, which is a claim on Panda's property. [j2] If the bank was perfected before that, the bank is first. [j3] If it wasn't, the winner of the lawsuit is. [tr] And when a company goes bankrupt, [ti3] the trustee gets the same place. [tr1] The law treats the trustee like somebody who won a lawsuit on the day of the bankruptcy. [tr2] So a lender that isn't perfected by then loses to the trustee.

## Taking the machine (take)

```screen
# Panda Industries __@ti1=yellow stops paying__
[left 38]
image bamboo-saw 1:1 w=500
[right]
list
- (v@p1) @p1 The bank can __@p1+0.4 take the machine__
- (v@p2) @p2 Without __@p2+0.4 going to court__
- (x@p3) @p3 But not if it means // __@p3+0.6=yellow* a breach of the peace__ ;; So no force, and __@p4 no threats__
--- @fo
# A tow truck comes __@ti2 at 4:30 in the morning__
logo ford
[left 48]
image night-tow 3:2 w=660
[right]
list plain
- @f1 Arkansas, 1977: // the payments __@f1+1.6 were late__
- @f2 The owner came out, // and __@f2+1.2 called to the men__
- @f3 They were polite, // handed over __@f3+0.9 her things__, and left
--- @qu
# Was that __@ti3 a breach of the peace__?
[left 38]
image gavel 1:1 w=480
[right]
big @qa The court __@qa+0.4* said no__, // two judges to one
text @qb She "did not __@qb+0.8=line raise an objection__ to the taking."
small Williams v. Ford Motor Credit Co., federal appeals court, 1982
--- @say
# What if Panda Industries __@ti4=yellow says no__?
buckets h=210
- @y1 ![factory] The manager opens the gate
  - @y1 The crew __@y1+1.4* can take the machine__
- @y2 ![courthouse] The manager says, "Go away"
  - @y3 The crew __@y3+0.2=yellow has to stop__
  - @y4 The bank __@y4+0.2* has to go to court__
```

In the fall, Panda [ti1] stops paying. [p1] The bank is first in line, so it can take the machine. [p2] It doesn't even have to go to court, [p3] as long as there's no breach of the peace. That means no force, and [p4] no threats. What does that look like? [fo] Here's a real one. A tow truck came for a car [ti2] at 4:30 in the morning. [f1] The lender was Ford's credit company, and the payments were late. [f2] The car's owner heard the noise, came out, and called to the men. [f3] They were polite. They handed over the things that she had in the car, and drove away with it. [qu] So was that [ti3] a breach of the peace? [qa] The court said no, two judges to one. [qb] As the court saw it, nobody had made a threat, and she hadn't objected. [say] So what should the bank do if somebody at Panda [ti4] does object? [y1] If the manager opens the gate, the crew can take the machine. [y2] But if the manager says, "Go away," [y3] they have to stop, [y4] and the bank has to go to court.

## Where the money goes (money)

```screen
# The bank __@ti1 sells the machine__
[left 48]
image auction 3:2 w=660
[right]
list plain
- @m1 First, it gives // Panda Industries __@m1+0.5 notice__
- @m2 Everything about the sale has // to be __@m2+0.8* commercially reasonable__
- @m3 It sells for __@m3+0.4* $50,000__
--- @wh
# Who gets paid, __@ti2 in order__?
stack @wh max=50 Sold for $50,000
- @w1 gray 5 __@w1+0.8 $5,000__ ;; Costs
- @w2 green 30 __@w2+0.6* $30,000__ ;; The bank, in full
- @w3 gray 15 __@w3+0.4 $15,000__ ;; Kodiak Corp.
--- @w4
# Kodiak Corp. __@w4b=yellow has to ask for it__
[left 38]
image letter 1:1 w=480
[right]
list plain
- @w5 It sends the bank // __@w5+0.6* a signed demand__
- @w6 The bank has to get it // __@w6+0.5* before the money is paid out__
--- @de
# Kodiak Corp. is __@ti3=yellow still owed money__
[left 38]
image bills 1:1 w=480
[right]
eq @dq $25,000 - $15,000 = ((@dqb $10,000))
big @dn This is __@dn+0.3* a deficiency__
text @dp Panda Industries __@dp+0.4 still owes it__
--- @su
# What if it sells for __@ti4 $63,000__?
bridge h=430 $
- @su (start) The sale | 63000
- @z1 Costs | -5000
- @z2 The bank | -30000
- @z3 Kodiak Corp. | -25000
- @z4 (total) A surplus | ((@z4+0.6 3000))
text @z5 Panda Industries gets __@z5+0.4* the surplus__
```

Now the bank has the machine, and it wants [ti1] to sell it. [m1] First, it tells Panda about the sale, early enough for Panda to do something. [m2] And everything about the sale has to be commercially reasonable: how it's advertised, when, and where. [m3] The machine sells for $50,000. [wh] So who gets paid, and [ti2] in what order? [w1] First come the costs of taking it and selling it, $5,000. [w2] Then the bank gets its $30,000, in full. [w3] That leaves $15,000, and it goes to Kodiak, the second in line. [w4] But Kodiak [w4b] has to ask. [w5] It has to send the bank a signed demand, [w6] and the bank has to get it before the money is paid out. [de] And Kodiak is [ti3] still short. [dq] It was owed $25,000, and it got $15,000, so [dqb] $10,000 is missing. [dn] That's called a deficiency, [dp] and Panda still owes it. [su] What if the machine had sold for [ti4] $63,000? [z1] Again, $5,000 for the costs, [z2] and $30,000 for the bank. [z3] This time, Kodiak gets all of its $25,000. [z4] And there's $3,000 left. [z5] That's a surplus, and it goes back to Panda. From a sale, a lender can't keep more than it's owed.

## Two ways to skip the sale (keep)

```screen
# Panda Industries can still __@ti1* redeem__ its machine
[left 40]
image bamboo-saw 1:1 w=500
[right]
list plain
- @r1 It had missed only __@r1+0.8 $2,000__
- @r2 But it has to pay // the __@r2+0.5=yellow whole loan__, and the costs
eq @r3 $30,000 + $1,500 = ((@r3b $31,500))
text @r4 And it has to pay __@r4+0.4* before the sale__
--- @kp
# Can the bank __@ti2 keep the machine__?
buckets h=210
- @k1 ![check] As full payment
  - @k2 The debt is gone
  - @k3 Panda Industries has __@k3+0.4* 20 days__ // to object
- @k4 ![calendar] As part of the payment
  - @k5 It still owes the rest
  - @k6 Only if Panda Industries __@k6+0.3* agrees__
[full]
text @sf This is called __@sf2* strict foreclosure__
--- @lc
# What if it is __@ti3 Molly's couch__?
stack @lc max=100 The price: $1,000
- @l1 green 65 __@l1+0.4 $650__ ;; Paid
- @l2 (hatch) 35 $350 ;; Not paid
text @l3 She has paid __@l3+0.3 60% or more__, so the store has to // __@l4* sell it within 90 days__ after taking it
```

There are two ways to end this without a sale. The first is that Panda [ti1] redeems its machine, which means that it gets it back. [r1] It had missed only $2,000 of payments. [r2] But that's not enough now. It has to pay off the whole loan, and the bank's costs. [r3] Say that the costs are $1,500 so far. That's [r3b] $31,500. [r4] And it has to do that before the machine is sold. [kp] The second way is that the bank [ti2] keeps the machine. [sf] That's called [sf2] strict foreclosure. [k1] It can offer to take it as full payment, [k2] so the debt is gone. [k3] Then Panda has 20 days to object. If it does, the bank has to sell. [k4] Or the bank can take it as part of the payment, [k5] and Panda still owes the rest. [k6] That works only if Panda agrees to it. [lc] And what if it's [ti3] Molly's couch, before she sold it? It cost $1,000, [l1] and she has paid $650, [l2] so she still owes $350. [l3] With consumer goods, once 60% has been paid, the store can't just keep it. [l4] It has to sell it within 90 days, because some of that money might be hers.

## The whole thing on one screen (recap)

```screen
# Who is first, and who gets what?
recap
- @c1 :flag: Only one perfected | __@c1b* That one__ is first
- @c2 :calendar: Both perfected | The first to __@c2b* file or perfect__
- @c3 :truck: A seller on credit | __@c3b* 20 days__ for a machine
- @c4 :shopping-bag: A buyer in a store | __@c4b* Free__ of the lender's claim
- @c5 :hand-coins: Money from the sale | Costs, first lender, __@c5b* second, borrower__
- @c6 :receipt: Too little, or too much | __@c6b* The borrower__ owes it, or gets it
```

Here's the whole thing. [c1] If only one lender is perfected, [c1b] that one is first. [c2] If both are, it's the first to [c2b] file or perfect. [c3] A seller who gives credit for a new machine has [c3b] 20 days to file, and jumps ahead. [c4] Somebody who buys in a store takes the goods [c4b] free. [c5] The money from the sale pays the costs, then the first lender, [c5b] then the second, and then the borrower. [c6] And if it's too little, [c6b] the borrower still owes the rest.

## Where to go next (outro)

[links] So it isn't about who lent first. It's about who filed first. [next] In the next video, a borrower can't pay anybody, and files for bankruptcy. We'll see what the borrower keeps, and which debts go away. [date] Before you go, put today's rule in your own words.
