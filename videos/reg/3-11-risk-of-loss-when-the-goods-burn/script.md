---
number: 3.11
title: Who bears the loss // when the goods burn
subtitle: The point where the risk moves from seller to buyer
bear: scale
voice: Tegan
spoken: shine
links: Sales Article of the UCC: the chapter, its practice questions, and a simulation
---

## When the goods never arrive (hook)

```screen
# Goods get lost, and __@ti1 somebody takes the loss__
[left 38]
image burned 1:1 w=460
[right]
big @los Is it the seller, // or __@low the buyer__?
list plain
- @nam The question is called __@naw* risk of loss__
--- @shp
# A ship was full of __@ti2 new cars__
logo volkswagen
[left 38]
image car-ship 1:1 w=500
[right]
big @c1 From Germany // to __@c1w Rhode Island__
list plain
- @c2 It caught fire in __@c2w February 2022__
- @c3 All 22 of the crew __@c3w* were rescued__
- @c4 On March 1, it __@c4w=yellow sank__
small NPR, March 1, 2022
--- @pay
# Who __@ti3 paid for the cars__?
logo volkswagen
table What we know |
- @p1 Volkswagen's own cars | __@p1w* Insurance covered them__
- @p2 What the contracts said about risk | __@p2w Not public__
text @p3 Whoever has the risk is the one who __@p3w* needs insurance__
small NPR, March 1, 2022
```

When goods get lost on the way, [ti1] somebody has to take the loss. [los] Is it the seller, or [low] the buyer? [nam] That question is called [naw] risk of loss. [shp] In 2022, a ship was full of [ti2] new cars, Porsches and Bentleys, Lamborghinis and Volkswagens. [c1] It was going from Germany to [c1w] Rhode Island. [c2] In [c2w] February, it caught fire. [c3] All 22 of the crew [c3w] were rescued. [c4] And on March 1, it [c4w] sank. [pay] So who [ti3] paid for the cars? [p1] Volkswagen said that [p1w] insurance covered its own. [p2] What the contracts said about the risk [p2w] isn't public. [p3] But whoever has the risk is the one who [p3w] needs that insurance. [title] In this video, we'll see [risk] what it means to have the risk, and [road terms] when it passes to the buyer. Then we'll see what changes when [breach] somebody breaks the deal, and [pickup back stored] when there isn't a truck at all. And at the end, we'll ask [owner] who owns the goods, and [clock] what happens when the wrong person sells them.

## A hundred pairs of skis (risk)

```screen
# Polar Co. __@ti1 makes skis__
[left 38]
image skis 1:1 w=480
[right]
big @s1 Grizzly Inc. buys // __@s1w 100 pairs__
list plain
- @s2 The price is __@s2w* $20,000__
- @s3 It will __@s3w rent them out__
--- @trk
# Then __@ti2=yellow the truck burns__
[left 38]
image burned-truck 1:1 w=500
[right]
list plain
- @t1 The driver is __@t1w* safe__
- @t2 It is __@t2w nobody's fault__
- @t3 But __@t3w=yellow the skis are gone__
--- @two
# Who loses __@ti3 the $20,000__?
buckets h=170
- @b1 ![factory] The risk is __@b1w still the seller's__
  - @b2 Grizzly Inc. __@b2w* does not pay__
- @c1 ![ski-shop] It has __@c1w passed to the buyer__
  - @c2 Grizzly Inc. __@c2w=yellow* still owes $20,000__
note @mom Find __@mow* the moment when the risk passes__ ;; They can __@agw agree on it__, or the __@ucw Uniform Commercial Code (UCC)__ decides
```

