---
number: 12.2
title: Depreciation recapture: // one asset, two prices
subtitle: Which part of the gain is ordinary income
bear: calculator
---

## An oven for sale (hook)

```screen
[left 44]
image oven 1:1 w=430
[right]
# Malik is selling his oven
table The oven | Amount
- @c Cost | $100,000
- @d Depreciation taken | (60,000)
- (total) @b Basis today | $40,000
list plain
- @lo At $70,000, all of his gain is ordinary
- @hi At $120,000, ==@hi+2 only part of it is==
```

Malik has a bakery, and he's selling one of the ovens. [c] He bought it for $100,000. [d] Over the years, he's deducted $60,000 of depreciation, [b] so his basis is down to $40,000. Now he has a buyer. [lo] If he sells it for $70,000, he has a gain, and every dollar of it is ordinary income. [hi] But if he sells it for $120,000, part of the gain can be taxed at a lower rate. It's the same oven, so how does the price change the kind of gain he has? [title] In this video, we'll draw one line, from his basis up to the price, and mark what he paid for it. Once you can see where the price lands on that line, you know the answer.

## The price line (line)

```screen
# Depreciation moved him down the line
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<g data-at="c"><path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text></g>
<g data-at="b"><path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text></g>
<column x="560" y="200" width="230" height="300" class="gray" data-at="d" />
<g data-at="d+0.4"><text x="824" y="342" font-weight="500">$60,000 of depreciation</text></g>
<text data-at="low" class="ax" x="824" y="390">It lowered his ordinary income</text>
<text data-at="ab" class="ax" x="560" y="112">Above the cost, it is real growth in value</text>
```

Here's the line. It's just prices, with the low ones at the bottom. [c] Malik started here, at the $100,000 that he paid. [d] Then every year he took some depreciation, and every dollar of it moved him down, [b] until his basis got to $40,000. Now think about what those deductions did for him. [low] They lowered his ordinary income. The tax law gave him that, because the oven was supposed to be wearing out. So if it turns out that the oven didn't lose that much, the law wants some of it back. That's all recapture is. [ab] Anything above the cost is different. He never deducted that part. The oven really did go up in value.

## Two prices (prices)

```screen
# Up to the cost, he is giving back deductions
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<text data-at="lo" x="560" y="322" font-weight="500">Sold for $70,000</text>
<column x="560" y="350" width="200" height="150" class="green" data-at="lg" />
<g data-at="lo2"><text x="790" y="416" font-weight="500">$30,000</text><text class="ax" x="790" y="462">Ordinary income</text></g>
<text data-at="hi" x="1130" y="72" font-weight="500">Sold for $120,000</text>
<column x="1130" y="200" width="200" height="300" class="green" data-at="h1" />
<g data-at="h1+0.5"><text x="1360" y="341" font-weight="500">$60,000</text><text class="ax" x="1360" y="387">Ordinary income</text></g>
<column x="1130" y="100" width="200" height="94" class="gray" data-at="h2" />
<g data-at="h2+0.5"><text x="1360" y="137" font-weight="500">$20,000</text><text class="ax" x="1360" y="183">Section 1231 gain</text></g>
--- @small
# The ordinary part is the smaller of two numbers
[left 70]
table | Sold for $70,000 | Sold for $120,000
- @g Gain | $30,000 | $80,000
- @dp Depreciation | 60,000 | 60,000
- (total) @o Ordinary income | @o1 $30,000 | @o2 $60,000
text @loss Below $40,000, it is a loss, and ==@loss+1.6 there is nothing to recapture==
[right]
image depreciation-recapture-bars 1:1 w=340
```

