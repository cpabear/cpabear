---
number: 6.4
title: Where income comes from, // and a foreign company // at work here
subtitle: Two checks to the same company, and only one that the U.S. can tax
bear: globe
---

## Two checks (hook)

```screen
# The U.S. can tax only one of these
svg h=370
<g><icon name="bike" x="150" y="150" size="90" /><text x="150" y="296" text-anchor="middle" font-weight="500">A Texas</text><text x="150" y="346" text-anchor="middle" font-weight="500">bike company</text></g>
<g><icon name="factory" x="1530" y="150" size="90" /><text x="1530" y="296" text-anchor="middle" font-weight="500">Panda</text><text x="1530" y="346" text-anchor="middle" font-weight="500">Industries</text></g>
<road y="110" from="330" to="1350" data-at="a" />
<text data-at="a" x="840" y="64" text-anchor="middle">$50,000 to test bike frames</text>
<road y="290" from="330" to="1350" data-at="b" />
<text data-at="b" x="840" y="244" text-anchor="middle">$50,000 to use a gear Panda patented</text>
text @c Same customer, and the same amount
```

Meet Panda Industries. It makes bike parts, and it isn't a U.S. company. [a] A bike company in Texas pays Panda $50,000 to test some frames, and Panda does that at its lab back home. [b] The same company pays another $50,000 for the right to use a gear that Panda patented, on the bikes it builds in Texas. [c] It's the same customer, and the same amount. The U.S. can tax one of those checks, and it can't touch the other. Which one? [title] In this video, you'll send each kind of income to one side of the border, and then tax whatever lands on this side.

## One fact for each kind (map)

```screen
# Each kind of income turns on one fact
svg h=655
<path transform="translate(0 -12.6) scale(1.18)" d="M31 70L481 70L494 78L569 91L598 103L653 122L679 152L686 185L676 214L745 198L748 185L788 177L810 152L867 152L886 128L904 103L924 107L940 157L888 183L878 208L891 223L826 243L803 297L793 320L797 355L761 381L712 421L705 452L727 524L718 561L699 544L683 503L663 462L573 456L575 478L541 472L492 472L448 509L445 546L415 532L380 466L354 482L326 466L296 425L223 433L161 410L124 408L101 379L67 367L44 317L15 266L7 194L11 128L0 82Z" style="fill:var(--building);stroke:var(--building)" stroke-width="8" stroke-linejoin="round" />
<g data-at="fo"><path transform="translate(1215 4) scale(.78 1.12) translate(-1126 0)" d="M1190 110C1260 60 1400 96 1480 74C1580 48 1700 90 1712 190C1722 280 1660 330 1690 420C1712 500 1640 560 1540 548C1450 538 1400 580 1300 556C1200 534 1110 500 1128 400C1140 330 1170 300 1140 230C1124 180 1150 136 1190 110Z" style="fill:var(--building)" /></g>
<text class="ax" x="555" y="36" text-anchor="middle">United States</text>
<text data-at="fo" class="ax" x="1443" y="36" text-anchor="middle">Panda's country</text>
<g data-at="t"><icon name="flask-conical" x="1443" y="180" size="76" class="gray" /><text x="1443" y="316" text-anchor="middle" font-weight="500">Testing, $50,000</text></g>
<text class="ax" data-at="t2!" x="1443" y="368" text-anchor="middle">The work is done here</text>
<g data-at="r"><icon name="cog" x="510" y="336" size="72" class="green" /><text x="510" y="460" text-anchor="middle" font-weight="500">Royalties, $50,000</text></g>
<text class="ax" data-at="r2!" x="510" y="512" text-anchor="middle">Used here</text>
<g data-at="i"><icon name="percent" x="270" y="124" size="64" class="green" /><text x="270" y="240" text-anchor="middle" font-weight="500">Interest, $20,000</text></g>
<text class="ax" data-at="i2!" x="270" y="292" text-anchor="middle">Payer lives here</text>
<g data-at="d"><icon name="hand-coins" x="630" y="124" size="64" class="green" /><text x="630" y="240" text-anchor="middle" font-weight="500">Dividends, $30,000</text></g>
<text class="ax" data-at="d2!" x="630" y="292" text-anchor="middle">Payer formed here</text>
```

The U.S. taxes its own companies on what they make anywhere in the world. [fo] A foreign company is different. It mostly pays only on income that comes from here. So the first question is always where the income comes from. That's called its source, and for each kind of income, you look at one fact. [t] Pay for work comes from the place where the work is done. [t2] Panda tested the frames at home, so that $50,000 is foreign, and the U.S. can't tax it. [r] A royalty comes from the place where the patent is used. [r2] The gear is on bikes in Texas, so that's U.S. income. Rent works the same way: it's where the property is. [i] Panda also gets interest on bonds. [i2] That comes from wherever the payer lives, and the payer is a U.S. company. [d] And it gets dividends. [d2] For those, you ask where the company that pays them was formed. It doesn't matter where that company does its business.

## Goods have two tests (goods)

