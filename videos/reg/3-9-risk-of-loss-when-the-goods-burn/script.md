---
number: 3.9
title: Who bears the loss // when the goods burn
subtitle: The point where the risk moves from seller to buyer
bear: scale
---

## A truck on fire (hook)

```screen
[left 46]
image truck-fire 4:3 ;; A delivery truck burning beside a mountain road, and the driver, a bear, standing safely back from it
[right]
# 40 sofas, and nobody to blame
table
- @s Seller | Polar Co.
- @b Buyer | Grizzly Inc.
- @p Price | $30,000
- @f Left after the fire | Nothing
text @ask Does Grizzly still have to pay?
```

[s] Polar Co. sells furniture. [b] Grizzly is opening a hotel, and it orders 40 sofas, [p] for $30,000. Polar puts them on a carrier's truck, and they leave right on time. Then, halfway there, the truck catches fire. [f] Nobody did anything wrong, but the sofas are gone. [ask] So does Grizzly have to pay $30,000 for sofas that it never even saw? [title] It might. In this video, you'll learn when the risk moves from the seller to the buyer, and why it doesn't matter who owned the sofas.

## What the question means (risk)

```screen
# When did the risk pass to Grizzly?
text @term **Risk of loss**: the seller has it first, and then the buyer does
buckets
- @bu Before the fire ;; Grizzly bears the loss
  - @bup It still owes the $30,000
- @se Not before the fire ;; Polar bears the loss
  - @sep It cannot collect the $30,000
text @agree If the contract doesn't say, the Uniform Commercial Code does
```

When goods are destroyed, and nobody's to blame, somebody still has to take the loss. [term] That's called the risk of loss. It starts out with the seller, and at some point, it passes to the buyer. So the only question is when. [bu] If it passed before the fire, Grizzly bears the loss. The sofas are gone, [bup] and it still owes Polar the price. [se] If it hadn't passed yet, the loss is Polar's, [sep] and Polar can't collect. [agree] The two of them could have settled this in their contract. If they didn't, the Uniform Commercial Code does it for them, and those are the rules you need.

## Two places on the road (road)

```screen
# The risk passes at one end of the road
svg h=610
<g data-at="start+0.4" data-fx="fade">
<path class="gr" d="M300 150H1640" fill="none" style="stroke:var(--track);stroke-width:40;stroke-linecap:round" />
<path class="gr" d="M300 150H1640" fill="none" style="stroke:#ffffff;stroke-width:4;stroke-dasharray:22 20" />
<g class="icon" transform="translate(338 32) scale(3.7)" style="stroke-width:1.4"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g>
<g class="icon" transform="translate(1448 32) scale(3.7)" style="stroke-width:1.4"><path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" /></g>
<text x="382" y="218" text-anchor="middle" font-weight="600">Polar</text>
<text x="1492" y="218" text-anchor="middle" font-weight="600">Grizzly</text>
</g>
<g data-at="start+0.8" data-fx="fade"><g class="icon" transform="translate(892 44) scale(3.7)" style="stroke-width:1.4"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g></g>
<g data-at="ship"><text x="0" y="306" font-weight="600">Shipment</text><text x="0" y="350" font-weight="600">contract</text></g>
<g data-at="ship" data-fx="fade"><bar x="300" y="270" width="82" height="76" class="gray" /></g>
<g data-at="shipb" data-fx="fade"><bar x="400" y="270" width="1240" height="76" class="green" /><text x="400" y="394">Grizzly's risk</text></g>
<g data-at="dest"><text x="0" y="500" font-weight="600">Destination</text><text x="0" y="544" font-weight="600">contract</text></g>
<g data-at="dest" data-fx="fade"><bar x="300" y="464" width="1180" height="76" class="gray" /><text x="400" y="588">Polar's risk</text></g>
<g data-at="destb" data-fx="fade"><bar x="1498" y="464" width="142" height="76" class="green" /></g>
<g data-at="fire" data-fx="fade"><path d="M936 176V560" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:12 10" /><text x="954" y="224" font-weight="600">The fire</text></g>
```

Start with goods that travel by carrier, like these. There are two kinds of contract. [ship] In a shipment contract, Polar's job is to get the sofas to the carrier, and to arrange a reasonable trip. [shipb] Once the carrier has them, the risk passes, and Grizzly bears it the whole way. [dest] In a destination contract, Polar has to get the sofas to a certain place. So it keeps the risk for the whole trip. [destb] The risk passes when the sofas are tendered at the hotel, which means they're there, and ready for Grizzly to take. [fire] Now look at where the fire was. In a shipment contract, the loss is Grizzly's. In a destination contract, it's Polar's. It's the same fire, and the same sofas.