[ti1] Polar Co. makes skis. [s1] Grizzly Inc. buys [s1w] 100 pairs, [s2] for [s2w] $20,000. [s3] It's going to [s3w] rent them out. [trk] So the skis leave on a truck, and [ti2] the truck burns on the road. [t1] The driver's [t1w] safe, and [t2] it's [t2w] nobody's fault. [t3] But [t3w] the skis are gone. [two] So who loses [ti3] the $20,000? [b1] If the risk is [b1w] still the seller's, [b2] Grizzly [b2w] doesn't pay. [c1] But if it has already [c1w] passed to the buyer, [c2] Grizzly [c2w] still owes all $20,000, for skis that it'll never see. [mom] So you're looking for one moment, [mow] the moment when the risk passes. The two of them can [agw] agree on it in the contract. If they don't, [ucw] the Uniform Commercial Code decides. That's the {UCC|U C C}.

## Two kinds of contract (road)

```screen
# A trucking company __@ti0 brings the goods__
[left 38]
image delivery-truck 1:1 w=500
[right]
big @ca1 The UCC calls it __@ca2* a carrier__
list plain
- @ca3 It could be __@ca4 a ship, or an airline__, too
- @ca5 With a carrier, there are // __@ca6 two kinds of contract__
--- @one
# __@ti1* A shipment contract__
svg h=480
<g data-at="one"><picture name="factory" x="150" y="350" width="290" height="250" /><text x="150" y="412" text-anchor="middle" font-weight="500">Polar Co.</text></g>
<g data-at="one"><picture name="ski-shop" x="1430" y="350" width="290" height="250" /><text x="1430" y="412" text-anchor="middle" font-weight="500">Grizzly Inc.</text></g>
<road y="260" from="320" to="1260" around="790" data-at="one" />
<road y="260" from="320" to="1260" around="790" class="green" data-at="g1" />
<g data-at="one+0.4" data-fx="left"><icon name="truck" x="790" y="212" size="96" /></g>
<g data-at="f1" data-fx="fade"><icon name="flame" x="790" y="130" size="68" /></g>
<g data-at="f2"><text x="790" y="412" text-anchor="middle" hl="f2w">Grizzly Inc.'s loss</text></g>
<g data-at="m1!"><text x="340" y="112" hl="m1w">The risk passes here</text></g>
<path d="M315 70V294" pathLength="1000" data-at="m1!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" />
--- @des
# __@ti2* A destination contract__
svg h=480
<g data-at="des"><picture name="factory" x="150" y="350" width="290" height="250" /><text x="150" y="412" text-anchor="middle" font-weight="500">Polar Co.</text></g>
<g data-at="des"><picture name="ski-shop" x="1430" y="350" width="290" height="250" /><text x="1430" y="412" text-anchor="middle" font-weight="500">Grizzly Inc.</text></g>
<road y="260" from="320" to="1260" around="790" data-at="des" />
<g data-at="des+0.4" data-fx="left"><icon name="truck" x="790" y="212" size="96" /></g>
<g data-at="f3" data-fx="fade"><icon name="flame" x="790" y="130" size="68" /></g>
<g data-at="f4"><text x="790" y="412" text-anchor="middle" hl="f4w">Polar Co.'s loss</text></g>
<path d="M1267 70V294" pathLength="1000" data-at="m2!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" />
<g data-at="m2!"><text x="1240" y="112" text-anchor="end" hl="m2w">The risk passes here</text><text x="1240" y="164" text-anchor="end" class="ax" hl="ten">On tender</text></g>
```

The truck doesn't belong to Polar. It belongs to [ti0] a trucking company, [ca1] and the {UCC|U C C} calls that [ca2] a carrier. [ca3] It could be [ca4] a ship or an airline, too. [ca5] And when there's a carrier, there are [ca6] two kinds of contract. [one] The first one is [ti1] a shipment contract. [m1] The risk passes when the seller [m1w] hands the goods to the carrier. [g1] After that, it's Grizzly's risk, for the whole trip. [f1] So where was the fire? It was out here on the road, [f2] and that makes it [f2w] Grizzly's loss. It still has to pay Polar. [des] The other one is [ti2] a destination contract. [m2] Now the risk passes at the other end, when the skis get there, [m2w] and they're offered to Grizzly. That's called [ten] tender. [f3] So take the same fire, in the same place. [f4] This time, it's [f4w] Polar's loss, and Grizzly doesn't owe a thing.

## Three letters and a place (terms)