```screen
# For goods, ask who made them
svg h=520
<g data-at="m"><icon name="factory" x="130" y="20" size="80" class="green" /><text x="130" y="152" text-anchor="middle" font-weight="500">Made at home</text></g>
<road y="60" from="250" to="1370" around="810" data-at="m" />
<g data-at="m"><icon name="truck" x="810" y="26" size="68" /><icon name="store" x="1500" y="20" size="80" /><text x="1500" y="152" text-anchor="middle" font-weight="500">Sold in Texas</text></g>
<text class="ax" data-at="m2!" x="810" y="152" text-anchor="middle">Foreign, because it's made there</text>
<g data-at="p"><icon name="package" x="130" y="300" size="80" /><text x="130" y="432" text-anchor="middle" font-weight="500">Bought at home</text></g>
<road y="340" from="250" to="1370" around="810" data-at="p" />
<g data-at="p"><icon name="truck" x="810" y="306" size="68" /><icon name="handshake" x="1500" y="300" size="80" class="green" /><text x="1500" y="432" text-anchor="middle" font-weight="500">Title passes here</text></g>
<text class="ax" data-at="p2!" x="810" y="432" text-anchor="middle">U.S., because it changes hands here</text>
```

Goods need a little more care, because they have two tests. [m] If you make what you sell, the income comes from the place where you made it. [m2] So when Panda makes pedals at home and ships them to Texas, that income is foreign. [p] But if you only buy something and sell it again, it comes from the place where title passes. That's where the buyer becomes the owner. [p2] So if Panda buys helmets and resells them, and title passes in Texas, that income is from the U.S.

## Try three (three)

```screen
# The same tests work for a U.S. company
[left 68]
table Koala Inc., in the U.S., gets paid for | Source
- @k1 A week of training that Ana gives in Japan | @s1! Japan
- @k2 A warehouse in Peru, rented to a U.S. tenant | @s2! Peru
- @k3 Interest from a customer in Ohio, sent to a bank in Peru | @s3! The U.S.
[right]
image bakery 1:1 w=360
```

The same tests work for a U.S. company. It's taxed on everything, but the source will matter for its foreign tax credit, and that comes at the end of this unit. So here are three for Koala. [k1] Ana flies to Japan, and trains a customer there for a week. [k2] Koala rents out a warehouse in Peru, and the tenant is a U.S. company. [k3] And a customer in Ohio pays interest on an old bill, into Koala's bank account in Peru. Take a second. [pause 4] [s1] The training is from Japan, because Ana was there. [s2] The rent is from Peru, because the building is. [s3] And the interest is from the U.S., because the customer is. The bank account doesn't matter.

## No business here (gross)

```screen
# With no business here, it's usually 30% off the top
[left 70]
table Panda's U.S. income | Amount | U.S. tax
- @a1 Royalties | $50,000 | @a2 $15,000
- @b1 Dividends | 30,000 | @b2 9,000
- @c1 Interest on registered bonds | 20,000 | @c2! 0
- (total) @z Total | $100,000 | @z2! $24,000
text @w The payer holds back the tax, and sends it to the IRS
[right]
image oven 1:1 w=340
```

Now, let's tax what landed on this side. Say that Panda has no business in the U.S., and its country has no tax treaty with us. Then the U.S. takes 30% of the whole amount. [a1] On $50,000 of royalties, [a2] that's $15,000. Panda can't subtract any costs. [w] And nobody waits for a tax return. The company that pays has to hold back the tax, and send it to the IRS. [b1] [b2] On the dividends, it's $9,000. [c1] The interest looks like $6,000. [c2] But it's zero. Interest on registered bonds is exempt, unless the owner is a bank making its usual loans, or has 10% or more of the votes in the company that pays it. [z] [z2] So the tax is $24,000. The exam may call this kind of income {FDAP|eff-dap}: fixed, determinable, annual, or periodic.

## Two more gaps, and land (land)

```screen
# Stock gains go free, and land doesn't
[left 68]
table Panda has no U.S. business, and gets | U.S. tax
- @g1 Interest from a U.S. bank account | None
- @g2 A gain on shares of a U.S. company | None
- @g3 A gain on U.S. land | @g4 21% of the gain
[right]
image foreign-tax-baskets 1:1 w=360
--- @sale
# The buyer holds back 15% of the price
[left 68]
stack max=600 Koala pays $600,000 for Panda's land in Oregon
- @h1 gray 510 $510,000 ;; Goes to Panda
- @h2 green 90 $90,000 ;; Goes to the IRS
table tight On Panda's return | Amount
- @j1 Tax: 21% of the $200,000 gain | $42,000
- @j2 Already held back | (90,000)
- (total) @j3 Refund | @j3! ($48,000)
[right]
image globe 1:1 w=360
```

The 30% misses two more things. [g1] One is interest on a U.S. bank account. [g2] The other is a gain on stock. If Panda sells its shares of a U.S. company, the gain usually isn't taxed here at all. [g3] But land is different. [g4] A gain on U.S. land is taxed at the regular 21%, and so is stock in a company that's mostly U.S. land. [sale] Here's how the IRS makes sure that it gets paid. Panda sells some land in Oregon to Koala for $600,000, and it paid $400,000 for it. [h2] Koala has to hold back 15%, or $90,000, [h1] and Panda gets the rest. Is that 15% of the gain? No, it's 15% of the price. Koala doesn't know what Panda paid. [j1] Then Panda files a return. Its gain is $200,000, so the tax is $42,000. [j2] The IRS already has $90,000 from Koala. [j3] So it gets $48,000 back.