## Read the delivery term (terms)

```screen
# A few letters tell you which contract it is
table The contract says | It is a
- @fs FOB shipping point | Shipment contract
- @fas FAS, free alongside ship | Shipment contract
- @cif CIF: cost, insurance, and freight | Shipment contract
- (hl@none+0.6) @none Nothing about it | Shipment contract
- @fd FOB destination | Destination contract
text @pay Do not go by who **pays the freight**
--- @order
# So whose loss is it?
[left 46]
doc Purchase order ;; Grizzly Inc. to Polar Co.
- 40 sofas | $30,000
- Ship by | Carrier
- (hl@blank) Delivery term | None
[right]
table If the term is | The loss is
- @blank None | @ans! Grizzly's
- @wh FOB Polar's warehouse | @wh Grizzly's
- @ho FOB Grizzly's hotel | @hoa! Polar's
```

So which kind of contract do they have? A few letters will tell you. [fs] FOB shipping point is a shipment contract. [fas] So is {FAS|F A S}, where the seller leaves the goods next to a certain ship. [cif] And so is {CIF|C I F}, which stands for cost, insurance, and freight. [none] If the contract doesn't say, it's a shipment contract, too. That's what the law presumes. [fd] It takes something like FOB destination to make it a destination contract. [pay] Notice that nobody asked who pays the freight. Under {CIF|C I F}, the seller pays for the freight and the insurance, and the risk still passes at the carrier. [order] Now you can decide the case. Here's the order. [blank] The delivery term is blank. So who takes the loss? [pause 1.5] [ans] Grizzly does. It's a shipment contract, so the risk passed at the carrier, and Grizzly owes the $30,000. That's what insurance is for. [wh] FOB Polar's warehouse gives you the same answer. [ho] But change it to FOB Grizzly's hotel, [hoa] and the loss is Polar's.

## When somebody breaks the contract (breach)

```screen
# Send the wrong goods, and you keep the risk
timeline 0..10
- @load 0.6 Carrier has them
- @burn 5 Fire
- 9.4 Hotel
- @keep span gray 0..10 Polar's risk, because it sent the wrong sofas
text @until Until Polar fixes the problem, or Grizzly accepts them
--- @back
# Back out, and the risk can come to you
timeline 0..10 pad=170
- @mark 0 Sofas marked // for Grizzly
- @out 3.4 Grizzly // backs out
- @burn2 7 Fire in Polar's // warehouse
- @time span green 3.4..10 Grizzly's risk, for a reasonable time
stack @worth max=30000 The sofas that burned: $30,000
- @ins gray 22000 $22,000 ;; Polar's insurance
- @gap green 8000 $8,000 ;; Grizzly
```

That was all with nobody at fault. A party that breaks the contract can end up with the risk, even when it would've been the other side's. [load] Say it's a shipment contract, but Polar sent the wrong sofas. They're red, and Grizzly ordered blue. Grizzly has the right to reject them, [keep] so the risk never passed. [burn] If they burn on the way, it's Polar's loss. [until] The risk stays with Polar until it fixes the problem, or Grizzly accepts the sofas. [back] Now turn it around. The sofas are blue, and they're in Polar's warehouse, [mark] marked for Grizzly. [out] Then Grizzly calls, and backs out of the deal. [burn2] Two days later, the warehouse burns down. Grizzly broke the contract, [time] so for a commercially reasonable time, it bears whatever Polar's insurance doesn't cover. [worth] The sofas were worth $30,000. [ins] The insurance pays $22,000, [gap] and the other $8,000 is Grizzly's loss.

## When there is no carrier (pickup)

```screen
# If the buyer picks it up, ask who is selling
timeline 0..10 pad=60
- @one 0 June 1 ;; Contract
- @ready 3 June 3 ;; "It's ready"
- @burn 5 June 4 ;; Fire
- @come 10 June 6 ;; Pickup
- @mer span row=2 gray 0..10 Polar sells: Polar's risk until pickup
- @ava span row=1 gray 0..3 Ava sells: her risk
- @avab span row=1 green 3..10 Grizzly's risk, once the sofa is ready
table The seller | The risk passes when
- @mer2 A ==@van merchant==, like Polar | @mer2 The buyer **receives** the goods
- @ava2 Not a merchant, like Ava | @ava2 The seller **makes them available**
--- @stay
# Sometimes the goods do not move at all
[left 44]
image warehouse-receipt 4:3 ;; A warehouse keeper, a bear with a clipboard, handing a buyer a stamped receipt in front of tall shelves of boxes
[right]
text @doc0 Goods in someone else's warehouse
cap @doc0 The risk passes when
list
- @doc1 The buyer gets a negotiable document of title
- @doc2 Or the warehouse acknowledges the buyer's right to them
```