```screen
# FOB means __@ti1 free on board__
table What the contract says | What kind is it?
- @f1 FOB __@f1w shipping point__ | @f1x! __@f1y* Shipment__
- @f2 FOB __@f2w destination__ | @f2x! __@f2y* Destination__
- @f3 FAS, or free alongside ship | @f3x! __@f3y Shipment__
- @f4 __@f4w Nothing at all__ | @f4x! __@f4y* Shipment__
--- @cif
# Be careful with __@ti2=yellow CIF__
[left 38]
image ship 1:1 w=480
[right]
big @c1 __@c1w Cost, insurance, and freight__
list plain
- @c2 The seller __@c2w pays for all of it__
- @c3 It is still __@c3w* a shipment contract__
- @c4 Paying the freight // __@c4w=yellow does not keep the risk__
--- @ama
# What about something that you __@ti3 order online__?
logo amazon
[left 46]
doc Amazon's terms ;; As of 2026
- The risk passes to you
- (hl@a1w) @a1 "upon our delivery to the carrier"
[right]
big @a2 That is __@a2w* a shipment contract__
list plain
- @a3 We only looked at __@a3w the terms__
small Amazon, Conditions of Use, August 14, 2026
```

How do you know which one you have? Look for three letters, FOB, and then a place. The letters mean [ti1] free on board. [f1] FOB [f1w] shipping point [f1x] is [f1y] a shipment contract. [f2] FOB [f2w] destination [f2x] is [f2y] a destination contract. [f3] {FAS|F A S} is for ships. The seller leaves the goods next to the ship, [f3x] and it's [f3y] shipment, too. [f4] And if the contract says [f4w] nothing, [f4x] it's [f4y] shipment. [cif] Now be careful with [ti2] {CIF|C I F}. [c1] That's [c1w] cost, insurance, and freight. [c2] The seller [c2w] pays for all of it, so it looks like the seller has the risk the whole way. [c3] But it's still [c3w] a shipment contract. [c4] Paying for the trip [c4w] doesn't keep the risk. [ama] So what about something that you [ti3] order online? [a1] As of 2026, Amazon's terms say that the risk passes to you "[a1w] upon our delivery to the carrier." [a2] That's [a2w] a shipment contract. [a3] That's only about [a3w] the terms, though, and not about what Amazon does when a box gets lost.

## When somebody breaks the deal (breach)

```screen
# Polar Co. ships __@ti1=yellow the wrong skis__
[left 38]
image small-skis 1:1 w=480
[right]
list plain
- @w1 These are __@w1w=yellow for children__
- @w2 Grizzly Inc. __@w2w can send them back__
- @w3 So the risk __@w3w* stays with Polar Co.__
- @w4 Until it __@w4w fixes the order__, // or Grizzly Inc. accepts them
--- @bac
# What if Grizzly Inc. __@ti2=yellow backs out__?
timeline 0..10
- @b1 1.6 w=340 October 1 ;; __@b1w The skis are ready__
- @b2 5 w=360 October 4 ;; __@b2w It cancels the order__
- @b3 8.4 w=340 October 9 ;; __@b3w The skis burn__
text @b4 They were __@b4w the right skis__, set aside for Grizzly Inc. // The UCC calls these goods __@b5 identified__
--- @sta
# Who __@ti3 pays for these__?
stack @k1 max=20000 The skis: __@k1w $20,000__
- @k2 gray 12000 __@k2w $12,000__ ;; Polar Co.'s insurance
- @k3 green 8000 __@k3w* $8,000__ ;; Grizzly Inc.
text @k4 But only for __@k4w a reasonable time__
```