Now let's sell it. [lo] The first price is $70,000. That's $30,000 above his basis, so that's his gain. [lg] And where is it on the line? All of it is below the cost. It's just money that he'd already deducted. [lo2] So the whole $30,000 is ordinary income. [hi] Now try the second price, $120,000. The gain is $80,000 this time. [h1] The part that gets him back up to his cost is $60,000, and that's ordinary. [h2] The other $20,000 is above the cost, so that's {Section 1231|Section twelve thirty-one} gain. It goes into the netting from the last video, and it can end up with long-term rates. [small] You don't have to draw this every time. Just put two numbers side by side. [g] One is the gain, [dp] and the other is all the depreciation that he took. [o] The smaller one is the ordinary income. [o1] At $70,000, the gain is smaller. [o2] At $120,000, the depreciation is. [loss] And if he sold it for less than $40,000, he'd have a loss, and no recapture at all.

## All of it counts (all)

```screen
# Fast depreciation comes back, too
[left 68]
table If he had written off the oven in one year | Amount
- @c Cost | $100,000
- @d Bonus depreciation, at 100% | (100,000)
- (total) @b Basis | $0
text @s Sold for $70,000: ==@s+1.8 $70,000 of ordinary income==
small @w The rule for equipment, vehicles, furniture, and purchased intangibles
[right]
image bakery 1:1 w=360
```

This rule is called {Section 1245|Section twelve forty-five}. [w] It covers the things that a business uses up: machines, vehicles, furniture, computers, and even a customer list that it bought from somebody. And it doesn't matter how the depreciation was figured. All of it counts. That includes bonus depreciation, and {Section 179|Section one seventy-nine}. [c] So say that Malik bought the same oven for $100,000, [d] and deducted the whole thing in the first year. [b] His basis is zero. [s] When he sells it for $70,000, the entire $70,000 is ordinary income. A fast deduction is still worth having. But when you see one in a question, look for the sale.

## A building (building)

```screen
# On a building, it is a lower rate instead
svg h=570
<path d="M520 30V545" stroke="var(--text)" stroke-width="4" />
<g data-at="p"><path d="M500 50H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="52" text-anchor="end" font-weight="500">$450,000</text><text class="ax" x="470" y="96" text-anchor="end">Price</text></g>
<g data-at="c"><path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$400,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text></g>
<g data-at="b"><path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$300,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text></g>
<column x="560" y="200" width="230" height="300" class="dark" data-at="a1" />
<g data-at="a1+0.5"><text x="824" y="318" font-weight="500">$100,000 from depreciation</text><text class="ax" x="824" y="364">Taxed at 25% or less</text><text data-at="nm" class="ax" x="824" y="410">Unrecaptured Section 1250 gain</text></g>
<column x="560" y="50" width="230" height="144" class="gray" data-at="a2" />
<g data-at="a2+0.5"><text x="824" y="112" font-weight="500">$50,000 of growth</text><text class="ax" x="824" y="158">Taxed at 0%, 15%, or 20%</text></g>
text @z Faster than straight-line: **$0**, so nothing is ordinary
```

Now let's sell the building that the bakery was in. We'll leave out the land, because land isn't depreciated. [c] The building cost $400,000. [b] Malik took $100,000 of depreciation, straight-line, so his basis is $300,000. [p] And he sells it for $450,000. That's a gain of $150,000. If this were an oven, the first $100,000 would be ordinary. But a building goes by {Section 1250|Section twelve fifty}, and that one's easier on him. It only takes back the part of the depreciation that was faster than straight-line. Any building that went into service after 1986 has to use straight-line. [z] So the ordinary income is usually zero. He doesn't get off completely, though. [a1] The $100,000 that came from depreciation is taxed at a rate of up to 25%. [nm] It has a terrible name: unrecaptured {Section 1250|Section twelve fifty} gain. [a2] Only the $50,000 above his cost gets the usual long-term rates. One warning. If he'd fixed up the inside and taken bonus depreciation on that, it's faster than straight-line, so the extra part would be ordinary.

## A corporation (corp)