What if there's no truck at all? Grizzly says that it'll come and pick up a sofa. [one] It buys one on June 1. [ready] On June 3, the seller calls to say it's ready. [come] Grizzly plans to come on the sixth. [burn] And on June 4, there's a fire. Whose loss is it? That depends on who's selling. [mer] If it's Polar, the loss is Polar's. [mer2] Polar deals in furniture, so it's a merchant, and a merchant keeps the risk until the buyer actually has the goods. [ava] Now say that the seller is Ava. She's moving, and she's selling her own sofa. [ava2] Ava isn't a merchant, so her risk ends as soon as she makes the sofa available. [avab] She did that on June 3. So this time, the loss is Grizzly's. And be careful with the word [van] merchant. It means somebody who deals in that kind of goods. If Polar sells its old delivery van, it probably isn't a merchant for that sale. [stay] There's one more case. [doc0] Sometimes the goods sit in someone else's warehouse, and they stay there when they're sold. [doc1] Then the risk passes when the buyer gets a negotiable document of title, [doc2] or when the warehouse acknowledges the buyer's right to the goods.

## Not who owned it (owner)

```screen
# Title can pass before the risk does
table | Title passes | Risk passes
- @c Shipment contract | At the carrier | At the carrier
- @d Destination contract | At the destination | At the destination
- (hl@late) @p Pickup from a merchant | @pt When the contract is made | @late When the buyer receives it
small @doc4 The last line is for specific goods, with no document of title
```

Now, here's what a lot of wrong answers say. They ask who owned the goods. That's title, and it has rules of its own. [c] When a carrier is involved, you won't notice, because title and risk pass at the same place. At the carrier, [d] or at the destination. [p] But go back to the sofa that Grizzly bought from Polar, and was going to pick up. [doc4] It was one specific sofa, with no document of title. [pt] So title passed on June 1, when they made the contract. [late] The risk didn't pass until pickup. On June 4, Grizzly already owned that sofa, and the loss was still Polar's.

## The order to ask in (recap)

```screen
# If the contract doesn't say who bears the loss
flow
- @f2 Did somebody break it? | Yes > @f2b That side may bear the loss
- @f3 Did a carrier have the goods? | Yes > @f3b Shipment: the buyer // Destination: the seller
- @f4 Is the seller a merchant? | Yes > @f4b The seller, until the buyer has them
- @f5 (end) The buyer, once the goods are available
```

So ask your questions in this order. Does the contract say who bears the risk? If it does, you're done. [f2] Did somebody break the contract? [f2b] Then that side may bear the loss. [f3] Did a carrier have the goods? [f3b] In a shipment contract, it's the buyer's loss, and in a destination contract, it's the seller's. [f4] If there was no carrier, is the seller a merchant? [f4b] A merchant keeps the risk until the buyer has the goods. [f5] And with anybody else, the risk passes once the goods are available.

## Your turn (question)

Here's one from the book. Kodiak sells some cameras to Bear Co., and there are three letters in the contract. Decide what they mean, and then find the moment when the risk passed. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear bears the loss
[left 46]
table
- @a CIF | Shipment contract
- @b The risk passes | At the carrier
- @c The accident | After that
- (total) @d The loss | Bear's
[right]
answers
- @x1 Kodiak, because it paid the freight... ;; CIF is still a shipment contract
- @ok Bear, because risk passed when... ;; The carrier had the cameras
- @x2 Kodiak, because Bear never received... ;; That rule is for a pickup
- @x3 Kodiak, because title had not yet... ;; Title does not decide it
```

[a] {CIF|C I F} is a shipment contract. [b] So the risk passed when Kodiak gave the cameras to the carrier. They were the right cameras, so nothing held it back. [c] The accident came after that, on the highway. [d] So the loss is Bear's, [ok] and it still owes the $40,000. It can claim on the insurance that Kodiak bought, though. That's what the insurance was for. Now the wrong answers. [x1] The first one goes by who paid the freight. That doesn't change the kind of contract. [x2] The third one says that Bear never received the cameras. That would matter if Bear were picking them up from a merchant. But these went by carrier. [x3] And the last one goes by title. Risk doesn't follow title, and anyway, title had already passed, at the carrier.

## Where to go next (outro)

So find the point on the road where the risk passes, and then look at where the fire was. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, the goods arrive, and they don't work. We'll look at what the seller promised, and what the buyer can get. [date] See you there.