So far, both of them did what they promised. But say that Polar ships [ti1] the wrong skis. [w1] These are [w1w] for children. It's a shipment contract, so you'd think that the risk passed at the truck. [w2] But Grizzly [w2w] can send these skis back. [w3] So the risk [w3w] stays with Polar, [w4] until it [w4w] fixes the order, or Grizzly accepts them anyway. If they burn on the way, it's Polar's loss. [bac] Now what if it's Grizzly that [ti2] backs out? [b1] Polar has [b1w] the skis ready, [b4] and they're [b4w] the right ones, set aside for Grizzly. The {UCC|U C C} calls goods like that [b5] identified. [b2] On October 4, Grizzly [b2w] cancels, with no good reason. [b3] And on October 9, the skis [b3w] burn in Polar's warehouse. [sta] So who [ti3] pays for these? [k1] They were worth [k1w] $20,000. [k2] Polar's insurance covers [k2w] $12,000. [k3] And Grizzly has to pay [k3w] the other $8,000, because it broke the deal. [k4] But that's only for [k4w] a reasonable time. Polar can't leave them there all winter.

## When there is no truck (pickup)

```screen
# Now Abe will __@ti1 pick up the skis himself__
buckets h=210
- @m1 ![store] He buys them from __@m1w a store__
  - @m2 It is a merchant
  - @m3 The risk passes when // he __@m3w* gets the skis__
- @n1 ![liv] He buys them from __@n1w Liv__
  - @n2 She is not a merchant
  - @n3 It passes __@n3t* on tender__, when // the skis __@n3w are ready for him__
--- @tim
# Abe comes __@ti2=yellow one day too late__
timeline 0..10
- @d1 1.6 w=340 January 5 ;; __@d1w "Come any time"__
- @d2 5.4 w=340 January 7 ;; __@d2w A fire__
- @d3 8.4 w=340 January 8 ;; __@d3w Abe comes__
- @d4 span green 1.6..5.4 __@d4w Ready for Abe__
note @d5 The skis are __@d5w=yellow gone__ ;; Nobody did anything wrong
--- @who
# Does he __@ti3 still have to pay__?
table Who sold him the skis | When did the risk pass? | Does he pay?
- @r1 The store | @r1x! __@r1w It has not passed__ | @r1y! __@r1z=yellow* No__
- @r2 Liv | @r2x! __@r2w On January 5__ | @r2y! __@r2z* Yes__
```

What if there's no carrier? Abe wants one pair of skis, and he's going to [ti1] pick them up himself. Then it depends on who's selling. [m1] Say that he buys them from [m1w] a store. [m2] That's a merchant, [m3] so the risk passes when he [m3w] gets the skis, and not before. [n1] Or say that he buys them from [n1w] Liv, who's selling her own. [n2] She isn't a merchant, [n3] so the risk passes [n3t] on tender, as soon as she tells him that the skis [n3w] are ready. [tim] Now try it with dates. [d1] On January 5, he gets a call. [d1w] "They're ready, come any time." [d4] So they're sitting there, [d4w] waiting for him. [d2] On January 7, there's [d2w] a fire. It's nobody's fault, [d5] but the skis are [d5w] gone. [d3] And on January 8, [d3w] Abe comes, [ti2] one day too late. [who] So does he [ti3] still have to pay? [r1] If it was the store, he had to get the skis first, and he never did. [r1x] So the risk [r1w] never passed, [r1y] and [r1z] no, he doesn't pay. [r2] If it was Liv, [r2x] the risk passed [r2w] on January 5, when she called. [r2y] So [r2z] yes, he pays, for skis that he never got.

## When you can send them back (back)

```screen
# Abe takes a pair home __@ti1 to try them__
buckets h=190
- @a1 ![store] __@a1w* Sale on approval__
  - @a2 Abe wants to __@a2w try them__
  - @a3 The risk is __@a3w* the store's__, // until he says yes
- @b1 ![ski-shop] __@b1w* Sale or return__
  - @b2 Grizzly Inc. takes 30 pairs __@b2w to sell__
  - @b3 The risk is __@b3w=yellow* Grizzly Inc.'s__, // once it gets them
--- @exp
# Who __@ti2 pays to send them back__?
table What kind of sale? | Who pays, and has the risk on the way?
- @x1 On approval, __@x1w to try__ | @x1x! __@x1y* The seller__
- @x2 Or return, __@x2w to sell again__ | @x2x! __@x2y=yellow* The buyer__
```