```screen
# A C corporation gives back 20%
svg h=570
<path d="M520 30V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 50H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="52" text-anchor="end" font-weight="500">$450,000</text><text class="ax" x="470" y="96" text-anchor="end">Price</text>
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$400,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$300,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<text data-at="band" class="ax" x="470" y="370" text-anchor="end">$100,000 of depreciation</text>
<column x="560" y="440" width="230" height="60" class="green" data-at="b1" />
<g data-at="b1+0.5"><text x="824" y="468" font-weight="500">$20,000</text><text class="ax" x="824" y="514">Ordinary income: 20% of $100,000</text></g>
<column x="560" y="50" width="230" height="384" class="gray" data-at="b2" />
<g data-at="b2+0.5"><text x="824" y="232" font-weight="500">$130,000</text><text class="ax" x="824" y="278">Section 1231 gain: everything else</text></g>
text @u 20% of the depreciation, ==@u+1.2 not of the whole gain==
```

Let's keep the same building, and change who owns it. Say that it belongs to a C corporation. A corporation doesn't get lower rates on long-term gains, so a 25% rate doesn't mean anything to it. It has its own rule, and that's {Section 291|Section two ninety-one}. [band] It goes back to the depreciation part, and it takes 20% of that. [b1] 20% of $100,000 is $20,000, and that's ordinary income. [b2] Everything else is {Section 1231|Section twelve thirty-one} gain, and that's $130,000. [u] The usual mistake is to take 20% of the whole gain. Don't. Take it from the depreciation, or from the gain if that's smaller. It's the same two numbers as before.

## The whole thing (recap)

```screen
# Find the cost, and split the gain there
table | Up to the cost | Above the cost
- @m Equipment | @m1 All ordinary | @m2 Section 1231
- @i A person's building | @i1 Section 1231, at 25% or less | @i2 Section 1231
- @k A C corporation's building | @k1 20% ordinary, the rest 1231 | @k2 Section 1231
text @sm Use the smaller one: ==@sm+1 the gain, or the depreciation==
```

So here's how to do any of these. Find the original cost, and split the gain right there. [m] For equipment, [m1] everything up to the cost is ordinary. [i] For a building that a person owns, [i1] that part is taxed at 25% or less. [k] For a building that a C corporation owns, [k1] 20% of it is ordinary. [m2] And whatever's above [i2] the cost [k2] is {Section 1231|Section twelve thirty-one} gain, every time. [sm] If the price never gets back up to the cost, the gain is the smaller number, so use the gain.

## One from the book (question)

Now one from the chapter. Before you work out anything, look for three things: what's being sold, who's selling it, and how it was depreciated. And read the last line slowly, because it doesn't ask for the ordinary part. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly gives back 20% of its depreciation
[left 54]
table Grizzly's warehouse | Amount
- @a1 Gain: $700,000 - $400,000 | $300,000
- @a2 20% of the $200,000 | (40,000)
- (total) @a3 Section 1231 gain | $260,000
[right]
answers
- @ok $260,000
- @x1 $100,000 ;; Treats it like equipment
- @x2 $240,000 ;; Takes 20% of the whole gain
- @x3 $300,000 ;; Leaves out the 20%
```

It's a building, the seller is a C corporation, and it's straight-line. So this is {Section 291|Section two ninety-one}. The basis is $600,000 less $200,000, which is $400,000. [a1] So the gain is $300,000. Now put your two numbers side by side. The gain is 300, and the depreciation is 200, so you use the depreciation. [a2] 20% of $200,000 is $40,000, and that's the ordinary part. [a3] The rest is {Section 1231|Section twelve thirty-one} gain, [ok] and that's $260,000. Now the wrong answers. [x1] $100,000 takes back all of the depreciation, and that's the rule for equipment. [x2] $240,000 takes 20% of the whole gain. [x3] And $300,000 is right for a person, but Grizzly is a corporation.

## Where to go next (outro)

So the next time you see a price, ask if it's above the cost or below it. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, somebody else has already filled in the form, and the software has a couple of complaints about it. We'll work through a full simulation, and review a draft {Form 4797|Form forty-seven ninety-seven}. [date] See you there.