## A business here (branch)

```screen
# With a business here, costs come off first
[left 68]
table tight Panda's shop in Ohio, 2027 | Amount
- @e1 Sales | $900,000
- @e2 Costs | (500,000)
- (total) @e3 Taxable income | $400,000
- @e4 Tax at 21% | @e4 $84,000
[right]
image passport 1:1 w=360
--- @left
# Then there's a second tax, on what isn't put back
[left 68]
stack max=316 The shop's earnings after tax: $316,000
- @u1 gray 116 $116,000 ;; New tools for the shop
- @u2 green 200 $200,000 ;; Not put back
table tight U.S. tax on the shop | Amount
- @v1 21% of $400,000 | $84,000
- @v2 30% of $200,000 | @v2b! 60,000
- (total) @v3 Total | @v3b! $144,000
[right]
image ship 1:1 w=360
```

In 2027, Panda opens a repair shop in Ohio. Now it has a U.S. business, and what that business earns is called effectively connected income. It's taxed like a U.S. company's. [e1] The shop takes in $900,000, [e2] and this time, costs come off first. [e3] [e4] So it pays 21% of $400,000, which is $84,000. But that's not the end. [left] The shop has $316,000 left. [u1] Panda puts $116,000 of it into new tools for the shop. [u2] The other $200,000 isn't put back, and that gets a second tax, at 30%. It's called the branch profits tax. [v1] [v2] So how much is it? [pause 2] [v2b] $60,000. [v3] [v3b] That makes $144,000 in all. Why a second tax? If the shop were a U.S. company, it'd pay Panda a dividend, and hold back 30% of that for the IRS. This way, it comes out about the same.

## If there's a treaty (treaty)

```screen
# A treaty can lower the rate, or move the line
buckets h=180
- @n1 ![two-books] Usually a permanent establishment ;; Its profits can be taxed here
  - @n2 An office, a branch, or a factory
  - @n3 Someone who regularly signs contracts for the company
- @n4 ![three-folders] Usually not ;; Its profits can't be
  - @n5 A place to store or show goods
  - @n6 Buying goods to send home
```

All of that is without a treaty. If there is one, the 30% may be lower. And under most treaties, the U.S. can tax a company's business profits only if it has a permanent establishment here. [n1] [n2] That's an office, a branch, or a factory, [n3] or somebody who regularly signs contracts for the company. [n4] [n5] A place where it just stores goods or shows them usually isn't one, [n6] and neither is buying things to send home.

## The whole thing (recap)

```screen
# Find the source, and then the tax
[left 66]
recap
- @r1 Work, rent, and royalties | @r1b Where it's done, or used
- @r2 Interest and dividends | @r2b Who pays
- @r3 Goods | @r3b Where they're made, or where title passes
- @r4 No business here | @r4b 30% of the whole amount
- @r5 A business here | @r5b 21% after costs, and 30% of what isn't put back
[right]
image ledger 1:1 w=360
```

So find the source first. [r1] [r1b] For work, rent, and royalties, it's where the work is done, or where the thing is used. [r2] [r2b] For interest and dividends, look at who pays. [r3] [r3b] For goods, it's where you made them, or where title passes if you only bought them. Then the tax. [r4] [r4b] With no business here, it's 30% of the whole amount. [r5] [r5b] With one, it's 21% after costs, and then 30% of what isn't put back.

## One from the book (question)

Here's one from the book. Bear Co. is a U.S. company, and it has four kinds of income. Every choice mentions another country somewhere, and only one of them is really foreign. So don't go by the country. Go by the one fact that counts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the patent is really abroad
[left 42]
table tight Look at | Place
- @a1 Where it's used | ==@a1+1 Canada==
- @a2 Who pays interest | The U.S.
- @a3 Where they work | Ohio
- @a4 Who pays dividends | The U.S.
[right]
answers
- @ok Royalties from a Canadian company for a patent used only in Canada
- @x1 Interest on a U.S. corporation's bonds held by Bear Co.'s London office
- @x2 Fees for engineering work done in Ohio for a customer in Germany
- @x3 Dividends from a U.S. company that earns all of its income in Mexico
```

[a1] The royalties are for a patent, so ask where it's used. It's used only in Canada. [ok] So that's the foreign one. [a2] The interest is paid by a U.S. company. [x1] Bear Co. keeps the bonds in London, but that doesn't change who pays. [a3] The engineers did the work in Ohio. [x2] The customer in Germany just gets the bill. [a4] And the dividends come from a U.S. company. [x3] It makes all of its money in Mexico, and that's the tempting part. But for dividends, you only ask where the payer was formed.

## Where to go next (outro)

So with any payment that crosses a border, find the one fact that counts, and don't let the other country in the story distract you. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we go the other way. Koala wants to open some shops in Japan, and it has to choose between a branch and a separate company. [date] See you there.