What if you're allowed to send the goods back? Say that a store lets Abe take a pair of skis home, [ti1] to try them for a week. [a1] That's called [a1w] a sale on approval. [a2] He only wants to [a2w] see if he likes them, [a3] so the risk is still [a3w] the store's, until he says yes. [b1] It's different with [b1w] a sale or return. [b2] Say that Grizzly takes 30 pairs [b2w] to sell in its shop, and it can send back the ones that it doesn't sell. [b3] Then the risk is [b3w] Grizzly's, as soon as it gets them. [exp] So who [ti2] pays to send them back? [x1] If Abe only had them [x1w] to try, [x1x] it's [x1y] the seller. And if they get lost on the way back, that's the seller's loss, too. [x2] If Grizzly took them [x2w] to sell again, [x2x] it's [x2y] the buyer, and the risk on the way back is the buyer's, too.

## When the goods stay where they are (stored)

```screen
# Sometimes, __@ti1 nothing moves__
[left 38]
image warehouse 1:1 w=500
[right]
big @h0 The skis stay in // __@h0w somebody else's warehouse__
list plain
- @h1 The risk passes with // __@h1w* a negotiable warehouse receipt__
- @h2 Or when the warehouse __@h2w* says that // the skis are the buyer's__
```

And sometimes, [ti1] nothing moves at all. [h0] Say that the skis are in [h0w] somebody else's warehouse, and Grizzly's going to leave them there. [h1] Then the risk passes when Grizzly gets [h1w] a negotiable warehouse receipt. That's a piece of paper, and whoever holds it can claim the skis. [h2] Or it passes when the warehouse [h2w] tells Grizzly that the skis are now its own.

## Who owns them? (owner)

```screen
# Owning the goods is __@ti1* a separate question__
table | Title passes | Risk passes
- @o1 Shipment contract | __@o1w At the carrier__ | At the carrier
- @o2 Destination contract | __@o2w At the destination__ | At the destination
- @o3 One pair, kept for you in a store | @o3x! __@o3w* When you agree to buy__ | @o3y! __@o3z* When you get it__
--- @app
# Apple's terms __@ti2 keep them apart__
logo apple
[left 46]
doc Apple's terms ;; As of 2026
- (hl@p1w) @p1 Title | At the carrier
- (hl@p2w) @p2 Risk | In your hands
[right]
big @p3 Do not use title // __@p3w=yellow* to find the risk__
small Apple, U.S. Sales and Refund Policy, read December 2026
```

Now, who owns the skis? The law calls that title, and it's [ti1] a separate question. [o1] In a shipment contract, title passes [o1w] at the carrier. [o2] In a destination contract, it passes [o2w] at the destination. So they look like the same thing. [o3] But say that you pick out one pair in a store, and they keep it there for you. [o3x] You own it [o3w] when you agree to buy it. [o3y] And the risk passes [o3z] when you get it. [app] A contract can [ti2] keep them apart, too. [p1] As of 2026, Apple's terms say that you [p1w] own a phone when the carrier picks it up. [p2] But you don't [p2w] have the risk until it's in your hands. [p3] So don't use title [p3w] to find out who has the risk.

## When the wrong person sells (clock)

```screen
# A shop sells __@ti1=yellow a clock that is not its own__
[left 38]
image clock-shop 1:1 w=500
[right]
list plain
- @k1 Liv leaves her clock there // __@k1w to be fixed__
- @k2 The shop __@k2w sells clocks__, too
- @k3 By mistake, it __@k3w=yellow sells hers to Abe__
--- @get
# Who __@ti2 gets the clock__?
[left 38]
image abe 1:1 w=500 | @ab Abe
[right]
big @w1! __@w1w* Abe keeps it__
list plain
- @w2 He __@w2w did not know__, and it was // a shop that sells clocks
- @w5 He is __@w5w* a buyer in the ordinary course__
- @w3 This is called __@w3w* entrusting__
- @w4 Liv can __@w4w sue the shop__
--- @bou
# Now Dot __@ti4 buys the clock__ from Liv
timeline 0..10
- @n0 1.6 w=340 March 1 ;; __@n0w Dot pays by check__
- @n1 5 w=340 March 5 ;; __@n1w The check bounces__
- @n4 8.4 w=340 March 9 ;; __@n4w Dot sells it to Abe__
- @n3 span green 5..8.4 __@n3w Liv can cancel__
note @n2 Dot has __@n2w* voidable title__ ;; It holds, until Liv __@n5 cancels the sale__
--- @dot
# Dot __@ti3 had it first__, and now Abe has it
table How did Dot get it? | Who keeps it?
- @v1 __@v1w The check bounced__, // and Dot sold it to Abe | @v1x! __@v1y* Abe__, if he is // __@v1z a good faith purchaser for value__
- @v2 The check bounced, and Dot // __@v2w gave it to Abe__ | @v2x! __@v2y=yellow Liv__
- @v3 Dot __@v3w stole it__, // and sold it to Abe | @v3x! __@v3y=yellow* Liv__
```

One more thing. What if [ti1] the wrong person sells the goods? [k1] Liv leaves an old clock at a shop, [k1w] to be fixed. [k2] But the shop [k2w] sells clocks, too, [k3] and by mistake, it [k3w] sells hers to Abe. [get] So who [ti2] gets the clock? [ab] [w1] [w1w] Abe does. [w2] He [w2w] didn't know, and he bought it from a shop that sells clocks. [w5] The law calls him [w5w] a buyer in the ordinary course of business. [w3] And leaving your things with a shop like that is called [w3w] entrusting. [w4] Liv can [w4w] sue the shop, but she can't take the clock from Abe. [bou] Now say that there's no shop, and somebody named Dot [ti4] buys the clock from Liv. [n0] Dot pays [n0w] with a check, [n1] and it [n1w] bounces. [n2] So all that Dot has is [n2w] voidable title. [n3] That means that Liv can [n3w] cancel the sale, [n5] and take the clock back. [n4] But what if Dot [n4w] sells it to Abe first? [dot] It depends on what [ti3] Dot and Abe did. [v1] Take [v1w] the bad check first. If Abe paid for the clock, even a low price, and didn't know about the check, [v1x] then [v1y] he keeps it. He's [v1z] a good faith purchaser for value. [v2] What if it was [v2w] a present? Abe paid nothing for it, [v2x] so [v2y] Liv gets it back. [v3] And what if Dot [v3w] stole it? Then Dot never owned it, and had nothing to sell. [v3x] So [v3y] Liv gets it back, even if Abe paid.

## Find the moment (recap)

```screen
# Find __@ti1 the moment when the risk passes__
recap
- @r1 :truck: __@r1w Shipment, or nothing said__ | __@z1* At the carrier__
- @r2 :map-pin: __@r2w Destination__ | __@z2* When offered there__
- @r3 :store: __@r3w Picked up from a merchant__ | __@z3* When the buyer gets it__
- @r4 :user: __@r4w Picked up from anybody else__ | __@z4* When it is ready__
- @r5 :triangle-alert: __@r5w The wrong goods__ | __@z5=yellow* Still the seller's__
- @r6 :key: __@r6w Who owns it__ | __@z6* A separate question__
```

So when goods are lost, find [ti1] the moment when the risk passes. [r1] In [r1w] a shipment contract, or when nobody says, [z1] it's at the carrier. [r2] With [r2w] a destination contract, [z2] it's when the goods are offered there. [r3] When [r3w] you pick them up from a merchant, [z3] it's when you get them. [r4] From [r4w] anybody else, [z4] it's when they're ready for you. [r5] If the seller ships [r5w] the wrong goods, [z5] the risk is still the seller's. [r6] And [r6w] who owns them [z6] is a separate question.

## Where to go next (outro)

[links] So don't ask who paid for the truck. Ask where the goods were when they were lost, and who had the risk right then. [next] In the next video, the goods arrive, and they don't work. We'll look at what the seller promised, and what the buyer can get. [date] Talk to you soon.
